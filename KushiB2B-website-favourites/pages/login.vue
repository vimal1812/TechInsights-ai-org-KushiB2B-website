<template>
  <div class="login-page">
    <div class="container-narrow">
      <div class="auth-card card">
        <h1>Login to Your Account</h1>
        <p class="subtitle">Access your B2B dashboard and manage your orders</p>
        
        <form @submit.prevent="handleLogin" class="auth-form">
          <div class="form-group">
            <label for="email" class="form-label">Email Address *</label>
            <input 
              id="email"
              v-model="form.email"
              type="email"
              required
              placeholder="your@business.com"
              class="form-input"
            />
          </div>
          
          <div class="form-group">
            <label for="password" class="form-label">Password *</label>
            <input 
              id="password"
              v-model="form.password"
              type="password"
              required
              placeholder="Enter your password"
              class="form-input"
            />
          </div>
          
          <div class="form-row">
            <label class="checkbox-label">
              <input v-model="form.remember" type="checkbox" />
              <span>Remember me</span>
            </label>
            <NuxtLink to="/forgot-password" class="link">Forgot password?</NuxtLink>
          </div>
          
          <div v-if="successMessage" class="success-message">{{ successMessage }}</div>
          <div v-if="error" class="error-message">{{ error }}</div>
          
          <button type="submit" :disabled="loading" class="btn btn-primary btn-lg">
            <span v-if="loading" class="spinner"></span>
            <span v-else>Login</span>
          </button>
        </form>
        

        
        <div class="auth-footer">
          <p>Don't have an account? <NuxtLink to="/register" class="link-primary">Register now</NuxtLink></p>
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
const route = useRoute()

const form = ref({
  email: '',
  password: '',
  remember: false
})

const loading = ref(false)
const error = ref('')
const successMessage = ref('')



onMounted(() => {
  if (route.query.registered === 'true') {
    successMessage.value = 'Registration successful! Please enter your email and password to login.'
  }
})

const handleLogin = async () => {
  loading.value = true
  error.value = ''
  
  try {
    const result = await authStore.login(form.value.email, form.value.password)
    
    if (result.success) {
      const redirectPath = route.query.redirect || '/'
      router.push(redirectPath)
    } else {
      error.value = result.message
    }
  } catch (e) {
    error.value = 'Login failed. Please try again.'
  } finally {
    loading.value = false
  }
}

useHead({
  title: 'Login - Beyond Invitation'
})
</script>

<style scoped>
.login-page {
  padding: var(--spacing-3xl) 0;
  background-color: var(--color-gray-50);
  min-height: calc(100vh - 400px);
}

.container-narrow {
  max-width: 500px;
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

.auth-form {
  margin-bottom: var(--spacing-xl);
}

.form-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-lg);
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: 0.875rem;
}

.link {
  color: var(--color-primary);
  font-size: 0.875rem;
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

.success-message {
  background-color: var(--color-success-bg);
  color: var(--color-success-text);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-lg);
  text-align: center;
}

.auth-form .btn {
  width: 100%;
}

.auth-divider {
  text-align: center;
  position: relative;
  margin: var(--spacing-xl) 0;
}

.auth-divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background-color: var(--color-gray-300);
}

.auth-divider span {
  position: relative;
  background-color: var(--color-white);
  padding: 0 var(--spacing-md);
  color: var(--color-gray-500);
  font-size: 0.875rem;
}

.social-login {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-xl);
}

.social-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
}

.auth-footer {
  text-align: center;
  padding-top: var(--spacing-xl);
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
