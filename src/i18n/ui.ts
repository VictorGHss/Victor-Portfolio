import type { Locale } from './config';

export interface NavItem {
  key: 'home' | 'projects' | 'experience' | 'skills' | 'about' | 'services' | 'contact';
  label: string;
  slug: string;
  code: string;
}

export interface UiDictionary {
  brandTagline: string;
  skipToContent: string;
  nav: NavItem[];
  controls: {
    languageLabel: string;
    menuOpen: string;
    menuClose: string;
  };
  home: {
    kicker: string;
    headlineLine1: string;
    headlineLine2: string;
    headlineAccent: string;
    summary: string;
    specializationLabel: string;
    specializationText: string;
    primaryCta: string;
    resumeCta: string;
    featuredTitle: string;
    featuredSubtitle: string;
    viewCaseStudy: string;
    allProjectsCta: string;
    otherProjectsTitle: string;
    inDevTitle: string;
    trajectoryTitle: string;
    trajectorySubtitle: string;
    trajectoryCta: string;
    skillsTitle: string;
    skillsSubtitle: string;
    skillsCta: string;
    contactTitle: string;
    contactSubtitle: string;
    contactCta: string;
  };
  projects: {
    pageTitle: string;
    pageSubtitle: string;
    introNote: string;
    statusLabels: {
      'concluded-operation': string;
      collaborative: string;
      completed: string;
      'in-development': string;
      'concept-planning': string;
    };
    flagshipBadge: string;
    secondaryBadge: string;
    problemLabel: string;
    solutionLabel: string;
    roleLabel: string;
    stackLabel: string;
    conceptScopeLabel: string;
    metricsLabel: string;
    featuresLabel: string;
    differentiatorsLabel: string;
    visualIdentityLabel: string;
    visionModulesLabel: string;
    initialCoreLabel: string;
    futureExpansionLabel: string;
    architectureLabel: string;
    roadmapLabel: string;
    implementedLabel: string;
    inProgressLabel: string;
    plannedLabel: string;
    screenshotsLabel: string;
    zoomHint: string;
    closeLightbox: string;
    publicShowcaseLabel: string;
    privateNoteLabel: string;
    backToProjects: string;
  };
  experience: {
    pageTitle: string;
    pageSubtitle: string;
    highlightsLabel: string;
    educationTitle: string;
  };
  skills: {
    pageTitle: string;
    pageSubtitle: string;
    primaryTier: string;
    secondaryTier: string;
  };
  services: {
    pageTitle: string;
    pageSubtitle: string;
    scopeNote: string;
    ctaLabel: string;
  };
  about: {
    pageTitle: string;
    pageSubtitle: string;
    bioTitle: string;
    bioText: string;
    educationTitle: string;
    coursesTitle: string;
    languagesTitle: string;
  };
  contact: {
    pageTitle: string;
    pageSubtitle: string;
    directChannels: string;
    emailLabel: string;
    copyEmail: string;
    copiedEmail: string;
    githubLabel: string;
    linkedinLabel: string;
    resumeTitle: string;
    resumeDownload: string;
    resumeAltNote: string;
    availabilityTitle: string;
    availabilityText: string;
  };
  footer: {
    note: string;
    rights: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    backHome: string;
  };
}

export const UI: Record<Locale, UiDictionary> = {
  'pt-br': {
    brandTagline: 'Backend Java · React · Automações',
    skipToContent: 'Ir para o conteúdo principal',
    nav: [
      { key: 'home', label: 'Início', slug: '', code: '01' },
      { key: 'projects', label: 'Projetos', slug: 'projects', code: '02' },
      { key: 'experience', label: 'Experiência', slug: 'experience', code: '03' },
      { key: 'skills', label: 'Stack', slug: 'skills', code: '04' },
      { key: 'about', label: 'Sobre', slug: 'about', code: '05' },
      { key: 'services', label: 'Serviços', slug: 'services', code: '06' },
      { key: 'contact', label: 'Contato', slug: 'contact', code: '07' },
    ],
    controls: {
      languageLabel: 'Idioma',
      menuOpen: 'Abrir menu',
      menuClose: 'Fechar menu',
    },
    home: {
      kicker: 'Victor Gabriel · Backend & Full Stack',
      headlineLine1: 'Comecei no suporte de TI,',
      headlineLine2: 'hoje escrevo os sistemas',
      headlineAccent: 'que tiram o trabalho manual.',
      summary:
        'Sou o Victor, tenho 21 anos e estudo Análise e Desenvolvimento de Sistemas na UTFPR. Trabalho principalmente com Java e Spring Boot no backend e com React e TypeScript no frontend. Também uso IA para prototipar e automatizar mais rápido, sem deixar de lado testes e arquitetura. Os projetos de que mais gosto são os que nascem de um problema real do trabalho.',
      specializationLabel: 'Resumo',
      specializationText:
        'Java 21, Spring Boot, React, TypeScript, APIs REST, webhooks, integrações com WhatsApp/ERPs, PostgreSQL, Docker e automações com IA.',
      primaryCta: 'Ver o projeto principal',
      resumeCta: 'Baixar currículo (PDF)',
      featuredTitle: 'Projeto em destaque',
      featuredSubtitle:
        'Um sistema que fiz do zero e que juntava confirmações de agendamento no WhatsApp, acesso por QR Code nas catracas, conciliação financeira e chamados de TI. Rodou por cerca de 3 meses em uso real e já foi encerrado.',
      viewCaseStudy: 'Ver detalhes',
      allProjectsCta: 'Ver todos os 7 projetos',
      otherProjectsTitle: 'Outros projetos concluídos',
      inDevTitle: 'Em desenvolvimento e planejamento',
      trajectoryTitle: 'Experiência e base técnica',
      trajectorySubtitle:
        'Comecei no suporte e na infraestrutura de TI. De tanto ver as mesmas tarefas manuais se repetirem todo dia, passei a criar sistemas para resolver isso.',
      trajectoryCta: 'Ver experiência completa',
      skillsTitle: 'Stack principal',
      skillsSubtitle:
        'O que eu uso no dia a dia: Java e bancos relacionais no backend, React no frontend, Docker e IA como ferramenta de apoio.',
      skillsCta: 'Ver stack completa',
      contactTitle: 'Vamos conversar?',
      contactSubtitle:
        'Estou buscando vaga de Desenvolvedor Backend Júnior ou Full Stack Júnior (Java, Spring Boot, React, TypeScript). Também aceito projetos sob medida.',
      contactCta: 'Entrar em contato',
    },
    projects: {
      pageTitle: 'Projetos',
      pageSubtitle:
        'Sistemas que nasceram de problemas reais do meu trabalho, projetos meus em andamento e ideias que ainda estão no papel.',
      introNote:
        'Tem três tipos de projeto aqui: sistemas que fiz para resolver demandas reais de TI, projetos autorais que estou desenvolvendo no GitHub e conceitos que ainda estão só em planejamento.',
      statusLabels: {
        'concluded-operation': 'Ciclo encerrado · ~3 meses em operação real',
        collaborative: 'Projeto colaborativo',
        completed: 'Concluído',
        'in-development': 'Em desenvolvimento',
        'concept-planning': 'Em concepção e planejamento',
      },
      flagshipBadge: 'Destaque',
      secondaryBadge: 'Web & Edge',
      problemLabel: 'O problema',
      solutionLabel: 'A solução',
      roleLabel: 'O que eu fiz',
      stackLabel: 'Tecnologias',
      conceptScopeLabel: 'Pilares e domínio',
      metricsLabel: 'Resultados',
      featuresLabel: 'Principais recursos',
      differentiatorsLabel: 'Diferenciais',
      visualIdentityLabel: 'Identidade visual',
      visionModulesLabel: 'Escopo planejado',
      initialCoreLabel: 'Núcleo Inicial Planejado',
      futureExpansionLabel: 'Expansão Futura',
      architectureLabel: 'Arquitetura',
      roadmapLabel: 'Estágio Atual',
      implementedLabel: 'Implementado',
      inProgressLabel: 'Em andamento',
      plannedLabel: 'Próximos passos',
      screenshotsLabel: 'Telas do sistema',
      zoomHint: 'Ampliar',
      closeLightbox: 'Fechar',
      publicShowcaseLabel: 'Ver showcase no GitHub',
      privateNoteLabel: 'O código-fonte principal é privado; o showcase público no GitHub reúne arquitetura, diagramas, OpenAPI e amostras de código.',
      backToProjects: 'Voltar para projetos',
    },
    experience: {
      pageTitle: 'Experiência',
      pageSubtitle:
        'Do suporte técnico e da infraestrutura até o desenvolvimento de sistemas.',
      highlightsLabel: 'Entregas e rotina',
      educationTitle: 'Formação',
    },
    skills: {
      pageTitle: 'Stack e ferramentas',
      pageSubtitle:
        'Linguagens, frameworks, bancos de dados, infraestrutura e como eu uso IA nos projetos.',
      primaryTier: 'Stack principal',
      secondaryTier: 'Outras tecnologias usadas nos projetos',
    },
    services: {
      pageTitle: 'Serviços',
      pageSubtitle:
        'Posso ajudar com sistemas sob medida, integração entre sistemas e automações.',
      scopeNote:
        'Me conta qual é a sua demanda, ou onde o trabalho manual está pesando, e a gente pensa numa solução simples de manter.',
      ctaLabel: 'Conversar sobre um projeto',
    },
    about: {
      pageTitle: 'Sobre mim',
      pageSubtitle:
        '21 anos, de Ponta Grossa (PR). Estudo ADS na UTFPR e trabalho com backend, full stack e automação.',
      bioTitle: 'Como cheguei aqui',
      bioText:
        'Minha formação técnica começou cedo, em Informática pelo SENAI, e depois passou por Administração e Logística. Isso me ajuda a entender como o negócio funciona antes de escrever código. No mercado, comecei como estagiário de TI, no suporte N1/N2, em redes e na manutenção de máquinas. Vendo as mesmas tarefas manuais se repetirem todo dia, comecei a criar ferramentas para automatizar: primeiro um portal simples de chamados, depois plataformas completas em Java 21, Spring Boot, React, PostgreSQL e Docker. Hoje também uso IA no dia a dia, para prototipar, automatizar serviços e revisar código, mas sem abrir mão de testes e de uma boa arquitetura.',
      educationTitle: 'Formação acadêmica',
      coursesTitle: 'Cursos e bootcamps',
      languagesTitle: 'Idiomas',
    },
    contact: {
      pageTitle: 'Contato e currículo',
      pageSubtitle:
        'Meus canais para falar sobre vagas júnior, projetos freelance ou só bater um papo técnico.',
      directChannels: 'Onde me encontrar',
      emailLabel: 'E-mail',
      copyEmail: 'Copiar e-mail',
      copiedEmail: 'Copiado',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      resumeTitle: 'Currículo (PDF)',
      resumeDownload: 'Baixar currículo (PT-BR)',
      resumeAltNote: 'Também tenho o currículo em inglês, para processos internacionais.',
      availabilityTitle: 'Disponibilidade',
      availabilityText:
        'Meu último vínculo terminou em outubro de 2026, então posso começar logo em vaga de Desenvolvedor Backend Júnior ou Full Stack Júnior (Java, Spring Boot, React, TypeScript), presencial, híbrida ou remota.',
    },
    footer: {
      note: 'Vito.dev · Portfólio',
      rights: 'Victor Gabriel · Ponta Grossa, PR',
    },
    notFound: {
      code: '404',
      title: 'Página não encontrada',
      description: 'O endereço acessado não existe ou foi movido.',
      backHome: 'Voltar para o início',
    },
  },
  en: {
    brandTagline: 'Java Backend · React · Automation',
    skipToContent: 'Skip to main content',
    nav: [
      { key: 'home', label: 'Home', slug: '', code: '01' },
      { key: 'projects', label: 'Projects', slug: 'projects', code: '02' },
      { key: 'experience', label: 'Experience', slug: 'experience', code: '03' },
      { key: 'skills', label: 'Stack', slug: 'skills', code: '04' },
      { key: 'about', label: 'About', slug: 'about', code: '05' },
      { key: 'services', label: 'Services', slug: 'services', code: '06' },
      { key: 'contact', label: 'Contact', slug: 'contact', code: '07' },
    ],
    controls: {
      languageLabel: 'Language',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    home: {
      kicker: 'Victor Gabriel · Backend & Full-Stack',
      headlineLine1: 'I started in IT support,',
      headlineLine2: 'now I write the systems',
      headlineAccent: 'that cut out manual work.',
      summary:
        "I'm Victor, I'm 21 and I study Systems Analysis and Development at UTFPR, in Brazil. I work mostly with Java and Spring Boot on the backend and React with TypeScript on the frontend. I also use AI to prototype and automate faster, without giving up tests and architecture. The projects I like most are the ones that start from a real problem at work.",
      specializationLabel: 'Overview',
      specializationText:
        'Java 21, Spring Boot, React, TypeScript, REST APIs, webhooks, WhatsApp/ERP integrations, PostgreSQL, Docker, and AI-assisted workflows.',
      primaryCta: 'See the main project',
      resumeCta: 'Download Resume (PDF)',
      featuredTitle: 'Featured project',
      featuredSubtitle:
        'A system I built from scratch that tied together WhatsApp appointment confirmations, QR Code access at the turnstiles, financial sync and IT tickets. It ran in real use for about 3 months and has since been shut down.',
      viewCaseStudy: 'View details',
      allProjectsCta: 'See all 7 projects',
      otherProjectsTitle: 'Completed projects',
      inDevTitle: 'In development & planning',
      trajectoryTitle: 'Experience & technical background',
      trajectorySubtitle:
        'I started in IT support and infrastructure. After watching the same manual tasks repeat every day, I began building software to take that work off people.',
      trajectoryCta: 'View full experience',
      skillsTitle: 'Core stack',
      skillsSubtitle:
        'What I use day to day: Java and relational databases on the backend, React on the frontend, Docker, and AI as a helper.',
      skillsCta: 'View full stack',
      contactTitle: "Let's talk",
      contactSubtitle:
        "I'm looking for Junior Backend or Junior Full-Stack Developer roles (Java, Spring Boot, React, TypeScript). I also take on custom projects.",
      contactCta: 'Get in touch',
    },
    projects: {
      pageTitle: 'Projects',
      pageSubtitle:
        'Systems that came out of real problems at work, my own products in progress, and ideas that are still on paper.',
      introNote:
        'There are three kinds of projects here: systems I built for real IT needs, my own products in active development on GitHub, and concepts that are still in planning.',
      statusLabels: {
        'concluded-operation': 'Cycle concluded · ~3 months in real use',
        collaborative: 'Collaborative project',
        completed: 'Completed',
        'in-development': 'In development',
        'concept-planning': 'Concept & planning',
      },
      flagshipBadge: 'Featured',
      secondaryBadge: 'Web & Edge',
      problemLabel: 'The problem',
      solutionLabel: 'The solution',
      roleLabel: 'What I did',
      stackLabel: 'Technologies',
      conceptScopeLabel: 'Pillars & Domain',
      metricsLabel: 'Results',
      featuresLabel: 'Key features',
      differentiatorsLabel: 'What sets it apart',
      visualIdentityLabel: 'Visual identity',
      visionModulesLabel: 'Planned scope',
      initialCoreLabel: 'Planned Initial Core',
      futureExpansionLabel: 'Future Expansion',
      architectureLabel: 'Architecture',
      roadmapLabel: 'Current Stage',
      implementedLabel: 'Implemented',
      inProgressLabel: 'In progress',
      plannedLabel: 'Planned next',
      screenshotsLabel: 'Screenshots',
      zoomHint: 'Expand',
      closeLightbox: 'Close',
      publicShowcaseLabel: 'View public showcase on GitHub',
      privateNoteLabel: 'Core source code is private; the public GitHub showcase documents architecture, diagrams, OpenAPI specs, and code samples.',
      backToProjects: 'Back to projects',
    },
    experience: {
      pageTitle: 'Experience',
      pageSubtitle:
        'My path from IT support and infrastructure into software engineering.',
      highlightsLabel: 'What I did',
      educationTitle: 'Education',
    },
    skills: {
      pageTitle: 'Stack & Tools',
      pageSubtitle:
        'Languages, frameworks, databases, infrastructure, and how I use AI in my projects.',
      primaryTier: 'Core stack',
      secondaryTier: 'Additional technologies used across projects',
    },
    services: {
      pageTitle: 'Services',
      pageSubtitle:
        'Where I can help: custom software, integrations between systems, and automation.',
      scopeNote:
        "Tell me what you need, or where manual work is piling up, and we'll figure out a simple way to build it.",
      ctaLabel: 'Start a conversation',
    },
    about: {
      pageTitle: 'About me',
      pageSubtitle:
        "21, from Ponta Grossa (Brazil). I'm studying Systems Analysis & Development at UTFPR and working on backend, full-stack and automation.",
      bioTitle: 'How I got here',
      bioText:
        'I started early, with technical training in IT at SENAI, and later studied Business Administration and Logistics. That helps me understand how a business actually works before I write code. I entered the field as an IT intern doing N1/N2 support, networking and hardware maintenance. Seeing the same manual tasks repeat every day, I started building tools to automate them: first a simple ticketing portal, then full platforms in Java 21, Spring Boot, React, PostgreSQL and Docker. These days I also use AI in my daily work, to prototype, automate services and review code, but without giving up tests and good architecture.',
      educationTitle: 'Education',
      coursesTitle: 'Courses & Bootcamps',
      languagesTitle: 'Languages',
    },
    contact: {
      pageTitle: 'Contact & Resume',
      pageSubtitle:
        'How to reach me about junior roles, freelance work, or just to talk tech.',
      directChannels: 'Where to find me',
      emailLabel: 'Email',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      resumeTitle: 'Resume (PDF)',
      resumeDownload: 'Download Resume (EN)',
      resumeAltNote: 'Portuguese version is also available for Brazilian teams.',
      availabilityTitle: 'Availability',
      availabilityText:
        'My last job ended in October 2026, so I can start right away on a Junior Backend or Junior Full-Stack Developer role (Java, Spring Boot, React, TypeScript), on-site, hybrid or remote.',
    },
    footer: {
      note: 'Vito.dev · Portfolio',
      rights: 'Victor Gabriel · Ponta Grossa, PR, Brazil',
    },
    notFound: {
      code: '404',
      title: 'Page not found',
      description: 'The requested URL does not exist or has moved.',
      backHome: 'Back to home',
    },
  },
};
