# Troubleshooting

## EMFILE: too many open files (macOS)

Se você ver o erro `EMFILE: too many open files, watch`, o servidor ainda funcionará, mas ficará reiniciando. Para resolver permanentemente:

### Solução Temporária (sessão atual)

```bash
ulimit -n 10240
npm run dev
```

### Solução Permanente

1. **Verificar limite atual:**

   ```bash
   ulimit -n
   ```

2. **Aumentar limite permanentemente:**

   Adicione ao seu `~/.zshrc` ou `~/.bash_profile`:

   ```bash
   ulimit -n 10240
   ```

3. **Para macOS (configuração do sistema):**

   Crie o arquivo `/Library/LaunchDaemons/limit.maxfiles.plist`:

   ```bash
   sudo nano /Library/LaunchDaemons/limit.maxfiles.plist
   ```

   Adicione:

   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
   <plist version="1.0">
     <dict>
       <key>Label</key>
       <string>limit.maxfiles</string>
       <key>ProgramArguments</key>
       <array>
         <string>launchctl</string>
         <string>limit</string>
         <string>maxfiles</string>
         <string>65536</string>
         <string>200000</string>
       </array>
       <key>RunAtLoad</key>
       <true/>
       <key>ServiceIPC</key>
       <false/>
     </dict>
   </plist>
   ```

   Carregue a configuração:

   ```bash
   sudo launchctl load -w /Library/LaunchDaemons/limit.maxfiles.plist
   ```

4. **Reinicie o terminal** e verifique:
   ```bash
   ulimit -n
   ```

## Status dos Erros Corrigidos

✅ Todos os erros de TypeScript foram corrigidos!

### Erros corrigidos:

1. ✅ `PluginsExample.vue:163` - Type '{}' is not assignable to type 'string'
2. ✅ `api-interceptor.ts:14` - Property 'token' does not exist
3. ✅ `api-interceptor.ts:50` - Property 'clearUser' does not exist
4. ✅ `extend-context.ts:31` - 'event' is declared but not used
5. ✅ `db.ts:61,62` - Type incompatibility with DbUser
6. ✅ `jwt.ts:52` - Type 'string | undefined' not assignable
7. ✅ `jwt.ts:79` - Type 'string | undefined' not assignable

**Resultado:** `[vue-tsc] Found 0 errors. Watching for file changes.`

## Servidor funcionando

O servidor de desenvolvimento está rodando em:

- 🌐 Local: http://localhost:3000/
- 📦 Nuxt 4.2.2
- ⚡ Vite 6.4.1
- 🎨 Vue 3.5.25

Mesmo com os avisos de EMFILE (que são inofensivos e podem ser resolvidos com as instruções acima), o servidor está totalmente funcional.
