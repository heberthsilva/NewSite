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
      className="py-20 lg:py-32 bg-muted/30 border-y border-border"
      aria-labelledby="values-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 id="values-heading" className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {t('title')}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t('items').map((value, index) => (
            <motion.article
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
              className="p-6 rounded-2xl border border-border bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300 text-center"
            >
              <div className="p-3 rounded-xl bg-primary/10 text-primary mb-4 inline-block">
                {(() => {
                  const Icon = valueIcons[index];
                  return <Icon className="h-6 w-6" aria-hidden="true" />;
                })()}
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
