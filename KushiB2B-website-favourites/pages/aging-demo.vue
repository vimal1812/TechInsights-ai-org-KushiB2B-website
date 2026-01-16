<template>
  <div class="container py-xl">
    <h1>Aging Bucket Demo</h1>
    <p class="mb-lg">This page demonstrates the Aging Bucket component with sample data.</p>

    <div class="grid grid-cols-1 gap-lg">
      <section>
        <h2 class="text-xl mb-md">Default View</h2>
        <AgingBucket :buckets="sampleBuckets" />
      </section>

      <section>
        <h2 class="text-xl mb-md">High Risk Scenario</h2>
        <AgingBucket 
          title="Overdue Payments" 
          :buckets="highRiskBuckets" 
        />
      </section>

      <section>
        <h2 class="text-xl mb-md">Empty/Zero State</h2>
        <AgingBucket 
          title="Clean Slate" 
          :buckets="emptyBuckets" 
        />
      </section>
    </div>
  </div>
</template>

<script setup>
const sampleBuckets = [
  { label: 'Current', amount: 15000 },
  { label: '1-30 Days', amount: 8500 },
  { label: '31-60 Days', amount: 2000 },
  { label: '61-90 Days', amount: 0 },
  { label: '90+ Days', amount: 0 },
]

const highRiskBuckets = [
  { label: 'Current', amount: 5000 },
  { label: '1-30 Days', amount: 12000 },
  { label: '31-60 Days', amount: 8000 },
  { label: '61-90 Days', amount: 15000 },
  { label: '90+ Days', amount: 25000 },
]

const emptyBuckets = [
  { label: 'Current', amount: 0 },
  { label: '1-30 Days', amount: 0 },
  { label: '31-60 Days', amount: 0 },
]
</script>

<style scoped>
.py-xl {
  padding-top: var(--spacing-xl);
  padding-bottom: var(--spacing-xl);
}
</style>
