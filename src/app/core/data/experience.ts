import { Organization } from './content.model';
import { CASSOL_LOGO, ITA_LOGO, VETTO_LOGO } from './logos';

/**
 * Trajetória profissional.
 *
 * A Cassol é uma organização única com três cargos aninhados, e não três
 * entradas soltas: a progressão estagiário -> analista -> programador é o
 * argumento central da página, e intercalar trabalhos paralelos no meio dela
 * quebraria a leitura.
 */
export const MAIN_EXPERIENCE: readonly Organization[] = [
  {
    name: 'Cassol Centerlar',
    mark: CASSOL_LOGO,
    tone: 'blue',
    roles: [
      {
        title: { pt: 'Full-Stack Developer', en: 'Full-Stack Developer' },
        start: '2025-05',
        end: null,
        bullets: {
          pt: [
            'Desenvolvo micro-frontends Angular e microsserviços Spring Boot para o Cassol Hub, a nova plataforma que assume módulos do ERP legado em Java EE.',
            'Liderei a implementação do novo aplicativo de entregas: fui o contato com o fornecedor, aprendi a ferramenta, ensinei outras pessoas a usá-la e criei o microsserviço que a integra ao ERP.',
            'Desenvolvi o módulo de Gestão de Contratos e o módulo Comercial para tabelas de preço e pedidos de compra, substituindo a interface do TOTVS Gemco por uma única tela.',
            'Aprimorei a autenticação e a gestão de acesso no Keycloak e criei uma biblioteca npm interna de auth guards compartilhada entre os micro-frontends.',
            'Mantenho o ERP legado em Java EE e um microsserviço em Go, e integrei serviços de terceiros para documentos fiscais (NF-e, CT-e, MDF-e, NFS-e).',
            'Uso desenvolvimento orientado a especificação (OpenSpec) e Claude Code para planejamento, implementação e code review, com aprovação de QA antes de cada merge.',
            'Construção de um agente de IA de desenvolvimento para os sistemas da empresa, orquestrado pelo OpenBot sobre o Claude Code, com classificação de cada tarefa por risco e distribuição entre subagentes de exploração do código, arquitetura, revisão e testes, seguindo o fluxo OpenSpec e as convenções de Java, Angular e Go.',
          ],
          en: [
            'Build Angular micro-frontends and Spring Boot microservices for Cassol Hub, the new platform that takes over modules from the legacy Java EE ERP.',
            'Led the implementation of the new delivery app: acted as the point of contact with the vendor, learned the tool, taught others how to use it and built the microservice that integrates it with the ERP.',
            'Developed the Contracts Management module and the Commercial module for price tables and purchase orders, replacing the TOTVS Gemco interface with a single screen.',
            'Improved authentication and access management on Keycloak and built an internal npm library of auth guards shared across the micro-frontends.',
            'Maintain the legacy Java EE ERP and a Go microservice, and integrated third-party services for Brazilian tax documents (NF-e, CT-e, MDF-e, NFS-e).',
            'Use spec-driven development (OpenSpec) and Claude Code for planning, implementation and code review, with QA approval before each merge.',
            'Development of an AI development agent for the company’s systems, orchestrated by OpenBot on top of Claude Code, with risk-based classification of each task and delegation to subagents for code exploration, architecture, review and testing, following the OpenSpec workflow and the Java, Angular and Go conventions.',
          ],
        },
        tech: [
          'Java',
          'Spring Boot',
          'Jakarta EE',
          'JAX-RS',
          'Angular',
          'TypeScript',
          'Native Federation',
          'Keycloak',
          'Oracle',
          'Go',
        ],
      },
      {
        title: { pt: 'Analista de Dados', en: 'Data Analyst' },
        start: '2023-04',
        end: '2025-05',
        bullets: {
          pt: [
            'Construí KPIs de custos logísticos e de entrega em Power BI e Excel para acompanhar o desempenho e encontrar reduções de custo.',
            'Escrevi e otimizei consultas SQL no Snowflake sobre grandes volumes de dados para dashboards e relatórios gerenciais.',
            'Criei automações em Python para validar dados de entrega e contatar clientes, reduzindo devoluções e custos logísticos.',
            'Construí um sistema de mensageria para pesquisas de NPS que alcançou mais de 1.000 clientes por dia com baixo custo operacional.',
            'Criei ferramentas em Excel, VBA e SQL para consolidar dados e automatizar tarefas, e treinei novos membros da equipe em SQL, Excel e regras de negócio.',
          ],
          en: [
            'Built logistics and delivery cost KPIs in Power BI and Excel to track performance and find cost reductions.',
            'Wrote and optimized SQL queries on Snowflake over large datasets for dashboards and management reports.',
            'Built Python automations to validate delivery data and contact customers, reducing returns and logistics costs.',
            'Built an NPS survey messaging system that reached more than 1,000 customers per day at low operating cost.',
            'Built Excel, VBA and SQL tools to consolidate data and automate tasks, and trained new team members on SQL, Excel and business rules.',
          ],
        },
        tech: ['Python', 'Pandas', 'SQL', 'Snowflake', 'Power BI', 'Excel', 'VBA'],
      },
      {
        title: { pt: 'Estagiário de Transportes', en: 'Transport Intern' },
        start: '2022-06',
        end: '2023-04',
        bullets: {
          pt: ['Gerenciei dados logísticos e preparei relatórios para a equipe de transportes.'],
          en: ['Managed logistics data and prepared reports for the transportation team.'],
        },
        tech: ['Excel', 'SQL'],
      },
    ],
  },
];

/**
 * Trabalhos paralelos. Separados da trajetória principal de propósito: têm
 * valor técnico, mas não fazem parte da progressão dentro da Cassol.
 */
export const SIDE_EXPERIENCE: readonly Organization[] = [
  {
    name: 'Ita Calçados',
    mark: ITA_LOGO,
    tone: 'orange',
    caseSlug: 'ita-calcados',
    roles: [
      {
        title: {
          pt: 'Full-Stack Developer (contrato freelance)',
          en: 'Full-Stack Developer (freelance contract)',
        },
        start: '2026-09',
        end: null,
        bullets: {
          pt: [
            'Construí um e-commerce de roupas e calçados da arquitetura ao lançamento em produção: backend assíncrono em FastAPI sobre PostgreSQL, loja e painel administrativo em React + TypeScript.',
            'Implementei o checkout da AppMax (cartão parcelado, Pix, análise antifraude), que impede cobrança dupla e reserva o estoque de forma atômica em pedidos concorrentes.',
            'Construí um painel administrativo com controle de acesso por módulo, além de cotação de frete pelos Correios e agendamento de retirada na loja.',
            'Melhorei a performance com cache em Redis e em CDN e protegi o banco com Row-Level Security e scripts de backup e rollback para toda mudança de schema.',
            'Alcancei cerca de 95% de cobertura de testes no backend com Pytest; testei o frontend com Vitest e os fluxos end-to-end com Playwright.',
          ],
          en: [
            'Built a clothing and footwear e-commerce from architecture to production launch: async FastAPI backend on PostgreSQL, React + TypeScript storefront and admin panel.',
            'Implemented AppMax checkout (card installments, Pix, antifraud review) that prevents double charges and reserves stock atomically for concurrent orders.',
            'Built an admin panel with module-based access control, plus Correios shipping quotes and in-store pickup scheduling.',
            'Improved performance with Redis and CDN caching, and secured the database with Row-Level Security and backup and rollback scripts for every schema change.',
            'Reached about 95% backend test coverage with Pytest; tested the frontend with Vitest and end-to-end flows with Playwright.',
          ],
        },
        tech: [
          'Python',
          'FastAPI',
          'PostgreSQL',
          'Supabase',
          'Redis',
          'React',
          'TypeScript',
          'Vercel',
        ],
      },
    ],
  },
  {
    name: 'Vetto AI',
    mark: VETTO_LOGO,
    tone: 'violet',
    roles: [
      {
        title: {
          pt: 'Testador de QA — conversas com IA (freelance)',
          en: 'QA Tester — AI Conversations (freelance)',
        },
        start: '2026-03',
        end: '2026-06',
        bullets: {
          pt: [
            'Avaliei conversas geradas por IA a partir de personas e cenários predefinidos, verificando precisão, coerência e alinhamento com a intenção do usuário.',
          ],
          en: [
            'Evaluated AI-generated conversations against predefined personas and scenarios, checking accuracy, coherence and alignment with user intent.',
          ],
        },
        tech: ['LLM', 'QA'],
      },
    ],
  },
  {
    name: 'Freelance',
    mark: 'code',
    tone: 'blue',
    roles: [
      {
        title: { pt: 'Desenvolvedor Web', en: 'Web Developer' },
        start: '2024-12',
        end: '2024-12',
        bullets: {
          pt: [
            'Construí uma aplicação web em Next.js com login pela API do cliente, uma tabela de relatório alimentada por dados da API e exportação para Excel.',
          ],
          en: [
            "Built a Next.js web application with login through the client's API, a reporting table fed by API data, and Excel export.",
          ],
        },
        tech: ['Next.js', 'JavaScript', 'HTML', 'CSS'],
      },
    ],
  },
];
