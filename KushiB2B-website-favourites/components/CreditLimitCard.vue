
<template>
  <div class="credit-limit-container">
    <div class="credit-card">
      <div class="label">Total Credit</div>
      <div class="value">{{ formatCurrency(data.credit_limit) }}</div>
      <div class="sub-text">Credit Limit</div>
    </div>
    
    <div class="credit-card">
      <div class="label">Used Credit</div>
      <div class="value text-danger">{{ formatCurrency(data.outstanding_amount) }}</div>
      <div class="sub-text">Outstanding</div>
    </div>

    <div class="credit-card highlight">
      <div class="label">Balance Credit</div>
      <div class="value text-success">{{ formatCurrency(data.balance) }}</div>
      <div class="sub-text">Available</div>
    </div>
  </div>
</template>

<script setup lang="ts">

const props = defineProps({
  data: {
    type: Object,
    required: true,
    default: () => ({
        credit_limit: 0,
        outstanding_amount: 0,
        balance: 0,
        currency: '₹'
    })
  }
})

const formatCurrency = (amount: number) => {
    // Format to K (thousands) or L (lakhs) if large, matching user preference in image?
    // Image shows "10k", "2k", "2.4L".
    // Let's implement a simple formatter or standard currency formatter.
    // For now, I will use standard compact notation if possible, or key off the existing codebase style.
    // If not, I'll stick to a simple formatter roughly matching the image "10k".
    
    if (amount === undefined || amount === null) return '₹0'
    
    // Simple short formatter
    if (amount >= 100000) {
        return `₹${(amount / 100000).toFixed(1).replace(/\.0$/, '')}L`
    } else if (amount >= 1000) {
        return `₹${(amount / 1000).toFixed(1).replace(/\.0$/, '')}k`
    }
    
    return `₹${amount}`
}

</script>

<style scoped>
.credit-limit-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: var(--spacing-lg);
    margin-bottom: var(--spacing-xl);
}

.credit-card {
    background: #fff;
    padding: var(--spacing-xl);
    border-radius: var(--radius-lg);
    text-align: center;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05); /* Subtle shadow or border as per design */
    border: 1px solid var(--color-gray-100);
    transition: transform 0.2s ease;
}

.credit-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.credit-card.highlight {
    border-color: var(--color-primary-light);
    background: var(--color-primary-fade); /* Assuming some light primary bg */
}

/* User image shows the last card "Balance Credit" in a box with red border? or just distinct.
   I will style it slightly differently as 'highlight'. */

.label {
    font-size: 0.875rem;
    color: var(--color-gray-600);
    margin-bottom: var(--spacing-sm);
}

.value {
    font-size: 2rem;
    font-weight: 700;
    color: var(--color-gray-900);
    margin-bottom: var(--spacing-xs);
    line-height: 1.2;
}

.sub-text {
    font-size: 0.75rem;
    color: var(--color-gray-500);
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.text-danger {
    color: #ef4444; /* Tailwind red-500 equivalent */
}

.text-success {
    color: var(--color-primary); /* Using primary brand color for available */
}

/* Adjustments for specific card style in screenshot:
   "Total Credit" -> "10k" -> "Credit Limit"
   "Used Credit" -> "2k" -> "Outstanding"
   "Balance Credit" -> "8k" -> "Available" (In a box)
*/

.credit-card.highlight {
    border: 1px solid #eccbc6; /* Light reddish border from image impression */
    background: #fff;
}
</style>
