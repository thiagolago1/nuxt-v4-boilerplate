/**
 * API Protegida: Profile
 * 
 * Esta rota é protegida pelo middleware server/middleware/auth.ts
 * Só pode ser acessada com token válido
 */
export default defineEventHandler(async (event) => {
  // O middleware de autenticação já validou o token
  // e adicionou as informações ao context
  const auth = event.context.auth

  if (!auth) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Não autenticado',
    })
  }

  // Busca informações do usuário usando o util db
  const user = await db.findUserById(auth.userId)

  if (!user) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Usuário não encontrado',
    })
  }

  return {
    success: true,
    data: {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    },
  }
})

