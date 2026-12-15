import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeReviewSummary,
  filterAndSortTestimonials,
  formatReviewerDisplayName,
  getHomepageFeaturedTestimonials,
  getPublicApprovedTestimonials,
  validateTestimonialSubmission,
} from './testimonials-logic';
import type { TestimonialRecord } from './testimonials-types';

const SAMPLE_RECORDS: TestimonialRecord[] = [
  {
    id: 'r1',
    first_name: 'Margaret',
    last_initial: 'C',
    review_text: 'Excellent rehabilitation progress.',
    rating: 5,
    service_category: 'Rehabilitation',
    review_date: '2025-11-18',
    source: 'Napa Community Health Center Feedback',
    approval_status: 'approved',
    featured: true,
  },
  {
    id: 'r2',
    first_name: 'Elena',
    last_initial: 'M',
    review_text: 'Helpful social services team.',
    rating: 4.5,
    service_category: 'Social Services Support',
    review_date: '2025-10-12',
    source: 'Napa Community Health Center Feedback',
    approval_status: 'approved',
    featured: true,
  },
  {
    id: 'r3',
    first_name: 'Robert',
    last_initial: 'T',
    review_text: 'Attentive wound care nurses.',
    rating: 4,
    service_category: 'Wound Care Management',
    review_date: '2025-09-24',
    source: 'Napa Community Health Center Feedback',
    approval_status: 'approved',
    featured: false,
  },
  {
    id: 'r4',
    first_name: 'Pending',
    last_initial: 'P',
    review_text: 'Pending moderation review.',
    rating: 5,
    service_category: 'Nursing Care',
    review_date: '2025-12-01',
    source: 'Website Submission',
    approval_status: 'pending',
    featured: false,
  },
  {
    id: 'demo1',
    first_name: 'Demo',
    last_initial: 'X',
    review_text: 'Demo item must never appear publicly.',
    rating: 1,
    service_category: 'DEMO',
    review_date: '2025-12-02',
    source: 'DEMO DATA',
    approval_status: 'approved',
    featured: true,
    is_demo: true,
  },
];

test('formatReviewerDisplayName enforces First Name + Last Initial only', () => {
  assert.equal(formatReviewerDisplayName('Margaret Callahan', 'c.'), 'Margaret C.');
  assert.equal(formatReviewerDisplayName('David', 'H'), 'David H.');
});

test('getPublicApprovedTestimonials excludes pending, rejected, and demo records', () => {
  const publicItems = getPublicApprovedTestimonials(SAMPLE_RECORDS);
  assert.equal(publicItems.length, 3);
  assert.equal(
    publicItems.some((item) => item.approval_status !== 'approved' || item.is_demo),
    false
  );
});

test('computeReviewSummary accurately calculates average and distribution from approved reviews only', () => {
  const summary = computeReviewSummary(SAMPLE_RECORDS);
  assert.equal(summary.totalReviews, 3);
  assert.equal(summary.averageRating, 4.5);
  assert.equal(summary.distribution.find((b) => b.stars === 5)?.count, 1);
  assert.equal(summary.distribution.find((b) => b.stars === 4)?.count, 2);
  assert.equal(summary.distribution.find((b) => b.stars === 3)?.count, 0);

  const empty = computeReviewSummary([]);
  assert.equal(empty.totalReviews, 0);
  assert.equal(empty.averageRating, 0);
});

test('filterAndSortTestimonials filters by star bucket and sorts dynamically', () => {
  const fourStars = filterAndSortTestimonials(SAMPLE_RECORDS, 4, 'recent');
  assert.equal(fourStars.length, 2);
  assert.equal(fourStars[0]?.id, 'r2');

  const lowestFirst = filterAndSortTestimonials(SAMPLE_RECORDS, 'all', 'lowest');
  assert.equal(lowestFirst[0]?.id, 'r3');
  assert.equal(lowestFirst[2]?.id, 'r1');

  const twoStars = filterAndSortTestimonials(SAMPLE_RECORDS, 2, 'recent');
  assert.equal(twoStars.length, 0);
});

test('getHomepageFeaturedTestimonials selects up to 3 approved non-demo testimonials', () => {
  const featured = getHomepageFeaturedTestimonials(SAMPLE_RECORDS, 3);
  assert.equal(featured.length, 3);
  assert.equal(featured[0]?.id, 'r1');
  assert.equal(featured[1]?.id, 'r2');
});

test('validateTestimonialSubmission rejects missing consent, full surnames, short text, and honeypot spam', () => {
  const invalid = validateTestimonialSubmission({
    first_name: 'A',
    last_initial: 'Callahan',
    rating: 0,
    review_text: 'Too short',
    consent_to_publish: false,
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.first_name);
  assert.ok(invalid.errors.last_initial);
  assert.ok(invalid.errors.rating);
  assert.ok(invalid.errors.review_text);
  assert.ok(invalid.errors.consent_to_publish);

  const spam = validateTestimonialSubmission({
    first_name: 'Maria',
    last_initial: 'D',
    rating: 4,
    review_text: 'The nursing staff was attentive and compassionate during recovery.',
    consent_to_publish: true,
    honeypot: 'http://spam.example.com',
  });
  assert.equal(spam.valid, false);

  const valid = validateTestimonialSubmission({
    first_name: 'Maria',
    last_initial: 'd',
    rating: 4,
    service_category: 'Nursing Care',
    review_text: 'The nursing staff was attentive and compassionate during my stay.',
    consent_to_publish: true,
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.normalized?.last_initial, 'D');
});
