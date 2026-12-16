import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Hero from '@/components/sections/Hero';
import Stats from '@/components/sections/Stats';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
import SkillsHighlight from '@/components/sections/SkillsHighlight';
import CTA from '@/components/sections/CTA';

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
    title: t('title'),
    description: t('description'),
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
