import { Metadata } from 'next';
import ptMessages from '@/messages/pt.json';
import enMessages from '@/messages/en.json';
import Hero from '@/components/sections/Hero';
import Stats from '@/components/sections/Stats';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
import SkillsHighlight from '@/components/sections/SkillsHighlight';
import CTA from '@/components/sections/CTA';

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
    title: seo.title,
    description: seo.description,
    alternates: {
      languages: {
        pt: '/pt',
        en: '/en',
        'x-default': '/pt',
      },
    },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <div className="min-h-screen">
      <Hero locale={locale as 'pt' | 'en'} />
      <Stats locale={locale as 'pt' | 'en'} />
      <FeaturedProjects locale={locale as 'pt' | 'en'} />
      <SkillsHighlight locale={locale as 'pt' | 'en'} />
      <CTA locale={locale as 'pt' | 'en'} />
    </div>
  );
}
