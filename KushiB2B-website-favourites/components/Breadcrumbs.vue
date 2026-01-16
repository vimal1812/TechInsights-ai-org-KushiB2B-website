<template>
  <nav class="breadcrumbs" aria-label="Breadcrumb">
    <ol class="breadcrumb-list">
      <li v-for="(crumb, index) in breadcrumbs" :key="index" class="breadcrumb-item">
        <NuxtLink v-if="index < breadcrumbs.length - 1" :to="crumb.path">
          {{ crumb.label }}
        </NuxtLink>
        <span v-else class="current">{{ crumb.label }}</span>
        <span v-if="index < breadcrumbs.length - 1" class="separator">›</span>
      </li>
    </ol>
  </nav>
</template>

<script setup>
defineProps({
  breadcrumbs: {
    type: Array,
    required: true,
    default: () => []
  }
})
</script>

<style scoped>
.breadcrumbs {
  padding: var(--spacing-md) 0;
}

.breadcrumb-list {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  list-style: none;
  margin: 0;
  padding: 0;
  flex-wrap: wrap;
}

.breadcrumb-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: 0.875rem;
}

.breadcrumb-item a {
  color: var(--color-gray-600);
  transition: color var(--transition-base);
}

.breadcrumb-item a:hover {
  color: var(--color-primary);
}

.breadcrumb-item .current {
  color: var(--color-gray-900);
  font-weight: 500;
}

.separator {
  color: var(--color-gray-400);
  user-select: none;
}
</style>
