'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Github, ExternalLink, Code2, Server, Globe, Database, BookOpen } from 'lucide-react';

interface ProjectsPageProps {
  locale: 'pt' | 'en';
}

const categoryIcons: Record<string, typeof Code2> = {
  backend: Server,
  frontend: Globe,
  fullstack: Code2,
  devops: Database,
  study: BookOpen,
};

const categoryLabels: Record<string, { pt: string; en: string }> = {
  backend: { pt: 'Backend', en: 'Backend' },
  frontend: { pt: 'Frontend', en: 'Frontend' },
  fullstack: { pt: 'FullStack', en: 'FullStack' },
  devops: { pt: 'DevOps', en: 'DevOps' },
  study: { pt: 'Estudos', en: 'Studies' },
};

const filters = [
  { id: 'all', label: { pt: 'Todos', en: 'All' } },
  { id: 'backend', label: { pt: 'Backend', en: 'Backend' } },
  { id: 'frontend', label: { pt: 'Frontend', en: 'Frontend' } },
  { id: 'fullstack', label: { pt: 'FullStack', en: 'FullStack' } },
  { id: 'devops', label: { pt: 'DevOps', en: 'DevOps' } },
  { id: 'study', label: { pt: 'Estudos', en: 'Studies' } },
];

const projects = [
  {
    id: 'crud-cep-csharp',
    title: 'CRUD CEP C#',
    description:
      'CRUD Imobiliário com busca por CEP integrado a APIs externas. Sistema completo de gestão de imóveis com validação de endereços via ViaCEP.',
    longDescription:
      'Aplicação desktop/web para gestão imobiliária com integração à API ViaCEP para preenchimento automático de endereços. Inclui CRUD completo de imóveis, validação de dados, interface responsiva e relatórios.',
    tech: ['C#', '.NET', 'ViaCEP API', 'SQL Server', 'Entity Framework'],
    category: 'backend',
    github: 'https://github.com/heberthsilva/CRUD_CEP_CSharp',
    demo: null,
    featured: true,
    year: '2023',
  },
  {
    id: 'sptrans-service',
    title: 'SPTRANS Service',
    description:
      'Serviço responsável por consumir endpoints da SPTRANS e gerenciar pedidos (CRUD SPTRANS). Integração com sistema de bilhetagem eletrônica de São Paulo.',
    longDescription:
      'Microserviço para integração com a API da SPTRANS (São Paulo Transporte). Gerencia consumo de endpoints, validação de pedidos, sincronização de status e tratamento de erros. Implementa retry policies, circuit breaker e logging estruturado.',
    tech: ['C#', '.NET', 'SPTRANS API', 'REST', 'Docker', 'SQL Server'],
    category: 'backend',
    github: 'https://github.com/heberthsilva/sptrans-service',
    demo: null,
    featured: true,
    year: '2023',
  },
  {
    id: 'servico-confirma-recarga',
    title: 'Confirma Recarga SPTRANS',
    description:
      'Serviço responsável por verificar pedidos gerados no sistema da SPTRANS e atualizar base de dados com os novos status.',
    longDescription:
      'Serviço de background para confirmação de recargas no sistema SPTRANS. Processa filas de pedidos, verifica status junto à API, atualiza banco de dados local e notifica sistemas dependentes. Implementa idempotência e monitoramento de saúde.',
    tech: ['C#', '.NET', 'SPTRANS API', 'Background Services', 'PostgreSQL', 'RabbitMQ'],
    category: 'backend',
    github: 'https://github.com/heberthsilva/ServicoConfirmaRecargaSpTrans',
    demo: null,
    featured: true,
    year: '2023',
  },
  {
    id: 'sptrans-api',
    title: 'SPTRANS API',
    description:
      'API para integração com sistema de bilhetagem eletrônica SPTRANS. Endpoints para consulta de linhas, itinerários e status de cartões.',
    longDescription:
      'Wrapper API sobre os endpoints oficiais da SPTRANS, fornecendo interface simplificada, cache inteligente, rate limiting e documentação Swagger. Facilita integração de terceiros com o sistema de transporte público de SP.',
    tech: ['C#', 'ASP.NET Core', 'Swagger', 'Redis', 'Docker'],
    category: 'backend',
    github: 'https://github.com/heberthsilva/SPTRANS-API',
    demo: null,
    featured: false,
    year: '2022',
  },
  {
    id: 'dio-python-django',
    title: 'Python & Django Studies',
    description:
      'Repositório de estudos sobre Python e Django. Exercícios, projetos práticos e anotações do curso da DIO.',
    longDescription:
      'Coleção de projetos de estudo cobrindo fundamentos de Python, Django ORM, Django REST Framework, autenticação, testes, deploy e boas práticas. Serve como referência pessoal e portfólio de aprendizado contínuo.',
    tech: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'Docker'],
    category: 'study',
    github: 'https://github.com/heberthsilva/DIO---Desenvolvimento-Web-com-Python-e-Django',
    demo: null,
    featured: false,
    year: '2022',
  },
];

export default function ProjectsPage({ locale }: ProjectsPageProps) {
  const t = useTranslations('projects');
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects =
    activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="min-h-screen pt-16">
      <section
        className="py-16 lg:py-24 bg-gradient-to-b from-primary/5 to-transparent"
        aria-labelledby="projects-hero-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1
              id="projects-hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6"
            >
              {t('hero.title')}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {t('hero.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24" aria-labelledby="projects-filter-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="flex flex-wrap justify-center gap-2 mb-12"
            role="group"
            aria-label="Project filters"
          >
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeFilter === filter.id
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-card text-muted-foreground hover:bg-accent hover:text-foreground border border-border'
                }`}
                aria-pressed={activeFilter === filter.id}
              >
                {filter.label[locale]}
              </button>
            ))}
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" role="list">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={`${project.id}-${activeFilter}`}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
                  className="group relative rounded-2xl border border-border bg-card p-6 hover:border-primary/50 hover:shadow-xl transition-all duration-300 flex flex-col"
                  role="listitem"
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

                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>

                  <div
                    className="flex flex-wrap gap-2 mb-6"
                    role="list"
                    aria-label="Technologies used"
                  >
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
                    {project.demo && (
                      <Link
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                        aria-label={`View ${project.title} demo`}
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>{locale === 'pt' ? 'Demo' : 'Demo'}</span>
                      </Link>
                    )}
                    <span className="text-sm text-muted-foreground/60">{project.year}</span>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16 col-span-full"
            >
              <p className="text-muted-foreground">
                {locale === 'pt'
                  ? 'Nenhum projeto encontrado para este filtro.'
                  : 'No projects found for this filter.'}
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
