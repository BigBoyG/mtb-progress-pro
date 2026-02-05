
import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
    pages: {
        signIn: '/login',
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const onDashboard = nextUrl.pathname.startsWith('/dashboard'); // Need to implement dashboard routes? or just /
            // For now, let's just protect root or specific paths
            // The user wants roles: Admin, Coach, Student.

            // Simple protection:
            // If asking for a protected route, check login.
            // If logged in and on login page, redirect to home/dashboard.

            const isAuthRoute = nextUrl.pathname.startsWith('/login');

            if (isAuthRoute) {
                if (isLoggedIn) return Response.redirect(new URL('/', nextUrl));
                return true;
            }

            // Protect everything else? The requirement implies specific dashboards.
            // "Student: Can only see their own progress... Must register before accessing"
            // So almost everything should be protected except maybe landing page (if exist) or login/register.
            // Let's assume root is protected or redirects to dashboard.

            return isLoggedIn;
        },
    },
    providers: [], // Add providers with an empty array for now
} satisfies NextAuthConfig;
