import { Metadata } from 'next';
import ptMessages from '@/messages/pt.json';
import enMessages from '@/messages/en.json';
import ExperiencePage from '@/components/pages/ExperiencePage';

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
    title: `Experience | ${seo.title}`,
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
