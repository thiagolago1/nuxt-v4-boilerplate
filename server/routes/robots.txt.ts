/**
 * Server Route: robots.txt
 * 
 * Gera o arquivo robots.txt dinamicamente
 * Acessível em: http://localhost:3000/robots.txt
 */
export default defineEventHandler((event) => {
  const config = useRuntimeConfig()
  const baseUrl = config.public.apiBase.replace('/api', '')

  const robots = `User-agent: *
Allow: /

# Sitemap
Sitemap: ${baseUrl}/sitemap.xml

# Disallow admin areas (se existirem)
Disallow: /admin/
Disallow: /api/

# Crawl delay
Crawl-delay: 10`

  setHeader(event, 'Content-Type', 'text/plain')
  
  return robots
})

