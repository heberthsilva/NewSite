'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { ArrowRight, MousePointer2, Code2, Server, Globe } from 'lucide-react';

interface HeroProps {
  locale: 'pt' | 'en';
}

export default function Hero({ locale }: HeroProps) {
  const t = useTranslations('home.hero');

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
      <div
        className="from-primary/5 via-background to-accent/5 absolute inset-0 bg-gradient-to-br"
        aria-hidden="true"
      />
      <div
        className="from-primary/10 absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] via-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="mb-6 flex items-center justify-center gap-3 lg:justify-start"
            >
              <span className="bg-primary/10 text-primary flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium">
                <Code2 className="h-4 w-4" aria-hidden="true" />
                FullStack Developer
              </span>
              <span className="bg-accent/10 text-accent flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium">
                <Server className="h-4 w-4" aria-hidden="true" />
                Backend Specialist
              </span>
              <span className="bg-primary/10 text-primary flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium">
                <Globe className="h-4 w-4" aria-hidden="true" />
                15+ Years Experience
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className="text-foreground mb-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
            >
              {t('greeting')} <span className="text-primary">{t('name')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              className="text-primary mb-8 text-xl font-medium sm:text-2xl"
            >
              {t('title')}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
              className="text-muted-foreground mb-10 max-w-xl text-lg leading-relaxed"
            >
              {t('subtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
            >
              <Link
                href={`/${locale}/projects`}
                className="group bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-primary focus:ring-offset-background inline-flex items-center gap-2 rounded-lg px-8 py-4 text-lg font-semibold transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:outline-none"
              >
                {t('ctaPrimary')}
                <ArrowRight
                  className="h-5 w-5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={`/${locale}/contact`}
                className="border-border bg-background text-foreground hover:bg-accent hover:border-primary focus:ring-primary focus:ring-offset-background inline-flex items-center gap-2 rounded-lg border px-8 py-4 text-lg font-semibold transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:outline-none"
              >
                {t('ctaSecondary')}
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
              className="text-muted-foreground mt-12 flex items-center justify-center gap-8 text-sm lg:justify-start"
            >
              <div className="flex items-center gap-2">
                <Server className="text-primary h-5 w-5" aria-hidden="true" />
                <span>C# • .NET • Node.js</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="text-accent h-5 w-5" aria-hidden="true" />
                <span>AWS • Azure • Docker</span>
              </div>
              <div className="flex items-center gap-2">
                <Code2 className="text-muted-foreground h-5 w-5" aria-hidden="true" />
                <span>SQL • PostgreSQL • Redis</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative mx-auto aspect-square max-w-md">
              <div
                className="from-primary/20 to-accent/20 absolute inset-0 rounded-3xl bg-gradient-to-br blur-2xl"
                aria-hidden="true"
              />
              <div className="border-border bg-card relative rounded-3xl border p-6 shadow-2xl">
                <div className="text-muted-foreground mb-6 flex items-center gap-2 font-mono text-sm">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-red-500" />
                    <div className="h-3 w-3 rounded-full bg-yellow-500" />
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                  </div>
                  <span>terminal</span>
                </div>
                <pre className="text-foreground overflow-x-auto font-mono text-sm">
                  <code>{`const developer = {
  name: "Heberth Silva",
  role: "Senior FullStack Developer",
  speciality: "Backend",
  stack: ["C#", ".NET", "Node.js", "TypeScript"],
  cloud: ["AWS", "Azure", "Docker", "K8s"],
  databases: ["SQL Server", "PostgreSQL", "Redis"],
  experience: "15+ years",
  location: "Belo Horizonte, BR",
  current: "NanoCapital"
};

console.log("Open to opportunities! 🚀");`}</code>
                </pre>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="text-muted-foreground absolute bottom-0 left-1/2 flex -translate-x-1/2 translate-y-6 flex-col items-center gap-2"
            >
              <MousePointer2 className="h-6 w-6" aria-hidden="true" />
              <span className="text-xs">{t('scrollHint')}</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
