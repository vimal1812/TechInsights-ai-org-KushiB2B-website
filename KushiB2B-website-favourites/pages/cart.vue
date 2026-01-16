<template>
  <div class="cart-page">
    <div class="container">
      <Breadcrumbs :breadcrumbs="breadcrumbs" />
      
      <h1>Shopping Cart</h1>
      
      <div v-if="cartStore.items.length === 0" class="empty-cart">
        <h2>Your cart is empty</h2>
        <p>Start adding products to your cart</p>
        <NuxtLink to="/products" class="btn btn-primary btn-lg">
          Browse Products
        </NuxtLink>
      </div>
      
      <div v-else class="cart-layout">
        <!-- Cart Items -->
        <div class="cart-items">
          <div v-for="item in cartStore.items" :key="item.product.id" class="cart-item card">
            <div class="item-image">
              <div class="image-placeholder">{{ item.product.name }}</div>
            </div>
            
            <div class="item-details">
              <NuxtLink :to="`/products/${item.product.id}`">
                <h3>{{ item.product.name }}</h3>
              </NuxtLink>
              <p class="item-meta">
                <span>SKU: {{ item.product.id }}</span>
                <span v-if="item.product.moq">MOQ: {{ item.product.moq }} pcs</span>
              </p>
              <p class="item-price">₹{{ item.product.basePrice }} per unit</p>
            </div>
            
            <div class="item-quantity">
              <label>Quantity:</label>
              <div class="quantity-control">
                <button @click="decreaseQuantity(item)">-</button>
                <input 
                  :value="item.quantity" 
                  @input="updateQuantity(item, $event.target.value)"
                  type="number"
                  :min="item.product.moq || 1"
                />
                <button @click="increaseQuantity(item)">+</button>
              </div>
            </div>
            
            <div class="item-total">
              <strong>₹{{ (item.product.basePrice * item.quantity).toLocaleString() }}</strong>
            </div>
            
            <button class="item-remove" @click="removeItem(item.product.id)">
              ×
            </button>
          </div>
        </div>
        
        <!-- Cart Summary -->
        <div class="cart-summary card">
          <h2>Order Summary</h2>
          
          <div class="summary-row">
            <span>Subtotal ({{ cartStore.itemCount }} items):</span>
            <strong>₹{{ cartStore.subtotal.toLocaleString() }}</strong>
          </div>
          
          <div v-if="cartStore.totalDiscount > 0" class="summary-row discount">
            <span>Discount:</span>
            <strong>-₹{{ cartStore.totalDiscount.toLocaleString() }}</strong>
          </div>
          
          <div class="summary-row">
            <span>GST (18%):</span>
            <strong>₹{{ cartStore.tax.toLocaleString() }}</strong>
          </div>
          
          <div class="promo-code">
            <input 
              v-model="promoCode"
              type="text" 
              placeholder="Enter promo code"
              class="form-input"
            />
            <button @click="applyPromo" class="btn btn-secondary btn-sm">
              Apply
            </button>
          </div>
          
          <div v-if="promoMessage" :class="['promo-message', promoSuccess ? 'success' : 'error']">
            {{ promoMessage }}
          </div>
          
          <div class="summary-total">
            <span>Total:</span>
            <strong>₹{{ cartStore.total.toLocaleString() }}</strong>
          </div>
          
          <NuxtLink to="/checkout" class="btn btn-accent btn-lg checkout-btn">
            Proceed to Checkout
          </NuxtLink>
          
          <NuxtLink to="/products" class="continue-shopping">
            Continue Shopping
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '~/stores/cart'
import { useAuthStore } from '~/stores/auth'

const cartStore = useCartStore()
const promoCode = ref('')
const promoMessage = ref('')
const promoSuccess = ref(false)

const breadcrumbs = [
  { label: 'Home', path: '/' },
  { label: 'Shopping Cart', path: '/cart' }
]

// Load cart from localStorage on mount
onMounted(() => {
  if (!useAuthStore().isLoggedIn) {
      navigateTo({
          path: '/login',
          query: { redirect: '/cart' }
      })
      return
  }
  cartStore.loadFromLocalStorage()
})

const decreaseQuantity = (item) => {
  const newQty = item.quantity - (item.product.moq || 1)
  if (newQty >= (item.product.moq || 1)) {
    cartStore.updateQuantity(item.product.id, newQty)
  }
}

const increaseQuantity = (item) => {
  cartStore.updateQuantity(item.product.id, item.quantity + (item.product.moq || 1))
}

const updateQuantity = (item, value) => {
  const qty = parseInt(value) || item.product.moq || 1
  cartStore.updateQuantity(item.product.id, Math.max(qty, item.product.moq || 1))
}

const removeItem = (productId) => {
  if (confirm('Remove this item from cart?')) {
    cartStore.removeItem(productId)
  }
}

const applyPromo = () => {
  const result = cartStore.applyPromoCode(promoCode.value)
  promoMessage.value = result.message
  promoSuccess.value = result.success
  if (result.success) {
    promoCode.value = ''
  }
  setTimeout(() => {
    promoMessage.value = ''
  }, 3000)
}

useHead({
  title: 'Shopping Cart - Beyond Invitation'
})
</script>

<style scoped>
.cart-page h1 {
  margin-bottom: var(--spacing-xl);
}

.empty-cart {
  text-align: center;
  padding: var(--spacing-3xl);
  background-color: var(--color-gray-50);
  border-radius: var(--radius-lg);
}

.empty-cart h2 {
  color: var(--color-gray-600);
  margin-bottom: var(--spacing-md);
}

.cart-layout {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: var(--spacing-2xl);
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.cart-item {
  display: grid;
  grid-template-columns: 120px 1fr 150px 120px auto;
  gap: var(--spacing-lg);
  align-items: center;
  padding: var(--spacing-lg);
  position: relative;
}

.item-image {
  border-radius: var(--radius-md);
  overflow: hidden;
}

.image-placeholder {
  background: var(--color-gray-100);
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  text-align: center;
  padding: var(--spacing-xs);
}

.item-details h3 {
  font-size: 1.125rem;
  margin-bottom: var(--spacing-xs);
}

.item-meta {
  font-size: 0.875rem;
  color: var(--color-gray-500);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.item-price {
  color: var(--color-primary);
  font-weight: 600;
}

.item-quantity label {
  display: block;
  font-size: 0.875rem;
  margin-bottom: var(--spacing-xs);
  font-weight: 600;
}

.quantity-control {
  display: flex;
  gap: var(--spacing-xs);
}

.quantity-control button {
  width: 32px;
  height: 32px;
  border: 1px solid var(--color-gray-300);
  background: var(--color-white);
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.quantity-control input {
  width: 60px;
  text-align: center;
  padding: var(--spacing-xs);
  border: 1px solid var(--color-gray-300);
  border-radius: var(--radius-sm);
}

.item-total {
  text-align: right;
}

.item-total strong {
  font-size: 1.25rem;
  color: var(--color-primary);
}

.item-remove {
  position: absolute;
  top: var(--spacing-sm);
  right: var(--spacing-sm);
  width: 32px;
  height: 32px;
  border: none;
  background: var(--color-gray-200);
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.5rem;
  line-height: 1;
  color: var(--color-gray-600);
  transition: all var(--transition-base);
}

.item-remove:hover {
  background: var(--color-error);
  color: var(--color-white);
}

.cart-summary {
  position: sticky;
  top: 100px;
  height: fit-content;
}

.cart-summary h2 {
  font-size: 1.5rem;
  margin-bottom: var(--spacing-lg);
  padding-bottom: var(--spacing-md);
  border-bottom: 1px solid var(--color-gray-200);
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--spacing-md);
  font-size: 0.95rem;
}

.summary-row.discount {
  color: var(--color-success);
}

.promo-code {
  display: flex;
  gap: var(--spacing-sm);
  margin: var(--spacing-lg) 0;
}

.promo-code .form-input {
  flex: 1;
}

.promo-message {
  padding: var(--spacing-sm);
  border-radius: var(--radius-sm);
  margin-bottom: var(--spacing-md);
  font-size: 0.875rem;
}

.promo-message.success {
  background: var(--color-success-bg);
  color: var(--color-success-text);
}

.promo-message.error {
  background: var(--color-error-bg);
  color: var(--color-error-text);
}

.summary-total {
  display: flex;
  justify-content: space-between;
  padding: var(--spacing-lg) 0;
  margin: var(--spacing-lg) 0;
  border-top: 2px solid var(--color-gray-300);
  border-bottom: 2px solid var(--color-gray-300);
  font-size: 1.25rem;
}

.checkout-btn {
  width: 100%;
  margin-bottom: var(--spacing-md);
}

.continue-shopping {
  display: block;
  text-align: center;
  color: var(--color-primary);
  font-weight: 500;
}

@media (max-width: 1024px) {
  .cart-layout {
    grid-template-columns: 1fr;
  }
  
  .cart-summary {
    position: static;
  }
  
  .cart-item {
    grid-template-columns: 1fr;
  }
  
  .item-remove {
    top: var(--spacing-md);
    right: var(--spacing-md);
  }
}
</style>
