<template>
  <div class="aspect-[3/4] flex flex-col bg-cream dark:bg-dark-card border border-neutral-200/30 dark:border-neutral-800/30 overflow-hidden">
    <!-- Image placeholder -->
    <div class="h-[75%] w-full bg-gradient-to-r from-blush via-cream to-blush dark:from-neutral-800 dark:via-neutral-700 dark:to-neutral-800 bg-[length:200%_100%] animate-shimmer"></div>
    
    <!-- Info placeholder -->
    <div class="h-[25%] p-4 flex flex-col justify-between">
      <div class="space-y-2">
        <!-- Brand -->
        <div class="h-2 w-1/4 bg-neutral-300 dark:bg-neutral-700 rounded animate-pulse"></div>
        <!-- Title -->
        <div class="h-4 w-3/4 bg-neutral-300 dark:bg-neutral-700 rounded animate-pulse"></div>
      </div>
      <!-- Price -->
      <div class="h-4 w-1/3 bg-neutral-300 dark:bg-neutral-700 rounded animate-pulse"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Shimmer loading placeholder matching ProductCard dimensions
</script>
