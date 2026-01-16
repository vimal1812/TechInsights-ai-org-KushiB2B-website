import { defineNuxtPlugin } from '#app'

export default defineNuxtPlugin((nuxtApp) => {
    const authStore = useAuthStore()

    // Wrap the global $fetch to intercept 401s
    const originalFetch = globalThis.$fetch

    // Create a new fetcher with our interceptors
    // We use .create() to inherit defaults but add our own hooks
    globalThis.$fetch = originalFetch.create({
        onResponseError({ request, response }) {
            // Whitelist of paths that should NOT trigger a global logout on 401
            // e.g. Login failures should be handled by the login form, not global interceptor
            const whitelist = [
                '/api/auth/login',
                '/api/method/login',
                '/api/method/frappe.auth.get_logged_user'
            ]

            const requestUrl = request.toString()
            const isWhitelisted = whitelist.some(path => requestUrl.includes(path))

            if (response.status === 401 && !isWhitelisted) {
                if (process.client) {
                    // Avoid infinite loop if logout itself fails with 401 or similar (though logout usually POSTs)
                    // and also checking if we are already handling it could be good, but simple is better.
                    // authStore.logout() manages clearing state and redirecting.

                    // Optional: show a notification?
                    console.warn('Session expired, logging out.')
                    authStore.logout()
                }
            }
        }
    })
})
