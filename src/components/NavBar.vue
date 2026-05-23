<template>
  <header 
    :class="[
      'fixed w-full left-0 z-50 transition-all duration-300',
      y > 80 
        ? 'bg-cream/90 dark:bg-charcoal/90 backdrop-blur-md border-b border-neutral-200/20 dark:border-neutral-800/50 shadow-sm top-0' 
        : 'bg-transparent border-b border-transparent top-10'
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      
      <!-- Mobile Menu Toggle Button (Left on Mobile) -->
      <button 
        @click="isMobileMenuOpen = !isMobileMenuOpen" 
        class="md:hidden p-2 text-charcoal dark:text-cream hover:opacity-70 focus:outline-none"
        aria-label="Toggle menu"
      >
        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path v-if="!isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16" />
          <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <!-- Left: Navigation Links (Desktop) -->
      <nav class="hidden md:flex space-x-8 text-xs uppercase tracking-widest font-body">
        <router-link to="/" class="nav-link-underline hover:text-sand transition-colors duration-200">New Arrivals</router-link>
        <button @click="setCategory('womens-dresses')" class="nav-link-underline hover:text-sand transition-colors duration-200 uppercase">Women</button>
        <button @click="setCategory('mens-shirts')" class="nav-link-underline hover:text-sand transition-colors duration-200 uppercase">Men</button>
        <button @click="setCategory('sunglasses')" class="nav-link-underline hover:text-sand transition-colors duration-200 uppercase">Accessories</button>
      </nav>

      <!-- Center: Logo -->
      <div class="flex-1 md:flex-initial text-center md:absolute md:left-1/2 md:-translate-x-1/2">
        <router-link to="/" class="font-display font-light text-2xl tracking-[0.4em] text-charcoal dark:text-cream select-none">
          LOOM
        </router-link>
      </div>

      <!-- Right: Action Icons -->
      <div class="flex items-center space-x-3 sm:space-x-4 text-charcoal dark:text-cream">
        
        <!-- Search Toggle -->
        <button 
          @click="isSearchOpen = !isSearchOpen" 
          class="p-2 hover:scale-110 active:scale-95 transition-all duration-150"
          aria-label="Search products"
        >
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>

        <!-- Dark Mode Toggle -->
        <button 
          @click="toggleDarkMode" 
          class="p-2 hover:scale-110 active:scale-95 transition-all duration-150"
          aria-label="Toggle dark mode"
        >
          <!-- Moon -->
          <svg v-if="!isDark" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
          <!-- Sun -->
          <svg v-else class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
          </svg>
        </button>

        <!-- User / Auth Profile -->
        <router-link 
          v-if="!authStore.isLoggedIn" 
          to="/login" 
          class="p-2 hover:scale-110 active:scale-95 transition-all duration-150 flex items-center"
          aria-label="Login"
        >
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </router-link>
        <div v-else class="relative group">
          <button 
            class="flex items-center space-x-1 p-2 hover:scale-105 transition-all"
            aria-label="User Profile"
          >
            <img 
              :src="authStore.user?.image" 
              alt="Avatar" 
              class="w-6 h-6 rounded-full border border-neutral-300 dark:border-neutral-700" 
            />
            <span class="hidden lg:inline text-xs tracking-wider font-light uppercase">{{ authStore.displayName }}</span>
          </button>
          <!-- Dropdown menu -->
          <div class="absolute right-0 top-full mt-2 w-48 bg-cream dark:bg-charcoal border border-neutral-200/20 dark:border-neutral-800/80 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 flex flex-col p-2 text-xs uppercase tracking-wider font-body">
            <div class="px-3 py-2 border-b border-neutral-200/10 text-slate dark:text-neutral-400">
              {{ authStore.user?.email }}
            </div>
            <button 
              @click="authStore.logout" 
              class="w-full text-left px-3 py-2.5 hover:bg-neutral-200/20 dark:hover:bg-neutral-800/40 text-red-500 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>

        <!-- Bag Icon -->
        <button 
          @click="emit('open-cart')" 
          class="p-2 hover:scale-110 active:scale-95 transition-all duration-150 relative"
          aria-label="Shopping Bag"
        >
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <!-- Item Count Badge -->
          <span 
            v-if="cartStore.totalItems > 0"
            class="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[9px] font-bold leading-none text-charcoal bg-sand rounded-full transform translate-x-1/3 -translate-y-1/3 shadow-sm"
          >
            {{ cartStore.totalItems }}
          </span>
        </button>

      </div>
    </div>

    <!-- Dynamic Expandable Search Bar -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="transform -translate-y-4 opacity-0"
      enter-to-class="transform translate-y-0 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="transform translate-y-0 opacity-100"
      leave-to-class="transform -translate-y-4 opacity-0"
    >
      <div 
        v-if="isSearchOpen" 
        class="bg-cream dark:bg-charcoal border-b border-neutral-200/30 dark:border-neutral-800/80 px-4 sm:px-6 py-4"
      >
        <div class="max-w-3xl mx-auto flex items-center relative">
          <input 
            type="text" 
            v-model="productsQuery"
            placeholder="Search LOOM collections (e.g. Linen Dress, Oxford Shirt...)" 
            class="w-full bg-transparent border-b border-neutral-300 dark:border-neutral-700 py-2.5 px-4 pr-10 text-sm font-body font-light text-charcoal dark:text-cream outline-none focus:border-sand transition-colors"
            v-focus
          />
          <button 
            @click="clearSearch"
            class="absolute right-2 p-1 text-slate hover:text-charcoal dark:hover:text-cream transition-colors"
          >
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </Transition>

    <!-- Mobile Navigation Drawer -->
    <div 
      v-if="isMobileMenuOpen" 
      class="md:hidden fixed inset-0 z-40 bg-charcoal/40 dark:bg-black/50 backdrop-blur-sm"
      @click="isMobileMenuOpen = false"
    >
      <div 
        class="w-4/5 max-w-sm h-full bg-cream dark:bg-charcoal shadow-2xl p-6 flex flex-col justify-between transform transition-transform duration-300 ease-out"
        @click.stop
      >
        <div class="space-y-8">
          <div class="flex items-center justify-between border-b border-neutral-200/10 pb-4">
            <span class="font-display font-light text-xl tracking-[0.3em]">LOOM</span>
            <button @click="isMobileMenuOpen = false" class="p-1">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav class="flex flex-col space-y-6 text-sm uppercase tracking-widest font-body">
            <router-link to="/" @click="isMobileMenuOpen = false" class="hover:text-sand transition-colors">New Arrivals</router-link>
            <button @click="setCategory('womens-dresses')" class="text-left hover:text-sand transition-colors uppercase">Women</button>
            <button @click="setCategory('mens-shirts')" class="text-left hover:text-sand transition-colors uppercase">Men</button>
            <button @click="setCategory('sunglasses')" class="text-left hover:text-sand transition-colors uppercase">Accessories</button>
          </nav>
        </div>

        <div class="border-t border-neutral-200/10 pt-6 text-xs text-slate dark:text-neutral-400">
          <p>© 2026 LOOM. Wear the Moment.</p>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useScroll } from '@vueuse/core'
import { useAuthStore } from '../stores/authStore'
import { useCartStore } from '../stores/cartStore'

const emit = defineEmits<{
  (e: 'open-cart'): void
  (e: 'search-change', q: string): void
  (e: 'category-change', slug: string): void
}>()

const router = useRouter()
const { y } = useScroll(window)
const authStore = useAuthStore()
const cartStore = useCartStore()

const isMobileMenuOpen = ref(false)
const isSearchOpen = ref(false)
const productsQuery = ref('')

// Focus directive helper
const vFocus = {
  mounted: (el: HTMLElement) => el.focus()
}

// Dark Mode Toggle
const isDark = ref(localStorage.getItem('loom_dark') === 'true')
if (isDark.value) {
  document.documentElement.classList.add('dark')
} else {
  document.documentElement.classList.remove('dark')
}

function toggleDarkMode() {
  isDark.value = !isDark.value
  if (isDark.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('loom_dark', 'true')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('loom_dark', 'false')
  }
}

// Search synchronization
watch(productsQuery, (newVal) => {
  emit('search-change', newVal)
})

function clearSearch() {
  productsQuery.value = ''
  isSearchOpen.value = false
}

// Category filter trigger
function setCategory(slug: string) {
  emit('category-change', slug)
  isMobileMenuOpen.value = false
  // Redirect to home if on a different page (e.g. details/login)
  if (router.currentRoute.value.path !== '/') {
    router.push('/')
  }
}
</script>
