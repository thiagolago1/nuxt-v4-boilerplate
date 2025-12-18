<template>
  <div class="flex min-h-screen items-center justify-center bg-gray-50 px-4 dark:bg-gray-900">
    <div class="text-center">
      <h1 class="mb-4 text-6xl font-bold text-primary-600">
        {{ error?.statusCode || '500' }}
      </h1>
      <p class="mb-8 text-xl text-gray-600 dark:text-gray-400">
        {{ error?.message || 'An unexpected error occurred' }}
      </p>
      <button
        class="btn btn-primary"
        @click="handleError"
      >
        {{ error?.statusCode === 404 ? 'Go Home' : 'Try Again' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const error = useError()

const handleError = () => {
  clearError({
    redirect: '/',
  })
}
</script>
