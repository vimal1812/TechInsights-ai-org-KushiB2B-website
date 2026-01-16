export default defineNuxtPlugin(async (nuxtApp) => {
    const authStore = useAuthStore()

    // Initialize auth state from local storage on client side
    if (process.client) {
        authStore.loadFromLocalStorage()
        // Also check session with server to ensure validity
        await authStore.checkSession()
    }
})
