import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
    state: () => ({
        items: [] as any[],
        promoCode: null as string | null,
        discount: 0
    }),

    getters: {
        itemCount: (state) => state.items.reduce((total, item) => total + item.quantity, 0),

        subtotal: (state) => state.items.reduce((total, item) => {
            return total + (item.product.basePrice * item.quantity)
        }, 0),

        totalDiscount: (state) => {
            const itemDiscounts = state.items.reduce((total, item) => {
                if (item.product.discount) {
                    const discountAmount = (item.product.originalPrice - item.product.basePrice) * item.quantity
                    return total + discountAmount
                }
                return total
            }, 0)
            return itemDiscounts + state.discount
        },

        tax: (state) => {
            const subtotal = state.items.reduce((total, item) => {
                return total + (item.product.basePrice * item.quantity)
            }, 0)
            return subtotal * 0.18 // 18% GST
        },

        total: (state) => {
            const subtotal = state.items.reduce((total, item) => {
                return total + (item.product.basePrice * item.quantity)
            }, 0)
            const tax = subtotal * 0.18
            return subtotal - state.discount + tax
        }
    },

    actions: {
        addItem(product: any, quantity: number = 1) {
            const existingItem = this.items.find(item => item.product.id === product.id)

            if (existingItem) {
                existingItem.quantity += quantity
            } else {
                this.items.push({
                    product,
                    quantity: Math.max(quantity, product.moq || 1)
                })
            }

            this.saveToLocalStorage()
        },

        removeItem(productId: string) {
            this.items = this.items.filter(item => item.product.id !== productId)
            this.saveToLocalStorage()
        },

        updateQuantity(productId: string, quantity: number) {
            const item = this.items.find(item => item.product.id === productId)
            if (item) {
                item.quantity = Math.max(quantity, item.product.moq || 1)
                this.saveToLocalStorage()
            }
        },

        applyPromoCode(code: string) {
            // Dummy promo code logic
            const validCodes: Record<string, number> = {
                'SAVE10': 0.10,
                'SAVE20': 0.20,
                'BULK50': 0.15
            }

            if (validCodes[code]) {
                this.promoCode = code
                this.discount = this.subtotal * validCodes[code]
                return { success: true, message: `Promo code applied! ${validCodes[code] * 100}% off` }
            }

            return { success: false, message: 'Invalid promo code' }
        },

        removePromoCode() {
            this.promoCode = null
            this.discount = 0
        },

        clearCart() {
            this.items = []
            this.promoCode = null
            this.discount = 0
            this.saveToLocalStorage()
        },

        saveToLocalStorage() {
            if (process.client) {
                localStorage.setItem('cart', JSON.stringify(this.items))
            }
        },

        loadFromLocalStorage() {
            if (process.client) {
                const saved = localStorage.getItem('cart')
                if (saved) {
                    this.items = JSON.parse(saved)
                }
            }
        }
    }
})
