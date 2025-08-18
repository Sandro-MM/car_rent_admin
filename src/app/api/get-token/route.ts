import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    const token = request.cookies.get('auth_token')?.value;

    if (!token) {
        return NextResponse.json({ success: false, message: 'No token found' }, { status: 401 });
    }

    return NextResponse.json({ success: true, token });
}
