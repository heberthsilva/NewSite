import { Metadata } from 'next';
import ptMessages from '@/messages/pt.json';
import enMessages from '@/messages/en.json';
import ResumePage from '@/components/pages/ResumePage';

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
    title: `Resume | ${seo.title}`,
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
