import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null as any,
        customer: null as any,
        isAuthenticated: false,
        loading: false
    }),

    getters: {
        isLoggedIn: (state) => state.isAuthenticated && !!state.user,
        userName: (state) => state.user?.name || state.user?.full_name || 'Guest',
        userEmail: (state) => state.user?.email || '',
        isBusiness: (state) => true // Assuming all users are business users for now
    },

    actions: {
        async login(email: string, password: string) {
            this.loading = true
            try {
                const data = await $fetch('/api/auth/login', {
                    method: 'POST',
                    body: { email, password }
                }) as any

                if (data.success) {
                    this.user = data.user
                    this.customer = data.customer
                    this.isAuthenticated = true
                    if (process.client) {
                        localStorage.setItem('user', JSON.stringify(this.user))
                        if (this.customer) localStorage.setItem('customer', JSON.stringify(this.customer))
                    }
                    return { success: true, message: 'Login successful' }
                }
                return { success: false, message: 'Login failed' }
            } catch (error: any) {
                return {
                    success: false,
                    message: error.statusMessage || 'Login failed'
                }
            } finally {
                this.loading = false
            }
        },

        async register(userData: any) {
            this.loading = true
            try {
                // Use the server-side register endpoint
                const data = await $fetch('/api/auth/register', {
                    method: 'POST',
                    body: userData
                }) as any

                // Check for successful registration
                if (data.success) {
                    return { success: true, message: data.message || 'Registration successful' }
                }

                return { success: false, message: data.message || 'Registration failed' }
            } catch (error: any) {
                return {
                    success: false,
                    message: error.statusMessage || error.message || 'Registration failed'
                }
            } finally {
                this.loading = false
            }
        },

        async logout() {
            try {
                await $fetch('/api/auth/logout', { method: 'POST' })
            } catch (e) {
                console.error('Logout error', e)
            } finally {
                this.user = null
                this.isAuthenticated = false
                if (process.client) {
                    localStorage.removeItem('user')
                    localStorage.removeItem('customer')
                }
                // Optional: Redirect to login
                const router = useRouter()
                router.push('/login')
            }
        },

        async checkSession() {
            try {
                const data = await $fetch<any>('/api/auth/session')
                if (data.isAuthenticated) {
                    this.user = data.user
                    this.customer = (data as any).customer
                    this.isAuthenticated = true
                    if (process.client) {
                        localStorage.setItem('user', JSON.stringify(this.user))
                        if (this.customer) localStorage.setItem('customer', JSON.stringify(this.customer))
                    }
                } else {
                    this.user = null
                    this.customer = null
                    this.isAuthenticated = false
                    if (process.client) {
                        localStorage.removeItem('user')
                        localStorage.removeItem('customer')
                    }
                }
            } catch (error) {
                this.user = null
                this.isAuthenticated = false
            }
        },

        loadFromLocalStorage() {
            if (process.client) {
                const user = localStorage.getItem('user')
                const customer = localStorage.getItem('customer')
                if (user) {
                    try {
                        this.user = JSON.parse(user)
                        this.isAuthenticated = true
                    } catch (e) {
                        console.error('Failed to parse user from local storage', e)
                        localStorage.removeItem('user')
                    }
                }
                if (customer) {
                    try {
                        this.customer = JSON.parse(customer)
                    } catch (e) {
                        localStorage.removeItem('customer')
                    }
                }
            }
        }
    }
})
