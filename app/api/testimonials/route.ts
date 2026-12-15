import { NextRequest, NextResponse } from 'next/server';
import {
  computeReviewSummary,
  getPublicApprovedTestimonials,
  validateTestimonialSubmission,
} from '@/lib/testimonials-logic';
import {
  createPendingTestimonial,
  readAllTestimonials,
} from '@/lib/testimonials-store';
import type { TestimonialSubmissionInput } from '@/lib/testimonials-types';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const all = await readAllTestimonials();
    const testimonials = getPublicApprovedTestimonials(all);
    const summary = computeReviewSummary(all);

    return NextResponse.json({
      ok: true,
      testimonials,
      summary,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Unable to load testimonials.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<TestimonialSubmissionInput>;
    const validation = validateTestimonialSubmission({
      first_name: String(body.first_name ?? ''),
      last_initial: String(body.last_initial ?? ''),
      rating: Number(body.rating ?? 0),
      service_category: String(body.service_category ?? ''),
      review_text: String(body.review_text ?? ''),
      consent_to_publish: Boolean(body.consent_to_publish),
      honeypot: typeof body.honeypot === 'string' ? body.honeypot : '',
    });

    if (!validation.valid || !validation.normalized) {
      return NextResponse.json(
        {
          ok: false,
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    const created = await createPendingTestimonial(validation.normalized);

    return NextResponse.json(
      {
        ok: true,
        id: created.id,
        approval_status: created.approval_status,
        message:
          'Thank you for sharing your experience. Your review has been received and is pending staff review prior to publication.',
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Unable to process testimonial submission.' },
      { status: 400 }
    );
  }
}
