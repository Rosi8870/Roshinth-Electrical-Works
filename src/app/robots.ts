import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/quotation', '/quotation.html'],
    },
    sitemap: 'https://roshinthelectricalworks.in/sitemap.xml',
  };
}

