<template>
  <header class="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-800">
    <nav class="container-custom">
      <div class="flex h-16 items-center justify-between">
        <div class="flex items-center gap-8">
          <NuxtLink
            to="/"
            class="text-xl font-bold text-primary-600"
          >
            {{ config.public.appName }}
          </NuxtLink>
          <div class="hidden space-x-4 md:flex">
            <NuxtLink
              to="/"
              class="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            >
              {{ $t('navigation.home') }}
            </NuxtLink>
            <NuxtLink
              to="/about"
              class="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            >
              {{ $t('navigation.about') }}
            </NuxtLink>
            <NuxtLink
              to="/dashboard"
              class="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            >
              {{ $t('navigation.dashboard') }}
            </NuxtLink>
            <NuxtLink
              to="/plugins-demo"
              class="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            >
              📦 Plugins
            </NuxtLink>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
</script>
