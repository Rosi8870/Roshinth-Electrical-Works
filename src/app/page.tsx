import type { Metadata } from 'next';
import Link from 'next/link';
import StatsBento from '@/components/StatsBento';
import WhatsAppForm from '@/components/WhatsAppForm';
import QuickBookButton from '@/components/QuickBookButton';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import { SERVICE_AREAS, SERVICE_PAGES } from '@/lib/seo-pages';

export const metadata: Metadata = {
  title: 'Best Electrician in Nagercoil & Kanyakumari | Roshinth Electrical Works',
  description:
    'Looking for the best electrician in Nagercoil or Kanyakumari? Roshinth Electrical Works provides residential and commercial wiring, fault finding, panel upgrades, and emergency electrical support.',
  keywords: [
    'Best electrician in Nagercoil',
    'Best electrician in Kanyakumari',
    'Nagercoil electrical contractor',
    'Kanyakumari electrician',
    'Home wiring Nagercoil',
    'Home automation Nagercoil',
    'Smart switchboard installation Kanyakumari',
    'Commercial electrical services Kanyakumari',
    'Control panel wiring Nagercoil',
    'Inverter UPS solar wiring Nagercoil',
  ],
  alternates: {
    canonical: 'https://roshinth-electrical-works.vercel.app/',
  },
  openGraph: {
    title: 'Best Electrician in Nagercoil & Kanyakumari | Roshinth Electrical Works',
    description:
      'Trusted local electrician for homes, shops, churches, and commercial buildings in Nagercoil and Kanyakumari district.',
    type: 'website',
    locale: 'en_IN',
    url: 'https://roshinth-electrical-works.vercel.app/',
    images: [
      {
        url: 'https://roshinth-electrical-works.vercel.app/og-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Roshinth Electrical Works Nagercoil & Kanyakumari',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Electrician in Nagercoil & Kanyakumari | Roshinth Electrical Works',
    description:
      '30+ years of experience in electrical wiring, upgrades, and maintenance across Nagercoil and Kanyakumari.',
    images: ['https://roshinth-electrical-works.vercel.app/og-banner.jpg'],
  },
};

const electricianSchema = {
  '@context': 'https://schema.org',
  '@type': 'Electrician',
  '@id': 'https://roshinth-electrical-works.vercel.app/#business',
  name: 'Roshinth Electrical Works',
  image: 'https://roshinth-electrical-works.vercel.app/roshinth-electrical-works-logo-nagercoil.png',
  url: 'https://roshinth-electrical-works.vercel.app/',
  priceRange: '$$',
  telephone: '+91-8220296610',
  email: 'roshinthelectricalworks@gmail.com',
  description:
    'Best electrician services in Nagercoil and Kanyakumari for residential, commercial, and church electrical projects.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '28A Sasi Compound, Church Street, Vetturnimadam',
    addressLocality: 'Nagercoil',
    postalCode: '629003',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 8.1917,
    longitude: 77.4208,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '21:00',
    },
  ],
  areaServed: [
    'Nagercoil',
    'Kanyakumari',
    'Marthandam',
    'Pallavilai',
    'Pulluvilai',
    'Midalakadu',
    'Karungal',
    'Thuckalay',
    'Parassala',
    'Neyyattinkara',
    'Thiruvananthapuram',
    'South Kerala',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Electrical Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Residential House Wiring & Renovations' },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Home & Building Automation (Smart Switches, Sensors & Motor Controllers)',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Commercial Wiring & 3-Phase Power Distribution' },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Church, Auditorium & Event Architectural Lighting',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'LT Control Panel Dressing & DB Upgrades' },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Inverter, UPS, Solar Wiring & Chemical Earthing',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Emergency Electrical Fault Finding & Safety Audits',
        },
      },
    ],
  },
  sameAs: [
    'https://wa.me/918220296610',
    'https://maps.google.com/?q=Roshinth+Electrical+Works+Nagercoil',
    'https://g.page/r/Cee1YrWdJH3REBM/review',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-8220296610',
    contactType: 'customer service',
    areaServed: ['Nagercoil', 'Kanyakumari', 'Tamil Nadu'],
    availableLanguage: ['English', 'Tamil'],
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Who is the best electrician in Nagercoil?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Roshinth Electrical Works is a trusted choice for residential and commercial electrical work in Nagercoil, with 30+ years of experience and strong local project references.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you provide services in Kanyakumari district?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We provide electrician support across Nagercoil, Kanyakumari, Marthandam, Thuckalay, and nearby areas based on scope and availability.',
      },
    },
    {
      '@type': 'Question',
      name: 'How can I book an electrical visit quickly?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You can call us directly or share your location on WhatsApp for fast response, estimate scheduling, and emergency electrical support.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you handle home automation and smart switchboards?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We install Wi-Fi smart touch switches, motion sensors, automatic water tank motor controllers, dusk-to-dawn timers, and smart gate/CCTV power setups.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you install inverters, UPS, solar wiring, and earthing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We provide complete inverter and UPS backup wiring, solar ACDB/DCDB connections, chemical or copper earth rod grounding, and surge protection.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you handle 3-phase commercial, church, and control panel projects?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We have 30+ years of experience executing 3-phase commercial wiring, LT control panels, generator changeovers, and large church or auditorium lighting projects.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you handle emergency fault repairs and tripping issues?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Call or WhatsApp us for urgent short-circuit troubleshooting, MCB or RCCB tripping diagnostics, burnt DB repairs, and fast power restoration.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you provide wiring and project estimates?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'After a quick call or on-site inspection, we share a clear itemized estimate covering materials, automation or panel specs, and timeline with no hidden charges.',
      },
    },
  ],
};

const videoSchema = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: 'IPC Church Pallavilai Electrical & Lighting Case Study',
  description:
    'Flagship commercial and church electrical installation project by Roshinth Electrical Works in Pallavilai, Kanyakumari.',
  thumbnailUrl: 'https://i.ytimg.com/vi/dfPAnbIDc2I/hqdefault.jpg',
  uploadDate: '2025-09-20T00:00:00+05:30',
  embedUrl: 'https://www.youtube.com/embed/dfPAnbIDc2I',
  contentUrl: 'https://www.youtube.com/watch?v=dfPAnbIDc2I',
};

const serviceAreas = [
  'Nagercoil',
  'Kanyakumari',
  'Marthandam',
  'Pallavilai',
  'Pulluvilai',
  'Midalakadu',
  'Colachel',
  'Kuzhithurai',
  'Karungal',
  'Thuckalay',
  'Neyyattinkara',
  'Parassala',
  'Balaramapuram',
  'Thiruvananthapuram',
  'Kollam',
  'South Kerala Projects',
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(electricianSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
      />

      {/* Editorial Split Hero */}
      <section id="hero">
        <div className="hero-bg-glow" />
        <div className="hero-bg-glow-secondary" />
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-badge reveal-up">
              <span className="pulse-dot" /> Available Across Nagercoil &amp; Kanyakumari
            </div>
            <h1 className="hero-title reveal-up delay-1">
              Best Electrician in <span className="text-gradient">Nagercoil &amp; Kanyakumari</span>
            </h1>
            <p className="hero-subtitle reveal-up delay-2">
              Precision residential, commercial, and church electrical engineering. Backed by 30+
              years of hands-on mastery across India and Arab countries with a 0-incident safety
              record.
            </p>
            <div className="hero-actions reveal-up delay-3">
              <a href="#contact" className="btn btn-primary">
                Request Consultation <i className="fas fa-arrow-right" />
              </a>
              <Link href="/gallery" className="btn btn-secondary">
                Explore Projects
              </Link>
            </div>
            <div className="hero-metrics reveal-up delay-3">
              <div className="hero-metric-item">
                <strong>30+ Yrs</strong>
                <span>Global Experience</span>
              </div>
              <div className="hero-metric-item">
                <strong>250+</strong>
                <span>Completed Projects</span>
              </div>
              <div className="hero-metric-item">
                <strong>0</strong>
                <span>Safety Incidents</span>
              </div>
            </div>
          </div>

          <div className="hero-showcase glass-card reveal-scale delay-2">
            <div className="hero-showcase-media">
              <picture>
                <source srcSet="/db-dressing-panel-wiring.webp" type="image/webp" />
                <img
                  src="/db-dressing-panel-wiring.jpg"
                  alt="Precision DB Dressing and Control Panel Wiring in Nagercoil"
                  width={1280}
                  height={1280}
                />
              </picture>
              <div className="hero-showcase-overlay">
                <span className="spec-tag">Residential • Commercial • Automation</span>
                <h3>Precision Panel, Wiring &amp; Automation</h3>
                <p>100% on-site doorstep service across Kanyakumari District.</p>
              </div>
            </div>
            <div className="hero-showcase-bar">
              <span>Need an urgent site visit?</span>
              <a href="tel:8220296610">
                <i className="fas fa-phone-alt" /> +91 8220296610
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding emergency-strip">
        <div className="container">
          <div className="emergency-banner glass-card reveal-up">
            <div>
              <span className="eyebrow">Emergency Electrical Support</span>
              <h2>Need urgent troubleshooting or power restoration support?</h2>
              <p>
                Call or WhatsApp us for fast assistance on faults, tripping issues, urgent
                rewiring checks, and safety-first emergency visits.
              </p>
            </div>
            <div className="cta-group">
              <a href="tel:8220296610" className="btn btn-primary glow-btn">
                Call Now
              </a>
              <QuickBookButton label="Quick Callback" variant="secondary" />
              <a
                href="https://wa.me/918220296610"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary glass-btn"
              >
                WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About & Milestones (Bento Layout) */}
      <section id="about" className="section-padding">
        <div className="container">
          <div className="bento-grid">
            <div className="bento-item about-box reveal-scale glass-card">
              <div className="about-image">
                <picture>
                  <source
                    srcSet="/rajesh-electrician-nagercoil-kanyakumari.webp"
                    type="image/webp"
                  />
                  <img
                    src="/rajesh-electrician-nagercoil-kanyakumari.jpg"
                    alt="Rajesh - Electrical Contractor Nagercoil Kanyakumari"
                    width={400}
                    height={400}
                    loading="lazy"
                  />
                </picture>
              </div>
              <div className="about-text">
                <h2 className="section-title">Mastering Electrical Craftsmanship</h2>
                <p>
                  Hello, my name is <strong>RAJESH</strong>. I am a highly respected electrical
                  contractor with over 20 years of hands-on experience in India, combined with an
                  additional 10 years of specialized experience in Arab countries.
                </p>
                <p>
                  From complex commercial installations to high-end residential setups, our
                  commitment remains unshakeable: uncompromising quality, relentless reliability,
                  and foremost safety.
                </p>
              </div>
            </div>

            <StatsBento />
          </div>
        </div>
      </section>

      <section id="why-choose-us" className="section-padding">
        <div className="container">
          <div className="section-header reveal-up">
            <h2 className="section-title">
              Why <span className="text-gradient">Choose Us</span>
            </h2>
            <p className="section-subtitle">
              Every installation is planned for long-term safety, clean finishing, and dependable
              after-service support.
            </p>
          </div>
          <div className="trust-grid">
            <div className="trust-card glass-card reveal-up delay-1">
              <div className="trust-icon">
                <i className="fas fa-certificate" />
              </div>
              <h3>Licensed Work Standards</h3>
              <p>
                We follow disciplined workmanship practices for residential, commercial, and
                specialty electrical installations.
              </p>
            </div>
            <div className="trust-card glass-card reveal-up delay-2">
              <div className="trust-icon">
                <i className="fas fa-clock" />
              </div>
              <h3>On-Time Delivery</h3>
              <p>
                Clear planning, realistic timelines, and organized site execution help us keep
                projects moving without unnecessary delays.
              </p>
            </div>
            <div className="trust-card glass-card reveal-up delay-3">
              <div className="trust-icon">
                <i className="fas fa-shield-alt" />
              </div>
              <h3>Safety-First Process</h3>
              <p>
                From load planning to testing and final handover, every step is handled with safety
                and reliability in mind.
              </p>
            </div>
            <div className="trust-card glass-card reveal-up delay-4">
              <div className="trust-icon">
                <i className="fas fa-globe-asia" />
              </div>
              <h3>30+ Years Experience</h3>
              <p>
                Our work combines deep local experience in India with valuable international
                exposure across Arab countries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="section-padding">
        <div className="container">
          <div className="section-header reveal-up">
            <h2 className="section-title">
              Premium <span className="text-gradient">Services</span>
            </h2>
            <p className="section-subtitle">
              Delivering high-performance electrical infrastructure for modern environments.
            </p>
          </div>

          <div className="services-track">
            {SERVICE_PAGES.map((srv, idx) => (
              <div
                key={srv.slug}
                className={`service-card glass-card reveal-up delay-${(idx % 3) + 1}`}
              >
                <div className="service-icon-wrapper">
                  <i className={srv.icon} />
                </div>
                <h3>{srv.shortTitle}</h3>
                <p>{srv.tagline}</p>
                <ul className="service-features">
                  {srv.highlights.map((item) => (
                    <li key={item}>
                      <i className="fas fa-check" /> {item}
                    </li>
                  ))}
                </ul>
                <Link href={`/services/${srv.slug}`} className="service-card-link">
                  View Service Details <i className="fas fa-arrow-right" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding cta-strip-wrap">
        <div className="container">
          <div className="cta-strip glass-card reveal-up">
            <div>
              <span className="eyebrow">Ready To Begin?</span>
              <h2>Get your estimate, site visit, or quick consultation today.</h2>
            </div>
            <div className="cta-group">
              <a href="tel:8220296610" className="btn btn-secondary glass-btn">
                Call Now
              </a>
              <a
                href="https://wa.me/918220296610"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary glow-btn"
              >
                WhatsApp Now
              </a>
              <Link href="/estimator" className="btn btn-secondary glass-btn">
                Load Calculator
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="section-padding">
        <div className="container">
          <div className="section-header reveal-up">
            <h2 className="section-title">
              Project <span className="text-gradient">Process</span>
            </h2>
            <p className="section-subtitle">
              A clear workflow helps clients understand what happens from first enquiry to final
              testing.
            </p>
          </div>
          <div className="process-grid">
            <div className="process-step glass-card reveal-up delay-1">
              <span className="process-count">01</span>
              <h3>Consultation</h3>
              <p>We understand your requirement, usage, budget range, and expected finish level.</p>
            </div>
            <div className="process-step glass-card reveal-up delay-2">
              <span className="process-count">02</span>
              <h3>Site Visit</h3>
              <p>
                We inspect the property, measure requirements, and review load, routing, and access
                conditions.
              </p>
            </div>
            <div className="process-step glass-card reveal-up delay-3">
              <span className="process-count">03</span>
              <h3>Estimate</h3>
              <p>
                You receive a practical scope with recommended materials, work plan, and expected
                execution timeline.
              </p>
            </div>
            <div className="process-step glass-card reveal-up delay-4">
              <span className="process-count">04</span>
              <h3>Installation</h3>
              <p>
                Our team carries out wiring, fittings, finishing, and coordination with a clean
                on-site approach.
              </p>
            </div>
            <div className="process-step glass-card reveal-up">
              <span className="process-count">05</span>
              <h3>Final Testing</h3>
              <p>
                We test circuits, confirm safety, and complete a confident handover once everything
                is performing properly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery / Projects */}
      <section id="gallery" className="section-padding">
        <div className="container">
          <div className="section-header reveal-up">
            <h2 className="section-title">
              Featured <span className="text-gradient">Work</span>
            </h2>
            <p className="section-subtitle">A glimpse into our meticulously executed projects.</p>
          </div>

          <div className="video-bento glass-card reveal-up delay-1">
            <div className="video-info">
              <h3>IPC Church Pallavilai</h3>
              <p>
                Experience the precision and scale of our recent flagship project in this visual
                showcase.
              </p>
              <div className="video-badges">
                <span className="badge">Flagship</span>
                <span className="badge">Commercial</span>
              </div>
            </div>
            <div className="video-wrapper">
              <div className="video-overlay">
                <i className="fas fa-play" /> Watch Case Study
              </div>
              <iframe
                id="main-video"
                className="project-video-iframe"
                src="https://www.youtube.com/embed/dfPAnbIDc2I?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=dfPAnbIDc2I&controls=1"
                frameBorder="0"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="IPC Church Pallavilai Project Video"
              />
            </div>
          </div>

          <div className="ba-bento glass-card reveal-up delay-1">
            <div className="video-info">
              <span className="eyebrow">Before &amp; After Transformation</span>
              <h3>DB Panel Dressing &amp; Safety Upgrade</h3>
              <p>
                Drag the slider to compare a cluttered, unsafe distribution board with our
                color-coded, properly labeled MCB &amp; RCCB panel dressing.
              </p>
              <div className="video-badges">
                <span className="badge">MCB &amp; RCCB</span>
                <span className="badge">Color-Coded</span>
                <span className="badge">Zero Loose Wires</span>
              </div>
            </div>
            <BeforeAfterSlider
              beforeSrc="/db-panel-before.webp"
              afterSrc="/db-panel-after.webp"
            />
          </div>

          <div className="text-center mt-4 reveal-up delay-2" style={{ textAlign: 'center', marginTop: 50 }}>
            <Link
              href="/gallery"
              className="btn btn-primary glow-btn"
              style={{ padding: '16px 40px', fontSize: '1.1rem' }}
            >
              Explore Full Gallery <i className="fas fa-arrow-right" />
            </Link>
          </div>
        </div>
      </section>

      <section id="testimonials" className="section-padding">
        <div className="container">
          <div className="section-header reveal-up">
            <h2 className="section-title">
              Client <span className="text-gradient">Testimonials</span>
            </h2>
            <p className="section-subtitle">
              Real project feedback helps new clients understand the quality, finish, and
              professionalism they can expect.
            </p>
          </div>
          <div className="testimonial-grid">
            <article className="testimonial-card glass-card reveal-up delay-1">
              <div className="rating">★★★★★</div>
              <p>
                &ldquo;The wiring and finishing work at IPC Church Pallavilai was completed neatly
                and on schedule. The team handled the scale of the project with confidence.&rdquo;
              </p>
              <h3>IPC Church Committee</h3>
              <span>Pallavilai Project</span>
            </article>
            <article className="testimonial-card glass-card reveal-up delay-2">
              <div className="rating">★★★★★</div>
              <p>
                &ldquo;Our church electrical setup was done with care and proper planning.
                Communication was clear from inspection to final handover.&rdquo;
              </p>
              <h3>A.G. Church Team</h3>
              <span>Midalakadu Installation</span>
            </article>
            <article className="testimonial-card glass-card reveal-up delay-3">
              <div className="rating">★★★★★</div>
              <p>
                &ldquo;The lighting and power work for our commercial space came out clean and
                professional. They respected both timeline and finishing quality.&rdquo;
              </p>
              <h3>Ambaa Mess Management</h3>
              <span>Nagercoil Commercial Work</span>
            </article>
            <article className="testimonial-card glass-card reveal-up delay-4">
              <div className="rating">★★★★★</div>
              <p>
                &ldquo;From concealed wiring to fixture placement, the home electrical work felt
                thoughtfully executed. We appreciated the safety checks and clean detailing.&rdquo;
              </p>
              <h3>Residential Client</h3>
              <span>4 BHK House Project</span>
            </article>
          </div>
        </div>
      </section>

      <section id="google-reviews" className="section-padding">
        <div className="container">
          <div className="section-header reveal-up">
            <h2 className="section-title">
              Google <span className="text-gradient">Reviews</span>
            </h2>
            <p className="section-subtitle">
              Happy with our service? Please leave a Google review. Your feedback helps more people
              find trusted electricians in Nagercoil and Kanyakumari.
            </p>
          </div>
          <div className="areas-layout review-layout">
            <article className="areas-panel glass-card reveal-left review-copy-card">
              <h3>Leave a Quick Review</h3>
              <p>
                Tap the button below to open our official Google review page and share your
                experience.
              </p>
              <div className="review-actions">
                <a
                  href="https://g.page/r/Cee1YrWdJH3REBM/review"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary glow-btn"
                >
                  Write a Google Review
                </a>
              </div>
              <p className="review-help-text">
                Need help instead? <a href="#contact">Contact us</a> and we will support you
                quickly.
              </p>
            </article>
            <article className="areas-panel glass-card reveal-right delay-1 review-qr-card">
              <h3>Scan QR To Review</h3>
              <p>Scan this QR code to open our Google review page instantly.</p>
              <img
                src="/roshinth-electrical-works-google-review-qr.png"
                alt="Google review QR code for Roshinth Electrical Works Nagercoil Kanyakumari"
                width={200}
                height={200}
                loading="lazy"
                className="review-qr-image"
              />
            </article>
          </div>
        </div>
      </section>

      <section className="section-padding cta-strip-wrap">
        <div className="container">
          <div className="cta-strip glass-card reveal-up">
            <div>
              <span className="eyebrow">Talk To Us Directly</span>
              <h2>Prefer a quick call instead of a long enquiry form?</h2>
            </div>
            <div className="cta-group">
              <a href="tel:8220296610" className="btn btn-primary glow-btn">
                Call Now
              </a>
              <a
                href="https://wa.me/918220296610"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary glass-btn"
              >
                WhatsApp Now
              </a>
              <a href="#contact" className="btn btn-secondary glass-btn">
                Get Free Estimate
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="service-areas" className="section-padding">
        <div className="container">
          <div className="section-header reveal-up">
            <h2 className="section-title">
              Doorstep Service <span className="text-gradient">Areas</span>
            </h2>
            <p className="section-subtitle">
              We are a 100% on-site mobile electrician service. We come directly to your home,
              site, or commercial building across Kanyakumari district and nearby locations.
            </p>
          </div>
          <div
            className="areas-panel glass-card reveal-up"
            style={{ maxWidth: 960, margin: '0 auto', textAlign: 'center' }}
          >
            <h3 style={{ marginBottom: 8 }}>Locations We Travel To</h3>
            <p style={{ marginBottom: 24 }}>
              Need on-site wiring, repairs, or full project installations? Our team travels
              directly to your doorstep in all these areas:
            </p>
            <div className="areas-list" style={{ justifyContent: 'center' }}>
              {SERVICE_AREAS.map((area) => (
                <Link key={area.slug} href={`/areas/${area.slug}`}>
                  {area.name}
                </Link>
              ))}
              <span>South Kerala Projects</span>
            </div>
            <div
              style={{
                marginTop: 30,
                display: 'flex',
                justifyContent: 'center',
                gap: 16,
                flexWrap: 'wrap',
              }}
            >
              <a href="tel:8220296610" className="btn btn-primary glow-btn">
                <i className="fas fa-phone-alt" /> Call for Doorstep Visit
              </a>
              <a
                href="https://wa.me/918220296610"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary glass-btn"
              >
                <i className="fab fa-whatsapp" /> WhatsApp Your Location
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="section-padding">
        <div className="container">
          <div className="section-header reveal-up">
            <h2 className="section-title">
              Local SEO <span className="text-gradient">FAQs</span>
            </h2>
            <p className="section-subtitle">
              Helpful answers for people searching electricians in Nagercoil and Kanyakumari.
            </p>
          </div>
          <div className="faq-grid">
            <article className="trust-card glass-card reveal-up delay-1">
              <h3>Who is the best electrician in Nagercoil?</h3>
              <p>
                Roshinth Electrical Works is known for dependable service quality, practical
                planning, and clean finishing across homes, churches, and commercial projects.
              </p>
            </article>
            <article className="trust-card glass-card reveal-up delay-2">
              <h3>Do you provide services in Kanyakumari district?</h3>
              <p>
                Yes. We provide electrician support across Nagercoil, Kanyakumari, Marthandam,
                Thuckalay, and nearby areas based on scope and availability.
              </p>
            </article>
            <article className="trust-card glass-card reveal-up delay-3">
              <h3>How can I book an electrical visit quickly?</h3>
              <p>
                You can call us directly or share your location on WhatsApp for fast response,
                estimate scheduling, and emergency electrical support.
              </p>
            </article>
            <article className="trust-card glass-card reveal-up delay-1">
              <h3>Do you handle home automation and smart switchboards?</h3>
              <p>
                Yes. We install Wi-Fi smart touch switches, motion sensors, automatic water tank
                motor controllers, dusk-to-dawn timers, and smart gate/CCTV power setups.
              </p>
            </article>
            <article className="trust-card glass-card reveal-up delay-2">
              <h3>Do you install inverters, UPS, solar wiring, and earthing?</h3>
              <p>
                Yes. We provide complete inverter and UPS backup wiring, solar ACDB/DCDB
                connections, chemical or copper earth rod grounding, and surge protection.
              </p>
            </article>
            <article className="trust-card glass-card reveal-up delay-3">
              <h3>Can you handle 3-phase commercial, church, and control panel projects?</h3>
              <p>
                Yes. We have 30+ years of experience executing 3-phase commercial wiring, LT
                control panels, generator changeovers, and large church or auditorium lighting
                projects.
              </p>
            </article>
            <article className="trust-card glass-card reveal-up delay-1">
              <h3>Do you handle emergency fault repairs and tripping issues?</h3>
              <p>
                Yes. Call or WhatsApp us for urgent short-circuit troubleshooting, MCB or RCCB
                tripping diagnostics, burnt DB repairs, and fast power restoration.
              </p>
            </article>
            <article className="trust-card glass-card reveal-up delay-2">
              <h3>How do you provide wiring and project estimates?</h3>
              <p>
                After a quick call or on-site inspection, we share a clear itemized estimate
                covering materials, automation or panel specs, and timeline with no hidden charges.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info reveal-left glass-card">
              <h2 className="section-title">
                Start Your <span className="text-gradient">Project</span>
              </h2>
              <p className="section-subtitle">
                Connect with our experts for a comprehensive, no-obligation consultation and elevate
                your space.
              </p>

              <div className="contact-methods">
                <a href="tel:8220296610" className="contact-method-item">
                  <div className="cm-icon">
                    <i className="fas fa-phone-alt" />
                  </div>
                  <div className="cm-details">
                    <span className="cm-label">Call Us Directly</span>
                    <span className="cm-value">+91 8220296610</span>
                  </div>
                </a>
                <a href="mailto:roshinthelectricalworks@gmail.com" className="contact-method-item">
                  <div className="cm-icon">
                    <i className="fas fa-envelope" />
                  </div>
                  <div className="cm-details">
                    <span className="cm-label">Email Us</span>
                    <span className="cm-value">roshinthelectricalworks@gmail.com</span>
                  </div>
                </a>
                <a
                  href="https://wa.me/918220296610"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-method-item"
                >
                  <div className="cm-icon">
                    <i className="fab fa-whatsapp" />
                  </div>
                  <div className="cm-details">
                    <span className="cm-label">Chat on WhatsApp</span>
                    <span className="cm-value">+91 8220296610</span>
                  </div>
                </a>
                <a
                  href="https://g.page/r/Cee1YrWdJH3REBM/review"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-method-item"
                >
                  <div className="cm-icon">
                    <i className="fab fa-google" />
                  </div>
                  <div className="cm-details">
                    <span className="cm-label">Leave a Google Review</span>
                    <span className="cm-value">Tap to rate our service</span>
                  </div>
                </a>
              </div>
            </div>

            <WhatsAppForm />
          </div>
        </div>
      </section>
    </>
  );
}

