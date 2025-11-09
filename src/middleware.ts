import { NextResponse, type NextRequest } from 'next/server';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'burneymalo';

export function middleware(request: NextRequest) {
  const password = request.cookies.get('malotec-admin-password')?.value;
  const { pathname } = request.nextUrl;

  const isDashboardPath = pathname.startsWith('/dmalo/dashboard');
  const isLoginPage = pathname === '/dmalo';

  if (isDashboardPath && password !== ADMIN_PASSWORD) {
    return NextResponse.redirect(new URL('/dmalo', request.url));
  }
  
  if (isLoginPage && password === ADMIN_PASSWORD) {
    return NextResponse.redirect(new URL('/dmalo/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dmalo/:path*'],
};
