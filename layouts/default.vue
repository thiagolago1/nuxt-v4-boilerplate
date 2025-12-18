<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <AppHeader />
    <main class="container-custom py-8">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts"></script>
