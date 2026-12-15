import React from 'react';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { TestimonialsExplorer } from '@/components/TestimonialsExplorer';
import { SITE_CONFIG } from '@/lib/site-data';
import {
  computeReviewSummary,
  getPublicApprovedTestimonials,
} from '@/lib/testimonials-logic';
import { readAllTestimonials } from '@/lib/testimonials-store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `Client Testimonials | ${SITE_CONFIG.name}`,
  description:
    'Discover what Napa Valley residents and families have shared about their skilled nursing, rehabilitation, and clinical care experiences at Napa Community Health Center.',
};

export default async function TestimonialsPage() {
  const all = await readAllTestimonials();
  const approved = getPublicApprovedTestimonials(all);
  const summary = computeReviewSummary(all);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />
      <main>
        <TestimonialsExplorer
          initialTestimonials={approved}
          initialSummary={summary}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
