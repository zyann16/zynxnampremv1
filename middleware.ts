import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: { getAll: () => request.cookies.getAll(), setAll: (cookies) => { cookies.forEach(({ name, value }) => request.cookies.set(name, value)); response = NextResponse.next({ request }); cookies.forEach(({ name, value, options }) => response.cookies.set(name, value, options)); } }
  });
  const { data: { user } } = await supabase.auth.getUser();
  if (request.nextUrl.pathname.startsWith('/dashboard') && !user) return NextResponse.redirect(new URL('/login', request.url));
  if ((request.nextUrl.pathname === '/login' || request.nextUrl.pathname === '/register') && user) return NextResponse.redirect(new URL('/dashboard', request.url));
  return response;
}
export const config = { matcher: ['/dashboard/:path*', '/login', '/register'] };
