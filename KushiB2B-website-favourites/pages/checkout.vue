<template>
  <div class="checkout-page">
    <div class="container">
      <Breadcrumbs :breadcrumbs="breadcrumbs" />
      
      <h1>Checkout</h1>
      
      <div class="checkout-layout">
        <!-- Checkout Steps -->
        <div class="checkout-main">
          <!-- Progress Steps -->
          <div class="checkout-steps">
            <div 
              v-for="(stepItem, index) in steps" 
              :key="stepItem"
              :class="['step', { active: currentStep === index + 1, completed: currentStep > index + 1 }]"
            >
              <div class="step-number">{{ index + 1 }}</div>
              <span>{{ stepItem }}</span>
            </div>
          </div>
          
          <!-- Step 1: Shipping Address -->
          <div v-if="currentStep === 1" class="checkout-section">
            <h2>Shipping Address</h2>
            
            <div v-if="savedAddresses.length > 0" class="saved-addresses">
              <div 
                v-for="addr in savedAddresses" 
                :key="addr.id"
                :class="['address-card', { selected: selectedAddress === addr.id }]"
                @click="selectedAddress = addr.id"
              >
                <div class="address-header">
                  <strong>{{ addr.businessName }}</strong>
                  <span v-if="addr.isDefault" class="badge badge-primary">Default</span>
                </div>
                <p>{{ addr.contactPerson }}</p>
                <p>{{ addr.address }}</p>
                <p>{{ addr.city }}, {{ addr.state }} - {{ addr.pincode }}</p>
                <p>{{ addr.phone }}</p>
              </div>
            </div>
            
            <button @click="showAddressForm = !showAddressForm" class="btn btn-outline">
              {{ showAddressForm ? 'Cancel' : '+ Add New Address' }}
            </button>
            
            <form v-if="showAddressForm" @submit.prevent="saveAddress" class="address-form">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Business Name *</label>
                  <input v-model="newAddress.businessName" required class="form-input" />
                </div>
                <div class="form-group">
                  <label class="form-label">Contact Person *</label>
                  <input v-model="newAddress.contactPerson" required class="form-input" />
                </div>
              </div>
              
              <div class="form-group">
                <label class="form-label">Address Line 1 *</label>
                <input v-model="newAddress.address1" required class="form-input" />
              </div>
              
              <div class="form-group">
                <label class="form-label">Address Line 2</label>
                <input v-model="newAddress.address2" class="form-input" />
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">City *</label>
                  <input v-model="newAddress.city" required class="form-input" />
                </div>
                <div class="form-group">
                  <label class="form-label">State *</label>
                  <input v-model="newAddress.state" required class="form-input" />
                </div>
                <div class="form-group">
                  <label class="form-label">Pincode *</label>
                  <input v-model="newAddress.pincode" required class="form-input" />
                </div>
              </div>
              
              <div class="form-group">
                <label class="form-label">Phone *</label>
                <input v-model="newAddress.phone" required type="tel" class="form-input" />
              </div>
              
              <button type="submit" class="btn btn-primary">Save Address</button>
            </form>
          </div>
          
          <!-- Step 2: Delivery Options -->
          <div v-if="currentStep === 2" class="checkout-section">
            <h2>Delivery Options</h2>
            
            <div class="delivery-options">
              <label 
                v-for="option in deliveryOptions" 
                :key="option.id"
                :class="['delivery-option', { selected: selectedDelivery === option.id }]"
              >
                <input 
                  v-model="selectedDelivery" 
                  :value="option.id" 
                  type="radio" 
                  name="delivery"
                />
                <div class="option-content">
                  <strong>{{ option.name }}</strong>
                  <p>{{ option.description }}</p>
                  <span class="option-price">{{ option.price > 0 ? `+₹${option.price}` : 'Free' }}</span>
                </div>
              </label>
            </div>
            
            <div class="form-group">
              <label class="form-label">Special Instructions (Optional)</label>
              <textarea v-model="specialInstructions" class="form-textarea"></textarea>
            </div>
          </div>
          
          <!-- Step 3: Payment Method -->
          <div v-if="currentStep === 3" class="checkout-section">
            <h2>Payment Method</h2>
            
            <div class="payment-methods">
              <label 
                v-for="method in paymentMethods" 
                :key="method.id"
                :class="['payment-method', { selected: selectedPayment === method.id }]"
              >
                <input 
                  v-model="selectedPayment" 
                  :value="method.id" 
                  type="radio" 
                  name="payment"
                />
                <div class="method-content">
                  <span class="method-icon">{{ method.icon }}</span>
                  <div>
                    <strong>{{ method.name }}</strong>
                    <p>{{ method.description }}</p>
                  </div>
                </div>
              </label>
            </div>
          </div>
          
          <!-- Step 4: Review Order -->
          <div v-if="currentStep === 4" class="checkout-section">
            <h2>Review Your Order</h2>
            
            <div class="review-section">
              <h3>Shipping Address</h3>
              <div class="review-info">
                <p><strong>Business Name:</strong> Sample Business Inc.</p>
                <p><strong>Address:</strong> 123 Business Street, Mumbai, Maharashtra - 400001</p>
              </div>
            </div>
            
            <div class="review-section">
              <h3>Delivery Method</h3>
              <div class="review-info">
                <p>Standard Delivery - 7-10 business days</p>
              </div>
            </div>
            
            <div class="review-section">
              <h3>Payment Method</h3>
              <div class="review-info">
                <p>Payment against invoice (Net 30)</p>
              </div>
            </div>
            
            <div class="review-section">
              <h3>Order Items</h3>
              <div class="order-items">
                <div v-for="item in cartStore.items" :key="item.product.id" class="review-item">
                  <strong>{{ item.product.name }}</strong>
                  <span>{{ item.quantity }} × ₹{{ item.product.basePrice }}</span>
                </div>
              </div>
            </div>
            
            <label class="checkbox-label">
              <input v-model="acceptTerms" type="checkbox" required />
              <span>I agree to the <NuxtLink to="/terms" class="link">Terms & Conditions</NuxtLink></span>
            </label>
          </div>
          
          <!-- Navigation Buttons -->
          <div class="checkout-actions">
            <button 
              v-if="currentStep > 1" 
              @click="prevStep" 
              class="btn btn-secondary"
            >
              Back
            </button>
            <button 
              v-if="currentStep < 4" 
              @click="nextStep" 
              class="btn btn-primary"
              :disabled="!canProceed"
            >
              Continue
            </button>
            <button 
              v-if="currentStep === 4" 
              @click="placeOrder" 
              class="btn btn-accent btn-lg"
              :disabled="!acceptTerms"
            >
              Place Order
            </button>
          </div>
        </div>
        
        <!-- Order Summary Sidebar -->
        <div class="order-summary card">
          <h2>Order Summary</h2>
          
          <div class="summary-items">
            <div v-for="item in cartStore.items" :key="item.product.id" class="summary-item">
              <span>{{ item.product.name }} ({{ item.quantity }})</span>
              <strong>₹{{ (item.product.basePrice * item.quantity).toLocaleString() }}</strong>
            </div>
          </div>
          
          <div class="summary-totals">
            <div class="summary-row">
              <span>Subtotal:</span>
              <strong>₹{{ cartStore.subtotal.toLocaleString() }}</strong>
            </div>
            <div class="summary-row">
              <span>Delivery:</span>
              <strong>{{ deliveryCost > 0 ? `₹${deliveryCost}` : 'Free' }}</strong>
            </div>
            <div class="summary-row">
              <span>GST (18%):</span>
              <strong>₹{{ cartStore.tax.toLocaleString() }}</strong>
            </div>
            <div class="summary-total">
              <span>Total:</span>
              <strong>₹{{ (cartStore.total + deliveryCost).toLocaleString() }}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCartStore } from '~/stores/cart'
import { useRouter } from 'vue-router'

const cartStore = useCartStore()
const router = useRouter()

onMounted(() => {
  cartStore.loadFromLocalStorage()
  if (cartStore.items.length === 0) {
    router.push('/cart')
  }
})

const breadcrumbs = [
  { label: 'Home', path: '/' },
  { label: 'Cart', path: '/cart' },
  { label: 'Checkout', path: '/checkout' }
]

const steps = ['Shipping', 'Delivery', 'Payment', 'Review']
const currentStep = ref(1)

// Step 1: Address
const savedAddresses = ref([
  {
    id: '1',
    businessName: 'Sample Business Inc.',
    contactPerson: 'John Doe',
    address: '123 Business Street',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    phone: '+91 98765 43210',
    isDefault: true
  }
])
const selectedAddress = ref('1')
const showAddressForm = ref(false)
const newAddress = ref({
  businessName: '',
  contactPerson: '',
  address1: '',
  address2: '',
  city: '',
  state: '',
  pincode: '',
  phone: ''
})

// Step 2: Delivery
const deliveryOptions = [
  { id: 'standard', name: 'Standard Delivery', description: '7-10 business days', price: 0 },
  { id: 'express', name: 'Express Delivery', description: '3-5 business days', price: 500 }
]
const selectedDelivery = ref('standard')
const specialInstructions = ref('')

// Step 3: Payment
const paymentMethods = [
  { id: 'card', name: 'Credit/Debit Card', description: 'Pay securely with your card', icon: '💳' },
  { id: 'upi', name: 'UPI', description: 'Pay via UPI apps', icon: '📱' },
  { id: 'netbanking', name: 'Net Banking', description: 'Pay via internet banking', icon: '🏦' },
  { id: 'invoice', name: 'Payment against Invoice', description: 'For approved B2B customers (Net 30)', icon: '📄' }
]
const selectedPayment = ref('invoice')

// Step 4: Review
const acceptTerms = ref(false)

const deliveryCost = computed(() => {
  const option = deliveryOptions.find(o => o.id === selectedDelivery.value)
  return option?.price || 0
})

const canProceed = computed(() => {
  if (currentStep.value === 1) return selectedAddress.value || false
  if (currentStep.value === 2) return selectedDelivery.value || false
  if (currentStep.value === 3) return selectedPayment.value || false
  return true
})

const nextStep = () => {
  if (currentStep.value < 4) currentStep.value++
}

const prevStep = () => {
  if (currentStep.value > 1) currentStep.value--
}

const saveAddress = () => {
  // In real app, save to backend
  const id = Date.now().toString()
  savedAddresses.value.push({
    id,
    ...newAddress.value,
    address: `${newAddress.value.address1}, ${newAddress.value.address2}`,
    isDefault: false
  })
  selectedAddress.value = id
  showAddressForm.value = false
  // Reset form
  newAddress.value = {
    businessName: '',
    contactPerson: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    pincode: '',
    phone: ''
  }
}

const placeOrder = () => {
  // In real app, send to backend
  alert('Order placed successfully! Order ID: #ORD-' + Date.now())
  cartStore.clearCart()
  router.push('/account/orders')
}

useHead({
  title: 'Checkout - Beyond Invitation'
})
</script>

<style scoped>
.checkout-page h1 {
  margin-bottom: var(--spacing-xl);
}

.checkout-layout {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: var(--spacing-2xl);
}

.checkout-steps {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--spacing-2xl);
  position: relative;
}

.checkout-steps::before {
  content: '';
  position: absolute;
  top: 20px;
  left: 40px;
  right: 40px;
  height: 2px;
  background: var(--color-gray-300);
  z-index: 0;
}

.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-sm);
  position: relative;
  z-index: 1;
  flex: 1;
}

.step-number {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-gray-300);
  color: var(--color-white);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  transition: all var(--transition-base);
}

.step.active .step-number {
  background: var(--color-primary);
}

.step.completed .step-number {
  background: var(--color-success);
}

.checkout-section {
  background: var(--color-white);
  padding: var(--spacing-2xl);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  margin-bottom: var(--spacing-xl);
}

.checkout-section h2 {
  margin-bottom: var(--spacing-xl);
}

.saved-addresses {
  display: grid;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}

.address-card {
  padding: var(--spacing-lg);
  border: 2px solid var(--color-gray-200);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-base);
}

.address-card.selected {
  border-color: var(--color-primary);
  background: var(--color-primary-light);
  background: rgba(139, 67, 102, 0.05);
}

.address-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--spacing-sm);
}

.address-card p {
  margin: 0;
  font-size: 0.875rem;
  color: var(--color-gray-600);
}

.address-form {
  margin-top: var(--spacing-lg);
  padding: var(--spacing-lg);
  background: var(--color-gray-50);
  border-radius: var(--radius-md);
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-md);
}

.delivery-options,
.payment-methods {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.delivery-option,
.payment-method {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  border: 2px solid var(--color-gray-200);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-base);
}

.delivery-option.selected,
.payment-method.selected {
  border-color: var(--color-primary);
  background: rgba(139, 67, 102, 0.05);
}

.option-content,
.method-content {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.method-content {
  gap: var(--spacing-md);
}

.method-icon {
  font-size: 2rem;
}

.option-price {
  font-weight: 700;
  color: var(--color-primary);
}

.review-section {
  margin-bottom: var(--spacing-xl);
  padding-bottom: var(--spacing-xl);
  border-bottom: 1px solid var(--color-gray-200);
}

.review-section:last-of-type {
  border-bottom: none;
}

.review-section h3 {
  font-size: 1.125rem;
  margin-bottom: var(--spacing-md);
}

.review-info p {
  margin: var(--spacing-xs) 0;
  color: var(--color-gray-700);
}

.order-items {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.review-item {
  display: flex;
  justify-content: space-between;
  padding: var(--spacing-sm) 0;
}

.checkout-actions {
  display: flex;
  gap: var(--spacing-md);
  justify-content: flex-end;
}

.order-summary {
  position: sticky;
  top: 100px;
  height: fit-content;
}

.order-summary h2 {
  font-size: 1.5rem;
  margin-bottom: var(--spacing-lg);
}

.summary-items {
  margin-bottom: var(--spacing-lg);
  padding-bottom: var(--spacing-lg);
  border-bottom: 1px solid var(--color-gray-200);
}

.summary-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--spacing-sm);
  font-size: 0.875rem;
}

.summary-totals {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.summary-row {
  display: flex;
  justify-content: space-between;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  padding-top: var(--spacing-lg);
  margin-top: var(--spacing-lg);
  border-top: 2px solid var(--color-gray-300);
  font-size: 1.25rem;
}

@media (max-width: 1024px) {
  .checkout-layout {
    grid-template-columns: 1fr;
  }
  
  .order-summary {
    position: static;
  }
}
</style>
