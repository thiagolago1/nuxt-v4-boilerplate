<template>
  <div class="max-w-4xl mx-auto p-8 space-y-8">
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <h1 class="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
        📦 Exemplos de Plugins Nuxt
      </h1>

      <!-- Plugin: Currency -->
      <section class="mb-8">
        <h2 class="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
          💰 Plugin de Formatação de Moeda
        </h2>
        <div class="space-y-3">
          <div class="bg-gray-50 dark:bg-gray-700 p-4 rounded">
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">Valor: 1234.56</p>
            <p class="text-lg font-mono">USD: {{ formattedUSD }}</p>
            <p class="text-lg font-mono">BRL: {{ formattedBRL }}</p>
            <p class="text-lg font-mono">EUR: {{ formattedEUR }}</p>
          </div>
          <input
            v-model.number="currencyValue"
            type="number"
            step="0.01"
            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800 dark:text-white"
            placeholder="Digite um valor"
          />
        </div>
      </section>

      <!-- Plugin: Storage -->
      <section class="mb-8">
        <h2 class="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
          💾 Plugin de Storage (LocalStorage)
        </h2>
        <div class="space-y-3">
          <div class="flex gap-2">
            <input
              v-model="storageKey"
              type="text"
              class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800 dark:text-white"
              placeholder="Chave"
            />
            <input
              v-model="storageValue"
              type="text"
              class="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800 dark:text-white"
              placeholder="Valor"
            />
          </div>
          <div class="flex gap-2">
            <button
              @click="saveToStorage"
              class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              💾 Salvar
            </button>
            <button
              @click="loadFromStorage"
              class="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              📥 Carregar
            </button>
            <button
              @click="removeFromStorage"
              class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              🗑️ Remover
            </button>
          </div>
          <div v-if="loadedValue" class="bg-green-50 dark:bg-green-900/20 p-4 rounded">
            <p class="text-sm font-semibold text-green-800 dark:text-green-400">
              Valor carregado: {{ loadedValue }}
            </p>
          </div>
        </div>
      </section>

      <!-- Plugin: Toast -->
      <section class="mb-8">
        <h2 class="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
          🔔 Plugin de Notificações Toast
        </h2>
        <div class="flex flex-wrap gap-3">
          <button
            @click="showSuccessToast"
            class="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
          >
            ✓ Success
          </button>
          <button
            @click="showErrorToast"
            class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            ✕ Error
          </button>
          <button
            @click="showInfoToast"
            class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            ℹ Info
          </button>
          <button
            @click="showWarningToast"
            class="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
          >
            ⚠ Warning
          </button>
        </div>
      </section>

      <!-- Plugin: API Interceptor -->
      <section class="mb-8">
        <h2 class="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
          🌐 Plugin de API (com interceptadores)
        </h2>
        <div class="space-y-3">
          <button
            @click="testApiCall"
            :disabled="apiLoading"
            class="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition disabled:opacity-50"
          >
            {{ apiLoading ? '⏳ Carregando...' : '🚀 Testar API' }}
          </button>
          <div v-if="apiResponse" class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded">
            <p class="text-sm font-semibold text-blue-800 dark:text-blue-400 mb-2">
              Resposta da API:
            </p>
            <pre class="text-xs overflow-auto">{{ JSON.stringify(apiResponse, null, 2) }}</pre>
          </div>
        </div>
      </section>
    </div>

    <!-- Código de Exemplo -->
    <div class="bg-gray-900 rounded-lg p-6 text-white">
      <h3 class="text-lg font-semibold mb-4">📝 Como usar nos seus componentes:</h3>
      <pre class="text-sm overflow-auto"><code>{{ codeExample }}</code></pre>
    </div>
  </div>
</template>

<script setup lang="ts">
const { $formatCurrency, $storage, $toast, $api } = useNuxtApp()

// Currency Plugin
const currencyValue = ref(1234.56)
const formattedUSD = computed(() => $formatCurrency(currencyValue.value, 'USD'))
const formattedBRL = computed(() => $formatCurrency(currencyValue.value, 'BRL'))
const formattedEUR = computed(() => $formatCurrency(currencyValue.value, 'EUR'))

// Storage Plugin
const storageKey = ref('my-key')
const storageValue = ref('')
const loadedValue = ref('')

const saveToStorage = () => {
  $storage.set(storageKey.value, storageValue.value)
  $toast.success(`Salvo: ${storageKey.value}`)
}

const loadFromStorage = () => {
  const value = $storage.get(storageKey.value)
  loadedValue.value =
    (typeof value === 'string' ? value : String(value)) || 'Nenhum valor encontrado'
  if (value) {
    $toast.info(`Carregado: ${value}`)
  }
}

const removeFromStorage = () => {
  $storage.remove(storageKey.value)
  loadedValue.value = ''
  $toast.warning(`Removido: ${storageKey.value}`)
}

// Toast Plugin
const showSuccessToast = () => $toast.success('Operação realizada com sucesso!')
const showErrorToast = () => $toast.error('Ops! Algo deu errado.')
const showInfoToast = () => $toast.info('Esta é uma informação importante.')
const showWarningToast = () => $toast.warning('Atenção! Verifique isso.')

// API Plugin
const apiLoading = ref(false)
const apiResponse = ref<any>(null)

const testApiCall = async () => {
  apiLoading.value = true
  apiResponse.value = null

  try {
    // Usando o plugin $api que tem interceptadores configurados
    const data = await $api('/hello')
    apiResponse.value = data
    $toast.success('API chamada com sucesso!')
  } catch (error) {
    $toast.error('Erro ao chamar API')
    console.error(error)
  } finally {
    apiLoading.value = false
  }
}

// Código de exemplo
const codeExample = `<script setup lang="ts">
// Importa os plugins
const { $formatCurrency, $storage, $toast, $api } = useNuxtApp()

// 1. Formatar moeda
const price = $formatCurrency(99.99, 'BRL') // "R$ 99,99"

// 2. Usar storage
$storage.set('user-prefs', { theme: 'dark' })
const prefs = $storage.get('user-prefs')

// 3. Mostrar notificações
$toast.success('Salvo com sucesso!')

// 4. Fazer chamadas de API (com interceptadores)
const data = await $api('/api/users')
<\/script>`
</script>
