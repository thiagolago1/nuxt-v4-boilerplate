/**
 * Server Middleware: CORS
 * 
 * Middleware executado ANTES de qualquer rota do servidor (API ou routes)
 * Útil para: CORS, logging, rate limiting, validação de headers
 * 
 * Este middleware adiciona headers CORS a todas as respostas
 */
export default defineEventHandler((event) => {
  // Define headers CORS
  setHeaders(event, {
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
    'Access-Control-Allow-Origin': '*', // Em produção, especifique domínios permitidos
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
  })

  // Responde OPTIONS requests (preflight)
  if (event.method === 'OPTIONS') {
    setResponseStatus(event, 204)
    return ''
  }
})

