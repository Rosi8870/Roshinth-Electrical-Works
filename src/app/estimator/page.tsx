import type { Metadata } from 'next';
import LoadEstimator from '@/components/LoadEstimator';

export const metadata: Metadata = {
  title: 'Electrical Load & Estimate Calculator | Roshinth Electrical Works Nagercoil',
  description:
    'Calculate your home or commercial electrical load (kW), single vs 3-phase requirement, MCB/RCCB sizing, and inverter backup capacity in Nagercoil & Kanyakumari.',
  alternates: {
    canonical: 'https://roshinth-electrical-works.vercel.app/estimator',
  },
  openGraph: {
    title: 'Electrical Load & Estimate Calculator | Roshinth Electrical Works',
    description:
      'Instant electrical load, phase, breaker, and inverter sizing calculator for homes and commercial buildings in Nagercoil & Kanyakumari.',
    type: 'website',
    url: 'https://roshinth-electrical-works.vercel.app/estimator',
    images: [
      {
        url: 'https://roshinth-electrical-works.vercel.app/og-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Electrical Load Calculator - Roshinth Electrical Works',
      },
    ],
  },
};

export default function EstimatorPage() {
  return (
    <section className="section-padding" style={{ paddingTop: 140 }}>
      <div className="container">
        <div className="section-header reveal-up active">
          <span className="eyebrow">Interactive Planning Tool</span>
          <h1 className="section-title">
            Electrical Load &amp; <span className="text-gradient">Estimate Calculator</span>
          </h1>
          <p className="section-subtitle">
            Plan your home, villa, or shop wiring before starting work. Instantly check kW load,
            1-phase vs 3-phase requirement, breaker rating, and inverter capacity.
          </p>
        </div>

        <LoadEstimator />
      </div>
    </section>
  );
}

