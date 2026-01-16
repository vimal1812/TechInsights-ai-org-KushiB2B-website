// server/api/reports/invoices.get.ts

import { defineEventHandler, getQuery, createError } from 'h3'
import { getFrappeCustomerFromEvent } from '../../utils/frappehelpers'
import { frappe } from '../../../utils/frappe'

export default defineEventHandler(async (event) => {
    try {
        const query = getQuery(event)
        const bucketId = query.bucket ? String(query.bucket) : null
        const page = Number(query.page) || 1
        const pageSize = Number(query.pageSize) || 10

        const { customerName, sid } = await getFrappeCustomerFromEvent(event)

        if (!customerName) {
            return { invoices: [], total: 0, page, totalPages: 0 }
        }

        // Fetch outstanding invoices
        const response = await frappe.post('/api/method/frappe.client.get_list', {
            sid,
            body: {
                doctype: 'Sales Invoice',
                filters: [
                    ['customer', '=', customerName],
                    ['docstatus', '=', 1],
                    ['outstanding_amount', '>', 0]
                ],
                fields: ['name', 'grand_total', 'outstanding_amount', 'due_date', 'posting_date', 'currency'],
                limit_page_length: 5000,
                order_by: 'outstanding_amount desc'
            }
        })

        let allInvoices = response.message || []

        // Filter by bucket if provided
        if (bucketId) {
            const today = new Date()
            allInvoices = allInvoices.filter((row: any) => {
                const amount = row.outstanding_amount || 0
                if (amount <= 0) return false

                let age = 0
                if (row.due_date) {
                    const diff = today.getTime() - new Date(row.due_date).getTime()
                    age = diff > 0 ? Math.ceil(diff / (1000 * 60 * 60 * 24)) : 0
                }

                if (bucketId === '0-30') return age <= 30
                if (bucketId === '31-60') return age > 30 && age <= 60
                if (bucketId === '61-90') return age > 60 && age <= 90
                if (bucketId === '91-120') return age > 90 && age <= 120
                if (bucketId === '120+') return age > 120
                return true
            })
        }

        // Pagination
        const total = allInvoices.length
        const totalPages = Math.ceil(total / pageSize)
        const start = (page - 1) * pageSize
        const paginatedInvoices = allInvoices.slice(start, start + pageSize)

        return {
            invoices: paginatedInvoices.map((inv: any) => ({
                id: inv.name,
                orderId: inv.name,
                date: inv.posting_date,
                itemsCount: 1,
                amount: inv.outstanding_amount,
                currency: inv.currency
            })),
            total,
            page,
            totalPages
        }

    } catch (err: any) {
        console.error('Invoices API Error:', err)
        throw createError({
            statusCode: err.statusCode || 500,
            statusMessage: err.statusMessage || 'Failed to fetch invoices'
        })
    }
})
