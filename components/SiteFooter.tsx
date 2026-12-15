'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin, X } from 'lucide-react';
import { CLINICAL_SERVICES, SITE_CONFIG } from '@/lib/site-data';

type PolicyKey = 'privacy' | 'hipaa' | 'rights' | 'accessibility' | null;

const POLICY_CONTENT: Record<
  Exclude<PolicyKey, null>,
  { title: string; summary: string; points: string[] }
> = {
  privacy: {
    title: 'Website Privacy Policy',
    summary:
      'Napa Community Health Center respects visitor privacy. Information submitted through our admissions inquiry form is used strictly to respond to resident care, tour, and clinical admissions requests.',
    points: [
      'Contact details are never sold or shared with third-party marketers.',
      'Please avoid submitting sensitive medical record numbers or Social Security numbers over web forms; call our admissions desk directly for protected intake.',
      'Questions regarding website privacy may be directed to info@napachc.com.',
    ],
  },
  hipaa: {
    title: 'Notice of Privacy Practices (HIPAA)',
    summary:
      'Our facility maintains strict compliance with federal HIPAA standards and California confidentiality laws governing resident health information.',
    points: [
      'Protected health information is shared only for treatment, payment, healthcare operations, or with explicit resident/representative authorization.',
      'Residents and authorized family members have the right to inspect, obtain copies of, and request amendments to clinical records.',
      'Our Facility Privacy Officer is available at (707) 255-4300 during business hours.',
    ],
  },
  rights: {
    title: 'Resident Rights & Dignity Charter',
    summary:
      'Every resident at Napa Community Health Center is entitled to respectful care, informed participation in treatment planning, and safe, comfortable accommodations.',
    points: [
      'Right to be fully informed of clinical care plans, medications, and therapeutic options.',
      'Right to privacy during visits, personal care, and medical consultations.',
      'Right to voice concerns or grievances promptly without discrimination or retaliation.',
    ],
  },
  accessibility: {
    title: 'Facility & Digital Accessibility',
    summary:
      'Both our Napa campus and napachc.com digital portal are designed to ensure equitable access for residents, seniors, and family caregivers.',
    points: [
      'Full ADA-compliant entrances, therapy gyms, suites, and courtyard pathways at 3275 Villa Ln, Napa.',
      'High-contrast typography, keyboard navigation, and screen-reader-friendly controls across our site.',
      'Contact (707) 255-4300 for interpreter services or alternative document formats.',
    ],
  },
};

export function SiteFooter() {
  const [activePolicy, setActivePolicy] = useState<PolicyKey>(null);

  return (
    <>
      <footer className="border-t border-slate-200 bg-slate-50 text-slate-700">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Column 1: Brand & Address */}
            <div className="space-y-4">
              <Link href="/" className="inline-flex items-center gap-3">
                <Image
                  src={SITE_CONFIG.logoPath}
                  alt="Napa Community Health Center logo"
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-md bg-white object-contain p-0.5 border border-slate-200"
                />
                <span className="font-display text-base font-bold text-slate-900">
                  {SITE_CONFIG.name}
                </span>
              </Link>
              <p className="text-sm leading-relaxed text-slate-600">
                A {SITE_CONFIG.bedsCount}-bed skilled nursing and post-acute rehabilitation center serving Napa Valley residents and families with compassionate clinical care.
              </p>
              <div className="space-y-2 text-sm text-slate-600">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime-700" />
                  <span>{SITE_CONFIG.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-lime-700" />
                  <a href={SITE_CONFIG.phoneHref} className="tabular-nums hover:text-slate-900 hover:underline">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-lime-700" />
                  <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-slate-900 hover:underline">
                    {SITE_CONFIG.email}
                  </a>
                </p>
              </div>
            </div>

            {/* Column 2: Resources */}
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900">
                Resources
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/" className="text-slate-600 hover:text-slate-900 hover:underline">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-slate-600 hover:text-slate-900 hover:underline">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-slate-600 hover:text-slate-900 hover:underline">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/testimonials" className="text-slate-600 hover:text-slate-900 hover:underline">
                    Testimonials
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-slate-600 hover:text-slate-900 hover:underline">
                    Frequently Asked Questions
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="text-slate-600 hover:text-slate-900 hover:underline">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Services */}
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {CLINICAL_SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-slate-600 hover:text-slate-900 hover:underline"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Legal & Compliance */}
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900">
                Compliance &amp; Policies
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('privacy')}
                    className="text-left text-slate-600 hover:text-slate-900 hover:underline"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('hipaa')}
                    className="text-left text-slate-600 hover:text-slate-900 hover:underline"
                  >
                    Notice of Privacy Practices
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('rights')}
                    className="text-left text-slate-600 hover:text-slate-900 hover:underline"
                  >
                    Patient &amp; Resident Rights
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('accessibility')}
                    className="text-left text-slate-600 hover:text-slate-900 hover:underline"
                  >
                    Accessibility Statement
                  </button>
                </li>
                <li>
                  <Link
                    href="/testimonials/manage"
                    className="text-slate-600 hover:text-slate-900 hover:underline"
                  >
                    Staff Review Portal
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
            <p className="tabular-nums">{SITE_CONFIG.hours}</p>
          </div>
        </div>
      </footer>

      {/* Policy & Compliance Modal */}
      {activePolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <h3 id="policy-modal-title" className="font-display text-lg font-bold text-slate-900">
                {POLICY_CONTENT[activePolicy].title}
              </h3>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {POLICY_CONTENT[activePolicy].summary}
            </p>
            <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
              {POLICY_CONTENT[activePolicy].points.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-700" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
