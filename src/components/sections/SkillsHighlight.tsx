'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { Server, Globe, Database, Cpu, Code2, Layers } from 'lucide-react'

interface SkillsHighlightProps {
  locale: 'pt' | 'en'
}

const skillCategories = [
  {
    id: 'backend',
    icon: Server,
    label: { pt: 'Backend', en: 'Backend' },
    skills: ['C#', '.NET', 'ASP.NET Core', 'Node.js', 'TypeScript'],
    color: 'primary'
  },
  {
    id: 'frontend',
    icon: Globe,
    label: { pt: 'Frontend', en: 'Frontend' },
    skills: ['React', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind'],
    color: 'accent'
  },
  {
    id: 'databases',
    icon: Database,
    label: { pt: 'Bancos de Dados', en: 'Databases' },
    skills: ['SQL Server', 'PostgreSQL', 'MySQL', 'Redis', 'MongoDB'],
    color: 'primary'
  },
  {
    id: 'cloud',
    icon: Cpu,
    label: { pt: 'Cloud & DevOps', en: 'Cloud & DevOps' },
    skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'CI/CD'],
    color: 'accent'
  },
  {
    id: 'architecture',
    icon: Layers,
    label: { pt: 'Arquitetura', en: 'Architecture' },
    skills: ['Microservices', 'Clean Arch', 'SOLID', 'TDD', 'Design Patterns'],
    color: 'primary'
  },
  {
    id: 'agile',
    icon: Code2,
    label: { pt: 'Metodologias', en: 'Methodologies' },
    skills: ['Scrum', 'Kanban', 'ITIL', 'Agile Metrics', 'Team Leadership'],
    color: 'accent'
  }
]

export default function SkillsHighlight({ locale }: SkillsHighlightProps) {
  const t = useTranslations('home.skillsHighlight')

  return (
    <section className="py-20 lg:py-32 bg-muted/30 border-y border-border" aria-labelledby="skills-highlight-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 id="skills-highlight-heading" className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {skillCategories.map((category, index) => (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
              className="group relative rounded-2xl border border-border bg-card p-6 hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              <div className={`p-3 rounded-xl bg-${category.color}/10 text-${category.color} mb-4`}>
                <category.icon className="h-6 w-6" aria-hidden="true" />
              </div>

              <h3 className="font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {category.label[locale]}
              </h3>

              <ul className="space-y-1.5" role="list" aria-label={`${category.label[locale]} skills`}>
                {category.skills.map((skill) => (
                  <li key={skill} className="text-sm text-muted-foreground flex items-center gap-2 group-hover:text-foreground transition-colors" role="listitem">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50" aria-hidden="true" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mt-12"
        >
          <Link
            href={`/${locale}/skills`}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-border bg-background text-foreground font-semibold text-lg hover:bg-accent hover:border-primary transition-all duration-200"
          >
            {locale === 'pt' ? 'Ver Todas as Habilidades' : 'View All Skills'}
          </Link>
        </motion.div>
      </div>
    </section>
  )
}