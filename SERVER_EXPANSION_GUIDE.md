# 🚀 Guia: Expandindo o Diretório Server/

## 📊 Antes vs Depois

### ❌ Estrutura ANTES (Básica)

```
server/
└── api/
    ├── hello.ts
    └── users/
        ├── [id].ts
        └── index.ts
```

**Limitações:**
- ❌ Sem middleware do servidor
- ❌ Sem rotas customizadas (sitemap, robots, etc)
- ❌ Sem plugins de inicialização
- ❌ Sem utilitários reutilizáveis
- ❌ Lógica de negócio dentro das APIs
- ❌ Sem padronização de validação

---

### ✅ Estrutura DEPOIS (Completa)

```
server/
├── api/                          # 📡 Endpoints de API
│   ├── hello.ts
│   ├── users/
│   │   ├── [id].ts
│   │   ├── index.ts
│   │   └── create.post.ts      # ✨ Nova: Criar usuário
│   └── protected/               # ✨ Novo: APIs protegidas
│       └── profile.ts
│
├── routes/                       # ✨ Novo: Rotas customizadas
│   ├── sitemap.xml.ts           # Sitemap dinâmico
│   ├── robots.txt.ts            # Robots.txt
│   └── health.ts                # Health check
│
├── middleware/                   # ✨ Novo: Middleware do servidor
│   ├── cors.ts                  # CORS headers
│   ├── logging.ts               # Request logging
│   └── auth.ts                  # Validação JWT
│
├── plugins/                      # ✨ Novo: Plugins de inicialização
│   ├── extend-context.ts        # Hooks globais
│   └── database.ts              # Conexão com DB
│
└── utils/                        # ✨ Novo: Utilitários (auto-importados)
    ├── db.ts                    # CRUD de banco
    ├── jwt.ts                   # JWT helpers
    └── validation.ts            # Validações
```

**Vantagens:**
- ✅ Middleware reutilizável
- ✅ SEO otimizado (sitemap, robots)
- ✅ Monitoramento (health check)
- ✅ Autenticação centralizada
- ✅ Código limpo e organizado
- ✅ Utilitários auto-importados
- ✅ Inicialização estruturada

---

## 🎯 O Que Cada Parte Faz?

### 1. 📡 `server/api/` - Endpoints de API

**Propósito:** Criar endpoints REST que retornam JSON

**Quando adicionar:**
- ✅ Precisa de CRUD (Create, Read, Update, Delete)
- ✅ Integração com frontend
- ✅ Comunicação com banco de dados
- ✅ Processamento de dados

**Exemplos:**
```
/api/products         → Lista produtos
/api/products/123     → Busca produto por ID
/api/auth/login       → Login de usuário
/api/posts            → Blog posts
```

---

### 2. 🛣️ `server/routes/` - Rotas Customizadas

**Propósito:** Criar rotas que retornam qualquer formato (não apenas JSON)

**Quando adicionar:**
- ✅ Precisa de SEO (sitemap.xml)
- ✅ Webhooks de serviços externos
- ✅ RSS feeds
- ✅ Health checks para load balancers
- ✅ Arquivos dinâmicos (PDF, CSV, etc)

**Exemplos:**
```
/sitemap.xml          → Sitemap para Google
/robots.txt           → Instruções para crawlers
/health               → Status do servidor
/rss.xml              → Feed RSS do blog
/api-docs             → Documentação da API
```

---

### 3. 🛡️ `server/middleware/` - Middleware do Servidor

**Propósito:** Código que executa ANTES de qualquer rota

**Quando adicionar:**
- ✅ Precisa de CORS
- ✅ Quer logar todas as requisições
- ✅ Validar autenticação globalmente
- ✅ Rate limiting
- ✅ Adicionar headers de segurança

**Exemplo de fluxo:**
```
Request → [CORS] → [Logging] → [Auth] → Rota → Response
```

**⚠️ Importante:**
- Executa em ORDEM ALFABÉTICA
- Afeta TODAS as rotas (api + routes)
- Use com cuidado para não afetar performance

---

### 4. 🔌 `server/plugins/` - Plugins de Inicialização

**Propósito:** Código que executa UMA VEZ quando o servidor inicia

**Quando adicionar:**
- ✅ Conectar ao banco de dados
- ✅ Inicializar cache (Redis)
- ✅ Configurar serviços externos (AWS, Stripe)
- ✅ Registrar hooks globais
- ✅ Agendar jobs (cron)

**Exemplo de uso:**
```typescript
// Conexão com Prisma
export default defineNitroPlugin(async () => {
  await prisma.$connect()
  console.log('✅ DB conectado')
})
```

---

### 5. 🛠️ `server/utils/` - Utilitários

**Propósito:** Funções reutilizáveis (auto-importadas!)

**Quando adicionar:**
- ✅ Lógica de negócio compartilhada
- ✅ Validações
- ✅ Formatação de dados
- ✅ Helpers de banco de dados
- ✅ Cálculos complexos

**Vantagem:** Auto-importação!
```typescript
// server/utils/format.ts
export function formatCurrency(value: number) {
  return `$${value.toFixed(2)}`
}

// server/api/products.ts
export default defineEventHandler(() => {
  const price = formatCurrency(99.99) // ✅ Sem import!
  return { price }
})
```

---

## 📈 Quando Expandir Cada Parte?

### Projeto Pequeno (Início)
```
server/
└── api/          ← Comece aqui
```

### Projeto Médio (Crescendo)
```
server/
├── api/          ← APIs CRUD
├── utils/        ← Adicione quando tiver código duplicado
└── middleware/   ← Adicione quando precisar de auth/CORS
```

### Projeto Grande (Maduro)
```
server/
├── api/          ← APIs completas
├── routes/       ← Sitemap, RSS, webhooks
├── middleware/   ← Auth, logging, rate limit
├── plugins/      ← Conexões DB, cache, jobs
└── utils/        ← Biblioteca interna de helpers
```

---

## 🎓 Casos de Uso Reais

### Caso 1: E-commerce

```
server/
├── api/
│   ├── products/
│   ├── cart/
│   ├── orders/
│   └── payments/
├── routes/
│   └── sitemap.xml.ts        # SEO
├── middleware/
│   ├── cors.ts               # API pública
│   └── rate-limit.ts         # Prevenir abuse
├── plugins/
│   ├── stripe.ts             # Pagamentos
│   └── email.ts              # Notificações
└── utils/
    ├── inventory.ts          # Estoque
    ├── pricing.ts            # Cálculos
    └── shipping.ts           # Frete
```

### Caso 2: Blog/CMS

```
server/
├── api/
│   ├── posts/
│   ├── comments/
│   └── authors/
├── routes/
│   ├── sitemap.xml.ts        # SEO
│   ├── rss.xml.ts            # Feed RSS
│   └── robots.txt.ts         # Crawlers
├── middleware/
│   └── analytics.ts          # Métricas
├── plugins/
│   └── markdown.ts           # Parser
└── utils/
    ├── slug.ts               # URLs amigáveis
    └── seo.ts                # Meta tags
```

### Caso 3: SaaS

```
server/
├── api/
│   ├── auth/
│   ├── teams/
│   ├── billing/
│   └── analytics/
├── routes/
│   ├── health.ts             # Monitoring
│   └── webhooks/
│       ├── stripe.ts         # Pagamentos
│       └── slack.ts          # Integrações
├── middleware/
│   ├── auth.ts               # JWT
│   ├── rate-limit.ts         # Rate limiting
│   └── tenant.ts             # Multi-tenant
├── plugins/
│   ├── database.ts           # Prisma
│   ├── cache.ts              # Redis
│   └── queue.ts              # Background jobs
└── utils/
    ├── permissions.ts        # RBAC
    ├── subscription.ts       # Planos
    └── metrics.ts            # Analytics
```

---

## 🚦 Checklist: Quando Adicionar Cada Parte?

### Adicione `server/middleware/` quando:
- [ ] Precisa de CORS
- [ ] Quer logar requisições
- [ ] Precisa validar autenticação
- [ ] Quer adicionar rate limiting
- [ ] Precisa de headers de segurança

### Adicione `server/routes/` quando:
- [ ] Precisa de sitemap.xml
- [ ] Quer robots.txt customizado
- [ ] Precisa de health check
- [ ] Tem webhooks externos
- [ ] Quer gerar RSS/feeds

### Adicione `server/plugins/` quando:
- [ ] Precisa conectar ao banco
- [ ] Quer inicializar cache
- [ ] Tem serviços externos (AWS, Stripe)
- [ ] Precisa de jobs agendados
- [ ] Quer configurar hooks globais

### Adicione `server/utils/` quando:
- [ ] Tem código duplicado em APIs
- [ ] Precisa de validações reutilizáveis
- [ ] Tem lógica de negócio complexa
- [ ] Quer helpers de formatação
- [ ] Precisa de cálculos compartilhados

---

## 💡 Dicas Profissionais

1. **Comece simples:** Não crie tudo de uma vez
2. **Refatore gradualmente:** Mova código duplicado para utils
3. **Documente:** Adicione comentários explicando o propósito
4. **Teste:** Cada parte deve ter responsabilidade clara
5. **Monitore:** Use logging para entender o fluxo

---

## 🔗 Próximos Passos

1. Leia o **`server/README.md`** para detalhes técnicos
2. Teste os exemplos com `npm run dev`
3. Adapte para suas necessidades
4. Expanda conforme o projeto cresce

---

**Criado em:** 15/12/2024  
**Framework:** Nuxt 4 + Nitro  
**Status:** ✅ Production Ready

