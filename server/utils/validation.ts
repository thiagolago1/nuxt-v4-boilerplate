/**
 * Server Utils: Validation
 * 
 * Funções de validação reutilizáveis para o servidor
 */

export interface ValidationError {
  field: string
  message: string
}

/**
 * Valida dados de criação de usuário
 */
export function validateUserInput(data: any): ValidationError[] {
  const errors: ValidationError[] = []

  // Valida nome
  if (!data.name || typeof data.name !== 'string') {
    errors.push({ field: 'name', message: 'Nome é obrigatório' })
  } else if (data.name.length < 2) {
    errors.push({ field: 'name', message: 'Nome deve ter pelo menos 2 caracteres' })
  }

  // Valida email
  if (!data.email || typeof data.email !== 'string') {
    errors.push({ field: 'email', message: 'Email é obrigatório' })
  } else if (!isValidEmail(data.email)) {
    errors.push({ field: 'email', message: 'Email inválido' })
  }

  return errors
}

/**
 * Lança erro se houver validações falhas
 */
export function throwIfValidationFails(errors: ValidationError[]) {
  if (errors.length > 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Validation failed',
      data: { errors },
    })
  }
}

/**
 * Sanitiza string para prevenir XSS
 */
export function sanitizeString(str: string): string {
  return str
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .trim()
}

