import { UiIcon } from './ui-icon';

export const TECH_ICONS: Readonly<Record<string, string>> = {
  Angular: 'angular',
  'Claude Code': 'claudecode',
  CSS: 'css',
  Cursor: 'cursor',
  FastAPI: 'fastapi',
  Flask: 'flask',
  Git: 'git',
  GitHub: 'github',
  GitLab: 'gitlab',
  Go: 'go',
  Hibernate: 'hibernate',
  HTML: 'html5',
  Java: 'openjdk',
  JavaScript: 'javascript',
  Keycloak: 'keycloak',
  LangChain: 'langchain',
  Maven: 'apachemaven',
  'Next.js': 'nextdotjs',
  Pandas: 'pandas',
  PostgreSQL: 'postgresql',
  Pydantic: 'pydantic',
  Pytest: 'pytest',
  Python: 'python',
  React: 'react',
  Redis: 'redis',
  Snowflake: 'snowflake',
  'Spring Boot': 'springboot',
  'Spring Data JPA': 'spring',
  SQLAlchemy: 'sqlalchemy',
  Supabase: 'supabase',
  TypeScript: 'typescript',
  Vercel: 'vercel',
  Vitest: 'vitest',
};

export const GENERIC_TECH_ICONS: Readonly<Record<string, UiIcon>> = {
  Codex: 'terminal',
  Excel: 'table',
  'Jakarta EE': 'layers',
  'JAX-RS': 'route',
  JSF: 'window',
  Kanban: 'kanban',
  LLM: 'chat',
  'Native Federation': 'components',
  OpenAI: 'spark',
  OpenBot: 'spark',
  Oracle: 'database',
  Playwright: 'browser-check',
  'Power BI': 'chart',
  PrimeFaces: 'components',
  QA: 'shield-check',
  Scrum: 'cycle',
  SQL: 'table',
  VBA: 'code',
};

export function techIconHref(name: string): string | null {
  if (TECH_ICONS[name]) return `/icons/tech.svg#${TECH_ICONS[name]}`;
  if (GENERIC_TECH_ICONS[name]) return `/icons/ui.svg#${GENERIC_TECH_ICONS[name]}`;
  return null;
}
