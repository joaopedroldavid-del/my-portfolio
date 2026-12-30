import { Translated, YearMonth } from './content.model';
import { PROJECTS, Project } from './projects';

export interface CaseStudy {
  slug: string;
  summary: Translated;
  role: Translated;
  start?: YearMonth;
  tech: readonly string[];
  problem: Translated<readonly string[]>;
  built: readonly { title: Translated; text: Translated }[];
  hardPart: { title: Translated; paragraphs: Translated<readonly string[]> };
  status: Translated<readonly string[]>;
}

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    slug: 'ita-calcados',
    summary: {
      pt: 'E-commerce de roupas e calçados, da arquitetura ao lançamento em produção.',
      en: 'A clothing and footwear e-commerce, from architecture to production launch.',
    },
    role: {
      pt: 'Desenvolvedor full-stack (contrato freelance)',
      en: 'Full-stack developer (freelance contract)',
    },
    start: '2026-09',
    tech: [
      'Python',
      'FastAPI',
      'SQLAlchemy',
      'Pydantic',
      'PostgreSQL',
      'Supabase',
      'Redis',
      'React',
      'TypeScript',
      'Pytest',
      'Vitest',
      'Playwright',
      'Vercel',
    ],
    problem: {
      pt: [
        'A loja online precisava cobrir a venda inteira: catálogo, pagamento, frete, retirada na loja e a gestão dos pedidos.',
        'Cada etapa depende de um serviço diferente, e um erro entre elas custa dinheiro: uma cobrança repetida ou um produto vendido sem estoque.',
      ],
      en: [
        'The online store had to cover the whole sale: catalog, payment, shipping, in-store pickup and order management.',
        'Each step relies on a different service, and a mistake between them costs money: a repeated charge or a product sold without stock.',
      ],
    },
    built: [
      {
        title: { pt: 'Loja', en: 'Storefront' },
        text: {
          pt: 'Interface em React e TypeScript, com páginas de produto renderizadas no servidor e sitemap dinâmico para os buscadores.',
          en: 'A React and TypeScript interface, with server-rendered product pages and a dynamic sitemap for search engines.',
        },
      },
      {
        title: { pt: 'Checkout', en: 'Checkout' },
        text: {
          pt: 'Pix, cartão parcelado e análise antifraude pela AppMax, cotação de frete pelos Correios e retirada agendada conforme o horário da loja.',
          en: 'Pix, card installments and antifraud review through AppMax, Correios shipping quotes and pickup scheduled around store hours.',
        },
      },
      {
        title: { pt: 'Painel administrativo', en: 'Admin panel' },
        text: {
          pt: 'Pedidos, notas fiscais, catálogo, cupons, programa de influenciadores e vendas, com acesso liberado por módulo.',
          en: 'Orders, invoices, catalog, coupons, an influencer program and sales, with access granted per module.',
        },
      },
      {
        title: { pt: 'Base técnica', en: 'Technical foundation' },
        text: {
          pt: 'API assíncrona em FastAPI sobre PostgreSQL, cache em Redis e em CDN, segurança por linha no banco e consentimento versionado conforme a LGPD.',
          en: 'An async FastAPI service on PostgreSQL, Redis and CDN caching, row-level security in the database and versioned LGPD consent.',
        },
      },
    ],
    hardPart: {
      title: {
        pt: 'Impedir cobrança dupla e vender só o que há em estoque',
        en: 'Preventing double charges and selling only what is in stock',
      },
      paragraphs: {
        pt: [
          'O pagamento passa por regras de estado: a partir da situação atual, o sistema decide se uma nova cobrança é permitida. Assim, uma tentativa repetida não vira uma segunda cobrança.',
          'Quando dois clientes pedem o mesmo produto ao mesmo tempo, a reserva de estoque acontece em uma operação única no banco: ou ela se completa, ou não acontece.',
        ],
        en: [
          'Payments follow state rules: based on the current status, the system decides whether a new charge is allowed. A repeated attempt does not become a second charge.',
          'When two customers order the same product at once, the stock reservation is a single database operation: it either completes or does not happen.',
        ],
      },
    },
    status: {
      pt: [
        'A loja está em produção. O backend tem cerca de 95% de cobertura de testes, a interface é testada com Vitest e as jornadas completas com Playwright.',
      ],
      en: [
        'The store is live in production. The backend has about 95% test coverage, the interface is tested with Vitest and full journeys with Playwright.',
      ],
    },
  },
  {
    slug: 'ai-weather-forecasting',
    summary: {
      pt: 'API que estima o clima de uma cidade em uma data, com dados históricos do INMET.',
      en: 'An API that estimates the weather for a city on a given date, using historical INMET data.',
    },
    role: { pt: 'Autor do projeto', en: 'Project author' },
    tech: ['Python', 'FastAPI', 'LangChain', 'OpenAI', 'Supabase', 'Pytest'],
    problem: {
      pt: [
        'O projeto responde a uma pergunta simples: como costuma ser o clima desta cidade neste dia do ano?',
        'Uma IA responderia com um texto convincente, mas poderia inventar os números. A resposta precisava ser fácil de ler e fiel aos dados.',
      ],
      en: [
        'The project answers a simple question: what is the weather usually like in this city on this day of the year?',
        'An AI would answer with a convincing text, but could make up the numbers. The answer had to be easy to read and faithful to the data.',
      ],
    },
    built: [
      {
        title: { pt: 'Dados', en: 'Data' },
        text: {
          pt: 'Medições históricas do INMET, de 2020 a 2024, guardadas no Supabase.',
          en: 'Historical INMET measurements, from 2020 to 2024, stored in Supabase.',
        },
      },
      {
        title: { pt: 'Cálculo', en: 'Calculation' },
        text: {
          pt: 'Para a data escolhida, o Python calcula as médias do mesmo dia em cada ano disponível.',
          en: 'For the chosen date, Python averages the same day across every available year.',
        },
      },
      {
        title: { pt: 'Texto', en: 'Text' },
        text: {
          pt: 'O LangChain envia os valores prontos a um modelo da OpenAI, que escreve o resumo.',
          en: 'LangChain sends the finished values to an OpenAI model, which writes the summary.',
        },
      },
      {
        title: { pt: 'API', en: 'API' },
        text: {
          pt: 'FastAPI em camadas separadas para entrada, regras e dados, com rotas que informam se o serviço e o banco estão no ar.',
          en: 'FastAPI with separate layers for input, rules and data, plus routes that report whether the service and database are up.',
        },
      },
    ],
    hardPart: {
      title: {
        pt: 'Usar IA sem deixar que ela invente valores',
        en: 'Using AI without letting it make up values',
      },
      paragraphs: {
        pt: [
          'A divisão de trabalho resolve isso: o código calcula os números e a IA só redige o texto.',
          'O modelo recebe os valores já calculados e a instrução de não criar outros. A resposta da API traz os números separados do texto, então dá para conferir um contra o outro.',
        ],
        en: [
          'Splitting the work solves it: the code calculates the numbers and the AI only writes the text.',
          'The model receives the calculated values and an instruction not to create others. The API returns the numbers apart from the text, so one can be checked against the other.',
        ],
      },
    },
    status: {
      pt: [
        'O código é público. A documentação do projeto registra dados carregados apenas para São Paulo.',
        'O resultado é uma estimativa baseada em dados históricos, não uma previsão em tempo real. A demo depende da API publicada e pode ficar indisponível.',
      ],
      en: [
        'The code is public. The project documentation lists data loaded for São Paulo only.',
        'The result is an estimate based on historical data, not a real-time forecast. The demo depends on the published API and may be unavailable.',
      ],
    },
  },
];

export function findCaseStudy(slug: string): CaseStudy {
  const study = CASE_STUDIES.find((item) => item.slug === slug);
  if (!study) throw new Error(`Case sem dados: ${slug}`);
  return study;
}

export function projectOf(study: CaseStudy): Project {
  const project = PROJECTS.find((item) => item.id === study.slug);
  if (!project) throw new Error(`Case sem projeto: ${study.slug}`);
  return project;
}

export function nextCaseStudy(study: CaseStudy): CaseStudy {
  const index = CASE_STUDIES.indexOf(study);
  return CASE_STUDIES[(index + 1) % CASE_STUDIES.length];
}
