
<template>
  <div class="account-page">
    <div class="container">
      <h1>My Account</h1>
      
      <div class="account-layout">
        <!-- Sidebar Navigation -->
        <aside class="account-sidebar">
          <div class="user-info">
            <div class="user-avatar">{{ userInitials }}</div>
            <div>
              <strong>{{ authStore.userName }}</strong>
              <p>{{ authStore.userEmail }}</p>
            </div>
          </div>
          
          <nav class="account-nav">
            <NuxtLink 
              v-for="item in navItems" 
              :key="item.path"
              :to="item.path"
              :class="{ active: currentPath === item.path }"
              class="nav-item"
            >
              <span class="nav-icon">
                <svg v-if="item.icon === 'dashboard'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="3" width="7" height="7"></rect>
                  <rect x="14" y="3" width="7" height="7"></rect>
                  <rect x="14" y="14" width="7" height="7"></rect>
                  <rect x="3" y="14" width="7" height="7"></rect>
                </svg>
                <svg v-else-if="item.icon === 'orders'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                  <line x1="12" y1="22.08" x2="12" y2="12"></line>
                </svg>
                <svg v-else-if="item.icon === 'profile'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                <svg v-else-if="item.icon === 'addresses'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <svg v-else-if="item.icon === 'favorites'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </span>
              {{ item.label }}
            </NuxtLink>
          </nav>
          
          <button @click="handleLogout" class="btn btn-outline logout-btn">
            Logout
          </button>
        </aside>
        
        <!-- Main Content -->
        <main class="account-main">
          <div class="header mb-8">
             <NuxtLink to="/account" class="text-sm text-gray-500 hover:text-gray-900 mb-4 inline-block">
               &larr; Back to Dashboard
             </NuxtLink>
             <h2 class="text-3xl font-serif">My Sales Orders</h2>
          </div>
          
          <div v-if="loading" class="text-center py-12">
            <div class="spinner"></div>
          </div>

          <div v-else-if="error" class="bg-red-50 text-red-700 p-4 rounded-lg mb-6">
            <p><strong>Error loading orders:</strong></p>
            <pre class="text-xs mt-2 overflow-auto">{{ error }}</pre>
            <button @click="fetchOrders(1)" class="mt-4 text-sm underline hover:text-red-900">Try Again</button>
          </div>
          
          <RecentOrders v-else :orders="orders" />
          
        </main>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, watch } from 'vue'
import { useAuthStore } from '~/stores/auth'
import { useRoute, useRouter } from 'vue-router'

const authStore = useAuthStore()
const route = useRoute()
const router = useRouter()

const {
    orders,
    loading,
    fetchOrders
} = useOrders() // Uses the new composable

// Helpers
const currentPath = computed(() => route.path)
const userInitials = computed(() => {
  const name = authStore.userName
  return name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U'
})

const navItems = [
  { path: '/account', label: 'Dashboard', icon: 'dashboard' },
  { path: '/account/orders', label: 'Orders', icon: 'orders' },
  { path: '/account/profile', label: 'Profile', icon: 'profile' },
  { path: '/account/addresses', label: 'Addresses', icon: 'addresses' },
  { path: '/favorites', label: 'Favorites', icon: 'favorites' }
]

const handleLogout = async () => {
  if (confirm('Are you sure you want to logout?')) {
    await authStore.logout()
    router.push('/')
  }
}

onMounted(async () => {
  if (!authStore.isLoggedIn) {
     authStore.loadFromLocalStorage()
  }
  
  if (!authStore.isLoggedIn) {
    router.push('/login')
  } else {
    // Fetch orders
    await fetchOrders(1)
  }
})

// Watch for authentication becoming ready
watch(() => authStore.isLoggedIn, async (loggedIn) => {
    if (loggedIn) {
        await fetchOrders(1)
    } else {
        router.push('/login')
    }
})

useHead({
  title: 'My Orders - Beyond Invitation'
})
</script>

<style scoped>
/* Reusing styles from Dashboard, ensuring consistency. */
.account-page h1 {
  margin-bottom: var(--spacing-xl);
}

.account-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: var(--spacing-2xl);
}

.account-sidebar {
  position: sticky;
  top: 100px;
  height: fit-content;
}

.user-info {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  background-color: var(--color-gray-50);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-lg);
}

.user-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: var(--color-primary);
  color: var(--color-white);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.25rem;
}

.user-info p {
  font-size: 0.875rem;
  color: var(--color-gray-600);
  margin: 0;
}

.account-nav {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-lg);
}

.nav-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  color: var(--color-gray-700);
  transition: all var(--transition-base);
}

.nav-item:hover,
.nav-item.active {
  background-color: var(--color-primary);
  color: var(--color-white);
}

.logout-btn {
  width: 100%;
}

@media (max-width: 1024px) {
  .account-layout {
    grid-template-columns: 1fr;
  }
  
  .account-sidebar {
    position: static;
  }
}
</style>
