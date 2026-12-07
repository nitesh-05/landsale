'use server';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';

export async function sendInquiry(plotId, slug, fd) {
  const name = String(fd.get('name') || '').trim().slice(0, 100);
  const phone = String(fd.get('phone') || '').trim().slice(0, 20);
  const message = String(fd.get('message') || '').trim().slice(0, 1000);
  if (!name || !phone) redirect(`/plots/${slug}?error=1`);
  await prisma.inquiry.create({ data: { plotId, name, phone, message } });
  redirect(`/plots/${slug}?sent=1`);
}
