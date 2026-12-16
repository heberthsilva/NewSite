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
          className="mb-16 text-center"
        >
          <h2
            id="featured-projects-heading"
            className="text-foreground mb-4 text-3xl font-bold sm:text-4xl"
          >
            {t('title')}
          </h2>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">{t('subtitle')}</p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
              className="group border-border bg-card hover:border-primary/50 relative rounded-2xl border p-6 transition-all duration-300 hover:shadow-xl"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div className="bg-primary/10 text-primary rounded-lg p-2">
                  {(() => {
                    const Icon = categoryIcons[project.category];
                    return <Icon className="h-5 w-5" aria-hidden="true" />;
                  })()}
                </div>
                <span className="bg-accent/10 text-accent rounded-full px-2 py-1 text-xs font-medium whitespace-nowrap">
                  {categoryLabels[project.category][locale]}
                </span>
              </div>

              <h3 className="text-foreground group-hover:text-primary mb-3 text-xl font-semibold transition-colors">
                {project.title}
              </h3>

              <p className="text-muted-foreground mb-4 line-clamp-3 text-sm leading-relaxed">
                {project.description}
              </p>

              <div className="mb-6 flex flex-wrap gap-2" role="list" aria-label="Technologies used">
                {project.tech.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="bg-muted text-muted-foreground border-border rounded border px-2.5 py-1 text-xs font-medium"
                    role="listitem"
                  >
                    {tech}
                  </span>
                ))}
                {project.tech.length > 5 && (
                  <span className="bg-muted text-muted-foreground border-border rounded border px-2.5 py-1 text-xs font-medium">
                    +{project.tech.length - 5}
                  </span>
                )}
              </div>

              <div className="border-border flex items-center gap-4 border-t pt-4">
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary flex items-center gap-2 text-sm font-medium transition-colors"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </Link>
                <Link
                  href={`/${locale}/projects`}
                  className="text-muted-foreground hover:text-primary flex items-center gap-2 text-sm font-medium transition-colors"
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
          className="mt-12 text-center"
        >
          <Link
            href={`/${locale}/projects`}
            className="border-border bg-background text-foreground hover:bg-accent hover:border-primary inline-flex items-center gap-2 rounded-lg border px-8 py-4 text-lg font-semibold transition-all duration-200"
          >
            {t('viewAll')}
            <ExternalLink className="h-5 w-5" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
