import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const forwarded = request.headers.get('x-forwarded-for');
    const ip = forwarded?.split(',')[0]?.trim();

    if (!ip) {
      return NextResponse.json(
        { error: 'Visitor IP unavailable' },
        { status: 503 }
      );
    }

    const response = await fetch(`https://ipapi.co/${ip}/json/`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      throw new Error('Location provider unavailable');
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: 'Location lookup unavailable' },
      { status: 503 }
    );
  }
}
