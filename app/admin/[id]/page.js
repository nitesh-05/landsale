import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import PlotForm from '../PlotForm';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Edit plot', robots: { index: false } };
export default async function Edit({ params }) {
  await requireAdmin();
  const { id } = await params;
  const plot = await prisma.plot.findUnique({ where: { id: Number(id) } });
  if (!plot) notFound();
  return <main className="w"><h1>Edit plot</h1><PlotForm plot={plot} /></main>;
}
