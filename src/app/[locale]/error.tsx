'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('common.error');
  const locale = t.locale;

  return (
    <div className="flex min-h-screen items-center justify-center px-4 pt-16">
      <div className="mx-auto max-w-md text-center">
        <h1 className="text-destructive/20 mb-4 text-9xl font-bold">500</h1>
        <h2 className="text-foreground mb-4 text-3xl font-semibold">{t('title')}</h2>
        <p className="text-muted-foreground mb-8">{error.message}</p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <button
            onClick={reset}
            className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold transition-colors"
          >
            {t('tryAgain')}
          </button>
          <Link
            href={`/${locale}`}
            className="border-border bg-background text-foreground hover:bg-accent inline-flex items-center justify-center gap-2 rounded-lg border px-6 py-3 font-semibold transition-colors"
          >
            {t('backHome')}
          </Link>
        </div>
      </div>
    </div>
  );
}
