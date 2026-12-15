import React from 'react';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { TestimonialsAdminManager } from '@/components/TestimonialsAdminManager';
import { SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  title: `Staff Testimonial Moderation | ${SITE_CONFIG.name}`,
  description: `Authorized staff review management portal for ${SITE_CONFIG.name}.`,
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default function TestimonialsManagePage() {
  const initialRequiresKey =
    (process.env.TESTIMONIALS_ADMIN_KEY ?? '').trim().length > 0;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />
      <main>
        <TestimonialsAdminManager initialRequiresKey={initialRequiresKey} />
      </main>
      <SiteFooter />
    </div>
  );
}
