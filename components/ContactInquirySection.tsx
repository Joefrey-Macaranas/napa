'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { CLINICAL_SERVICES, SITE_CONFIG } from '@/lib/site-data';
import { SITE_PHOTOS } from '@/lib/site-images';
import { FacilityLocationMap } from '@/components/FacilityLocationMap';
import type { MapCoordinates } from '@/lib/maps-helpers';

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function ContactInquirySection({
  defaultService = '',
  mapsApiKey = '',
  mapsAddress,
  mapsCoordinates = null,
  mapsFormattedAddress = null,
  mapsQuotaExceeded = false,
}: {
  defaultService?: string;
  mapsApiKey?: string;
  mapsAddress?: string;
  mapsCoordinates?: MapCoordinates | null;
  mapsFormattedAddress?: string | null;
  mapsQuotaExceeded?: boolean;
}) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    service: defaultService,
    message: '',
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceCode: string;
    name: string;
    service: string;
  } | null>(null);

  function validateClient(state: FormState): FieldErrors {
    const next: FieldErrors = {};
    if (state.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (state.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (state.message.trim().length < 10) {
      next.message = 'Please share a brief description of care needs (at least 10 characters).';
    }
    return next;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);

    const clientErrors = validateClient(form);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setSubmitError(data.message || 'Unable to submit your inquiry right now.');
        }
        return;
      }

      setConfirmation({
        referenceCode: data.referenceCode,
        name: data.summary.name,
        service: data.summary.service,
      });
      setForm({
        name: '',
        email: '',
        phone: '',
        service: defaultService,
        message: '',
      });
    } catch {
      setSubmitError('Network error while sending your message. Please call us directly.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* Full-width Golden Banner matching cloned site */}
      <section className="bg-amber-300 border-y border-amber-400/70">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Call Now To Inquire About Services
            </h2>
            <p className="text-sm font-medium text-slate-800">
              Speak directly with our Napa admissions coordinator regarding bed availability, insurance, or scheduling a family tour.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white tabular-nums transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <Phone className="h-4 w-4" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-900/25 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-amber-50 whitespace-nowrap shrink-0"
            >
              Send Online Inquiry
            </a>
          </div>
        </div>
      </section>

      {/* Get in Touch 2-column section */}
      <section id="contact" className="scroll-mt-20 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left column: Napa contact information */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Admissions &amp; Visitor Information
                </h2>
                <p className="mt-2 text-base leading-relaxed text-slate-600">
                  Our admissions desk accepts referrals from Napa Valley hospitals, physicians, and families 24 hours a day.
                </p>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <Image
                  src={SITE_PHOTOS.socialSupport.src}
                  alt={SITE_PHOTOS.socialSupport.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  referrerPolicy="no-referrer"
                  className={`object-cover ${SITE_PHOTOS.socialSupport.objectPosition}`}
                />
              </div>

              <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/70">
                <div className="flex items-start gap-3.5 p-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-lime-700" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Main Line &amp; Admissions
                    </p>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="mt-0.5 inline-block text-base font-semibold text-slate-900 tabular-nums hover:underline"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-lime-700" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Email Inquiries
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="mt-0.5 inline-block text-base font-semibold text-slate-900 hover:underline"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-lime-700" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Napa Facility Address
                    </p>
                    <p className="mt-0.5 text-base font-medium text-slate-900">
                      {SITE_CONFIG.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-lime-700" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Care &amp; Visiting Hours
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-700 tabular-nums">
                      {SITE_CONFIG.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column: Get in Touch Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                  Get in Touch
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Fill out the form below and an admissions nurse or social services coordinator will follow up promptly.
                </p>

                {confirmation ? (
                  <div
                    role="status"
                    className="mt-6 rounded-xl border border-lime-300 bg-lime-50 p-6 text-slate-900"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-lime-700" />
                      <div>
                        <h4 className="font-display text-lg font-bold text-slate-900">
                          Inquiry Received
                        </h4>
                        <p className="mt-1 text-sm text-slate-700">
                          Thank you, <span className="font-semibold">{confirmation.name}</span>. Your request regarding{' '}
                          <span className="font-semibold">{confirmation.service}</span> has been logged for our Napa admissions team.
                        </p>
                        <p className="mt-2 text-xs font-medium text-slate-600 tabular-nums">
                          Reference ID: {confirmation.referenceCode}
                        </p>
                        <button
                          type="button"
                          onClick={() => setConfirmation(null)}
                          className="mt-4 inline-flex min-h-[40px] items-center rounded-lg bg-lime-700 px-4 py-2 text-xs font-semibold text-white hover:bg-lime-800"
                        >
                          Submit Another Inquiry
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-sm font-medium text-slate-700"
                        >
                          Full Name
                        </label>
                        <input
                          id="inquiry-name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="e.g., Sarah Jenkins"
                          aria-invalid={Boolean(errors.name)}
                          className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-lime-700 focus:outline-none focus:ring-2 focus:ring-lime-700/20"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs font-medium text-red-700">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-phone"
                          className="block text-sm font-medium text-slate-700"
                        >
                          Phone Number
                        </label>
                        <input
                          id="inquiry-phone"
                          name="phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="(707) 555-0148"
                          aria-invalid={Boolean(errors.phone)}
                          className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-lime-700 focus:outline-none focus:ring-2 focus:ring-lime-700/20"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs font-medium text-red-700">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block text-sm font-medium text-slate-700"
                        >
                          Email Address
                        </label>
                        <input
                          id="inquiry-email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="name@example.com"
                          aria-invalid={Boolean(errors.email)}
                          className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-lime-700 focus:outline-none focus:ring-2 focus:ring-lime-700/20"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs font-medium text-red-700">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-service"
                          className="block text-sm font-medium text-slate-700"
                        >
                          Care Program or Question
                        </label>
                        <select
                          id="inquiry-service"
                          name="service"
                          value={form.service}
                          onChange={(e) => setForm({ ...form, service: e.target.value })}
                          className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-lime-700 focus:outline-none focus:ring-2 focus:ring-lime-700/20"
                        >
                          <option value="">General Admissions / Facility Tour</option>
                          {CLINICAL_SERVICES.map((item) => (
                            <option key={item.slug} value={item.title}>
                              {item.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-message"
                        className="block text-sm font-medium text-slate-700"
                      >
                        How Can We Help?
                      </label>
                      <textarea
                        id="inquiry-message"
                        name="message"
                        rows={4}
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Share preferred tour dates, hospital discharge timeline, or care questions..."
                        aria-invalid={Boolean(errors.message)}
                        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-lime-700 focus:outline-none focus:ring-2 focus:ring-lime-700/20"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs font-medium text-red-700">{errors.message}</p>
                      )}
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-slate-500">
                        Please do not include sensitive medical record numbers in this web form.
                      </p>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-lime-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-lime-800 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
                      >
                        <Send className="h-4 w-4" />
                        <span>{submitting ? 'Sending...' : 'Submit Inquiry'}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          <FacilityLocationMap
            initialApiKey={mapsApiKey}
            initialAddress={mapsAddress}
            initialCoordinates={mapsCoordinates}
            initialFormattedAddress={mapsFormattedAddress}
            initialQuotaExceeded={mapsQuotaExceeded}
          />
        </div>
      </section>
    </>
  );
}
