/**
 * Plugin para formatar valores monetários
 * 
 * Uso nos componentes:
 * const { $formatCurrency } = useNuxtApp()
 * $formatCurrency(1234.56, 'USD') // "$1,234.56"
 * $formatCurrency(1234.56, 'BRL') // "R$ 1.234,56"
 */
export default defineNuxtPlugin(() => {
  const formatCurrency = (
    value: number,
    currency: string = 'USD',
    locale?: string
  ): string => {
    // Auto-detecta o locale baseado na currency se não for fornecido
    const defaultLocale = currency === 'BRL' ? 'pt-BR' : 'en-US'
    const selectedLocale = locale || defaultLocale

    try {
      return new Intl.NumberFormat(selectedLocale, {
        style: 'currency',
        currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value)
    } catch (error) {
      console.error('Erro ao formatar moeda:', error)
      return `${currency} ${value.toFixed(2)}`
    }
  }

  return {
    provide: {
      formatCurrency,
    },
  }
})

