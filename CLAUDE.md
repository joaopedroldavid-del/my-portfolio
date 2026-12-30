# CLAUDE.md — Portfólio Pessoal

## O que é este projeto

Portfólio pessoal, só em inglês, de João Pedro Lourenço David,
desenvolvedor full-stack.

O site **é** o projeto de showcase. Consequência direta para qualquer
alteração: a qualidade do próprio código e da própria interface é o
portfólio. Decisão técnica ruim aqui não é dívida técnica — é argumento
perdido em entrevista.

**O portfólio é dele, não de um empregador.** Meta, Hero, Sobre e Projetos
falam do desenvolvedor de forma genérica; empresas (hoje a Cassol Centerlar)
aparecem só na Trajetória, como um emprego entre outros. Nenhum texto fora da
Trajetória deve depender de onde ele trabalha no momento.

A seção **Projetos** reúne projetos dele com algo público para mostrar —
repositório, demo ou site em produção. Hoje: o e-commerce da Ita Calçados
(link para o site) e o `ai-weather-forecasting` (demo no modal). Cada cartão tem
duas ações separadas: "Ler o case" (página própria) e "Visitar site" ou
"Testar", conforme o projeto tenha `siteUrl` ou `cities`. Se houver os dois,
vence a demo.

Página inicial com 8 seções (Hero, Sobre, Em números, Como trabalho,
Trajetória, Projetos, Tecnologias, Contato) e uma página por case, tudo
prerenderizado em build time. **Em produção na Vercel** em `https://www.joaopedroldavid.dev` (o domínio sem `www` responde
com 308 para ele). Ainda há ajustes pendentes (ver [Pendências](#pendências)).

Objetivo: um recrutador encontra no Google e lê em 90 segundos.

## Stack

- Angular **21.2 LTS** (não 22 — ver [Por que 21](#por-que-angular-21-e-não-22))
- TypeScript 5.9 (`>=5.9 <6` exigido pela 21)
- SCSS em arquivos separados (`.ts` / `.html` / `.scss` por componente)
- `@angular/ssr` 21.2 em modo **estático** (prerender, sem runtime Node)
- Vitest 4 (default da CLI 21)
- Zoneless change detection (default na 21)
- Deploy: Vercel, saída estática
- **Zero dependências de UI ou de i18n** — nem biblioteca de componentes, nem
  ngx-translate. Isso é proposital e vale manter.

## Comandos essenciais

```bash
npm install          # instalar dependências
npm start            # servidor de desenvolvimento (porta 4200)
npm run build        # build de produção com prerender das 3 rotas
npm test             # Vitest, 58 testes
npx tsc --noEmit -p tsconfig.app.json   # typecheck isolado, mais rápido que o build
```

`npm start` e `npm run build` rodam antes um `pre*` script
(`scripts/generate-environment.mjs`) que lê `.env` (não commitado — copie de
`.env.example`) e gera `src/environments/environment.ts` (também não
commitado — formato em `environment.example.ts`). É uma substituição em
**build time**, não runtime: o site é 100% estático, sem servidor Node em
produção, então não existe leitura de `.env` depois do build.

## Estrutura de pastas

```
src/
  app/
    app.routes.ts          → / e /work/<slug> literais + 404
    app.routes.server.ts   → RenderMode por rota (tudo Prerender, exceto '**')
    core/
      i18n/                → textos da interface (`en.ts`); o português aguarda remoção
      seo/                 → PageMetaService: título, canonical e Open Graph por página
      theme/               → serviço de tema, ciclo de escolha, model
      data/                → conteúdo tipado (experiência, skills, contato, formação, projetos, cases, números, busca simulada, ícones)
      weather/             → cliente da API de clima (WeatherApiService) + conversão de data
      site.ts              → SITE_URL e constantes de Open Graph
    layout/
      shell/               → cabeçalho, rodapé e router-outlet
      header/  footer/
    pages/
      home/  case-study/
    sections/
      hero/  about/  numbers/  how-i-work/  experience/  projects/  skills/  contact/
    shared/
      reveal/              → diretiva + serviço de revelação no scroll
      motion/              → decide se animação contínua pode rodar (pausa, aba oculta, preferência)
      code-backdrop/       → fundo de caracteres em canvas; abre espaço para o mouse
      code-ring/           → onda de caracteres do Como trabalho, uma vez por visita
      search-demo/         → busca simulada do Hero
      count-up/  section-heading/  tech-badge/  icon/  api-example/
      project-modal/       → dialog de "testar projeto" (primeiro modal do site)
      not-found/
  styles/
    _fonts.scss            → IBM Plex e Caveat auto-hospedadas e fonte de reserva
    _tokens.scss           → paleta dos dois temas, tipografia, espaçamento, movimento
    _mixins.scss           → bp(), container, label, tag, dot, glow-card, tone-band, bullet-list, focus-ring, motion-safe
    _reset.scss
  styles.scss              → folha global; importa os parciais na ordem correta
  index.html               → script síncrono anti-flash de tema + classe .js

public/
  img/  cv/  og/  fonts/  icons/
```

O `includePaths` do `angular.json` aponta para `src/styles`, então dentro de
componentes basta `@use 'mixins' as m;` — sem caminho relativo.

## Convenções importantes

### Camadas e responsabilidades

- **Templates leem UM signal**: `{{ t().nav.about }}`, não uma função por
  binding. É o padrão que rende bem com zoneless + `OnPush`.
- **Conteúdo vive em `core/data/`, nunca hardcoded em template.** Os templates
  iteram sobre dados tipados.
- **Componentes de seção não têm lógica de negócio** — só leem signal e
  formatam.

### Idioma

- **O site é só em inglês** e responde na raiz (`/`). Não há seletor de idioma.
- `/pt`, `/en` e os cases antigos redirecionam (308) no `vercel.json`, para não
  quebrar links já enviados. Não remova.
- Textos da interface ficam em `core/i18n/en.ts`; conteúdo, em `core/data/`.
- **Resto do português:** `pt.ts`, `locale.model.ts` e o campo `pt` de
  `Translated<T>` não aparecem no site. Só existem porque testes antigos os
  usam. Até a remoção, chave ou texto novo precisa dos dois campos.

### Tema

- Três estados: `light` / `dark` / `system`, em ciclo puro.
- `system` **não é persistido**: a ausência da chave no `localStorage` *é* o
  estado `system`. Isso devolve o controle ao `@media (prefers-color-scheme)`,
  que acompanha o SO sem listener em JS e funciona sem JavaScript.
- O serviço **semeia seu signal a partir do DOM** (`dataset.theme`), em vez de
  redecidir. É o que evita o segundo salto de cor na hidratação.

### Estilo

- Cores só via custom properties (`var(--ink)`), nunca hex direto em componente.
- Espaçamento em múltiplos de 8, via `var(--sp-*)`.
- Breakpoints só via `@include m.bp(md)` — mobile-first, sempre `min-width`.
- Movimento sempre dentro de `@include m.motion-safe` ou de um
  `@media (prefers-reduced-motion: no-preference)`.
- Deslocamento em hover usa `translate: 0 calc(-4px * var(--lift))`. `--lift` vale
  0 com movimento reduzido ou com as animações pausadas (`.motion-paused` no
  `<html>`).

### Cor de texto sobre o accent

Use **`var(--accent-on)`**, nunca `white`: o accent é o mesmo azul nos dois
temas, com texto escuro. Branco sobre ele dá 3,68:1, abaixo do AA.

São três tokens de azul, cada um com um papel:

- `--accent`: fundo de botão.
- `--link`: texto pequeno em azul. No tema claro é um pouco mais escuro, para
  passar no AA.
- `--accent-display`: texto grande e decoração.

### Direção visual

O mesmo azul nos dois temas, IBM Plex e cantos arredondados. A linguagem visual e
a ordem dos tópicos partem do brenobrum.com; textos, foto e dados são do João.

- **Tipografia:** IBM Plex Sans (300, 400, 500, 600) e Mono (400), auto-hospedadas em
  `public/fonts/` com a licença. Títulos em peso 400, com a segunda parte em
  `--accent-display`. O nome do arquivo leva a versão, porque o cache é eterno.
- **Nome no cabeçalho:** Caveat 600 (`--font-hand`), só ali. O arquivo tem apenas
  letras do português, espaço, hífen, ponto e apóstrofo.
- **Título de seção:** `<app-section-heading>` com rótulo, título e destaque.
- **Botões:** `.btn.btn--primary` e `.btn--secondary`, globais em `styles.scss`.
- **Ícones:** `<app-icon name>` usa `public/icons/ui.svg` (traço, cor do texto);
  marcas ficam em `public/icons/tech.svg`. Nome novo entra também em
  `core/data/ui-icon.ts`. `<app-brand-mark>` mostra a logo da empresa
  (`core/data/logos.ts`, arquivos em `public/img/logos/`) ou, sem logo, um ícone.
- **Tons:** `data-tone="orange|violet|blue"` define `--tone`, usado pelas
  faixas (`m.tone-band`) e por `<app-brand-mark>`. Nunca em texto. `--tone-reach` define até onde o
  tom desce na faixa.
- **Hero:** centralizado com foto redonda abaixo de `xl` (1280 px); duas colunas
  com foto grande a partir daí.
- **Telas dos projetos:** capturas públicas em `public/img/<slug>/`. Projeto sem
  tela usa `example`, com um exemplo real da documentação da API.
- **Cartões do Sobre:** `@include m.glow-card`, com brilho azul no canto superior
  esquerdo.
- **Contato:** `.tile-dark` redefine a paleta escura só dentro da faixa.
- **Projetos:** até dois aparecem em faixa. Do terceiro em diante, só o primeiro
  fica em faixa e o resto vai para a grade de `project-card/` (regra em
  `projects-layout.ts`).
- **Chuva de caracteres:** `strength="strong"` só no Hero; o padrão é `soft`.
- **Animação** em canvas ou por tempo (chuva, onda, busca) depende de `MotionService.running()` e
  precisa ter o botão de pausa do cabeçalho.
- **Foto:** `public/img/portrait.webp`, com fundo transparente, serve aos dois
  temas. Os ombros vão até a borda do arquivo, e a máscara arredondada do Hero esconde
  esse corte.

### Cases

- Conteúdo em `core/data/case-studies.ts`. Um case novo precisa da entrada ali,
  e do projeto com o mesmo `id` em `projects.ts`. As rotas saem dessa lista.
- Só fatos com fonte (currículo ou repositório). Sem número de venda ou de uso
  que não exista.

## ⚠️ NÃO FAÇA

### API instável

- **Não use API em developer preview.** Este código é vitrine. Ficam de fora na
  21: `resource()`, `httpResource()`, Signal Forms (`@angular/forms/signals`),
  Angular Aria e `withViewTransitions()`.
- **Não readicione `withViewTransitions()`.** É `@developerPreview` desde a 19
  *e* quebrava na prática: cada clique em âncora é uma navegação de rota,
  disparava uma transição que abortava com
  `InvalidStateError: Transition was aborted because of invalid state`, e a
  transição abortada deixava resíduo visual. O motivo está documentado em
  `app.config.ts`.
- **Não use sintaxe exclusiva da 22** (`@boundary`, arrow function em template).

### Angular 21 especificamente

- **Não esqueça `changeDetection: ChangeDetectionStrategy.OnPush`.** Não é
  default na 21 (virou na 22). Sem ele, zoneless + signals desperdiça o ganho.
  Os schematics do `angular.json` já o aplicam em `ng g c`.
- **Não escreva `standalone: true`** — é redundante desde a 19 e um revisor nota.
- **Não adicione `RenderMode.Server`** em `app.routes.server.ts`. Com
  `outputMode: 'static'` não existe servidor em produção.
- **Não recrie `src/server.ts`** nem reintroduza o Express. Foram removidos por
  serem código morto em modo estático.

### Prerender (SSG)

- **Não acesse `window`, `document`, `localStorage`, `navigator` ou
  `matchMedia` em tempo de construção sem guard.** Use
  `isPlatformBrowser(inject(PLATFORM_ID))` ou `afterNextRender()`. É de longe a
  forma mais comum de quebrar o build de prerender.
- **Não deixe conteúdo depender de JavaScript para aparecer.** O HTML
  prerenderizado precisa ser legível sem JS — é metade do motivo de o prerender
  existir.

### Reveal no scroll

- **Não use `IntersectionObserver` aqui.** Já existiu e foi removido. O modo de
  falha é severo: enquanto não revelado o elemento está com `opacity: 0`, então
  um observer que não dispara não degrada a animação — deixa a página em branco.
  E existe ambiente onde ele existe (`typeof` retorna `'function'`), aceita
  `observe()` sem erro e nunca chama o callback.
- **Não agende o check inicial com `requestAnimationFrame`.** Browsers pausam
  rAF em aba oculta, e abrir o site em aba de fundo é comum. O check inicial é
  síncrono de propósito.
- **Não remova a guarda `.js`** da regra que oculta os elementos de reveal em
  `styles.scss`. É o que garante que sem JavaScript nada seja ocultado.

### Tipos e dados

- **Não use `as const` nos dicionários.** Ele fixaria os valores como tipos
  literais (`"Sobre"` em vez de `string`) e o dicionário inglês não conseguiria
  atribuir os próprios textos. Sem ele a segurança de chave continua intacta.
- **Não coloque frases em campos de nomes próprios.** `tech` e `SkillGroup.items`
  contêm apenas nomes próprios (Java, Oracle). Habilidade conceitual
  vai em `bullets` ou no rótulo do grupo.
- **Não use `any`.** Se precisar, justifique em comentário.

### Conteúdo e design

- **Não adicione barra ou porcentagem de proficiência** nas skills. Foi decisão
  explícita: é arbitrário e frágil de defender em entrevista.
- **Não intercale os trabalhos paralelos entre os cargos de uma empresa.** Eles
  ficam em "Side work" (`SIDE_EXPERIENCE`), depois da
  trajetória principal, que precisa continuar lida como progressão.
- **Não adicione formulário de contato.** Exige backend, cria ponto de falha e
  quase ninguém preenche.
- **Não digite o intervalo total da empresa à mão** — ele é derivado dos cargos
  em `Experience.orgRange()`.

### Sass e config

- **Não use as funções globais `map-get` / `map-keys`** (deprecadas no Dart
  Sass). Use `@use 'sass:map'` e `map.get`.
- **Não adicione chaves fora do schema no `vercel.json`** (ex.: `comment`). A
  Vercel valida contra schema e o deploy falha.

## Testes

- 58 testes em 16 arquivos, cobrindo **lógica real** — nada de teste de
  componente estático, que não agrega.
- O que é coberto: ciclo de tema, formatação de data, detecção de
  locale do browser, paridade estrutural dos dicionários, metadados por página,
  cases, cabeçalho que se recolhe, busca simulada, contagem,
  chamadas ao serviço de clima, foco preso no modal, cópia do e-mail, destaque
  dos números e existência de cada ícone usado.
- Rodar: `npm test`.
- **Ao alterar `nextChoice`, `formatYearMonth`, `formatRange` ou
  `localeFromLanguages`, rode os testes.** Eles foram validados por mutação:
  quebrar o ciclo de tema derruba 2 testes; remover o tratamento de mês único
  derruba 1.
- Teste novo deve provar que falha quando o código quebra. Teste que passa
  sempre não vale nada.

## Ambiente de desenvolvimento — armadilhas conhecidas

O painel de browser embutido roda com `visibilityState: "hidden"`. Consequências
ao verificar mudanças:

- `requestAnimationFrame` e `IntersectionObserver` **não disparam**.
  `setTimeout` funciona.
- Screenshots vêm em branco quando a página está rolada, e rolagem programática
  pode travar o painel (recupera com `navigate` + `force: true`).
- **Para capturar a página inteira**, use viewport altíssima
  (`resize_window` com `height: 4900`) em vez de rolar.
- Para verificar conteúdo, prefira `get_page_text` e medição de geometria
  (`getBoundingClientRect`, `elementFromPoint`) a screenshot.
- **Não meça `getComputedStyle` logo após uma troca de tema** — a transição de
  320ms está em curso e o valor lido é o inicial. Já gerou um falso diagnóstico
  de "dark mode quebrado".

## Pendências

Arquivos e valores que ainda precisam de ação, nenhum exigindo mudança de
estrutura:

| O que | Onde | Situação |
|---|---|---|
| Instruções do modal de Projetos | `core/i18n/en.ts` | Rascunho marcado com `TODO(joão)`. Hero e Sobre já foram revisados por ele. |
| URL do LinkedIn | `core/data/contact.ts` | Conferir uma vez. O currículo traz um formato inválido (sem `/in/`, com acentos, que slugs do LinkedIn não aceitam); o valor atual é a forma ASCII. |

**Resolvido:**

- `SITE_URL` em `core/site.ts` aponta para `https://www.joaopedroldavid.dev`,
  a URL final, com `www`. Não use a forma sem `www`: ela responde com redirect,
  e canonical e `og:url` devem apontar para a URL que serve a página com 200.
- O site oferece só `public/cv/Resume-JoaoPedroLourencoDavid.pdf`, e o caminho em
  `contact.ts` bate com ele. O PDF em português continua na pasta, sem link no site.

**Fonte da verdade do conteúdo:** o currículo em inglês
(`Resume-JoaoPedroLourencoDavid.pdf`). Trajetória, tecnologias, idiomas e o
cargo do hero seguem esse currículo. Ao trocá-lo, atualize também os dados em
`core/data/`.

⚠️ **Bloqueio externo — CORS na API de clima:** `ai-weather-forecasting` não
tem `CORSMiddleware` configurado. Sem isso, o navegador bloqueia a chamada do
modal de Projetos para a API a partir do domínio do portfólio. Precisa ser
corrigido naquele repositório (fora do escopo deste), não aqui.

⚠️ **Acoplamento por nome de arquivo:** o caminho em `contact.ts` é uma string
literal. Renomear um PDF sem atualizar o código gera **404 silencioso** — o link
continua clicável e nada no build acusa. Após qualquer troca de arquivo em
`public/cv/`, confira que cada `href="/cv/..."` do HTML gerado corresponde a um
arquivo existente em `dist/my-portfolio/browser/cv/`.

## Por que Angular 21 e não 22

Duas razões, ambas concretas:

1. Paridade com a versão usada na Cassol.
2. O Angular 22 exige Node `^24.15.0` e a máquina tem **24.14.0** — a 22
   exigiria atualizar o Node antes. A 21 aceita `^24.0.0`.

Ao atualizar no futuro, o que muda de imediato: `OnPush` passa a ser default (os
overrides explícitos ficam redundantes mas inofensivos), e `resource()`,
`httpResource()` e Signal Forms saem de experimental.

## Git e PRs

Seguem as regras globais do autor (`~/.claude/Rules.md`):

- Branch: `joao.david-[feature]-[descricao]`, por exemplo
  `joao.david-curriculo-sincronizacao_curriculo_v2`.
- Mensagem de commit com prefixo `ADD:`, `FIX:`, `DEPRECATED:` ou `REMOVE:` e
  substantivo descritivo, nunca verbo no imperativo. Exemplo:
  `FIX: trajetória profissional alinhada ao currículo v2`.
- Com 4 ou mais arquivos alterados, um commit por arquivo.
- Nenhuma assinatura do Claude (`Co-Authored-By`, "Generated with Claude
  Code") em commits ou PRs.
- Commit e push só depois do aval explícito de QA do autor.
- Não commitar `dist/` nem `.angular/` (já no `.gitignore`)
- **O `package-lock.json` é commitado** de propósito — o `.gitignore` original
  o ignorava, o que tornaria os builds da Vercel não reproduzíveis

---

## Master Rules
Do not follow these rules unless the user explicitly instructs you to do so.

- For searching and reading, ALWAYS use the Haiku template from the default effort.
- For creating plans, ALWAYS use the latest Sonnet template.
- For writing code and reviewing, ALWAYS use the latest Opus template from the minimum effort.
- NEVER sign anything on behalf of Claude/Anthropic (commits, all, comments ...)

---
