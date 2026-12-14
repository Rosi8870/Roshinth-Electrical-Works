import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SERVICE_PAGES, SERVICE_AREAS, getServiceBySlug } from '@/lib/seo-pages';

export function generateStaticParams() {
  return SERVICE_PAGES.map((srv) => ({ slug: srv.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const fullTitle = `${service.title} | Roshinth Electrical Works`;

  return {
    title: fullTitle,
    description: `${service.description} 30+ years experience. Call +91 8220296610.`,
    keywords: [
      service.shortTitle,
      `${service.shortTitle} Nagercoil`,
      `${service.shortTitle} Kanyakumari`,
      'Best electrician in Nagercoil',
      'Roshinth Electrical Works',
    ],
    alternates: {
      canonical: `https://roshinth-electrical-works.vercel.app/services/${service.slug}`,
    },
    openGraph: {
      title: fullTitle,
      description: service.description,
      type: 'website',
      locale: 'en_IN',
      url: `https://roshinth-electrical-works.vercel.app/services/${service.slug}`,
      images: [
        {
          url: 'https://roshinth-electrical-works.vercel.app/og-banner.jpg',
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: service.description,
      images: ['https://roshinth-electrical-works.vercel.app/og-banner.jpg'],
    },
  };
}

export default async function ServiceLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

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
        name: service.shortTitle,
        item: `https://roshinth-electrical-works.vercel.app/services/${service.slug}`,
      },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    provider: {
      '@type': 'Electrician',
      '@id': 'https://roshinth-electrical-works.vercel.app/#business',
      name: 'Roshinth Electrical Works',
      telephone: '+91-8220296610',
    },
    areaServed: ['Nagercoil', 'Kanyakumari', 'Marthandam', 'Thuckalay', 'South Kerala'],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <section className="section-padding" style={{ paddingTop: 140 }}>
        <div className="container">
          <div className="glass-card" style={{ padding: '42px 32px', marginBottom: 36 }}>
            <span className="eyebrow">
              <i className={service.icon} /> Specialized Service • Nagercoil &amp; Kanyakumari
            </span>
            <h1 className="section-title" style={{ marginBottom: 14 }}>
              {service.title}
            </h1>
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '1.08rem',
                maxWidth: 780,
                marginBottom: 28,
              }}
            >
              {service.description} {service.tagline}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <a href="tel:8220296610" className="btn btn-primary">
                <i className="fas fa-phone" /> Call +91 8220296610
              </a>
              <a
                href={`https://wa.me/918220296610?text=${encodeURIComponent(
                  `Hi Roshinth Electrical Works, I would like an estimate for ${service.shortTitle}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <i className="fab fa-whatsapp" /> Request WhatsApp Quote
              </a>
              <Link href="/gallery" className="btn btn-secondary">
                View Project Gallery
              </Link>
            </div>
          </div>

          <div className="contact-grid" style={{ marginBottom: 36 }}>
            <div className="glass-card" style={{ padding: 32 }}>
              <h2 style={{ fontSize: '1.4rem', marginBottom: 18 }}>
                What Is Included
              </h2>
              <ul className="service-features" style={{ borderTop: 'none', paddingTop: 0 }}>
                {service.highlights.map((h) => (
                  <li key={h}>
                    <i className="fas fa-check" /> {h}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card" style={{ padding: 32 }}>
              <h2 style={{ fontSize: '1.4rem', marginBottom: 18 }}>
                Ideal For
              </h2>
              <div className="areas-list" style={{ marginBottom: 24 }}>
                {service.idealFor.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                We provide 100% on-site inspection, transparent itemized estimates, and safety-tested
                handover backed by 30+ years of experience.
              </p>
            </div>
          </div>

          <div className="areas-panel glass-card" style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Explore Other Services</h2>
            <div className="areas-list">
              {SERVICE_PAGES.filter((s) => s.slug !== service.slug).map((other) => (
                <Link key={other.slug} href={`/services/${other.slug}`}>
                  {other.shortTitle}
                </Link>
              ))}
            </div>
          </div>

          <div className="areas-panel glass-card">
            <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Doorstep Coverage Areas</h2>
            <div className="areas-list">
              {SERVICE_AREAS.map((area) => (
                <Link key={area.slug} href={`/areas/${area.slug}`}>
                  {area.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

