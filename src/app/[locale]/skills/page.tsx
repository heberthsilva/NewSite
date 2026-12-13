import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import SkillsPage from '@/components/pages/SkillsPage';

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
    title: `Skills | ${t('title')}`,
    description:
      'Technical skills and expertise of Heberth Silva - Backend, Frontend, Databases, Cloud, DevOps, and Methodologies.',
    alternates: {
      languages: {
        pt: '/pt/skills',
        en: '/en/skills',
        'x-default': '/pt/skills',
      },
    },
  };
}

export default async function SkillsPageWrapper({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <SkillsPage locale={locale as 'pt' | 'en'} />;
}
