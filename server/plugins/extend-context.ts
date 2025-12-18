/**
 * Server Plugin: Extend Context
 *
 * Plugins do servidor executam quando o servidor Nitro inicia
 * Útil para: inicializar conexões, configurar hooks, adicionar contexto global
 *
 * Diferença entre server/plugins e /plugins:
 * - server/plugins → Roda no servidor Nitro (backend)
 * - /plugins → Roda na aplicação Vue (frontend)
 */
export default defineNitroPlugin((nitroApp) => {
  console.log('🚀 Servidor Nitro iniciado!')

  // Hook executado antes de cada requisição
  nitroApp.hooks.hook('request', (event) => {
    // Adiciona timestamp a cada request
    event.context.requestTime = Date.now()
  })

  // Hook executado após cada resposta
  nitroApp.hooks.hook('afterResponse', (event) => {
    const duration = Date.now() - (event.context.requestTime || 0)

    // Log apenas em desenvolvimento
    if (process.dev) {
      console.log(`⏱️  Request took ${duration}ms`)
    }
  })

  // Hook executado quando há erro
  nitroApp.hooks.hook('error', (error) => {
    console.error('❌ Server error:', error)

    // Aqui você poderia enviar para um serviço de monitoramento
    // Sentry.captureException(error)
  })

  console.log('✅ Server plugins carregados com sucesso!')
})
