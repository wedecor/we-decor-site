import { NextResponse } from 'next/server';
import { renderRobotsTxt } from '@/lib/seo/robots';

export const dynamic = 'force-static';

export function GET() {
  return new NextResponse(renderRobotsTxt(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
