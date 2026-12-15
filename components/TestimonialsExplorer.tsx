'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  MessageSquarePlus,
  ShieldCheck,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import { CLINICAL_SERVICES, SITE_CONFIG } from '@/lib/site-data';
import { SITE_PHOTOS } from '@/lib/site-images';
import { StarRating, formatReviewDate } from '@/components/StarRating';
import {
  filterAndSortTestimonials,
  formatReviewerDisplayName,
} from '@/lib/testimonials-logic';
import type {
  RatingFilter,
  ReviewSummary,
  SortOption,
  TestimonialRecord,
} from '@/lib/testimonials-types';

const INITIAL_VISIBLE_COUNT = 3;
const LOAD_MORE_STEP = 3;

const RATING_FILTER_OPTIONS: Array<{ value: RatingFilter; label: string }> = [
  { value: 'all', label: 'All Reviews' },
  { value: 5, label: '5 Stars' },
  { value: 4, label: '4 Stars' },
  { value: 3, label: '3 Stars' },
  { value: 2, label: '2 Stars' },
  { value: 1, label: '1 Star' },
];

interface TestimonialsExplorerProps {
  initialTestimonials: TestimonialRecord[];
  initialSummary: ReviewSummary;
}

export function TestimonialsExplorer({
  initialTestimonials,
  initialSummary,
}: TestimonialsExplorerProps) {
  const [testimonials, setTestimonials] =
    useState<TestimonialRecord[]>(initialTestimonials);
  const [summary, setSummary] = useState<ReviewSummary>(initialSummary);
  const [ratingFilter, setRatingFilter] = useState<RatingFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('recent');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);

  // Submission drawer / form state
  const [formOpen, setFormOpen] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastInitial, setLastInitial] = useState('');
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [serviceCategory, setServiceCategory] = useState('General Care Experience');
  const [reviewText, setReviewText] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submissionSuccess, setSubmissionSuccess] = useState<string | null>(null);

  // Support deep links (#t4 or #share-experience)
  useEffect(() => {
    const applyHashTarget = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'share-experience') {
        setFormOpen(true);
      } else if (hash) {
        const sorted = filterAndSortTestimonials(testimonials, ratingFilter, sortBy);
        const matchIndex = sorted.findIndex((item) => item.id === hash);
        if (matchIndex >= INITIAL_VISIBLE_COUNT) {
          setVisibleCount((prev) => Math.max(prev, matchIndex + 1));
        }
        window.requestAnimationFrame(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        });
      }
    };

    const frameId = window.requestAnimationFrame(applyHashTarget);
    window.addEventListener('hashchange', applyHashTarget);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('hashchange', applyHashTarget);
    };
  }, [testimonials, ratingFilter, sortBy]);

  const filteredAndSorted = useMemo(
    () => filterAndSortTestimonials(testimonials, ratingFilter, sortBy),
    [testimonials, ratingFilter, sortBy]
  );

  const visibleTestimonials = useMemo(
    () => filteredAndSorted.slice(0, visibleCount),
    [filteredAndSorted, visibleCount]
  );

  const hasMoreReviews = visibleTestimonials.length < filteredAndSorted.length;

  const handleFilterChange = (nextFilter: RatingFilter) => {
    setRatingFilter(nextFilter);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleOpenShareForm = () => {
    setFormOpen(true);
    setSubmissionSuccess(null);
    requestAnimationFrame(() => {
      const el = document.getElementById('share-experience');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});
    setSubmissionSuccess(null);

    const clientErrors: Record<string, string> = {};
    if (firstName.trim().length < 2) {
      clientErrors.first_name = 'Please enter your first name (at least 2 characters).';
    }
    if (!/^[A-Za-z]\.?$/.test(lastInitial.trim())) {
      clientErrors.last_initial = 'Please enter a single last initial (A–Z).';
    }
    if (selectedRating < 1 || selectedRating > 5) {
      clientErrors.rating = 'Please select a star rating from 1 to 5.';
    }
    if (reviewText.trim().length < 20) {
      clientErrors.review_text =
        'Please share at least 20 characters about your experience.';
    }
    if (!consentChecked) {
      clientErrors.consent_to_publish =
        'Please confirm permission to display your first name and last initial.';
    }

    if (Object.keys(clientErrors).length > 0) {
      setFormErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          first_name: firstName.trim(),
          last_initial: lastInitial.trim().replace(/\.$/, ''),
          rating: selectedRating,
          service_category: serviceCategory,
          review_text: reviewText.trim(),
          consent_to_publish: consentChecked,
          honeypot,
        }),
      });

      const data = (await res.json()) as {
        ok: boolean;
        message?: string;
        errors?: Record<string, string>;
      };

      if (!res.ok || !data.ok) {
        setFormErrors(
          data.errors ?? {
            form: data.message ?? 'Please check the highlighted fields and try again.',
          }
        );
        return;
      }

      setSubmissionSuccess(
        data.message ??
          'Thank you for sharing your experience. Your feedback has been submitted for staff review before publication.'
      );
      setFirstName('');
      setLastInitial('');
      setSelectedRating(0);
      setServiceCategory('General Care Experience');
      setReviewText('');
      setConsentChecked(false);
      setHoneypot('');

      // Refresh public summary silently (pending review must remain hidden publicly)
      const refreshRes = await fetch('/api/testimonials');
      if (refreshRes.ok) {
        const refreshed = (await refreshRes.json()) as {
          ok: boolean;
          testimonials?: TestimonialRecord[];
          summary?: ReviewSummary;
        };
        if (refreshed.ok && refreshed.testimonials && refreshed.summary) {
          setTestimonials(refreshed.testimonials);
          setSummary(refreshed.summary);
        }
      }
    } catch {
      setFormErrors({
        form: 'Unable to submit feedback right now. Please try again shortly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* 1. Testimonials Hero Section */}
      <section className="border-b border-slate-200 bg-slate-50/80 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-semibold text-lime-700">
                Resident &amp; Family Experiences · {SITE_CONFIG.name}
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl text-balance">
                What Our Clients Say
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Your experiences and feedback matter to us. Discover what our clients have shared about their experiences with Napa Community Health Center.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleOpenShareForm}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-lime-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-lime-800 whitespace-nowrap shrink-0"
                >
                  <MessageSquarePlus className="h-4 w-4" />
                  <span>Share Your Experience</span>
                </button>
                <Link
                  href="/#contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <span>Schedule a Tour</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[260px] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <Image
                  src={SITE_PHOTOS.hero.src}
                  alt={SITE_PHOTOS.hero.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className={`object-cover ${SITE_PHOTOS.hero.objectPosition}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Overall Review Summary Section */}
      <section aria-labelledby="review-summary-heading" className="border-b border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 space-y-2.5">
                <h2
                  id="review-summary-heading"
                  className="font-display text-lg font-bold text-slate-900"
                >
                  Overall Client Satisfaction
                </h2>
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-5xl font-bold tracking-tight text-slate-900 tabular-nums">
                    {summary.totalReviews > 0 ? summary.averageRating.toFixed(1) : '—'}
                  </span>
                  <span className="text-sm font-medium text-slate-500">
                    out of 5.0
                  </span>
                </div>
                <StarRating rating={summary.averageRating} size="lg" />
                <p className="pt-1 text-sm text-slate-700 tabular-nums">
                  Based on <strong className="font-semibold text-slate-900">{summary.totalReviews}</strong> verified{' '}
                  {summary.totalReviews === 1 ? 'review' : 'reviews'}
                </p>
                <p className="text-xs text-slate-500">
                  Source: Napa Community Health Center Feedback · Published after staff privacy &amp; verification review
                </p>
              </div>

              <div className="lg:col-span-7 space-y-2.5">
                {summary.distribution.map((bucket) => (
                  <button
                    key={bucket.stars}
                    type="button"
                    onClick={() => handleFilterChange(bucket.stars)}
                    className={`flex w-full items-center gap-3 rounded-lg px-2 py-1 text-left transition-colors hover:bg-white ${
                      ratingFilter === bucket.stars ? 'bg-white ring-1 ring-lime-600' : ''
                    }`}
                  >
                    <span className="w-16 shrink-0 text-xs font-semibold text-slate-700 tabular-nums">
                      {bucket.stars} {bucket.stars === 1 ? 'Star' : 'Stars'}
                    </span>
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-amber-500 transition-all duration-300"
                        style={{ width: `${bucket.percentage}%` }}
                      />
                    </div>
                    <span className="w-20 shrink-0 text-right text-xs font-medium text-slate-600 tabular-nums">
                      {bucket.count} ({bucket.percentage}%)
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Filtering, Sorting & Review Cards Section */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 text-balance">
                What Our Clients Say About Us
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Showing {visibleTestimonials.length} of {filteredAndSorted.length} verified{' '}
                {filteredAndSorted.length === 1 ? 'testimonial' : 'testimonials'}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:justify-end">
              <div
                role="group"
                aria-label="Filter reviews by star rating"
                className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
              >
                {RATING_FILTER_OPTIONS.map((opt) => (
                  <button
                    key={String(opt.value)}
                    type="button"
                    onClick={() => handleFilterChange(opt.value)}
                    className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      ratingFilter === opt.value
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <SlidersHorizontal className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <label htmlFor="sort-reviews" className="sr-only">
                  Sort reviews
                </label>
                <select
                  id="sort-reviews"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-lime-700 focus:outline-none focus:ring-2 focus:ring-lime-700/20"
                >
                  <option value="recent">Most Recent</option>
                  <option value="highest">Highest Rated</option>
                  <option value="lowest">Lowest Rated</option>
                </select>
              </div>
            </div>
          </div>

          {summary.totalReviews === 0 ? (
            <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-10 text-center">
              <p className="font-display text-lg font-semibold text-slate-900">
                Your feedback matters to us. Be among the first to share your experience.
              </p>
              <button
                type="button"
                onClick={handleOpenShareForm}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-lime-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-lime-800"
              >
                <span>Share Your Experience</span>
              </button>
            </div>
          ) : filteredAndSorted.length === 0 ? (
            <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-10 text-center">
              <p className="font-display text-lg font-semibold text-slate-900">
                No verified reviews match the {ratingFilter}-star filter yet.
              </p>
              <p className="mt-1.5 text-sm text-slate-600">
                Select another star rating or view all published client experiences.
              </p>
              <button
                type="button"
                onClick={() => handleFilterChange('all')}
                className="mt-5 inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                Show All Reviews
              </button>
            </div>
          ) : (
            <>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visibleTestimonials.map((item) => {
                  const displayName = formatReviewerDisplayName(
                    item.first_name,
                    item.last_initial
                  );

                  return (
                    <article
                      key={item.id}
                      id={item.id}
                      className="scroll-mt-24 flex flex-col justify-between rounded-xl border border-slate-200 bg-amber-50/45 p-6 text-slate-900"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <StarRating rating={item.rating} size="sm" showNumeric />
                          <span className="text-xs font-medium text-slate-600 tabular-nums">
                            {formatReviewDate(item.review_date)}
                          </span>
                        </div>

                        {item.service_category && (
                          <p className="mt-2.5 text-xs font-semibold text-slate-700">
                            {item.service_category}
                          </p>
                        )}

                        <blockquote className="mt-3.5 text-sm leading-relaxed text-slate-800 sm:text-[15px]">
                          &ldquo;{item.review_text}&rdquo;
                        </blockquote>
                      </div>

                      <div className="mt-6 border-t border-slate-200/80 pt-4">
                        <p className="font-display text-sm font-bold text-slate-900">
                          {displayName}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              {hasMoreReviews && (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold tracking-wide text-slate-900 transition-colors hover:bg-slate-50"
                  >
                    LOAD MORE REVIEWS
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* 4. Client Experience Submission Section */}
      <section
        id="share-experience"
        className="scroll-mt-20 border-t border-slate-200 bg-slate-50 py-16"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  We Value Your Feedback
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  Your feedback helps us understand your experience and continue improving the care and support we provide.
                </p>
              </div>

              {!formOpen && (
                <button
                  type="button"
                  onClick={() => {
                    setFormOpen(true);
                    setSubmissionSuccess(null);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-lime-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-lime-800 whitespace-nowrap shrink-0"
                >
                  <span>SHARE YOUR EXPERIENCE</span>
                </button>
              )}
            </div>

            {submissionSuccess && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-lg border border-lime-300 bg-lime-50 p-4 text-sm text-lime-950"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-lime-700" />
                <div>
                  <p className="font-semibold">Review Submitted for Moderation</p>
                  <p className="mt-1 text-lime-900">{submissionSuccess}</p>
                </div>
              </div>
            )}

            {formOpen && (
              <form
                onSubmit={handleSubmitReview}
                noValidate
                className="mt-8 space-y-5 border-t border-slate-200 pt-8"
              >
                {/* Honeypot anti-spam field hidden visually */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="review-website">Website</label>
                  <input
                    id="review-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {formErrors.form && (
                  <p role="alert" className="text-sm font-medium text-red-700">
                    {formErrors.form}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="reviewer-first-name"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      First Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="reviewer-first-name"
                      type="text"
                      required
                      maxLength={40}
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="e.g. Margaret"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-lime-700 focus:outline-none focus:ring-2 focus:ring-lime-700/20"
                    />
                    {formErrors.first_name && (
                      <p className="mt-1 text-xs text-red-700">{formErrors.first_name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="reviewer-last-initial"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Last Initial <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="reviewer-last-initial"
                      type="text"
                      required
                      maxLength={2}
                      value={lastInitial}
                      onChange={(e) => setLastInitial(e.target.value.toUpperCase())}
                      placeholder="e.g. C"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm uppercase text-slate-900 focus:border-lime-700 focus:outline-none focus:ring-2 focus:ring-lime-700/20"
                    />
                    {formErrors.last_initial && (
                      <p className="mt-1 text-xs text-red-700">{formErrors.last_initial}</p>
                    )}
                  </div>
                </div>

                <p className="flex items-center gap-2 text-xs text-slate-600">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-lime-700" />
                  <span>
                    Privacy safeguard: Only your first name and last initial (e.g., Margaret C.) are published. Please do not include medical record details or personal contact info.
                  </span>
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <span className="block text-sm font-semibold text-slate-800">
                      Star Rating <span className="text-red-600">*</span>
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Select your star rating"
                      className="mt-2 flex items-center gap-1.5"
                    >
                      {[1, 2, 3, 4, 5].map((starValue) => {
                        const active = selectedRating >= starValue;
                        return (
                          <button
                            key={starValue}
                            type="button"
                            role="radio"
                            aria-checked={selectedRating === starValue}
                            aria-label={`${starValue} ${starValue === 1 ? 'star' : 'stars'}`}
                            onClick={() => setSelectedRating(starValue)}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white transition-colors hover:border-amber-400 hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-700"
                          >
                            <Star
                              className={`h-5 w-5 ${
                                active
                                  ? 'fill-amber-500 text-amber-500'
                                  : 'text-slate-300'
                              }`}
                            />
                          </button>
                        );
                      })}
                      {selectedRating > 0 && (
                        <span className="ml-2 text-xs font-semibold text-slate-700 tabular-nums">
                          {selectedRating}.0 / 5.0
                        </span>
                      )}
                    </div>
                    {formErrors.rating && (
                      <p className="mt-1 text-xs text-red-700">{formErrors.rating}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="reviewer-service"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Care Program (Optional)
                    </label>
                    <select
                      id="reviewer-service"
                      value={serviceCategory}
                      onChange={(e) => setServiceCategory(e.target.value)}
                      className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-lime-700 focus:outline-none focus:ring-2 focus:ring-lime-700/20"
                    >
                      <option value="General Care Experience">General Care Experience</option>
                      {CLINICAL_SERVICES.map((svc) => (
                        <option key={svc.slug} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="reviewer-text"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Your Experience <span className="text-red-600">*</span>
                    </label>
                    <span className="text-xs text-slate-500 tabular-nums">
                      {reviewText.trim().length} / 1000
                    </span>
                  </div>
                  <textarea
                    id="reviewer-text"
                    required
                    rows={4}
                    maxLength={1000}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Share how our nursing, rehabilitation, or support staff cared for you or your loved one..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-lime-700 focus:outline-none focus:ring-2 focus:ring-lime-700/20"
                  />
                  {formErrors.review_text && (
                    <p className="mt-1 text-xs text-red-700">{formErrors.review_text}</p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-2.5 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={consentChecked}
                      onChange={(e) => setConsentChecked(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-lime-700 focus:ring-lime-700"
                    />
                    <span>
                      I confirm this reflects my honest experience and authorize Napa Community Health Center to publish this feedback using only my first name and last initial after staff review.
                    </span>
                  </label>
                  {formErrors.consent_to_publish && (
                    <p className="mt-1 text-xs text-red-700">
                      {formErrors.consent_to_publish}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-lime-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-lime-800 disabled:opacity-60"
                  >
                    {submitting ? 'Submitting Review...' : 'Submit Review'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormOpen(false)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
