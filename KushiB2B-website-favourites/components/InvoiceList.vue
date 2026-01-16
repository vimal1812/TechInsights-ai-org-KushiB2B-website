<template>
  <div class="invoices-list card">
    <div class="card-body">
      <div v-if="loading" class="text-center py-4">
        <div class="spinner"></div>
      </div>

      <div v-else-if="invoices.length === 0" class="text-center py-4">
        <p>No invoices found matching your criteria.</p>
      </div>

      <div v-else>
        <div class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="invoice in invoices" :key="invoice.id">
                <td>
                  <span class="font-bold">#{{ invoice.orderId }}</span>
                </td>
                <td>{{ formatDate(invoice.date) }}</td>
                <td class="font-bold relative">
                   <span class="amount">{{ formatCurrency(invoice.amount) }}</span>
                </td>
                <td>
                    <span class="badge badge-warning">Overdue</span>
                </td>
                <td>
                  <button class="btn btn-primary btn-sm">Pay Now</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div class="pagination-controls" v-if="pagination.totalPages > 1">
          <button 
            class="btn btn-sm btn-outline" 
            :disabled="pagination.page <= 1"
            @click="$emit('page-change', pagination.page - 1)"
          >
            Prev
          </button>
          <span class="page-info">
            Page {{ pagination.page }} of {{ pagination.totalPages }}
          </span>
          <button 
            class="btn btn-sm btn-outline" 
            :disabled="pagination.page >= pagination.totalPages"
            @click="$emit('page-change', pagination.page + 1)"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  invoices: {
    type: Array,
    required: true
  },
  loading: {
    type: Boolean,
    default: false
  },
  pagination: {
    type: Object,
    default: () => ({ page: 1, total: 0, totalPages: 0 })
  }
})

defineEmits(['page-change'])

const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}

const formatDate = (dateString) => {
  if (!dateString) return '-'
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}
</script>

<style scoped>
.invoices-list {
  background: var(--color-white);
  border: 1px solid var(--color-gray-200);
  margin-top: var(--spacing-lg);
}

.table-responsive {
  overflow-x: auto;
}

.table {
  width: 100%;
  border-collapse: collapse;
}

.table th,
.table td {
  padding: var(--spacing-md);
  text-align: left;
  border-bottom: 1px solid var(--color-gray-100);
}

.table th {
  font-weight: 600;
  color: var(--color-gray-600);
  font-size: 0.875rem;
}

.table td {
  font-size: 0.9375rem;
  color: var(--color-gray-800);
}

.amount {
  color: var(--color-error);
}

.pagination-controls {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--color-gray-100);
}

.page-info {
  font-size: 0.875rem;
  color: var(--color-gray-600);
}

.font-bold {
    font-weight: 600;
}
</style>
