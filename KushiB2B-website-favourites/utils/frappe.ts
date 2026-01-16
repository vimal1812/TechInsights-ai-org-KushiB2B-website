/**
 * Universal Frappe API Service
 * 
 * Centralized service for Frappe API interactions.
 * - Server-side: Direct calls to Frappe URL, manually attaches session cookie.
 * - Client-side: Proxy calls via Nuxt server, relies on browser cookies.
 */

import { H3Event, getCookie } from 'h3'

interface FrappeOptions {
    sid?: string
    body?: any
    query?: Record<string, any>
}

class FrappeService {

    /**
     * Resolve the request URL and headers based on environment
     */
    private getRequestConfig(endpoint: string, options: FrappeOptions = {}) {
        const isServer = process.server
        const { sid, body, query } = options

        // Base URL
        // Server: Direct to Frappe (http://172...)
        // Client: Relative (hits Nuxt proxy)
        const config = useRuntimeConfig()
        const baseUrl = isServer ? config.public.frappeApiUrl : ''

        // Ensure endpoint starts with slash if not present
        const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
        const url = `${baseUrl}${path}`

        // Headers
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }

        // Session Cookie (Server-side only)
        if (isServer && sid) {
            headers['Cookie'] = `sid=${sid}`
        }

        // On Client, credentials: 'include' ensures cookies are sent to the proxy
        // The proxy then forwards them to Frappe
        const fetchOptions: any = {
            headers,
            query,
            body,
            // crucial for client-side cookies
            credentials: 'include'
        }

        return { url, fetchOptions }
    }

    /**
     * Generic request method
     */
    async request<T = any>(method: 'GET' | 'POST' | 'PUT' | 'DELETE', endpoint: string, options: FrappeOptions = {}): Promise<T> {
        const { url, fetchOptions } = this.getRequestConfig(endpoint, options)

        try {
            return await $fetch<T>(url, {
                method,
                ...fetchOptions
            }) as T
        } catch (error: any) {
            // Enhanced error logging
            console.error(`Frappe ${method} ${endpoint} Error:`, error.message)
            throw error
        }
    }

    // Convenience methods
    async get<T = any>(endpoint: string, options: FrappeOptions = {}): Promise<T> {
        return this.request<T>('GET', endpoint, options)
    }

    async post<T = any>(endpoint: string, options: FrappeOptions = {}): Promise<T> {
        return this.request<T>('POST', endpoint, options)
    }

    async put<T = any>(endpoint: string, options: FrappeOptions = {}): Promise<T> {
        return this.request<T>('PUT', endpoint, options)
    }

    async delete<T = any>(endpoint: string, options: FrappeOptions = {}): Promise<T> {
        return this.request<T>('DELETE', endpoint, options)
    }

    /**
     * Helper to get instance with implicit SID from H3 Event (Server Only)
     */
    withEvent(event: H3Event) {
        const sid = getCookie(event, 'sid')
        return {
            get: <T>(endpoint: string, opts: Omit<FrappeOptions, 'sid'> = {}) => this.get<T>(endpoint, { ...opts, sid }),
            post: <T>(endpoint: string, opts: Omit<FrappeOptions, 'sid'> = {}) => this.post<T>(endpoint, { ...opts, sid }),
            put: <T>(endpoint: string, opts: Omit<FrappeOptions, 'sid'> = {}) => this.put<T>(endpoint, { ...opts, sid }),
            delete: <T>(endpoint: string, opts: Omit<FrappeOptions, 'sid'> = {}) => this.delete<T>(endpoint, { ...opts, sid }),
        }
    }

    /**
     * Login method to authenticate and retrieve session ID
     * (Server-side usage generally, but safe to exist universally)
     */
    async login(email: string, password: string): Promise<{ success: boolean; sid?: string; response?: any }> {
        const { url, fetchOptions } = this.getRequestConfig('/api/method/login', {
            // Login endpoint requires specific headers
        })

        // Override body and type for login
        fetchOptions.body = new URLSearchParams({ usr: email, pwd: password }).toString()
        fetchOptions.headers['Content-Type'] = 'application/x-www-form-urlencoded'

        let sid = ''
        fetchOptions.onResponse = ({ response }: any) => {
            const cookies = response.headers.get('set-cookie')
            if (cookies) {
                const match = cookies.match(/sid=([^;]+)/)
                if (match && match[1]) {
                    sid = match[1]
                }
            }
        }

        try {
            const response = await $fetch(url, {
                method: 'POST',
                ...fetchOptions
            })
            return { success: !!sid, sid, response }
        } catch (error: any) {
            console.error('Frappe Login Error:', error.message)
            return { success: false }
        }
    }

}

// Export singleton
export const frappe = new FrappeService()
