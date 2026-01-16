<template>
  <NuxtLink 
    :to="`/products?${filterField}=${encodeURIComponent(category.value)}`" 
    class="category-card"
  >
    <div class="category-image-container">
      <div 
        v-if="category.thumbnail"
        class="category-image" 
        :style="{ backgroundImage: `url(${category.thumbnail})` }"
      ></div>
      <div v-else class="image-placeholder">
        <span>{{ category.displayName }}</span>
      </div>
    </div>
    <div class="card-body">
      <h3>{{ category.displayName }}</h3>
    </div>
  </NuxtLink>
</template>

<script setup>
defineProps({
  category: {
    type: Object,
    required: true
  },
  filterField: {
    type: String,
    required: true
  }
})
</script>

<style scoped>
.category-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-slow);
  border: 1px solid var(--color-gray-100);
  overflow: hidden;
  text-decoration: none;
  color: inherit;
}

.category-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: var(--color-gray-200);
}

.category-image-container {
  overflow: hidden;
  background-color: var(--color-secondary);
  aspect-ratio: 1;
  position: relative;
}

.category-image {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  transition: transform var(--transition-slow);
}

.category-card:hover .category-image {
  transform: scale(1.05);
}

.image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-primary) 100%);
  color: var(--color-white);
  padding: var(--spacing-md);
  text-align: center;
  font-weight: 600;
}

.card-body {
  padding: var(--spacing-md);
  text-align: center;
  background-color: var(--color-white);
}

h3 {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--color-gray-800);
  margin: 0;
  transition: color var(--transition-base);
}

.category-card:hover h3 {
  color: var(--color-primary);
}
</style>
