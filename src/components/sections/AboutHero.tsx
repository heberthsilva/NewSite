'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { User, Code2, Award, Heart } from 'lucide-react'

interface AboutHeroProps {
  locale: 'pt' | 'en'
}

export default function AboutHero({ locale }: AboutHeroProps) {
  const t = useTranslations('about.hero')

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden" aria-labelledby="about-hero-heading">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <User className="h-4 w-4" aria-hidden="true" />
            {t('title')}
          </span>
          <h1 id="about-hero-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
            {t('title')}
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
            {t('subtitle')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          {[
            { icon: Code2, label: locale === 'pt' ? '15+ Anos' : '15+ Years', desc: locale === 'pt' ? 'Experiência' : 'Experience' },
            { icon: Award, label: '100+', desc: locale === 'pt' ? 'Projetos' : 'Projects' },
            { icon: Heart, label: '∞', desc: locale === 'pt' ? 'Paixão por Código' : 'Code Passion' },
            { icon: User, label: '5+', desc: locale === 'pt' ? 'Mentorias' : 'Mentorships' }
          ].map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl border border-border bg-card hover:border-primary/50 transition-colors"
            >
              <div className="p-3 rounded-xl bg-primary/10 text-primary mb-4 inline-block">
                <item.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">{item.label}</div>
              <div className="text-sm text-muted-foreground">{item.desc}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}