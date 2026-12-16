'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Server, Globe, Database, Cpu, Code2, Layers } from 'lucide-react';

interface SkillsHighlightProps {
  locale: 'pt' | 'en';
}

const skillCategories = [
  {
    id: 'backend',
    icon: Server,
    label: { pt: 'Backend', en: 'Backend' },
    skills: ['C#', '.NET', 'ASP.NET Core', 'Node.js', 'TypeScript'],
    color: 'primary',
  },
  {
    id: 'frontend',
    icon: Globe,
    label: { pt: 'Frontend', en: 'Frontend' },
    skills: ['React', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind'],
    color: 'accent',
  },
  {
    id: 'databases',
    icon: Database,
    label: { pt: 'Bancos de Dados', en: 'Databases' },
    skills: ['SQL Server', 'PostgreSQL', 'MySQL', 'Redis', 'MongoDB'],
    color: 'primary',
  },
  {
    id: 'cloud',
    icon: Cpu,
    label: { pt: 'Cloud & DevOps', en: 'Cloud & DevOps' },
    skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'CI/CD'],
    color: 'accent',
  },
  {
    id: 'architecture',
    icon: Layers,
    label: { pt: 'Arquitetura', en: 'Architecture' },
    skills: ['Microservices', 'Clean Arch', 'SOLID', 'TDD', 'Design Patterns'],
    color: 'primary',
  },
  {
    id: 'agile',
    icon: Code2,
    label: { pt: 'Metodologias', en: 'Methodologies' },
    skills: ['Scrum', 'Kanban', 'ITIL', 'Agile Metrics', 'Team Leadership'],
    color: 'accent',
  },
];

export default function SkillsHighlight({ locale }: SkillsHighlightProps) {
  const t = useTranslations('home.skillsHighlight');

  return (
    <section
      className="bg-muted/30 border-border border-y py-20 lg:py-32"
      aria-labelledby="skills-highlight-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 text-center"
        >
          <h2
            id="skills-highlight-heading"
            className="text-foreground mb-4 text-3xl font-bold sm:text-4xl"
          >
            {t('title')}
          </h2>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">{t('subtitle')}</p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6 lg:gap-6">
          {skillCategories.map((category, index) => (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
              className="group border-border bg-card hover:border-primary/50 relative rounded-2xl border p-6 transition-all duration-300 hover:shadow-lg"
            >
              <div className={`rounded-xl p-3 bg-${category.color}/10 text-${category.color} mb-4`}>
                <category.icon className="h-6 w-6" aria-hidden="true" />
              </div>

              <h3 className="text-foreground group-hover:text-primary mb-3 font-semibold transition-colors">
                {category.label[locale]}
              </h3>

              <ul
                className="space-y-1.5"
                role="list"
                aria-label={`${category.label[locale]} skills`}
              >
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-muted-foreground group-hover:text-foreground flex items-center gap-2 text-sm transition-colors"
                    role="listitem"
                  >
                    <span className="bg-primary/50 h-1.5 w-1.5 rounded-full" aria-hidden="true" />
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
          className="mt-12 text-center"
        >
          <Link
            href={`/${locale}/skills`}
            className="border-border bg-background text-foreground hover:bg-accent hover:border-primary inline-flex items-center gap-2 rounded-lg border px-8 py-4 text-lg font-semibold transition-all duration-200"
          >
            {locale === 'pt' ? 'Ver Todas as Habilidades' : 'View All Skills'}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
