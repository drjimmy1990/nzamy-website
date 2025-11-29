// This is the root layout component for your Next.js app.
// It applies to all routes.
//
// For more information, see:
// https://nextjs.org/docs/app/building-your-application/routing/pages-and-layouts

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The lang and suppressHydrationWarning attributes are managed by Next.js and next-intl
    <html>
      <body>{children}</body>
    </html>
  );
}
