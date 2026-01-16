<template>
  <div class="register-page">
    <div class="container-narrow">
      <div class="auth-card card">
        <h1>Create B2B Account</h1>
        <p class="subtitle">Join Beyond Invitation's wholesale network</p>
        
        <form @submit.prevent="handleRegister" class="auth-form">
          <div class="form-section">
            <h3>Business Information</h3>
            
            <div class="form-group">
              <label class="form-label">Business Name *</label>
              <input 
                v-model="form.businessName"
                type="text"
                required
                placeholder="Your Business Name"
                class="form-input"
              />
            </div>
            

            
            <div class="form-group">
              <label class="form-label">GST Number (Optional)</label>
              <input 
                v-model="form.gst"
                type="text"
                placeholder="GSTIN123456789"
                class="form-input"
              />
            </div>
          </div>
          
          <div class="form-section">
            <h3>Contact Information</h3>
            
            <div class="form-group">
              <label class="form-label">Contact Person Name *</label>
              <input 
                v-model="form.contactName"
                type="text"
                required
                placeholder="Full Name"
                class="form-input"
              />
            </div>
            
            <div class="form-group">
              <label class="form-label">Email Address *</label>
              <input 
                v-model="form.email"
                type="email"
                required
                placeholder="your@business.com"
                class="form-input"
              />
            </div>
            
            <div class="form-group">
              <label class="form-label">Phone Number *</label>
              <input 
                v-model="form.phone"
                type="tel"
                required
                placeholder="+91 98765 43210"
                class="form-input"
              />
            </div>
            
            <div class="form-group">
              <label class="form-label">Password *</label>
              <input 
                v-model="form.password"
                type="password"
                required
                placeholder="Minimum 8 characters"
                class="form-input"
                minlength="8"
              />
            </div>
            
            <div class="form-group">
              <label class="form-label">Confirm Password *</label>
              <input 
                v-model="form.confirmPassword"
                type="password"
                required
                placeholder="Re-enter password"
                class="form-input"
              />
            </div>
          </div>
          
          <label class="checkbox-label terms">
            <input v-model="form.acceptTerms" type="checkbox" required />
            <span>I agree to the <NuxtLink to="/terms" class="link">Terms & Conditions</NuxtLink> and <NuxtLink to="/privacy" class="link">Privacy Policy</NuxtLink></span>
          </label>
          
          <div v-if="error" class="error-message">{{ error }}</div>
          
          <button type="submit" :disabled="loading" class="btn btn-primary btn-lg">
            <span v-if="loading" class="spinner"></span>
            <span v-else>Create Account</span>
          </button>
        </form>
        
        <div class="auth-footer">
          <p>Already have an account? <NuxtLink to="/login" class="link-primary">Login here</NuxtLink></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '~/stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const form = ref({
  businessName: '',

  gst: '',
  contactName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false
})

const loading = ref(false)
const error = ref('')

const handleRegister = async () => {
  if (form.value.password !== form.value.confirmPassword) {
    error.value = 'Passwords do not match'
    return
  }
  
  loading.value = true
  error.value = ''
  
  try {
    const result = await authStore.register(form.value)
    
    if (result.success) {
      router.push('/login?registered=true')
    } else {
      error.value = result.message
    }
  } catch (e) {
    error.value = 'Registration failed. Please try again.'
  } finally {
    loading.value = false
  }
}

useHead({
  title: 'Create Account - Beyond Invitation'
})
</script>

<style scoped>
.register-page {
  padding: var(--spacing-3xl) 0;
  background-color: var(--color-gray-50);
}

.container-narrow {
  max-width: 600px;
  margin: 0 auto;
  padding: 0 var(--spacing-md);
}

.auth-card {
  padding: var(--spacing-3xl);
}

.auth-card h1 {
  text-align: center;
  margin-bottom: var(--spacing-sm);
}

.subtitle {
  text-align: center;
  color: var(--color-gray-600);
  margin-bottom: var(--spacing-2xl);
}

.form-section {
  margin-bottom: var(--spacing-2xl);
  padding-bottom: var(--spacing-2xl);
  border-bottom: 1px solid var(--color-gray-200);
}

.form-section:last-of-type {
  border-bottom: none;
}

.form-section h3 {
  font-size: 1.25rem;
  margin-bottom: var(--spacing-lg);
  color: var(--color-primary);
}

.form-select {
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  border: 1px solid var(--color-gray-300);
  border-radius: var(--radius-md);
  font-size: 1rem;
  font-family: var(--font-sans);
  background-color: var(--color-white);
}

.checkbox-label.terms {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
  font-size: 0.875rem;
}

.checkbox-label.terms input {
  margin-top: 2px;
}

.link {
  color: var(--color-primary);
}

.link:hover {
  text-decoration: underline;
}

.error-message {
  background-color: var(--color-error-bg);
  color: var(--color-error-text);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-lg);
  text-align: center;
}

.auth-form .btn {
  width: 100%;
}

.auth-footer {
  text-align: center;
  padding-top: var(--spacing-xl);
  margin-top: var(--spacing-xl);
  border-top: 1px solid var(--color-gray-200);
}

.link-primary {
  color: var(--color-primary);
  font-weight: 600;
}

.link-primary:hover {
  text-decoration: underline;
}
</style>
