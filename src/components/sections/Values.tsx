'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Gem, BookOpen, Users, Target } from 'lucide-react';

interface ValuesProps {
  locale: 'pt' | 'en';
}

const valueIcons = [Gem, BookOpen, Users, Target];

export default function Values({ locale }: ValuesProps) {
  const t = useTranslations('about.values');

  return (
    <section
      className="bg-muted/30 border-border border-y py-20 lg:py-32"
      aria-labelledby="values-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 text-center"
        >
          <h2 id="values-heading" className="text-foreground mb-4 text-3xl font-bold sm:text-4xl">
            {t('title')}
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {t('items').map((value, index) => (
            <motion.article
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
              className="border-border bg-card hover:border-primary/50 rounded-2xl border p-6 text-center transition-all duration-300 hover:shadow-lg"
            >
              <div className="bg-primary/10 text-primary mb-4 inline-block rounded-xl p-3">
                {(() => {
                  const Icon = valueIcons[index];
                  return <Icon className="h-6 w-6" aria-hidden="true" />;
                })()}
              </div>
              <h3 className="text-foreground mb-2 text-xl font-semibold">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
