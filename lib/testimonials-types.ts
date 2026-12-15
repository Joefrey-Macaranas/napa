export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export type SortOption = 'recent' | 'highest' | 'lowest';

export type RatingFilter = 'all' | 5 | 4 | 3 | 2 | 1;

export interface TestimonialRecord {
  id: string;
  first_name: string;
  last_initial: string;
  review_text: string;
  rating: number;
  service_category: string;
  review_date: string;
  source: string;
  approval_status: ApprovalStatus;
  featured: boolean;
  is_demo?: boolean;
}

export interface RatingDistributionBucket {
  stars: 5 | 4 | 3 | 2 | 1;
  count: number;
  percentage: number;
}

export interface ReviewSummary {
  averageRating: number;
  totalReviews: number;
  distribution: RatingDistributionBucket[];
}

export interface TestimonialSubmissionInput {
  first_name: string;
  last_initial: string;
  rating: number;
  service_category?: string;
  review_text: string;
  consent_to_publish: boolean;
  honeypot?: string;
}

export interface SubmissionValidationResult {
  valid: boolean;
  errors: Partial<Record<'first_name' | 'last_initial' | 'rating' | 'review_text' | 'consent_to_publish' | 'form', string>>;
  normalized?: {
    first_name: string;
    last_initial: string;
    rating: number;
    service_category: string;
    review_text: string;
  };
}
