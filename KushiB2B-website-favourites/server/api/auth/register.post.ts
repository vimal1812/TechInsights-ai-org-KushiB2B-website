// server/api/auth/register.post.ts

import { defineEventHandler, readBody, createError } from 'h3'
import { frappe } from '../../../utils/frappe'

export default defineEventHandler(async (event) => {
    const body = await readBody(event)

    // Basic validation
    if (!body.email || !body.password || !body.contactName || !body.businessName) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Missing required fields: email, password, contactName, businessName'
        })
    }

    try {
        // Use the custom registration API which handles User, Customer, and Contact creation
        const response = await frappe.post('/api/method/frappe_utils.website_customization.api.registration.register', {
            body: {
                email: body.email,
                password: body.password,
                contact_name: body.contactName,
                business_name: body.businessName,
                business_type: body.businessType || '',
                phone: body.phone || '',
                gst: body.gst || ''
            }
        })

        // Check response status
        if (response.message && response.message.status === 'success') {
            return {
                success: true,
                message: response.message.message || 'Registration successful'
            }
        } else if (response.message && response.message.status === 'error') {
            throw createError({
                statusCode: 400,
                statusMessage: response.message.message || 'Registration failed'
            })
        }

        return {
            success: true,
            message: 'Registration completed'
        }

    } catch (err: any) {
        console.error('Registration error:', err)
        throw createError({
            statusCode: err?.response?.status || err?.statusCode || 500,
            statusMessage: err?.data?.message || err?.statusMessage || err?.message || 'Registration failed'
        })
    }
})
