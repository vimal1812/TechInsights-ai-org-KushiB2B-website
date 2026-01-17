import { defineEventHandler, createError } from 'h3'
import { getFrappeCustomerFromEvent } from '../../utils/frappehelpers'
import { frappe } from '../../../utils/frappe'

export default defineEventHandler(async (event) => {
    try {
        const { customerName, sid } = await getFrappeCustomerFromEvent(event)

        console.log('Credit Limit Report - Identified Customer:', customerName)

        if (!customerName) {
            return {
                credit_limit: 0,
                outstanding_amount: 0,
                balance: 0,
                currency: '₹'
            }
        }

        const response = await frappe.get('/api/method/credit_limit_report', {
            sid,
            query: {
                customer: customerName
            }
        })

        // Log the full response to debug
        console.log('Credit Limit API Response:', JSON.stringify(response.message, null, 2))

        const rows = response.message?.rows || []

        if (rows.length === 0) {
            return {
                credit_limit: 0,
                outstanding_amount: 0,
                balance: 0,
                currency: '₹'
            }
        }

        // Aggregate values from all rows (in case multiple companies/branches)
        let totalLimit = 0
        let totalOutstanding = 0
        let totalBalance = 0

        for (const row of rows) {
            totalLimit += row.credit_limit || 0
            totalOutstanding += row.invoice_outstanding || 0
            totalBalance += row.balance_credit || 0
        }

        return {
            credit_limit: totalLimit,
            outstanding_amount: totalOutstanding,
            balance: totalBalance,
            currency: '₹'
        }

    } catch (err: any) {
        console.error('Credit Limit Report Error:', err)
        throw createError({
            statusCode: err.statusCode || 500,
            statusMessage: err.statusMessage || 'Failed to fetch credit limit report'
        })
    }
})
