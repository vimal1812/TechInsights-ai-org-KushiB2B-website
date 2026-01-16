<template>
  <div>
    <Header />
    <main>
      <slot />
    </main>
    <Footer />
  </div>
</template>

<script setup>
// Default layout with header and footer
</script>

<style scoped>
main {
  min-height: calc(100vh - 400px);
}
</style>
