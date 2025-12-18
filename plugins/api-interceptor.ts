/**
 * Plugin para configurar interceptadores de API
 * Adiciona headers automáticos, logging e tratamento de erros
 * 
 * Este plugin se integra com o useApi composable existente
 */
export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const userStore = useUserStore()

  // Hook que roda antes de cada requisição $fetch
  const onRequest = ({ request, options }: any) => {
    // Adiciona token de autenticação se existir
    const token = userStore.token
    if (token) {
      options.headers = {
        ...options.headers,
        Authorization: `Bearer ${token}`,
      }
    }

    // Adiciona headers padrão
    options.headers = {
      ...options.headers,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    }

    // Log em desenvolvimento
    if (process.dev) {
      console.log('🚀 API Request:', request, options)
    }
  }

  // Hook que roda quando a requisição tem sucesso
  const onResponse = ({ request, response }: any) => {
    if (process.dev) {
      console.log('✅ API Response:', request, response.status)
    }
  }

  // Hook que roda quando há erro
  const onResponseError = ({ request, response }: any) => {
    console.error('❌ API Error:', request, response.status, response._data)

    // Tratamento de erros comuns
    if (response.status === 401) {
      // Token expirado ou inválido
      console.warn('Token inválido, limpando autenticação...')
      userStore.clearUser()
      
      // Redireciona para login se não estiver em página pública
      if (process.client && !window.location.pathname.includes('/auth')) {
        navigateTo('/auth/login')
      }
    } else if (response.status === 403) {
      console.warn('Acesso negado')
    } else if (response.status === 404) {
      console.warn('Recurso não encontrado')
    } else if (response.status >= 500) {
      console.error('Erro no servidor')
    }
  }

  // Cria uma instância personalizada do $fetch com os interceptadores
  const apiFetch = $fetch.create({
    baseURL: config.public.apiBase,
    onRequest,
    onResponse,
    onResponseError,
  })

  return {
    provide: {
      api: apiFetch,
    },
  }
})

