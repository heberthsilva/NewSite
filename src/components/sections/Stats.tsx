'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { CheckCircle2, FolderGit2, Users, Award } from 'lucide-react';

interface StatsProps {
  locale: 'pt' | 'en';
}

const statIcons = [CheckCircle2, FolderGit2, Users, Award];

export default function Stats({ locale }: StatsProps) {
  const t = useTranslations('home.stats');

  return (
    <section
      className="bg-muted/30 border-border border-y py-16 lg:py-24"
      aria-labelledby="stats-heading"
    >
      <h2 id="stats-heading" className="sr-only">
        {locale === 'pt' ? 'Estatísticas' : 'Statistics'}
      </h2>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {t('').map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
              className="bg-card border-border hover:border-primary/50 rounded-2xl border p-6 text-center transition-colors lg:text-left"
            >
              <div className="mb-4 flex items-center justify-center gap-3 lg:justify-start">
                <div className="bg-primary/10 text-primary rounded-xl p-3">
                  {(() => {
                    const Icon = statIcons[index];
                    return <Icon className="h-6 w-6" aria-hidden="true" />;
                  })()}
                </div>
              </div>
              <div className="text-foreground text-4xl font-bold tabular-nums sm:text-5xl">
                {stat.value}
              </div>
              <div className="text-muted-foreground mt-1 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
