
import { ref } from 'vue'

export const useCreditLimit = () => {
    const creditLimitData = ref({
        credit_limit: 0,
        outstanding_amount: 0,
        balance: 0,
        currency: '₹'
    })
    const loading = ref(false)
    const error = ref(null)

    interface CreditLimitResponse {
        credit_limit: number
        outstanding_amount: number
        balance: number
        currency: string
    }

    const fetchCreditLimit = async () => {
        loading.value = true
        error.value = null
        try {
            const data = await $fetch<CreditLimitResponse>('/api/reports/credit-limit')
            if (data) {
                creditLimitData.value = data
            }
        } catch (err: any) {
            console.error('Failed to fetch credit limit:', err)
            error.value = err
        } finally {
            loading.value = false
        }
    }

    return {
        creditLimitData,
        loading,
        error,
        fetchCreditLimit
    }
}
