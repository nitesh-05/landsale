import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { inr, imgs, TYPES } from '@/lib/site';

export const dynamic = 'force-dynamic';
export const metadata = { alternates: { canonical: '/' } };

export default async function Home({ searchParams }) {
  const { q = '', type = '', max = '' } = await searchParams;
  const where = {};
  if (q) where.OR = [{ title: { contains: q } }, { location: { contains: q } }, { description: { contains: q } }];
  if (type) where.type = type;
  if (max) where.price = { lte: Number(max) };
  const plots = await prisma.plot.findMany({ where, orderBy: { createdAt: 'desc' } });

  return (
    <main className="w">
      <h1>Plots &amp; Land for Sale</h1>
      <p className="mu">Verified residential, commercial and agricultural plots. Pick one and contact the seller directly.</p>
      <form className="filters" method="get">
        <input name="q" defaultValue={q} placeholder="Search by location or title" aria-label="Search" />
        <select name="type" defaultValue={type} aria-label="Type">
          <option value="">All types</option>
          {TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
        <input name="max" type="number" defaultValue={max} placeholder="Max price ₹" aria-label="Max price" />
        <button className="btn" type="submit">Search</button>
      </form>
      <section className="grid">
        {plots.length === 0 && <p className="mu">No plots found.</p>}
        {plots.map((p) => {
          const im = imgs(p);
          return (
            <Link key={p.id} href={`/plots/${p.slug}`} className="card">
              <div className="ph">
                {im[0] ? <img src={im[0]} alt={p.title} loading="lazy" /> : '🌳'}
                <span className={`tag ${p.status === 'Sold' ? 'sold' : ''}`}>{p.status}</span>
              </div>
              <div className="cb">
                <h2>{p.title}</h2>
                <div className="mu">📍 {p.location} · {p.area} {p.unit} · {p.type}</div>
                <div className="pr">{inr(p.price)}</div>
              </div>
            </Link>
          );
        })}
      </section>
    </main>
  );
}
