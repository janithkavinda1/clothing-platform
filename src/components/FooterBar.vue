<template>
  <footer class="bg-charcoal text-cream dark:bg-black dark:text-cream border-t border-white/5 pt-16 pb-8 select-none font-body">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 mb-16">
      
      <!-- Brand Blurb -->
      <div class="space-y-4">
        <h2 class="font-display font-light text-2xl tracking-[0.3em] text-cream">LOOM</h2>
        <p class="text-xs text-slate font-light leading-relaxed max-w-sm">
          A premium fashion brand dedicated to curating garments that combine timeless tailoring with contemporary sensibility. Wear the Moment.
        </p>
        <div class="flex items-center space-x-4 pt-2">
          <!-- Social icons mock -->
          <a href="#" class="text-slate hover:text-sand transition-colors duration-150">
            <span class="sr-only">Instagram</span>
            <svg class="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051C.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
          </a>
          <a href="#" class="text-slate hover:text-sand transition-colors duration-150">
            <span class="sr-only">Facebook</span>
            <svg class="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
          </a>
        </div>
      </div>

      <!-- Shop -->
      <div class="space-y-4">
        <h3 class="text-xs font-semibold uppercase tracking-widest text-cream">Shop</h3>
        <ul class="space-y-2.5 text-xs text-slate font-light">
          <li><router-link to="/" class="hover:text-sand transition-colors">New Arrivals</router-link></li>
          <li><a href="#" class="hover:text-sand transition-colors">Women's Collection</a></li>
          <li><a href="#" class="hover:text-sand transition-colors">Men's Collection</a></li>
          <li><a href="#" class="hover:text-sand transition-colors">Tailored Tailoring</a></li>
        </ul>
      </div>

      <!-- Help -->
      <div class="space-y-4">
        <h3 class="text-xs font-semibold uppercase tracking-widest text-cream">Help</h3>
        <ul class="space-y-2.5 text-xs text-slate font-light">
          <li><a href="#" class="hover:text-sand transition-colors">Shipping & Returns</a></li>
          <li><a href="#" class="hover:text-sand transition-colors">Customer Service</a></li>
          <li><a href="#" class="hover:text-sand transition-colors">Size Guide</a></li>
          <li><a href="#" class="hover:text-sand transition-colors">Store Locator</a></li>
        </ul>
      </div>

      <!-- Newsletter Signup -->
      <div class="space-y-4">
        <h3 class="text-xs font-semibold uppercase tracking-widest text-cream">Newsletter</h3>
        <p class="text-xs text-slate font-light leading-relaxed">
          Subscribe to receive early access to new collections and brand updates.
        </p>
        <form @submit.prevent="handleSubscribe" class="flex flex-col space-y-2">
          <input 
            type="email" 
            v-model="email"
            placeholder="Enter your email" 
            class="bg-transparent border-b border-neutral-700 py-2.5 px-1 text-xs font-light text-cream outline-none focus:border-sand transition-colors placeholder:text-neutral-600"
            required
          />
          <button 
            type="submit" 
            class="w-full py-3 bg-neutral-800 hover:bg-neutral-750 dark:bg-neutral-900 text-cream text-[10px] uppercase tracking-widest font-semibold transition-colors mt-2"
          >
            Subscribe
          </button>
        </form>
      </div>

    </div>

    <!-- Bottom line -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-neutral-200/5 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <span class="text-[10px] text-slate/50 font-light font-body">
        © 2026 LOOM. All rights reserved.
      </span>
      <div class="flex items-center space-x-6 text-[10px] text-slate/50 font-light font-body">
        <a href="#" class="hover:text-sand transition-colors">Privacy Policy</a>
        <a href="#" class="hover:text-sand transition-colors">Terms of Service</a>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useToast } from '../composables/useToast'

const { showToast } = useToast()
const email = ref('')

function handleSubscribe() {
  if (email.value.trim()) {
    showToast(`Thank you for subscribing to LOOM, ${email.value}!`, 'success')
    email.value = ''
  }
}
</script>
