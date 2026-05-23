<template>
  <div class="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-cream dark:bg-dark-bg font-body select-none">
    
    <!-- Left Column: Editorial Graphic (Desktop) -->
    <div 
      class="hidden md:flex flex-col items-center justify-center relative overflow-hidden"
      style="background: radial-gradient(ellipse at 30% 40%, #E8D5C4 0%, transparent 60%), radial-gradient(ellipse at 70% 70%, #C9A96E33 0%, transparent 60%), #1C1C1E;"
    >
      <div class="text-center z-10 text-cream p-12">
        <h1 class="font-display font-light text-7xl tracking-[0.4em] mb-4 select-none animate-fade-in">LOOM</h1>
        <p class="font-body font-light text-slate dark:text-neutral-400 text-sm tracking-[0.25em] uppercase">Wear the Moment</p>
      </div>
      <!-- Decorative Overlay Line -->
      <div class="absolute bottom-10 left-10 right-10 h-px bg-white/10"></div>
    </div>

    <!-- Right Column: Login Form -->
    <div class="flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-12 relative animate-fade-up">
      <!-- Back button -->
      <router-link 
        to="/" 
        class="absolute top-8 right-8 flex items-center space-x-2 text-xs uppercase tracking-widest text-slate hover:text-charcoal dark:hover:text-cream transition-colors duration-150"
      >
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        <span>Back to Store</span>
      </router-link>

      <div class="max-w-md w-full mx-auto space-y-10">
        <!-- Header -->
        <div class="space-y-3">
          <h2 class="text-3xl font-display font-light tracking-wide text-charcoal dark:text-cream">Sign In</h2>
          <p class="text-xs text-slate dark:text-neutral-400 font-light tracking-wider">
            Enter your details below to access your premium LOOM account.
          </p>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleLogin" class="space-y-8">
          
          <!-- Username Input -->
          <div class="flex flex-col space-y-1.5">
            <label for="username" class="text-[10px] uppercase tracking-widest font-semibold text-slate dark:text-neutral-400">Username</label>
            <input 
              type="text" 
              id="username" 
              v-model="username" 
              class="bg-transparent border-b border-neutral-300 dark:border-neutral-700 py-2.5 px-0 text-sm font-light text-charcoal dark:text-cream outline-none focus:border-charcoal dark:focus:border-sand transition-colors placeholder:text-neutral-400"
              placeholder="e.g. emilys"
              required
            />
          </div>

          <!-- Password Input -->
          <div class="flex flex-col space-y-1.5">
            <label for="password" class="text-[10px] uppercase tracking-widest font-semibold text-slate dark:text-neutral-400">Password</label>
            <input 
              type="password" 
              id="password" 
              v-model="password" 
              class="bg-transparent border-b border-neutral-300 dark:border-neutral-700 py-2.5 px-0 text-sm font-light text-charcoal dark:text-cream outline-none focus:border-charcoal dark:focus:border-sand transition-colors placeholder:text-neutral-400"
              placeholder="••••••••"
              required
            />
          </div>

          <!-- Error Alert -->
          <div v-if="error" class="text-xs text-red-500 font-medium tracking-wide">
            {{ error }}
          </div>

          <!-- Submit Button -->
          <button 
            type="submit" 
            :disabled="isLoading"
            class="w-full py-4 bg-charcoal text-cream dark:bg-sand dark:text-charcoal text-xs uppercase tracking-widest font-semibold transition-all duration-300 hover:opacity-90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            <LoadingSpinner v-if="isLoading" class="h-4.5 w-4.5" />
            <span>{{ isLoading ? 'Signing In...' : 'Sign In' }}</span>
          </button>
        </form>

        <!-- Credentials Helper Alert -->
        <div class="p-4 bg-neutral-200/30 dark:bg-neutral-800/40 border border-neutral-200/10 rounded-none text-left">
          <div class="flex items-center space-x-2 text-[10px] uppercase tracking-wider font-semibold text-sand mb-1">
            <svg class="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Demo Test Credentials</span>
          </div>
          <p class="text-[11px] text-slate dark:text-neutral-300 font-light leading-relaxed">
            Use username <span class="font-semibold text-charcoal dark:text-cream">emilys</span> and password <span class="font-semibold text-charcoal dark:text-cream">emilyspass</span> to log in and unlock user features.
          </p>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import { useToast } from '../composables/useToast'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const { showToast } = useToast()

const username = ref('')
const password = ref('')
const isLoading = ref(false)
const error = ref<string | null>(null)

async function handleLogin() {
  isLoading.value = true
  error.value = null
  
  try {
    await authStore.login({
      username: username.value,
      password: password.value
    })
    
    showToast(`Welcome back, ${authStore.displayName}!`, 'success')
    
    // Redirect to redirect query parameter or home
    const redirectPath = (route.query.redirect as string) || '/'
    router.push(redirectPath)
  } catch (e: any) {
    console.error('Login failed in component', e)
    error.value = 'Invalid username or password. Please try again.'
    showToast('Failed to sign in. Please verify credentials.', 'error')
  } finally {
    isLoading.value = false
  }
}
</script>
