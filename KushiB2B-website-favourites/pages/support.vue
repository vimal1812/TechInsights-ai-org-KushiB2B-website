<template>
  <div class="support-redirect-page">
    <div class="container">
      <div class="loading-content">
        <LoadingSpinner />
        <h2>Redirecting to Helpdesk...</h2>
        <p>Please wait while we log you into the support portal.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAuthAction } from '~/composables/useAuthAction'
import { useAuthStore } from '~/stores/auth'

const { execute: withAuth } = useAuthAction()
const authStore = useAuthStore()

onMounted(() => {
  // Use useAuthAction to ensure user is logged in
  withAuth(async () => {
    try {
      // Fetch redirect URL from server
      const data = await $fetch('/api/helpdesk-redirect')
      
      if (data && data.url) {
        // Redirect to external URL
        navigateTo(data.url, { external: true })
      } else {
        console.error('No redirect URL returned')
        navigateTo('/contact')
      }
    } catch (error) {
      console.error('Failed to get redirect URL', error)
      navigateTo('/contact')
    }
  })
})

useHead({
  title: 'Redirecting to Support - Beyond Invitation'
})
</script>

<style scoped>
.support-redirect-page {
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.loading-content {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-md);
}

h2 {
  color: var(--color-primary);
  margin-top: var(--spacing-md);
}

p {
  color: var(--color-gray-600);
}
</style>
