<template>
  <div 
    class="group aspect-[3/4] flex flex-col bg-cream dark:bg-dark-card border border-neutral-200/10 dark:border-neutral-800/20 overflow-hidden relative transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl select-none"
  >
    <!-- Image Area (Top 75%) -->
    <div 
      @click="emit('open-detail', product.id)"
      class="relative h-[72%] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 cursor-pointer"
    >
      <!-- Discount Badge -->
      <span 
        v-if="product.discountPercentage > 0"
        class="absolute top-3 left-3 z-10 px-2 py-1 text-[10px] font-semibold tracking-wider font-body bg-sand text-charcoal uppercase shadow-sm"
      >
        -{{ Math.round(product.discountPercentage) }}%
      </span>

      <!-- Wishlist Toggle -->
      <button 
        @click.stop="toggleWishlist" 
        class="absolute top-3 right-3 z-10 p-2 rounded-full bg-cream/70 dark:bg-charcoal/70 text-charcoal dark:text-cream hover:scale-110 active:scale-95 md:opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-sm"
        :aria-label="isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'"
      >
        <svg 
          class="h-4 w-4 transition-colors duration-200" 
          :class="isWishlisted ? 'text-red-500 fill-red-500' : 'text-charcoal dark:text-cream'" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path 
            stroke-linecap="round" 
            stroke-linejoin="round" 
            stroke-width="1.5" 
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
          />
        </svg>
      </button>

      <!-- Primary Thumbnail -->
      <img 
        :src="product.thumbnail" 
        :alt="product.title" 
        class="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        :class="{ 'opacity-100 group-hover:opacity-0 duration-500': hasHoverImage }"
      />

      <!-- Hover Crossfade Image -->
      <img 
        v-if="hasHoverImage"
        :src="hoverImage" 
        :alt="product.title" 
        class="absolute inset-0 w-full h-full object-cover object-top opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105"
      />

      <!-- Quick Add Overlay (Desktop Grid Hover Slide-Up) -->
      <button 
        @click.stop="quickAdd"
        class="hidden md:block absolute bottom-0 left-0 w-full py-3.5 bg-charcoal/95 text-cream dark:bg-sand/95 dark:text-charcoal text-xs uppercase tracking-widest font-body text-center translate-y-full group-hover:translate-y-0 transition-transform duration-300 hover:opacity-95"
      >
        Quick Add to Bag
      </button>
    </div>

    <!-- Info Area (Bottom 28%) -->
    <div class="h-[28%] p-3.5 flex flex-col justify-between relative bg-cream dark:bg-dark-card z-10">
      
      <div class="space-y-0.5 pointer-events-none">
        <!-- Brand -->
        <span class="font-body font-light text-slate dark:text-neutral-400 text-[10px] uppercase tracking-widest block">
          {{ product.brand || 'LOOM Editorial' }}
        </span>
        <!-- Title -->
        <h3 class="font-body font-medium text-xs text-charcoal dark:text-cream line-clamp-1">
          {{ product.title }}
        </h3>
      </div>

      <!-- Sizing and Add CTA Row (Switches content on card hover for mobile compatibility/extra details) -->
      <div class="flex items-center justify-between border-t border-neutral-200/10 pt-2">
        <!-- Size Selector (Hidden on hover in desktop in favor of showing price, but always functional) -->
        <div class="flex items-center space-x-1">
          <button
            v-for="size in sizes"
            :key="size"
            @click.stop="selectedSize = size"
            :class="[
              'w-5 h-5 text-[9px] font-semibold tracking-tighter flex items-center justify-center transition-all font-body rounded-full border',
              selectedSize === size
                ? 'border-charcoal bg-charcoal text-cream dark:border-sand dark:bg-sand dark:text-charcoal'
                : 'border-neutral-300 dark:border-neutral-700 text-slate dark:text-neutral-400 hover:border-charcoal dark:hover:border-cream'
            ]"
          >
            {{ size }}
          </button>
        </div>

        <!-- Price -->
        <div class="flex flex-col items-end">
          <div class="flex items-center space-x-1.5">
            <span class="font-display text-sm font-semibold text-charcoal dark:text-cream">
              ${{ discountedPrice.toFixed(2) }}
            </span>
            <span 
              v-if="product.discountPercentage > 0" 
              class="font-body text-[10px] line-through text-slate/50 dark:text-neutral-500"
            >
              ${{ product.price.toFixed(2) }}
            </span>
          </div>
        </div>
      </div>

      <!-- Mobile quick add button -->
      <button 
        @click.stop="quickAdd"
        class="md:hidden w-full py-2 bg-charcoal text-cream dark:bg-sand dark:text-charcoal text-[10px] uppercase tracking-widest font-body text-center mt-2"
      >
        Add to Bag (Size {{ selectedSize }})
      </button>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Product, SizeOption } from '../interfaces/types'
import { useToast } from '../composables/useToast'

const props = defineProps<{
  product: Product
}>()

const emit = defineEmits<{
  (e: 'open-detail', id: number): void
  (e: 'add-to-cart', payload: { product: Product, size: SizeOption }): void
}>()

const { showToast } = useToast()
const sizes: SizeOption[] = ['XS', 'S', 'M', 'L', 'XL']
const selectedSize = ref<SizeOption>('M')
const isWishlisted = ref(false)

const hasHoverImage = computed(() => {
  return props.product.images && props.product.images.length > 1
})

const hoverImage = computed(() => {
  return hasHoverImage.value ? props.product.images[1] : ''
})

const discountedPrice = computed(() => {
  if (props.product.discountPercentage > 0) {
    return props.product.price * (1 - props.product.discountPercentage / 100)
  }
  return props.product.price
})

function toggleWishlist() {
  isWishlisted.value = !isWishlisted.value
  if (isWishlisted.value) {
    showToast(`Added ${props.product.title} to wishlist.`, 'info')
  } else {
    showToast(`Removed ${props.product.title} from wishlist.`, 'info')
  }
}

function quickAdd() {
  emit('add-to-cart', {
    product: props.product,
    size: selectedSize.value
  })
}
</script>
