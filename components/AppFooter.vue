<template>
  <footer class="border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-800">
    <div class="container-custom py-8">
      <div class="text-center text-gray-600 dark:text-gray-400">
        <p>&copy; {{ currentYear }} {{ config.public.appName }}. All rights reserved.</p>
        <p class="mt-2 text-sm">
          Built with Nuxt 4 💚
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const currentYear = new Date().getFullYear()
</script>
