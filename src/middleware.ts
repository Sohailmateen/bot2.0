import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getSession } from '@/lib/auth';

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Public routes that don't require authentication
    const publicRoutes = [
        '/',
        '/login',
        '/register',
        '/api/auth/login',
        '/api/auth/register',
        '/courses',
        '/admissions',
        '/placements',
        '/contact',
        '/notices',
        '/about',
        '/campus',
        '/faculty'
    ];

    // Check if the current route is a public route
    const isPublicRoute = publicRoutes.some(route =>
        pathname === route || pathname.startsWith(`${route}/`) || pathname === route
    );

    // If it's a public route, we don't necessarily need to check the session here
    // unless there's logic that depends on it (like redirecting logged-in users away from login)

    // If user is accessing login/register and is already logged in, we need the session
    if (pathname === '/login' || pathname === '/register') {
        const session = await getSession();
        if (session) {
            return NextResponse.redirect(new URL('/chat', request.url));
        }
        return NextResponse.next();
    }

    // For other public routes, just continue
    if (isPublicRoute) {
        return NextResponse.next();
    }

    // For protected routes, check session
    const session = await getSession();
    if (!session) {
        const loginUrl = new URL('/login', request.url);
        loginUrl.searchParams.set('redirect', pathname);
        return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public folder
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
};
