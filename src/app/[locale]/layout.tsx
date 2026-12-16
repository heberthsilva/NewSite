import { Inter, Geist_Mono } from 'next/font/google';
import '../globals.css';
import { NextIntlClientProvider } from 'next-intl';
import ptMessages from '@/messages/pt.json';
import enMessages from '@/messages/en.json';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { ThemeProvider } from '@/components/providers/ThemeProvider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'Heberth Silva - FullStack Developer',
    template: '%s | Heberth Silva',
  },
  description:
    'Senior FullStack Developer specialized in Backend (C#, .NET, Node.js) with 15+ years of experience.',
  keywords: [
    'FullStack Developer',
    'C#',
    '.NET',
    'Node.js',
    'Backend',
    'Software Engineer',
    'Brazil',
  ],
  authors: [{ name: 'Heberth Silva' }],
  creator: 'Heberth Silva',
  publisher: 'Heberth Silva',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://heberthsilva.com',
    siteName: 'Heberth Silva - Portfolio',
    title: 'Heberth Silva - FullStack Developer',
    description:
      'Senior FullStack Developer specialized in Backend (C#, .NET, Node.js) with 15+ years of experience.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Heberth Silva - Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Heberth Silva - FullStack Developer',
    description:
      'Senior FullStack Developer specialized in Backend (C#, .NET, Node.js) with 15+ years of experience.',
    images: ['/images/og-image.png'],
  },
  alternates: {
    languages: {
      pt: '/pt',
      en: '/en',
      'x-default': '/pt',
    },
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages: Record<string, typeof ptMessages> = {
    pt: ptMessages,
    en: enMessages,
  };

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <div className="flex min-h-screen flex-col">
              <Header locale={locale as 'pt' | 'en'} />
              <main className="flex-1">{children}</main>
              <Footer locale={locale as 'pt' | 'en'} />
            </div>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
