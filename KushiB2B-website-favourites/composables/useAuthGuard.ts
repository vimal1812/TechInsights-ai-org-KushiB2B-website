import { ref } from 'vue'

const showDialog = ref(false)
const dialogMessage = ref('')
const dialogTitle = ref('Authentication Required')
const redirectAfterAuth = ref('')

export const useAuthGuard = () => {
    const triggerAuthGuard = (message: string, redirectPath: string = '') => {
        dialogMessage.value = message || 'You need to be logged in to perform this action.'
        redirectAfterAuth.value = redirectPath
        showDialog.value = true
    }

    const closeDialog = () => {
        showDialog.value = false
        dialogMessage.value = ''
        redirectAfterAuth.value = ''
    }

    return {
        showDialog,
        dialogMessage,
        dialogTitle,
        redirectAfterAuth,
        triggerAuthGuard,
        closeDialog
    }
}
