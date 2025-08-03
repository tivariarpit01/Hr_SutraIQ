import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 1. Get the token from the user's cookies
  const token = request.cookies.get('jwt_token')?.value;

  // 2. Get the URL the user is trying to access
  const { pathname } = request.nextUrl;

  // 3. Define public paths that don't require login
  const publicPaths = ['/login', '/register'];

  // 4. If the user is not logged in and not on a public path, redirect to login
  if (!token && !publicPaths.includes(pathname)) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // 5. If the user is logged in and tries to access a public path, redirect to home
  if (token && publicPaths.includes(pathname)) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Allow the request to continue
  return NextResponse.next();
}

// Config to specify which routes the middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};