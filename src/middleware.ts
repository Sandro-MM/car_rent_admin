import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl
    const token = request.cookies.get('auth_token')?.value


    // Skip static assets
    const isStaticAsset = pathname.match(/\.(png|jpg|jpeg|svg|webp|ico|gif)$/)
    if (isStaticAsset) return NextResponse.next()



    const publicPaths = [
        '/',
        '/login',

    ]

    // ✅ Now handles exact and nested public routes
    const isPublic = publicPaths.some(publicPath =>
        pathname === publicPath || pathname.startsWith(publicPath + '/')
    )



    if (!token && !isPublic) {

        return NextResponse.redirect(new URL('/login', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
