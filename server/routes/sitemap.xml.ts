/**
 * Server Route: Sitemap XML
 * 
 * Diferença entre /api e /routes:
 * - /api → retorna JSON, usado para endpoints de API
 * - /routes → retorna qualquer formato (HTML, XML, etc), usado para rotas customizadas
 * 
 * Este arquivo gera um sitemap.xml dinâmico
 * Acessível em: http://localhost:3000/sitemap.xml
 */
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const baseUrl = config.public.apiBase.replace('/api', '')

  // Aqui você poderia buscar páginas dinâmicas do banco de dados
  const pages = [
    { url: '/', priority: '1.0', changefreq: 'daily' },
    { url: '/about', priority: '0.8', changefreq: 'weekly' },
    { url: '/dashboard', priority: '0.8', changefreq: 'daily' },
    { url: '/plugins-demo', priority: '0.7', changefreq: 'weekly' },
  ]

  const lastmod = new Date().toISOString().split('T')[0]

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`

  // Define o Content-Type como XML
  setHeader(event, 'Content-Type', 'application/xml')
  
  return sitemap
})

