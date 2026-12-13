'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { GraduationCap, Award } from 'lucide-react'

interface EducationProps {
  locale: 'pt' | 'en'
}

export default function Education({ locale }: EducationProps) {
  const t = useTranslations('about.education')

  return (
    <section className="py-20 lg:py-32" aria-labelledby="education-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 id="education-heading" className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {t('title')}
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-8">
          {t('items').map((edu, index) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
              className="relative pl-8 border-l-2 border-border"
            >
              <div className="absolute -left-3 top-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                <GraduationCap className="h-3.5 w-3.5 text-primary-foreground" aria-hidden="true" />
              </div>
              <div className="flex items-baseline gap-3 mb-2">
                <h3 className="text-xl font-semibold text-foreground">{edu.degree}</h3>
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  {edu.year}
                </span>
              </div>
              <p className="text-muted-foreground">{edu.institution}</p>
              {edu.details && <p className="text-sm text-muted-foreground mt-1">{edu.details}</p>}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}