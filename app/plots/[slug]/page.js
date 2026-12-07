import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { site, inr, imgs } from '@/lib/site';
import { sendInquiry } from './actions';

export const dynamic = 'force-dynamic';

const get = (slug) => prisma.plot.findUnique({ where: { slug } });

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = await get(slug);
  if (!p) return {};
  const im = imgs(p)[0];
  const desc = p.description.slice(0, 155);
  return {
    title: `${p.title} – ${p.location}`,
    description: desc,
    alternates: { canonical: `/plots/${p.slug}` },
    openGraph: { title: p.title, description: desc, type: 'website', images: im ? [im] : [] },
  };
}

export default async function PlotPage({ params, searchParams }) {
  const { slug } = await params;
  const sp = await searchParams;
  const p = await get(slug);
  if (!p) notFound();
  const im = imgs(p);
  const msg = `Hi, I am interested in: ${p.title} (${p.location}, ${inr(p.price)}).`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'Product', name: p.title, description: p.description,
    category: `${p.type} land`, image: im.map((i) => site.url + i),
    offers: { '@type': 'Offer', price: p.price, priceCurrency: 'INR', url: `${site.url}/plots/${p.slug}`,
      availability: p.status === 'Sold' ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock' },
  };

  return (
    <main className="w">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <p style={{ margin: '16px 0 0' }}><Link href="/">← All plots</Link></p>
      <article className="det">
        <div>
          <h1 style={{ marginTop: 0 }}>{p.title}</h1>
          <div className="mu">📍 {p.location}</div>
          <div className="gal">
            {im.length ? im.map((i) => <img key={i} src={i} alt={p.title} loading="lazy" />) : <div className="ph" style={{ borderRadius: 10 }}>🌳</div>}
          </div>
          <h2>About this plot</h2>
          <p style={{ whiteSpace: 'pre-line' }}>{p.description}</p>
        </div>
        <aside>
          <div className="box">
            <div className="pr" style={{ fontSize: 26, margin: 0 }}>{inr(p.price)}</div>
            <div className="spec">
              <div><b>Area</b>{p.area} {p.unit}</div><div><b>Type</b>{p.type}</div>
              <div><b>Facing</b>{p.facing || '–'}</div><div><b>Road width</b>{p.road || '–'}</div>
              <div><b>Status</b>{p.status}</div>
            </div>
            <div className="row">
              {site.phone && <a className="btn" href={`tel:${site.phone}`}>📞 Call</a>}
              {site.whatsapp && <a className="btn wa" target="_blank" rel="noopener" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`}>WhatsApp</a>}
            </div>
          </div>
          <div className="box">
            <h3 style={{ marginTop: 0 }}>Send an enquiry</h3>
            {sp.sent && <p className="ok">Thank you! We will contact you shortly.</p>}
            {sp.error && <p className="err">Please enter your name and phone.</p>}
            <form action={sendInquiry.bind(null, p.id, p.slug)}>
              <label>Your name</label><input name="name" required />
              <label>Phone</label><input name="phone" type="tel" required />
              <label>Message</label><textarea name="message" rows={3} defaultValue={msg} />
              <div className="row"><button className="btn" type="submit">Send enquiry</button></div>
            </form>
          </div>
        </aside>
      </article>
    </main>
  );
}
