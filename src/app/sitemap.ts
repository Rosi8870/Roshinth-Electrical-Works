import type { MetadataRoute } from 'next';
import { SERVICE_AREAS, SERVICE_PAGES } from '@/lib/seo-pages';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-14');

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_PAGES.map((srv) => ({
    url: `https://roshinthelectricalworks.in/services/${srv.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const areaRoutes: MetadataRoute.Sitemap = SERVICE_AREAS.map((area) => ({
    url: `https://roshinthelectricalworks.in/areas/${area.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [
    {
      url: 'https://roshinthelectricalworks.in/',
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        'https://roshinthelectricalworks.in/og-banner.jpg',
        'https://roshinthelectricalworks.in/roshinth-electrical-works-logo-nagercoil.png',
        'https://roshinthelectricalworks.in/rajesh-electrician-nagercoil-kanyakumari.webp',
      ],
    },
    {
      url: 'https://roshinthelectricalworks.in/gallery',
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
      images: [
        'https://roshinthelectricalworks.in/commercial-wiring-upgrade-nagercoil.webp',
        'https://roshinthelectricalworks.in/roshinth-electrical-works-electrical-control-panel-wiring.webp',
        'https://roshinthelectricalworks.in/roshinth-electrical-works-firstcry-signboard-installation.webp',
        'https://roshinthelectricalworks.in/ag-church-electrical-work-midalakadu.webp',
        'https://roshinthelectricalworks.in/csi-church-electrical-installation-pulluvilai.webp',
        'https://roshinthelectricalworks.in/ipc-church-electrical-work-pallavilai.webp',
        'https://roshinthelectricalworks.in/four-bhk-house-wiring-project.webp',
        'https://roshinthelectricalworks.in/db-dressing-panel-wiring.webp',
        'https://roshinthelectricalworks.in/ambaa-mess-commercial-wiring-nagercoil.webp',
        'https://roshinthelectricalworks.in/beauty-parlour-lighting-nagercoil.webp',
        'https://roshinthelectricalworks.in/earth-rod-grounding-safety.webp',
      ],
    },
    {
      url: 'https://roshinthelectricalworks.in/estimator',
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    ...serviceRoutes,
    ...areaRoutes,
  ];
}
