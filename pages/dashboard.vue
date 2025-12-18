<template>
  <div class="py-12">
    <h1 class="mb-8 text-4xl font-bold text-gray-900 dark:text-white">
      Dashboard
    </h1>

    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800"
      >
        <div class="text-sm font-medium text-gray-500 dark:text-gray-400">
          {{ stat.label }}
        </div>
        <div class="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
          {{ stat.value }}
        </div>
      </div>
    </div>

    <div class="mt-8">
      <h2 class="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
        User Information (From Store)
      </h2>
      <div class="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
        <p class="text-gray-600 dark:text-gray-400">
          Name: {{ userStore.name }}
        </p>
        <p class="text-gray-600 dark:text-gray-400">
          Email: {{ userStore.email }}
        </p>
        <button
          class="btn btn-primary mt-4"
          @click="updateUserName"
        >
          Update Name
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '~/stores/user'

useHead({
  title: 'Dashboard',
})

const userStore = useUserStore()

const stats = [
  { label: 'Total Users', value: '1,234' },
  { label: 'Active Sessions', value: '567' },
  { label: 'Revenue', value: '$12,345' },
]

const updateUserName = () => {
  userStore.updateName('Jane Smith')
}
</script>
