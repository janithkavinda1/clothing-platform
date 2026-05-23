<template>
  <Teleport to="body">
    <!-- Backdrop overlay -->
    <div 
      v-if="isOpen" 
      @click="closeModal"
      class="fixed inset-0 bg-charcoal/60 dark:bg-black/75 backdrop-blur-sm z-[60] flex items-center justify-center p-4 sm:p-6"
    >
      <!-- Mobile Bottom Sheet (Transition handled by custom styles in main.css) -->
      <div 
        v-if="isMobile" 
        @click.stop
        class="fixed bottom-0 left-0 w-full bg-cream dark:bg-charcoal max-h-[85vh] overflow-y-auto rounded-t-3xl shadow-2xl p-6 border-t border-neutral-200/10 transition-transform duration-300"
        :class="isOpen ? 'translate-y-0' : 'translate-y-full'"
        style="z-index: 61;"
      >
        <!-- Pull bar -->
        <div class="w-12 h-1 bg-neutral-300 dark:bg-neutral-700 rounded-full mx-auto mb-6"></div>
        
        <div v-if="isLoading" class="py-12 flex justify-center">
          <LoadingSpinner />
        </div>
        
        <div v-else-if="product" class="space-y-6">
          <!-- Mobile Close Button -->
          <button @click="closeModal" class="absolute top-4 right-4 p-2 text-slate hover:text-charcoal dark:hover:text-cream">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Mobile Hero Image -->
          <div class="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 shadow-inner">
            <img :src="product.images[activeImageIndex] || product.thumbnail" :alt="product.title" class="w-full h-full object-cover object-top" />
          </div>

          <!-- Thumbnails -->
          <div class="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-hide">
            <button
              v-for="(img, idx) in product.images"
              :key="idx"
              @click="activeImageIndex = idx"
              :class="[
                'w-14 aspect-[3/4] shrink-0 border-2 overflow-hidden bg-neutral-100 dark:bg-neutral-900 rounded-md',
                activeImageIndex === idx ? 'border-sand' : 'border-transparent'
              ]"
            >
              <img :src="img" :alt="product.title" class="w-full h-full object-cover" />
            </button>
          </div>

          <!-- Details -->
          <div class="space-y-4">
            <span class="text-[10px] tracking-widest text-slate dark:text-neutral-400 font-body uppercase font-light block">{{ product.brand || 'LOOM' }}</span>
            <h2 class="text-2xl font-display font-light text-charcoal dark:text-cream leading-tight">{{ product.title }}</h2>
            
            <div class="flex items-center space-x-2">
              <div class="flex items-center text-sand">
                <svg v-for="i in 5" :key="i" class="w-3.5 h-3.5" :fill="i <= Math.round(product.rating) ? 'currentColor' : 'none'" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.24.588 1.81l-3.97 2.883a1 1 0 00-.364 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.971-2.883a1 1 0 00-1.18 0l-3.97 2.883c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118L2.98 10.3c-.77-.57-.372-1.81.587-1.81H8.5a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <span class="text-xs text-slate dark:text-neutral-400 font-body font-light">({{ Math.round(product.rating * 12) }} reviews)</span>
            </div>

            <!-- Price -->
            <div class="flex items-baseline space-x-3">
              <span class="text-2xl font-display text-charcoal dark:text-cream">${{ discountedPrice.toFixed(2) }}</span>
              <span v-if="product.discountPercentage > 0" class="text-sm line-through text-slate/50 dark:text-neutral-500">${{ product.price.toFixed(2) }}</span>
            </div>

            <p class="text-xs font-body font-light text-slate dark:text-neutral-300 leading-relaxed">{{ product.description }}</p>

            <!-- Size Selection -->
            <div class="space-y-2 border-t border-neutral-200/10 pt-4">
              <div class="flex justify-between text-xs font-body tracking-wider uppercase">
                <span>Select Size</span>
                <span v-if="showError" class="text-sand font-medium">Please select a size</span>
              </div>
              <div class="flex space-x-2.5">
                <button
                  v-for="size in sizes"
                  :key="size"
                  @click="selectSize(size)"
                  :class="[
                    'w-10 h-10 text-xs font-medium border transition-all duration-150 rounded-full font-body flex items-center justify-center',
                    selectedSize === size
                      ? 'border-charcoal bg-charcoal text-cream dark:border-sand dark:bg-sand dark:text-charcoal'
                      : 'border-neutral-300 dark:border-neutral-700 hover:border-charcoal dark:hover:border-cream text-charcoal dark:text-cream'
                  ]"
                >
                  {{ size }}
                </button>
              </div>
            </div>

            <!-- Stock status indicator -->
            <div class="flex items-center space-x-2 text-xs font-body py-2">
              <span 
                :class="[
                  'w-2 h-2 rounded-full',
                  product.stock > 10 ? 'bg-green-500' : product.stock > 0 ? 'bg-amber-500 animate-pulse' : 'bg-red-500'
                ]"
              ></span>
              <span v-if="product.stock > 10" class="text-green-600 dark:text-green-400 font-light">In Stock</span>
              <span v-else-if="product.stock > 0" class="text-sand font-semibold uppercase tracking-wider">Only {{ product.stock }} left!</span>
              <span v-else class="text-red-500 font-bold uppercase tracking-wider">Out of Stock</span>
            </div>

            <!-- Add to Bag Mobile CTA -->
            <button
              @click="handleAddToCart"
              :disabled="product.stock === 0"
              class="w-full py-4 bg-charcoal text-cream dark:bg-sand dark:text-charcoal text-xs uppercase tracking-widest font-body font-semibold transition-all duration-300 hover:opacity-95 active:scale-95 disabled:bg-neutral-300 dark:disabled:bg-neutral-800 disabled:text-neutral-500 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <LoadingSpinner v-if="isAdding" class="h-4 w-4" />
              <span>{{ product.stock === 0 ? 'Sold Out' : 'Add to Bag' }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Desktop Modal (Transition handled by modal-enter class in main.css) -->
      <div 
        v-else 
        @click.stop
        class="bg-cream dark:bg-charcoal w-full max-w-4xl rounded-none shadow-2xl relative grid grid-cols-1 md:grid-cols-2 overflow-hidden border border-neutral-200/10 dark:border-neutral-800/20 max-h-[90vh]"
        style="z-index: 61;"
      >
        <!-- Desktop Close Button -->
        <button 
          @click="closeModal" 
          class="absolute top-4 right-4 p-2 text-slate hover:text-charcoal dark:hover:text-cream z-20 hover:scale-110 active:scale-95 transition-transform"
          aria-label="Close modal"
        >
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div v-if="isLoading" class="col-span-2 py-24 flex justify-center">
          <LoadingSpinner />
        </div>

        <template v-else-if="product">
          <!-- Left Column: Image Gallery -->
          <div class="flex flex-col border-r border-neutral-200/10 max-h-[90vh] overflow-y-auto p-6 space-y-4">
            <div class="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 shadow-inner">
              <Transition name="img-swap" mode="out-in">
                <img 
                  :key="activeImageIndex"
                  :src="product.images[activeImageIndex] || product.thumbnail" 
                  :alt="product.title" 
                  class="w-full h-full object-cover object-top" 
                />
              </Transition>
            </div>

            <!-- Thumbnail strip -->
            <div class="grid grid-cols-5 gap-2 pb-2">
              <button
                v-for="(img, idx) in product.images"
                :key="idx"
                @click="activeImageIndex = idx"
                :class="[
                  'aspect-[3/4] border-2 bg-neutral-100 dark:bg-neutral-900 overflow-hidden transition-all',
                  activeImageIndex === idx ? 'border-sand' : 'border-transparent hover:border-neutral-400'
                ]"
              >
                <img :src="img" :alt="product.title" class="w-full h-full object-cover" />
              </button>
            </div>
          </div>

          <!-- Right Column: Details Panel -->
          <div class="p-8 flex flex-col justify-between max-h-[90vh] overflow-y-auto">
            <div class="space-y-6">
              <div>
                <span class="text-[10px] tracking-widest text-slate dark:text-neutral-400 font-body uppercase font-light block mb-1.5">{{ product.brand || 'LOOM Editorial' }}</span>
                <h2 class="text-3xl font-display font-light text-charcoal dark:text-cream leading-tight">{{ product.title }}</h2>
              </div>

              <!-- Rating -->
              <div class="flex items-center space-x-2">
                <div class="flex items-center text-sand">
                  <svg v-for="i in 5" :key="i" class="w-4 h-4" :fill="i <= Math.round(product.rating) ? 'currentColor' : 'none'" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.24.588 1.81l-3.97 2.883a1 1 0 00-.364 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.971-2.883a1 1 0 00-1.18 0l-3.97 2.883c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118L2.98 10.3c-.77-.57-.372-1.81.587-1.81H8.5a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <span class="text-xs text-slate dark:text-neutral-400 font-body font-light">({{ Math.round(product.rating * 12) }} editorial reviews)</span>
              </div>

              <!-- Prices -->
              <div class="flex items-baseline space-x-4 border-b border-neutral-200/10 pb-4">
                <span class="text-3xl font-display text-charcoal dark:text-cream font-medium">${{ discountedPrice.toFixed(2) }}</span>
                <span v-if="product.discountPercentage > 0" class="text-base line-through text-slate/50 dark:text-neutral-500">${{ product.price.toFixed(2) }}</span>
              </div>

              <!-- Description -->
              <p class="text-sm font-body font-light text-slate dark:text-neutral-300 leading-relaxed">{{ product.description }}</p>

              <!-- Size selector -->
              <div class="space-y-3 border-t border-neutral-200/10 pt-6">
                <div class="flex justify-between text-xs uppercase tracking-widest font-body">
                  <span class="font-medium text-charcoal dark:text-cream">Select Size</span>
                  <span v-if="showError" class="text-sand font-semibold animate-pulse">Please select a size before adding</span>
                </div>
                <div class="flex space-x-3">
                  <button
                    v-for="size in sizes"
                    :key="size"
                    @click="selectSize(size)"
                    :class="[
                      'w-11 h-11 text-xs font-semibold border transition-all duration-150 rounded-full font-body flex items-center justify-center',
                      selectedSize === size
                        ? 'border-charcoal bg-charcoal text-cream dark:border-sand dark:bg-sand dark:text-charcoal'
                        : 'border-neutral-300 dark:border-neutral-700 hover:border-charcoal dark:hover:border-cream text-charcoal dark:text-cream'
                    ]"
                  >
                    {{ size }}
                  </button>
                </div>
              </div>

              <!-- Stock indicator -->
              <div class="flex items-center space-x-2 text-xs font-body py-1">
                <span 
                  :class="[
                    'w-2 h-2 rounded-full',
                    product.stock > 10 ? 'bg-green-500' : product.stock > 0 ? 'bg-amber-500 animate-pulse' : 'bg-red-500'
                  ]"
                ></span>
                <span v-if="product.stock > 10" class="text-green-600 dark:text-green-400 font-light">Available & In Stock</span>
                <span v-else-if="product.stock > 0" class="text-sand font-semibold uppercase tracking-wider">Only {{ product.stock }} items left!</span>
                <span v-else class="text-red-500 font-bold uppercase tracking-wider">Temporarily Out of Stock</span>
              </div>
            </div>

            <!-- CTA -->
            <button
              @click="handleAddToCart"
              :disabled="product.stock === 0"
              class="w-full py-4.5 bg-charcoal text-cream dark:bg-sand dark:text-charcoal text-xs uppercase tracking-widest font-body font-semibold transition-all duration-300 hover:opacity-90 active:scale-95 disabled:bg-neutral-300 dark:disabled:bg-neutral-800 disabled:text-neutral-500 disabled:cursor-not-allowed flex items-center justify-center space-x-2.5 mt-8 border-none"
            >
              <LoadingSpinner v-if="isAdding" class="h-4 w-4" />
              <span>{{ product.stock === 0 ? 'Out of Stock' : 'Add to Bag' }}</span>
            </button>
          </div>
        </template>
      </div>

    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch, computed, onMounted, onUnmounted } from 'vue'
import axios from 'axios'
import type { Product, SizeOption } from '../interfaces/types'
import LoadingSpinner from './LoadingSpinner.vue'

const props = defineProps<{
  productId: number | null
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'add-to-cart', payload: { product: Product, size: SizeOption }): void
}>()

const product = ref<Product | null>(null)
const isLoading = ref(false)
const selectedSize = ref<SizeOption | null>(null)
const showError = ref(false)
const activeImageIndex = ref(0)
const isAdding = ref(false)

const sizes: SizeOption[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

// Adaptive mobile detection
const isMobile = ref(false)
function checkIfMobile() {
  isMobile.value = window.innerWidth < 768
}

onMounted(() => {
  checkIfMobile()
  window.addEventListener('resize', checkIfMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkIfMobile)
})

// Fetch details dynamically when ID is changed
watch(() => props.productId, async (newId) => {
  if (newId) {
    isLoading.value = true
    product.value = null
    selectedSize.value = null
    showError.value = false
    activeImageIndex.value = 0
    try {
      const response = await axios.get<Product>(`https://dummyjson.com/products/${newId}`)
      product.value = response.data
    } catch (e) {
      console.error('Failed to load product modal data:', e)
    } finally {
      isLoading.value = false
    }
  }
})

const discountedPrice = computed(() => {
  if (!product.value) return 0
  if (product.value.discountPercentage > 0) {
    return product.value.price * (1 - product.value.discountPercentage / 100)
  }
  return product.value.price
})

function selectSize(size: SizeOption) {
  selectedSize.value = size
  showError.value = false
}

function handleAddToCart() {
  if (!product.value) return
  
  if (!selectedSize.value) {
    showError.value = true
    return
  }

  isAdding.value = true
  
  // Simulate API delay
  setTimeout(() => {
    emit('add-to-cart', {
      product: product.value!,
      size: selectedSize.value!
    })
    isAdding.value = false
    closeModal()
  }, 600)
}

function closeModal() {
  emit('close')
}
</script>
