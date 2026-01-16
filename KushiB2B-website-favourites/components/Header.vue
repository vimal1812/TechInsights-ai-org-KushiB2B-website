<template>
  <header class="header">
    <!-- Top Bar -->
    <div class="header-top">
      <div class="container flex-between">
        <div class="contact-info">
          <span>
            <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            +91 1800-123-4567
          </span>
          <span>
            <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            info@beyondinvitation.com
          </span>
        </div>
        <div class="header-links">
          <NuxtLink to="/">Home</NuxtLink>
          <NuxtLink to="/about">About</NuxtLink>
          <NuxtLink to="/contact">Contact</NuxtLink>
          <NuxtLink to="/help">Help</NuxtLink>
          <NuxtLink to="/login">Login</NuxtLink>
        </div>
      </div>
    </div>
    
    <!-- Main Header -->
    <div class="header-main">
      <div class="container flex-between">
        <div class="header-brand">
          <!-- Hamburger Menu Button -->
          <button class="hamburger-btn" @click="toggleSidebar" aria-label="Toggle menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
          
          <NuxtLink to="/" class="logo">
            <h1>Beyond Invitation</h1>
            <p class="tagline">Crafting Memorable Moments</p>
          </NuxtLink>
        </div>
        
        <!-- Search Bar (Hidden) -->
        <!-- <div class="search-bar"> ... </div> -->
        
        <div class="header-actions">
          <button @click="handleProtectedNavigation('/favorites')" class="action-icon btn-reset">
            <span class="icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </span>
            <span class="label">Favorites</span>
            <span v-if="wishlistCount > 0" class="badge badge-primary">{{ wishlistCount }}</span>
          </button>
          <button @click="handleProtectedNavigation('/cart')" class="action-icon btn-reset">
            <span class="icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                 <circle cx="9" cy="21" r="1"></circle>
                 <circle cx="20" cy="21" r="1"></circle>
                 <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </span>
            <span class="label">Cart</span>
            <span v-if="cartStore.itemCount > 0" class="badge badge-primary">{{ cartStore.itemCount }}</span>
          </button>
          <NuxtLink to="/account" class="action-icon">
            <span class="icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </span>
            <span class="label">Account</span>
          </NuxtLink>
          
          <button @click="handleProtectedNavigation('/support')" class="btn btn-primary btn-sm support-btn">
             Support
          </button>
        </div>
      </div>
    </div>
    
    <!-- Sidebar Backdrop -->
    <div 
      v-if="sidebarOpen" 
      class="sidebar-backdrop" 
      @click="closeSidebar"
    ></div>
    
    <!-- Sidebar Navigation -->
    <aside class="sidebar" :class="{ 'sidebar-open': sidebarOpen }">
      <div class="sidebar-header">
        <h2>Menu</h2>
        <button class="close-btn" @click="closeSidebar" aria-label="Close menu">×</button>
      </div>
      
      <nav class="sidebar-nav">
        <NuxtLink 
          to="/products" 
          class="nav-item"
          @click="closeSidebar"
        >
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
              <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
              <line x1="12" y1="22.08" x2="12" y2="12"></line>
            </svg>
          </span>
          <span class="nav-text">All Products</span>
          <span class="nav-arrow">›</span>
        </NuxtLink>
        
        <div class="nav-divider">Categories</div>
        
        <NuxtLink 
          to="/products?category=Wedding Cards" 
          class="nav-item"
          @click="closeSidebar"
        >
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </span>
          <span class="nav-text">Wedding Cards</span>
          <span class="nav-arrow">›</span>
        </NuxtLink>
        
        <NuxtLink 
          to="/products?category=Invitation Boxes" 
          class="nav-item"
          @click="closeSidebar"
        >
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="20 12 20 22 4 22 4 12"></polyline>
              <rect x="2" y="7" width="20" height="5"></rect>
              <line x1="12" y1="22" x2="12" y2="7"></line>
              <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
              <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
            </svg>
          </span>
          <span class="nav-text">Invitation Boxes</span>
          <span class="nav-arrow">›</span>
        </NuxtLink>
        
        <NuxtLink 
          to="/products?category=Accessories" 
          class="nav-item"
          @click="closeSidebar"
        >
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
               <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          </span>
          <span class="nav-text">Accessories</span>
          <span class="nav-arrow">›</span>
        </NuxtLink>
        
        <NuxtLink 
          to="/products?category=Custom" 
          class="nav-item"
          @click="closeSidebar"
        >
          <span class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
               <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle>
               <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle>
               <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle>
               <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle>
               <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path>
            </svg>
          </span>
          <span class="nav-text">Custom Designs</span>
          <span class="nav-arrow">›</span>
        </NuxtLink>
        
        <div class="nav-divider">Special</div>
        
        <NuxtLink 
          to="/products?deals=true" 
          class="nav-item hot-deals"
          @click="closeSidebar"
        >
          <span class="nav-icon">
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
               <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.1.2-2.2.6-3.3.7 1.4 1.7 2.4 2.9 3.3z"></path>
             </svg>
          </span>
          <span class="nav-text">Hot Deals</span>
          <span class="nav-arrow">›</span>
        </NuxtLink>
      </nav>
      
      <div class="sidebar-footer">
        <p>Need help?</p>
        <NuxtLink to="/contact" @click="closeSidebar">Contact Support →</NuxtLink>
      </div>
    </aside>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useCartStore } from '~/stores/cart'
import { useAuthStore } from '~/stores/auth'
import { useAuthAction } from '~/composables/useAuthAction'
import { useWishlist } from '~/composables/useWishlist'

const cartStore = useCartStore()
const authStore = useAuthStore()
const { execute: withAuth } = useAuthAction()
const { getWishlistCount } = useWishlist()

const sidebarOpen = ref(false)
const wishlistCount = ref(0)

onMounted(async () => {
  cartStore.loadFromLocalStorage()
  
  // Load wishlist count if user is authenticated
  if (authStore.isAuthenticated) {
    await refreshWishlistCount()
  }
})

const refreshWishlistCount = async () => {
  if (authStore.isAuthenticated) {
    wishlistCount.value = await getWishlistCount()
  } else {
    wishlistCount.value = 0
  }
}

// Expose refresh function globally for other components to call
if (process.client) {
  window.refreshWishlistCount = refreshWishlistCount
}

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const closeSidebar = () => {
  sidebarOpen.value = false
}

const handleProtectedNavigation = (path) => {
  withAuth(() => {
    navigateTo(path)
  })
}
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  background-color: var(--color-white);
  z-index: 1000;
  box-shadow: var(--shadow-md);
}

.header-top {
  background-color: var(--color-gray-100);
  padding: var(--spacing-sm) 0;
  font-size: 0.875rem;
}

.contact-info {
  display: flex;
  gap: var(--spacing-lg);
  color: var(--color-gray-600);
}

.header-links {
  display: flex;
  gap: var(--spacing-md);
}

.header-links a {
  color: var(--color-gray-700);
  font-size: 0.875rem;
  transition: color var(--transition-base);
}

.header-links a:hover {
  color: var(--color-primary);
}

.header-main {
  padding: var(--spacing-lg) 0;
}

.header-brand {
  display: flex;
  align-items: center;
  gap: var(--spacing-2xl);
}

/* Hamburger Button */
.hamburger-btn {
  display: flex;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: var(--spacing-sm);
  border-radius: var(--radius-md);
  transition: all var(--transition-base);
}

.hamburger-btn:hover {
  background-color: var(--color-gray-100);
}

.hamburger-btn span {
  width: 28px;
  height: 3px;
  background-color: var(--color-primary);
  border-radius: 2px;
  transition: all var(--transition-base);
}

.hamburger-btn:hover span {
  background-color: var(--color-accent);
}

/* Logo */
.logo h1 {
  font-family: var(--font-serif);
  color: var(--color-primary);
  font-size: 1.75rem;
  margin: 0;
  transition: transform var(--transition-base);
}

.logo:hover h1 {
  transform: scale(1.02);
}

.tagline {
  font-size: 0.75rem;
  color: var(--color-accent);
  margin: 0;
  font-style: italic;
}

/* Search Bar */
.search-bar {
  display: flex;
  gap: var(--spacing-sm);
  flex: 1;
  max-width: 500px;
  margin: 0 var(--spacing-xl);
}

.search-input {
  flex: 1;
  padding: var(--spacing-sm) var(--spacing-md);
  border: 2px solid var(--color-gray-300);
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  transition: all var(--transition-base);
}

.search-input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(139, 67, 102, 0.1);
}

/* Header Actions */
.header-actions {
  display: flex;
  gap: var(--spacing-lg);
  align-items: center;
}

.action-icon {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  color: var(--color-gray-700);
  font-size: 0.75rem;
  transition: all var(--transition-base);
  padding: var(--spacing-xs);
  border-radius: var(--radius-md);
}

.action-icon:hover {
  color: var(--color-primary);
  background-color: var(--color-gray-50);
  transform: translateY(-2px);
}

.btn-reset {
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
}

.action-icon .icon {
  font-size: 1.5rem;
  margin-bottom: var(--spacing-xs);
}

.action-icon .badge {
  position: absolute;
  top: -5px;
  right: -10px;
  font-size: 0.625rem;
  min-width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: badge-pulse 2s infinite;
}

@keyframes badge-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

/* Sidebar Backdrop */
.sidebar-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1100;
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Sidebar */
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  width: 300px;
  height: 100vh;
  background-color: var(--color-white);
  box-shadow: var(--shadow-xl);
  z-index: 1200;
  transform: translateX(-100%);
  transition: transform 0.3s ease-in-out;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.sidebar.sidebar-open {
  transform: translateX(0);
}

.sidebar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-xl);
  border-bottom: 2px solid var(--color-gray-200);
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  color: var(--color-white);
}

.sidebar-header h2 {
  margin: 0;
  font-size: 1.5rem;
  font-family: var(--font-serif);
}

.close-btn {
  background: none;
  border: none;
  color: var(--color-white);
  font-size: 2.5rem;
  cursor: pointer;
  line-height: 1;
  padding: 0;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  transition: all var(--transition-base);
}

.close-btn:hover {
  background-color: rgba(255, 255, 255, 0.2);
  transform: rotate(90deg);
}

.sidebar-nav {
  flex: 1;
  padding: var(--spacing-md) 0;
}

.nav-divider {
  padding: var(--spacing-md) var(--spacing-xl);
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-gray-500);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-top: var(--spacing-md);
}

.nav-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md) var(--spacing-xl);
  color: var(--color-gray-800);
  font-weight: 500;
  transition: all var(--transition-base);
  position: relative;
}

.nav-item:hover {
  background-color: var(--color-gray-50);
  color: var(--color-primary);
  padding-left: calc(var(--spacing-xl) + var(--spacing-sm));
}

.nav-item.router-link-active {
  background-color: rgba(139, 67, 102, 0.1);
  color: var(--color-primary);
  border-left: 4px solid var(--color-primary);
}

.icon-sm {
  width: 16px;
  height: 16px;
  vertical-align: text-bottom;
  margin-right: 4px;
}

.search-icon {
  width: 20px;
  height: 20px;
}

.action-icon .icon {
  font-size: 1.5rem;
  margin-bottom: var(--spacing-xs);
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-icon .icon svg {
  width: 24px;
  height: 24px;
}

.nav-icon {
  font-size: 1.5rem;
  width: 30px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-icon svg {
  width: 24px;
  height: 24px;
}

.nav-text {
  flex: 1;
}

.nav-arrow {
  font-size: 1.5rem;
  color: var(--color-gray-400);
  opacity: 0;
  transition: all var(--transition-base);
}

.nav-item:hover .nav-arrow {
  opacity: 1;
  transform: translateX(5px);
}

.hot-deals {
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(184, 148, 30, 0.1) 100%);
  border-left: 4px solid var(--color-accent);
  position: relative;
}

.hot-deals:hover {
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.2) 0%, rgba(184, 148, 30, 0.2) 100%);
}

.deal-badge {
  background-color: var(--color-accent);
  color: var(--color-white);
  padding: 2px 8px;
  border-radius: var(--radius-full);
  font-size: 0.625rem;
  font-weight: 700;
  text-transform: uppercase;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.sidebar-footer {
  padding: var(--spacing-xl);
  border-top: 2px solid var(--color-gray-200);
  background-color: var(--color-gray-50);
  text-align: center;
}

.sidebar-footer p {
  margin: 0 0 var(--spacing-sm) 0;
  font-size: 0.875rem;
  color: var(--color-gray-600);
}

.sidebar-footer a {
  color: var(--color-primary);
  font-weight: 600;
  font-size: 0.875rem;
}

.sidebar-footer a:hover {
  color: var(--color-accent);
}

/* Responsive */
@media (max-width: 768px) {
  .header-top {
    display: none;
  }
  
  .search-bar {
    display: none;
  }
  
  .header-actions {
    gap: var(--spacing-sm);
  }
  
  .action-icon .label {
    display: none;
  }
  
  .sidebar {
    width: 280px;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .search-bar {
    max-width: 300px;
  }
}
</style>
