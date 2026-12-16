import { notFound } from 'next/navigation';

export const locales = ['pt', 'en'] as const;
export const defaultLocale = 'pt' as const;
export type Locale = (typeof locales)[number];

export async function getMessages(locale: Locale) {
  if (!locales.includes(locale)) {
    notFound();
  }
  return (await import(`./messages/${locale}.json`)).default;
}

export default {
  locales,
  defaultLocale,
  localePrefix: 'always',
  getMessages,
};
