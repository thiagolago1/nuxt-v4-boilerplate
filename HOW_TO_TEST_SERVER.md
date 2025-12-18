# 🧪 Como Testar a Estrutura Server/ Expandida

## 🚀 Iniciando o Servidor

```bash
npm run dev
```

O servidor estará rodando em: **http://localhost:3000**

---

## 📋 Checklist de Testes

### ✅ 1. Testar Routes (Rotas Customizadas)

#### Sitemap XML
```bash
curl http://localhost:3000/sitemap.xml
```
**Ou abra no navegador:** http://localhost:3000/sitemap.xml

**Resultado esperado:** XML com lista de URLs do site

---

#### Robots.txt
```bash
curl http://localhost:3000/robots.txt
```
**Ou abra no navegador:** http://localhost:3000/robots.txt

**Resultado esperado:** Arquivo de texto com regras para crawlers

---

#### Health Check
```bash
curl http://localhost:3000/health
```

**Resultado esperado:**
```json
{
  "status": "healthy",
  "timestamp": "2024-12-15T...",
  "uptime": 123.45,
  "responseTime": "5ms",
  "checks": {
    "server": "ok",
    "database": "ok",
    "cache": "ok"
  },
  "version": "1.0.0"
}
```

---

### ✅ 2. Testar Middleware

#### CORS Headers
```bash
curl -I http://localhost:3000/api/hello
```

**Procure por estes headers:**
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, PATCH, OPTIONS
```

---

#### Logging
Observe o console do servidor. Você verá logs de todas as requisições:
```
[2024-12-15T...] GET /api/hello
[2024-12-15T...] GET /api/hello - 200 (15ms)
```

---

#### Autenticação (API Protegida)

**Sem token (deve falhar):**
```bash
curl http://localhost:3000/api/protected/profile
```
**Resultado esperado:** Erro 401

**Com token válido:**
```bash
curl -H "Authorization: Bearer valid-token-123" \
     http://localhost:3000/api/protected/profile
```
**Resultado esperado:** Dados do perfil

---

### ✅ 3. Testar APIs com Utils

#### Criar Usuário (com validação)
```bash
# ❌ Dados inválidos
curl -X POST http://localhost:3000/api/users/create \
     -H "Content-Type: application/json" \
     -d '{"name":"A"}'
```
**Resultado esperado:** Erro 400 com mensagens de validação

```bash
# ✅ Dados válidos
curl -X POST http://localhost:3000/api/users/create \
     -H "Content-Type: application/json" \
     -d '{"name":"João Silva","email":"joao@example.com"}'
```
**Resultado esperado:** Usuário criado + token JWT

---

#### Listar Usuários
```bash
curl http://localhost:3000/api/users
```
**Resultado esperado:** Lista de usuários (incluindo o recém-criado)

---

### ✅ 4. Testar Plugins

Os plugins executam no **startup** do servidor. Observe o console ao iniciar:

```
🚀 Servidor Nitro iniciado!
🗄️ Inicializando conexão com banco de dados...
✅ Banco de dados conectado!
✅ Server plugins carregados com sucesso!
```

---

## 🎯 Testes Detalhados por Funcionalidade

### Funcionalidade: Validação de Dados

```bash
# Teste 1: Email inválido
curl -X POST http://localhost:3000/api/users/create \
     -H "Content-Type: application/json" \
     -d '{"name":"João","email":"invalido"}'

# Resultado esperado: 400 Bad Request
# {
#   "statusCode": 400,
#   "statusMessage": "Validation failed",
#   "data": {
#     "errors": [
#       { "field": "email", "message": "Email inválido" }
#     ]
#   }
# }
```

```bash
# Teste 2: Nome muito curto
curl -X POST http://localhost:3000/api/users/create \
     -H "Content-Type: application/json" \
     -d '{"name":"J","email":"joao@test.com"}'

# Resultado esperado: 400 Bad Request
# {
#   "data": {
#     "errors": [
#       { "field": "name", "message": "Nome deve ter pelo menos 2 caracteres" }
#     ]
#   }
# }
```

---

### Funcionalidade: JWT Token

```bash
# Criar usuário e obter token
RESPONSE=$(curl -X POST http://localhost:3000/api/users/create \
     -H "Content-Type: application/json" \
     -d '{"name":"Maria","email":"maria@test.com"}')

# Extrair token da resposta
TOKEN=$(echo $RESPONSE | jq -r '.data.token')

# Usar token em rota protegida
curl -H "Authorization: Bearer $TOKEN" \
     http://localhost:3000/api/protected/profile
```

---

### Funcionalidade: Email Duplicado

```bash
# Criar usuário
curl -X POST http://localhost:3000/api/users/create \
     -H "Content-Type: application/json" \
     -d '{"name":"Pedro","email":"pedro@test.com"}'

# Tentar criar outro com mesmo email
curl -X POST http://localhost:3000/api/users/create \
     -H "Content-Type: application/json" \
     -d '{"name":"Pedro 2","email":"pedro@test.com"}'

# Resultado esperado: 409 Conflict
# {
#   "statusCode": 409,
#   "statusMessage": "Email já cadastrado"
# }
```

---

## 🌐 Testando no Navegador

### Abra estas URLs:

1. **Sitemap:** http://localhost:3000/sitemap.xml
2. **Robots:** http://localhost:3000/robots.txt
3. **Health:** http://localhost:3000/health
4. **API Hello:** http://localhost:3000/api/hello
5. **Usuários:** http://localhost:3000/api/users

---

## 🛠️ Ferramentas Recomendadas

### 1. Postman / Insomnia
Importe esta collection:

```json
{
  "name": "Nuxt Server API",
  "requests": [
    {
      "name": "Create User",
      "method": "POST",
      "url": "http://localhost:3000/api/users/create",
      "headers": { "Content-Type": "application/json" },
      "body": { "name": "João", "email": "joao@test.com" }
    },
    {
      "name": "Get Users",
      "method": "GET",
      "url": "http://localhost:3000/api/users"
    },
    {
      "name": "Protected Profile",
      "method": "GET",
      "url": "http://localhost:3000/api/protected/profile",
      "headers": { "Authorization": "Bearer TOKEN_HERE" }
    }
  ]
}
```

### 2. VS Code REST Client

Crie um arquivo `test.http`:

```http
### Create User
POST http://localhost:3000/api/users/create
Content-Type: application/json

{
  "name": "João Silva",
  "email": "joao@example.com"
}

### Get Users
GET http://localhost:3000/api/users

### Protected Profile (sem token)
GET http://localhost:3000/api/protected/profile

### Protected Profile (com token)
GET http://localhost:3000/api/protected/profile
Authorization: Bearer valid-token-123

### Health Check
GET http://localhost:3000/health

### Sitemap
GET http://localhost:3000/sitemap.xml
```

---

## 📊 Monitoramento

### Logs no Console

Ao rodar o servidor, você verá:

```
✔ Vite server built in 324ms
✔ Nitro built in 567ms

🚀 Servidor Nitro iniciado!
🗄️ Inicializando conexão com banco de dados...
✅ Banco de dados conectado!
✅ Server plugins carregados com sucesso!

  ➜ Local:   http://localhost:3000/
  ➜ Network: use --host to expose

[2024-12-15T10:30:00.000Z] GET /api/hello
[2024-12-15T10:30:00.000Z] GET /api/hello - 200 (12ms)
⏱️  Request took 12ms
```

---

## 🐛 Troubleshooting

### Problema: Porta já em uso
```bash
# Encontre o processo na porta 3000
lsof -ti:3000

# Mate o processo
kill -9 $(lsof -ti:3000)

# Ou use outra porta
PORT=3001 npm run dev
```

### Problema: Middleware não está rodando
- Verifique se os arquivos estão em `server/middleware/`
- Nomes devem ser alfabéticos (rodam nessa ordem)
- Verifique logs no console

### Problema: Utils não são auto-importados
- Verifique se estão em `server/utils/`
- Certifique-se que são `export`ados
- Reinicie o servidor

---

## ✅ Checklist Final

- [ ] Servidor inicia sem erros
- [ ] Plugins aparecem no console
- [ ] Middleware loga requisições
- [ ] `/sitemap.xml` retorna XML
- [ ] `/robots.txt` retorna texto
- [ ] `/health` retorna JSON com status
- [ ] `/api/hello` funciona
- [ ] `/api/users` lista usuários
- [ ] POST `/api/users/create` valida dados
- [ ] APIs protegidas requerem token
- [ ] Token JWT é gerado corretamente

---

## 🎓 Próximos Passos

1. **Integrar banco real:** Substitua `server/utils/db.ts` por Prisma/Drizzle
2. **Adicionar testes:** Use Vitest para testar APIs
3. **Deploy:** Configure para Vercel/Netlify/Railway
4. **Monitoramento:** Adicione Sentry/Datadog
5. **Rate limiting:** Implemente proteção contra abuse

---

**Happy Testing! 🚀**

