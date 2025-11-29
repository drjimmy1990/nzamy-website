import createMiddleware from 'next-intl/middleware';
import {NextResponse} from 'next/server';
import type {NextRequest} from 'next/server';
 
const middleware = createMiddleware({
  // A list of all locales that are supported
  locales: ['en', 'ar'],
 
  // If this locale is matched, pathnames work without a prefix (e.g. `/about`)
  defaultLocale: 'en'
});

export default function(req: NextRequest): NextResponse {
  // Exclude all paths that should not be internationalized. This example skips
  // certain folders and all pathnames with a dot (e.g. favicon.ico)
  const nonIntlPaths = ['/api/', '/_next/', '/_vercel/', '/.'];
  if (nonIntlPaths.some((path) => req.nextUrl.pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // The rest of the paths are internationalized
  return middleware(req);
}
 
export const config = {
  matcher: ['/((?!_next|.*\\..*).*)']
};
