import type { Metadata } from 'next';
import './globals.css';
import { MapsQuotaBanner } from '@/components/MapsQuotaBanner';

export const metadata: Metadata = {
  title: 'Napa Community Health Center | Skilled Nursing & Rehabilitation in Napa, CA',
  description:
    'Napa Community Health Center (NCHC) is a 180-bed skilled nursing and post-acute rehabilitation center in Napa, CA offering specialized nursing, IV therapy, wound care, and cardiac recovery.',
  openGraph: {
    title: 'Napa Community Health Center',
    description:
      'Compassionate skilled nursing, post-acute rehabilitation, and specialized infusion & cardiac care in Napa, California.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Napa Community Health Center',
    description:
      'Compassionate skilled nursing, post-acute rehabilitation, and specialized infusion & cardiac care in Napa, California.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900 antialiased" suppressHydrationWarning>
        <MapsQuotaBanner />
        {children}
      </body>
    </html>
  );
}
