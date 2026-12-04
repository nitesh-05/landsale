'use server';
import path from 'path';
import { randomUUID } from 'crypto';
import { mkdir, writeFile } from 'fs/promises';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';
import { createSession, requireAdmin } from '@/lib/auth';
import { UPLOAD_DIR } from '@/lib/site';

export async function login(fd) {
  const ok = fd.get('user') === process.env.ADMIN_USER && fd.get('password') === process.env.ADMIN_PASSWORD;
  if (!ok) redirect('/admin/login?error=1');
  await createSession();
  redirect('/admin');
}

export async function logout() {
  (await cookies()).delete('admin');
  redirect('/admin/login');
}

const slugify = (s) => (s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'plot') + '-' + Math.random().toString(36).slice(2, 7);
const s = (fd, k) => String(fd.get(k) || '').trim();

export async function savePlot(fd) {
  await requireAdmin();
  const id = fd.get('id') ? Number(fd.get('id')) : null;
  const images = fd.getAll('keep').map(String);
  await mkdir(UPLOAD_DIR, { recursive: true });
  for (const f of fd.getAll('photos')) {
    if (f && f.size > 0 && f.type?.startsWith('image/') && images.length < 8) {
      const ext = path.extname(f.name).toLowerCase().replace(/[^.a-z0-9]/g, '') || '.jpg';
      const name = randomUUID() + ext;
      await writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await f.arrayBuffer()));
      images.push('/uploads/' + name);
    }
  }
  const data = {
    title: s(fd, 'title'), location: s(fd, 'location'), price: Math.round(Number(s(fd, 'price'))) || 0,
    area: Number(s(fd, 'area')) || 0, unit: s(fd, 'unit'), type: s(fd, 'type'), facing: s(fd, 'facing'),
    road: s(fd, 'road'), status: s(fd, 'status') || 'Available', description: s(fd, 'description'),
    images: JSON.stringify(images),
  };
  if (id) await prisma.plot.update({ where: { id }, data });
  else await prisma.plot.create({ data: { ...data, slug: slugify(data.title) } });
  revalidatePath('/');
  redirect('/admin');
}

export async function deletePlot(id) {
  await requireAdmin();
  await prisma.plot.delete({ where: { id } });
  revalidatePath('/');
  redirect('/admin');
}
