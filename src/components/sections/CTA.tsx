'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Mail, ArrowRight, Github, Linkedin } from 'lucide-react';

interface CTAProps {
  locale: 'pt' | 'en';
}

export default function CTA({ locale }: CTAProps) {
  const t = useTranslations('home.hero');

  return (
    <section className="py-20 lg:py-32" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="from-primary/10 via-background to-accent/10 border-primary/20 relative rounded-3xl border bg-gradient-to-br p-8 text-center lg:p-16"
        >
          <div
            className="from-primary/20 absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] via-transparent to-transparent"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-3xl">
            <h2 id="cta-heading" className="text-foreground mb-6 text-3xl font-bold sm:text-4xl">
              {locale === 'pt'
                ? 'Vamos construir algo incrível juntos?'
                : "Let's build something amazing together?"}
            </h2>
            <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
              {locale === 'pt'
                ? 'Estou sempre aberto a novas oportunidades, colaborações e conversas técnicas. Seja um projeto desafiador, uma vaga interessante ou apenas um café virtual para trocar ideias.'
                : "I'm always open to new opportunities, collaborations, and technical conversations. Whether it's a challenging project, an interesting role, or just a virtual coffee to exchange ideas."}
            </p>

            <div className="mb-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href={`/${locale}/contact`}
                className="group bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-8 py-4 text-lg font-semibold transition-all duration-200"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
                {locale === 'pt' ? 'Entrar em Contato' : 'Get in Touch'}
                <ArrowRight
                  className="h-5 w-5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={`/${locale}/resume`}
                className="border-border bg-background text-foreground hover:bg-accent hover:border-primary inline-flex items-center gap-2 rounded-lg border px-8 py-4 text-lg font-semibold transition-all duration-200"
              >
                {locale === 'pt' ? 'Ver Currículo' : 'View Resume'}
              </Link>
            </div>

            <div className="border-border/50 flex items-center justify-center gap-6 border-t pt-8">
              <a
                href="https://github.com/heberthsilva"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary flex items-center gap-2 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="h-6 w-6" aria-hidden="true" />
                <span className="text-sm font-medium">GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/heberthsilva"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary flex items-center gap-2 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="h-6 w-6" aria-hidden="true" />
                <span className="text-sm font-medium">LinkedIn</span>
              </a>
              <a
                href="mailto:heberth.silva@live.com"
                className="text-muted-foreground hover:text-primary flex items-center gap-2 transition-colors"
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
  );
}
