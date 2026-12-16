'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { GraduationCap, Award } from 'lucide-react';

interface EducationProps {
  locale: 'pt' | 'en';
}

export default function Education({ locale }: EducationProps) {
  const t = useTranslations('about.education');

  return (
    <section className="py-20 lg:py-32" aria-labelledby="education-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 text-center"
        >
          <h2
            id="education-heading"
            className="text-foreground mb-4 text-3xl font-bold sm:text-4xl"
          >
            {t('title')}
          </h2>
        </motion.div>

        <div className="mx-auto max-w-3xl space-y-8">
          {t('items').map((edu, index) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
              className="border-border relative border-l-2 pl-8"
            >
              <div className="bg-primary absolute top-1 -left-3 flex h-6 w-6 items-center justify-center rounded-full">
                <GraduationCap className="text-primary-foreground h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <div className="mb-2 flex items-baseline gap-3">
                <h3 className="text-foreground text-xl font-semibold">{edu.degree}</h3>
                <span className="bg-primary/10 text-primary rounded-full px-3 py-1 text-sm font-medium">
                  {edu.year}
                </span>
              </div>
              <p className="text-muted-foreground">{edu.institution}</p>
              {edu.details && <p className="text-muted-foreground mt-1 text-sm">{edu.details}</p>}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
