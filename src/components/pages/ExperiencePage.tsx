'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Building2, MapPin, Calendar, Code2, CheckCircle2 } from 'lucide-react'

interface ExperiencePageProps {
  locale: 'pt' | 'en'
}

const timelineData = [
  {
    id: 'nanocapital',
    company: 'NanoCapital',
    role: { pt: 'Engenheiro de Software Sênior', en: 'Senior Software Engineer' },
    period: 'Jan 2024 — Present',
    location: 'Belo Horizonte, MG (Remote)',
    type: 'full-time',
    description: {
      pt: 'Liderança técnica em projetos de modernização de sistemas legados, arquitetura de microsserviços, mentoria de desenvolvedores e implementação de pipelines CI/CD.',
      en: 'Technical leadership in legacy system modernization projects, microservices architecture, developer mentoring, and CI/CD pipeline implementation.'
    },
    achievements: {
      pt: [
        'Migração de monolito .NET Framework para .NET 8 + microsserviços',
        'Implementação de observabilidade com OpenTelemetry, Prometheus e Grafana',
        'Redução de 60% no tempo de deploy com novos pipelines GitHub Actions',
        'Mentoria de 5 desenvolvedores júnior/pleno'
      ],
      en: [
        'Migration from .NET Framework monolith to .NET 8 + microservices',
        'Observability implementation with OpenTelemetry, Prometheus, and Grafana',
        '60% reduction in deploy time with new GitHub Actions pipelines',
        'Mentoring of 5 junior/mid-level developers'
      ]
    },
    tech: ['C#', '.NET 8', 'Docker', 'Kubernetes', 'AWS', 'Azure', 'GitHub Actions', 'PostgreSQL', 'RabbitMQ']
  },
  {
    id: 'base2',
    company: 'Base2 Tecnologia',
    role: { pt: 'Especialista FullStack', en: 'FullStack Specialist' },
    period: 'Sep 2022 — Oct 2023',
    location: 'Belo Horizonte, MG',
    type: 'full-time',
    description: {
      pt: 'Desenvolvimento e manutenção de sistemas para o setor público (SPTRANS), integração com APIs governamentais, otimização de performance e modernização de stack.',
      en: 'Development and maintenance of public sector systems (SPTRANS), integration with government APIs, performance optimization, and stack modernization.'
    },
    achievements: {
      pt: [
        'Desenvolvimento de 4 microsserviços para integração SPTRANS',
        'Otimização de queries reduzindo tempo de resposta em 70%',
        'Implementação de testes automatizados (cobertura 85%+)',
        'Migração de banco Oracle para PostgreSQL'
      ],
      en: [
        'Development of 4 microservices for SPTRANS integration',
        'Query optimization reducing response time by 70%',
        'Automated test implementation (85%+ coverage)',
        'Oracle to PostgreSQL migration'
      ]
    },
    tech: ['C#', '.NET 6', 'PostgreSQL', 'Docker', 'RabbitMQ', 'SPTRANS API', 'xUnit', 'Redis']
  },
  {
    id: 'direcional',
    company: 'Direcional Engenharia',
    role: { pt: 'Analista de Sistemas Sênior / .NET Developer Sênior', en: 'Senior Systems Analyst / Senior .NET Developer' },
    period: 'Oct 2021 — May 2022',
    location: 'Belo Horizonte, MG',
    type: 'full-time',
    description: {
      pt: 'Desenvolvimento de sistemas ERP para construção civil, integração com RM, MASTERMAQ, gestão de folha de pagamento, módulos financeiro e fiscal.',
      en: 'ERP system development for civil construction, integration with RM, MASTERMAQ, payroll management, financial and fiscal modules.'
    },
    achievements: {
      pt: [
        'Refatoração do módulo de folha de pagamento (redução 40% bugs)',
        'Integração com eSocial e EFD-Reinf',
        'Implementação de relatórios gerenciais com Power BI',
        'Liderança técnica de equipe de 4 desenvolvedores'
      ],
      en: [
        'Payroll module refactoring (40% bug reduction)',
        'eSocial and EFD-Reinf integration',
        'Management reports implementation with Power BI',
        'Technical leadership of 4-developer team'
      ]
    },
    tech: ['C#', '.NET Framework 4.8', 'SQL Server', 'RM', 'MASTERMAQ', 'Power BI', 'TFS']
  },
  {
    id: 'bee-it',
    company: 'Bee IT - Sistemas de Saúde',
    role: { pt: '.NET Developer', en: '.NET Developer' },
    period: 'Jun 2021 — Nov 2021',
    location: 'Belo Horizonte, MG',
    type: 'full-time',
    description: {
      pt: 'Desenvolvimento de sistemas hospitalares, prontuário eletrônico, gestão de leitos, integração com equipamentos médicos e padrões HL7.',
      en: 'Hospital system development, electronic health records, bed management, medical equipment integration, and HL7 standards.'
    },
    achievements: {
      pt: [
        'Desenvolvimento de módulo de agendamento cirúrgico',
        'Integração HL7 com equipamentos de monitoramento',
        'Otimização de performance em consultas complexas'
      ],
      en: [
        'Surgical scheduling module development',
        'HL7 integration with patient monitoring equipment',
        'Performance optimization in complex queries'
      ]
    },
    tech: ['C#', '.NET Core 3.1', 'SQL Server', 'HL7', 'Entity Framework Core']
  }
]

export default function ExperiencePage({ locale }: ExperiencePageProps) {
  const t = useTranslations('experience')

  return (
    <div className="min-h-screen pt-16">
      <section className="py-16 lg:py-24 bg-gradient-to-b from-primary/5 to-transparent" aria-labelledby="experience-hero-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 id="experience-hero-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {t('hero.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24" aria-labelledby="experience-timeline-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="experience-timeline-heading" className="sr-only">
            {t('hero.title')}
          </h2>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" aria-hidden="true" />
            
            <div className="space-y-16">
              {timelineData.map((job, index) => (
                <motion.article
                  key={job.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                  className="relative pl-20"
                >
                  <div className="absolute left-0 top-2">
                    <div className="w-4 h-4 rounded-full bg-primary border-4 border-background z-10" aria-hidden="true" />
                    <div className="absolute left-1.5 -top-2 w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                      <Building2 className="h-4 w-4 text-primary" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="bg-card border border-border rounded-2xl p-6 lg:p-8 hover:border-primary/50 hover:shadow-xl transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground">{job.company}</h3>
                        <p className="text-primary font-semibold mt-1">{job.role[locale]}</p>
                      </div>
                      <div className="flex items-center gap-6 text-sm text-muted-foreground flex-wrap">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" aria-hidden="true" />
                          {job.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" aria-hidden="true" />
                          {job.location}
                        </span>
                        <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                          {job.type === 'full-time' ? (locale === 'pt' ? 'CLT' : 'Full-time') : job.type}
                        </span>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {job.description[locale]}
                    </p>

                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-green-500" aria-hidden="true" />
                        {locale === 'pt' ? 'Principais Realizações' : 'Key Achievements'}
                      </h4>
                      <ul className="space-y-2" role="list">
                        {job.achievements[locale].map((achievement, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-muted-foreground" role="listitem">
                            <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2" role="list" aria-label="Technologies used">
                      {job.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-sm font-medium rounded bg-muted text-muted-foreground border border-border"
                          role="listitem"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}