import { Metadata } from 'next';
import ptMessages from '@/messages/pt.json';
import enMessages from '@/messages/en.json';
import AboutHero from '@/components/sections/AboutHero';
import Bio from '@/components/sections/Bio';
import Values from '@/components/sections/Values';
import Education from '@/components/sections/Education';
import Certifications from '@/components/sections/Certifications';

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
    title: `About | ${seo.title}`,
    description: `Learn about Heberth Silva - Senior FullStack Developer with 15+ years of experience.`,
    alternates: {
      languages: {
        pt: '/pt/about',
        en: '/en/about',
        'x-default': '/pt/about',
      },
    },
  };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <div className="min-h-screen pt-16">
      <AboutHero locale={locale as 'pt' | 'en'} />
      <Bio locale={locale as 'pt' | 'en'} />
      <Values locale={locale as 'pt' | 'en'} />
      <Education locale={locale as 'pt' | 'en'} />
      <Certifications locale={locale as 'pt' | 'en'} />
    </div>
  );
}
