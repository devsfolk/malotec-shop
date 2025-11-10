import { NextResponse, type NextRequest } from 'next/server';
import { getAdminPassword } from '@/lib/auth';

export function middleware(request: NextRequest) {
  const password = request.cookies.get('malotec-admin-password')?.value;
  const { pathname } = request.nextUrl;
  const adminPassword = getAdminPassword();

  const isDashboardPath = pathname.startsWith('/dmalo/dashboard');
  const isLoginPage = pathname === '/dmalo';

  if (isDashboardPath && password !== adminPassword) {
    return NextResponse.redirect(new URL('/dmalo', request.url));
  }
  
  if (isLoginPage && password === adminPassword) {
    return NextResponse.redirect(new URL('/dmalo/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dmalo/:path*'],
};
