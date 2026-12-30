/**
 * Projetos com repositório próprio.
 *
 * Diferente de `experience.ts`/`skills.ts`, isto não é o padrão-geral do site:
 * a experiência profissional continua sendo o conteúdo central. Um projeto só
 * ganha um cartão aqui quando tem repositório e demo próprios — ver a nota em
 * CLAUDE.md.
 *
 * `name`/`tech`/`cities` são nomes próprios e não se traduzem, seguindo o
 * mesmo padrão de `SkillGroup.items`. A prosa (descrição, instruções) fica no
 * dicionário — como `about.paragraphs` — porque é texto longo, não um rótulo.
 */
import { Tone, Translated } from './content.model';
import { BrandMark, ITA_LOGO } from './logos';

export interface Screenshot {
  src: string;
  alt: Translated;
}

export interface ApiExample {
  request: string;
  response: string;
}

export interface Project {
  id: string;
  /** Nome do projeto — nome próprio, não se traduz. */
  name: string;
  mark: BrandMark;
  tone: Tone;
  description: Translated;
  repoUrl?: string;
  siteUrl?: string;
  /** Tecnologias — nomes próprios, não se traduzem. */
  tech: readonly string[];
  /**
   * Cidades aceitas pela demo. O valor é enviado como está para a API
   * (`location`), então precisa bater exatamente com o que ela espera.
   * Projeto sem demo interativa não declara cidades.
   */
  cities?: readonly string[];
  phoneScreens?: readonly Screenshot[];
  desktopScreens?: readonly Screenshot[];
  example?: ApiExample;
}

const WEATHER_EXAMPLE: ApiExample = {
  request: `POST /forecast
{
  "location": "São Paulo",
  "date": "09-02-2026"
}`,
  response: `{
  "location": "São Paulo",
  "date": "09-02-2026",
  "forecast": {
    "temperature_max": 28.26,
    "temperature_min": 14.38,
    "temperature_avg": 19.68,
    "wind_speed": 6.35,
    "forecast": "cloudy",
    "precipitation": 3.48,
    "years": [2020, 2021, 2022, 2023, 2024]
  },
  "narrative": "On September 2nd in São Paulo, expect a cloudy day..."
}`,
};

export const PROJECTS: readonly Project[] = [
  {
    id: 'ita-calcados',
    name: 'Ita Calçados',
    mark: ITA_LOGO,
    tone: 'orange',
    description: {
      pt:
        'E-commerce de roupas e calçados da Ita Calçados, em produção: backend em Python/FastAPI ' +
        'sobre PostgreSQL/Supabase, loja e painel administrativo em React + TypeScript, ' +
        'pagamentos pela AppMax e frete pelos Correios.',
      en:
        'Ita Calçados’ clothing and footwear e-commerce, live in production: a Python/FastAPI ' +
        'backend on PostgreSQL/Supabase, a React + TypeScript storefront and admin panel, ' +
        'AppMax payments and Correios shipping.',
    },
    siteUrl: 'https://www.itacalcados.com/',
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Supabase'],
    phoneScreens: [
      {
        src: '/img/ita-calcados/catalogo-celular.webp',
        alt: { pt: 'Catálogo da loja no celular', en: 'Store catalog on a phone' },
      },
      {
        src: '/img/ita-calcados/inicio-celular.webp',
        alt: { pt: 'Página inicial da loja no celular', en: 'Store home page on a phone' },
      },
      {
        src: '/img/ita-calcados/produto-celular.webp',
        alt: { pt: 'Página de um produto no celular', en: 'Product page on a phone' },
      },
    ],
    desktopScreens: [
      {
        src: '/img/ita-calcados/inicio.webp',
        alt: { pt: 'Página inicial da loja no computador', en: 'Store home page on a desktop' },
      },
      {
        src: '/img/ita-calcados/catalogo.webp',
        alt: { pt: 'Catálogo com filtros e ordenação', en: 'Catalog with filters and sorting' },
      },
      {
        src: '/img/ita-calcados/produto.webp',
        alt: { pt: 'Página de um produto no computador', en: 'Product page on a desktop' },
      },
    ],
  },
  {
    id: 'ai-weather-forecasting',
    name: 'AI Weather Forecasting',
    mark: 'cloud-sun',
    tone: 'blue',
    description: {
      pt:
        'API que estima o clima de uma cidade brasileira numa data escolhida, a partir de dados ' +
        'históricos do INMET, usando FastAPI e LangChain no back-end.',
      en:
        'An API that estimates the weather for a Brazilian city on a chosen date, based on historical ' +
        'INMET data, using FastAPI and LangChain on the back end.',
    },
    repoUrl: 'https://github.com/joaopedroldavid-del/ai-weather-forecasting',
    tech: ['Python', 'FastAPI', 'LangChain', 'OpenAI', 'Supabase'],
    cities: ['São Paulo', 'Florianópolis', 'Curitiba'],
    example: WEATHER_EXAMPLE,
  },
];

export function siteUrlOf(projectId: string | undefined): string | null {
  return PROJECTS.find((project) => project.id === projectId)?.siteUrl ?? null;
}
