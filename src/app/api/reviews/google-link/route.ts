import { NextResponse } from 'next/server'
import { apiGet, ApiError } from '@/lib/api/client'
import { jsonError, upstreamFailure } from '@/lib/api/guard'

interface GoogleLinkResponse {
  write_review_url: string
}

// Public read. The tenant API key is added server-side by apiGet and never reaches the browser.
// 404 from the backend (feature off / not connected) passes through as 404.
export async function GET() {
  try {
    const { data } = await apiGet<GoogleLinkResponse>('/reviews/google-link', undefined, { revalidate: 60 })
    return NextResponse.json({ write_review_url: data.write_review_url }, {
      headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' },
    })
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) return jsonError(404, 'not_found')
    return upstreamFailure('reviews/google-link', err)
  }
}
