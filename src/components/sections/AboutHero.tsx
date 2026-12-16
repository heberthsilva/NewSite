'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { User, Code2, Award, Heart } from 'lucide-react';

interface AboutHeroProps {
  locale: 'pt' | 'en';
}

export default function AboutHero({ locale }: AboutHeroProps) {
  const t = useTranslations('about.hero');

  return (
    <section
      className="relative overflow-hidden py-20 lg:py-32"
      aria-labelledby="about-hero-heading"
    >
      <div
        className="from-primary/5 via-background to-accent/5 absolute inset-0 bg-gradient-to-br"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="bg-primary/10 text-primary mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium">
            <User className="h-4 w-4" aria-hidden="true" />
            {t('title')}
          </span>
          <h1
            id="about-hero-heading"
            className="text-foreground mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            {t('title')}
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed sm:text-xl">
            {t('subtitle')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-6 md:grid-cols-4"
        >
          {[
            {
              icon: Code2,
              label: locale === 'pt' ? '15+ Anos' : '15+ Years',
              desc: locale === 'pt' ? 'Experiência' : 'Experience',
            },
            { icon: Award, label: '100+', desc: locale === 'pt' ? 'Projetos' : 'Projects' },
            {
              icon: Heart,
              label: '∞',
              desc: locale === 'pt' ? 'Paixão por Código' : 'Code Passion',
            },
            { icon: User, label: '5+', desc: locale === 'pt' ? 'Mentorias' : 'Mentorships' },
          ].map((item, index) => (
            <div
              key={index}
              className="border-border bg-card hover:border-primary/50 rounded-2xl border p-6 transition-colors"
            >
              <div className="bg-primary/10 text-primary mb-4 inline-block rounded-xl p-3">
                <item.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="text-foreground mb-1 text-3xl font-bold">{item.label}</div>
              <div className="text-muted-foreground text-sm">{item.desc}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
