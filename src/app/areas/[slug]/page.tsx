import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SERVICE_AREAS, getAreaBySlug } from '@/lib/seo-pages';

export function generateStaticParams() {
  return SERVICE_AREAS.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) return {};

  const title = `Best Electrician in ${area.name} | Roshinth Electrical Works`;
  const description = `Looking for a trusted electrician in ${area.name} (${area.region})? Roshinth Electrical Works offers home wiring, smart automation, control panels, church lighting, and emergency repairs. Call +91 8220296610.`;

  return {
    title,
    description,
    keywords: [
      `Best electrician in ${area.name}`,
      `Electrician ${area.name}`,
      `Electrical contractor ${area.name}`,
      `Home wiring ${area.name}`,
      `Home automation ${area.name}`,
      `Emergency electrician ${area.name}`,
    ],
    alternates: {
      canonical: `https://roshinth-electrical-works.vercel.app/areas/${area.slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: 'en_IN',
      url: `https://roshinth-electrical-works.vercel.app/areas/${area.slug}`,
      images: [
        {
          url: 'https://roshinth-electrical-works.vercel.app/og-banner.jpg',
          width: 1200,
          height: 630,
          alt: `Roshinth Electrical Works - Electrician in ${area.name}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://roshinth-electrical-works.vercel.app/og-banner.jpg'],
    },
  };
}

export default async function AreaLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) notFound();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://roshinth-electrical-works.vercel.app/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: `Electrician in ${area.name}`,
        item: `https://roshinth-electrical-works.vercel.app/areas/${area.slug}`,
      },
    ],
  };

  const localServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: `Electrician & Automation Services in ${area.name}`,
    provider: {
      '@type': 'Electrician',
      '@id': 'https://roshinth-electrical-works.vercel.app/#business',
      name: 'Roshinth Electrical Works',
      telephone: '+91-8220296610',
    },
    areaServed: {
      '@type': 'Place',
      name: `${area.name}, ${area.region}`,
    },
    description: area.highlight,
  };

  const servicesList = [
    {
      icon: 'fas fa-home',
      title: `House Wiring in ${area.name}`,
      desc: 'Full concealed and surface wiring, DB dressing, MCB/RCCB safety upgrades, and architectural lighting.',
    },
    {
      icon: 'fas fa-microchip',
      title: 'Home & Building Automation',
      desc: 'Wi-Fi smart switchboards, automatic water tank motor controllers, motion sensors, and CCTV/gate power.',
    },
    {
      icon: 'fas fa-cogs',
      title: 'Commercial & Control Panels',
      desc: '3-phase commercial shop wiring, LT control panels, Star-Delta/VFD starters, and generator ATS changeovers.',
    },
    {
      icon: 'fas fa-solar-panel',
      title: 'Inverter, Solar & Earthing',
      desc: 'Inverter/UPS backup wiring, solar ACDB/DCDB integration, chemical earth rods, and lightning arresters.',
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localServiceSchema) }}
      />

      <section className="section-padding" style={{ paddingTop: 140 }}>
        <div className="container">
          <div className="glass-card" style={{ padding: '42px 32px', marginBottom: 40 }}>
            <span className="eyebrow">
              Doorstep Service • {area.region}
            </span>
            <h1 className="section-title" style={{ marginBottom: 16 }}>
              Best Electrician in <span className="text-gradient">{area.name}</span>
            </h1>
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '1.08rem',
                maxWidth: 760,
                marginBottom: 28,
              }}
            >
              {area.highlight} Backed by 30+ years of experience across India and Arab countries,
              Roshinth Electrical Works comes directly to your home, shop, church, or site in{' '}
              <strong>{area.name}</strong>.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <a href="tel:8220296610" className="btn btn-primary">
                <i className="fas fa-phone" /> Call +91 8220296610
              </a>
              <a
                href={`https://wa.me/918220296610?text=${encodeURIComponent(
                  `Hi Roshinth Electrical Works, I need an electrician in ${area.name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <i className="fab fa-whatsapp" /> WhatsApp for {area.name}
              </a>
              <Link href="/gallery" className="btn btn-secondary">
                View Completed Projects
              </Link>
            </div>
          </div>

          <div className="trust-grid" style={{ marginBottom: 40 }}>
            {servicesList.map((srv) => (
              <div key={srv.title} className="trust-card glass-card">
                <div className="trust-icon">
                  <i className={srv.icon} />
                </div>
                <h3>{srv.title}</h3>
                <p>{srv.desc}</p>
              </div>
            ))}
          </div>

          <div className="areas-panel glass-card" style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.4rem', marginBottom: 10 }}>
              Other Nearby Service Locations
            </h2>
            <p style={{ marginBottom: 20 }}>
              We also travel for on-site electrical and automation projects across Kanyakumari
              district and South Kerala:
            </p>
            <div className="areas-list" style={{ justifyContent: 'center' }}>
              {SERVICE_AREAS.filter((a) => a.slug !== area.slug).map((other) => (
                <Link key={other.slug} href={`/areas/${other.slug}`}>
                  {other.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

