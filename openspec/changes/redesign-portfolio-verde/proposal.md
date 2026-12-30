## Why

O portfólio usa hoje o visual do apple.com e uma ordem de seções que mostra pouco do processo e do resultado de cada projeto. O autor quer adotar a linguagem visual e a estrutura de tópicos de brenobrum.com, com o conteúdo dele, para que um recrutador entenda em 90 segundos quem ele é, o que entregou e como trabalha.

## What Changes

- Identidade visual nova: azul como cor de destaque nos temas claro e escuro, IBM Plex Sans e IBM Plex Mono hospedadas no próprio site, versões clara e escura.
- Página inicial em nova ordem: Hero, Sobre, Em números, Como trabalho, Trajetória, Projetos, Tecnologias, Contato.
- Seções novas: Em números e Como trabalho.
- Hero com selo de disponibilidade, busca simulada, foto recortada e fundo animado de caracteres.
- Duas páginas de case: Ita Calçados e AI Weather Forecasting.
- **BREAKING** (regra do `CLAUDE.md` do projeto): o cartão de projeto deixa de ser inteiro clicável e passa a ter ações separadas para o case e para o site ou a demo.
- **BREAKING** (regra do `CLAUDE.md` do projeto): o design system do apple.com e a fonte do sistema são substituídos.
- Menu de navegação no celular, cabeçalho que se recolhe ao rolar e botão para pausar animações.
- Título, descrição, canonical e Open Graph próprios em cada página.
- **BREAKING**: o site passa a ser só em inglês, na raiz. O seletor de idioma sai, e `/pt` e `/en` redirecionam.
- Contato: copiar e-mail passa a ser um botão real, com textos do dicionário. Hoje é um link `#` com textos fixos em português.
- Remoção da classe sem uso `YourComponentName` em `src/app/core/data/contact.ts`.

## Capabilities

### New Capabilities

- `portfolio-home`: seções, ordem e conteúdo da página inicial.
- `case-studies`: páginas de estudo de caso e o acesso a elas.
- `visual-identity`: cores, temas, tipografia, contraste e controle de movimento.
- `site-navigation`: cabeçalho, menu no celular, endereços antigos e metadados por página.

### Modified Capabilities

Nenhuma. O projeto ainda não tem specs publicadas.

## Impact

- **Código:** `src/styles/`, `src/app/layout/`, `src/app/sections/`, `src/app/shared/`, `src/app/core/data/`, `src/app/core/i18n/`, rotas e novas pastas `src/app/pages/` e `src/app/core/seo/`, além de `src/index.html`.
- **Estáticos:** `public/fonts/`, `public/img/`, `public/og/`.
- **Configuração:** `vercel.json` (cache das fontes e redirects). `package.json` e `angular.json` não mudam.
- **Documentação:** `README.md`, `CLAUDE.md`, `DEPLOY.md`.
- **Dependência externa com defeito:** a API do AI Weather está fora do ar para o site. Em 22/12/2026, `POST /forecast` respondeu 500 para São Paulo, Florianópolis e Curitiba, `GET /health/ready` respondeu 503 com `supabase: down`, e a origem `https://www.joaopedroldavid.dev` foi recusada por CORS. A correção é no repositório `ai-weather-forecasting`, fora desta mudança.
