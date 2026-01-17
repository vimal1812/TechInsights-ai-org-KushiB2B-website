
import { ref } from 'vue'

export const useRecentOrders = () => {

    interface RecentOrder {
        name: string
        transaction_date: string
        item_count: number
        status: string
        grand_total: number
    }

    const recentOrders = ref<RecentOrder[]>([])
    const loading = ref(false)
    const error = ref(null)

    const fetchRecentOrders = async () => {
        loading.value = true
        error.value = null
        try {
            const data = await $fetch<RecentOrder[]>('/api/reports/recent-orders')
            if (data) {
                recentOrders.value = data
            }
        } catch (err: any) {
            console.error('Failed to fetch recent orders:', err)
            error.value = err
        } finally {
            loading.value = false
        }
    }

    return {
        recentOrders,
        loading,
        error,
        fetchRecentOrders
    }
}
