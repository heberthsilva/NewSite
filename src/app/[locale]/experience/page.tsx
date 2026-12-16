import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import ExperiencePage from '@/components/pages/ExperiencePage';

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
    title: `Experience | ${t('title')}`,
    description:
      'Professional experience of Heberth Silva - Senior Software Engineer at NanoCapital, FullStack Specialist at Base2, and more.',
    alternates: {
      languages: {
        pt: '/pt/experience',
        en: '/en/experience',
        'x-default': '/pt/experience',
      },
    },
  };
}

export default async function ExperiencePageWrapper({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <ExperiencePage locale={locale as 'pt' | 'en'} />;
}
