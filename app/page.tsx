import React from 'react';
import Link from 'next/link';
import { Award, ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { HeroCareSceneIllustration } from '@/components/ClinicalIllustrations';
import {
  AboutAndTourSection,
  ServicesGridSection,
  TestimonialsSection,
} from '@/components/HomeInteractiveSections';
import { ContactInquirySection } from '@/components/ContactInquirySection';
import { SITE_CONFIG } from '@/lib/site-data';
import {
  computeReviewSummary,
  getHomepageFeaturedTestimonials,
} from '@/lib/testimonials-logic';
import { readAllTestimonials } from '@/lib/testimonials-store';
import { getServerMapsConfig } from '@/lib/maps-config.server';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const allTestimonials = await readAllTestimonials();
  const featuredTestimonials = getHomepageFeaturedTestimonials(allTestimonials, 3);
  const summary = computeReviewSummary(allTestimonials);
  const mapsConfig = await getServerMapsConfig();

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />

      <main>
        {/* Hero Section */}
        <section className="border-b border-slate-200 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              {/* Left Column: Primary Copy & CTA */}
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-sm font-semibold text-lime-700">
                  Skilled Nursing &amp; Post-Acute Rehabilitation · Napa, California
                </p>
                <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1] text-balance">
                  {SITE_CONFIG.name}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  {SITE_CONFIG.name} ({SITE_CONFIG.shortName}) is a {SITE_CONFIG.bedsCount}-bed skilled nursing facility in Napa, CA. We are dedicated to treating every resident with clinical excellence, compassion, and restorative rehabilitation.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="#contact"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-lime-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-lime-800 whitespace-nowrap shrink-0"
                  >
                    <span>Schedule a Tour</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 tabular-nums transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    <Phone className="h-4 w-4 text-lime-700" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </div>

                <div className="mt-7 flex items-center gap-2.5 text-sm font-medium text-sky-900">
                  <Award className="h-5 w-5 shrink-0 text-red-700" />
                  <span>
                    Recognized among California’s Best Nursing Homes by Newsweek
                  </span>
                </div>
              </div>

              {/* Right Column: Balanced Hero Visual */}
              <div className="lg:col-span-6">
                <HeroCareSceneIllustration />
              </div>
            </div>

            {/* Full-width 4-column Recognition & Clinical Proof Strip below Hero */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-center justify-between rounded-xl border border-red-200 bg-white p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-red-700">
                    Newsweek Recognition
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold text-slate-900 tabular-nums">
                    Best Nursing Homes 2022
                  </p>
                </div>
                <Award className="h-7 w-7 shrink-0 text-red-600" />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-red-200 bg-white p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-red-700">
                    Newsweek Recognition
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold text-slate-900 tabular-nums">
                    Best Nursing Homes 2023
                  </p>
                </div>
                <Award className="h-7 w-7 shrink-0 text-red-600" />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Licensed Capacity
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold text-slate-900 tabular-nums">
                    {SITE_CONFIG.bedsCount} Skilled Care Beds
                  </p>
                </div>
                <ShieldCheck className="h-7 w-7 shrink-0 text-lime-700" />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Clinical Availability
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold text-slate-900 tabular-nums">
                    24/7 RN &amp; IV Care
                  </p>
                </div>
                <Phone className="h-6 w-6 shrink-0 text-sky-700" />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <TestimonialsSection
          testimonials={featuredTestimonials}
          averageRating={summary.averageRating}
          totalReviews={summary.totalReviews}
        />

        {/* About & Interactive Facility Tour Section */}
        <AboutAndTourSection />

        {/* Services Grid & Clinical Spotlight Section */}
        <ServicesGridSection />

        {/* Call Now Banner & Get In Touch Contact Form + Interactive Facility Map */}
        <ContactInquirySection
          mapsApiKey={mapsConfig.apiKey}
          mapsAddress={mapsConfig.address}
          mapsCoordinates={mapsConfig.coordinates}
          mapsFormattedAddress={mapsConfig.formattedAddress}
          mapsQuotaExceeded={mapsConfig.quotaExceeded}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
