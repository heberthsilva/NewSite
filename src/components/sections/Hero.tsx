'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { ArrowRight, MousePointer2, Code2, Server, Globe } from 'lucide-react'

interface HeroProps {
  locale: 'pt' | 'en'
}

export default function Hero({ locale }: HeroProps) {
  const t = useTranslations('home.hero')

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="mb-6 flex items-center justify-center lg:justify-start gap-3"
            >
              <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center gap-2">
                <Code2 className="h-4 w-4" aria-hidden="true" />
                FullStack Developer
              </span>
              <span className="px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium flex items-center gap-2">
                <Server className="h-4 w-4" aria-hidden="true" />
                Backend Specialist
              </span>
              <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center gap-2">
                <Globe className="h-4 w-4" aria-hidden="true" />
                15+ Years Experience
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 text-balance"
            >
              {t('greeting')}{' '}
              <span className="text-primary">{t('name')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              className="text-xl sm:text-2xl font-medium text-primary mb-8"
            >
              {t('title')}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
              className="text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed"
            >
              {t('subtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Link
                href={`/${locale}/projects`}
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              >
                {t('ctaPrimary')}
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-border bg-background text-foreground font-semibold text-lg hover:bg-accent hover:border-primary transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              >
                {t('ctaSecondary')}
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
              className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-sm text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <Server className="h-5 w-5 text-primary" aria-hidden="true" />
                <span>C# • .NET • Node.js</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-accent" aria-hidden="true" />
                <span>AWS • Azure • Docker</span>
              </div>
              <div className="flex items-center gap-2">
                <Code2 className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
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
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl" aria-hidden="true" />
              <div className="relative rounded-3xl border border-border bg-card p-6 shadow-2xl">
                <div className="font-mono text-sm text-muted-foreground mb-6 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span>terminal</span>
                </div>
                <pre className="font-mono text-sm text-foreground overflow-x-auto"><code>{`const developer = {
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

console.log("Open to opportunities! 🚀");`}</code></pre>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-6 flex flex-col items-center gap-2 text-muted-foreground"
            >
              <MousePointer2 className="h-6 w-6" aria-hidden="true" />
              <span className="text-xs">{t('scrollHint')}</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}