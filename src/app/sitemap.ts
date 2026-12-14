import type { MetadataRoute } from 'next';
import { SERVICE_AREAS, SERVICE_PAGES } from '@/lib/seo-pages';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-14');

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_PAGES.map((srv) => ({
    url: `https://roshinth-electrical-works.vercel.app/services/${srv.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const areaRoutes: MetadataRoute.Sitemap = SERVICE_AREAS.map((area) => ({
    url: `https://roshinth-electrical-works.vercel.app/areas/${area.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [
    {
      url: 'https://roshinth-electrical-works.vercel.app/',
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        'https://roshinth-electrical-works.vercel.app/og-banner.jpg',
        'https://roshinth-electrical-works.vercel.app/roshinth-electrical-works-logo-nagercoil.png',
        'https://roshinth-electrical-works.vercel.app/rajesh-electrician-nagercoil-kanyakumari.webp',
      ],
    },
    {
      url: 'https://roshinth-electrical-works.vercel.app/gallery',
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
      images: [
        'https://roshinth-electrical-works.vercel.app/commercial-wiring-upgrade-nagercoil.webp',
        'https://roshinth-electrical-works.vercel.app/roshinth-electrical-works-electrical-control-panel-wiring.webp',
        'https://roshinth-electrical-works.vercel.app/roshinth-electrical-works-firstcry-signboard-installation.webp',
        'https://roshinth-electrical-works.vercel.app/ag-church-electrical-work-midalakadu.webp',
        'https://roshinth-electrical-works.vercel.app/csi-church-electrical-installation-pulluvilai.webp',
        'https://roshinth-electrical-works.vercel.app/ipc-church-electrical-work-pallavilai.webp',
        'https://roshinth-electrical-works.vercel.app/four-bhk-house-wiring-project.webp',
        'https://roshinth-electrical-works.vercel.app/db-dressing-panel-wiring.webp',
        'https://roshinth-electrical-works.vercel.app/ambaa-mess-commercial-wiring-nagercoil.webp',
        'https://roshinth-electrical-works.vercel.app/beauty-parlour-lighting-nagercoil.webp',
        'https://roshinth-electrical-works.vercel.app/earth-rod-grounding-safety.webp',
      ],
    },
    {
      url: 'https://roshinth-electrical-works.vercel.app/estimator',
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    ...serviceRoutes,
    ...areaRoutes,
  ];
}
