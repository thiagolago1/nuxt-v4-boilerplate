# 🗄️ Server Directory - Guia Completo

Este diretório contém todo o código do lado do servidor (backend) do Nuxt, powered by **Nitro**.

## 📁 Estrutura Completa

```
server/
├── api/                    # 📡 Endpoints de API (retornam JSON)
│   ├── hello.ts           # GET /api/hello
│   ├── users/
│   │   ├── index.ts       # GET /api/users
│   │   ├── [id].ts        # GET /api/users/:id
│   │   └── create.post.ts # POST /api/users/create
│   └── protected/
│       └── profile.ts     # GET /api/protected/profile (requer auth)
│
├── routes/                # 🛣️ Rotas customizadas (qualquer formato)
│   ├── sitemap.xml.ts    # GET /sitemap.xml
│   ├── robots.txt.ts     # GET /robots.txt
│   └── health.ts         # GET /health
│
├── middleware/            # 🛡️ Middleware do servidor
│   ├── cors.ts           # CORS headers (roda em TODAS as rotas)
│   ├── logging.ts        # Request logging
│   └── auth.ts           # Validação de JWT
│
├── plugins/               # 🔌 Plugins do servidor (inicialização)
│   ├── extend-context.ts # Adiciona hooks globais
│   └── database.ts       # Inicializa conexão com DB
│
└── utils/                 # 🛠️ Utilitários (auto-importados)
    ├── db.ts             # Funções de banco de dados
    ├── jwt.ts            # Geração/validação de tokens
    └── validation.ts     # Validações reutilizáveis
```

---

## 🎯 Quando Usar Cada Diretório

### 1. 📡 `server/api/`

**Use para:** Endpoints de API que retornam JSON

**Exemplo:**
```typescript
// server/api/users/[id].ts
export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const user = await db.findUserById(id)
  return { data: user }
})
```

**Nomenclatura:**
- `users.ts` → GET `/api/users`
- `users.post.ts` → POST `/api/users`
- `users/[id].ts` → GET `/api/users/:id`
- `users/[id].delete.ts` → DELETE `/api/users/:id`

---

### 2. 🛣️ `server/routes/`

**Use para:** Rotas que retornam formatos não-JSON (XML, TXT, HTML, etc)

**Exemplo:**
```typescript
// server/routes/sitemap.xml.ts
export default defineEventHandler((event) => {
  setHeader(event, 'Content-Type', 'application/xml')
  return '<?xml version="1.0"?><urlset>...</urlset>'
})
```

**Casos de uso:**
- ✅ Sitemap XML
- ✅ Robots.txt
- ✅ RSS Feeds
- ✅ Health checks
- ✅ Webhooks
- ✅ SSR customizado

**URLs geradas:**
- `server/routes/sitemap.xml.ts` → `/sitemap.xml`
- `server/routes/robots.txt.ts` → `/robots.txt`
- `server/routes/health.ts` → `/health`

---

### 3. 🛡️ `server/middleware/`

**Use para:** Lógica que executa ANTES de qualquer rota do servidor

**Características:**
- ⚡ Roda em TODAS as requisições (api + routes)
- 🔄 Executa na ordem alfabética dos arquivos
- 🎯 Ideal para: CORS, logging, rate limiting, autenticação

**Exemplo:**
```typescript
// server/middleware/cors.ts
export default defineEventHandler((event) => {
  setHeaders(event, {
    'Access-Control-Allow-Origin': '*'
  })
})
```

**⚠️ Diferença importante:**
- `/middleware/auth.ts` → Middleware de **páginas** (navegação)
- `server/middleware/auth.ts` → Middleware de **servidor** (APIs)

---

### 4. 🔌 `server/plugins/`

**Use para:** Código que executa quando o servidor Nitro INICIA

**Características:**
- 🚀 Executa uma única vez (startup)
- 🎯 Ideal para: conexões de DB, configuração de hooks, inicialização

**Exemplo:**
```typescript
// server/plugins/database.ts
export default defineNitroPlugin(async (nitroApp) => {
  console.log('🗄️ Conectando ao banco...')
  await prisma.$connect()
  
  nitroApp.hooks.hook('close', async () => {
    await prisma.$disconnect()
  })
})
```

**Casos de uso:**
- ✅ Conectar ao banco de dados
- ✅ Configurar hooks globais
- ✅ Inicializar cache (Redis)
- ✅ Configurar serviços externos (AWS, etc)

**⚠️ Diferença importante:**
- `/plugins/` → Roda no **cliente Vue** (frontend)
- `server/plugins/` → Roda no **servidor Nitro** (backend)

---

### 5. 🛠️ `server/utils/`

**Use para:** Funções reutilizáveis do servidor (auto-importadas!)

**Características:**
- 📦 Auto-importadas em qualquer arquivo `server/`
- 🎯 Ideal para: lógica de negócio, validações, helpers

**Exemplo:**
```typescript
// server/utils/db.ts
export const db = {
  findUser: async (id: string) => { /* ... */ }
}

// server/api/users/[id].ts
export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const user = await db.findUser(id) // ✅ Auto-importado!
  return { data: user }
})
```

**Casos de uso:**
- ✅ Funções de banco de dados
- ✅ Validações
- ✅ JWT helpers
- ✅ Formatação de dados
- ✅ Integrações externas

---

## 🔄 Fluxo de Execução

```
Requisição HTTP
    ↓
[1] server/plugins/         (inicialização - apenas no startup)
    ↓
[2] server/middleware/      (CORS, logging, auth)
    ↓
[3] server/api/ ou routes/  (handler da rota)
    ↓
    └→ usa server/utils/    (funções auxiliares)
    ↓
Resposta HTTP
```

---

## 📝 Exemplos Práticos

### Exemplo 1: API Protegida

```typescript
// server/middleware/auth.ts
export default defineEventHandler((event) => {
  if (event.path.startsWith('/api/protected')) {
    const token = getHeader(event, 'authorization')
    if (!token) throw createError({ statusCode: 401 })
    event.context.user = verifyToken(token)
  }
})

// server/api/protected/profile.ts
export default defineEventHandler((event) => {
  const user = event.context.user // ✅ Adicionado pelo middleware
  return { data: user }
})
```

### Exemplo 2: Validação com Utils

```typescript
// server/utils/validation.ts
export function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// server/api/users/create.post.ts
export default defineEventHandler(async (event) => {
  const { email } = await readBody(event)
  
  if (!validateEmail(email)) { // ✅ Auto-importado
    throw createError({ statusCode: 400 })
  }
  
  return { success: true }
})
```

### Exemplo 3: Plugin de Banco

```typescript
// server/plugins/database.ts
export default defineNitroPlugin(async (nitroApp) => {
  await prisma.$connect()
  console.log('✅ DB conectado')
  
  nitroApp.hooks.hook('close', async () => {
    await prisma.$disconnect()
  })
})
```

---

## 🚀 Como Testar

### 1. Testar APIs

```bash
# API normal
curl http://localhost:3000/api/hello

# API protegida
curl -H "Authorization: Bearer token123" \
     http://localhost:3000/api/protected/profile

# POST
curl -X POST http://localhost:3000/api/users/create \
     -H "Content-Type: application/json" \
     -d '{"name":"João","email":"joao@example.com"}'
```

### 2. Testar Routes

```bash
# Sitemap
curl http://localhost:3000/sitemap.xml

# Robots
curl http://localhost:3000/robots.txt

# Health check
curl http://localhost:3000/health
```

---

## 📊 Resumo Visual

| Diretório | Quando Usar | Auto-importado | Executa |
|-----------|-------------|----------------|---------|
| `api/` | Endpoints JSON | ❌ | Por requisição |
| `routes/` | Qualquer formato | ❌ | Por requisição |
| `middleware/` | Lógica pré-rota | ❌ | Toda requisição |
| `plugins/` | Inicialização | ❌ | No startup |
| `utils/` | Funções auxiliares | ✅ | Quando chamado |

---

## 🔗 Links Úteis

- [Nitro Server Engine](https://nitro.unjs.io/)
- [Server Routes](https://nuxt.com/docs/guide/directory-structure/server)
- [Server Middleware](https://nitro.unjs.io/guide/middleware)
- [Server Plugins](https://nitro.unjs.io/guide/plugins)
- [H3 Event Handlers](https://h3.unjs.io/)

---

## 💡 Dicas

1. **Performance:** Utils são auto-importados apenas onde são usados
2. **Ordem:** Middleware executa em ordem alfabética
3. **Contexto:** Use `event.context` para passar dados entre middleware e rotas
4. **Tipagem:** Todas as funções são type-safe com TypeScript
5. **Hot Reload:** Mudanças em `server/` recarregam automaticamente

---

**Criado em:** 15/12/2024  
**Engine:** Nitro (by UnJS)  
**Framework:** Nuxt 4

