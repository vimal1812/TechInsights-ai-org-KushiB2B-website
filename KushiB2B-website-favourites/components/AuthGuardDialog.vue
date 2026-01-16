<template>
  <Teleport to="body">
    <div v-if="authGuard.showDialog.value" class="auth-guard-backdrop" @click="authGuard.closeDialog">
      <div class="auth-guard-dialog card" @click.stop>
        <button class="close-btn" @click="authGuard.closeDialog" aria-label="Close">×</button>
        
        <div class="dialog-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="8.5" cy="7" r="4"></circle>
            <polyline points="17 11 19 13 23 9"></polyline>
          </svg>
        </div>
        
        <h2>{{ authGuard.dialogTitle.value }}</h2>
        <p>{{ authGuard.dialogMessage.value }}</p>
        
        <div class="dialog-actions">
          <button class="btn btn-outline" @click="handleRegister">
            Register
          </button>
          <button class="btn btn-primary" @click="handleLogin">
            Login
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { useAuthGuard } from '~/composables/useAuthGuard'

const authGuard = useAuthGuard()
const router = useRouter()
const route = useRoute()

const handleLogin = () => {
  const redirect = authGuard.redirectAfterAuth.value || route.fullPath
  authGuard.closeDialog()
  router.push({
    path: '/login',
    query: { redirect }
  })
}

const handleRegister = () => {
  const redirect = authGuard.redirectAfterAuth.value || route.fullPath
  authGuard.closeDialog()
  router.push({
    path: '/register',
    query: { redirect }
  })
}
</script>

<style scoped>
.auth-guard-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  animation: fadeIn 0.2s ease-out;
}

.auth-guard-dialog {
  background-color: var(--color-white);
  padding: var(--spacing-2xl);
  border-radius: var(--radius-lg);
  max-width: 400px;
  width: 90%;
  text-align: center;
  position: relative;
  box-shadow: var(--shadow-xl);
  animation: scaleUp 0.2s ease-out;
}

.close-btn {
  position: absolute;
  top: var(--spacing-sm);
  right: var(--spacing-sm);
  background: none;
  border: none;
  font-size: 2rem;
  line-height: 1;
  color: var(--color-gray-400);
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color var(--transition-base);
}

.close-btn:hover {
  color: var(--color-gray-800);
}

.dialog-icon {
  width: 64px;
  height: 64px;
  background-color: rgba(139, 67, 102, 0.1);
  color: var(--color-primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto var(--spacing-lg);
}

.dialog-icon svg {
  width: 32px;
  height: 32px;
}

.auth-guard-dialog h2 {
  font-size: 1.5rem;
  margin-bottom: var(--spacing-md);
  color: var(--color-gray-900);
}

.auth-guard-dialog p {
  color: var(--color-gray-600);
  margin-bottom: var(--spacing-xl);
  line-height: 1.5;
}

.dialog-actions {
  display: flex;
  gap: var(--spacing-md);
}

.dialog-actions button {
  flex: 1;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes scaleUp {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
</style>
