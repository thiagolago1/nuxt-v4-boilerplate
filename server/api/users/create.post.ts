/**
 * API: Create User
 * 
 * Demonstra uso dos utils de validação e banco de dados
 * Método: POST
 */
export default defineEventHandler(async (event) => {
  // Lê o body da requisição
  const body = await readBody(event)

  // Valida os dados usando o util de validação
  const validationErrors = validateUserInput(body)
  throwIfValidationFails(validationErrors)

  // Sanitiza os dados
  const sanitizedData = {
    name: sanitizeString(body.name),
    email: body.email.toLowerCase().trim(),
  }

  // Verifica se o email já existe
  const existingUser = await db.findUserByEmail(sanitizedData.email)
  if (existingUser) {
    throw createError({
      statusCode: 409,
      statusMessage: 'Email já cadastrado',
    })
  }

  // Cria o usuário usando o util db
  const newUser = await db.createUser(sanitizedData)

  // Gera token JWT
  const token = generateToken({
    userId: newUser.id,
    email: newUser.email,
  })

  return {
    success: true,
    message: 'Usuário criado com sucesso',
    data: {
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
      },
      token,
    },
  }
})

