'use server';
// import path from 'path';
// import { randomUUID } from 'crypto';
// import { mkdir, writeFile } from 'fs/promises';
import cloudinary from '@/lib/cloudinary';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { createSession, requireAdmin } from '@/lib/auth';
// import { UPLOAD_DIR } from '@/lib/site';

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

  // Preserve previously selected images
  const images = fd.getAll('keep').map(String).slice(0, 8);

  // Upload new photos to Cloudinary
  for (const f of fd.getAll('photos')) {
    if (
      f &&
      typeof f.arrayBuffer === 'function' &&
      f.size > 0 &&
      f.type?.startsWith('image/')
    ) {
      if (images.length >= 8) break;

      // Maximum 5 MB per image
      if (f.size > 5 * 1024 * 1024) {
        throw new Error('Each image must be smaller than 5 MB.');
      }

      const buffer = Buffer.from(await f.arrayBuffer());

      const uploaded = await new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              folder: 'land-sale/plots',
              resource_type: 'image',
            },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            }
          )
          .end(buffer);
      });

      images.push(uploaded.secure_url);
    }
  }

  const data = {
    title: s(fd, 'title'),
    location: s(fd, 'location'),
    price: Math.round(Number(s(fd, 'price'))) || 0,
    area: Number(s(fd, 'area')) || 0,
    unit: s(fd, 'unit'),
    type: s(fd, 'type'),
    facing: s(fd, 'facing'),
    road: s(fd, 'road'),
    status: s(fd, 'status') || 'Available',
    description: s(fd, 'description'),
    images: JSON.stringify(images),
  };

  if (id) {
    await prisma.plot.update({
      where: { id },
      data,
    });
  } else {
    await prisma.plot.create({
      data: {
        ...data,
        slug: slugify(data.title),
      },
    });
  }

  revalidatePath('/');
  revalidatePath('/admin');

  redirect('/admin');
}


export async function deletePlot(id) {
  await requireAdmin();
  await prisma.plot.delete({ where: { id } });
  revalidatePath('/');
  redirect('/admin');
}
