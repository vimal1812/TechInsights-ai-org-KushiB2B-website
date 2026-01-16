import { useAuthStore } from '~/stores/auth'

import { useAuthGuard } from '~/composables/useAuthGuard'

export const useAuthAction = () => {
    const authStore = useAuthStore()
    const route = useRoute()
    const { triggerAuthGuard } = useAuthGuard()

    const execute = (action: Function) => {
        if (authStore.isLoggedIn) {
            action()
        } else {
            console.log('User not logged in, triggering auth guard')
            triggerAuthGuard('You must be logged in to perform this action.', route.fullPath)
        }
    }

    return {
        execute
    }
}
