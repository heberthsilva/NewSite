'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Award, ExternalLink } from 'lucide-react'

interface CertificationsProps {
  locale: 'pt' | 'en'
}

export default function Certifications({ locale }: CertificationsProps) {
  const t = useTranslations('about.certifications')

  return (
    <section className="py-20 lg:py-32 bg-muted/30 border-y border-border" aria-labelledby="certifications-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 id="certifications-heading" className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {t('title')}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {t('items').map((cert, index) => (
            <motion.article
              key={cert}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
              className="group p-6 rounded-2xl border border-border bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300 flex items-start gap-4"
            >
              <div className="p-3 rounded-xl bg-accent/10 text-accent flex-shrink-0">
                <Award className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {cert}
                </h3>
              </div>
              <ExternalLink className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}