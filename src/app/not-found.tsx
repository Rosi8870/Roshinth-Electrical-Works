import Link from 'next/link';

export default function NotFound() {
  return (
    <section
      className="section-padding"
      style={{
        minHeight: '75vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 140,
      }}
    >
      <div className="container">
        <div
          className="glass-card"
          style={{
            maxWidth: 640,
            margin: '0 auto',
            padding: '48px 32px',
            textAlign: 'center',
          }}
        >
          <span className="eyebrow">Error 404</span>
          <h1 className="section-title" style={{ marginBottom: 14 }}>
            Page <span className="text-gradient">Not Found</span>
          </h1>
          <p
            style={{
              color: 'var(--text-muted)',
              marginBottom: 30,
              fontSize: '1rem',
            }}
          >
            The page you are looking for may have moved. Explore our electrical services, project
            gallery, or contact us directly for doorstep service in Nagercoil &amp; Kanyakumari.
          </p>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 14,
              flexWrap: 'wrap',
            }}
          >
            <Link href="/" className="btn btn-primary">
              <i className="fas fa-home" /> Back to Home
            </Link>
            <Link href="/gallery" className="btn btn-secondary">
              <i className="fas fa-images" /> View Projects
            </Link>
            <a href="tel:8220296610" className="btn btn-secondary">
              <i className="fas fa-phone" /> Call +91 8220296610
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

