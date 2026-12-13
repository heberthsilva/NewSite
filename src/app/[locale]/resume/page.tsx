import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import ResumePage from '@/components/pages/ResumePage';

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
    title: `Resume | ${t('title')}`,
    description:
      'Professional resume of Heberth Silva - Senior Software Engineer with 15+ years of experience in C#, .NET, Node.js, and cloud technologies.',
    alternates: {
      languages: {
        pt: '/pt/resume',
        en: '/en/resume',
        'x-default': '/pt/resume',
      },
    },
  };
}

export default async function ResumePageWrapper({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <ResumePage locale={locale as 'pt' | 'en'} />;
}
