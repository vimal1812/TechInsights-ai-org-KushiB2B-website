// server/api/reports/aging.get.ts

import { defineEventHandler, createError } from 'h3'
import { getFrappeCustomerFromEvent } from '../../utils/frappehelpers'
import { frappe } from '../../../utils/frappe'

export default defineEventHandler(async (event) => {
    try {
        const { customerName, sid } = await getFrappeCustomerFromEvent(event)

        if (!customerName) {
            return { buckets: [], currency: '₹' }
        }

        // Fetch Sales Invoices for Customer
        const response = await frappe.post('/api/method/frappe.client.get_list', {
            sid,
            body: {
                doctype: 'Sales Invoice',
                filters: [
                    ['customer', '=', customerName],
                    ['docstatus', '=', 1],
                    ['outstanding_amount', '>', 0]
                ],
                fields: ['name', 'outstanding_amount', 'due_date', 'currency'],
                limit_page_length: 2000
            }
        })

        const data = response.message || []

        // Compute Aging Buckets
        let b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0
        const today = new Date()

        for (const row of data) {
            const amount = row.outstanding_amount || 0
            if (amount <= 0) continue

            let age = 0
            if (row.due_date) {
                const diff = today.getTime() - new Date(row.due_date).getTime()
                age = diff > 0 ? Math.ceil(diff / (1000 * 60 * 60 * 24)) : 0
            }

            if (age <= 30) b1 += amount
            else if (age <= 60) b2 += amount
            else if (age <= 90) b3 += amount
            else if (age <= 120) b4 += amount
            else b5 += amount
        }

        return {
            buckets: [
                { label: '0-30 Days', amount: b1, id: '0-30' },
                { label: '31-60 Days', amount: b2, id: '31-60' },
                { label: '61-90 Days', amount: b3, id: '61-90' },
                { label: '91-120 Days', amount: b4, id: '91-120' },
                { label: '120+ Days', amount: b5, id: '120+' }
            ],
            currency: data[0]?.currency || '₹'
        }

    } catch (err: any) {
        console.error('Aging Report Error:', err)
        throw createError({
            statusCode: err.statusCode || 500,
            statusMessage: err.statusMessage || 'Failed to fetch aging report'
        })
    }
})
