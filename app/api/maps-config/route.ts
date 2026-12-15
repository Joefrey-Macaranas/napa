import { NextResponse } from 'next/server';
import { getServerMapsConfig } from '@/lib/maps-config.server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const config = await getServerMapsConfig();
  return NextResponse.json(config, {
    headers: {
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}
