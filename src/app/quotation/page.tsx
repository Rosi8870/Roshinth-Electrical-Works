import type { Metadata } from 'next';
import QuotationGenerator from '@/components/QuotationGenerator';

export const metadata: Metadata = {
  title: 'Quotation Generator | Roshinth Electrical Works',
  description: 'Generate and download quotation for electrical works.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function QuotationPage() {
  return <QuotationGenerator />;
}

