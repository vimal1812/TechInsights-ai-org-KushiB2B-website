<template>
  <div class="carousel-container">
    <button 
      class="carousel-arrow carousel-arrow-left" 
      @click="scrollLeft"
      :disabled="currentIndex === 0"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M15 18l-6-6 6-6"/>
      </svg>
    </button>
    
    <div class="carousel-track-wrapper" ref="trackWrapper">
      <div 
        class="carousel-track" 
        :class="{ 'justify-center': shouldCenter }"
        :style="trackStyle"
        @mouseenter="pauseAutoScroll"
        @mouseleave="resumeAutoScroll"
        @touchstart="onTouchStart"
        @touchend="onTouchEnd"
      >
        <div 
          v-for="(item, index) in items" 
          :key="index" 
          class="carousel-item"
        >
          <slot :item="item" :index="index"></slot>
        </div>
      </div>
    </div>
    
    <button 
      class="carousel-arrow carousel-arrow-right" 
      @click="scrollRight"
      :disabled="currentIndex >= maxIndex"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M9 18l6-6-6-6"/>
      </svg>
    </button>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  items: {
    type: Array,
    required: true
  },
  itemsPerView: {
    type: Number,
    default: 4
  },
  autoScroll: {
    type: Boolean,
    default: true
  },
  autoScrollInterval: {
    type: Number,
    default: 4000
  },
  centerUnderflow: {
    type: Boolean,
    default: false
  }
})

const currentIndex = ref(0)
const trackWrapper = ref(null)
const currentItemsPerView = ref(props.itemsPerView)
let autoScrollTimer = null

// Touch handling state
const touchStartX = ref(0)
const touchEndX = ref(0)
const minSwipeDistance = 50

const updateItemsPerView = () => {
  const width = window.innerWidth
  if (width <= 480) {
    currentItemsPerView.value = 1
  } else if (width <= 768) {
    currentItemsPerView.value = 2
  } else if (width <= 1024) {
    currentItemsPerView.value = 3
  } else {
    currentItemsPerView.value = props.itemsPerView
  }
  
  // Adjust index if out of bounds after resize
  if (currentIndex.value > maxIndex.value) {
    currentIndex.value = maxIndex.value
  }
}

const maxIndex = computed(() => {
  return Math.max(0, props.items.length - currentItemsPerView.value)
})

const itemWidth = computed(() => {
  return 100 / currentItemsPerView.value
})

const shouldCenter = computed(() => {
  return props.centerUnderflow && props.items.length < currentItemsPerView.value
})

const trackStyle = computed(() => {
  const translateX = -(currentIndex.value * itemWidth.value)
  return {
    transform: `translateX(${translateX}%)`,
    transition: 'transform 0.5s ease-in-out'
  }
})

const scrollLeft = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  }
}

const scrollRight = () => {
  if (currentIndex.value < maxIndex.value) {
    currentIndex.value++
  } else if (props.autoScroll) {
    // Loop back to start for auto-scroll
    currentIndex.value = 0
  }
}

// Touch Event Handlers
const onTouchStart = (e) => {
  touchStartX.value = e.changedTouches[0].screenX
  pauseAutoScroll()
}

const onTouchEnd = (e) => {
  touchEndX.value = e.changedTouches[0].screenX
  handleSwipe()
  resumeAutoScroll()
}

const handleSwipe = () => {
  const distance = touchStartX.value - touchEndX.value
  
  if (Math.abs(distance) > minSwipeDistance) {
    if (distance > 0) {
      // Swiped Left -> Go Next
      if (currentIndex.value < maxIndex.value) {
        currentIndex.value++
      }
    } else {
      // Swiped Right -> Go Prev
      if (currentIndex.value > 0) {
        currentIndex.value--
      }
    }
  }
}

const startAutoScroll = () => {
  if (props.autoScroll && props.items.length > currentItemsPerView.value) {
    autoScrollTimer = setInterval(() => {
      scrollRight()
    }, props.autoScrollInterval)
  }
}

const pauseAutoScroll = () => {
  if (autoScrollTimer) {
    clearInterval(autoScrollTimer)
    autoScrollTimer = null
  }
}

const resumeAutoScroll = () => {
  startAutoScroll()
}

onMounted(() => {
  updateItemsPerView()
  window.addEventListener('resize', updateItemsPerView)
  startAutoScroll()
})

onUnmounted(() => {
  window.removeEventListener('resize', updateItemsPerView)
  pauseAutoScroll()
})
</script>

<style scoped>
.carousel-container {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.carousel-track-wrapper {
  flex: 1;
  overflow: hidden;
}

.carousel-track {
  display: flex;
  gap: var(--spacing-lg);
}

.carousel-track.justify-center {
  width: 100%;
  justify-content: center;
}

.carousel-item {
  flex: 0 0 calc(25% - var(--spacing-lg) * 3 / 4);
  min-width: 0;
}

.carousel-arrow {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: var(--color-primary);
  border: 1px solid var(--color-primary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-base);
  box-shadow: var(--shadow-md);
  color: var(--color-white);
}

.carousel-arrow:hover:not(:disabled) {
  background-color: var(--color-primary-dark);
  border-color: var(--color-primary-dark);
  transform: scale(1.1);
}

.carousel-arrow:hover:not(:disabled) svg {
  color: var(--color-white);
}

.carousel-arrow:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background-color: var(--color-gray-100);
  border-color: var(--color-gray-200);
  color: var(--color-gray-400);
}

.carousel-arrow svg {
  width: 20px;
  height: 20px;
  color: currentColor;
  transition: color var(--transition-base);
}

@media (max-width: 1024px) {
  .carousel-item {
    flex: 0 0 calc(33.333% - var(--spacing-lg) * 2 / 3);
  }
}

@media (max-width: 768px) {
  .carousel-item {
    flex: 0 0 calc(50% - var(--spacing-lg) / 2);
  }
  
  .carousel-arrow {
    width: 36px;
    height: 36px;
  }
  
  .carousel-arrow svg {
    width: 16px;
    height: 16px;
  }
}

@media (max-width: 480px) {
  .carousel-item {
    flex: 0 0 100%;
  }
}
</style>
