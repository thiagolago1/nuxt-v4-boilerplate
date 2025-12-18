<template>
  <div class="inline-flex items-center gap-4 rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
    <button
      class="btn btn-secondary"
      @click="decrement"
    >
      -
    </button>
    <span class="text-2xl font-bold text-gray-900 dark:text-white">{{ count }}</span>
    <button
      class="btn btn-primary"
      @click="increment"
    >
      +
    </button>
    <button
      class="btn btn-secondary"
      @click="reset"
    >
      Reset
    </button>
  </div>
</template>

<script setup lang="ts">
const count = ref(0)

const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}

const reset = () => {
  count.value = 0
}
</script>
