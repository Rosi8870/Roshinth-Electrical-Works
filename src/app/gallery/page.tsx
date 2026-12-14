import type { Metadata } from 'next';
import GalleryGrid, { type GalleryItemData } from '@/components/GalleryGrid';

export const metadata: Metadata = {
  title: 'Electrical Projects Gallery in Nagercoil & Kanyakumari | Roshinth Electrical Works',
  description:
    'Explore completed electrical projects by Roshinth Electrical Works in Nagercoil and Kanyakumari, including home wiring, church installations, and commercial lighting.',
  keywords: [
    'Electrician projects Nagercoil',
    'Kanyakumari electrical works gallery',
    'Home wiring portfolio',
    'Church electrical installation',
  ],
  alternates: {
    canonical: 'https://roshinth-electrical-works.vercel.app/gallery',
  },
  openGraph: {
    title: 'Electrical Projects Gallery in Nagercoil & Kanyakumari | Roshinth Electrical Works',
    description:
      'Real project photos from residential and commercial electrical work across Nagercoil and Kanyakumari district.',
    type: 'website',
    url: 'https://roshinth-electrical-works.vercel.app/gallery',
    images: [
      {
        url: 'https://roshinth-electrical-works.vercel.app/commercial-wiring-upgrade-nagercoil.jpg',
        width: 1200,
        height: 630,
        alt: 'Electrical Projects Gallery Nagercoil Roshinth Electrical Works',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Electrical Projects Gallery in Nagercoil & Kanyakumari',
    description: 'Browse real electrician project photos from Nagercoil and Kanyakumari.',
    images: ['https://roshinth-electrical-works.vercel.app/commercial-wiring-upgrade-nagercoil.jpg'],
  },
};

const gallerySchema = {
  '@context': 'https://schema.org',
  '@type': 'ImageGallery',
  name: 'Roshinth Electrical Works Project Gallery',
  url: 'https://roshinth-electrical-works.vercel.app/gallery',
  description:
    'Electrical project gallery featuring residential and commercial works in Nagercoil and Kanyakumari.',
};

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
      name: 'Projects Gallery',
      item: 'https://roshinth-electrical-works.vercel.app/gallery',
    },
  ],
};

const galleryItems: GalleryItemData[] = [
  {
    webp: '/commercial-wiring-upgrade-nagercoil.webp',
    fallback: '/commercial-wiring-upgrade-nagercoil.jpg',
    alt: 'Commercial Wiring Upgrade',
    title: 'Commercial Upgrade',
    subtitle: 'Precision wiring',
    width: 951,
    height: 468,
  },
  {
    webp: '/roshinth-electrical-works-electrical-control-panel-wiring.webp',
    fallback: '/roshinth-electrical-works-electrical-control-panel-wiring.jpeg',
    alt: 'Electrical Control Panel Wiring',
    title: 'Control Panel Wiring',
    subtitle: 'Professional electrical setup',
    width: 1200,
    height: 1600,
  },
  {
    webp: '/roshinth-electrical-works-firstcry-signboard-installation.webp',
    fallback: '/roshinth-electrical-works-firstcry-signboard-installation.jpeg',
    alt: 'Firstcry Signboard Installation',
    title: 'Firstcry Signboard',
    subtitle: 'Signboard installation',
    width: 1200,
    height: 1600,
  },
  {
    webp: '/ag-church-electrical-work-midalakadu.webp',
    fallback: '/ag-church-electrical-work-midalakadu.jpg',
    alt: 'A.G CHURCH Midalakadu',
    title: 'A.G Church',
    subtitle: 'Midalakadu',
    width: 3106,
    height: 4096,
  },
  {
    webp: '/csi-church-electrical-installation-pulluvilai.webp',
    fallback: '/csi-church-electrical-installation-pulluvilai.jpg',
    alt: 'C.S.I CHURCH Pulluvilai',
    title: 'C.S.I Church',
    subtitle: 'Pulluvilai',
    width: 3106,
    height: 4096,
  },
  {
    webp: '/outdoor-lighting-decoration-kanyakumari.webp',
    fallback: '/outdoor-lighting-decoration-kanyakumari.jpg',
    alt: 'Outdoor Decoration',
    title: 'Outdoor Decoration',
    subtitle: 'Lighting setup',
    width: 3106,
    height: 4096,
  },
  {
    webp: '/ipc-church-electrical-work-pallavilai.webp',
    fallback: '/ipc-church-electrical-work-pallavilai.jpg',
    alt: 'I.P.C CHURCH Pallavilai',
    title: 'I.P.C Church',
    subtitle: 'Pallavilai',
    width: 3106,
    height: 4096,
  },
  {
    webp: '/tv-lighting-setup-home.webp',
    fallback: '/tv-lighting-setup-home.jpg',
    alt: 'TV Lighting Setup',
    title: 'TV Lighting',
    subtitle: 'Entertainment Setup',
    width: 1200,
    height: 1600,
  },
  {
    webp: '/beauty-parlour-lighting-nagercoil.webp',
    fallback: '/beauty-parlour-lighting-nagercoil.jpg',
    alt: 'Beauty Parlour',
    title: 'Beauty Parlour',
    subtitle: 'Commercial Lighting',
    width: 3106,
    height: 4096,
  },
  {
    webp: '/four-bhk-house-wiring-project.webp',
    fallback: '/four-bhk-house-wiring-project.jpg',
    alt: '4 BHK HOUSE',
    title: '4 BHK House',
    subtitle: 'Residential Masterpiece',
    width: 3106,
    height: 4096,
  },
  {
    webp: '/profile-light-works-interior.webp',
    fallback: '/profile-light-works-interior.jpg',
    alt: 'Profile Light Works',
    title: 'Profile Light Works',
    subtitle: 'Interior Accents',
    width: 468,
    height: 1040,
  },
  {
    webp: '/ceiling-lights-installation.webp',
    fallback: '/ceiling-lights-installation.jpg',
    alt: 'Ceiling Lights',
    title: 'Ceiling Lights',
    subtitle: 'Ambient Design',
    width: 468,
    height: 1040,
  },
  {
    webp: '/cupboard-lights-kitchen.webp',
    fallback: '/cupboard-lights-kitchen.jpg',
    alt: 'Cupboard Lights',
    title: 'Cupboard Lights',
    subtitle: 'Kitchen Elegance',
    width: 460,
    height: 1024,
  },
  {
    webp: '/tv-cabinet-lighting-interior.webp',
    fallback: '/tv-cabinet-lighting-interior.jpg',
    alt: 'Interior T.V Cabinet',
    title: 'T.V Cabinet',
    subtitle: 'Premium Finish',
    width: 900,
    height: 468,
  },
  {
    webp: '/indoor-step-lighting-work.webp',
    fallback: '/indoor-step-lighting-work.jpg',
    alt: 'Indoor Step Works',
    title: 'Indoor Step Works',
    subtitle: 'Safety & Style',
    width: 460,
    height: 1024,
  },
  {
    webp: '/false-ceiling-electrical-work.webp',
    fallback: '/false-ceiling-electrical-work.jpg',
    alt: 'False Ceiling Works',
    title: 'False Ceiling',
    subtitle: 'Structural Wiring',
    width: 1024,
    height: 768,
  },
  {
    webp: '/full-building-electrical-project.webp',
    fallback: '/full-building-electrical-project.jpg',
    alt: 'Full Building Work',
    title: 'Full Building Work',
    subtitle: 'End to End Project',
    width: 3106,
    height: 4096,
  },
  {
    webp: '/db-dressing-panel-wiring.webp',
    fallback: '/db-dressing-panel-wiring.jpg',
    alt: 'DB Dressing',
    title: 'DB Dressing',
    subtitle: 'Circuit Precision',
    width: 3464,
    height: 3464,
  },
  {
    webp: '/outdoor-lights-exterior-installation.webp',
    fallback: '/outdoor-lights-exterior-installation.jpg',
    alt: 'Outdoor Lights',
    title: 'Outdoor Lights',
    subtitle: 'Exterior Solutions',
    width: 1040,
    height: 780,
  },
  {
    webp: '/ambaa-mess-commercial-wiring-nagercoil.webp',
    fallback: '/ambaa-mess-commercial-wiring-nagercoil.jpg',
    alt: 'Ambaa Mess Nagercoil',
    title: 'Ambaa Mess',
    subtitle: 'Nagercoil Commercial',
    width: 468,
    height: 1040,
  },
  {
    webp: '/earth-rod-grounding-safety.webp',
    fallback: '/earth-rod-grounding-safety.jpg',
    alt: 'Earth Rod',
    title: 'Earth Rod',
    subtitle: 'Grounding & Safety',
    width: 468,
    height: 1040,
  },
];

export default function GalleryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section
        id="gallery"
        className="section-padding"
        style={{ paddingTop: 150, minHeight: '80vh' }}
      >
        <div className="container">
          <div className="section-header reveal-up">
            <span className="eyebrow">Portfolio Archive</span>
            <h1 className="section-title">
              Completed <span className="text-gradient">Projects</span>
            </h1>
            <p className="section-subtitle">
              A comprehensive look at residential, commercial, and church electrical installations
              completed across Nagercoil and Kanyakumari.
            </p>
          </div>

          <GalleryGrid items={galleryItems} />
        </div>
      </section>
    </>
  );
}
