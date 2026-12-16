'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Github, ExternalLink, Code2, Server, Globe, Database } from 'lucide-react';

interface FeaturedProjectsProps {
  locale: 'pt' | 'en';
}

const categoryIcons: Record<string, typeof Code2> = {
  backend: Server,
  frontend: Globe,
  fullstack: Code2,
  devops: Database,
  study: Code2,
};

const categoryLabels: Record<string, { pt: string; en: string }> = {
  backend: { pt: 'Backend', en: 'Backend' },
  frontend: { pt: 'Frontend', en: 'Frontend' },
  fullstack: { pt: 'FullStack', en: 'FullStack' },
  devops: { pt: 'DevOps', en: 'DevOps' },
  study: { pt: 'Estudos', en: 'Studies' },
};

export default function FeaturedProjects({ locale }: FeaturedProjectsProps) {
  const t = useTranslations('home.featuredProjects');

  const projects = [
    {
      id: 'crud-cep-csharp',
      title: 'CRUD CEP C#',
      description:
        'CRUD Imobiliário com busca por CEP integrado a APIs externas. Sistema completo de gestão de imóveis.',
      tech: ['C#', '.NET', 'ViaCEP API', 'SQL Server', 'Entity Framework'],
      category: 'backend',
      github: 'https://github.com/heberthsilva/CRUD_CEP_CSharp',
      featured: true,
    },
    {
      id: 'sptrans-service',
      title: 'SPTRANS Service',
      description:
        'Microserviço para integração com a API da SPTRANS. Gerencia consumo de endpoints, validação e sincronização.',
      tech: ['C#', '.NET 6', 'PostgreSQL', 'Docker', 'RabbitMQ', 'Redis'],
      category: 'backend',
      github: 'https://github.com/heberthsilva/sptrans-service',
      featured: true,
    },
    {
      id: 'servico-confirma-recarga',
      title: 'Confirma Recarga SPTRANS',
      description:
        'Serviço de background para confirmação de recargas. Processa filas, verifica status e atualiza banco de dados.',
      tech: ['C#', '.NET', 'SPTRANS API', 'Background Services', 'PostgreSQL', 'RabbitMQ'],
      category: 'backend',
      github: 'https://github.com/heberthsilva/ServicoConfirmaRecargaSpTrans',
      featured: true,
    },
  ];

  return (
    <section className="py-20 lg:py-32" aria-labelledby="featured-projects-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2
            id="featured-projects-heading"
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
          >
            {t('title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t('subtitle')}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
              className="group relative rounded-2xl border border-border bg-card p-6 hover:border-primary/50 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  {(() => {
                    const Icon = categoryIcons[project.category];
                    return <Icon className="h-5 w-5" aria-hidden="true" />;
                  })()}
                </div>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-accent/10 text-accent whitespace-nowrap">
                  {categoryLabels[project.category][locale]}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6" role="list" aria-label="Technologies used">
                {project.tech.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-medium rounded bg-muted text-muted-foreground border border-border"
                    role="listitem"
                  >
                    {tech}
                  </span>
                ))}
                {project.tech.length > 5 && (
                  <span className="px-2.5 py-1 text-xs font-medium rounded bg-muted text-muted-foreground border border-border">
                    +{project.tech.length - 5}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-border">
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </Link>
                <Link
                  href={`/${locale}/projects`}
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{t('viewAll')}</span>
                </Link>
              </div>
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
            href={`/${locale}/projects`}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-border bg-background text-foreground font-semibold text-lg hover:bg-accent hover:border-primary transition-all duration-200"
          >
            {t('viewAll')}
            <ExternalLink className="h-5 w-5" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
