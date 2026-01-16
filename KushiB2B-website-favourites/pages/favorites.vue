<template>
  <div class="favorites-page">
    <div class="container">
      <Breadcrumbs :breadcrumbs="breadcrumbs" />
      
      <div class="page-header">
        <h1>My Favorites</h1>
        <p>{{ totalItems }} items saved</p>
      </div>
      
      <LoadingSpinner v-if="isLoading" />
      
      <div v-else-if="favoriteProducts.length === 0" class="empty-state">
        <h2>No favorites yet</h2>
        <p>Start adding products to your favorites to save them for later</p>
        <NuxtLink to="/products" class="btn btn-primary btn-lg">
          Browse Products
        </NuxtLink>
      </div>
      
      <div v-else>
        <div class="favorites-toolbar">
          <button @click="addAllToCart" class="btn btn-accent">
            Add All to Cart
          </button>
          <button @click="clearFavorites" class="btn btn-outline">
            Clear All
          </button>
        </div>
        
        <div class="products-grid grid-cols-4">
          <ProductCard
            v-for="product in favoriteProducts"
            :key="product.id"
            :product="product"
            @add-to-cart="handleAddToCart"
            @request-quote="handleRequestQuote"
            @toggle-favorite="removeFavorite"
            @wishlist-updated="handleWishlistUpdated"
          />
        </div>
        
        <!-- Pagination Controls -->
        <div v-if="totalItems > pageSize" class="pagination">
          <button 
            @click="prevPage" 
            :disabled="currentPage === 1"
            class="btn btn-outline btn-sm"
          >
            Previous
          </button>
          <span class="page-info">
            Page {{ currentPage }} of {{ Math.ceil(totalItems / pageSize) }}
          </span>
          <button 
            @click="nextPage" 
            :disabled="currentPage >= Math.ceil(totalItems / pageSize)"
            class="btn btn-outline btn-sm"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useCartStore } from '~/stores/cart'
import { useWishlist } from '~/composables/useWishlist'
import { useAuthStore } from '~/stores/auth'

const cartStore = useCartStore()
const authStore = useAuthStore()
const { getWishlist, removeFromWishlist, loading } = useWishlist()

const favoriteProducts = ref([])
const currentPage = ref(1)
const pageSize = ref(10)
const totalItems = ref(0)
const isLoading = ref(false)

const breadcrumbs = [
  { label: 'Home', path: '/' },
  { label: 'Favorites', path: '/favorites' }
]

onMounted(async () => {
  await fetchWishlistItems()
})

const fetchWishlistItems = async () => {
  isLoading.value = true
  try {
    const result = await getWishlist(currentPage.value, pageSize.value)
    favoriteProducts.value = result.items || []
    totalItems.value = result.total || 0
  } catch (error) {
    console.error('Error fetching wishlist:', error)
  } finally {
    isLoading.value = false
  }
}

const handleAddToCart = (product) => {
  cartStore.addItem(product, product.moq || 1)
  
  // Show success feedback
  alert(`${product.name} added to cart`)
}

const handleRequestQuote = (product) => {
  navigateTo(`/quote?product=${product.id}`)
}

const removeFavorite = async (productId, removed) => {
  // The ProductCard already handles the API call
  // We just need to refresh the list
  await fetchWishlistItems()
  
  // Refresh header wishlist count
  if (process.client && window.refreshWishlistCount) {
    window.refreshWishlistCount()
  }
}

const handleWishlistUpdated = async () => {
  // Refresh the wishlist when items are updated
  await fetchWishlistItems()
  
  // Refresh header wishlist count
  if (process.client && window.refreshWishlistCount) {
    window.refreshWishlistCount()
  }
}

const moveToCart = async (product) => {
  // Add to cart
  cartStore.addItem(product, product.moq || 1)
  
  // Remove from wishlist
  const result = await removeFromWishlist(product.itemCode)
  if (result.success) {
    await fetchWishlistItems()
    
    // Refresh header wishlist count
    if (process.client && window.refreshWishlistCount) {
      window.refreshWishlistCount()
    }
    
    alert(`${product.name} moved to cart`)
  }
}

const addAllToCart = () => {
  favoriteProducts.value.forEach(product => {
    cartStore.addItem(product, product.moq || 1)
  })
  alert('All favorites added to cart')
}

const clearFavorites = async () => {
  if (confirm('Remove all items from favorites?')) {
    // Remove each item from wishlist
    for (const product of favoriteProducts.value) {
      await removeFromWishlist(product.itemCode)
    }
    
    // Refresh the list
    await fetchWishlistItems()
    
    // Refresh header wishlist count
    if (process.client && window.refreshWishlistCount) {
      window.refreshWishlistCount()
    }
  }
}

const nextPage = async () => {
  if (currentPage.value < Math.ceil(totalItems.value / pageSize.value)) {
    currentPage.value++
    await fetchWishlistItems()
  }
}

const prevPage = async () => {
  if (currentPage.value > 1) {
    currentPage.value--
    await fetchWishlistItems()
  }
}

useHead({
  title: 'My Favorites - Beyond Invitation'
})
</script>

<style scoped>
.page-header {
  text-align: center;
  margin-bottom: var(--spacing-2xl);
}

.page-header h1 {
  margin-bottom: var(--spacing-sm);
}

.page-header p {
  color: var(--color-gray-600);
}

.empty-state {
  text-align: center;
  padding: var(--spacing-3xl);
  background-color: var(--color-gray-50);
  border-radius: var(--radius-lg);
}

.empty-state h2 {
  color: var(--color-gray-600);
  margin-bottom: var(--spacing-md);
}

.favorites-toolbar {
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-xl);
}

.products-grid {
  display: grid;
  gap: var(--spacing-lg);
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--spacing-lg);
  margin-top: var(--spacing-2xl);
  padding: var(--spacing-lg) 0;
}

.page-info {
  color: var(--color-gray-700);
  font-weight: 500;
}
</style>
