import { NextResponse } from 'next/server';

export async function POST(request) {
    const { email, password } = await request.json();

    // Hardcoded credentials for prototype
    if (email === 'admin@braindump.ai' && password === 'password123') {
        const response = NextResponse.json({ success: true });

        // Set a simple cookie
        response.cookies.set('auth_token', 'prototype-token-secret', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 24 * 7, // 1 week
            path: '/',
        });

        return response;
    }

    return NextResponse.json(
        { success: false, message: 'Invalid credentials' },
        { status: 401 }
    );
}
