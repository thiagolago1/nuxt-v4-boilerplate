<template>
  <div class="py-12">
    <div class="mx-auto max-w-3xl">
      <h1 class="mb-6 text-4xl font-bold text-gray-900 dark:text-white">
        {{ $t('about.title') }}
      </h1>
      <div class="prose dark:prose-invert">
        <p class="text-lg text-gray-600 dark:text-gray-400">
          {{ $t('about.description') }}
        </p>
      </div>

      <div class="mt-8">
        <NuxtLink
          to="/"
          class="btn btn-secondary"
        >
          {{ $t('navigation.back') }}
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'About',
})
</script>
