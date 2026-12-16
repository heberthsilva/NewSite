import { Metadata } from 'next';
import ptMessages from '@/messages/pt.json';
import enMessages from '@/messages/en.json';
import SkillsPage from '@/components/pages/SkillsPage';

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
    title: `Skills | ${seo.title}`,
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
