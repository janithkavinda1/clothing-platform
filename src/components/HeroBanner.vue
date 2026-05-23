<template>
  <section 
    class="relative h-screen w-full flex items-center justify-center overflow-hidden"
    style="background: radial-gradient(ellipse at 20% 50%, #E8D5C4 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, #C9A96E22 0%, transparent 50%), #F5F0E8;"
  >
    <!-- Parallax Hero Content Wrapper -->
    <div 
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 transition-transform duration-75"
      :style="{ transform: `translateY(${y * 0.3}px)` }"
    >
      <!-- Editorial Title -->
      <h1 class="font-display font-light text-6xl sm:text-7xl md:text-9xl text-charcoal tracking-tight leading-none mb-6">
        <span :ref="addToWords" class="inline-block mr-4 sm:mr-6 md:mr-8 opacity-0">Dressed</span>
        <span :ref="addToWords" class="inline-block mr-4 sm:mr-6 md:mr-8 opacity-0">for</span><br class="hidden sm:inline"/>
        <span :ref="addToWords" class="inline-block mr-4 sm:mr-6 md:mr-8 opacity-0">Every</span>
        <span :ref="addToWords" class="inline-block font-normal italic text-sand opacity-0">Chapter.</span>
      </h1>

      <!-- Editorial Subtext -->
      <p 
        ref="subtextEl"
        class="font-body font-light text-slate text-sm sm:text-base md:text-lg tracking-widest uppercase mb-10 opacity-0"
      >
        Explore the new season collection
      </p>

      <!-- CTA Buttons -->
      <div 
        ref="ctaEl"
        class="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 opacity-0"
      >
        <button 
          @click="scrollToCollection('womens-dresses')"
          class="w-48 py-3.5 bg-charcoal text-cream hover:bg-neutral-800 dark:bg-sand dark:text-charcoal dark:hover:bg-sand-light font-body text-xs uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 active:scale-95 shadow-md hover:shadow-lg"
        >
          Shop Women
        </button>
        <button 
          @click="scrollToCollection('mens-shirts')"
          class="w-48 py-3.5 border border-charcoal text-charcoal hover:bg-charcoal hover:text-cream dark:border-cream dark:text-cream dark:hover:bg-cream dark:hover:text-charcoal font-body text-xs uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
        >
          Shop Men
        </button>
      </div>
    </div>

    <!-- Scroll Down Indicator -->
    <button 
      @click="scrollToShop"
      class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-charcoal/60 dark:text-cream/60 hover:text-charcoal dark:hover:text-cream transition-colors duration-200 focus:outline-none"
      aria-label="Scroll to shop"
    >
      <span class="text-[9px] uppercase tracking-[0.3em] font-body">Scroll Down</span>
      <svg class="h-5 w-5 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </button>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useScroll } from '@vueuse/core'
import { useAnimations } from '../composables/useAnimations'
import { gsap } from 'gsap'

const emit = defineEmits<{
  (e: 'category-select', slug: string): void
}>()

const { y } = useScroll(window)
const { animateHero } = useAnimations()

const words = ref<HTMLElement[]>([])
const subtextEl = ref<HTMLElement | null>(null)
const ctaEl = ref<HTMLElement | null>(null)

function addToWords(el: any) {
  if (el) {
    words.value.push(el as HTMLElement)
  }
}

onMounted(() => {
  // Stagger words
  animateHero(words.value)

  // Reveal subtext & CTAs after title staggers in
  gsap.to(subtextEl.value, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    delay: 0.9,
    ease: 'power2.out'
  })

  gsap.to(ctaEl.value, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    delay: 1.1,
    ease: 'power2.out'
  })
})

function scrollToCollection(category: string) {
  emit('category-select', category)
  scrollToShop()
}

function scrollToShop() {
  const shopEl = document.getElementById('collection-grid')
  if (shopEl) {
    shopEl.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>
