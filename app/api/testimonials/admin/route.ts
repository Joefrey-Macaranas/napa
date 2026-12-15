import { NextRequest, NextResponse } from 'next/server';
import { computeReviewSummary } from '@/lib/testimonials-logic';
import {
  readAllTestimonials,
  verifyAdminAuthorization,
} from '@/lib/testimonials-store';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const auth = verifyAdminAuthorization(req);
  if (!auth.authorized) {
    return NextResponse.json(
      {
        ok: false,
        requiresKey: auth.requiresKey,
        message: auth.requiresKey
          ? 'Valid staff moderation key is required.'
          : 'Staff authorization confirmation is required.',
      },
      { status: 401 }
    );
  }

  try {
    const records = await readAllTestimonials();
    const summary = computeReviewSummary(records);

    return NextResponse.json({
      ok: true,
      requiresKey: auth.requiresKey,
      records,
      summary,
      counts: {
        total: records.filter((r) => !r.is_demo).length,
        pending: records.filter((r) => !r.is_demo && r.approval_status === 'pending').length,
        approved: records.filter((r) => !r.is_demo && r.approval_status === 'approved').length,
        rejected: records.filter((r) => !r.is_demo && r.approval_status === 'rejected').length,
        featured: records.filter((r) => !r.is_demo && r.approval_status === 'approved' && r.featured).length,
        demo: records.filter((r) => Boolean(r.is_demo)).length,
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Unable to load moderation queue.' },
      { status: 500 }
    );
  }
}
