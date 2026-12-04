import path from 'path';
export const site = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || 'Prime Plots',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  phone: process.env.NEXT_PUBLIC_PHONE || '',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || '',
  email: process.env.NEXT_PUBLIC_EMAIL || '',
  about: 'Verified residential, commercial and agricultural plots and land for sale. Clear pricing, area and location. Contact the seller directly.',
};
export const UPLOAD_DIR = path.join(process.cwd(), 'uploads');
export const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');
export const TYPES = ['Residential', 'Commercial', 'Agricultural', 'Industrial'];
export const UNITS = ['sq ft', 'katha', 'dhur', 'decimal', 'acre', 'bigha'];
export const imgs = (p) => { try { return JSON.parse(p.images); } catch { return []; } };
