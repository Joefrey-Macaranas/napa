import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Activity,
  ArrowRight,
  Bandage,
  Brain,
  Droplets,
  HeartPulse,
  Phone,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { CLINICAL_SERVICES, SITE_CONFIG, type ServiceTone } from '@/lib/site-data';
import { getPhotoForServiceSlug } from '@/lib/site-images';
import { getAlternatingLayoutSide } from '@/lib/services-helpers';

export const metadata: Metadata = {
  title: `Our Healthcare Services | ${SITE_CONFIG.name}`,
  description:
    'Discover the healthcare services and patient support available through Napa Community Health Center. Our goal is to help individuals and families find the information and care they need.',
};

const TONE_BADGE_CLASSES: Record<ServiceTone, string> = {
  green: 'border-lime-300 bg-lime-100 text-lime-900',
  amber: 'border-amber-300 bg-amber-100 text-amber-900',
  sky: 'border-sky-300 bg-sky-100 text-sky-900',
};

function getServiceIcon(slug: string) {
  switch (slug) {
    case 'nursing-care':
      return <Stethoscope className="h-5 w-5" />;
    case 'rehabilitation':
      return <Activity className="h-5 w-5" />;
    case 'mental-health-unit':
      return <Brain className="h-5 w-5" />;
    case 'detoxification':
      return <ShieldCheck className="h-5 w-5" />;
    case 'social-services-support':
      return <Users className="h-5 w-5" />;
    case 'iv-therapies':
      return <Droplets className="h-5 w-5" />;
    case 'wound-care-management':
      return <Bandage className="h-5 w-5" />;
    case 'cardiac-care':
      return <HeartPulse className="h-5 w-5" />;
    default:
      return <Stethoscope className="h-5 w-5" />;
  }
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />

      <main>
        {/* Main Services Header */}
        <section className="border-b border-slate-200 bg-slate-50/80 py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-sm font-semibold text-lime-700">
              {SITE_CONFIG.name} · Napa, California
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl text-balance">
              Our Healthcare Services
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Discover the healthcare services and patient support available through Napa Community Health Center. Our goal is to help individuals and families find the information and care they need.
            </p>
          </div>
        </section>

        {/* Alternating Image & Text Service Sections */}
        <div>
          {CLINICAL_SERVICES.map((service, index) => {
            const photo = getPhotoForServiceSlug(service.slug);
            const { imageSide } = getAlternatingLayoutSide(index);
            const isImageLeft = imageSide === 'left';

            return (
              <section
                key={service.slug}
                id={service.slug}
                className={`scroll-mt-20 border-b border-slate-200/80 py-14 sm:py-20 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'
                }`}
              >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                    {/* Photograph Column */}
                    <div
                      className={`lg:col-span-6 ${
                        isImageLeft ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          priority={index === 0}
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          referrerPolicy="no-referrer"
                          className={`object-cover ${photo.objectPosition}`}
                        />
                      </div>
                    </div>

                    {/* Service Description & CTA Column */}
                    <div
                      className={`lg:col-span-6 ${
                        isImageLeft ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                            TONE_BADGE_CLASSES[service.tone]
                          }`}
                        >
                          {getServiceIcon(service.slug)}
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Verified Napa Care Program
                        </span>
                      </div>

                      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
                        {service.title}
                      </h2>

                      <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
                        {service.shortDescription}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {service.overviewBody}
                      </p>

                      <div className="mt-7 flex flex-wrap items-center gap-4">
                        <Link
                          href={`/services/${service.slug}`}
                          aria-label={`Learn more about ${service.title}`}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-lime-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-lime-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-700 focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                        >
                          <span>Learn More</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Bottom Call-to-Action Section */}
        <section className="border-t border-amber-400/70 bg-amber-300 py-14 sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                Need More Information About Our Services?
              </h2>
              <p className="mt-2.5 text-base font-medium text-slate-800">
                Contact Napa Community Health Center to learn more about available healthcare services and patient support.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                href="/#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <span>CONTACT US</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-900/25 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 tabular-nums transition-colors hover:bg-amber-50 whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
