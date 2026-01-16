<template>
  <div class="home-page">
    <!-- Hero Section -->
    <HeroSection />

    <!-- Loading State -->
    <LoadingSpinner v-if="loadingSections" message="Loading collections..." />

    <!-- Dynamic Sections -->
    <template v-else>
      <section v-for="(products, sectionName) in dynamicSections" :key="sectionName" class="section product-section">
        <div class="container">
          <div class="section-header-row">
            <h2>{{ sectionName }}</h2>
            <NuxtLink :to="`/products?section=${encodeURIComponent(sectionName)}`" class="view-more-link">
              View All
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </NuxtLink>
          </div>
          <ProductCarousel :items="products" :items-per-view="4" :auto-scroll="true" :auto-scroll-interval="5000">
            <template #default="{ item: product }">
              <ProductCard 
                :product="product" 
                @add-to-cart="handleAddToCart" 
                @request-quote="handleRequestQuote"
                @toggle-favorite="handleToggleFavorite"
              />
            </template>
          </ProductCarousel>
        </div>
      </section>
    </template>

    <!-- Categories Section -->
    <section class="section category-section" ref="categorySectionRef">
      <div class="container">
        <div class="section-header">
          <h2>Shop by Category</h2>
          <p>Find the perfect invitation for every occasion</p>
        </div>
        
        <div v-if="loadingCategories" class="loading-container">
            <div class="spinner-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"/>
                </svg>
            </div>
        </div>

        <div v-else class="category-carousel">
          <ProductCarousel :items="categories" :items-per-view="4" :auto-scroll="false" :center-underflow="true">
            <template #default="{ item: cat }">
              <CategoryCard :category="cat" :filter-field="categoryFilterField" />
            </template>
          </ProductCarousel>
        </div>
      </div>
    </section>

    <!-- Featured Products Section -->


    <!-- Why Choose Us Section -->
    <section class="section why-us-section">
      <div class="container">
        <div class="section-header">
          <h2>Why Choose Beyond Invitation?</h2>
          <p>Your trusted B2B partner for wedding stationery</p>
        </div>
        <div class="grid grid-cols-4">
          <div class="feature-box">
            <div class="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <h3>Premium Quality</h3>
            <p>Handcrafted with finest materials</p>
          </div>
          <div class="feature-box">
            <div class="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <rect x="1" y="3" width="15" height="13"/>
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                <circle cx="5.5" cy="18.5" r="2.5"/>
                <circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
            </div>
            <h3>Fast Delivery</h3>
            <p>On-time delivery guaranteed</p>
          </div>
          <div class="feature-box">
            <div class="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M12 19l7-7 3 3-7 7-3-3z"/>
                <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
                <path d="M2 2l7.586 7.586"/>
                <circle cx="11" cy="11" r="2"/>
              </svg>
            </div>
            <h3>Custom Designs</h3>
            <p>Personalize to match your brand</p>
          </div>
          <div class="feature-box">
            <div class="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <line x1="12" y1="1" x2="12" y2="23"/>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
            <h3>Wholesale Pricing</h3>
            <p>Best prices for bulk orders</p>
          </div>
        </div>
      </div>
    </section>

    




    <!-- Newsletter Section -->
    <section class="section newsletter-section">
      <div class="container">
        <div class="newsletter-box">
          <h2>Subscribe for Exclusive B2B Deals</h2>
          <p>Get the latest product updates and special offers directly in your inbox</p>
          <div class="newsletter-subscription-wrapper">
              <NewsletterSubscribe variant="inline" />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>


<script setup>
import { useCartStore } from '~/stores/cart'
import { useAuthAction } from '~/composables/useAuthAction'

// Home page component
useHead({
  title: 'Beyond Invitation - B2B Wedding Cards & Invitation Boxes Wholesale',
  meta: [
    {
      name: 'description',
      content: 'Leading B2B supplier of premium wedding cards, invitation boxes, and wedding stationery. Wholesale pricing, custom designs, fast delivery. Trusted by 500+ businesses.'
    }
  ]
})


const { fetchHomeProductsBySection, fetchShopByCategory } = useFrappeProducts()
const authStore = useAuthStore()
const cartStore = useCartStore()
const { execute: withAuth } = useAuthAction()

const dynamicSections = ref({})
const loadingSections = ref(true)

// Category Logic
const categories = ref([])
const categoryFilterField = ref('')
const categorySectionRef = ref(null)
const loadingCategories = ref(false)

const handleAddToCart = (product) => {
  withAuth(() => {
    cartStore.addItem(product, product.moq || 1)
    // In real app, show toast notification
    alert(`${product.name} added to cart`)
  })
}

const handleRequestQuote = (product) => {
  withAuth(() => {
    navigateTo(`/quote?product=${product.id}`)
  })
}

const handleToggleFavorite = (productId) => {
  withAuth(() => {
    console.log('Toggle favorite:', productId)
  })
}

onMounted(async () => {
    const sections = await fetchHomeProductsBySection()
    dynamicSections.value = sections
    loadingSections.value = false



  // Lazy load categories
  if (categorySectionRef.value) {
      const observer = new IntersectionObserver(async (entries) => {
          if (entries[0].isIntersecting && categories.value.length === 0) {
              loadingCategories.value = true
              const data = await fetchShopByCategory()
              categories.value = data.categories
              categoryFilterField.value = data.filterField
              loadingCategories.value = false
              observer.disconnect()
          }
      }, { threshold: 0.1 })
      observer.observe(categorySectionRef.value)
  }
})

// Watch for login state changes to fetch report when user logs in

</script>

<style scoped>


.section {
  padding: var(--spacing-3xl) 0;
}

.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: var(--spacing-3xl) 0;
  min-height: 300px;
}

.loading-spinner {
  text-align: center;
  color: var(--color-gray-500);
}

.spinner-icon {
  width: 48px;
  height: 48px;
  color: var(--color-primary);
  animation: spin 1s linear infinite;
  margin-bottom: var(--spacing-md);
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.section-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-xl);
}

.section-header-row h2 {
  font-size: 1.75rem;
  margin: 0;
}

.view-more-link {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  color: var(--color-primary);
  font-weight: 500;
  font-size: 0.9rem;
  text-decoration: none;
  transition: color var(--transition-base);
}

.view-more-link:hover {
  color: var(--color-primary-dark);
}

.view-more-link svg {
  width: 16px;
  height: 16px;
}

.section-header {
  text-align: left;
  margin-bottom: var(--spacing-2xl);
}

.section-header h2 {
  font-size: 2.5rem;
  margin-bottom: var(--spacing-sm);
}

.section-header p {
  color: var(--color-gray-600);
  font-size: 1.125rem;
}

.product-card {
  position: relative;
}

.product-image {
  position: relative;
  overflow: hidden;
}

.image-placeholder {
  background: linear-gradient(135deg, var(--color-gray-100) 0%, var(--color-gray-200) 100%);
  height: 250px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-gray-400);
  font-size: 0.875rem;
}

.discount-badge {
  position: absolute;
  top: var(--spacing-sm);
  right: var(--spacing-sm);
  z-index: 10;
}

.favorite-btn {
  position: absolute;
  top: var(--spacing-sm);
  right: var(--spacing-sm);
  background: var(--color-white);
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.25rem;
  box-shadow: var(--shadow-md);
  transition: transform var(--transition-base);
}

.favorite-btn:hover {
  transform: scale(1.1);
}

.product-card h3 {
  font-size: 1rem;
  margin-bottom: var(--spacing-sm);
  color: var(--color-gray-800);
}

.rating {
  font-size: 0.875rem;
  margin-bottom: var(--spacing-sm);
}

.review-count {
  color: var(--color-gray-500);
  margin-left: var(--spacing-xs);
}

.price-section {
  margin-bottom: var(--spacing-sm);
}

.current-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-primary);
}

.original-price {
  font-size: 1rem;
  text-decoration: line-through;
  color: var(--color-gray-400);
  margin-left: var(--spacing-sm);
}

.moq-badge {
  margin-bottom: var(--spacing-sm);
}

.features {
  margin-bottom: var(--spacing-sm);
}

.category-section {
  background-color: var(--color-gray-50);
}



.why-us-section {
  background-color: var(--color-secondary);
}

.feature-box {
  text-align: center;
  padding: var(--spacing-xl);
}

.feature-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--spacing-md);
  background-color: var(--color-white);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-md);
}

.feature-icon svg {
  width: 32px;
  height: 32px;
  color: var(--color-primary);
}

.feature-box h3 {
  font-size: 1.25rem;
  margin-bottom: var(--spacing-sm);
}

.feature-box p {
  color: var(--color-gray-600);
}



.newsletter-section {
  background: linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-dark) 100%);
  color: var(--color-white);
}

.newsletter-box {
  text-align: center;
  max-width: 700px;
  margin: 0 auto;
}

.newsletter-box h2 {
  color: var(--color-white);
  margin-bottom: var(--spacing-sm);
}

.newsletter-box p {
  font-size: 1.125rem;
  margin-bottom: var(--spacing-xl);
}

.newsletter-form-inline {
  display: flex;
  gap: var(--spacing-sm);
  max-width: 600px;
  margin: 0 auto;
}

.newsletter-form-inline .form-input {
  flex: 1;
  background-color: var(--color-white);
}

@media (max-width: 768px) {
  .hero-text h1 {
    font-size: 2rem;
  }
  
  .hero-text p {
    font-size: 1rem;
  }
  
  .newsletter-form-inline {
    flex-direction: column;
  }
}
</style>
