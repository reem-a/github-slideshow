import { NextResponse } from 'next/server';
import { getIncidents } from '@/lib/mock-data';

export async function GET() {
  try {
    const incidents = getIncidents();
    return NextResponse.json(incidents);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch incidents' },
      { status: 500 }
    );
  }
}
