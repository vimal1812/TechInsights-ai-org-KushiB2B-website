<template>
  <div v-if="product" class="product-detail-page">
    <div class="container">
      <Breadcrumbs :breadcrumbs="breadcrumbs" />
      
      <div class="product-detail-layout">
        <!-- Product Gallery -->
        <div class="product-gallery">
          <div 
            class="main-image" 
            @mousemove="handleMouseMove" 
            @mouseleave="resetZoom"
            ref="imageContainer"
          >
            <img 
              v-if="product.image" 
              :src="product.image" 
              :alt="product.name" 
              class="zoom-img"
              :style="zoomStyle"
            />
            <div v-else class="image-placeholder">
              {{ product.name }}
            </div>
          </div>
          <div class="thumbnail-gallery">
            <div v-for="i in 4" :key="i" class="thumbnail">
              <div class="thumbnail-placeholder">{{ i }}</div>
            </div>
          </div>
        </div>
        
        <!-- Product Info -->
        <div class="product-info">
          <h1>{{ product.name }}</h1>
          
          <div class="rating-section">
            <div class="stars">
              <svg v-for="n in Math.floor(product.rating || 0)" :key="n" class="star-icon filled" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <span class="review-link">({{ product.reviewCount }} reviews)</span>
            <span class="sku">SKU: {{ product.id }}</span>
          </div>
          
          <div class="price-display">
            <div v-if="product.tierPricing" class="tier-pricing">
              <h3>Tiered Pricing</h3>
              <table class="pricing-table">
                <thead>
                  <tr>
                    <th>Quantity</th>
                    <th>Price per Unit</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="tier in tierPricing" :key="tier.minQty">
                    <td>{{ tier.minQty }}{{ tier.maxQty ? ` - ${tier.maxQty}` : '+' }}</td>
                    <td>₹{{ tier.price }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div v-else class="simple-price">
              <span class="price">₹{{ product.basePrice }}</span>
              <span v-if="product.originalPrice" class="original">₹{{ product.originalPrice }}</span>
            </div>
          </div>
          
          <div class="product-meta-info">
            <div class="meta-item">
              <strong>Material:</strong> {{ product.material }}
            </div>
            <div class="meta-item">
              <strong>Theme:</strong> {{ product.theme }}
            </div>
            <div class="meta-item">
              <strong>MOQ:</strong> {{ product.moq }} pieces
            </div>
            <div class="meta-item">
              <strong>Stock:</strong> 
              <span v-if="product.stockStatus === 'In Stock'" class="text-success">
                 {{ product.stock > 0 ? `${product.stock} available` : 'Available' }}
              </span>
              <span v-else-if="product.stockStatus === 'In Process'" class="text-info">
                 In Process
              </span>
              <span v-else class="text-danger">
                 Out of Stock
              </span>
            </div>
            <div v-if="product.customizable" class="meta-item">
              <span class="badge badge-accent">✨ Customizable</span>
            </div>
          </div>
          
          <!-- Quantity & Actions -->
          <div class="action-section">
            <div class="quantity-selector">
              <label>Quantity:</label>
              <div class="quantity-input">
                <button @click="decreaseQuantity">-</button>
                <input v-model.number="quantity" type="number" :min="product.moq" />
                <button @click="increaseQuantity">+</button>
              </div>
              <span class="moq-note">Min. order: {{ product.moq }}</span>
            </div>
            
            <div class="action-buttons">
              <button 
                class="btn btn-primary btn-lg" 
                @click="addToCart"
                :disabled="product.stockStatus !== 'In Stock'"
              >
                Add to Cart - ₹{{ totalPrice }}
              </button>
              <button class="btn btn-accent btn-lg" @click="requestQuote">
                Request Quote
              </button>
            </div>
            
            <div class="secondary-actions">
              <button class="btn btn-outline" @click="toggleFavorite">
                {{ isFavorite ? '❤️' : '🤍' }} Add to Favorites
              </button>
              <button class="btn btn-outline" @click="requestSample">
                📦 Request Sample
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Tabs Section -->
      <div class="product-tabs">
        <div class="tab-headers">
          <button 
            v-for="tab in tabs" 
            :key="tab"
            :class="{ active: activeTab === tab }"
            @click="activeTab = tab"
          >
            {{ tab }}
          </button>
        </div>
        
        <div class="tab-content">
          <!-- Description Tab -->
          <div v-if="activeTab === 'Description'" class="tab-panel">
            <h3>Product Description</h3>
            <p>{{ product.description }}</p>
            <p>Perfect for {{ product.occasion }} occasions. Our {{ product.theme }} theme design combines elegance with cultural richness.</p>
          </div>
          
          <!-- Specifications Tab -->
          <div v-if="activeTab === 'Specifications'" class="tab-panel">
            <h3>Technical Specifications</h3>
            <table class="specs-table">
              <tbody>
                <tr>
                  <td><strong>Material:</strong></td>
                  <td>{{ product.material }}</td>
                </tr>
                <tr>
                  <td><strong>Theme:</strong></td>
                  <td>{{ product.theme }}</td>
                </tr>
                <tr>
                  <td><strong>Occasion:</strong></td>
                  <td>{{ product.occasion }}</td>
                </tr>
                <tr>
                  <td><strong>Customization:</strong></td>
                  <td>{{ product.customizable ? 'Available' : 'Not Available' }}</td>
                </tr>
                <tr>
                  <td><strong>MOQ:</strong></td>
                  <td>{{ product.moq }} pieces</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <!-- Reviews Tab -->
          <div v-if="activeTab === 'Reviews'" class="tab-panel">
            <h3>Customer Reviews ({{ reviews.length }})</h3>
            <div v-for="review in reviews" :key="review.id" class="review-card">
              <div class="review-header">
                <div>
                  <strong>{{ review.author }}</strong>
                  <span class="business">{{ review.businessName }}</span>
                </div>
                <div class="review-rating">
                  <svg v-for="n in (review.rating || 0)" :key="n" class="star-icon filled" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
              </div>
              <h4>{{ review.title }}</h4>
              <p>{{ review.content }}</p>
              <div class="review-meta">
                <span>{{ review.date }}</span>
                <span v-if="review.verified" class="verified-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                  Verified Purchase
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Related Products -->
      <section class="related-products">
        <h2>Related Products</h2>
        <div class="grid grid-cols-4">
          <ProductCard
            v-for="relatedProduct in relatedProducts"
            :key="relatedProduct.id"
            :product="relatedProduct"
          />
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '~/stores/cart'
import { useFrappeProducts } from '~/composables/useFrappeProducts'
import { useAuthAction } from '~/composables/useAuthAction'

const route = useRoute()
const cartStore = useCartStore()
const { getProductById, getTierPricing, getProductReviews, getRelatedProducts } = useFrappeProducts()

const productId = String(route.params.id)
const product = ref(null)
const tierPricing = ref([])
const reviews = ref([])
const relatedProducts = ref([])
const loading = ref(true)

const quantity = ref(1)
const isFavorite = ref(false)
const activeTab = ref('Description')
const tabs = ['Description', 'Specifications', 'Reviews']

// Zoom functionality
const imageContainer = ref(null)
const zoomLevel = 1.5
const zoomX = ref(50)
const zoomY = ref(50)
const isZooming = ref(false)

const zoomStyle = computed(() => {
  if (!isZooming.value) {
    return {
      transform: 'scale(1)',
      transformOrigin: 'center center'
    }
  }
  return {
    transform: `scale(${zoomLevel})`,
    transformOrigin: `${zoomX.value}% ${zoomY.value}%`
  }
})

const handleMouseMove = (e) => {
  if (!imageContainer.value) return
  isZooming.value = true
  const rect = imageContainer.value.getBoundingClientRect()
  zoomX.value = ((e.clientX - rect.left) / rect.width) * 100
  zoomY.value = ((e.clientY - rect.top) / rect.height) * 100
}

const resetZoom = () => {
  isZooming.value = false
  zoomX.value = 50
  zoomY.value = 50
}

onMounted(async () => {
    product.value = await getProductById(productId)
    if (product.value) {
        quantity.value = product.value.moq || 1
        isFavorite.value = product.value.wished || false
        
        tierPricing.value = getTierPricing(productId)
        reviews.value = getProductReviews(productId)
        relatedProducts.value = await getRelatedProducts(productId)
    }
    loading.value = false
})

const breadcrumbs = computed(() => [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: product.value?.name || 'Product', path: `/products/${productId}` }
])


const totalPrice = computed(() => {
  if (!product) return 0
  return product.basePrice * quantity.value
})

const increaseQuantity = () => {
  quantity.value += product?.moq || 1
}

const decreaseQuantity = () => {
  if (quantity.value > (product?.moq || 1)) {
    quantity.value -= product?.moq || 1
  }
}

const { execute: withAuth } = useAuthAction()

const addToCart = () => {
  if (product) {
    withAuth(() => {
      cartStore.addItem(product, quantity.value)
      alert(`${product.name} added to cart`)
    })
  }
}

const requestQuote = () => {
  withAuth(() => {
    navigateTo(`/quote?product=${productId}&quantity=${quantity.value}`)
  })
}

const toggleFavorite = () => {
  withAuth(() => {
    isFavorite.value = !isFavorite.value
  })
}

const requestSample = () => {
  alert('Sample request functionality - to be implemented')
}

useHead({
  title: `${product?.name || 'Product'} - Beyond Invitation`,
  meta: [
    {
      name: 'description',
      content: product?.description || 'Premium wedding invitation product'
    }
  ]
})
</script>

<style scoped>
.product-detail-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-3xl);
  margin-bottom: var(--spacing-3xl);
}

.product-gallery {
  position: sticky;
  top: 100px;
  height: fit-content;
}

.main-image {
  margin-bottom: var(--spacing-lg);
  border-radius: var(--radius-lg);
  overflow: hidden;
  position: relative;
  cursor: zoom-in;
  background-color: var(--color-white);
  border: 1px solid var(--color-gray-100);
}

.zoom-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.1s ease-out;
  display: block;
}

.image-placeholder {
  background: linear-gradient(135deg, var(--color-gray-100) 0%, var(--color-gray-200) 100%);
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: var(--color-gray-400);
}

.thumbnail-gallery {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-sm);
}

.thumbnail {
  cursor: pointer;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 2px solid transparent;
  transition: border-color var(--transition-base);
}

.thumbnail:hover {
  border-color: var(--color-primary);
}

.thumbnail-placeholder {
  background: var(--color-gray-200);
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.875rem;
}

.product-info h1 {
  font-size: 2rem;
  margin-bottom: var(--spacing-md);
}

.rating-section {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
  padding-bottom: var(--spacing-lg);
  border-bottom: 1px solid var(--color-gray-200);
}

.stars {
  display: flex;
  gap: 2px;
}

.star-icon {
  width: 18px;
  height: 18px;
  color: var(--color-gray-300);
}

.star-icon.filled {
  color: var(--color-accent);
}

.review-link {
  color: var(--color-primary);
  cursor: pointer;
}

.sku {
  color: var(--color-gray-500);
  font-size: 0.875rem;
}

.price-display {
  margin-bottom: var(--spacing-xl);
}

.tier-pricing h3 {
  font-size: 1.25rem;
  margin-bottom: var(--spacing-md);
}

.pricing-table {
  width: 100%;
  border-collapse: collapse;
}

.pricing-table th,
.pricing-table td {
  padding: var(--spacing-sm);
  text-align: left;
  border-bottom: 1px solid var(--color-gray-200);
}

.pricing-table th {
  background-color: var(--color-gray-50);
  font-weight: 600;
}

.simple-price {
  display: flex;
  align-items: baseline;
  gap: var(--spacing-md);
}

.simple-price .price {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--color-primary);
}

.simple-price .original {
  font-size: 1.5rem;
  text-decoration: line-through;
  color: var(--color-gray-400);
}

.product-meta-info {
  background-color: var(--color-gray-50);
  padding: var(--spacing-lg);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-xl);
}

.meta-item {
  margin-bottom: var(--spacing-sm);
}

.meta-item:last-child {
  margin-bottom: 0;
}

.action-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.quantity-selector label {
  display: block;
  font-weight: 600;
  margin-bottom: var(--spacing-sm);
}

.quantity-input {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-xs);
}

.quantity-input button {
  width: 40px;
  height: 40px;
  border: 1px solid var(--color-gray-300);
  background-color: var(--color-white);
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-size: 1.25rem;
}

.quantity-input input {
  width: 80px;
  text-align: center;
  padding: var(--spacing-sm);
  border: 1px solid var(--color-gray-300);
  border-radius: var(--radius-sm);
}

.moq-note {
  font-size: 0.875rem;
  color: var(--color-gray-500);
}

.action-buttons {
  display: flex;
  gap: var(--spacing-md);
}

.action-buttons .btn {
  flex: 1;
}

.secondary-actions {
  display: flex;
  gap: var(--spacing-md);
}

.secondary-actions .btn {
  flex: 1;
}

.product-tabs {
  margin: var(--spacing-3xl) 0;
}

.tab-headers {
  display: flex;
  gap: var(--spacing-md);
  border-bottom: 2px solid var(--color-gray-200);
  margin-bottom: var(--spacing-xl);
}

.tab-headers button {
  padding: var(--spacing-md) var(--spacing-lg);
  background: none;
  border: none;
  border-bottom: 3px solid transparent;
  cursor: pointer;
  font-weight: 600;
  color: var(--color-gray-600);
  transition: all var(--transition-base);
}

.tab-headers button.active {
  color: var(--color-primary);
  border-bottom-color: var(--color-primary);
}

.tab-panel {
  padding: var(--spacing-lg) 0;
}

.specs-table {
  width: 100%;
  max-width: 600px;
}

.specs-table td {
  padding: var(--spacing-sm) 0;
}

.review-card {
  padding: var(--spacing-lg);
  border: 1px solid var(--color-gray-200);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-lg);
}

.review-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--spacing-sm);
}

.review-header .business {
  display: block;
  color: var(--color-gray-500);
  font-size: 0.875rem;
}

.review-rating {
  display: flex;
  gap: 2px;
}

.review-rating .star-icon {
  width: 14px;
  height: 14px;
}

.review-card h4 {
  margin-bottom: var(--spacing-sm);
}

.review-meta {
  display: flex;
  gap: var(--spacing-md);
  margin-top: var(--spacing-sm);
  font-size: 0.875rem;
  color: var(--color-gray-500);
}

.verified-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--color-success);
  font-weight: 600;
}

.verified-badge svg {
  width: 14px;
  height: 14px;
}

.related-products {
  margin-top: var(--spacing-3xl);
}

.related-products h2 {
  margin-bottom: var(--spacing-xl);
}

@media (max-width: 1024px) {
  .product-detail-layout {
    grid-template-columns: 1fr;
  }
  
  .product-gallery {
    position: static;
  }
}
</style>
