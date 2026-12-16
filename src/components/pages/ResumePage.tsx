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
        className="from-primary/5 bg-gradient-to-b to-transparent py-16 lg:py-24"
        aria-labelledby="resume-hero-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <h1
                id="resume-hero-heading"
                className="text-foreground mb-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
              >
                {t('hero.title')}
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed sm:text-xl">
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
                className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-6 py-3 font-semibold transition-all duration-200"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                {t('downloadPdf')}
              </button>
              <button
                onClick={handlePrint}
                className="border-border bg-background text-foreground hover:bg-accent hover:border-primary inline-flex items-center gap-2 rounded-lg border px-6 py-3 font-semibold transition-all duration-200"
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
            <div className="border-border bg-card mb-12 rounded-2xl border p-6">
              <h2
                id="resume-content-heading"
                className="text-foreground mb-4 flex items-center gap-3 text-2xl font-bold"
              >
                <FileText className="text-primary h-6 w-6" aria-hidden="true" />
                {t('sections.summary.title')}
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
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
                  <div className="mb-6 flex items-center gap-3">
                    <div className={`rounded-xl p-3 bg-${section.color}/10 text-${section.color}`}>
                      <section.icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="text-foreground text-2xl font-bold">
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
                          className="border-border relative border-l-2 pl-8"
                        >
                          <div className="bg-primary absolute top-1 -left-3 flex h-6 w-6 items-center justify-center rounded-full">
                            <Building2
                              className="text-primary-foreground h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </div>
                          <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                            <h4 className="text-foreground text-xl font-semibold">{job.company}</h4>
                            <span className="bg-primary/10 text-primary rounded-full px-3 py-1 text-sm font-medium">
                              {job.period}
                            </span>
                          </div>
                          <p className="text-primary mb-2 font-medium">{job.role}</p>
                          <p className="text-muted-foreground mb-4 flex items-center gap-2 text-sm">
                            <MapPin className="h-4 w-4" aria-hidden="true" />
                            {job.location}
                          </p>
                          <ul className="space-y-2" role="list">
                            {job.highlights.map((highlight: string, hIdx: number) => (
                              <li
                                key={hIdx}
                                className="text-muted-foreground flex items-start gap-3"
                                role="listitem"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500"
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
                          className="border-border bg-card rounded-xl border p-6"
                        >
                          <div className="mb-2 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                            <h4 className="text-foreground text-xl font-semibold">{edu.degree}</h4>
                            <span className="bg-primary/10 text-primary rounded-full px-3 py-1 text-sm font-medium">
                              {edu.year}
                            </span>
                          </div>
                          <p className="text-muted-foreground mb-1">{edu.institution}</p>
                          {edu.details && (
                            <p className="text-muted-foreground/80 text-sm">{edu.details}</p>
                          )}
                        </motion.article>
                      ))}
                    </div>
                  )}

                  {section.key === 'certifications' && (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {t(`sections.${section.key}.items`).map((cert: string, idx: number) => (
                        <motion.article
                          key={cert}
                          initial={{ opacity: 0, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, margin: '-50px' }}
                          transition={{ duration: 0.4, delay: idx * 0.05 }}
                          className="border-border bg-card rounded-xl border p-4"
                        >
                          <div className="flex items-start gap-3">
                            <div className="bg-accent/10 text-accent flex-shrink-0 rounded-lg p-2">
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
                          className="border-border bg-card rounded-xl border p-6"
                        >
                          <h4 className="text-foreground mb-4 flex items-center gap-2 font-semibold">
                            <Code2 className="text-primary h-5 w-5" aria-hidden="true" />
                            {cat.category}
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {cat.skills.split(', ').map((skill: string, sIdx: number) => (
                              <span
                                key={skill}
                                className="bg-muted text-muted-foreground border-border rounded border px-3 py-1 text-sm font-medium"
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
                          className="border-border bg-card flex items-center justify-between rounded-xl border p-4"
                        >
                          <div className="flex items-center gap-3">
                            <Globe className="text-primary h-5 w-5" aria-hidden="true" />
                            <span className="text-foreground font-medium">{lang.language}</span>
                          </div>
                          <span className="bg-primary/10 text-primary rounded-full px-3 py-1 text-sm font-medium">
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
