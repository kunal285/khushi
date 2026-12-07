import { NextResponse } from 'next/server';
export function proxy(request){const path=request.nextUrl.pathname;if(path.startsWith('/admin/dashboard')||path.startsWith('/admin/responses')){if(!request.cookies.has('khushi_admin_session'))return NextResponse.redirect(new URL('/admin/login',request.url));}return NextResponse.next();}
export const config={matcher:['/admin/dashboard/:path*','/admin/responses/:path*']};
