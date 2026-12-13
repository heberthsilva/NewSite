import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import ProjectsPage from '@/components/pages/ProjectsPage';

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
    title: `Projects | ${t('title')}`,
    description:
      'Browse my portfolio of software development projects including backend systems, APIs, and full-stack applications.',
    alternates: {
      languages: {
        pt: '/pt/projects',
        en: '/en/projects',
        'x-default': '/pt/projects',
      },
    },
  };
}

export default async function ProjectsPageWrapper({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <ProjectsPage locale={locale as 'pt' | 'en'} />;
}
