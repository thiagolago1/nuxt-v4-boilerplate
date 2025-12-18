/**
 * Server Middleware: Autenticação
 * 
 * Valida token JWT em rotas protegidas do servidor
 * Não confundir com middleware de páginas (que fica em /middleware)
 */
export default defineEventHandler((event) => {
  // Lista de rotas públicas (não precisam de autenticação)
  const publicRoutes = ['/api/hello', '/api/auth/login', '/api/auth/register']
  
  // Se a rota for pública, não valida
  if (publicRoutes.some(route => event.path.startsWith(route))) {
    return
  }

  // Se a rota não começar com /api/protected, também permite
  if (!event.path.startsWith('/api/protected')) {
    return
  }

  // Valida token de autenticação
  const authHeader = getHeader(event, 'authorization')
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Token de autenticação não fornecido',
    })
  }

  const token = authHeader.split(' ')[1]

  try {
    // Aqui você validaria o JWT
    // const decoded = jwt.verify(token, process.env.JWT_SECRET)
    // event.context.user = decoded
    
    // Por enquanto, apenas simula validação
    if (token === 'invalid-token') {
      throw new Error('Token inválido')
    }

    // Adiciona informações do usuário ao contexto
    event.context.auth = {
      userId: '123',
      username: 'user@example.com',
    }
  } catch (error) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Token inválido ou expirado',
    })
  }
})

