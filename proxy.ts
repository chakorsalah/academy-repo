import { NextResponse, type NextRequest } from 'next/server';

// /en/... and /es/... show the same pages as the French root, in another language:
// the prefix is removed for routing and passed on as the x-locale request header.
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const match = pathname.match(/^\/(en|es)(\/.*)?$/);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-locale', match ? match[1] : 'fr');
  if (match) {
    const url = request.nextUrl.clone();
    url.pathname = match[2] || '/';
    url.search = search;
    return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
  }
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ['/((?!admin|api|_next|assets|media|favicon|.*\\.[a-zA-Z0-9]+$).*)'],
};
