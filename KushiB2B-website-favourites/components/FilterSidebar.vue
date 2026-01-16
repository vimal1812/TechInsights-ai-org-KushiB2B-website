<template>
  <aside class="filter-sidebar">
    <div class="filter-header">
      <h3>Filters</h3>
      <button class="btn-text" @click="clearAllFilters">Clear All</button>
    </div>
    
    <!-- Price Range Filter -->
    <div class="filter-section">
      <h4>Price Range</h4>
      <div class="price-inputs">
        <input 
          v-model.number="filters.priceMin" 
          type="number" 
          placeholder="Min"
          class="form-input"
          @input="updateFilters"
        />
        <span>-</span>
        <input 
          v-model.number="filters.priceMax" 
          type="number" 
          placeholder="Max"
          class="form-input"
          @input="updateFilters"
        />
      </div>
    </div>
    
    <!-- Dynamic Filters -->
    <div v-for="(section, index) in dynamicFilters" :key="index" class="filter-section">
      <h4>{{ section.label }}</h4>
      <div class="filter-options">
        <label v-for="option in section.options" :key="option" class="checkbox-label">
          <input 
            type="checkbox"
            :checked="filters[section.key]?.includes(option)"
            @change="(e) => updateDynamicFilter(section.key, option, e.target.checked)"
          />
          <span>{{ option }}</span>
        </label>
      </div>
    </div>
    
    <!-- MOQ Range Filter -->
    <div class="filter-section">
      <h4>Minimum Order Quantity</h4>
      <div class="price-inputs">
        <input 
          v-model.number="filters.moqMin" 
          type="number" 
          placeholder="Min"
          class="form-input"
          @input="updateFilters"
        />
        <span>-</span>
        <input 
          v-model.number="filters.moqMax" 
          type="number" 
          placeholder="Max"
          class="form-input"
          @input="updateFilters"
        />
      </div>
    </div>
  </aside>
</template>

<script setup>
import { reactive } from 'vue'


const props = defineProps({
  dynamicFilters: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:filters'])

const filters = reactive({
  priceMin: null,
  priceMax: null,
  moqMin: null,
  moqMax: null,
  // Dynamic keys will be added here
})

// Initialize dynamic filter keys
watch(() => props.dynamicFilters, (newFilters) => {
    newFilters.forEach(f => {
        if (!filters[f.key]) {
            filters[f.key] = []
        }
    })
}, { immediate: true })

const updateDynamicFilter = (key, value, checked) => {
    if (!filters[key]) filters[key] = []
    
    if (checked) {
        if (!filters[key].includes(value)) filters[key].push(value)
    } else {
        filters[key] = filters[key].filter(v => v !== value)
    }
    updateFilters()
}

const updateFilters = () => {
  emit('update:filters', { ...filters })
}

const clearAllFilters = () => {
  filters.priceMin = null
  filters.priceMax = null
  filters.moqMin = null
  filters.moqMax = null
  
  // Clear dynamic filters
  props.dynamicFilters.forEach(f => {
      filters[f.key] = []
  })
  
  updateFilters()
}
</script>

<style scoped>
.filter-sidebar {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  box-shadow: var(--shadow-sm);
}

.filter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-lg);
  padding-bottom: var(--spacing-md);
  border-bottom: 1px solid var(--color-gray-200);
}

.filter-header h3 {
  font-size: 1.25rem;
  margin: 0;
}

.btn-text {
  background: none;
  border: none;
  color: var(--color-primary);
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  padding: 0;
}

.btn-text:hover {
  color: var(--color-primary-dark);
  text-decoration: underline;
}

.filter-section {
  margin-bottom: var(--spacing-xl);
  padding-bottom: var(--spacing-lg);
  border-bottom: 1px solid var(--color-gray-200);
}

.filter-section:last-child {
  border-bottom: none;
}

.filter-section h4 {
  font-size: 1rem;
  margin-bottom: var(--spacing-md);
  color: var(--color-gray-800);
  font-weight: 600;
}

.price-inputs {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.price-inputs input {
  flex: 1;
  padding: var(--spacing-xs) var(--spacing-sm);
  font-size: 0.875rem;
}

.filter-options {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  cursor: pointer;
  font-size: 0.875rem;
  color: var(--color-gray-700);
}

.checkbox-label input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: var(--color-primary);
}

.checkbox-label:hover {
  color: var(--color-primary);
}

@media (max-width: 768px) {
  .filter-sidebar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1000;
    overflow-y: auto;
  }
}
</style>
