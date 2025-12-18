/**
 * Plugin client-side para gerenciar localStorage e sessionStorage
 * O sufixo .client.ts garante que só roda no navegador
 * 
 * Uso nos componentes:
 * const { $storage } = useNuxtApp()
 * $storage.set('user-preferences', { theme: 'dark' })
 * const prefs = $storage.get('user-preferences')
 */
export default defineNuxtPlugin(() => {
  const storage = {
    /**
     * Salva dados no localStorage com suporte a objetos
     */
    set<T>(key: string, value: T, useSession = false): void {
      try {
        const storageType = useSession ? sessionStorage : localStorage
        const serializedValue = JSON.stringify(value)
        storageType.setItem(key, serializedValue)
      } catch (error) {
        console.error(`Erro ao salvar no storage [${key}]:`, error)
      }
    },

    /**
     * Recupera dados do localStorage
     */
    get<T>(key: string, useSession = false): T | null {
      try {
        const storageType = useSession ? sessionStorage : localStorage
        const item = storageType.getItem(key)
        return item ? JSON.parse(item) : null
      } catch (error) {
        console.error(`Erro ao recuperar do storage [${key}]:`, error)
        return null
      }
    },

    /**
     * Remove item do storage
     */
    remove(key: string, useSession = false): void {
      try {
        const storageType = useSession ? sessionStorage : localStorage
        storageType.removeItem(key)
      } catch (error) {
        console.error(`Erro ao remover do storage [${key}]:`, error)
      }
    },

    /**
     * Limpa todo o storage
     */
    clear(useSession = false): void {
      try {
        const storageType = useSession ? sessionStorage : localStorage
        storageType.clear()
      } catch (error) {
        console.error('Erro ao limpar storage:', error)
      }
    },

    /**
     * Verifica se uma chave existe
     */
    has(key: string, useSession = false): boolean {
      const storageType = useSession ? sessionStorage : localStorage
      return storageType.getItem(key) !== null
    },
  }

  return {
    provide: {
      storage,
    },
  }
})

