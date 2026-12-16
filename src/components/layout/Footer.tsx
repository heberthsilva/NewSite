'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Github, Linkedin, Mail, Phone, Heart, Code2, Cloud } from 'lucide-react';

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/heberthsilva',
    icon: Github,
    ariaLabel: 'GitHub Profile',
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/heberthsilva',
    icon: Linkedin,
    ariaLabel: 'LinkedIn Profile',
  },
  { name: 'Email', href: 'mailto:heberth.silva@live.com', icon: Mail, ariaLabel: 'Send Email' },
  { name: 'Phone', href: 'https://wa.me/5531997887263', icon: Phone, ariaLabel: 'WhatsApp' },
];

const footerLinks = {
  navigation: ['home', 'about', 'projects', 'skills', 'experience', 'contact', 'resume'],
  resources: [
    { name: 'GitHub', href: 'https://github.com/heberthsilva' },
    { name: 'LinkedIn', href: 'https://linkedin.com/in/heberthsilva' },
    { name: 'Email', href: 'mailto:heberth.silva@live.com' },
  ],
};

export default function Footer({ locale }: { locale: 'pt' | 'en' }) {
  const t = useTranslations('common.footer');
  const currentLocale = useLocale();

  return (
    <footer className="border-border bg-muted/30 border-t" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 lg:gap-12">
          <div className="md:col-span-2">
            <Link
              href={`/${currentLocale}`}
              className="text-foreground mb-4 block text-2xl font-bold"
            >
              HS
            </Link>
            <p className="text-muted-foreground mb-6 max-w-xs text-base leading-relaxed">
              {currentLocale === 'pt'
                ? 'Desenvolvedor FullStack especializado em Backend com 15+ anos de experiência. Apaixonado por código limpo, arquitetura escalável e boas práticas de engenharia.'
                : 'FullStack Developer specialized in Backend with 15+ years of experience. Passionate about clean code, scalable architecture, and engineering best practices.'}
            </p>
            <div className="flex items-center gap-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.ariaLabel}
                >
                  <social.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-foreground mb-4 text-sm font-semibold tracking-wider uppercase">
              {currentLocale === 'pt' ? 'Navegação' : 'Navigation'}
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {footerLinks.navigation.map((item) => (
                  <li key={item}>
                    <Link
                      href={`/${currentLocale}/${item === 'home' ? '' : item}`}
                      className="text-muted-foreground hover:text-primary text-sm transition-colors"
                    >
                      {t(item as keyof typeof t)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="text-foreground mb-4 text-sm font-semibold tracking-wider uppercase">
              {currentLocale === 'pt' ? 'Contato' : 'Contact'}
            </h3>
            <address className="text-muted-foreground space-y-3 text-sm not-italic">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <a
                  href="mailto:heberth.silva@live.com"
                  className="hover:text-primary transition-colors"
                >
                  heberth.silva@live.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <a
                  href="https://wa.me/5531997887263"
                  className="hover:text-primary transition-colors"
                >
                  +55 (31) 9 9788-7263
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>Belo Horizonte, MG - Brasil</span>
              </div>
            </address>
          </div>
        </div>

        <div className="border-border mt-12 border-t pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-muted-foreground text-center text-sm md:text-left">
              © {new Date().getFullYear()} Heberth Silva. {t('rights')}.
            </p>
            <div className="text-muted-foreground flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1">
                <Code2 className="h-4 w-4" aria-hidden="true" />
                {t('builtWith')} Next.js + Tailwind
              </span>
              <span className="flex items-center gap-1">
                <Cloud className="h-4 w-4" aria-hidden="true" />
                {t('deployedOn')} Cloudflare Pages
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
