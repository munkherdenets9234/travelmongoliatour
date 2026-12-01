import { NextResponse, type NextRequest } from "next/server";

// Meta's AI-training crawler. It crawls the whole site and drives up Vercel Fast Data Transfer.
// Blocked by robots.ts too, but this answers a crawler that ignores robots.txt.
// facebookexternalhit (link previews when a page is shared on Facebook) is not matched.
const BLOCKED_USER_AGENT = /meta-externalagent/i;

export function proxy(request: NextRequest) {
  if (BLOCKED_USER_AGENT.test(request.headers.get("user-agent") ?? "")) {
    return new NextResponse("Forbidden", { status: 403 });
  }
  return NextResponse.next();
}

export const config = {
  // Skip static assets so ordinary page views pay no proxy invocation for them.
  matcher: ["/((?!_next/static|favicon.ico|icon.ico).*)"],
};
