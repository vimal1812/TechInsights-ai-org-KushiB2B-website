
import { defineEventHandler, createError } from 'h3'
import { getFrappeCustomerFromEvent } from '../../utils/frappehelpers'
import { frappe } from '../../../utils/frappe'

export default defineEventHandler(async (event) => {
    try {
        const { customerName, sid } = await getFrappeCustomerFromEvent(event)

        if (!customerName) {
            return []
        }

        // Fetch Recent Sales Orders
        // The API expects 'customer' as a query parameter or similar? 
        // usage: http://172.18.113.169:8003/api/method/so_recent_orders
        // The user didn't specify if it needs arguments, but usually it needs the customer context.
        // I will pass the customerName just in case, or rely on the logged-in user context if the backend handles it.
        // However, standard pattern here is passing 'customer'.

        const response = await frappe.get('/api/method/so_recent_orders', {
            sid,
            query: {
                customer: customerName
            }
        })

        const allOrders = response.message || []

        // Filter by customer name to ensure we only show their orders
        const data = allOrders.filter((order: any) => order.customer_name === customerName)

        return data

    } catch (err: any) {
        console.error('Recent Orders Error:', err)
        throw createError({
            statusCode: err.statusCode || 500,
            statusMessage: err.statusMessage || 'Failed to fetch recent orders'
        })
    }
})
