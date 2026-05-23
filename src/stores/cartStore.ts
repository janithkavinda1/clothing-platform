import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { CartItem, Product } from '../interfaces/types'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const isCartOpen = ref(false)

  // Rehydrate on store initialization
  const savedCart = localStorage.getItem('loom_cart')
  if (savedCart) {
    try {
      items.value = JSON.parse(savedCart)
    } catch (e) {
      console.error('Failed to parse saved cart data', e)
    }
  }

  // Watch for changes and save to localStorage
  watch(items, (val) => {
    localStorage.setItem('loom_cart', JSON.stringify(val))
  }, { deep: true })

  // Getters
  const totalItems = computed(() => {
    return items.value.reduce((total, item) => total + item.quantity, 0)
  })

  const totalPrice = computed(() => {
    return items.value.reduce((total, item) => {
      // Calculate discounted price if applicable, otherwise original price
      const price = item.product.discountPercentage > 0
        ? Number((item.product.price * (1 - item.product.discountPercentage / 100)).toFixed(2))
        : item.product.price
      return total + (price * item.quantity)
    }, 0)
  })

  const formattedTotal = computed(() => {
    return `$${totalPrice.value.toFixed(2)}`
  })

  // Actions
  function addItem(product: Product, size: string) {
    const existingItem = items.value.find(
      (item) => item.product.id === product.id && item.selectedSize === size
    )

    if (existingItem) {
      existingItem.quantity++
    } else {
      items.value.push({
        product,
        quantity: 1,
        selectedSize: size
      })
    }
  }

  function removeItem(productId: number, size: string) {
    const index = items.value.findIndex(
      (item) => item.product.id === productId && item.selectedSize === size
    )
    if (index !== -1) {
      items.value.splice(index, 1)
    }
  }

  function updateQuantity(productId: number, size: string, qty: number) {
    const item = items.value.find(
      (item) => item.product.id === productId && item.selectedSize === size
    )
    if (item) {
      item.quantity = Math.max(1, qty) // Keep minimum 1 item
    }
  }

  function clearCart() {
    items.value = []
  }

  return {
    items,
    isCartOpen,
    totalItems,
    totalPrice,
    formattedTotal,
    addItem,
    removeItem,
    updateQuantity,
    clearCart
  }
})
