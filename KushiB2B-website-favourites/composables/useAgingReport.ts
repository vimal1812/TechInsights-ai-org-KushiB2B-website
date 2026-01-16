export const useAgingReport = () => {
    const agingBuckets = useState<any[]>('agingBuckets', () => [])
    const loading = useState<boolean>('agingLoading', () => false)
    const error = useState<any>('agingError', () => null)

    // Invoice State
    const invoices = useState<any[]>('dashboardInvoices', () => [])
    const invoicesLoading = useState<boolean>('invoicesLoading', () => false)
    const pagination = useState<any>('invoicesPagination', () => ({ page: 1, total: 0, totalPages: 0 }))
    const activeBucket = useState<string | null>('activeBucket', () => null)

    const fetchAgingReport = async () => {
        // Prevent concurrent fetches if already loading? 
        // No, user might want to retry.
        loading.value = true
        error.value = null
        try {
            console.log('Fetching aging report via $fetch...')
            const data = await $fetch<any>('/api/reports/aging')

            if (data && data.buckets) {
                agingBuckets.value = data.buckets
            } else {
                agingBuckets.value = []
            }
        } catch (e) {
            console.error('Failed to fetch aging report', e)
            error.value = e
            agingBuckets.value = []
        } finally {
            loading.value = false
        }
    }

    const fetchInvoices = async (page = 1) => {
        invoicesLoading.value = true
        try {
            const params: any = { page, pageSize: 10 }
            if (activeBucket.value) {
                params.bucket = activeBucket.value
            }

            const data = await $fetch<any>('/api/reports/invoices', { params })

            invoices.value = data.invoices || []
            pagination.value = {
                page: data.page,
                total: data.total,
                totalPages: data.totalPages
            }
        } catch (e) {
            console.error('Failed to fetch invoices', e)
            invoices.value = []
        } finally {
            invoicesLoading.value = false
        }
    }

    const setActiveBucket = async (bucketId: string | null) => {
        if (activeBucket.value === bucketId) {
            activeBucket.value = null // Toggle off
        } else {
            activeBucket.value = bucketId
        }
        await fetchInvoices(1) // Reset to page 1 on bucket change
    }

    return {
        agingBuckets,
        loading,
        error,
        fetchAgingReport,
        invoices,
        invoicesLoading,
        pagination,
        activeBucket,
        fetchInvoices,
        setActiveBucket
    }
}
