import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import ContactPage from '@/components/pages/ContactPage';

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
    title: `Contact | ${t('title')}`,
    description:
      'Get in touch with Heberth Silva - Senior FullStack Developer. Open to opportunities, collaborations, and technical conversations.',
    alternates: {
      languages: {
        pt: '/pt/contact',
        en: '/en/contact',
        'x-default': '/pt/contact',
      },
    },
  };
}

export default async function ContactPageWrapper({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <ContactPage locale={locale as 'pt' | 'en'} />;
}
