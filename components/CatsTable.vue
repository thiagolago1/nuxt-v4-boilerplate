<template>
  <div class="overflow-hidden rounded-lg border border-gray-200 shadow-md dark:border-gray-700">
    <div class="overflow-x-auto">
      <table class="w-full border-collapse bg-white text-left text-sm text-gray-500 dark:bg-gray-800 dark:text-gray-400">
        <thead class="bg-gray-50 dark:bg-gray-700">
          <tr>
            <th
              scope="col"
              class="px-6 py-4 font-medium text-gray-900 dark:text-white"
            >
              {{ $t('cats.image') }}
            </th>
            <th
              scope="col"
              class="px-6 py-4 font-medium text-gray-900 dark:text-white"
            >
              {{ $t('cats.id') }}
            </th>
            <th
              scope="col"
              class="px-6 py-4 font-medium text-gray-900 dark:text-white"
            >
              {{ $t('cats.tags') }}
            </th>
            <th
              scope="col"
              class="px-6 py-4 font-medium text-gray-900 dark:text-white"
            >
              {{ $t('cats.size') }}
            </th>
            <th
              scope="col"
              class="px-6 py-4 font-medium text-gray-900 dark:text-white"
            >
              {{ $t('cats.createdAt') }}
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100 border-t border-gray-100 dark:divide-gray-700 dark:border-gray-700">
          <tr
            v-for="cat in cats"
            :key="cat._id || cat.id"
            class="hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            <td class="px-6 py-4">
              <NuxtImg
                v-if="cat._id || cat.id"
                :src="`https://cataas.com/cat/${cat._id || cat.id}?width=100&height=100`"
                :alt="`Cat ${cat._id || cat.id}`"
                class="h-16 w-16 rounded-lg object-cover"
                width="100"
                height="100"
                loading="lazy"
              />
              <div
                v-else
                class="h-16 w-16 rounded-lg bg-gray-200 dark:bg-gray-700"
              />
            </td>
            <td class="px-6 py-4">
              <div class="font-mono text-xs text-gray-900 dark:text-gray-200">
                {{ truncateId(cat._id || cat.id) }}
              </div>
            </td>
            <td class="px-6 py-4">
              <div class="flex flex-wrap gap-1">
                <span
                  v-for="tag in (cat.tags || [])"
                  :key="tag"
                  class="inline-flex items-center gap-1 rounded-full bg-primary-50 px-2 py-1 text-xs font-semibold text-primary-600 dark:bg-primary-900/20 dark:text-primary-400"
                >
                  {{ tag }}
                </span>
                <span
                  v-if="!cat.tags || cat.tags.length === 0"
                  class="text-xs text-gray-400 dark:text-gray-500"
                >
                  {{ $t('cats.noTags') }}
                </span>
              </div>
            </td>
            <td class="px-6 py-4">
              <div class="text-sm">
                {{ formatBytes(cat.size || 0) }}
              </div>
            </td>
            <td class="px-6 py-4">
              <div class="text-sm">
                {{ cat.createdAt ? formatDate(cat.createdAt) : '-' }}
              </div>
            </td>
          </tr>
          <tr v-if="cats.length === 0">
            <td
              colspan="5"
              class="px-6 py-8 text-center"
            >
              <div class="text-gray-400 dark:text-gray-500">
                {{ $t('cats.noCats') }}
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Cat } from '~/types/cat'

defineProps<{
  cats: Cat[]
}>()

const truncateId = (id?: string): string => {
  if (!id) return 'N/A'
  return id.length > 12 ? `${id.slice(0, 12)}...` : id
}

const formatBytes = (bytes: number): string => {
  if (!bytes || bytes === 0) return '0 Bytes'

  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return `${Math.round(bytes / Math.pow(k, i) * 100) / 100} ${sizes[i]}`
}

const formatDate = (dateString: string): string => {
  if (!dateString) return '-'
  try {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(date)
  }
  catch {
    return '-'
  }
}
</script>
