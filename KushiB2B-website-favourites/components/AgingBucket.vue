<template>
  <div class="aging-bucket card">
    <div class="card-body">
      <div class="header">
        <h3>{{ title }}</h3>
        <div class="total-amount">
          <span class="label">Total Outstanding</span>
          <span class="value">{{ formatCurrency(totalAmount) }}</span>
        </div>
      </div>

      <div class="buckets-grid">
        <div 
          v-for="(bucket, index) in buckets" 
          :key="index"
          class="bucket-item"
          :class="{ 
            // 'high-risk': isHighRisk(bucket),
            'active': activeBucket === bucket.id
          }"
          @click="$emit('select-bucket', bucket.id)"
        >
          <div class="bucket-label">{{ bucket.label }}</div>
          <div class="bucket-amount">{{ formatCurrency(bucket.amount) }}</div>
          <div class="bucket-bar">
            <div 
              class="fill" 
              :style="{ width: getPercentage(bucket.amount) + '%' }"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  buckets: {
    type: Array,
    required: true,
  },
  currency: {
    type: String,
    default: '₹'
  },
  title: {
    type: String,
    default: 'Aging Report'
  },
  activeBucket: {
    type: [String, null],
    default: null
  }
})

defineEmits(['select-bucket'])

const totalAmount = computed(() => {
  return props.buckets.reduce((sum, bucket) => sum + (Number(bucket.amount) || 0), 0)
})

const maxAmount = computed(() => {
  return Math.max(...props.buckets.map(b => Number(b.amount) || 0), 1)
})

const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}

const getPercentage = (amount) => {
  return ((Number(amount) || 0) / maxAmount.value) * 100
}

// const isHighRisk = (bucket) => {
//   const label = bucket.label.toLowerCase()
//   return label.includes('90') || label.includes('120') || label.includes('over') || label.includes('120+')
// }
</script>

<style scoped>
.aging-bucket {
  background: var(--color-white);
  border: 1px solid var(--color-gray-200);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-lg);
  padding-bottom: var(--spacing-md);
  border-bottom: 1px solid var(--color-gray-100);
}

.header h3 {
  margin-bottom: 0;
  color: var(--color-primary);
}

.total-amount {
  text-align: right;
}

.total-amount .label {
  display: block;
  font-size: 0.75rem;
  color: var(--color-gray-500);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.total-amount .value {
  font-size: 1.125rem;
  font-weight: 600;
  color: red;
  /* color: var(--color-red-800); */
  /* font-family: inherit; */
}


.buckets-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: var(--spacing-md);
}

.bucket-item {
  background: var(--color-gray-50);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  text-align: center;
  transition: all var(--transition-base);
  cursor: pointer;
  border: 2px solid transparent;
}

.bucket-item:hover {
  transform: translateY(-2px);
  background: var(--color-white);
  box-shadow: var(--shadow-sm);
}

.bucket-item.active {
  background: var(--color-primary-light);
  border-color: var(--color-primary);
  transform: translateY(-2px);
}

.bucket-label {
  font-size: 0.875rem;
  color: var(--color-gray-600);
  margin-bottom: var(--spacing-xs);
  font-weight: 500;
}

.bucket-item.active .bucket-label {
    color: var(--color-primary-dark);
    font-weight: 700;
}

.bucket-amount {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--color-gray-800);
  margin-bottom: var(--spacing-sm);
}

.bucket-bar {
  height: 4px;
  background: var(--color-gray-200);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.bucket-bar .fill {
  height: 100%;
  background: var(--color-primary);
  border-radius: var(--radius-full);
  transition: width 0.5s ease-out;
}

/* High Risk Styles */
.bucket-item.high-risk .bucket-amount {
  color: var(--color-error);
}

.bucket-item.high-risk .bucket-bar .fill {
  background: var(--color-error);
}
</style>
