import { NextRequest, NextResponse } from 'next/server';

interface InquiryPayload {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as InquiryPayload;
    const name = (body.name ?? '').trim();
    const email = (body.email ?? '').trim();
    const phone = (body.phone ?? '').trim();
    const service = (body.service ?? '').trim();
    const message = (body.message ?? '').trim();

    const errors: Record<string, string> = {};

    if (name.length < 2) {
      errors.name = 'Please enter your full name.';
    }
    if (!EMAIL_REGEX.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      errors.phone = 'Please enter a 10-digit phone number.';
    }
    if (message.length < 10) {
      errors.message = 'Please include a brief note (at least 10 characters).';
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { ok: false, errors },
        { status: 400 }
      );
    }

    const referenceCode = `NCHC-${Date.now().toString().slice(-6)}`;

    return NextResponse.json({
      ok: true,
      referenceCode,
      receivedAt: new Date().toISOString(),
      summary: {
        name,
        email,
        service: service || 'General Admissions Inquiry',
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Unable to process inquiry payload.' },
      { status: 400 }
    );
  }
}
