import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import SiteChrome from '@/components/SiteChrome';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#07090d',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://roshinth-electrical-works.vercel.app'),
  verification: {
    google: 'YXXYnOgoB7W0EyFAYTcm0AwBGHahXwTYeTobdeNtHRw',
  },
  authors: [{ name: 'Roshinth Electrical Works' }],
  manifest: '/site.webmanifest',
  icons: {
    icon: '/favicon.ico',
    apple: '/roshinth-electrical-works-logo-nagercoil.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  other: {
    'geo.region': 'IN-TN',
    'geo.placename': 'Vetturnimadam, Nagercoil, Kanyakumari',
    'geo.position': '8.1917;77.4208',
    ICBM: '8.1917, 77.4208',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
        />
      </head>
      <body className="dark-mode">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-YS99Y9TJHQ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-YS99Y9TJHQ');
          `}
        </Script>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
