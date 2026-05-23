<template>
  <div id="collection-grid" class="sticky top-16 z-30 bg-cream/90 dark:bg-dark-bg/90 backdrop-blur-md border-y border-neutral-200/20 dark:border-neutral-800/80 py-4 select-none">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      
      <!-- Category Pills (Horizontal Scroll) -->
      <div class="flex-1 overflow-x-auto scrollbar-hide flex items-center space-x-2.5 pb-1 sm:pb-0">
        <!-- "All" Pill -->
        <button
          @click="selectCategory('')"
          :class="[
            'px-5 py-2 text-xs uppercase tracking-widest transition-all duration-200 shrink-0 font-body rounded-full',
            activeCategory === '' 
              ? 'bg-charcoal text-cream dark:bg-sand dark:text-charcoal font-medium' 
              : 'bg-neutral-200/40 hover:bg-neutral-200/80 text-charcoal/60 dark:bg-neutral-800/40 dark:hover:bg-neutral-800/80 dark:text-cream/60'
          ]"
        >
          All Collection
        </button>

        <!-- Category Slugs -->
        <button
          v-for="cat in categories"
          :key="cat.slug"
          @click="selectCategory(cat.slug)"
          :class="[
            'px-5 py-2 text-xs uppercase tracking-widest transition-all duration-200 shrink-0 font-body rounded-full',
            activeCategory === cat.slug 
              ? 'bg-charcoal text-cream dark:bg-sand dark:text-charcoal font-medium' 
              : 'bg-neutral-200/40 hover:bg-neutral-200/80 text-charcoal/60 dark:bg-neutral-800/40 dark:hover:bg-neutral-800/80 dark:text-cream/60'
          ]"
        >
          {{ getCategoryName(cat.slug) }}
        </button>
      </div>

      <!-- Sort Dropdown -->
      <div class="relative shrink-0 flex justify-end">
        <button
          @click="isSortDropdownOpen = !isSortDropdownOpen"
          class="flex items-center space-x-2 text-xs uppercase tracking-widest font-body text-charcoal/80 dark:text-cream/80 hover:text-charcoal dark:hover:text-cream border border-neutral-300 dark:border-neutral-700 px-4 py-2.5 rounded-full"
        >
          <span>Sort By: {{ getSortOptionLabel(activeSort) }}</span>
          <svg class="h-4 w-4 transition-transform duration-200" :class="{ 'rotate-180': isSortDropdownOpen }" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <Transition
          enter-active-class="transition duration-150 ease-out"
          enter-from-class="transform scale-95 opacity-0 -translate-y-2"
          enter-to-class="transform scale-100 opacity-100 translate-y-0"
          leave-active-class="transition duration-100 ease-in"
          leave-from-class="transform scale-100 opacity-100 translate-y-0"
          leave-to-class="transform scale-95 opacity-0 -translate-y-2"
        >
          <div
            v-if="isSortDropdownOpen"
            class="absolute right-0 top-full mt-2 w-48 bg-cream dark:bg-charcoal border border-neutral-200/20 dark:border-neutral-800/80 shadow-2xl z-50 flex flex-col p-2 text-xs uppercase tracking-wider font-body"
            @click="isSortDropdownOpen = false"
          >
            <button
              v-for="opt in sortOptions"
              :key="opt.value"
              @click="selectSort(opt.value)"
              :class="[
                'w-full text-left px-3 py-2.5 hover:bg-neutral-200/20 dark:hover:bg-neutral-800/40 transition-colors',
                activeSort === opt.value ? 'text-sand font-medium' : 'text-charcoal/80 dark:text-cream/80'
              ]"
            >
              {{ opt.label }}
            </button>
          </div>
        </Transition>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'
import type { SortOption } from '../interfaces/types'

interface LocalCategory {
  slug: string;
  name: string;
}

const props = defineProps<{
  activeCategory: string;
  activeSort: SortOption;
}>()

const emit = defineEmits<{
  (e: 'filter-change', slug: string): void
  (e: 'sort-change', opt: SortOption): void
}>()

const categories = ref<LocalCategory[]>([])
const isSortDropdownOpen = ref(false)

const CLOTHING_SLUGS = [
  'mens-shirts',
  'womens-dresses',
  'womens-tops',
  'tops',
  'mens-shoes',
  'womens-shoes',
  'womens-bags',
  'sunglasses'
]

const sortOptions: { label: string; value: SortOption }[] = [
  { label: 'Default', value: 'default' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Top Rated', value: 'rating' }
]

function getCategoryName(slug: string): string {
  const customNames: Record<string, string> = {
    'mens-shirts': "Men's Shirts",
    'womens-dresses': 'Dresses',
    'womens-tops': "Women's Tops",
    'tops': 'Tops',
    'mens-shoes': "Men's Shoes",
    'womens-shoes': "Women's Shoes",
    'womens-bags': 'Bags',
    'sunglasses': 'Accessories'
  }
  return customNames[slug] || slug.replace('-', ' ')
}

function getSortOptionLabel(opt: SortOption): string {
  const selected = sortOptions.find(o => o.value === opt)
  return selected ? selected.label : 'Default'
}

function selectCategory(slug: string) {
  emit('filter-change', slug)
}

function selectSort(opt: SortOption) {
  emit('sort-change', opt)
}

onMounted(async () => {
  try {
    const response = await axios.get('https://dummyjson.com/products/categories')
    const rawData = response.data

    // Support both older string arrays and newer object arrays in DummyJSON API
    const mapped: LocalCategory[] = rawData.map((c: any) => {
      if (typeof c === 'string') {
        return { slug: c, name: c }
      }
      return { slug: c.slug, name: c.name }
    })

    // Filter down to clothing slugs only
    categories.value = mapped.filter(c => CLOTHING_SLUGS.includes(c.slug))
  } catch (error) {
    console.error('Failed to load categories, falling back to static slugs', error)
    categories.value = CLOTHING_SLUGS.map(slug => ({
      slug,
      name: slug
    }))
  }
})
</script>
