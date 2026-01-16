import { frappe } from '~/utils/frappe'

export const useFrappeNewsletter = () => {

    // Subscribe to newsletter
    // Expected response: {"message": {"message": "...", "status": "success" | "error"}}
    const subscribeToNewsletter = async (email: string) => {
        try {
            const response = await frappe.post(
                '/api/method/frappe_utils.website_customization.api.subscribe.email',
                { body: { email } }
            ) as any

            if (response && response.message) {
                return {
                    message: response.message.message,
                    status: response.message.status
                }
            }

            return {
                message: 'Unexpected response from server',
                status: 'error'
            }
        } catch (e: any) {
            console.error('Newsletter Error:', e)
            let msg = 'Failed to subscribe. Please try again.'

            if (e.response && e.response._data && e.response._data.exception) {
                msg = e.response._data.exception
            }

            return {
                message: msg,
                status: 'error'
            }
        }
    }

    return {
        subscribeToNewsletter
    }
}
