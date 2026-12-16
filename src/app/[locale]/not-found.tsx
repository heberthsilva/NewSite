import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Home, RotateCcw } from 'lucide-react';

export async function generateStaticParams() {
  return [{ locale: 'pt' }, { locale: 'en' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'common.seo' });
  return {
    title: `404 | ${t('title')}`,
    description: 'Page not found',
  };
}

export default async function NotFound({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'common.notFound' });

  return (
    <div className="flex min-h-screen items-center justify-center px-4 pt-16">
      <div className="mx-auto max-w-md text-center">
        <h1 className="text-primary/20 mb-4 text-9xl font-bold">404</h1>
        <h2 className="text-foreground mb-4 text-3xl font-semibold">{t('title')}</h2>
        <p className="text-muted-foreground mb-8">{t('description')}</p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href={`/${locale}`}
            className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold transition-colors"
          >
            <Home className="h-5 w-5" aria-hidden="true" />
            {t('backHome')}
          </Link>
          <button
            onClick={() => window.history.back()}
            className="border-border bg-background text-foreground hover:bg-accent inline-flex items-center justify-center gap-2 rounded-lg border px-6 py-3 font-semibold transition-colors"
          >
            <RotateCcw className="h-5 w-5" aria-hidden="true" />
            {t('goBack')}
          </button>
        </div>
      </div>
    </div>
  );
}
