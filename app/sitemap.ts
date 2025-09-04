import { MetadataRoute } from 'next'
import { SERVICES } from '@/data/services'
export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.twojadomena.pl'
  const now = new Date().toISOString()
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/oferta`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/kontakt`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    ...SERVICES.map(s => ({ url: `${base}/oferta/${s.slug}`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 }))
  ]
}
