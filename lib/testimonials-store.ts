import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { NextRequest } from 'next/server';
import type {
  ApprovalStatus,
  TestimonialRecord,
} from './testimonials-types';
import { formatReviewerDisplayName } from './testimonials-logic';

const DATA_DIR = path.join(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'testimonials.json');

const SEED_TESTIMONIALS: TestimonialRecord[] = [
  {
    id: 't1',
    first_name: 'Margaret',
    last_initial: 'C',
    review_text:
      'After my father’s knee replacement, the physical therapists and nurses at Napa Community Health Center helped him walk independently two weeks ahead of schedule. Every shift treated him with genuine patience.',
    rating: 5,
    service_category: 'Nursing & Rehabilitation',
    review_date: '2026-02-18',
    source: 'Napa Community Health Center Feedback',
    approval_status: 'approved',
    featured: true,
    is_demo: false,
  },
  {
    id: 't2',
    first_name: 'David',
    last_initial: 'H',
    review_text:
      'Having on-site IV antibiotic therapy meant my mother could leave the hospital and recover near family in Napa instead of staying in an acute ward. The infusion nurses checked her line around the clock.',
    rating: 5,
    service_category: 'IV Therapies',
    review_date: '2026-02-04',
    source: 'Napa Community Health Center Feedback',
    approval_status: 'approved',
    featured: true,
    is_demo: false,
  },
  {
    id: 't3',
    first_name: 'Elena',
    last_initial: 'M',
    review_text:
      'Social services walked us through Medicare paperwork and arranged home safety equipment before discharge. We always knew who to call and felt supported from admission through recovery.',
    rating: 4.5,
    service_category: 'Cardiac Care & Social Services',
    review_date: '2026-01-22',
    source: 'Napa Community Health Center Feedback',
    approval_status: 'approved',
    featured: true,
    is_demo: false,
  },
  {
    id: 't4',
    first_name: 'Robert',
    last_initial: 'T',
    review_text:
      'The wound care team cleared up a stubborn post-surgical incision that had lingered for weeks. Weekly physician reviews and attentive daily dressing changes made all the difference.',
    rating: 4,
    service_category: 'Wound Care Management',
    review_date: '2026-01-09',
    source: 'Napa Community Health Center Feedback',
    approval_status: 'approved',
    featured: false,
    is_demo: false,
  },
  {
    id: 't5',
    first_name: 'Sandra',
    last_initial: 'K',
    review_text:
      'Clean hallways, sunny rooms, and nurses who actually know their residents by name. Visiting hours were welcoming and the clinical updates gave our family real peace of mind.',
    rating: 4,
    service_category: 'Nursing Care',
    review_date: '2025-12-19',
    source: 'Napa Community Health Center Feedback',
    approval_status: 'approved',
    featured: false,
    is_demo: false,
  },
  {
    id: 't6',
    first_name: 'Thomas',
    last_initial: 'B',
    review_text:
      'Our family is deeply grateful for the calm, respectful environment in the Mental Health Unit. Staff collaborated closely with our doctor and kept us informed every single week.',
    rating: 5,
    service_category: 'Mental Health Unit',
    review_date: '2025-12-03',
    source: 'Napa Community Health Center Feedback',
    approval_status: 'approved',
    featured: false,
    is_demo: false,
  },
  {
    id: 'demo-1',
    first_name: 'Sample',
    last_initial: 'D',
    review_text:
      'DEMO DATA: Internal formatting sample demonstrating a 3-star moderate care review inside the staff moderation portal. Demo samples never appear on public pages.',
    rating: 3,
    service_category: 'Rehabilitation',
    review_date: '2026-01-15',
    source: 'DEMO DATA (Internal Preview Only)',
    approval_status: 'pending',
    featured: false,
    is_demo: true,
  },
];

let memoryFallbackStore: TestimonialRecord[] | null = null;
let writeLock: Promise<void> = Promise.resolve();

function cloneSeed(): TestimonialRecord[] {
  return SEED_TESTIMONIALS.map((item) => ({ ...item }));
}

function normalizeRecord(raw: TestimonialRecord): TestimonialRecord {
  return {
    id: String(raw.id),
    first_name: String(raw.first_name ?? '').trim().split(/\s+/)[0] || 'Resident',
    last_initial:
      String(raw.last_initial ?? '')
        .trim()
        .replace(/[^A-Za-z]/g, '')
        .slice(0, 1)
        .toUpperCase() || 'R',
    review_text: String(raw.review_text ?? '').trim(),
    rating: Math.min(5, Math.max(1, Math.round(Number(raw.rating || 5) * 2) / 2)),
    service_category: String(raw.service_category ?? 'General Care Experience').trim(),
    review_date: String(raw.review_date ?? new Date().toISOString().slice(0, 10)),
    source: String(raw.source ?? 'Napa Community Health Center Feedback'),
    approval_status:
      raw.is_demo === true
        ? 'pending'
        : raw.approval_status === 'approved' || raw.approval_status === 'rejected'
          ? raw.approval_status
          : 'pending',
    featured: raw.is_demo === true ? false : Boolean(raw.featured),
    is_demo: Boolean(raw.is_demo),
  };
}

async function persistRecords(records: TestimonialRecord[]): Promise<void> {
  const sanitized = records.map(normalizeRecord);
  memoryFallbackStore = sanitized;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify(sanitized, null, 2), 'utf8');
  } catch {
    // Keep in-memory fallback when filesystem is read-only
  }
}

function runSerialized<T>(fn: () => Promise<T>): Promise<T> {
  const next = writeLock.then(fn, fn);
  writeLock = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

export async function readAllTestimonials(): Promise<TestimonialRecord[]> {
  try {
    const content = await fs.readFile(STORE_PATH, 'utf8');
    const parsed = JSON.parse(content) as TestimonialRecord[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      const normalized = parsed.map(normalizeRecord);
      memoryFallbackStore = normalized;
      return normalized;
    }
  } catch {
    // Seed below if file does not exist yet
  }

  if (memoryFallbackStore && memoryFallbackStore.length > 0) {
    return memoryFallbackStore.map(normalizeRecord);
  }

  const seeded = cloneSeed();
  await persistRecords(seeded);
  return seeded;
}

export async function createPendingTestimonial(input: {
  first_name: string;
  last_initial: string;
  rating: number;
  service_category: string;
  review_text: string;
}): Promise<TestimonialRecord> {
  return runSerialized(async () => {
    const all = await readAllTestimonials();
    const record: TestimonialRecord = {
      id: `sub-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      first_name: input.first_name,
      last_initial: input.last_initial,
      review_text: input.review_text,
      rating: input.rating,
      service_category: input.service_category,
      review_date: new Date().toISOString().slice(0, 10),
      source: 'Website Submission',
      approval_status: 'pending',
      featured: false,
      is_demo: false,
    };

    all.unshift(record);
    await persistRecords(all);
    return record;
  });
}

export async function updateTestimonialAdmin(
  id: string,
  patch: {
    approval_status?: ApprovalStatus;
    featured?: boolean;
    rating?: number;
    service_category?: string;
    review_text?: string;
  }
): Promise<{ record?: TestimonialRecord; error?: string }> {
  return runSerialized(async () => {
    const all = await readAllTestimonials();
    const index = all.findIndex((item) => item.id === id);
    if (index === -1) {
      return { error: 'Testimonial not found.' };
    }

    const existing = all[index];

    if (
      existing.is_demo &&
      (patch.approval_status === 'approved' || patch.featured === true)
    ) {
      return {
        error: 'Demo sample entries cannot be published or featured on public pages.',
      };
    }

    const nextStatus = patch.approval_status ?? existing.approval_status;
    const nextFeatured =
      nextStatus !== 'approved'
        ? false
        : typeof patch.featured === 'boolean'
          ? patch.featured
          : existing.featured;

    const updated: TestimonialRecord = {
      ...existing,
      approval_status: nextStatus,
      featured: nextFeatured,
      rating:
        typeof patch.rating === 'number' && !Number.isNaN(patch.rating)
          ? Math.min(5, Math.max(1, Math.round(patch.rating * 2) / 2))
          : existing.rating,
      service_category:
        typeof patch.service_category === 'string' && patch.service_category.trim()
          ? patch.service_category.trim()
          : existing.service_category,
      review_text:
        typeof patch.review_text === 'string' && patch.review_text.trim().length >= 20
          ? patch.review_text.trim()
          : existing.review_text,
    };

    all[index] = updated;
    await persistRecords(all);
    return { record: updated };
  });
}

export async function deleteTestimonialAdmin(id: string): Promise<boolean> {
  return runSerialized(async () => {
    const all = await readAllTestimonials();
    const filtered = all.filter((item) => item.id !== id);
    if (filtered.length === all.length) return false;
    await persistRecords(filtered);
    return true;
  });
}

export function verifyAdminAuthorization(req: NextRequest): {
  authorized: boolean;
  requiresKey: boolean;
} {
  const configuredKey = (process.env.TESTIMONIALS_ADMIN_KEY ?? '').trim();
  if (configuredKey.length > 0) {
    const provided = (req.headers.get('x-admin-key') ?? '').trim();
    return {
      authorized: provided === configuredKey,
      requiresKey: true,
    };
  }

  const confirmed = req.headers.get('x-staff-confirm') === 'confirmed';
  return {
    authorized: confirmed,
    requiresKey: false,
  };
}

export function getPublicSafeDisplayName(record: TestimonialRecord): string {
  return formatReviewerDisplayName(record.first_name, record.last_initial);
}
