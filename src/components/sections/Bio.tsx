'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

interface BioProps {
  locale: 'pt' | 'en';
}

export default function Bio({ locale }: BioProps) {
  const t = useTranslations('about.bio');

  return (
    <section className="py-20 lg:py-32" aria-labelledby="bio-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="max-w-4xl"
        >
          <h2 id="bio-heading" className="text-foreground mb-8 text-3xl font-bold sm:text-4xl">
            {t('title')}
          </h2>
          <div className="space-y-6 text-lg leading-relaxed">
            {t('paragraphs').map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-muted-foreground"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
