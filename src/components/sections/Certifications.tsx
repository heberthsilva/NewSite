'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Award, ExternalLink } from 'lucide-react';

interface CertificationsProps {
  locale: 'pt' | 'en';
}

export default function Certifications({ locale }: CertificationsProps) {
  const t = useTranslations('about.certifications');

  return (
    <section
      className="bg-muted/30 border-border border-y py-20 lg:py-32"
      aria-labelledby="certifications-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 text-center"
        >
          <h2
            id="certifications-heading"
            className="text-foreground mb-4 text-3xl font-bold sm:text-4xl"
          >
            {t('title')}
          </h2>
        </motion.div>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t('items').map((cert, index) => (
            <motion.article
              key={cert}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
              className="group border-border bg-card hover:border-primary/50 flex items-start gap-4 rounded-2xl border p-6 transition-all duration-300 hover:shadow-lg"
            >
              <div className="bg-accent/10 text-accent flex-shrink-0 rounded-xl p-3">
                <Award className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-foreground group-hover:text-primary font-semibold transition-colors">
                  {cert}
                </h3>
              </div>
              <ExternalLink
                className="text-muted-foreground h-5 w-5 opacity-0 transition-opacity group-hover:opacity-100"
                aria-hidden="true"
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
