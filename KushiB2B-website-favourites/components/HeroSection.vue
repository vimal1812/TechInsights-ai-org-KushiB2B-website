<template>
  <section class="hero-container">
    <div class="container hero-inner">
      <!-- Left Content: Text -->
      <div class="hero-text">
        <transition mode="out-in" name="fade-slide">
          <div :key="currentSlide" class="text-wrapper">
            <h1 class="animate-up">{{ slides[currentSlide].title }}</h1>
            <p class="animate-up delay-1">{{ slides[currentSlide].subtitle }}</p>
          </div>
        </transition>
        
        <div class="hero-actions animate-up delay-2">
          <NuxtLink to="/products" class="btn btn-primary btn-lg">
            View Collection
          </NuxtLink>
        </div>
        
        <div class="hero-features animate-up delay-3">
          <div class="feature-item">
            <span class="check-icon">✓</span> Premium Quality
          </div>
          <div class="feature-item">
            <span class="check-icon">✓</span> Custom Designs
          </div>
          <div class="feature-item">
            <span class="check-icon">✓</span> Global Shipping
          </div>
        </div>

        <!-- Slide Indicators -->
        <div class="slide-indicators">
          <span 
            v-for="(slide, index) in slides" 
            :key="index"
            class="indicator-dot"
            :class="{ active: currentSlide === index }"
            @click="setSlide(index)"
          ></span>
        </div>
      </div>
      
      <!-- Right Content: Visuals -->
      <div class="hero-visual">
        <div class="visual-composition">
          <!-- Decorative Circle Background -->
          <svg class="bg-shape" viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:var(--color-primary);stop-opacity:0.1" />
                <stop offset="100%" style="stop-color:var(--color-accent);stop-opacity:0.1" />
              </linearGradient>
            </defs>
            <circle cx="250" cy="250" r="240" fill="url(#grad1)" />
            <circle cx="250" cy="250" r="200" fill="transparent" stroke="var(--color-accent)" stroke-width="1" stroke-dasharray="8 8" opacity="0.3" class="spin-slow" />
          </svg>
          
          <!-- Animated Elements Group -->
          <div class="floating-elements">
            <!-- Card Mockup SVG -->
            <svg class="card-mockup float-1" viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg">
              <rect x="10" y="10" width="180" height="260" rx="4" fill="var(--color-white)" filter="url(#shadow)" />
              <rect x="25" y="40" width="150" height="200" fill="none" stroke="var(--color-primary)" stroke-width="1" />
              <text x="100" y="120" font-family="serif" font-size="24" fill="var(--color-primary)" text-anchor="middle">Save</text>
              <text x="100" y="150" font-family="serif" font-size="24" fill="var(--color-primary)" text-anchor="middle">the Date</text>
              <defs>
                <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.15"/>
                </filter>
              </defs>
            </svg>
            
            <!-- Envelope Mockup SVG -->
            <svg class="envelope-mockup float-2" viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 10 L210 10 L110 90 Z" fill="var(--color-bg-light)" stroke="var(--color-gray-200)" /> <!-- Top Flap -->
              <rect x="10" y="10" width="200" height="140" fill="var(--color-white)" filter="url(#shadow2)" />
              <path d="M10 10 L110 80 L210 10" fill="none" stroke="var(--color-gray-200)" stroke-width="0.5" />
              <defs>
                 <filter id="shadow2" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="4" stdDeviation="6" flood-opacity="0.1"/>
                </filter>
              </defs>
            </svg>
            
            <!-- Floral/Leaf Accent -->
            <svg class="floral-accent float-3" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <path d="M50 90 Q10 50 50 10 Q90 50 50 90 Z" fill="var(--color-primary)" opacity="0.1" />
              <path d="M50 90 Q30 60 50 30 Q70 60 50 90 Z" fill="none" stroke="var(--color-primary)" stroke-width="1" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const slides = [
  {
    title: 'Crafting Memorable Moments',
    subtitle: 'Premium Wedding Invitations & Accessories for your special day.'
  },
  {
    title: 'Exquisite Invitation Boxes',
    subtitle: 'Add a touch of grandeur to your invites with our handcrafted boxes.'
  },
  {
    title: 'Custom Designs & Printing',
    subtitle: 'Your vision, brought to life with our professional customization services.'
  },
  {
    title: 'Global Delivery Available',
    subtitle: 'We ship our premium wedding stationery worldwide with care.'
  }
]

const currentSlide = ref(0)
let timer = null

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.length
}

const setSlide = (index) => {
  currentSlide.value = index
  resetTimer()
}

const resetTimer = () => {
  if (timer) clearInterval(timer)
  timer = setInterval(nextSlide, 5000)
}

onMounted(() => {
  resetTimer()
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
.hero-container {
  background-color: var(--color-bg-body);
  padding: var(--spacing-3xl) 0;
  overflow: hidden;
  position: relative;
}

.hero-inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: var(--spacing-3xl);
  min-height: 500px;
}

/* Left Text Section */
.hero-text {
  z-index: 2;
  position: relative;
}

.text-wrapper {
  min-height: 180px; /* Reserve space to prevent layout jump */
}

.hero-text h1 {
  font-size: 3.5rem;
  color: var(--color-primary);
  margin-bottom: var(--spacing-md);
  line-height: 1.1;
  font-family: var(--font-serif);
}

.hero-text p {
  font-size: 1.25rem;
  color: var(--color-gray-600);
  margin-bottom: var(--spacing-xl);
  max-width: 500px;
}

.hero-actions {
  display: flex;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-xl);
}

.hero-features {
  display: flex;
  gap: var(--spacing-xl);
  font-size: 0.9rem;
  color: var(--color-gray-500);
  margin-bottom: var(--spacing-lg);
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.check-icon {
  color: var(--color-success);
  font-weight: bold;
}

/* Slide Indicators */
.slide-indicators {
  display: flex;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-md);
}

.indicator-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: var(--color-gray-300);
  cursor: pointer;
  transition: all var(--transition-base);
}

.indicator-dot.active {
  background-color: var(--color-primary);
  width: 20px;
  border-radius: 10px;
}

/* Right Visual Section */
.hero-visual {
  position: relative;
  height: 500px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.visual-composition {
  position: relative;
  width: 100%;
  height: 100%;
  max-width: 600px;
}

.bg-shape {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 120%;
  height: 120%;
  z-index: 0;
}

.floating-elements {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
}

/* Mockup Positioning */
.card-mockup {
  position: absolute;
  top: 10%;
  right: 15%;
  width: 200px;
  z-index: 2;
}

.envelope-mockup {
  position: absolute;
  bottom: 15%;
  left: 10%;
  width: 260px;
  z-index: 3;
}

.floral-accent {
  position: absolute;
  top: 20%;
  left: 5%;
  width: 100px;
  z-index: 1;
}

/* Animations */
.animate-up {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeUp 0.8s ease-out forwards;
}

.delay-1 { animation-delay: 0.2s; }
.delay-2 { animation-delay: 0.4s; }
.delay-3 { animation-delay: 0.6s; }

@keyframes fadeUp {
  to { opacity: 1; transform: translateY(0); }
}

.spin-slow {
  animation: spin 60s linear infinite;
  transform-origin: center;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Floating Animations */
.float-1 { animation: float 6s ease-in-out infinite; }
.float-2 { animation: float 7s ease-in-out infinite 1s; }
.float-3 { animation: float 8s ease-in-out infinite 0.5s; }

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}

/* Text Transition */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.5s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Responsive */
@media (max-width: 1024px) {
  .hero-inner {
    grid-template-columns: 1fr;
    text-align: center;
    gap: var(--spacing-xl);
  }
  
  .hero-text {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  
  .text-wrapper {
    min-height: auto;
  }
  
  .hero-text h1 {
    font-size: 2.5rem;
  }
  
  .hero-text p {
    margin: 0 auto var(--spacing-xl);
  }
  
  .hero-actions {
    justify-content: center;
  }
  
  .hero-features {
    justify-content: center;
  }
  
  .hero-visual {
    height: 400px;
    margin-top: -50px; /* Pull visual up slightly */
  }
  
  .bg-shape {
    width: 100%;
    height: 100%;
  }
}

@media (max-width: 640px) {
  .hero-features {
    flex-direction: column;
    gap: var(--spacing-sm);
  }
  
  .card-mockup {
    width: 150px;
    right: 5%;
  }
  
  .envelope-mockup {
    width: 200px;
    left: 0;
  }
}
</style>
