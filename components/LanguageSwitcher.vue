<template>
  <select
    v-model="currentLocale"
    class="rounded-md border border-gray-300 bg-white px-3 py-1 text-sm text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
    @change="switchLanguage"
  >
    <option value="en">
      English
    </option>
    <option value="pt">
      Português
    </option>
  </select>
</template>

<script setup lang="ts">
const { locale, setLocale } = useI18n()

const currentLocale = ref(locale.value)

const switchLanguage = () => {
  setLocale(currentLocale.value)
}
</script>
