<template>
  <div class="min-h-screen bg-cream dark:bg-dark-bg text-charcoal dark:text-cream pt-24 pb-16 font-body select-none">
    
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Top Section: Back Link & Breadcrumb -->
      <div class="flex items-center justify-between mb-8 text-xs uppercase tracking-widest text-slate dark:text-neutral-400">
        <button 
          @click="router.back()" 
          class="flex items-center space-x-2 hover:text-charcoal dark:hover:text-cream transition-colors"
        >
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Back</span>
        </button>

        <div v-if="product" class="hidden sm:flex items-center space-x-2 font-light">
          <router-link to="/" class="hover:text-charcoal dark:hover:text-cream transition-colors">Home</router-link>
          <span>/</span>
          <span class="cursor-pointer hover:text-charcoal dark:hover:text-cream transition-colors" @click="goHomeWithCategory(product.category)">
            {{ product.category.replace('-', ' ') }}
          </span>
          <span>/</span>
          <span class="text-charcoal dark:text-cream truncate max-w-[200px]">{{ product.title }}</span>
        </div>
      </div>

      <div v-if="isLoading" class="py-24 flex justify-center">
        <LoadingSpinner />
      </div>

      <!-- Main Columns Layout -->
      <div v-else-if="product" class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        <!-- Left: Image Gallery (60% equivalent / 7 columns) -->
        <div class="lg:col-span-7 flex flex-col space-y-4">
          <div class="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/5 shadow-sm">
            <Transition name="img-swap" mode="out-in">
              <img 
                :key="activeImageIndex"
                :src="product.images[activeImageIndex] || product.thumbnail" 
                :alt="product.title" 
                class="w-full h-full object-cover object-top" 
              />
            </Transition>
          </div>

          <!-- Thumbnails -->
          <div class="grid grid-cols-5 gap-2.5">
            <button
              v-for="(img, idx) in product.images"
              :key="idx"
              @click="activeImageIndex = idx"
              :class="[
                'aspect-[3/4] border-2 bg-neutral-100 dark:bg-neutral-900 overflow-hidden transition-all duration-150',
                activeImageIndex === idx ? 'border-sand shadow-sm' : 'border-transparent hover:border-neutral-400'
              ]"
            >
              <img :src="img" :alt="product.title" class="w-full h-full object-cover" />
            </button>
          </div>
        </div>

        <!-- Right: Details Panel (40% equivalent / 5 columns) -->
        <div ref="detailsPanel" class="lg:col-span-5 flex flex-col justify-between opacity-0">
          <div class="space-y-6">
            <div>
              <span class="text-[10px] tracking-widest text-slate dark:text-neutral-400 font-body uppercase font-light block mb-2">{{ product.brand || 'LOOM Editorial' }}</span>
              <h1 class="text-4xl font-display font-light text-charcoal dark:text-cream leading-tight">{{ product.title }}</h1>
            </div>

            <!-- Rating -->
            <div class="flex items-center space-x-2">
              <div class="flex items-center text-sand">
                <svg v-for="i in 5" :key="i" class="w-4 h-4" :fill="i <= Math.round(product.rating) ? 'currentColor' : 'none'" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.24.588 1.81l-3.97 2.883a1 1 0 00-.364 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.971-2.883a1 1 0 00-1.18 0l-3.97 2.883c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118L2.98 10.3c-.77-.57-.372-1.81.587-1.81H8.5a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <span class="text-xs text-slate dark:text-neutral-400 font-body font-light">({{ Math.round(product.rating * 12) }} verified customer reviews)</span>
            </div>

            <!-- Price -->
            <div class="flex items-baseline space-x-4 border-b border-neutral-200/10 pb-5">
              <span class="text-3xl font-display text-charcoal dark:text-cream font-medium">${{ discountedPrice.toFixed(2) }}</span>
              <span v-if="product.discountPercentage > 0" class="text-base line-through text-slate/50 dark:text-neutral-500">${{ product.price.toFixed(2) }}</span>
            </div>

            <!-- Description -->
            <div class="space-y-4">
              <h3 class="text-xs uppercase tracking-widest font-semibold text-charcoal dark:text-cream">Story</h3>
              <p class="text-sm font-body font-light text-slate dark:text-neutral-300 leading-relaxed">{{ product.description }}</p>
            </div>

            <!-- Size selection -->
            <div class="space-y-3 border-t border-neutral-200/10 pt-6">
              <div class="flex justify-between text-xs uppercase tracking-widest font-body">
                <span class="font-medium text-charcoal dark:text-cream">Select Size</span>
                <span v-if="showSizeError" class="text-sand font-semibold animate-pulse">Please select a size</span>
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

            <!-- Stock status indicator -->
            <div class="flex items-center space-x-2 text-xs font-body py-2">
              <span 
                :class="[
                  'w-2 h-2 rounded-full',
                  product.stock > 10 ? 'bg-green-500' : product.stock > 0 ? 'bg-amber-500 animate-pulse' : 'bg-red-500'
                ]"
              ></span>
              <span v-if="product.stock > 10" class="text-green-600 dark:text-green-400 font-light font-body">In Stock & Ready to Ship</span>
              <span v-else-if="product.stock > 0" class="text-sand font-semibold uppercase tracking-wider">Only {{ product.stock }} items left!</span>
              <span v-else class="text-red-500 font-bold uppercase tracking-wider">Sold Out</span>
            </div>
          </div>

          <!-- Add CTA -->
          <button
            @click="handleAddToCart"
            :disabled="product.stock === 0"
            class="w-full py-4.5 bg-charcoal text-cream dark:bg-sand dark:text-charcoal text-xs uppercase tracking-widest font-body font-semibold transition-all duration-300 hover:opacity-90 active:scale-95 disabled:bg-neutral-300 dark:disabled:bg-neutral-800 disabled:text-neutral-500 disabled:cursor-not-allowed flex items-center justify-center space-x-2.5 mt-8"
          >
            <LoadingSpinner v-if="isAdding" class="h-4.5 w-4.5 animate-spin" />
            <span>{{ product.stock === 0 ? 'Out of Stock' : 'Add to Bag' }}</span>
          </button>
        </div>

      </div>

      <!-- "You May Also Like" Related Products section -->
      <div v-if="relatedProducts.length > 0" class="mt-24 pt-16 border-t border-neutral-200/10">
        <h2 class="font-display font-light text-2xl sm:text-3xl text-charcoal dark:text-cream tracking-wide mb-8">
          You May Also Like
        </h2>
        
        <div 
          ref="relatedGrid"
          class="grid grid-cols-2 md:grid-cols-4 gap-px bg-blush overflow-x-auto scrollbar-hide shrink-0"
        >
          <div 
            v-for="rel in relatedProducts" 
            :key="rel.id"
            class="bg-cream dark:bg-dark-card"
          >
            <ProductCard 
              :product="rel" 
              @open-detail="navigateToProduct"
              @add-to-cart="quickAddToCart"
            />
          </div>
        </div>
      </div>

    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'
import type { Product, SizeOption } from '../interfaces/types'
import { useAnimations } from '../composables/useAnimations'
import { useCartStore } from '../stores/cartStore'
import { useToast } from '../composables/useToast'
import LoadingSpinner from '../components/LoadingSpinner.vue'
import ProductCard from '../components/ProductCard.vue'
import { gsap } from 'gsap'

const route = useRoute()
const router = useRouter()
const { animateDetailPanel } = useAnimations()
const cartStore = useCartStore()
const { showToast } = useToast()

const product = ref<Product | null>(null)
const isLoading = ref(false)
const activeImageIndex = ref(0)
const selectedSize = ref<SizeOption | null>(null)
const showSizeError = ref(false)
const isAdding = ref(false)
const relatedProducts = ref<Product[]>([])

const detailsPanel = ref<HTMLElement | null>(null)

const sizes: SizeOption[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

const discountedPrice = computed(() => {
  if (!product.value) return 0
  if (product.value.discountPercentage > 0) {
    return product.value.price * (1 - product.value.discountPercentage / 100)
  }
  return product.value.price
})

// Fetch single product data
async function loadProductData(id: string) {
  isLoading.value = true
  product.value = null
  selectedSize.value = null
  showSizeError.value = false
  activeImageIndex.value = 0
  
  try {
    const response = await axios.get<Product>(`https://dummyjson.com/products/${id}`)
    product.value = response.data
    
    // Animate details panel right after it's loaded and rendered
    setTimeout(() => {
      if (detailsPanel.value) {
        animateDetailPanel(detailsPanel.value)
        gsap.to(detailsPanel.value, { opacity: 1, duration: 0.5 })
      }
    }, 100)

    // Load related items
    await loadRelatedProducts(response.data.category, response.data.id)
  } catch (error) {
    console.error('Failed to load product details:', error)
    showToast('Failed to load product details.', 'error')
  } finally {
    isLoading.value = false
  }
}

// Fetch related products in category
async function loadRelatedProducts(category: string, currentProductId: number) {
  try {
    const response = await axios.get<{ products: Product[] }>(`https://dummyjson.com/products/category/${category}`)
    // Exclude current product and take at most 4
    relatedProducts.value = response.data.products
      .filter((p) => p.id !== currentProductId)
      .slice(0, 4)
  } catch (e) {
    console.error('Failed to load related products', e)
  }
}

function selectSize(size: SizeOption) {
  selectedSize.value = size
  showSizeError.value = false
}

function handleAddToCart() {
  if (!product.value) return
  
  if (!selectedSize.value) {
    showSizeError.value = true
    return
  }

  isAdding.value = true
  
  setTimeout(() => {
    cartStore.addItem(product.value!, selectedSize.value!)
    showToast(`Added ${product.value!.title} (Size ${selectedSize.value}) to bag.`, 'success')
    isAdding.value = false
  }, 600)
}

function quickAddToCart(payload: { product: Product, size: SizeOption }) {
  cartStore.addItem(payload.product, payload.size)
  showToast(`Added ${payload.product.title} (Size ${payload.size}) to bag.`, 'success')
}

function navigateToProduct(id: number) {
  router.push(`/product/${id}`)
}

function goHomeWithCategory(slug: string) {
  router.push({ path: '/', query: { category: slug } })
}

// Watch route params to load new product details when dynamic links are clicked
watch(() => route.params.id, (newId) => {
  if (newId) {
    loadProductData(newId as string)
  }
})

onMounted(() => {
  if (route.params.id) {
    loadProductData(route.params.id as string)
  }
})
</script>
