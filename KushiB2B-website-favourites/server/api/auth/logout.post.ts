// server/api/auth/logout.post.ts

import { defineEventHandler, deleteCookie, parseCookies } from 'h3'
import { frappe } from '../../../utils/frappe'

export default defineEventHandler(async (event) => {
    const cookies = parseCookies(event)
    const sid = cookies.sid

    // Clear cookies
    deleteCookie(event, 'sid')
    deleteCookie(event, 'customer')

    try {
        // Notify Frappe to invalidate session
        if (sid) {
            await frappe.get('/api/method/logout', { sid })
        }

        return {
            success: true,
            message: 'Logged out successfully'
        }
    } catch (error) {
        // Ignore errors, just ensure local cookies are cleared
        return {
            success: true,
            message: 'Logged out locally'
        }
    }
})
