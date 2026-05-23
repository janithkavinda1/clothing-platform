import { ref, computed, watch, onMounted } from 'vue'
import axios from 'axios'
import type { Product, ProductsResponse, SortOption } from '../interfaces/types'

const API_BASE_URL = 'https://dummyjson.com'

const CLOTHING_CATEGORIES = [
  'mens-shirts',
  'womens-dresses',
  'womens-tops',
  'tops',
  'mens-shoes',
  'womens-shoes',
  'womens-bags',
  'sunglasses'
]

export function useProducts() {
  const products = ref<Product[]>([])
  const isLoading = ref<boolean>(false)
  const error = ref<string | null>(null)
  
  const searchQuery = ref<string>('')
  const selectedCategory = ref<string>('')
  const sortOption = ref<SortOption>('default')
  
  const skip = ref<number>(0)
  const limit = ref<number>(20)
  const total = ref<number>(0)
  const hasMore = ref<boolean>(true)

  // Client-side sorting on computed property
  const sortedProducts = computed(() => {
    const list = [...products.value]
    
    if (sortOption.value === 'price-asc') {
      return list.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b))
    } else if (sortOption.value === 'price-desc') {
      return list.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a))
    } else if (sortOption.value === 'rating') {
      return list.sort((a, b) => b.rating - a.rating)
    }
    
    return list
  })

  function getEffectivePrice(product: Product): number {
    if (product.discountPercentage > 0) {
      return product.price * (1 - product.discountPercentage / 100)
    }
    return product.price
  }

  // Fetch products based on state
  async function fetchProducts(append = false) {
    isLoading.value = true
    error.value = null
    
    try {
      let url = `${API_BASE_URL}/products`
      const params: Record<string, string | number> = {
        limit: limit.value,
        skip: skip.value
      }

      if (selectedCategory.value) {
        url = `${API_BASE_URL}/products/category/${selectedCategory.value}`
      } else if (searchQuery.value.trim()) {
        url = `${API_BASE_URL}/products/search`
        params.q = searchQuery.value.trim()
      } else {
        // If "All" category and no search, we fetch a larger set (100) and filter down to clothing categories
        // to avoid displaying non-clothing items on the front page of our clothing brand.
        url = `${API_BASE_URL}/products`
        params.limit = 100
        params.skip = 0 // Reset skip for all-fetch
      }

      const response = await axios.get<ProductsResponse>(url, { params })
      let fetchedList = response.data.products

      // Filter to clothing categories if showing "All" categories and not searching
      if (!selectedCategory.value && !searchQuery.value.trim()) {
        fetchedList = fetchedList.filter(p => CLOTHING_CATEGORIES.includes(p.category))
        // Since we fetched 100 and filtered, hasMore is false since we got all relevant items
        hasMore.value = false
        total.value = fetchedList.length
      } else {
        // Otherwise use default total and hasMore calculation
        total.value = response.data.total
        hasMore.value = skip.value + fetchedList.length < total.value
      }

      if (append) {
        // Prevent duplicate IDs if any overlap occurs
        const currentIds = new Set(products.value.map(p => p.id))
        const uniqueFetched = fetchedList.filter(p => !currentIds.has(p.id))
        products.value = [...products.value, ...uniqueFetched]
      } else {
        products.value = fetchedList
      }
    } catch (err: unknown) {
      console.error('Error fetching products:', err)
      error.value = 'Failed to load products. Please try again.'
    } finally {
      isLoading.value = false
    }
  }

  // Load more function
  async function loadMore() {
    if (isLoading.value || !hasMore.value) return
    
    // We only paginate when a specific category is active or when searching
    if (selectedCategory.value || searchQuery.value.trim()) {
      skip.value += limit.value
      await fetchProducts(true)
    }
  }

  // Debounced search watch
  let debounceTimeout: ReturnType<typeof setTimeout> | null = null
  watch(searchQuery, (newVal) => {
    if (debounceTimeout) clearTimeout(debounceTimeout)
    
    debounceTimeout = setTimeout(() => {
      // Clear category when searching to keep the UI clean
      if (newVal.trim()) {
        selectedCategory.value = ''
      }
      skip.value = 0
      fetchProducts(false)
    }, 400)
  })

  // Watch category selection
  watch(selectedCategory, (newVal) => {
    if (newVal) {
      searchQuery.value = '' // Clear search query when category changes
    }
    skip.value = 0
    fetchProducts(false)
  })

  onMounted(() => {
    fetchProducts(false)
  })

  return {
    products: sortedProducts,
    isLoading,
    error,
    searchQuery,
    selectedCategory,
    sortOption,
    hasMore,
    loadMore,
    refresh: () => fetchProducts(false)
  }
}
