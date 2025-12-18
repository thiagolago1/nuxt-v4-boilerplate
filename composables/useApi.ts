/**
 * Custom composable for API calls
 * Provides a consistent interface for making HTTP requests
 */
export const useApi = () => {
  const config = useRuntimeConfig()

  const apiFetch = async <T>(
    endpoint: string,
    options: RequestInit = {},
  ): Promise<T> => {
    const url = `${config.public.apiBase}${endpoint}`

    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      })

      if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}`)
      }

      return await response.json()
    }
    catch (error) {
      console.error('API call failed:', error)
      throw error
    }
  }

  return {
    get: <T>(endpoint: string) => apiFetch<T>(endpoint, { method: 'GET' }),
    post: <T>(endpoint: string, data: unknown) =>
      apiFetch<T>(endpoint, {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    put: <T>(endpoint: string, data: unknown) =>
      apiFetch<T>(endpoint, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    delete: <T>(endpoint: string) => apiFetch<T>(endpoint, { method: 'DELETE' }),
  }
}
