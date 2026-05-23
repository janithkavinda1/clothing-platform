<template>
  <Teleport to="body">
    <div class="fixed bottom-6 right-6 z-[80] flex flex-col space-y-3 max-w-sm pointer-events-none select-none">
      <TransitionGroup name="toast">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="pointer-events-auto flex items-center space-x-3 bg-charcoal text-cream dark:bg-sand dark:text-charcoal px-5 py-3.5 shadow-2xl border border-white/10 dark:border-charcoal/10 rounded-none font-body text-xs tracking-wider uppercase font-medium"
        >
          <!-- Success Icon -->
          <svg v-if="toast.type === 'success'" class="h-4.5 w-4.5 text-green-500 dark:text-green-800 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
          </svg>
          
          <!-- Error Icon -->
          <svg v-else-if="toast.type === 'error'" class="h-4.5 w-4.5 text-red-500 dark:text-red-800 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>

          <!-- Info Icon -->
          <svg v-else class="h-4.5 w-4.5 text-blue-400 dark:text-blue-800 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>

          <!-- Text -->
          <span>{{ toast.text }}</span>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { useToast } from '../composables/useToast'

const { toasts } = useToast()
</script>
