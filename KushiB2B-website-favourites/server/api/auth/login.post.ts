// server/api/auth/login.post.ts

import { defineEventHandler, readBody, setCookie, createError } from 'h3'
import { frappe } from '../../../utils/frappe'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, password } = body

  if (!email || !password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email and password are required'
    })
  }

  try {
    // 1. Login to get session
    const loginResult = await frappe.login(email, password)

    if (!loginResult.success || !loginResult.sid) {
      throw createError({
        statusCode: 401,
        statusMessage: 'Login failed: Invalid credentials'
      })
    }

    const sid = loginResult.sid

    // Set session cookie
    setCookie(event, 'sid', sid, {
      httpOnly: true,
      path: '/',
      maxAge: 60 * 60 * 24 * 3, // 3 days
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production'
    })

    // 2. Get logged user
    const userResponse = await frappe.get('/api/method/frappe.auth.get_logged_user', { sid })
    const userId = userResponse.message || email

    // 3. Get user details
    let userDetails: any = loginResult.response
    try {
      const userDoc = await frappe.get(`/api/resource/User/${userId}`, { sid })
      if (userDoc.data) {
        userDetails = userDoc.data
      }
    } catch (e) {
      console.warn('Failed to fetch user details:', e)
    }

    // 4. Get customer using custom API
    let customerDetails = null
    try {
      const customerResponse = await frappe.get(
        '/api/method/frappe_utils.website_customization.api.customer.get_customer',
        { sid, query: { email } }
      )

      const customerName = customerResponse.message
      if (customerName) {
        // Set customer cookie
        setCookie(event, 'customer', customerName, {
          httpOnly: false,
          path: '/',
          maxAge: 60 * 60 * 24 * 3,
          sameSite: 'lax'
        })

        // Fetch customer details
        try {
          const customerDoc = await frappe.get(`/api/resource/Customer/${customerName}`, { sid })
          customerDetails = customerDoc.data
        } catch (err) {
          console.warn('Failed to fetch customer details:', err)
        }
      }
    } catch (e) {
      console.warn('Failed to get customer:', e)
    }

    return {
      success: true,
      message: 'Login successful',
      user: userDetails,
      customer: customerDetails
    }

  } catch (error: any) {
    console.error('Login Error:', error?.message || error)
    throw createError({
      statusCode: error?.statusCode || error?.response?.status || 500,
      statusMessage: error?.statusMessage || 'Login failed'
    })
  }
})
