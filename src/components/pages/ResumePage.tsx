'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import {
  Download,
  Printer,
  FileText,
  Building2,
  Award,
  GraduationCap,
  Code2,
  Globe,
  MapPin,
  CheckCircle2,
} from 'lucide-react';

interface ResumePageProps {
  locale: 'pt' | 'en';
}

export default function ResumePage({ locale }: ResumePageProps) {
  const t = useTranslations('resume');

  const handleDownloadPdf = () => {
    window.print();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen pt-16">
      <section
        className="py-16 lg:py-24 bg-gradient-to-b from-primary/5 to-transparent"
        aria-labelledby="resume-hero-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <h1
                id="resume-hero-heading"
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-4"
              >
                {t('hero.title')}
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                {t('hero.subtitle')}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className="flex items-center gap-4"
            >
              <button
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-200"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                {t('downloadPdf')}
              </button>
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-background text-foreground font-semibold hover:bg-accent hover:border-primary transition-all duration-200"
              >
                <Printer className="h-5 w-5" aria-hidden="true" />
                {t('print')}
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24" aria-labelledby="resume-content-heading">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="mb-12 p-6 rounded-2xl border border-border bg-card">
              <h2
                id="resume-content-heading"
                className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3"
              >
                <FileText className="h-6 w-6 text-primary" aria-hidden="true" />
                {t('sections.summary.title')}
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {t('sections.summary.content')}
              </p>
            </div>

            <div className="space-y-12">
              {[
                { key: 'experience', icon: Building2, color: 'primary' },
                { key: 'education', icon: GraduationCap, color: 'accent' },
                { key: 'certifications', icon: Award, color: 'primary' },
                { key: 'technicalSkills', icon: Code2, color: 'accent' },
                { key: 'languages', icon: Globe, color: 'primary' },
              ].map((section, index) => (
                <motion.section
                  key={section.key}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 rounded-xl bg-${section.color}/10 text-${section.color}`}>
                      <section.icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">
                      {t(`sections.${section.key}.title`)}
                    </h3>
                  </div>

                  {section.key === 'experience' && (
                    <div className="space-y-8">
                      {t(`sections.${section.key}.items`).map((job: any, jobIndex: number) => (
                        <motion.article
                          key={job.company}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: '-50px' }}
                          transition={{ duration: 0.4, delay: jobIndex * 0.05 }}
                          className="relative pl-8 border-l-2 border-border"
                        >
                          <div className="absolute -left-3 top-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                            <Building2
                              className="h-3.5 w-3.5 text-primary-foreground"
                              aria-hidden="true"
                            />
                          </div>
                          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-3">
                            <h4 className="text-xl font-semibold text-foreground">{job.company}</h4>
                            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                              {job.period}
                            </span>
                          </div>
                          <p className="text-primary font-medium mb-2">{job.role}</p>
                          <p className="text-muted-foreground text-sm mb-4 flex items-center gap-2">
                            <MapPin className="h-4 w-4" aria-hidden="true" />
                            {job.location}
                          </p>
                          <ul className="space-y-2" role="list">
                            {job.highlights.map((highlight: string, hIdx: number) => (
                              <li
                                key={hIdx}
                                className="flex items-start gap-3 text-muted-foreground"
                                role="listitem"
                              >
                                <CheckCircle2
                                  className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.article>
                      ))}
                    </div>
                  )}

                  {section.key === 'education' && (
                    <div className="space-y-6">
                      {t(`sections.${section.key}.items`).map((edu: any, idx: number) => (
                        <motion.article
                          key={edu.degree}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: '-50px' }}
                          transition={{ duration: 0.4, delay: idx * 0.05 }}
                          className="p-6 rounded-xl border border-border bg-card"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-2">
                            <h4 className="text-xl font-semibold text-foreground">{edu.degree}</h4>
                            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                              {edu.year}
                            </span>
                          </div>
                          <p className="text-muted-foreground mb-1">{edu.institution}</p>
                          {edu.details && (
                            <p className="text-sm text-muted-foreground/80">{edu.details}</p>
                          )}
                        </motion.article>
                      ))}
                    </div>
                  )}

                  {section.key === 'certifications' && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {t(`sections.${section.key}.items`).map((cert: string, idx: number) => (
                        <motion.article
                          key={cert}
                          initial={{ opacity: 0, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, margin: '-50px' }}
                          transition={{ duration: 0.4, delay: idx * 0.05 }}
                          className="p-4 rounded-xl border border-border bg-card"
                        >
                          <div className="flex items-start gap-3">
                            <div className="p-2 rounded-lg bg-accent/10 text-accent flex-shrink-0">
                              <Award className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <span className="text-foreground">{cert}</span>
                          </div>
                        </motion.article>
                      ))}
                    </div>
                  )}

                  {section.key === 'technicalSkills' && (
                    <div className="space-y-6">
                      {t(`sections.${section.key}.categories`).map((cat: any, catIdx: number) => (
                        <motion.div
                          key={cat.category}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: '-50px' }}
                          transition={{ duration: 0.4, delay: catIdx * 0.05 }}
                          className="p-6 rounded-xl border border-border bg-card"
                        >
                          <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                            <Code2 className="h-5 w-5 text-primary" aria-hidden="true" />
                            {cat.category}
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {cat.skills.split(', ').map((skill: string, sIdx: number) => (
                              <span
                                key={skill}
                                className="px-3 py-1 text-sm font-medium rounded bg-muted text-muted-foreground border border-border"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {section.key === 'languages' && (
                    <div className="space-y-4">
                      {t(`sections.${section.key}.items`).map((lang: any, idx: number) => (
                        <motion.div
                          key={lang.language}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: '-50px' }}
                          transition={{ duration: 0.4, delay: idx * 0.05 }}
                          className="flex items-center justify-between p-4 rounded-xl border border-border bg-card"
                        >
                          <div className="flex items-center gap-3">
                            <Globe className="h-5 w-5 text-primary" aria-hidden="true" />
                            <span className="font-medium text-foreground">{lang.language}</span>
                          </div>
                          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                            {lang.level}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </motion.section>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
