'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  ShieldCheck,
  Star,
  Trash2,
  XCircle,
} from 'lucide-react';
import { StarRating, formatReviewDate } from '@/components/StarRating';
import { formatReviewerDisplayName } from '@/lib/testimonials-logic';
import type {
  ApprovalStatus,
  ReviewSummary,
  TestimonialRecord,
} from '@/lib/testimonials-types';

type TabFilter = 'all' | 'pending' | 'approved' | 'rejected' | 'demo';

export function TestimonialsAdminManager({
  initialRequiresKey = false,
}: {
  initialRequiresKey?: boolean;
}) {
  const [authorized, setAuthorized] = useState(false);
  const [requiresKey, setRequiresKey] = useState(initialRequiresKey);
  const [adminKeyInput, setAdminKeyInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [records, setRecords] = useState<TestimonialRecord[]>([]);
  const [summary, setSummary] = useState<ReviewSummary | null>(null);
  const [activeTab, setActiveTab] = useState<TabFilter>('pending');
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const buildHeaders = useCallback(
    (keyOverride?: string, staffConfirmOverride?: boolean): Record<string, string> => {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      const keyToUse = (keyOverride ?? adminKeyInput).trim();
      if (keyToUse) {
        headers['x-admin-key'] = keyToUse;
      }
      if (staffConfirmOverride || authorized) {
        headers['x-staff-confirm'] = 'confirmed';
      }
      return headers;
    },
    [adminKeyInput, authorized]
  );

  const loadQueue = useCallback(
    async (opts?: { keyOverride?: string; staffConfirm?: boolean }) => {
      setLoading(true);
      setAuthError(null);
      try {
        const res = await fetch('/api/testimonials/admin', {
          headers: buildHeaders(opts?.keyOverride, opts?.staffConfirm),
        });
        const data = (await res.json()) as {
          ok: boolean;
          requiresKey?: boolean;
          message?: string;
          records?: TestimonialRecord[];
          summary?: ReviewSummary;
        };

        if (res.status === 401) {
          setAuthorized(false);
          setRequiresKey(Boolean(data.requiresKey));
          if (opts?.keyOverride || opts?.staffConfirm) {
            setAuthError(data.message ?? 'Authorization required.');
          }
          return;
        }

        if (res.ok && data.ok && data.records) {
          setAuthorized(true);
          setRequiresKey(Boolean(data.requiresKey));
          setRecords(data.records);
          setSummary(data.summary ?? null);
        }
      } catch {
        setAuthError('Unable to reach moderation service.');
      } finally {
        setLoading(false);
      }
    },
    [buildHeaders]
  );

  const handleConfirmAccess = async (e: React.FormEvent) => {
    e.preventDefault();
    await loadQueue({ keyOverride: adminKeyInput, staffConfirm: true });
  };

  const handleModerate = async (
    id: string,
    patch: { approval_status?: ApprovalStatus; featured?: boolean }
  ) => {
    setBusyId(id);
    setActionNotice(null);
    try {
      const res = await fetch(`/api/testimonials/admin/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: buildHeaders(adminKeyInput, true),
        body: JSON.stringify(patch),
      });
      const data = (await res.json()) as {
        ok: boolean;
        message?: string;
      };
      if (!res.ok || !data.ok) {
        setActionNotice(data.message ?? 'Unable to update review.');
      } else {
        setActionNotice('Review status updated.');
        await loadQueue({ keyOverride: adminKeyInput, staffConfirm: true });
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    setActionNotice(null);
    try {
      const res = await fetch(`/api/testimonials/admin/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: buildHeaders(adminKeyInput, true),
      });
      if (res.ok) {
        setConfirmDeleteId(null);
        setActionNotice('Review entry removed.');
        await loadQueue({ keyOverride: adminKeyInput, staffConfirm: true });
      }
    } finally {
      setBusyId(null);
    }
  };

  const filteredRecords = records.filter((item) => {
    if (activeTab === 'demo') return Boolean(item.is_demo);
    if (item.is_demo) return false;
    if (activeTab === 'all') return true;
    return item.approval_status === activeTab;
  });

  const pendingCount = records.filter(
    (r) => !r.is_demo && r.approval_status === 'pending'
  ).length;
  const approvedCount = records.filter(
    (r) => !r.is_demo && r.approval_status === 'approved'
  ).length;
  const rejectedCount = records.filter(
    (r) => !r.is_demo && r.approval_status === 'rejected'
  ).length;
  const demoCount = records.filter((r) => Boolean(r.is_demo)).length;

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-lime-800 hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Public Testimonials</span>
            </Link>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
              Staff Testimonial Moderation Portal
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">
              Review client submissions, manage homepage featured testimonials, and remove inappropriate entries. Demo items never appear publicly.
            </p>
          </div>

          {authorized && summary && (
            <div className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-left md:text-right">
              <p className="text-xs font-medium text-slate-600">Live Public Summary</p>
              <p className="mt-0.5 font-display text-lg font-bold text-slate-900 tabular-nums whitespace-nowrap">
                {summary.averageRating.toFixed(1)} / 5.0 · {summary.totalReviews} Published
              </p>
            </div>
          )}
        </div>

        {!authorized ? (
          <div className="mx-auto mt-10 max-w-lg rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-lime-700" />
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Authorized Staff Verification
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {requiresKey
                    ? 'Enter the facility moderation key configured in TESTIMONIALS_ADMIN_KEY to manage testimonials.'
                    : 'Confirm authorized Napa Community Health Center staff access to moderate pending reviews and featured homepage items.'}
                </p>
              </div>
            </div>

            <form onSubmit={handleConfirmAccess} className="mt-6 space-y-4">
              {requiresKey && (
                <div>
                  <label
                    htmlFor="admin-key-input"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Staff Moderation Key
                  </label>
                  <input
                    id="admin-key-input"
                    type="password"
                    required
                    value={adminKeyInput}
                    onChange={(e) => setAdminKeyInput(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-lime-700 focus:outline-none focus:ring-2 focus:ring-lime-700/20"
                  />
                </div>
              )}

              {authError && (
                <p role="alert" className="text-sm font-medium text-red-700">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-lime-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-lime-800 disabled:opacity-60"
              >
                {loading ? 'Verifying...' : 'Open Moderation Queue'}
              </button>
            </form>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Filter moderation queue"
                className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
              >
                {[
                  { id: 'pending', label: `Pending (${pendingCount})` },
                  { id: 'approved', label: `Approved (${approvedCount})` },
                  { id: 'rejected', label: `Rejected (${rejectedCount})` },
                  { id: 'all', label: `All Verified (${pendingCount + approvedCount + rejectedCount})` },
                  { id: 'demo', label: `Demo Samples (${demoCount})` },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id as TabFilter)}
                    className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap tabular-nums ${
                      activeTab === tab.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <Link
                href="/testimonials"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                <Eye className="h-4 w-4" />
                <span>View Public Page</span>
              </Link>
            </div>

            {actionNotice && (
              <div
                role="status"
                className="rounded-lg border border-lime-300 bg-lime-50 px-4 py-3 text-sm font-medium text-lime-950"
              >
                {actionNotice}
              </div>
            )}

            {filteredRecords.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-10 text-center text-sm text-slate-600">
                No testimonials currently in the {activeTab} queue.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredRecords.map((item) => {
                  const displayName = formatReviewerDisplayName(
                    item.first_name,
                    item.last_initial
                  );
                  const isBusy = busyId === item.id;

                  return (
                    <article
                      key={item.id}
                      className="rounded-xl border border-slate-200 bg-white p-6"
                    >
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div className="space-y-2 max-w-3xl">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="font-display text-base font-bold text-slate-900">
                              {displayName}
                            </span>
                            <StarRating rating={item.rating} size="sm" showNumeric />
                            <span className="text-xs font-medium text-slate-500 tabular-nums">
                              {formatReviewDate(item.review_date)}
                            </span>
                          </div>

                          <p className="text-xs font-medium text-slate-600">
                            Status: <strong className="uppercase">{item.is_demo ? 'DEMO ONLY' : item.approval_status}</strong>
                            <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
                            <span>{item.service_category}</span>
                            <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
                            <span>{item.source}</span>
                            {item.featured && (
                              <>
                                <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
                                <span className="font-semibold text-lime-800">Featured on Homepage</span>
                              </>
                            )}
                          </p>

                          <p className="text-sm leading-relaxed text-slate-800">
                            &ldquo;{item.review_text}&rdquo;
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {item.is_demo ? (
                            <span className="text-xs font-medium text-amber-800">
                              Demo sample (cannot publish)
                            </span>
                          ) : (
                            <>
                              {item.approval_status !== 'approved' && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    handleModerate(item.id, { approval_status: 'approved' })
                                  }
                                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-lime-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-lime-800 disabled:opacity-60"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  <span>Approve</span>
                                </button>
                              )}

                              {item.approval_status === 'approved' && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    handleModerate(item.id, { featured: !item.featured })
                                  }
                                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-60 ${
                                    item.featured
                                      ? 'border-amber-400 bg-amber-50 text-amber-900'
                                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                                  }`}
                                >
                                  <Star className="h-3.5 w-3.5" />
                                  <span>{item.featured ? 'Unfeature' : 'Feature on Home'}</span>
                                </button>
                              )}

                              {item.approval_status !== 'rejected' && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    handleModerate(item.id, {
                                      approval_status: 'rejected',
                                      featured: false,
                                    })
                                  }
                                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
                                >
                                  <XCircle className="h-3.5 w-3.5" />
                                  <span>Reject</span>
                                </button>
                              )}
                            </>
                          )}

                          {confirmDeleteId === item.id ? (
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleDelete(item.id)}
                                className="inline-flex min-h-[38px] items-center rounded-lg bg-red-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-800"
                              >
                                Confirm Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="inline-flex min-h-[38px] items-center rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => setConfirmDeleteId(item.id)}
                              className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-60"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>Delete</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
