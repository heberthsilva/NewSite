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
    <div className="min-h-screen pt-16 flex items-center justify-center px-4">
      <div className="text-center max-w-md mx-auto">
        <h1 className="text-9xl font-bold text-destructive/20 mb-4">500</h1>
        <h2 className="text-3xl font-semibold text-foreground mb-4">{t('title')}</h2>
        <p className="text-muted-foreground mb-8">{error.message}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
          >
            {t('tryAgain')}
          </button>
          <Link
            href={`/${locale}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border bg-background text-foreground font-semibold hover:bg-accent transition-colors"
          >
            {t('backHome')}
          </Link>
        </div>
      </div>
    </div>
  );
}
