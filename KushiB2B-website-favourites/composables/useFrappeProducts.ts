
import { frappe } from '~/utils/frappe'

export interface APIItem {
    web_item_name: string
    name: string
    item_name: string
    item_code: string
    website_image: string | null
    variant_of: string | null
    has_variants: number
    item_group: string
    web_long_description: string | null
    short_description: string | null
    route: string
    website_warehouse: string | null
    ranking: number
    on_backorder: number
    formatted_mrp: string | null
    formatted_price: string
    price_list_rate: number
    discount_percent: number | null
    in_stock: boolean
    stock_qty?: number
    total_quantity?: number
    stock_status?: string
    in_cart: boolean
    wished: boolean
}

export interface Product {
    id: string
    itemCode: string
    name: string
    image: string | null
    basePrice: number
    originalPrice: number | null
    discount: number | null
    rating: number
    reviewCount: number
    moq: number
    customizable: boolean
    tierPricing: boolean
    category: string
    theme: string | null
    material: string | null
    occasion: string | null
    description: string
    stock: number
    totalQuantity: number
    stockStatus: string
    isQuoteOnly?: boolean
    route?: string
    inCart?: boolean
    wished?: boolean
}

export const useFrappeProducts = () => {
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

    const fetchProducts = async (params: { page?: number, filters?: any } = {}) => {
        const queryArgs: any = {
            start: ((params.page || 1) - 1) * 20,
            field_filters: {},
            attribute_filters: {}
        }

        if (params.filters) {
            Object.keys(params.filters).forEach(key => {
                const value = params.filters[key]
                if (!value || (Array.isArray(value) && value.length === 0)) return

                if (key === 'category') {
                    queryArgs.item_group = Array.isArray(value) ? value[0] : value
                } else if (key.startsWith('custom_')) {
                    // Filter by any custom field (including custom_section)
                    queryArgs.field_filters[key] = value
                } else if (key === 'priceMin' || key === 'priceMax' || key === 'moqMin' || key === 'moqMax') {
                    // skip
                } else if (key === 'name') {
                    // Support filtering by name via field_filters for single item fetch
                    queryArgs.field_filters['name'] = value
                } else {
                    queryArgs.attribute_filters[key] = value
                }
            })
        }

        try {
            const response = await frappe.get(`/api/method/frappe_utils.api.get_products_with_stock`, {
                query: {
                    query_args: JSON.stringify(queryArgs)
                }
            }) as any

            if (!response) {
                console.warn('Frappe API returned no data')
                return { products: [], settings: null, total: 0, filters: {}, error: 'No data received from server' }
            }

            if (response.exc) {
                console.error('Frappe Server Exception:', response.exc)
                return { products: [], settings: null, total: 0, filters: {}, error: response.exc }
            }

            const message = response.message
            if (!message || !message.items) {
                // Empty result or error
                return { products: [], settings: null, total: 0, filters: {} }
            }

            const products = (message.items || []).map(mapItemToProduct)

            return {
                products,
                settings: message.settings,
                total: message.items_count,
                filters: {} // No longer returned by product list API
            }
        } catch (e: any) {
            console.error('Unexpected error in fetchProducts:', e)
            let errorMessage = 'Network or Server Error'
            if (e.response && e.response._data && e.response._data.exception) {
                errorMessage = e.response._data.exception
            } else if (e.message) {
                errorMessage = e.message
            }
            return { products: [], settings: null, total: 0, filters: {}, error: errorMessage }
        }
    }

    const fetchFilters = async (itemGroup?: string) => {
        try {
            const response = await frappe.get(`/api/method/frappe_utils.api.get_product_filters`, {
                query: {
                    item_group: itemGroup || undefined
                }
            }) as any

            if (response && response.message && response.message.filters) {
                return response.message.filters
            }
            return {}
        } catch (e) {
            console.error('Failed to fetch filters:', e)
            return {}
        }
    }
    const getRelatedProducts = async (productId: string) => {
        const { products } = await fetchProducts({ page: 1 })
        return products.filter((p: Product) => p.id !== productId).slice(0, 4)
    }

    const getTierPricing = (productId: string) => {
        return []
    }

    const getProductReviews = (productId: string) => {
        return []
    }

    const getProductById = async (id: string): Promise<Product | null> => {
        // Try to fetch by ID (item_code)
        // We use fetchProducts with a filter to get the same enriched data
        const { products } = await fetchProducts({
            filters: {
                name: id // Assuming 'name' filter maps to item_code or name in the backend
            }
        })

        if (products && products.length > 0) {
            return products[0]
        }
        return null
    }

    return {
        fetchProducts,
        fetchFilters,
        getRelatedProducts,
        getTierPricing,
        getProductReviews,
        getProductById,
        fetchStockAvailability: async (itemCode: string) => {
            try {
                // Use get_products_with_stock for single item to get consistent status logic
                // Construct query_args for a single item filter
                const queryArgs = {
                    field_filters: {
                        item_code: itemCode
                    },
                    attribute_filters: {}
                }

                const response = await frappe.get(`/api/method/frappe_utils.api.get_products_with_stock`, {
                    query: {
                        query_args: JSON.stringify(queryArgs)
                    }
                }) as any

                if (response && response.message && response.message.items && response.message.items.length > 0) {
                    return response.message.items[0]
                }
                return null
            } catch (e) {
                console.error('Failed to fetch stock:', e)
                return null
            }
        },
        fetchHomeProductsBySection: async () => {
            try {
                const response = await frappe.get('/api/method/frappe_utils.website_customization.api.home.get_products_by_section') as any

                if (response && response.message) {
                    const sections: Record<string, Product[]> = {}

                    for (const [sectionName, items] of Object.entries(response.message)) {
                        if (Array.isArray(items)) {
                            // Cast each item to APIItem (assuming API structure matches mostly or we might need to adjust mapItemToProduct if fields differ significantly)
                            // The provided JSON shows fields like web_item_name, name, item_name, which match APIItem interface roughly.
                            // The mapItemToProduct expects APIItem.
                            sections[sectionName] = items.map(item => mapItemToProduct(item as unknown as APIItem))
                        }
                    }
                    return sections
                }
                return {}
            } catch (e: any) {
                console.error('Failed to fetch home products:', e)
                return {}
            }
        },
        fetchShopByCategory: async () => {
            try {
                const response = await frappe.get('/api/method/frappe_utils.website_customization.api.home.get_shop_by_category') as any

                if (response && response.message && response.message.shop_by_category) {
                    const items = response.message.shop_by_category
                        .filter((item: any) => item.display_name || item.value) // Filter out if both are missing
                        .map((item: any) => ({
                            displayName: item.display_name || item.value, // Fallback to value if display_name is missing
                            value: item.value,
                            thumbnail: item.thumbnail
                                ? (item.thumbnail.startsWith('http') ? item.thumbnail : `${baseUrl}${item.thumbnail}`)
                                : null
                        }))

                    return {
                        categories: items,
                        filterField: response.message.filter_field
                    }
                }
                return { categories: [], filterField: '' }
            } catch (e) {
                console.error('Failed to fetch shop by category:', e)
                return { categories: [], filterField: '' }
            }
        }
    }
}
