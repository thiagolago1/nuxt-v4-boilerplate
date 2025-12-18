# 📦 Plugins do Nuxt

Este diretório contém plugins personalizados que estendem a funcionalidade do aplicativo Nuxt.

## 🎯 O que são Plugins?

Plugins no Nuxt são funções que executam antes da aplicação inicializar. Eles permitem:
- Adicionar funcionalidades globais
- Integrar bibliotecas externas
- Criar helpers reutilizáveis
- Configurar interceptadores e middleware

## 📁 Plugins Disponíveis

### 1. 💰 Currency Plugin (`currency.ts`)

Formata valores monetários usando a API `Intl.NumberFormat`.

**Uso:**
```typescript
const { $formatCurrency } = useNuxtApp()

$formatCurrency(1234.56, 'USD')  // "$1,234.56"
$formatCurrency(1234.56, 'BRL')  // "R$ 1.234,56"
$formatCurrency(1234.56, 'EUR')  // "€1,234.56"
```

**Parâmetros:**
- `value: number` - Valor a ser formatado
- `currency: string` - Código da moeda (USD, BRL, EUR, etc.)
- `locale?: string` - Locale opcional (auto-detectado se não fornecido)

---

### 2. 💾 Storage Plugin (`storage.client.ts`)

Gerencia `localStorage` e `sessionStorage` com suporte a objetos complexos.

> ⚠️ **Client-side only** - Este plugin só roda no navegador (sufixo `.client.ts`)

**Uso:**
```typescript
const { $storage } = useNuxtApp()

// Salvar
$storage.set('user-preferences', { theme: 'dark', lang: 'pt' })

// Carregar
const prefs = $storage.get('user-preferences')

// Remover
$storage.remove('user-preferences')

// Verificar existência
if ($storage.has('token')) { /* ... */ }

// Limpar tudo
$storage.clear()

// Usar sessionStorage
$storage.set('temp-data', 'value', true) // 3º parâmetro = useSession
```

**Métodos:**
- `set<T>(key, value, useSession?)` - Salva dados
- `get<T>(key, useSession?)` - Recupera dados
- `remove(key, useSession?)` - Remove item
- `clear(useSession?)` - Limpa tudo
- `has(key, useSession?)` - Verifica existência

---

### 3. 🌐 API Interceptor Plugin (`api-interceptor.ts`)

Configura interceptadores para todas as chamadas de API usando `$fetch`.

**Funcionalidades:**
- ✅ Adiciona token de autenticação automaticamente
- ✅ Define headers padrão
- ✅ Log de requisições em desenvolvimento
- ✅ Tratamento automático de erros (401, 403, 404, 500+)
- ✅ Redirecionamento automático para login em caso de 401

**Uso:**
```typescript
const { $api } = useNuxtApp()

// Faz requisição com interceptadores automáticos
const users = await $api('/api/users')

// POST com body
const newUser = await $api('/api/users', {
  method: 'POST',
  body: { name: 'João' }
})

// O plugin adiciona automaticamente:
// - Authorization: Bearer {token}
// - Content-Type: application/json
// - Tratamento de erros
```

**Tratamento de Erros:**
- `401` - Limpa autenticação e redireciona para login
- `403` - Log de acesso negado
- `404` - Log de recurso não encontrado
- `500+` - Log de erro no servidor

---

### 4. 🔔 Toast Plugin (`toast.client.ts`)

Sistema simples de notificações toast sem dependências externas.

> ⚠️ **Client-side only** - Este plugin só roda no navegador

**Uso:**
```typescript
const { $toast } = useNuxtApp()

$toast.success('Operação realizada com sucesso!')
$toast.error('Algo deu errado!')
$toast.info('Informação importante')
$toast.warning('Atenção!')
```

**Características:**
- ✅ Sem dependências externas
- ✅ Auto-remove após 5 segundos
- ✅ Clique para fechar
- ✅ Animações suaves
- ✅ Cores baseadas no tipo
- ✅ Empilhamento automático

---

## 🔧 Como Criar Novos Plugins

### Plugin Básico

```typescript
// plugins/my-plugin.ts
export default defineNuxtPlugin(() => {
  return {
    provide: {
      myFunction: (param: string) => {
        return `Hello ${param}!`
      }
    }
  }
})
```

### Plugin Client-Side Only

```typescript
// plugins/my-plugin.client.ts
export default defineNuxtPlugin(() => {
  // Só executa no navegador
  return {
    provide: {
      getBrowserInfo: () => navigator.userAgent
    }
  }
})
```

### Plugin Server-Side Only

```typescript
// plugins/my-plugin.server.ts
export default defineNuxtPlugin(() => {
  // Só executa no servidor
  return {
    provide: {
      getServerInfo: () => process.env.NODE_ENV
    }
  }
})
```

### Plugin com Dependências

```typescript
// plugins/dayjs.ts
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'

export default defineNuxtPlugin(() => {
  dayjs.extend(relativeTime)
  
  return {
    provide: {
      dayjs
    }
  }
})
```

---

## 📝 Convenções de Nomenclatura

- `plugin-name.ts` - Roda em ambos (cliente e servidor)
- `plugin-name.client.ts` - Roda apenas no cliente
- `plugin-name.server.ts` - Roda apenas no servidor

---

## 🧪 Testando os Plugins

Veja o componente `PluginsExample.vue` para exemplos de uso de todos os plugins.

Para adicionar o exemplo à sua aplicação:

```vue
<template>
  <PluginsExample />
</template>
```

---

## 🔗 Links Úteis

- [Documentação oficial de Plugins do Nuxt](https://nuxt.com/docs/guide/directory-structure/plugins)
- [API de Plugins](https://nuxt.com/docs/api/utils/define-nuxt-plugin)
- [Composables vs Plugins](https://nuxt.com/docs/guide/concepts/auto-imports#composables-vs-plugins)

---

## 💡 Dicas

1. **Use Plugins para:** Funcionalidades globais, integração de bibliotecas
2. **Use Composables para:** Lógica de negócio reutilizável
3. **Plugins client-side:** Use para APIs do navegador (localStorage, window, etc.)
4. **Plugins server-side:** Use para funcionalidades do Node.js
5. **Auto-import:** Plugins são carregados automaticamente pelo Nuxt

