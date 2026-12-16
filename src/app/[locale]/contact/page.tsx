import { Metadata } from 'next';
import ptMessages from '@/messages/pt.json';
import enMessages from '@/messages/en.json';
import ContactPage from '@/components/pages/ContactPage';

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
    title: `Contact | ${seo.title}`,
    description:
      'Get in touch with Heberth Silva - Senior FullStack Developer. Open to opportunities, collaborations, and technical conversations.',
    alternates: {
      languages: {
        pt: '/pt/contact',
        en: '/en/contact',
        'x-default': '/pt/contact',
      },
    },
  };
}

export default async function ContactPageWrapper({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <ContactPage locale={locale as 'pt' | 'en'} />;
}
