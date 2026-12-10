import type { MetadataRoute } from 'next';
export default function robots(): MetadataRoute.Robots {
  const url = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXTAUTH_URL;
  return { rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/login', '/api/'] }, ...(url ? { sitemap: `${url.replace(/\/$/, '')}/sitemap.xml` } : {}) };
}
