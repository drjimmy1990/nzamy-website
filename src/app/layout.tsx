// This is the root layout component for your Next.js app.
// It applies to all routes.
//
// For more information, see:
// https://nextjs.org/docs/app/building-your-application/routing/pages-and-layouts

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nizamy Digital Law',
  description: 'Artful legal craftsmanship for the digital age.',
};

export default function RootLayout({
  children,
  params: {locale}
}: Readonly<{
  children: React.ReactNode;
  params: {locale: string};
}>) {
  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <body>{children}</body>
    </html>
  );
}
