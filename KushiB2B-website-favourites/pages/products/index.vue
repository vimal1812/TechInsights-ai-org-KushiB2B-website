<template>
  <div class="products-page">
    <div class="container">
      <Breadcrumbs :breadcrumbs="breadcrumbs" />
      
      <div class="page-header">
        <h1>All Products</h1>
        <p>Discover our premium collection of wedding invitations and boxes</p>
      </div>
      
      <div class="products-layout">
        <!-- Filters Sidebar -->
        <FilterSidebar 
          :dynamic-filters="dynamicFilters"
          @update:filters="handleFilterUpdate" 
        />
        
        <!-- Products Grid -->
        <div class="products-main">
          <!-- Toolbar -->
          <div class="products-toolbar">
            <div class="results-info">
              <p v-if="loading">Loading products...</p>
              <p v-else>Showing {{ filteredProducts.length }} products</p>
            </div>
            
            <div class="toolbar-controls">
              <select v-model="sortBy" class="form-select">
                <option value="relevance">Sort by Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest First</option>
                <option value="popular">Most Popular</option>
              </select>
              
              <div class="view-toggle">
                <button 
                  :class="{ active: viewMode === 'grid' }"
                  @click="viewMode = 'grid'"
                  aria-label="Grid view"
                >
                  ⊞
                </button>
                <button 
                  :class="{ active: viewMode === 'list' }"
                  @click="viewMode = 'list'"
                  aria-label="List view"
                >
                  ☰
                </button>
              </div>
            </div>
          </div>
          
          <!-- Products Grid -->
          <LoadingSpinner v-if="loading" message="Loading products..." />
          <div v-else :class="['products-grid', `view-${viewMode}`]">
            <ProductCard
              v-for="product in paginatedProducts"
              :key="product.id"
              :product="product"
              @add-to-cart="handleAddToCart"
              @request-quote="handleRequestQuote"
              @toggle-favorite="handleToggleFavorite"
            />
          </div>
          
          <div v-if="error" class="error-state">
             <h3>Something went wrong</h3>
             <p>{{ error }}</p>
             <button class="btn btn-primary" @click="loadProducts">Try Again</button>
          </div>
          
          <div v-else-if="!loading && filteredProducts.length === 0" class="empty-state">
            <h3>No products found</h3>
            <p>Try adjusting your filters or check if you have published items in Frappe.</p>
          </div>
          
          <!-- Pagination -->
          <div v-if="totalPages > 1" class="pagination">
            <button 
              :disabled="currentPage === 1"
              @click="currentPage--"
              class="btn btn-secondary"
            >
              Previous
            </button>
            
            <span class="page-info">
              Page {{ currentPage }} of {{ totalPages }}
            </span>
            
            <button 
              :disabled="currentPage === totalPages"
              @click="currentPage++"
              class="btn btn-secondary"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useCartStore } from '~/stores/cart'
import { useFrappeProducts } from '~/composables/useFrappeProducts'
import { useAuthAction } from '~/composables/useAuthAction'

const cartStore = useCartStore()
const route = useRoute()
const { fetchProducts, fetchFilters } = useFrappeProducts()

const breadcrumbs = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' }
]

const products = ref([])
const settings = ref(null)
const loading = ref(true)
// Initialize filters from query params
const initialFilters = { ...route.query }
if (route.query.section) {
  initialFilters.custom_section = route.query.section
  delete initialFilters.section
}
const filters = ref(initialFilters)
const availableFilters = ref({})
const sortBy = ref('relevance')
const viewMode = ref('grid')
const currentPage = ref(1)
const totalItems = ref(0)
// Fallback for initial render
const itemsPerPage = computed(() => settings.value?.products_per_page || 20)

const error = ref(null)

const loadProducts = async () => {
  loading.value = true
  error.value = null
  try {
    const itemGroup = filters.value.category ? (Array.isArray(filters.value.category) ? filters.value.category[0] : filters.value.category) : undefined

    const [productData, filterData] = await Promise.all([
      fetchProducts({ 
        page: currentPage.value,
        filters: filters.value
      }),
      fetchFilters(itemGroup)
    ])
    
    if (productData.error) {
        error.value = typeof productData.error === 'string' ? productData.error : 'Network or Server Error'
        return
    }

    products.value = productData.products
    settings.value = productData.settings
    totalItems.value = productData.total
    availableFilters.value = filterData || {}
  } catch (e) {
    console.error('Failed to load products', e)
    error.value = 'Unexpected error occurred'
  } finally {
    loading.value = false
  }
}
//...

onMounted(() => {
  loadProducts()
})

// Watch for filter/page changes to reload data
watch([currentPage, filters, sortBy], () => {
   // Debounce could be added here
   loadProducts()
}, { deep: true })

// Dynamically build filter options from backend response
const dynamicFilters = computed(() => {
  const config = []
  const af = availableFilters.value
  
  // Field Filters
  if (af.field_filters) {
    af.field_filters.forEach(([field, values]) => {
      let key = field.fieldname
      if (key === 'item_group') key = 'category'
      
      if (values && values.length > 0) {
        config.push({
          label: field.label, 
          key: key,
          options: values
        })
      }
    })
  }
  
  // Attribute Filters
  if (af.attribute_filters) {
    af.attribute_filters.forEach(attr => {
       config.push({
          label: attr.name,
          key: attr.name,
          options: attr.item_attribute_values
       })
    })
  }
  
  return config
})

// Client-side filtering is no longer primary, but we might want to keep some simple ones if needed.
// For now, we assume API returns filtered results.
const filteredProducts = computed(() => products.value)

const sortedProducts = computed(() => {
  // If backend supports sorting, we should pass it to API. 
  // For now, we keep client side sorting for the current page as a fallback or enhancement.
  const sorted = [...filteredProducts.value]
  
  switch (sortBy.value) {
    case 'price-low':
      return sorted.sort((a, b) => a.basePrice - b.basePrice)
    case 'price-high':
      return sorted.sort((a, b) => b.basePrice - a.basePrice)
    default:
      return sorted
  }
})

// Since we have server-side pagination, we just show the current page's items
const paginatedProducts = computed(() => sortedProducts.value)

const totalPages = computed(() => {
  if (!settings.value) return 1
  return Math.ceil(totalItems.value / itemsPerPage.value)
})

const handleFilterUpdate = (newFilters) => {
  // Reset page when filters change
  if (JSON.stringify(filters.value) !== JSON.stringify(newFilters)) {
      currentPage.value = 1
  }
  filters.value = newFilters
  // Watcher will trigger loadProducts
}

const { execute: withAuth } = useAuthAction()

const handleAddToCart = (product) => {
  withAuth(() => {
    cartStore.addItem(product, product.moq || 1)
    // In real app, show toast notification
    alert(`${product.name} added to cart`)
  })
}

const handleRequestQuote = (product) => {
  withAuth(() => {
    // Navigate to quote request page
    navigateTo(`/quote?product=${product.id}`)
  })
}

const handleToggleFavorite = (productId) => {
  withAuth(() => {
    // In real app, update favorites in store/backend
    console.log('Toggle favorite:', productId)
  })
}

useHead({
  title: 'Products - Beyond Invitation',
  meta: [
    {
      name: 'description',
      content: 'Browse our premium collection of wedding invitation cards and boxes. Wholesale B2B pricing with customization options.'
    }
  ]
})
</script>

<style scoped>
.page-header {
  text-align: center;
  margin-bottom: var(--spacing-2xl);
}

.page-header h1 {
  font-size: 2.5rem;
  margin-bottom: var(--spacing-sm);
}

.page-header p {
  color: var(--color-gray-600);
  font-size: 1.125rem;
}

.products-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: var(--spacing-2xl);
}

.products-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-xl);
  padding: var(--spacing-md);
  background-color: var(--color-gray-50);
  border-radius: var(--radius-md);
}

.results-info p {
  margin: 0;
  color: var(--color-gray-700);
  font-weight: 500;
}

.toolbar-controls {
  display: flex;
  gap: var(--spacing-md);
  align-items: center;
}

.form-select {
  padding: var(--spacing-xs) var(--spacing-md);
  border: 1px solid var(--color-gray-300);
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  background-color: var(--color-white);
}

.view-toggle {
  display: flex;
  gap: var(--spacing-xs);
}

.view-toggle button {
  padding: var(--spacing-xs) var(--spacing-md);
  border: 1px solid var(--color-gray-300);
  background-color: var(--color-white);
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-size: 1.25rem;
  transition: all var(--transition-base);
}

.view-toggle button.active {
  background-color: var(--color-primary);
  color: var(--color-white);
  border-color: var(--color-primary);
}

.products-grid {
  display: grid;
  gap: var(--spacing-lg);
}

.products-grid.view-grid {
  grid-template-columns: repeat(3, 1fr);
}

.products-grid.view-list {
  grid-template-columns: 1fr;
}

.empty-state {
  text-align: center;
  padding: var(--spacing-3xl);
  color: var(--color-gray-600);
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--spacing-lg);
  margin-top: var(--spacing-2xl);
}

.page-info {
  font-weight: 500;
  color: var(--color-gray-700);
}

@media (max-width: 1024px) {
  .products-layout {
    grid-template-columns: 1fr;
  }
  
  .products-grid.view-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .products-toolbar {
    flex-direction: column;
    gap: var(--spacing-md);
  }
  
  .toolbar-controls {
    width: 100%;
    flex-direction: column;
  }
  
  .form-select {
    width: 100%;
  }
  
  .products-grid.view-grid {
    grid-template-columns: 1fr;
  }
}
</style>
