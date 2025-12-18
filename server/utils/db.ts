/**
 * Server Utils: Database
 *
 * Utilitários do servidor são funções auxiliares que podem ser usadas
 * em qualquer arquivo do diretório /server
 *
 * Auto-importados! Não precisa importar manualmente.
 */

// Interface de exemplo para usuário
export interface DbUser {
  id: string
  name: string
  email: string
  createdAt: Date
}

// Simula uma conexão com banco de dados
class Database {
  private users: DbUser[] = [
    {
      id: '1',
      name: 'João Silva',
      email: 'joao@example.com',
      createdAt: new Date('2024-01-01'),
    },
    {
      id: '2',
      name: 'Maria Santos',
      email: 'maria@example.com',
      createdAt: new Date('2024-01-15'),
    },
  ]

  async findUserById(id: string): Promise<DbUser | null> {
    return this.users.find((user) => user.id === id) || null
  }

  async findUserByEmail(email: string): Promise<DbUser | null> {
    return this.users.find((user) => user.email === email) || null
  }

  async getAllUsers(): Promise<DbUser[]> {
    return this.users
  }

  async createUser(data: Omit<DbUser, 'id' | 'createdAt'>): Promise<DbUser> {
    const newUser: DbUser = {
      id: String(this.users.length + 1),
      ...data,
      createdAt: new Date(),
    }
    this.users.push(newUser)
    return newUser
  }

  async updateUser(id: string, data: Partial<DbUser>): Promise<DbUser | null> {
    const index = this.users.findIndex((user) => user.id === id)
    if (index === -1) return null

    const currentUser = this.users[index]
    if (!currentUser) return null

    const updatedUser: DbUser = {
      id: currentUser.id,
      name: data.name ?? currentUser.name,
      email: data.email ?? currentUser.email,
      createdAt: currentUser.createdAt,
    }
    this.users[index] = updatedUser
    return this.users[index]
  }

  async deleteUser(id: string): Promise<boolean> {
    const index = this.users.findIndex((user) => user.id === id)
    if (index === -1) return false

    this.users.splice(index, 1)
    return true
  }
}

// Exporta instância singleton
export const db = new Database()

// Função utilitária para validar email
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}
