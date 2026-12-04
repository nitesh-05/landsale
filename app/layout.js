import './globals.css';
import Link from 'next/link';
import { site } from '@/lib/site';

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} – Plots & Land for Sale`, template: `%s | ${site.name}` },
  description: site.about,
  openGraph: { type: 'website', siteName: site.name, title: `${site.name} – Plots & Land for Sale`, description: site.about },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="top"><div className="w">
          <Link href="/" className="logo">🌿 {site.name}</Link>
          {site.phone && <a className="btn s" href={`tel:${site.phone}`}>Call</a>}
        </div></header>
        {children}
        <footer><div className="w">
          <b>{site.name}</b><br />{site.about}<br />
          {site.phone && <>Phone: <a href={`tel:${site.phone}`}>{site.phone}</a> · </>}
          {site.email && <>Email: <a href={`mailto:${site.email}`}>{site.email}</a></>}
        </div></footer>
      </body>
    </html>
  );
}
