import { ref } from 'vue'
import type { ToastMessage } from '../interfaces/types'

// Singleton state
const toasts = ref<ToastMessage[]>([])
let nextId = 1

export function useToast() {
  function showToast(text: string, type: ToastMessage['type'] = 'success') {
    const id = nextId++
    toasts.value.push({ id, text, type })

    setTimeout(() => {
      removeToast(id)
    }, 3000)
  }

  function removeToast(id: number) {
    const index = toasts.value.findIndex((toast) => toast.id === id)
    if (index !== -1) {
      toasts.value.splice(index, 1)
    }
  }

  return {
    toasts,
    showToast,
    removeToast
  }
}
