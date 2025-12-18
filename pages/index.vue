<template>
  <div class="py-12">
    <div class="text-center">
      <h1 class="mb-4 text-5xl font-bold text-gray-900 dark:text-white">
        {{ $t('welcome.title') }}
      </h1>
      <p class="mb-8 text-xl text-gray-600 dark:text-gray-400">
        {{ $t('welcome.subtitle') }}
      </p>

      <div class="mb-12 flex justify-center gap-4">
        <NuxtLink
          to="/about"
          class="btn btn-primary"
        >
          {{ $t('navigation.about') }}
        </NuxtLink>
        <NuxtLink
          to="/dashboard"
          class="btn btn-secondary"
        >
          {{ $t('navigation.dashboard') }}
        </NuxtLink>
      </div>

      <!-- API Demo Section -->
      <div class="mx-auto mb-12 max-w-6xl">
        <h2 class="mb-4 text-3xl font-semibold text-gray-900 dark:text-white">
          {{ $t('cats.title') }}
        </h2>
        <p class="mb-6 text-gray-600 dark:text-gray-400">
          {{ $t('cats.description') }}
        </p>

        <!-- Loading State -->
        <div
          v-if="pending"
          class="flex items-center justify-center py-12"
        >
          <div class="flex flex-col items-center gap-4">
            <div
              class="h-12 w-12 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600"
            />
            <p class="text-gray-600 dark:text-gray-400">
              {{ $t('cats.loading') }}
            </p>
          </div>
        </div>

        <!-- Error State -->
        <div
          v-else-if="error"
          class="rounded-lg bg-red-50 p-6 text-red-600 dark:bg-red-900/20 dark:text-red-400"
        >
          <p class="font-semibold">
            {{ $t('cats.error') }}
          </p>
          <p class="mt-2 text-sm">
            {{ error.message }}
          </p>
          <button
            class="btn btn-secondary mt-4"
            @click="handleRefresh"
          >
            {{ $t('cats.retry') }}
          </button>
        </div>

        <!-- Data Table -->
        <div v-else-if="cats && cats.length > 0">
          <CatsTable :cats="cats" />

          <!-- Pagination Controls -->
          <div class="mt-6 flex items-center justify-between">
            <div class="text-sm text-gray-600 dark:text-gray-400">
              {{ $t('cats.showing') }}: {{ cats.length }} {{ $t('cats.cats') }}
            </div>
            <div class="flex gap-2">
              <button
                class="btn btn-secondary"
                :disabled="skip === 0"
                @click="previousPage"
              >
                {{ $t('cats.previous') }}
              </button>
              <button
                class="btn btn-primary"
                @click="nextPage"
              >
                {{ $t('cats.next') }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Features Section -->
      <div class="mx-auto max-w-4xl">
        <h2 class="mb-6 text-2xl font-semibold text-gray-900 dark:text-white">
          Features Included
        </h2>
        <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            v-for="feature in features"
            :key="feature.title"
            :title="feature.title"
            :description="feature.description"
            :icon="feature.icon"
          />
        </div>
      </div>

      <div class="mt-12">
        <Counter />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Cat } from '~/types/cat'

useHead({
  title: 'Home',
})

const features = [
  {
    title: 'TypeScript',
    description: 'Full TypeScript support with strict mode enabled',
    icon: '📘',
  },
  {
    title: 'Tailwind CSS',
    description: 'Modern utility-first CSS framework',
    icon: '🎨',
  },
  {
    title: 'Pinia',
    description: 'State management with Pinia',
    icon: '🍍',
  },
  {
    title: 'i18n',
    description: 'Internationalization support',
    icon: '🌍',
  },
  {
    title: 'ESLint & Prettier',
    description: 'Code quality and formatting',
    icon: '✨',
  },
  {
    title: 'Testing',
    description: 'Vitest for unit testing',
    icon: '🧪',
  },
]

// Cats API Integration
const skip = ref(0)
const limit = 10

const { data: cats, pending, error, refresh } = await useFetch<Cat[]>(
  'https://cataas.com/api/cats',
  {
    query: {
      skip,
      limit,
    },
    // Transform response - the API returns array directly
    transform: (data) => {
      return Array.isArray(data) ? data : []
    },
  },
)

const handleRefresh = () => {
  refresh()
}

const nextPage = () => {
  skip.value += limit
  refresh()
}

const previousPage = () => {
  if (skip.value >= limit) {
    skip.value -= limit
    refresh()
  }
}
</script>
