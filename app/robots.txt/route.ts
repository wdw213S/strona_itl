export async function GET() {
  const body = `User-agent: *\nAllow: /\nSitemap: https://www.twojadomena.pl/sitemap.xml\n`
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } })
}
