/**
 * Server Middleware: Logging
 * 
 * Loga todas as requisições do servidor
 * Útil para debugging e monitoramento
 */
export default defineEventHandler((event) => {
  const method = event.method
  const url = event.path
  const timestamp = new Date().toISOString()

  // Log da requisição
  console.log(`[${timestamp}] ${method} ${url}`)

  // Você pode adicionar mais informações:
  // - IP do cliente
  // - User-agent
  // - Tempo de resposta
  // - Status code

  // Captura o tempo de início
  const startTime = Date.now()

  // Hook que executa após a resposta
  event.node.res.on('finish', () => {
    const duration = Date.now() - startTime
    const status = event.node.res.statusCode
    
    console.log(`[${timestamp}] ${method} ${url} - ${status} (${duration}ms)`)
  })
})

