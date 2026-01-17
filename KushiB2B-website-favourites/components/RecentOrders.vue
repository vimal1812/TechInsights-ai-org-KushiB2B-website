
<template>
  <div class="recent-orders-card">
    <div class="header">
        <h3>Recent Orders</h3>
    </div>
    
    <div class="table-container">
        <table class="data-table">
            <thead>
                <tr>
                    <th>Order ID</th>
                    <th>Date</th>
                    <th>Items</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="order in orders" :key="order.name">
                    <td>
                        <span class="order-id">{{ order.name }}</span>
                    </td>
                    <td>{{ formatDate(order.transaction_date) }}</td>
                    <td>{{ order.item_count }} items</td>
                    <td>
                        <span :class="['status-badge', getStatusClass(order.status)]">
                            {{ order.status }}
                        </span>
                    </td>
                </tr>
                <tr v-if="orders.length === 0">
                    <td colspan="4" class="text-center">No recent orders found.</td>
                </tr>
            </tbody>
        </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'

interface Order {
    name: string
    transaction_date: string
    item_count: number
    status: string
    grand_total: number
}

const props = defineProps({
  orders: {
    type: Array as PropType<Order[]>,
    default: () => []
  }
})

const formatDate = (dateString: string) => {
    if (!dateString) return '-'
    // Assuming dateString is "YYYY-MM-DD"
    return dateString
}

const getStatusClass = (status: string) => {
    switch(status?.toLowerCase()) {
        case 'completed': return 'success'
        case 'to deliver and bill': return 'success'
        case 'to deliver': return 'success'
        case 'draft': return 'warning'
        case 'cancelled': return 'danger'
        default: return 'info'
    }
}
</script>

<style scoped>
.recent-orders-card {
    background: #fff;
    /* padding: var(--spacing-lg); removed padding from container to let table stretch */ 
    /* Actually keeping it clean, standard card style */
    margin-bottom: var(--spacing-xl);
}

.header {
    margin-bottom: var(--spacing-md);
}

.header h3 {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-gray-900);
    font-family: 'Playfair Display', serif; /* Matching theme if possible */
}

.table-container {
    overflow-x: auto;
    background: #fff;
    border-radius: var(--radius-lg);
    /* border: 1px solid var(--color-gray-100); */
}

.data-table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
}

.data-table th {
    text-align: left;
    padding: var(--spacing-md);
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--color-gray-500);
    border-bottom: 1px solid var(--color-gray-100);
    background: #f9fafb; /* Light header bg */
}

.data-table td {
    padding: var(--spacing-md);
    font-size: 0.875rem;
    color: var(--color-gray-700);
    border-bottom: 1px solid var(--color-gray-50);
}

.data-table tbody tr:last-child td {
    border-bottom: none;
}

.order-id {
    font-weight: 600;
    color: var(--color-gray-900);
}

.status-badge {
    display: inline-block;
    padding: 0.25rem 0.5rem;
    border-radius: 9999px; /* pill shape */
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
}

.status-badge.success {
    background-color: #d1fae5;
    color: #065f46;
}

.status-badge.warning {
    background-color: #fef3c7;
    color: #92400e;
}

.status-badge.danger {
    background-color: #fee2e2;
    color: #991b1b;
}

.status-badge.info {
    background-color: #e0f2fe;
    color: #075985;
}

.text-center {
    text-align: center;
    color: var(--color-gray-500);
    padding: var(--spacing-xl);
}
</style>
