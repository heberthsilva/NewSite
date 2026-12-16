import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Heberth Silva - FullStack Developer',
    template: '%s | Heberth Silva',
  },
  description:
    'Senior FullStack Developer specialized in Backend (C#, .NET, Node.js) with 15+ years of experience.',
  robots: 'index, follow',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
