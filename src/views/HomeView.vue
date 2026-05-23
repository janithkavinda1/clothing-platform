<template>
  <div class="min-h-screen bg-cream dark:bg-dark-bg font-body select-none">
    
    <!-- Hero Banner (Triggers category-select or scroll to shop) -->
    <HeroBanner @category-select="handleCategorySelect" />

    <!-- Sticky Filter Bar (Sticky below navbar) -->
    <FilterBar 
      :activeCategory="selectedCategory"
      :activeSort="sortOption"
      @filter-change="handleCategorySelect"
      @sort-change="handleSortSelect"
    />

    <!-- Main Content Section: Product Grid -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Loading Skeleton Grid -->
      <div 
        v-if="isLoading && products.length === 0" 
        class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-blush dark:bg-neutral-800"
      >
        <SkeletonCard v-for="i in 8" :key="i" />
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="py-24 text-center space-y-4">
        <p class="text-red-500 font-medium">{{ error }}</p>
        <button 
          @click="refresh"
          class="px-6 py-2 border border-charcoal text-charcoal dark:border-cream dark:text-cream text-xs uppercase tracking-widest hover:bg-charcoal hover:text-cream dark:hover:bg-cream dark:hover:text-charcoal transition-colors duration-200"
        >
          Try Again
        </button>
      </div>

      <!-- Empty State -->
      <div v-else-if="products.length === 0" class="py-24 text-center space-y-4">
        <p class="text-slate font-light text-sm tracking-wider">No clothing items found matching your selection.</p>
        <button 
          @click="resetFilters"
          class="text-xs uppercase tracking-widest text-sand hover:text-sand-light underline font-medium"
        >
          Reset Filters
        </button>
      </div>

      <!-- Real Product Grid -->
      <div v-else class="space-y-12">
        <div 
          class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-blush dark:bg-neutral-800 shadow-sm"
        >
          <!-- Loop with custom data-id for IntersectionObserver identification -->
          <div 
            v-for="(prod, idx) in products" 
            :key="prod.id"
            :data-id="prod.id"
            :ref="(el) => { if (el) cardElements[idx] = el as HTMLElement }"
            class="bg-cream dark:bg-dark-card transition-all opacity-0 translate-y-6"
            :class="{ 'opacity-100 translate-y-0 duration-700 ease-out': visibleCards.has(prod.id) }"
            :style="{ 'transition-delay': visibleCards.has(prod.id) ? `${(idx % 4) * 80}ms` : '0ms' }"
          >
            <ProductCard 
              :product="prod" 
              @open-detail="openProductModal"
              @add-to-cart="handleAddToCart"
            />
          </div>
        </div>

        <!-- Load More Button -->
        <div v-if="hasMore" class="flex justify-center pt-6">
          <button 
            @click="loadMore"
            :disabled="isLoading"
            class="w-full sm:w-64 py-4 border border-charcoal text-charcoal hover:bg-charcoal hover:text-cream dark:border-cream dark:text-cream dark:hover:bg-cream dark:hover:text-charcoal text-xs uppercase tracking-widest font-body font-semibold transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            <LoadingSpinner v-if="isLoading" class="h-4 w-4" />
            <span>{{ isLoading ? 'Loading More...' : 'Load More' }}</span>
          </button>
        </div>
      </div>
    </main>

    <!-- Footer Bar -->
    <FooterBar />

    <!-- Product Details Modal Overlay -->
    <ProductModal 
      :productId="selectedProductId"
      :isOpen="isModalOpen"
      @close="closeProductModal"
      @add-to-cart="handleModalAddToCart"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProducts } from '../composables/useProducts'
import { useCartStore } from '../stores/cartStore'
import { useToast } from '../composables/useToast'
import HeroBanner from '../components/HeroBanner.vue'
import FilterBar from '../components/FilterBar.vue'
import SkeletonCard from '../components/SkeletonCard.vue'
import ProductCard from '../components/ProductCard.vue'
import ProductModal from '../components/ProductModal.vue'
import FooterBar from '../components/FooterBar.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'
import type { Product, SizeOption } from '../interfaces/types'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()
const { showToast } = useToast()

const { 
  products, 
  isLoading, 
  error, 
  searchQuery, 
  selectedCategory, 
  sortOption, 
  hasMore, 
  loadMore,
  refresh
} = useProducts()

// Modal bindings
const selectedProductId = ref<number | null>(null)
const isModalOpen = ref(false)

// Grid animation intersections
const cardElements = ref<HTMLElement[]>([])
const visibleCards = ref<Set<number>>(new Set())
let observer: IntersectionObserver | null = null

function setupIntersectionObserver() {
  if (observer) observer.disconnect()

  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = Number(entry.target.getAttribute('data-id'))
        visibleCards.value.add(id)
        observer?.unobserve(entry.target)
      }
    })
  }, { threshold: 0.1 })

  // Observe all current card elements
  nextTick(() => {
    cardElements.value.forEach((el) => {
      if (el) observer?.observe(el)
    })
  })
}

// Watch route query parameters to trigger categories and search queries instantly (supports back/forward & deep linking!)
watch(() => route.query.category, (newCat) => {
  selectedCategory.value = (newCat as string) || ''
  visibleCards.value.clear()
}, { immediate: true })

watch(() => route.query.search, (newSearch) => {
  searchQuery.value = (newSearch as string) || ''
  visibleCards.value.clear()
}, { immediate: true })

// Reset card animation tracking whenever product array changes (sorting/filtering/paging)
watch(products, () => {
  cardElements.value = []
  setupIntersectionObserver()
}, { deep: true })

onMounted(() => {
  setupIntersectionObserver()
})

onUnmounted(() => {
  if (observer) observer.disconnect()
})

function handleCategorySelect(slug: string) {
  router.push({ path: '/', query: { ...route.query, category: slug || undefined } })
}

function handleSortSelect(opt: any) {
  sortOption.value = opt
}

function resetFilters() {
  router.push({ path: '/' })
}

function openProductModal(id: number) {
  selectedProductId.value = id
  isModalOpen.value = true
}

function closeProductModal() {
  isModalOpen.value = false
  selectedProductId.value = null
}

function handleAddToCart(payload: { product: Product, size: SizeOption }) {
  cartStore.addItem(payload.product, payload.size)
  showToast(`Added ${payload.product.title} (Size ${payload.size}) to bag.`, 'success')
}

function handleModalAddToCart(payload: { product: Product, size: SizeOption }) {
  cartStore.addItem(payload.product, payload.size)
  showToast(`Added ${payload.product.title} (Size ${payload.size}) to bag.`, 'success')
}
</script>
