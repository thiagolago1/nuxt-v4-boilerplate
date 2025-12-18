/**
 * Server Utils: JWT
 *
 * Utilitários para trabalhar com JSON Web Tokens
 * Em produção, use uma biblioteca como 'jsonwebtoken' ou 'jose'
 */

export interface JwtPayload {
  userId: string
  email: string
  iat?: number // issued at
  exp?: number // expiration
}

/**
 * Gera um token JWT (versão simplificada)
 * Em produção, use uma biblioteca real
 */
export function generateToken(payload: JwtPayload): string {
  const config = useRuntimeConfig()
  const secret = config.apiSecret || 'your-secret-key'

  // Adiciona timestamp de criação e expiração
  const fullPayload = {
    ...payload,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24, // 24 horas
  }

  // Em produção, use jwt.sign() de uma biblioteca
  const token = Buffer.from(JSON.stringify(fullPayload)).toString('base64')
  return `${token}.${secret}` // Simplificado para exemplo
}

/**
 * Verifica e decodifica um token JWT
 */
export function verifyToken(token: string): JwtPayload {
  const config = useRuntimeConfig()
  const secret = config.apiSecret || 'your-secret-key'

  try {
    // Remove o secret do final
    const [encodedPayload, tokenSecret] = token.split('.')

    if (!encodedPayload || !tokenSecret) {
      throw new Error('Invalid token format')
    }

    if (tokenSecret !== secret) {
      throw new Error('Invalid token signature')
    }

    // Decodifica o payload
    const payload = JSON.parse(
      Buffer.from(encodedPayload, 'base64').toString('utf-8')
    ) as JwtPayload

    // Verifica expiração
    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
      throw new Error('Token expired')
    }

    return payload
  } catch (error) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid or expired token',
    })
  }
}

/**
 * Extrai token do header Authorization
 */
export function extractTokenFromHeader(event: any): string | null {
  const authHeader = getHeader(event, 'authorization')

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null
  }

  return authHeader.split(' ')[1] || null
}
