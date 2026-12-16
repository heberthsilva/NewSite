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
        className="from-primary/5 bg-gradient-to-b to-transparent py-16 lg:py-24"
        aria-labelledby="projects-hero-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mx-auto max-w-3xl text-center"
          >
            <h1
              id="projects-hero-heading"
              className="text-foreground mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              {t('hero.title')}
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed sm:text-xl">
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
            className="mb-12 flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Project filters"
          >
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  activeFilter === filter.id
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-card text-muted-foreground hover:bg-accent hover:text-foreground border-border border'
                }`}
                aria-pressed={activeFilter === filter.id}
              >
                {filter.label[locale]}
              </button>
            ))}
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8" role="list">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={`${project.id}-${activeFilter}`}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -30, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
                  className="group border-border bg-card hover:border-primary/50 relative flex flex-col rounded-2xl border p-6 transition-all duration-300 hover:shadow-xl"
                  role="listitem"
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

                  <p className="text-muted-foreground mb-4 flex-1 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div
                    className="mb-6 flex flex-wrap gap-2"
                    role="list"
                    aria-label="Technologies used"
                  >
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
                    {project.demo && (
                      <Link
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary flex items-center gap-2 text-sm font-medium transition-colors"
                        aria-label={`View ${project.title} demo`}
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>{locale === 'pt' ? 'Demo' : 'Demo'}</span>
                      </Link>
                    )}
                    <span className="text-muted-foreground/60 text-sm">{project.year}</span>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="col-span-full py-16 text-center"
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
