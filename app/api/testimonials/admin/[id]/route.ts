import { NextRequest, NextResponse } from 'next/server';
import {
  deleteTestimonialAdmin,
  updateTestimonialAdmin,
  verifyAdminAuthorization,
} from '@/lib/testimonials-store';
import type { ApprovalStatus } from '@/lib/testimonials-types';

const VALID_STATUSES: ApprovalStatus[] = ['pending', 'approved', 'rejected'];

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = verifyAdminAuthorization(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { ok: false, requiresKey: auth.requiresKey, message: 'Unauthorized.' },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const body = (await req.json()) as {
      approval_status?: string;
      featured?: boolean;
      rating?: number;
      service_category?: string;
      review_text?: string;
    };

    if (
      body.approval_status !== undefined &&
      !VALID_STATUSES.includes(body.approval_status as ApprovalStatus)
    ) {
      return NextResponse.json(
        { ok: false, message: 'Invalid approval status.' },
        { status: 400 }
      );
    }

    const result = await updateTestimonialAdmin(id, {
      approval_status: body.approval_status as ApprovalStatus | undefined,
      featured: body.featured,
      rating: body.rating,
      service_category: body.service_category,
      review_text: body.review_text,
    });

    if (result.error) {
      const status = result.error.includes('not found') ? 404 : 400;
      return NextResponse.json({ ok: false, message: result.error }, { status });
    }

    return NextResponse.json({
      ok: true,
      record: result.record,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Unable to update testimonial.' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = verifyAdminAuthorization(req);
  if (!auth.authorized) {
    return NextResponse.json(
      { ok: false, requiresKey: auth.requiresKey, message: 'Unauthorized.' },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const deleted = await deleteTestimonialAdmin(id);
    if (!deleted) {
      return NextResponse.json(
        { ok: false, message: 'Testimonial not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, id });
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Unable to delete testimonial.' },
      { status: 400 }
    );
  }
}
