/**
 * Plugin simples de notificações toast (client-side)
 * 
 * Uso nos componentes:
 * const { $toast } = useNuxtApp()
 * $toast.success('Operação realizada com sucesso!')
 * $toast.error('Algo deu errado!')
 * $toast.info('Informação importante')
 * $toast.warning('Atenção!')
 */
export default defineNuxtPlugin(() => {
  const showToast = (message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info') => {
    // Verifica se já existe o container de toasts
    let container = document.getElementById('toast-container')
    
    if (!container) {
      container = document.createElement('div')
      container.id = 'toast-container'
      container.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        gap: 10px;
      `
      document.body.appendChild(container)
    }

    // Cores baseadas no tipo
    const colors = {
      success: { bg: '#10b981', icon: '✓' },
      error: { bg: '#ef4444', icon: '✕' },
      info: { bg: '#3b82f6', icon: 'ℹ' },
      warning: { bg: '#f59e0b', icon: '⚠' },
    }

    // Cria o elemento do toast
    const toast = document.createElement('div')
    const { bg, icon } = colors[type]
    
    toast.style.cssText = `
      background: ${bg};
      color: white;
      padding: 16px 20px;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      min-width: 300px;
      max-width: 400px;
      display: flex;
      align-items: center;
      gap: 12px;
      animation: slideIn 0.3s ease-out;
      cursor: pointer;
      transition: opacity 0.3s;
    `

    toast.innerHTML = `
      <span style="font-size: 20px; font-weight: bold;">${icon}</span>
      <span style="flex: 1;">${message}</span>
    `

    // Adiciona animação CSS
    if (!document.getElementById('toast-styles')) {
      const style = document.createElement('style')
      style.id = 'toast-styles'
      style.textContent = `
        @keyframes slideIn {
          from {
            transform: translateX(400px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `
      document.head.appendChild(style)
    }

    // Remove ao clicar
    toast.onclick = () => {
      toast.style.opacity = '0'
      setTimeout(() => toast.remove(), 300)
    }

    // Adiciona ao container
    container.appendChild(toast)

    // Remove automaticamente após 5 segundos
    setTimeout(() => {
      if (toast.parentElement) {
        toast.style.opacity = '0'
        setTimeout(() => toast.remove(), 300)
      }
    }, 5000)
  }

  const toast = {
    success: (message: string) => showToast(message, 'success'),
    error: (message: string) => showToast(message, 'error'),
    info: (message: string) => showToast(message, 'info'),
    warning: (message: string) => showToast(message, 'warning'),
  }

  return {
    provide: {
      toast,
    },
  }
})

