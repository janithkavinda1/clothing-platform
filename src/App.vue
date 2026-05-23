<template>
  <div class="min-h-screen bg-cream text-charcoal dark:bg-dark-bg dark:text-cream flex flex-col justify-between antialiased transition-colors duration-300">
    <!-- Global Announcement Banner -->
    <AnnouncementBar />
    
    <!-- Global Glassmorphism Navigation Header -->
    <NavBar 
      @open-cart="cartStore.isCartOpen = true"
      @search-change="handleSearchChange"
      @category-change="handleCategoryChange"
    />

    <!-- Main Dynamic Route Viewport -->
    <div class="flex-1 w-full">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </div>

    <!-- Global Cart Drawer Portal -->
    <CartSidebar 
      :isOpen="cartStore.isCartOpen" 
      @close="cartStore.isCartOpen = false" 
    />
    
    <!-- Global Stacking Toast Portal -->
    <ToastNotification />
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from './stores/cartStore'
import AnnouncementBar from './components/AnnouncementBar.vue'
import NavBar from './components/NavBar.vue'
import CartSidebar from './components/CartSidebar.vue'
import ToastNotification from './components/ToastNotification.vue'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()

function handleSearchChange(q: string) {
  // If not on Home, navigate to Home first
  if (route.path !== '/') {
    router.push({ path: '/', query: { search: q || undefined } })
  } else {
    // Already on home, replace query parameters for a responsive, reactive updates
    router.replace({ path: '/', query: { ...route.query, search: q || undefined, category: undefined } })
  }
}

function handleCategoryChange(slug: string) {
  if (route.path !== '/') {
    router.push({ path: '/', query: { category: slug || undefined } })
  } else {
    router.replace({ path: '/', query: { ...route.query, category: slug || undefined, search: undefined } })
  }
}
</script>

<style>
/* Global resets or overrides if needed */
</style>
