import { site } from '@/lib/site';
export default function robots() {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/uploads/..'] }, sitemap: `${site.url}/sitemap.xml` };
}
