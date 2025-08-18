import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
    const { token, remember } = await request.json();

    const response = new NextResponse(
        JSON.stringify({ success: true }),
        {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
            },
        }
    );

    const maxAge = remember ? 60 * 60 * 24 * 30 : 60 * 60;

    response.cookies.set({
        name: 'auth_token',
        value: token,
        httpOnly: true,
        secure: false,
        sameSite: 'strict',
        path: '/',
        maxAge,
    });

    return response;
}
