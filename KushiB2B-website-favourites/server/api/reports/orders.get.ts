import { defineEventHandler, createError, getQuery } from 'h3'
import { getFrappeCustomerFromEvent } from '../../utils/frappehelpers'
import { frappe } from '../../../utils/frappe'

export default defineEventHandler(async (event) => {
    try {
        // Get customer and session info
        const { customerName, sid } = await getFrappeCustomerFromEvent(event)

        // Get query parameters for pagination
        const query = getQuery(event)
        const page = parseInt(query.page as string) || 1
        const limit = parseInt(query.limit as string) || 20
        const start = (page - 1) * limit  // Correct calculation for slicing

        // If no customer, return empty response
        if (!customerName) {
            return { orders: [], page, limit, total: 0 }
        }

        // Fetch Sales Orders using the whitelisted method
        console.log(`Fetching recent orders for customer: ${customerName}`)

        const response = await frappe.get('/api/method/so_recent_orders', {
            sid,
            query: {
                customer: customerName
            }
        })

        const allOrders = response.message || []

        // Filter by customer name to ensure we only show their orders
        const orders = allOrders.filter((order: any) => order.customer_name === customerName)

        // Client-side pagination
        const paginatedOrders = orders.slice(start, start + limit)
        const total = orders.length

        return {
            orders: paginatedOrders,
            page,
            limit,
            total
        }

    } catch (err: any) {
        console.error('Orders Report Error:', err)
        throw createError({
            statusCode: err.statusCode || 500,
            statusMessage: err.statusMessage || 'Failed to fetch orders'
        })
    }
})
