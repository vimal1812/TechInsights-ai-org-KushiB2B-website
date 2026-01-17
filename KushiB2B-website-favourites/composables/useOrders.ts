
import { ref } from 'vue'

export const useOrders = () => {

    interface Order {
        name: string
        transaction_date: string
        status: string
        grand_total: number
        currency: string
        item_count?: number // Optional since our bulk API might not return it
    }

    const orders = ref<Order[]>([])
    const total = ref(0)
    const page = ref(1)
    const limit = ref(20)
    const loading = ref(false)
    const error = ref(null)

    const fetchOrders = async (p = 1) => {
        page.value = p
        loading.value = true
        error.value = null
        try {
            const data = await $fetch<{ orders: Order[], total: number }>('/api/reports/orders', {
                params: {
                    page: page.value,
                    limit: limit.value
                }
            })

            if (data) {
                orders.value = data.orders
                // total.value = data.total // API 'orders.get.ts' didn't return total count yet, assuming just lists for now
            }
        } catch (err: any) {
            console.error('Failed to fetch orders:', err)
            error.value = err
        } finally {
            loading.value = false
        }
    }

    return {
        orders,
        total,
        page,
        loading,
        error,
        fetchOrders
    }
}
