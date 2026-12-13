'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Server, Globe, Database, Cpu, Layers, Code2, BookOpen } from 'lucide-react'

interface SkillsPageProps {
  locale: 'pt' | 'en'
}

const skillCategories = [
  {
    id: 'backend',
    icon: Server,
    label: { pt: 'Backend', en: 'Backend' },
    color: 'primary',
    skills: [
      { name: 'C#', level: 95, years: '10+' },
      { name: '.NET / .NET Framework', level: 95, years: '10+' },
      { name: 'ASP.NET Core', level: 90, years: '8+' },
      { name: 'Node.js', level: 75, years: '5+' },
      { name: 'NEST JS', level: 60, years: '2+' },
      { name: 'TypeScript', level: 80, years: '4+' },
      { name: 'Java', level: 50, years: '3+' },
      { name: 'PHP', level: 55, years: '3+' },
      { name: 'Entity Framework', level: 85, years: '7+' },
      { name: 'RESTful APIs / Swagger', level: 90, years: '7+' }
    ]
  },
  {
    id: 'frontend',
    icon: Globe,
    label: { pt: 'Frontend', en: 'Frontend' },
    color: 'accent',
    skills: [
      { name: 'HTML5', level: 90, years: '12+' },
      { name: 'CSS3', level: 90, years: '12+' },
      { name: 'JavaScript', level: 85, years: '10+' },
      { name: 'React', level: 65, years: '3+' },
      { name: 'React Native', level: 55, years: '2+' },
      { name: 'Angular (9+)', level: 50, years: '3+' },
      { name: 'Bootstrap', level: 80, years: '8+' },
      { name: 'Tailwind CSS', level: 70, years: '2+' }
    ]
  },
  {
    id: 'databases',
    icon: Database,
    label: { pt: 'Bancos de Dados', en: 'Databases' },
    color: 'primary',
    skills: [
      { name: 'MySQL', level: 90, years: '10+' },
      { name: 'SQL Server / T-SQL', level: 90, years: '10+' },
      { name: 'Oracle', level: 70, years: '5+' },
      { name: 'PostgreSQL', level: 75, years: '4+' },
      { name: 'MariaDB', level: 60, years: '3+' },
      { name: 'MongoDB', level: 55, years: '3+' }
    ]
  },
  {
    id: 'cloud-devops',
    icon: Cpu,
    label: { pt: 'Cloud & DevOps', en: 'Cloud & DevOps' },
    color: 'accent',
    skills: [
      { name: 'AWS', level: 75, years: '4+' },
      { name: 'Azure', level: 75, years: '4+' },
      { name: 'Docker', level: 65, years: '3+' },
      { name: 'Kubernetes', level: 55, years: '2+' },
      { name: 'CI/CD (GitHub Actions, Azure DevOps)', level: 80, years: '5+' },
      { name: 'Git / GitLab', level: 90, years: '10+' }
    ]
  },
  {
    id: 'methodologies',
    icon: Layers,
    label: { pt: 'Metodologias & Práticas', en: 'Methodologies & Practices' },
    color: 'primary',
    skills: [
      { name: 'Scrum', level: 90, years: '8+' },
      { name: 'Kanban', level: 90, years: '8+' },
      { name: 'ITIL', level: 80, years: '5+' },
      { name: 'SOLID Principles', level: 90, years: '8+' },
      { name: 'Design Patterns', level: 85, years: '7+' },
      { name: 'TDD / Testes Unitários', level: 75, years: '5+' },
      { name: 'Clean Architecture', level: 80, years: '5+' },
      { name: 'Microservices', level: 70, years: '4+' }
    ]
  },
  {
    id: 'tools',
    icon: Code2,
    label: { pt: 'Ferramentas & Outros', en: 'Tools & Others' },
    color: 'accent',
    skills: [
      { name: 'Jira', level: 85, years: '8+' },
      { name: 'Figma', level: 60, years: '2+' },
      { name: 'Photoshop / Illustrator', level: 50, years: '3+' },
      { name: 'Linux', level: 70, years: '5+' },
      { name: 'Arduino / IoT', level: 40, years: '2+' }
    ]
  }
]

function getProficiencyLabel(level: number, locale: 'pt' | 'en') {
  if (level >= 91) return locale === 'pt' ? 'Especialista' : 'Expert'
  if (level >= 71) return locale === 'pt' ? 'Avançado' : 'Advanced'
  if (level >= 51) return locale === 'pt' ? 'Intermediário' : 'Intermediate'
  if (level >= 31) return locale === 'pt' ? 'Básico' : 'Basic'
  return locale === 'pt' ? 'Iniciante' : 'Beginner'
}

function getProficiencyColor(level: number) {
  if (level >= 91) return 'text-purple-500'
  if (level >= 71) return 'text-blue-500'
  if (level >= 51) return 'text-green-500'
  if (level >= 31) return 'text-yellow-500'
  return 'text-gray-500'
}

export default function SkillsPage({ locale }: SkillsPageProps) {
  const t = useTranslations('skills')

  return (
    <div className="min-h-screen pt-16">
      <section className="py-16 lg:py-24 bg-gradient-to-b from-primary/5 to-transparent" aria-labelledby="skills-hero-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 id="skills-hero-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {t('hero.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24" aria-labelledby="skills-categories-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-16"
          >
            {skillCategories.map((category, catIndex) => (
              <motion.section
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: catIndex * 0.1, ease: 'easeOut' }}
                className="rounded-2xl border border-border bg-card p-6 lg:p-8"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className={`p-4 rounded-xl bg-${category.color}/10 text-${category.color}`}>
                    <category.icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">{category.label[locale]}</h2>
                    <p className="text-muted-foreground mt-1">
                      {category.skills.length} {locale === 'pt' ? 'tecnologias' : 'technologies'}
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.article
                      key={skill.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.4, delay: catIndex * 0.1 + skillIndex * 0.03, ease: 'easeOut' }}
                      className="group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-foreground">{skill.name}</span>
                        <span className={`text-sm font-semibold ${getProficiencyColor(skill.level)}`}>
                          {getProficiencyLabel(skill.level, locale)}
                        </span>
                      </div>
                      <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, margin: '-50px' }}
                          transition={{ duration: 1, delay: catIndex * 0.1 + skillIndex * 0.03 + 0.3, ease: 'easeOut' }}
                          className={`h-full rounded-full bg-gradient-to-r from-${category.color}-500 to-${category.color}-400`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-muted-foreground">
                          {locale === 'pt' ? 'Anos de experiência' : 'Years of experience'}: {skill.years}
                        </span>
                        <span className="text-xs font-mono text-muted-foreground/60">{skill.level}%</span>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </motion.section>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="mt-16 p-8 rounded-2xl border border-border bg-muted/50"
          >
            <h3 className="text-xl font-semibold text-foreground mb-4 text-center">
              {t('proficiencyScale.title' as string) || (locale === 'pt' ? 'Escala de Proficiência' : 'Proficiency Scale')}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
              {[
                { range: '91-100%', label: locale === 'pt' ? 'Especialista' : 'Expert', color: 'bg-purple-500' },
                { range: '71-90%', label: locale === 'pt' ? 'Avançado' : 'Advanced', color: 'bg-blue-500' },
                { range: '51-70%', label: locale === 'pt' ? 'Intermediário' : 'Intermediate', color: 'bg-green-500' },
                { range: '31-50%', label: locale === 'pt' ? 'Básico' : 'Basic', color: 'bg-yellow-500' },
                { range: '0-30%', label: locale === 'pt' ? 'Iniciante' : 'Beginner', color: 'bg-gray-500' }
              ].map((item, index) => (
                <div key={index} className="p-4 rounded-lg bg-card border border-border">
                  <div className={`w-full h-2 rounded-full ${item.color} mb-2`} />
                  <span className="text-sm font-medium text-foreground">{item.label}</span>
                  <span className="text-xs text-muted-foreground block mt-1">{item.range}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}