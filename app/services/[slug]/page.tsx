import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, CheckCircle2, Phone, ShieldCheck } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ContactInquirySection } from '@/components/ContactInquirySection';
import {
  CLINICAL_SERVICES,
  SITE_CONFIG,
  type ServiceTone,
} from '@/lib/site-data';
import { resolveVerifiedService } from '@/lib/services-helpers';
import { SITE_PHOTOS, getPhotoForServiceSlug } from '@/lib/site-images';
import { getServerMapsConfig } from '@/lib/maps-config.server';

const TONE_SURFACE: Record<ServiceTone, string> = {
  green: 'border-lime-300 bg-lime-50',
  amber: 'border-amber-300 bg-amber-50',
  sky: 'border-sky-300 bg-sky-50',
};

export function generateStaticParams() {
  return CLINICAL_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = resolveVerifiedService(slug);
  if (!service) {
    return { title: 'Service Not Found | Napa Community Health Center' };
  }
  return {
    title: `${service.title} | ${SITE_CONFIG.name}`,
    description: service.heroSubtitle,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = resolveVerifiedService(slug);

  if (!service) {
    notFound();
  }

  const otherServices = CLINICAL_SERVICES.filter((item) => item.slug !== service.slug);
  const servicePhoto = getPhotoForServiceSlug(service.slug);
  const mapsConfig = await getServerMapsConfig();

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />

      <main>
        {/* Hero Header with matched clinical photograph */}
        <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Healthcare Services</span>
            </Link>

            <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-sm font-semibold text-lime-700">
                  {SITE_CONFIG.name} · Napa, CA
                </p>
                <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl text-balance">
                  {service.heroTitle}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  {service.heroSubtitle}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href="#contact"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-lime-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-lime-800 whitespace-nowrap shrink-0"
                  >
                    <span>Schedule Care Consultation</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 tabular-nums transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    <Phone className="h-4 w-4 text-lime-700" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[300px] sm:min-h-[360px] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <Image
                    src={servicePhoto.src}
                    alt={servicePhoto.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className={`object-cover ${servicePhoto.objectPosition}`}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/85 via-slate-900/40 to-transparent px-5 py-4 text-white">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-lime-400" />
                      <p className="font-display text-sm font-bold">
                        {service.overviewTitle}
                      </p>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-200 tabular-nums">
                      24/7 RN Supervision · {SITE_CONFIG.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Specialized Program Overview & Featured Callouts */}
        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className={`rounded-xl border p-6 sm:p-8 ${TONE_SURFACE[service.tone]}`}>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                {service.overviewTitle}
              </h2>
              <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-slate-700">
                {service.overviewBody}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {service.featuredCallouts.map((callout) => (
                <div
                  key={callout.title}
                  className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
                >
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {callout.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {callout.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Optional 3-pillar safety comparison (matches IV Therapies page in video) */}
        {service.safetyComparison && (
          <section className="border-y border-slate-200 bg-slate-50 py-14 sm:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {service.safetyComparison.heading}
                </h2>
                <p className="mt-2 text-base text-slate-600">
                  {service.safetyComparison.subheading}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {service.safetyComparison.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className={`rounded-xl border p-6 ${TONE_SURFACE[pillar.tone]}`}
                  >
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Detailed Clinical Sections with matched supporting clinical photography */}
        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
            {service.sections.map((section, idx) => {
              const supportingPhoto =
                idx === 0
                  ? servicePhoto
                  : idx === 1
                  ? SITE_PHOTOS.aboutFacility
                  : servicePhoto;

              return (
                <div
                  key={section.heading}
                  className="grid grid-cols-1 gap-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <p className="text-xs font-semibold text-lime-700 tabular-nums">
                        0{idx + 1}. Clinical Protocol
                      </p>
                      <h2 className="mt-1.5 font-display text-2xl font-bold text-slate-900">
                        {section.heading}
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-slate-600">
                        {section.body}
                      </p>
                    </div>

                    <ul className="space-y-2.5 rounded-lg bg-slate-50 p-5 border border-slate-100">
                      {section.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-700" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                      <Image
                        src={supportingPhoto.src}
                        alt={supportingPhoto.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        referrerPolicy="no-referrer"
                        className={`object-cover ${supportingPhoto.objectPosition}`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Explore Other Services */}
        <section className="border-t border-slate-200 bg-slate-50 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Explore Other Programs at {SITE_CONFIG.name}
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {otherServices.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-lime-600"
                >
                  <div>
                    <p className="font-display text-base font-semibold text-slate-900 group-hover:text-lime-800">
                      {item.title}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                      {item.shortDescription}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-lime-700" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ContactInquirySection
          defaultService={service.title}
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
