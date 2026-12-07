import { prisma } from '@/lib/prisma';
import { site } from '@/lib/site';
export const dynamic = 'force-dynamic';
export default async function sitemap() {
  const plots = await prisma.plot.findMany({ select: { slug: true, updatedAt: true } });
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    ...plots.map((p) => ({ url: `${site.url}/plots/${p.slug}`, lastModified: p.updatedAt, changeFrequency: 'weekly', priority: 0.8 })),
  ];
}
