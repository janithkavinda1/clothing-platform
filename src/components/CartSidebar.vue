<template>
  <Teleport to="body">
    <!-- Backdrop Cover -->
    <div 
      v-if="isOpen" 
      @click="closeSidebar"
      class="fixed inset-0 bg-charcoal/50 dark:bg-black/70 backdrop-blur-xs z-[60] transition-opacity duration-300"
    ></div>

    <!-- Drawer Panel -->
    <div 
      class="fixed inset-y-0 right-0 w-full sm:w-[420px] bg-cream dark:bg-charcoal shadow-2xl z-[70] flex flex-col justify-between border-l border-neutral-200/10 transition-transform duration-300 ease-out"
      :class="isOpen ? 'translate-x-0' : 'translate-x-full'"
    >
      <!-- Header -->
      <div class="p-6 border-b border-neutral-200/10 flex items-center justify-between">
        <h2 class="font-display font-light text-xl uppercase tracking-widest text-charcoal dark:text-cream">
          Your Bag ({{ cartStore.totalItems }})
        </h2>
        <button 
          @click="closeSidebar"
          class="p-2 -mr-2 text-slate hover:text-charcoal dark:hover:text-cream hover:scale-115 transition-transform"
          aria-label="Close cart"
        >
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Items List -->
      <div class="flex-1 overflow-y-auto px-6 py-4 scrollbar-hide relative">
        <div v-if="cartStore.items.length === 0" class="h-full flex flex-col items-center justify-center text-center space-y-4">
          <svg class="h-12 w-12 text-slate/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <p class="font-body font-light text-slate text-sm tracking-wider">Your shopping bag is empty.</p>
          <button 
            @click="closeSidebar" 
            class="text-xs uppercase tracking-widest text-sand hover:text-sand-light font-medium underline"
          >
            Start Shopping
          </button>
        </div>

        <TransitionGroup 
          v-else 
          tag="div" 
          name="cart-item" 
          class="space-y-5"
        >
          <div 
            v-for="item in cartStore.items" 
            :key="item.product.id + '-' + item.selectedSize"
            class="flex items-center space-x-4 bg-neutral-200/20 dark:bg-neutral-800/20 p-3 rounded-none border border-neutral-200/5 transition-all"
          >
            <!-- Product Thumbnail -->
            <img 
              :src="item.product.thumbnail" 
              :alt="item.product.title" 
              class="w-16 aspect-[3/4] object-cover object-top shrink-0 bg-neutral-100 dark:bg-neutral-900" 
            />

            <!-- Info & Actions -->
            <div class="flex-1 min-w-0 flex flex-col justify-between h-full">
              <div class="space-y-0.5">
                <div class="flex items-start justify-between gap-2">
                  <h3 class="font-body font-medium text-xs text-charcoal dark:text-cream truncate leading-normal">
                    {{ item.product.title }}
                  </h3>
                  <!-- Remove button -->
                  <button 
                    @click="cartStore.removeItem(item.product.id, item.selectedSize)"
                    class="text-slate hover:text-red-500 hover:scale-110 active:scale-90 transition-all p-0.5"
                    aria-label="Remove item"
                  >
                    <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div class="flex items-center space-x-2 text-[10px] text-slate dark:text-neutral-400 font-body uppercase font-light">
                  <span>{{ item.product.brand || 'LOOM' }}</span>
                  <span>•</span>
                  <span class="font-semibold text-charcoal dark:text-cream">Size {{ item.selectedSize }}</span>
                </div>
              </div>

              <!-- Qty Stepper and Price Row -->
              <div class="flex items-center justify-between mt-3 pt-2 border-t border-neutral-200/5">
                <div class="flex items-center bg-cream dark:bg-charcoal border border-neutral-300 dark:border-neutral-700 rounded-full py-0.5 px-2">
                  <button 
                    @click="cartStore.updateQuantity(item.product.id, item.selectedSize, item.quantity - 1)"
                    class="text-slate hover:text-charcoal dark:hover:text-cream px-1.5 py-0.5 font-bold transition-colors"
                  >
                    −
                  </button>
                  <span class="text-xs font-semibold px-2 text-charcoal dark:text-cream font-body min-w-4 text-center">
                    {{ item.quantity }}
                  </span>
                  <button 
                    @click="cartStore.updateQuantity(item.product.id, item.selectedSize, item.quantity + 1)"
                    class="text-slate hover:text-charcoal dark:hover:text-cream px-1.5 py-0.5 font-bold transition-colors"
                  >
                    +
                  </button>
                </div>

                <div class="font-display font-medium text-sm text-charcoal dark:text-cream">
                  ${{ (getEffectivePrice(item.product) * item.quantity).toFixed(2) }}
                </div>
              </div>

            </div>
          </div>
        </TransitionGroup>
      </div>

      <!-- Footer -->
      <div 
        v-if="cartStore.items.length > 0"
        class="p-6 border-t border-neutral-200/10 bg-neutral-200/10 dark:bg-neutral-800/10 space-y-4"
      >
        <div class="flex items-center justify-between text-sm uppercase tracking-widest font-body">
          <span class="text-slate dark:text-neutral-400 font-light">Subtotal</span>
          <span class="font-semibold font-display text-lg text-charcoal dark:text-cream">
            {{ cartStore.formattedTotal }}
          </span>
        </div>

        <button 
          @click="checkout"
          class="w-full py-4 bg-charcoal text-cream dark:bg-sand dark:text-charcoal text-xs uppercase tracking-widest font-body font-semibold transition-all duration-300 hover:opacity-95 active:scale-95 shadow-md flex items-center justify-center space-x-2"
        >
          <span>Proceed to Checkout</span>
        </button>

        <button 
          @click="closeSidebar"
          class="w-full text-center text-xs uppercase tracking-widest text-slate hover:text-charcoal dark:hover:text-cream font-body font-light transition-colors mt-2"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { useCartStore } from '../stores/cartStore'
import { useToast } from '../composables/useToast'
import type { Product } from '../interfaces/types'

const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const cartStore = useCartStore()
const { showToast } = useToast()

function getEffectivePrice(product: Product): number {
  if (product.discountPercentage > 0) {
    return product.price * (1 - product.discountPercentage / 100)
  }
  return product.price
}

function closeSidebar() {
  emit('close')
}

function checkout() {
  showToast('Simulating order creation... Checkout completed!', 'success')
  cartStore.clearCart()
  closeSidebar()
}
</script>
