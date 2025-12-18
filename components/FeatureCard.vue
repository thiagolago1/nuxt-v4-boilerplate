<template>
  <div class="rounded-lg bg-white p-6 shadow-md transition-shadow hover:shadow-lg dark:bg-gray-800">
    <div class="mb-4 text-4xl">
      {{ icon }}
    </div>
    <h3 class="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
      {{ title }}
    </h3>
    <p class="text-sm text-gray-600 dark:text-gray-400">
      {{ description }}
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  description: string
  icon: string
}>()
</script>
