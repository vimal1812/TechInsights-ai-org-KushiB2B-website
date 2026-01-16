// server/api/auth/session.get.ts

import { defineEventHandler, parseCookies } from 'h3'
import { frappe } from '../../../utils/frappe'

export default defineEventHandler(async (event) => {
    const cookies = parseCookies(event)
    const sid = cookies.sid

    if (!sid) {
        return {
            isAuthenticated: false,
            user: null,
            customer: null
        }
    }

    try {
        // Verify session is valid
        const response = await frappe.get('/api/method/frappe.auth.get_logged_user', { sid })
        const userId = response.message

        if (!userId || userId === 'Guest') {
            return {
                isAuthenticated: false,
                user: null,
                customer: null
            }
        }

        // Get user details
        const userDetails = await frappe.get('/api/method/frappe.client.get_value', {
            sid,
            query: {
                doctype: 'User',
                filters: JSON.stringify({ name: userId }),
                fieldname: JSON.stringify(['name', 'full_name', 'user_image', 'email'])
            }
        })

        // Get customer from cookie (set during login)
        const customerName = cookies.customer || null

        return {
            isAuthenticated: true,
            user: userDetails.message,
            customer: customerName ? { name: customerName } : null
        }

    } catch (error) {
        console.error('Session check error:', error)
        return {
            isAuthenticated: false,
            user: null,
            customer: null
        }
    }
})
