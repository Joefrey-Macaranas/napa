'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Play,
  Pause,
  CheckCircle2,
  Brain,
  Stethoscope,
  ShieldCheck,
  Users,
  Droplets,
  Bandage,
  HeartPulse,
  Activity,
} from 'lucide-react';
import {
  CLINICAL_SERVICES,
  FACILITY_TOUR_CHAPTERS,
  type ServiceTone,
} from '@/lib/site-data';
import { getPhotoForServiceSlug } from '@/lib/site-images';
import { FacilitySceneVisual } from '@/components/ClinicalIllustrations';
import { StarRating, formatReviewDate } from '@/components/StarRating';
import { formatReviewerDisplayName } from '@/lib/testimonials-logic';
import type { TestimonialRecord } from '@/lib/testimonials-types';

const CARD_TONE_CLASSES: Record<ServiceTone, string> = {
  green: 'bg-lime-200/85 border-lime-400/80 hover:bg-lime-300/80',
  amber: 'bg-amber-200/90 border-amber-400/80 hover:bg-amber-300/85',
  sky: 'bg-sky-200/85 border-sky-400/80 hover:bg-sky-300/80',
};

const PHOTO_GALLERY_SLUGS = [
  'social-services-support',
  'iv-therapies',
  'wound-care-management',
  'cardiac-care',
];

function getServiceIcon(slug: string) {
  switch (slug) {
    case 'mental-health-unit':
      return <Brain className="h-5 w-5 text-slate-900" />;
    case 'nursing-care':
      return <Stethoscope className="h-5 w-5 text-slate-900" />;
    case 'rehabilitation':
      return <Activity className="h-5 w-5 text-slate-900" />;
    case 'detoxification':
      return <ShieldCheck className="h-5 w-5 text-slate-900" />;
    case 'social-services-support':
      return <Users className="h-5 w-5 text-slate-900" />;
    case 'iv-therapies':
      return <Droplets className="h-5 w-5 text-slate-900" />;
    case 'wound-care-management':
      return <Bandage className="h-5 w-5 text-slate-900" />;
    case 'cardiac-care':
      return <HeartPulse className="h-5 w-5 text-slate-900" />;
    default:
      return <Stethoscope className="h-5 w-5 text-slate-900" />;
  }
}

function getExcerpt(text: string, maxLength = 155): { text: string; truncated: boolean } {
  const clean = text.trim();
  if (clean.length <= maxLength) {
    return { text: clean, truncated: false };
  }
  const sliced = clean.slice(0, maxLength).replace(/\s+\S*$/, '');
  return { text: `${sliced}...`, truncated: true };
}

export function TestimonialsSection({
  testimonials = [],
  averageRating = 0,
  totalReviews = 0,
}: {
  testimonials?: TestimonialRecord[];
  averageRating?: number;
  totalReviews?: number;
}) {
  const visibleTestimonials = testimonials.slice(0, 3);

  return (
    <section id="testimonials" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 text-balance">
              What Our Clients Say
            </h2>
            <p className="mt-2 max-w-2xl text-base text-slate-600">
              Verified experiences from Napa Valley residents and family members who trusted our skilled nursing and rehabilitation teams.
            </p>
            {totalReviews > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2.5 text-sm text-slate-700">
                <StarRating rating={averageRating} size="sm" />
                <span className="font-semibold text-slate-900 tabular-nums">
                  {averageRating.toFixed(1)} out of 5
                </span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="tabular-nums">
                  Based on {totalReviews} verified {totalReviews === 1 ? 'review' : 'reviews'}
                </span>
              </div>
            )}
          </div>

          <Link
            href="/testimonials"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-lime-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-lime-800 whitespace-nowrap shrink-0"
          >
            <span>VIEW ALL TESTIMONIALS</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {visibleTestimonials.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
            <p className="text-base text-slate-700">
              Your feedback matters to us. Be among the first to share your experience.
            </p>
            <Link
              href="/testimonials#share-experience"
              className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50"
            >
              <span>Share Your Experience</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {visibleTestimonials.map((item) => {
              const displayName = formatReviewerDisplayName(
                item.first_name,
                item.last_initial
              );
              const excerpt = getExcerpt(item.review_text);

              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-amber-300 bg-amber-100/75 p-6 text-slate-900"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <StarRating rating={item.rating} size="sm" showNumeric />
                      <span className="text-xs font-medium text-slate-700 tabular-nums">
                        {formatReviewDate(item.review_date)}
                      </span>
                    </div>

                    <p className="mt-2.5 text-xs font-medium text-slate-700">
                      {item.service_category}
                    </p>

                    <blockquote className="mt-3 text-sm leading-relaxed text-slate-800 sm:text-base">
                      &ldquo;{excerpt.text}&rdquo;
                    </blockquote>
                  </div>

                  <footer className="mt-6 flex items-center justify-between gap-3 border-t border-amber-300/70 pt-4">
                    <p className="font-display text-sm font-bold text-slate-900">
                      {displayName}
                    </p>
                    <Link
                      href={`/testimonials#${item.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-lime-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <span>Read More</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </footer>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export function AboutAndTourSection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);

  const activeChapter = FACILITY_TOUR_CHAPTERS[activeIndex];

  const handleNextChapter = () => {
    setActiveIndex((prev) => (prev + 1) % FACILITY_TOUR_CHAPTERS.length);
  };

  return (
    <section
      id="about"
      className="scroll-mt-20 border-y border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <div
        id="what-we-do"
        className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8"
      >
        <div className="lg:col-span-5 space-y-5">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 text-balance">
            About Napa Community Health Center
          </h2>
          <p className="text-base leading-relaxed text-slate-600">
            At Napa Community Health Center, we believe compassionate recovery starts with clinical rigor and genuine human warmth. Our 180-bed skilled nursing facility serves residents transitioning from acute hospitalizations as well as individuals requiring attentive long-term nursing care.
          </p>
          <p className="text-base leading-relaxed text-slate-600">
            Our multidisciplinary team—including attending physicians, Registered Nurses, physical and occupational therapists, social workers, and registered dietitians—collaborates daily with families across Napa Valley to restore strength, comfort, and independence.
          </p>

          <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-700" />
              <span>24-hour licensed RN &amp; LVN supervision with on-site IV therapy capability</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-700" />
              <span>Seven-day-a-week physical, occupational, and speech rehabilitation</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-700" />
              <span>Dedicated social services &amp; seamless discharge coordination</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Inside Our Napa Facility
                </h3>
                <p className="text-xs text-slate-500">
                  Facility photo tour · Select a wing to inspect care environments
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsPlayingPreview((prev) => !prev);
                  if (!isPlayingPreview) {
                    handleNextChapter();
                  }
                }}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                {isPlayingPreview ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>Pause Preview</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>Next Wing Tour</span>
                  </>
                )}
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeChapter.id}
                initial={{ opacity: 0.4, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.2 }}
              >
                <FacilitySceneVisual activeChapterId={activeChapter.id} />
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {FACILITY_TOUR_CHAPTERS.map((chapter, idx) => (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setIsPlayingPreview(false);
                  }}
                  className={`rounded-lg border px-3 py-2 text-left transition-colors ${
                    idx === activeIndex
                      ? 'border-lime-700 bg-lime-50 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <p className="truncate text-xs font-semibold">{chapter.title}</p>
                  <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
                    {chapter.duration}
                  </p>
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-lg bg-slate-50 p-4 border border-slate-100">
              <p className="text-sm font-medium text-slate-800">
                {activeChapter.caption}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                {activeChapter.highlights.map((hl, i) => (
                  <span key={hl}>
                    {i > 0 && <span aria-hidden="true" className="mr-4 text-slate-300">·</span>}
                    {hl}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesGridSection() {
  const [selectedSlug, setSelectedSlug] = useState<string>('iv-therapies');
  const activePreview =
    CLINICAL_SERVICES.find((s) => s.slug === selectedSlug) ?? CLINICAL_SERVICES[4];
  const activePhoto = getPhotoForServiceSlug(activePreview.slug);

  return (
    <section id="services" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Napa Community Health Center offers a comprehensive range of specialized clinical, rehabilitative, and supportive care programs.
          </p>
          <div className="mt-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-lime-800 hover:text-lime-900 hover:underline underline-offset-4"
            >
              <span>View All Healthcare Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* 8 Color-Coded Service Blocks */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLINICAL_SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              onMouseEnter={() => setSelectedSlug(service.slug)}
              className={`group flex flex-col justify-between rounded-xl border p-6 transition-all duration-150 ${
                CARD_TONE_CLASSES[service.tone]
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/80 border border-slate-900/10">
                    {getServiceIcon(service.slug)}
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-800 max-w-2xl">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                <span>View Program Details</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>

        {/* Photographic Clinical Service Strip matching the screen recording gallery */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PHOTO_GALLERY_SLUGS.map((slug) => {
            const svc = CLINICAL_SERVICES.find((item) => item.slug === slug);
            if (!svc) return null;
            const svcPhoto = getPhotoForServiceSlug(svc.slug);
            return (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100"
              >
                <Image
                  src={svcPhoto.src}
                  alt={svcPhoto.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  referrerPolicy="no-referrer"
                  className={`object-cover ${svcPhoto.objectPosition} transition-transform duration-300 group-hover:scale-105`}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/85 via-slate-900/45 to-transparent p-4">
                  <p className="font-display text-sm font-bold text-white">
                    {svc.title}
                  </p>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-slate-200">
                    <span>Explore program</span>
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Interactive Clinical Program Spotlight */}
        <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-lime-700">
                Clinical Program Spotlight
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-slate-900">
                {activePreview.heroTitle}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PHOTO_GALLERY_SLUGS.map((slug) => {
                const svc = CLINICAL_SERVICES.find((s) => s.slug === slug);
                if (!svc) return null;
                return (
                  <button
                    key={svc.slug}
                    type="button"
                    onClick={() => setSelectedSlug(svc.slug)}
                    className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      selectedSlug === svc.slug
                        ? 'bg-slate-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {svc.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[240px] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  referrerPolicy="no-referrer"
                  className={`object-cover ${activePhoto.objectPosition}`}
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
              <p className="text-base leading-relaxed text-slate-700">
                {activePreview.overviewBody}
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {activePreview.featuredCallouts.map((callout) => (
                  <div
                    key={callout.title}
                    className="rounded-lg border border-slate-200 bg-white p-4"
                  >
                    <p className="font-display text-sm font-bold text-slate-900">
                      {callout.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {callout.description}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">
                <ul className="space-y-1 text-xs text-slate-700">
                  {activePreview.sections[0]?.highlights.slice(0, 2).map((hl) => (
                    <li key={hl} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-lime-700" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services/${activePreview.slug}`}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-lime-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-lime-800 whitespace-nowrap shrink-0"
                >
                  <span>Open {activePreview.title} Page</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
