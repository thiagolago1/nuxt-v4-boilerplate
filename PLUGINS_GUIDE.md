# 📦 Guia de Plugins - Nuxt 4 Boilerplate

## ✅ Plugins Criados

Este projeto agora inclui **4 plugins personalizados** que demonstram diferentes casos de uso no Nuxt.

---

## 📁 Estrutura de Arquivos

```
plugins/
├── currency.ts              # 💰 Formatação de moeda (universal)
├── storage.client.ts        # 💾 LocalStorage/SessionStorage (client-only)
├── api-interceptor.ts       # 🌐 Interceptadores de API (universal)
├── toast.client.ts          # 🔔 Sistema de notificações (client-only)
└── README.md               # 📖 Documentação completa

components/
└── PluginsExample.vue      # 🎨 Componente de demonstração

pages/
└── plugins-demo.vue        # 📄 Página de testes
```

---

## 🎯 Plugins Disponíveis

### 1. 💰 Currency Plugin

**Arquivo:** `plugins/currency.ts`

Formata valores monetários com suporte a múltiplas moedas e locales.

```typescript
const { $formatCurrency } = useNuxtApp()

$formatCurrency(1234.56, 'USD')  // "$1,234.56"
$formatCurrency(1234.56, 'BRL')  // "R$ 1.234,56"
$formatCurrency(1234.56, 'EUR')  // "€1,234.56"
```

**Características:**
- ✅ Usa API nativa `Intl.NumberFormat`
- ✅ Auto-detecta locale baseado na moeda
- ✅ Suporta qualquer código de moeda ISO
- ✅ Tratamento de erros robusto

---

### 2. 💾 Storage Plugin

**Arquivo:** `plugins/storage.client.ts` *(client-only)*

Gerencia localStorage e sessionStorage com serialização automática de objetos.

```typescript
const { $storage } = useNuxtApp()

// Salvar objeto
$storage.set('preferences', { theme: 'dark', lang: 'pt' })

// Recuperar
const prefs = $storage.get('preferences')

// SessionStorage
$storage.set('temp-data', 'value', true)
```

**Características:**
- ✅ Serialização/deserialização automática JSON
- ✅ Suporte a TypeScript com genéricos
- ✅ Métodos utilitários (has, clear, remove)
- ✅ Tratamento de erros
- ✅ Suporte a localStorage e sessionStorage

---

### 3. 🌐 API Interceptor Plugin

**Arquivo:** `plugins/api-interceptor.ts`

Configura interceptadores para todas as chamadas de API.

```typescript
const { $api } = useNuxtApp()

// Requisição com headers automáticos
const users = await $api('/api/users')

// POST
const newUser = await $api('/api/users', {
  method: 'POST',
  body: { name: 'João' }
})
```

**Características:**
- ✅ Adiciona token de autenticação automaticamente
- ✅ Headers padrão (Content-Type, Accept)
- ✅ Log de requisições em desenvolvimento
- ✅ Tratamento automático de erros HTTP
- ✅ Redirecionamento em caso de 401
- ✅ Integração com Pinia store

**Tratamento de Erros:**
- `401` → Limpa autenticação + redireciona para login
- `403` → Log de acesso negado
- `404` → Log de recurso não encontrado
- `500+` → Log de erro no servidor

---

### 4. 🔔 Toast Plugin

**Arquivo:** `plugins/toast.client.ts` *(client-only)*

Sistema de notificações toast sem dependências externas.

```typescript
const { $toast } = useNuxtApp()

$toast.success('Operação realizada!')
$toast.error('Algo deu errado!')
$toast.info('Informação importante')
$toast.warning('Atenção!')
```

**Características:**
- ✅ Sem dependências externas (CSS vanilla)
- ✅ 4 tipos: success, error, info, warning
- ✅ Auto-remove após 5 segundos
- ✅ Clique para fechar
- ✅ Animações suaves (slide-in)
- ✅ Empilhamento automático
- ✅ Posicionamento fixo (top-right)

---

## 🚀 Como Testar

### Opção 1: Página de Demonstração

Acesse a página de demonstração interativa:

```bash
npm run dev
```

Navegue para: **http://localhost:3000/plugins-demo**

### Opção 2: Use em Qualquer Componente

```vue
<template>
  <div>
    <p>{{ formattedPrice }}</p>
    <button @click="saveData">Salvar</button>
  </div>
</template>

<script setup lang="ts">
const { $formatCurrency, $storage, $toast, $api } = useNuxtApp()

// Formatar moeda
const formattedPrice = $formatCurrency(99.99, 'BRL')

// Salvar dados
const saveData = () => {
  $storage.set('user-data', { name: 'João' })
  $toast.success('Dados salvos!')
}

// Chamar API
const fetchData = async () => {
  const data = await $api('/api/hello')
  console.log(data)
}
</script>
```

---

## 📖 Documentação Completa

Para mais detalhes, exemplos e guia de criação de plugins, consulte:

📄 **`plugins/README.md`**

---

## 🎓 Conceitos do Nuxt

### Plugin vs Composable

| Plugin | Composable |
|--------|------------|
| Executa na inicialização | Executa quando chamado |
| Disponível via `useNuxtApp()` | Auto-importado |
| Ideal para integrações globais | Ideal para lógica reutilizável |
| Exemplo: Axios, Dayjs | Exemplo: useApi, useFetch |

### Sufixos de Arquivo

- `.ts` → Roda em **ambos** (cliente + servidor)
- `.client.ts` → Roda apenas no **cliente** (navegador)
- `.server.ts` → Roda apenas no **servidor** (Node.js)

---

## 🔗 Links Úteis

- [Documentação de Plugins do Nuxt](https://nuxt.com/docs/guide/directory-structure/plugins)
- [API defineNuxtPlugin](https://nuxt.com/docs/api/utils/define-nuxt-plugin)
- [Guia de Auto-imports](https://nuxt.com/docs/guide/concepts/auto-imports)

---

## 💡 Próximos Passos

Explore a criação de seus próprios plugins:

1. **Analytics Plugin** - Integrar Google Analytics/Plausible
2. **Auth Plugin** - Configurar autenticação JWT
3. **Dayjs Plugin** - Adicionar biblioteca de datas
4. **Firebase Plugin** - Integrar Firebase SDK
5. **Socket.io Plugin** - WebSockets em tempo real

---

**Criado em:** 15/12/2024  
**Compatível com:** Nuxt 4.x  
**TypeScript:** ✅ Full Support

