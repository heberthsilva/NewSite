export interface ResumeData {
  experience: Array<{
    role: string;
    company: string;
    period: string;
    location: string;
    highlights: string[];
  }>;
  education: Array<{
    degree: string;
    institution: string;
    year: string;
    details?: string;
  }>;
  certifications: string[];
  technicalSkills: Array<{
    name: string;
    skills: string;
  }>;
  languages: Array<{
    name: string;
    level: string;
  }>;
}

export const resumeData: ResumeData = {
  experience: [
    {
      role: 'Senior Software Engineer',
      company: 'NanoCapital',
      period: '2023 - Presente',
      location: 'Remoto',
      highlights: [
        'Liderança técnica no desenvolvimento de plataformas financeiras de alta performance',
        'Arquitetura de microsserviços e otimização de performance',
        'Mentoria de equipe e code review',
      ],
    },
    {
      role: 'FullStack Specialist',
      company: 'Base2',
      period: '2021 - 2023',
      location: 'São Paulo, SP',
      highlights: [
        'Desenvolvimento de soluções full-stack para clientes enterprise',
        'Modernização de aplicações legadas e implementação de CI/CD',
        'Code review e boas práticas de engenharia',
      ],
    },
    {
      role: 'Tech Lead',
      company: 'FCamara',
      period: '2019 - 2021',
      location: 'São Paulo, SP',
      highlights: [
        'Liderança de equipe de desenvolvimento .NET',
        'Arquitetura de sistemas distribuídos e migração para cloud',
        'Adoção de práticas DevOps e cultura de qualidade',
      ],
    },
  ],
  education: [
    {
      degree: 'Pós-graduação em Arquitetura de Software',
      institution: 'FIAP',
      year: '2020',
      details: 'Foco em arquitetura de sistemas distribuídos, microsserviços e cloud computing',
    },
    {
      degree: 'Bacharelado em Sistemas de Informação',
      institution: 'UNIP',
      year: '2010',
      details:
        'Formação base em desenvolvimento de software, banco de dados e engenharia de software',
    },
  ],
  certifications: [
    'Microsoft Certified: Azure Developer Associate',
    'AWS Certified Solutions Architect - Associate',
    'Certified Kubernetes Administrator (CKA)',
    'Professional Scrum Master I (PSM I)',
  ],
  technicalSkills: [
    {
      name: 'Backend',
      skills: 'C#, .NET, .NET Framework, ASP.NET Core, Node.js, TypeScript, Java, PHP',
    },
    {
      name: 'Frontend',
      skills: 'React, React Native, Angular, HTML5, CSS3, JavaScript, Tailwind CSS, Bootstrap',
    },
    {
      name: 'Databases',
      skills: 'SQL Server, PostgreSQL, MySQL, MongoDB, Redis, Entity Framework, Dapper',
    },
    {
      name: 'Cloud & DevOps',
      skills: 'Azure, AWS, Docker, Kubernetes, CI/CD, GitHub Actions, Terraform, Linux',
    },
    {
      name: 'Architecture',
      skills: 'Microservices, Clean Architecture, DDD, SOLID, Event-Driven, CQRS, REST, GraphQL',
    },
  ],
  languages: [
    { name: 'Português', level: 'Nativo' },
    { name: 'Inglês', level: 'Avançado (C1)' },
    { name: 'Espanhol', level: 'Intermediário' },
  ],
};
