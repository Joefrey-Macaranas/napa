import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { FaqExplorer } from '@/components/FaqExplorer';
import { SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  title: `Frequently Asked Questions | ${SITE_CONFIG.name}`,
  description:
    'Find helpful information about Napa Community Health Center services, scheduling, insurance questions, patient support, and privacy.',
};

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />

      <main>
        {/* A. FAQ Header */}
        <section className="border-b border-slate-200 bg-slate-50/80 py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold text-lime-700">
              {SITE_CONFIG.name} · Napa, CA
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl text-balance">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Have questions about Napa Community Health Center? Find helpful information about our healthcare services, patient support, appointments, and other common concerns.
            </p>
            <p className="mt-3 text-sm text-slate-600">
              Cannot find the answer you are looking for? Please{' '}
              <Link
                href="/#contact"
                className="font-semibold text-lime-800 underline underline-offset-2 hover:text-lime-900"
              >
                contact our Napa team directly
              </Link>{' '}
              or call{' '}
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-semibold text-slate-900 tabular-nums hover:underline"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </section>

        {/* B, C, D & E. Search, Category Tabs & Accordion Sections */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <FaqExplorer />
          </div>
        </section>

        {/* F. FAQ Contact Section */}
        <section className="border-t border-amber-400/70 bg-amber-300 py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                  Still Have Questions?
                </h2>
                <p className="mt-2.5 text-base font-medium text-slate-800">
                  Our team is here to help. Contact Napa Community Health Center for additional information about our services and available support.
                </p>

                <div className="mt-5 space-y-2 text-sm text-slate-900">
                  <p className="flex items-center gap-2 font-medium tabular-nums">
                    <Phone className="h-4 w-4 shrink-0" />
                    <a href={SITE_CONFIG.phoneHref} className="hover:underline">
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </p>
                  <p className="flex items-center gap-2 font-medium">
                    <Mail className="h-4 w-4 shrink-0" />
                    <a href={`mailto:${SITE_CONFIG.email}`} className="hover:underline">
                      {SITE_CONFIG.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-2 font-medium">
                    <MapPin className="h-4 w-4 shrink-0" />
                    <span>{SITE_CONFIG.address}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 md:col-span-5 md:justify-end">
                <Link
                  href="/#contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
