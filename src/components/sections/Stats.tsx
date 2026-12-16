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
      className="py-16 lg:py-24 bg-muted/30 border-y border-border"
      aria-labelledby="stats-heading"
    >
      <h2 id="stats-heading" className="sr-only">
        {locale === 'pt' ? 'Estatísticas' : 'Statistics'}
      </h2>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {t('').map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
              className="text-center lg:text-left p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  {(() => {
                    const Icon = statIcons[index];
                    return <Icon className="h-6 w-6" aria-hidden="true" />;
                  })()}
                </div>
              </div>
              <div className="text-4xl sm:text-5xl font-bold text-foreground tabular-nums">
                {stat.value}
              </div>
              <div className="text-muted-foreground font-medium mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
