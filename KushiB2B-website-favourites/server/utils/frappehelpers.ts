// server/utils/frappehelpers.ts

import { H3Event, getCookie, createError } from 'h3'
import { frappe } from '../../utils/frappe'

/**
 * Get customer name by email using custom API
 */
export const getCustomerByEmail = async (email: string, sid: string): Promise<string | null> => {

    try {
        const response = await frappe.get(
            '/api/method/frappe_utils.website_customization.api.customer.get_customer',
            { sid, query: { email } }
        )
        return response.message || null
    } catch (e) {
        console.error('Error fetching customer by email:', e)
        return null
    }
}

/**
 * Get Frappe customer context from request event
 * Used by reports and other authenticated endpoints
 */
export const getFrappeCustomerFromEvent = async (event: H3Event) => {
    const config = useRuntimeConfig()
    const sid = getCookie(event, 'sid')


    if (!sid) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Unauthorized: No session found'
        })
    }

    // Verify session is valid
    try {
        const userResponse = await frappe.get('/api/method/frappe.auth.get_logged_user', { sid })

        if (!userResponse.message || userResponse.message === 'Guest') {
            throw createError({ statusCode: 401, statusMessage: 'Session Expired' })
        }
    } catch (e: any) {
        if (e.statusCode === 401) throw e
        throw createError({ statusCode: 401, statusMessage: 'Session Expired' })
    }

    // Get customer from cookie or resolve it
    let customerName = getCookie(event, 'customer') || null

    if (!customerName) {
        try {
            const userResponse = await frappe.get('/api/method/frappe.auth.get_logged_user', { sid })
            const userEmail = userResponse.message

            if (userEmail && userEmail !== 'Guest') {
                customerName = await getCustomerByEmail(userEmail, sid)
            }
        } catch (e) {
            console.error('Error resolving customer:', e)
        }
    }

    return {
        customerName,
        sid,
        frappeApiUrl: config.public.frappeApiUrl
    }
}
