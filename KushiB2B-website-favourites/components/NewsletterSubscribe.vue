<template>
  <div class="newsletter-subscribe">
    <form @submit.prevent="handleSubmit" :class="['newsletter-form', `variant-${variant}`]">
      <input 
        v-model="email"
        type="email" 
        placeholder="Enter your business email" 
        class="form-input"
        :class="{ 'border-error': validationError }"
        @input="validationError = ''"
      />
      <button type="submit" class="btn btn-accent" :disabled="loading">
        {{ loading ? 'Subscribing...' : 'Subscribe Now' }}
      </button>
    </form>
    
    <p v-if="validationError" class="error-msg">{{ validationError }}</p>

    <StatusDialog 
        :is-open="dialog.isOpen"
        :title="dialog.title"
        :message="dialog.message"
        :status="dialog.status"
        @close="dialog.isOpen = false"
    />
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useFrappeNewsletter } from '~/composables/useFrappeNewsletter'

const props = defineProps({
    variant: {
        type: String,
        default: 'inline' // 'inline' | 'stacked'
    }
})

const email = ref('')
const loading = ref(false)
const validationError = ref('')
const { subscribeToNewsletter } = useFrappeNewsletter()

const dialog = reactive({
    isOpen: false,
    title: '',
    message: '',
    status: 'info'
})

const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

const handleSubmit = async () => {
    validationError.value = ''
    
    if (!email.value) {
        validationError.value = 'Please enter your email address.'
        return
    }

    if (!isValidEmail(email.value)) {
        validationError.value = 'Please enter a valid email address.'
        return
    }

    loading.value = true
    try {
        const result = await subscribeToNewsletter(email.value)
        
        dialog.status = result.status === 'success' ? 'success' : 'error'
        dialog.title = result.status === 'success' ? 'Thank You!' : 'Subscription Failed'
        dialog.message = result.message
        dialog.isOpen = true

        if (result.status === 'success') {
            email.value = ''
        }
    } catch (e) {
        dialog.status = 'error'
        dialog.title = 'Error'
        dialog.message = 'An unexpected error occurred.'
        dialog.isOpen = true
    } finally {
        loading.value = false
    }
}
</script>

<style scoped>
.newsletter-form {
    display: flex;
    gap: var(--spacing-sm);
}

.variant-stacked {
    flex-direction: column;
}

.form-input {
    flex: 1;
    padding: var(--spacing-sm) var(--spacing-md);
    border: 1px solid transparent;
    border-radius: var(--radius-md);
}

.form-input.border-error {
    border-color: var(--color-error-text);
}

.error-msg {
    color: var(--color-error-text); /* Fallback if var not avail, usually red */
    font-size: 0.8rem;
    margin-top: var(--spacing-xs);
    text-align: left;
}
/* Ensure good contrast for error msg on dark/light backgrounds */
:deep(.newsletter-section) .error-msg {
    color: #ffcccc; 
}
:deep(.footer) .error-msg {
     color: #ffcccc;
}

.btn-accent {
    white-space: nowrap;
}
</style>
