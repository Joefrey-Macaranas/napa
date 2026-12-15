import type {
  RatingDistributionBucket,
  RatingFilter,
  ReviewSummary,
  SortOption,
  SubmissionValidationResult,
  TestimonialRecord,
  TestimonialSubmissionInput,
} from './testimonials-types';

export function formatReviewerDisplayName(firstName: string, lastInitial: string): string {
  const cleanFirst = firstName.trim().split(/\s+/)[0] ?? '';
  const cleanInitialMatch = lastInitial.trim().match(/[A-Za-z]/);
  const cleanInitial = cleanInitialMatch ? cleanInitialMatch[0].toUpperCase() : '';
  if (!cleanFirst) return cleanInitial ? `${cleanInitial}.` : 'Verified Resident';
  if (!cleanInitial) return cleanFirst;
  return `${cleanFirst} ${cleanInitial}.`;
}

export function getPublicApprovedTestimonials(
  records: TestimonialRecord[]
): TestimonialRecord[] {
  return records.filter(
    (item) => item.approval_status === 'approved' && !item.is_demo
  );
}

export function getHomepageFeaturedTestimonials(
  records: TestimonialRecord[],
  limit = 3
): TestimonialRecord[] {
  const approved = getPublicApprovedTestimonials(records);
  const featured = approved.filter((item) => item.featured);
  const nonFeatured = approved.filter((item) => !item.featured);
  return [...featured, ...nonFeatured].slice(0, limit);
}

export function computeReviewSummary(records: TestimonialRecord[]): ReviewSummary {
  const approved = getPublicApprovedTestimonials(records);
  const totalReviews = approved.length;

  const starBuckets: Array<5 | 4 | 3 | 2 | 1> = [5, 4, 3, 2, 1];

  if (totalReviews === 0) {
    return {
      averageRating: 0,
      totalReviews: 0,
      distribution: starBuckets.map((stars) => ({
        stars,
        count: 0,
        percentage: 0,
      })),
    };
  }

  const sum = approved.reduce((acc, item) => acc + item.rating, 0);
  const averageRating = Math.round((sum / totalReviews) * 10) / 10;

  const distribution: RatingDistributionBucket[] = starBuckets.map((stars) => {
    const count = approved.filter((item) => {
      const bucket = Math.min(5, Math.max(1, Math.floor(item.rating)));
      return bucket === stars;
    }).length;

    return {
      stars,
      count,
      percentage: Math.round((count / totalReviews) * 100),
    };
  });

  return {
    averageRating,
    totalReviews,
    distribution,
  };
}

export function filterAndSortTestimonials(
  records: TestimonialRecord[],
  ratingFilter: RatingFilter,
  sortBy: SortOption
): TestimonialRecord[] {
  const approved = getPublicApprovedTestimonials(records);

  const filtered =
    ratingFilter === 'all'
      ? approved
      : approved.filter((item) => {
          const bucket = Math.min(5, Math.max(1, Math.floor(item.rating)));
          return bucket === ratingFilter;
        });

  return [...filtered].sort((a, b) => {
    if (sortBy === 'highest') {
      if (b.rating !== a.rating) return b.rating - a.rating;
      return b.review_date.localeCompare(a.review_date);
    }
    if (sortBy === 'lowest') {
      if (a.rating !== b.rating) return a.rating - b.rating;
      return b.review_date.localeCompare(a.review_date);
    }
    return b.review_date.localeCompare(a.review_date);
  });
}

export function validateTestimonialSubmission(
  input: TestimonialSubmissionInput
): SubmissionValidationResult {
  const errors: SubmissionValidationResult['errors'] = {};

  if (input.honeypot && input.honeypot.trim().length > 0) {
    errors.form = 'Unable to process submission.';
    return { valid: false, errors };
  }

  const firstName = input.first_name.trim();
  const lastInitialRaw = input.last_initial.trim().replace(/\.$/, '');
  const reviewText = input.review_text.trim();
  const serviceCategory = (input.service_category ?? '').trim() || 'General Care Experience';

  if (firstName.length < 2 || !/^[A-Za-z][A-Za-z' -]{1,39}$/.test(firstName)) {
    errors.first_name = 'Please enter your first name (letters only, at least 2 characters).';
  }

  if (!/^[A-Za-z]$/.test(lastInitialRaw)) {
    errors.last_initial = 'Please enter a single last initial (A–Z).';
  }

  if (
    typeof input.rating !== 'number' ||
    Number.isNaN(input.rating) ||
    input.rating < 1 ||
    input.rating > 5
  ) {
    errors.rating = 'Please select a star rating from 1 to 5.';
  }

  if (reviewText.length < 20) {
    errors.review_text = 'Please share at least 20 characters about your experience.';
  } else if (reviewText.length > 1000) {
    errors.review_text = 'Feedback must be 1,000 characters or fewer.';
  }

  if (!input.consent_to_publish) {
    errors.consent_to_publish =
      'Please confirm your permission to publish this testimonial using your first name and last initial.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    normalized: {
      first_name: firstName.split(/\s+/)[0],
      last_initial: lastInitialRaw.toUpperCase(),
      rating: Math.round(input.rating * 2) / 2,
      service_category: serviceCategory,
      review_text: reviewText,
    },
  };
}
