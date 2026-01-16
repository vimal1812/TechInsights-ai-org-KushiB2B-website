import { ref } from 'vue'
import { useAuthStore } from '~/stores/auth'
import { frappe } from '~/utils/frappe'
import type { APIItem, Product } from './useFrappeProducts'

export interface WishlistResponse {
    items: Product[]
    total?: number
}

export const useWishlist = () => {
    const authStore = useAuthStore()
    const { mapItemToProduct } = useFrappeProducts()
    const loading = ref(false)
    const error = ref<string | null>(null)

    /**
     * Add item to wishlist
     * Uses centralized API client with automatic CSRF token handling
     */
    const addToWishlist = async (itemCode: string): Promise<{ success: boolean; message: string }> => {
        loading.value = true
        error.value = null

        try {
            const response = await frappe.post(
                '/api/method/frappe_utils.website_customization.api.wishlist.create',
                { body: { item_code: itemCode } }
            ) as any

            if (response && !response.exc) {
                return {
                    success: true,
                    message: 'Added to wishlist'
                }
            }

            throw new Error(response?.exception || 'Failed to add to wishlist')
        } catch (e: any) {
            const errorMessage = e.data?.exception || e.message || 'Failed to add to wishlist'
            error.value = errorMessage
            return {
                success: false,
                message: errorMessage
            }
        } finally {
            loading.value = false
        }
    }

    /**
     * Remove item from wishlist
     * Uses centralized API client with automatic CSRF token handling
     */
    const removeFromWishlist = async (itemCode: string): Promise<{ success: boolean; message: string }> => {
        loading.value = true
        error.value = null

        try {
            const response = await frappe.post(
                '/api/method/frappe_utils.website_customization.api.wishlist.remove',
                { body: { item_code: itemCode } }
            ) as any

            if (response && !response.exc) {
                return {
                    success: true,
                    message: 'Removed from wishlist'
                }
            }

            throw new Error(response?.exception || 'Failed to remove from wishlist')
        } catch (e: any) {
            const errorMessage = e.data?.exception || e.message || 'Failed to remove from wishlist'
            error.value = errorMessage
            return {
                success: false,
                message: errorMessage
            }
        } finally {
            loading.value = false
        }
    }

    /**
     * Get wishlist items with pagination
     * Uses centralized API client
     */
    const getWishlist = async (page: number = 1, limit: number = 10): Promise<WishlistResponse> => {
        loading.value = true
        error.value = null

        try {
            // Get user email from auth store
            const userEmail = authStore.userEmail

            if (!userEmail) {
                throw new Error('User not authenticated')
            }

            const response = await frappe.get(
                '/api/method/frappe_utils.website_customization.api.wishlist.get_wishlist',
                {
                    query: {
                        user: userEmail,
                        page,
                        limit
                    }
                }
            ) as any

            if (response && response.message) {
                const items = Array.isArray(response.message) ? response.message : []

                // Map API items to Product format
                const products = items.map((item: any) => mapItemToProduct(item as APIItem))

                return {
                    items: products,
                    total: items.length
                }
            }

            return { items: [], total: 0 }
        } catch (e: any) {
            const errorMessage = e.data?.exception || e.message || 'Failed to fetch wishlist'
            error.value = errorMessage
            console.error('Error fetching wishlist:', e)
            return { items: [], total: 0 }
        } finally {
            loading.value = false
        }
    }

    /**
     * Get wishlist count
     * This will fetch the wishlist and return the count
     */
    const getWishlistCount = async (): Promise<number> => {
        try {
            const userEmail = authStore.userEmail

            if (!userEmail) {
                return 0
            }

            // Fetch with minimal limit to get count efficiently
            const response = await frappe.get(
                '/api/method/frappe_utils.website_customization.api.wishlist.get_wishlist',
                {
                    query: {
                        user: userEmail,
                        page: 1,
                        limit: 1000 // Get all items to count
                    }
                }
            ) as any

            if (response && response.message && Array.isArray(response.message)) {
                return response.message.length
            }

            return 0
        } catch (e) {
            console.error('Error fetching wishlist count:', e)
            return 0
        }
    }

    return {
        loading,
        error,
        addToWishlist,
        removeFromWishlist,
        getWishlist,
        getWishlistCount
    }
}

/**
 * Helper function to expose mapItemToProduct from useFrappeProducts
 */
const useFrappeProducts = () => {
    const config = useRuntimeConfig()
    const baseUrl = config.public.frappeApiUrl

    const mapItemToProduct = (item: APIItem): Product => {
        return {
            id: item.name,
            itemCode: item.item_code,
            name: item.item_name,
            image: item.website_image
                ? (item.website_image.startsWith('http') ? item.website_image : `${baseUrl}${item.website_image}`)
                : null,
            basePrice: item.price_list_rate,
            originalPrice: null,
            discount: item.discount_percent || null,
            rating: 0,
            reviewCount: 0,
            moq: 1,
            customizable: false,
            tierPricing: false,
            category: item.item_group,
            theme: null,
            material: null,
            occasion: null,
            description: item.web_long_description || item.short_description || '',
            stock: item.total_quantity || item.stock_qty || 0,
            totalQuantity: item.total_quantity || item.stock_qty || 0,
            stockStatus: item.stock_status || (item.in_stock ? 'In Stock' : 'Out of Stock'),
            route: item.route,
            inCart: item.in_cart,
            wished: item.wished
        }
    }

    return { mapItemToProduct }
}
