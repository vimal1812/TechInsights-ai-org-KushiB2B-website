<template>
  <div class="product-card">
    <div class="product-image">
      <NuxtLink :to="`/products/${product.id}`">
        <img 
          v-if="product.image" 
          :src="product.image" 
          :alt="product.name"
          class="product-img"
        />
        <div v-else class="image-placeholder">
          <svg class="placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
          <span>{{ product.name }}</span>
        </div>
      </NuxtLink>
      
      <span v-if="product.discount" class="discount-badge">
        -{{ product.discount }}%
      </span>
      
      <button 
        class="favorite-btn" 
        :class="{ active: isFavorite }"
        @click="toggleFavorite"
        aria-label="Add to favorites"
      >
        <svg v-if="isFavorite" class="heart-icon filled" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        <svg v-else class="heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </button>
    </div>
    
    <div class="card-body">
      <NuxtLink :to="`/products/${product.id}`" class="product-title">
        <h3>{{ product.name }}</h3>
      </NuxtLink>
      
      <div class="price-section">
        <span class="current-price">
          {{ product.tierPricing ? `From ₹${product.basePrice}` : `₹${product.basePrice}` }}
        </span>
        <span v-if="product.originalPrice" class="original-price">
          ₹{{ product.originalPrice }}
        </span>
      </div>
      
      <div class="product-meta">
        <span v-if="product.moq" class="meta-tag moq">
          MOQ: {{ product.moq }}
        </span>
        <span v-if="product.stockStatus === 'In Stock'" class="meta-tag in-stock">
          In Stock
        </span>
        <span v-else-if="product.stockStatus === 'In Process'" class="meta-tag processing">
          Processing
        </span>
        <span v-else class="meta-tag out-of-stock">
          Out of Stock
        </span>
      </div>
      
      <div class="product-actions">
        <button 
          v-if="product.tierPricing || product.isQuoteOnly" 
          class="btn btn-outline btn-sm"
          @click="requestQuote"
        >
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          Request Quote
        </button>
        <button 
          v-else 
          class="btn btn-primary btn-sm"
          @click="addToCart"
          :disabled="product.stockStatus !== 'In Stock'"
        >
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          Add to Cart
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { useWishlist } from '~/composables/useWishlist'
import { useAuthAction } from '~/composables/useAuthAction'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['add-to-cart', 'request-quote', 'toggle-favorite', 'wishlist-updated'])

const { addToWishlist, removeFromWishlist } = useWishlist()
const { execute: withAuth } = useAuthAction()

// Initialize from product.wished prop
const isFavorite = ref(props.product.wished || false)

// Watch for changes in product.wished
watch(() => props.product.wished, (newValue) => {
  isFavorite.value = newValue || false
})

const toggleFavorite = async () => {
  // Require authentication for wishlist actions
  await withAuth(async () => {
    const wasInWishlist = isFavorite.value
    
    // Optimistically update UI
    isFavorite.value = !isFavorite.value
    
    try {
      let result
      if (wasInWishlist) {
        // Remove from wishlist
        result = await removeFromWishlist(props.product.itemCode)
      } else {
        // Add to wishlist
        result = await addToWishlist(props.product.itemCode)
      }
      
      if (result.success) {
        // Emit event to notify parent components
        emit('toggle-favorite', props.product.id, !wasInWishlist)
        emit('wishlist-updated')
        
        // Refresh header wishlist count
        if (process.client && window.refreshWishlistCount) {
          window.refreshWishlistCount()
        }
        
        // Optional: Show success message
        // You can integrate a toast notification here
      } else {
        // Revert on failure
        isFavorite.value = wasInWishlist
        console.error(result.message)
        alert(result.message)
      }
    } catch (error) {
      // Revert on error
      isFavorite.value = wasInWishlist
      console.error('Error toggling wishlist:', error)
    }
  })
}

const addToCart = () => {
  emit('add-to-cart', props.product)
}

const requestQuote = () => {
  emit('request-quote', props.product)
}
</script>

<style scoped>
.product-card {
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-slow);
  border: 1px solid var(--color-gray-100);
  overflow: hidden;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: var(--color-gray-200);
}

.product-image {
  position: relative;
  overflow: hidden;
  background-color: var(--color-secondary);
  aspect-ratio: 1;
}

.product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-slow);
}

.product-card:hover .product-img {
  transform: scale(1.03);
}

.image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  color: var(--color-gray-400);
  font-size: 0.875rem;
  text-align: center;
  padding: var(--spacing-lg);
  background: linear-gradient(145deg, var(--color-secondary) 0%, var(--color-secondary-dark) 100%);
}

.placeholder-icon {
  width: 48px;
  height: 48px;
  opacity: 0.5;
}

.discount-badge {
  position: absolute;
  top: var(--spacing-sm);
  left: var(--spacing-sm);
  z-index: 10;
  background-color: var(--color-error);
  color: var(--color-white);
  padding: 4px 10px;
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  font-weight: 600;
}

.favorite-btn {
  position: absolute;
  top: var(--spacing-sm);
  right: var(--spacing-sm);
  background: var(--color-white);
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  box-shadow: var(--shadow-md);
  transition: all var(--transition-base);
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
}

.favorite-btn:hover {
  transform: scale(1.1);
  box-shadow: var(--shadow-lg);
}

.heart-icon {
  width: 18px;
  height: 18px;
  color: var(--color-gray-400);
}

.heart-icon.filled {
  color: var(--color-error);
}

.favorite-btn.active {
  background-color: var(--color-error-bg);
}

.card-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: var(--spacing-md) var(--spacing-lg);
}

.product-title {
  text-decoration: none;
}

.product-card h3 {
  font-size: 0.95rem;
  margin-bottom: var(--spacing-xs);
  color: var(--color-gray-800);
  font-family: var(--font-sans);
  font-weight: 500;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-title:hover h3 {
  color: var(--color-primary);
}

.price-section {
  margin-bottom: var(--spacing-sm);
  display: flex;
  align-items: baseline;
  gap: var(--spacing-sm);
}

.current-price {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-primary);
}

.original-price {
  font-size: 0.8rem;
  text-decoration: line-through;
  color: var(--color-gray-400);
}

.product-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: var(--spacing-md);
}

.meta-tag {
  font-size: 0.7rem;
  font-weight: 500;
  padding: 3px 8px;
  border-radius: var(--radius-sm);
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.meta-tag.moq {
  background-color: var(--color-secondary);
  color: var(--color-gray-700);
  border: 1px solid var(--color-gray-200);
}

.meta-tag.in-stock {
  background-color: var(--color-success-bg);
  color: var(--color-success-text);
}

.meta-tag.processing {
  background-color: var(--color-info-bg);
  color: var(--color-info-text);
}

.meta-tag.out-of-stock {
  background-color: var(--color-error-bg);
  color: var(--color-error-text);
}

.product-actions {
  margin-top: auto;
}

.product-actions .btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs);
}

.btn-icon {
  width: 16px;
  height: 16px;
}
</style>
