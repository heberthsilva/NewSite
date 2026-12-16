import { Metadata } from 'next';
import ptMessages from '@/messages/pt.json';
import enMessages from '@/messages/en.json';
import ProjectsPage from '@/components/pages/ProjectsPage';

const messages: Record<string, typeof ptMessages> = {
  pt: ptMessages,
  en: enMessages,
};

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return [{ locale: 'pt' }, { locale: 'en' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const seo = messages[locale as 'pt' | 'en'].common.seo;
  return {
    title: `Projects | ${seo.title}`,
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
