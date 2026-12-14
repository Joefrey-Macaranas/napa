import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight,
  Heart,
  ShieldCheck,
  Scale,
  Accessibility,
  UserCheck,
  Users,
  Phone,
  HelpCircle,
} from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SITE_CONFIG } from '@/lib/site-data';
import { SITE_PHOTOS } from '@/lib/site-images';
import { ABOUT_CONTENT, type CoreValueItem } from '@/lib/about-faq-data';

export const metadata: Metadata = {
  title: `About Us | ${SITE_CONFIG.name}`,
  description:
    'Learn about Napa Community Health Center, our mission, vision, core values, and commitment to compassionate skilled nursing and rehabilitation in Napa, CA.',
};

const VALUE_TONE_CLASSES: Record<CoreValueItem['tone'], string> = {
  green: 'border-lime-300 bg-lime-50/70',
  sky: 'border-sky-300 bg-sky-50/70',
  amber: 'border-amber-300 bg-amber-50/70',
};

function getValueIcon(id: string) {
  switch (id) {
    case 'compassion':
      return <Heart className="h-5 w-5 text-lime-700" />;
    case 'respect':
      return <ShieldCheck className="h-5 w-5 text-sky-700" />;
    case 'integrity':
      return <Scale className="h-5 w-5 text-amber-700" />;
    case 'accessibility':
      return <Accessibility className="h-5 w-5 text-sky-700" />;
    case 'patient-centered':
      return <UserCheck className="h-5 w-5 text-lime-700" />;
    case 'community-commitment':
      return <Users className="h-5 w-5 text-amber-700" />;
    default:
      return <Heart className="h-5 w-5 text-lime-700" />;
  }
}

export default function AboutPage() {
  const heroPhoto = SITE_PHOTOS.aboutFacility;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />

      <main>
        {/* A. About Us Hero */}
        <section className="border-b border-slate-200 bg-slate-50/80 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-sm font-semibold text-lime-700">
                  {SITE_CONFIG.name} · Napa, California
                </p>
                <h1 className="mt-2.5 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl text-balance">
                  {ABOUT_CONTENT.heroHeading}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                  {ABOUT_CONTENT.heroIntro}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {ABOUT_CONTENT.missionStatement}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    href="/#contact"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-lime-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-lime-800 whitespace-nowrap shrink-0"
                  >
                    <span>Contact Us</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/faq"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    <HelpCircle className="h-4 w-4 text-lime-700" />
                    <span>Read Our FAQ</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[300px] sm:min-h-[380px] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <Image
                    src={heroPhoto.src}
                    alt={heroPhoto.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className={`object-cover ${heroPhoto.objectPosition}`}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* B. Who We Are */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                Who We Are
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                An overview of our Napa facility, care philosophy, and structured profile areas maintained for organizational accuracy.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {ABOUT_CONTENT.whoWeAreFields.map((field, index) => (
                <div
                  key={field.id}
                  className={`flex flex-col justify-between rounded-xl border border-slate-200 p-6 ${
                    field.isDraftPlaceholder ? 'bg-slate-50' : 'bg-white'
                  } ${index === 4 ? 'md:col-span-2 lg:col-span-2' : ''}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {field.label}
                      </h3>
                      {field.isDraftPlaceholder && (
                        <span className="text-xs font-medium text-slate-500">
                          Editable placeholder
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {field.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* C. Our Mission & D. Our Vision */}
        <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="rounded-xl border border-lime-300 bg-lime-50/80 p-8">
                <p className="text-xs font-semibold uppercase tracking-wide text-lime-800">
                  {ABOUT_CONTENT.missionTitle}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 text-balance">
                  &ldquo;{ABOUT_CONTENT.missionStatement}&rdquo;
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {ABOUT_CONTENT.missionSupportingText}
                </p>
              </div>

              <div className="rounded-xl border border-sky-300 bg-sky-50/80 p-8">
                <p className="text-xs font-semibold uppercase tracking-wide text-sky-900">
                  {ABOUT_CONTENT.visionTitle}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 text-balance">
                  &ldquo;{ABOUT_CONTENT.visionStatement}&rdquo;
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {ABOUT_CONTENT.visionSupportingText}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* E. Our Core Values */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                Our Core Values
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Six principles guiding daily interactions across our nursing stations, therapy suites, and family communications.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {ABOUT_CONTENT.coreValues.map((val) => (
                <div
                  key={val.id}
                  className={`rounded-xl border p-6 ${VALUE_TONE_CLASSES[val.tone]}`}
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-900/10 bg-white">
                    {getValueIcon(val.id)}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* F. Our Healthcare Team */}
        <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                Our Healthcare Team
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                Dedicated nursing, rehabilitation, and social services professionals collaborate across our Napa campus. Individual leadership biographies below are structured as editable placeholders awaiting organizational confirmation.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ABOUT_CONTENT.teamPlaceholders.map((member) => {
                const photo = SITE_PHOTOS[member.photoKey];
                return (
                  <article
                    key={member.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
                  >
                    <div className="relative aspect-[4/3] w-full bg-slate-100">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        referrerPolicy="no-referrer"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-lime-800">
                        {member.role}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {member.bio}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* G. Prominent Contact Call-to-Action */}
        <section className="border-t border-amber-400/70 bg-amber-300 py-14 sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                {ABOUT_CONTENT.ctaHeading}
              </h2>
              <p className="mt-2 text-base font-medium text-slate-800">
                {ABOUT_CONTENT.ctaDescription}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                href="/#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <span>Contact Us</span>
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
