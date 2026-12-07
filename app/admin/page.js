import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { inr } from '@/lib/site';
import { deletePlot, logout } from './actions';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin', robots: { index: false } };

export default async function Admin() {
  await requireAdmin();
  const plots = await prisma.plot.findMany({ orderBy: { createdAt: 'desc' } });
  const inq = await prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' }, take: 30, include: { plot: { select: { title: true } } } });
  return (
    <main className="w">
      <div className="item" style={{ border: 0 }}>
        <h1 style={{ margin: '20px 0' }}>Admin</h1>
        <form action={logout}><button className="btn o s">Log out</button></form>
      </div>
      <div className="box">
        <div className="item" style={{ paddingTop: 0 }}>
          <h2 style={{ margin: 0 }}>Plots ({plots.length})</h2>
          <Link className="btn" href="/admin/new">+ Add plot</Link>
        </div>
        {plots.map((p) => (
          <div className="item" key={p.id}>
            <span><Link href={`/plots/${p.slug}`}><b>{p.title}</b></Link><br /><span className="mu">{p.location} · {inr(p.price)} · {p.status}</span></span>
            <span className="row" style={{ margin: 0 }}>
              <Link className="btn o s" href={`/admin/${p.id}`}>Edit</Link>
              <form action={deletePlot.bind(null, p.id)}><button className="btn d s">Delete</button></form>
            </span>
          </div>
        ))}
      </div>
      <div className="box">
        <h2 style={{ marginTop: 0 }}>Latest enquiries</h2>
        {inq.length === 0 && <p className="mu">No enquiries yet.</p>}
        {inq.map((i) => (
          <div className="item" key={i.id}>
            <span><b>{i.name}</b> · <a href={`tel:${i.phone}`}>{i.phone}</a><br /><span className="mu">{i.plot.title} · {i.createdAt.toLocaleString('en-IN')}</span><br />{i.message}</span>
          </div>
        ))}
      </div>
    </main>
  );
}
