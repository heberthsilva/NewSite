'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { Mail, ArrowRight, Github, Linkedin } from 'lucide-react'

interface CTAProps {
  locale: 'pt' | 'en'
}

export default function CTA({ locale }: CTAProps) {
  const t = useTranslations('home.hero')

  return (
    <section className="py-20 lg:py-32" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="relative rounded-3xl bg-gradient-to-br from-primary/10 via-background to-accent/10 border border-primary/20 p-8 lg:p-16 text-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent rounded-3xl" aria-hidden="true" />
          <div className="relative max-w-3xl mx-auto">
            <h2 id="cta-heading" className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              {locale === 'pt'
                ? 'Vamos construir algo incrível juntos?'
                : 'Let\'s build something amazing together?'}
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {locale === 'pt'
                ? 'Estou sempre aberto a novas oportunidades, colaborações e conversas técnicas. Seja um projeto desafiador, uma vaga interessante ou apenas um café virtual para trocar ideias.'
                : 'I\'m always open to new opportunities, collaborations, and technical conversations. Whether it\'s a challenging project, an interesting role, or just a virtual coffee to exchange ideas.'}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <Link
                href={`/${locale}/contact`}
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all duration-200"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
                {locale === 'pt' ? 'Entrar em Contato' : 'Get in Touch'}
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
              <Link
                href={`/${locale}/resume`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-border bg-background text-foreground font-semibold text-lg hover:bg-accent hover:border-primary transition-all duration-200"
              >
                {locale === 'pt' ? 'Ver Currículo' : 'View Resume'}
              </Link>
            </div>

            <div className="flex items-center justify-center gap-6 pt-8 border-t border-border/50">
              <a
                href="https://github.com/heberthsilva"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="h-6 w-6" aria-hidden="true" />
                <span className="text-sm font-medium">GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/heberthsilva"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="h-6 w-6" aria-hidden="true" />
                <span className="text-sm font-medium">LinkedIn</span>
              </a>
              <a
                href="mailto:heberth.silva@live.com"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                aria-label="Send Email"
              >
                <Mail className="h-6 w-6" aria-hidden="true" />
                <span className="text-sm font-medium">Email</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}