## Context

Motivação em `proposal.md`. Restrições que moldam a solução:

- Site estático (`outputMode: 'static'`), zoneless, `OnPush`, sem API em developer preview.
- `Shell` contém hoje todas as seções e aplica o idioma no construtor (`src/app/layout/shell/shell.ts`).
- `I18nService` concentra idioma e metadados e assume uma única página por idioma (`src/app/core/i18n/i18n.service.ts`).
- `Reveal` usa geometria, não `IntersectionObserver`, e só oculta conteúdo sob `html.js`.
- `angular.json` limita cada SCSS de componente a 8 kB e o pacote inicial a 1 MB. Base atual: 358,97 kB.

## Goals / Non-Goals

**Goals:**
- Trocar a identidade visual por tokens, para que componentes não conheçam cores.
- Suportar mais de uma página por idioma sem duplicar cabeçalho nem metadados.
- Manter o HTML completo sem JavaScript.

**Non-Goals:**
- Corrigir a API do AI Weather.
- Criar case do empregador.
- Copiar textos, fotos, assinatura ou logos do site de referência.
- Adicionar biblioteca de interface, ícones ou animação.

## Decisions

### 1. Rotas filhas literais
`Shell` passa a ter cabeçalho, `router-outlet` e rodapé. `/pt` e `/en` recebem as filhas `''` (Home) e `work/<slug>`, geradas a partir da lista de cases. Rotas literais são descobertas pelo pré-render e um slug inválido cai no 404 existente. A alternativa `work/:slug` exigiria `getPrerenderParams` e tratamento próprio de slug inválido. A página de case usa `loadComponent`, para não pesar na inicial.

`app.routes.server.ts` recebe uma entrada `RenderMode.Prerender` para cada `pt/work/<slug>` e `en/work/<slug>`, da mesma lista de slugs. Sem isso, os cases cairiam em `'**'`, que é `Client`, e o build passaria sem gerar o HTML deles. `'**'` continua em `Client`.

O slug chega à página por `data` da rota. O idioma vem do `I18nService`, já definido pelo `Shell`.

O link "Ir para o conteúdo" passa a usar o caminho atual com `#content`. Hoje, por causa do `<base href="/">`, ele leva a `/#content`, o que tiraria o visitante do case.

### 2. Metadados em serviço próprio
`core/seo/page-meta.service.ts` recebe da página título, descrição e caminho sem idioma, e escreve as tags que hoje estão no `I18nService`. Não há padrão implícito: Home, case, `LocaleRedirect` e `NotFound` chamam o serviço no próprio construtor, para que nenhum valor da página anterior permaneça. `documentElement.lang` continua no `I18nService`.

- `/`: canonical e hreflang da página inicial. Hoje a raiz sai sem canonical, embora o `DEPLOY.md` diga o contrário.
- 404: `noindex`, sem canonical. O `noindex` é retirado ao sair dele.
- Cases: `og:type` `article` e a imagem de compartilhamento do idioma. As demais páginas mantêm `profile`.

A alternativa de crescer o `I18nService` misturaria duas responsabilidades.

### 3. Troca de idioma
O cabeçalho deriva o caminho atual de um signal atualizado a cada `NavigationEnd`, com valor inicial correto no pré-render. Uma função pura troca o idioma e descarta o fragmento; `preserveFragment` mantém a âncora. Ler a URL só no construtor falharia, porque o cabeçalho sobrevive à navegação entre Home e case.

### 4. Paleta
| Token | Claro | Escuro |
|---|---|---|
| `--bg` | `#ffffff` | `#0a0a0a` |
| `--surface` | `#f5f5f5` | `#171717` |
| `--ink` | `#171717` (17,93) | `#fafafa` (18,97) |
| `--muted` | `#525252` (7,81) | `#a3a3a3` (7,85) |
| `--accent` | `#3b82f6` | `#3b82f6` |
| `--accent-on` | `#0a0a0a` (5,38) | `#0a0a0a` (5,38) |
| `--link` | `#1d5fe0` (5,58; 5,12 sobre surface) | `#3b82f6` (5,38; 4,87 sobre surface) |
| `--accent-display` | `#3b82f6` (3,68, só texto grande) | `#3b82f6` (5,38) |
| `--accent-hover` | `#60a5fa` (7,79 com `--accent-on`) | `#60a5fa` (7,79 com `--accent-on`) |
| `--tone-orange`, `--tone-violet`, `--tone-blue` | faixas e ícones | faixas e ícones |
| `--border`, `--fill-quiet`, `--nav-bg`, `--overlay`, `--shadow` | neutros | neutros |

Entre parênteses, o contraste calculado contra `--bg`, ou contra `--accent` no caso de `--accent-on`. O verde inicial foi trocado por azul, o mesmo nos dois temas, a pedido do autor; o nome da change ficou o original. O Contato continua com `.tile-dark`.

### 5. Fontes
IBM Plex Sans 300, 400, 500 e 600 e IBM Plex Mono 400, subconjunto latino em woff2, em `public/fonts/`, com a licença OFL. `font-display: swap`, preload com `crossorigin` só do peso 400 da Sans, em `src/index.html`. A fonte de reserva usa `size-adjust`. Sem pacote npm. Os nomes levam a versão, porque o cache no `vercel.json` será longo e imutável.

### 6. Movimento
`shared/motion/motion.service.ts` expõe um signal com três fatos combinados: preferência do sistema, pausa manual e aba visível. Canvas, busca e contagem só leem esse signal. A pausa vale para a sessão da página e não é salva. O botão de pausa não aparece quando o sistema já pede menos movimento, porque não há o que pausar.

O signal começa em "parado" no servidor e no cliente e só muda em `afterNextRender`, para a hidratação encontrar o mesmo HTML. A entrada na tela é medida por geometria com listener de rolagem, como no `RevealService`; `IntersectionObserver` segue proibido pelo `CLAUDE.md`. Todo listener, timer e quadro é liberado no `DestroyRef`, porque a Home passa a ser destruída ao abrir um case.

- **Canvas:** decorativo, `aria-hidden`, inicia em `afterNextRender`, no máximo 40 quadros por segundo, para fora da tela. Se não iniciar, a página fica intacta.
- **Busca:** a sequência é função pura testada. O HTML gerado traz o primeiro cenário completo, e a animação começa apagando esse texto e seguindo para o segundo.
- **Contagem:** o HTML traz o valor final. A contagem só começa com a aba e a seção visíveis, e qualquer interrupção grava o valor final.

`Reveal` permanece como está. O `scroll-behavior: smooth` global sai, porque faria a troca de página deslizar até o topo. A rolagem suave fica restrita a âncoras na mesma página. A folga para o cabeçalho é definida em `ViewportScroller.setOffset`, já que o router ignora `scroll-padding-top`.

O cabeçalho recolhido reaparece com `:focus-visible`, não com `:focus-within`, para um clique de mouse não o prender aberto.

### 7. Conteúdo
`core/data/case-studies.ts` e `core/data/numbers.ts` usam `Translated<T>`. Os slugs dos cases são o `id` de `projects.ts`, para que projeto e case não divirjam. Textos de interface seguem em `pt.ts` e `en.ts`.

### 8. Cartão de projeto
Duas ações separadas no lugar do overlay único. Um cartão inteiro clicável com outro link dentro seria HTML inválido ou esconderia uma das ações. `ProjectModal` permanece, com a aparência vinda dos tokens e um link para o case na mensagem de erro. O modal também limpa o estado da consulta ao ser destruído, para o erro não reaparecer na próxima abertura.

### 9. Foto
O fundo do retrato atual é removido localmente com o Vision do macOS e o resultado vira WebP com transparência. O rosto não é alterado. A foto atual é colorida e tem os ombros cortados nas laterais; uma máscara arredondada no Hero suaviza esse corte. Os PNGs atuais saem quando nada mais os referenciar.

### 10. Ícones
SVGs do Simple Icons (CC0), reunidos em um arquivo local. Tecnologia sem marca disponível usa um ícone genérico de traço. Os ícones de interface são próprios, em `public/icons/ui.svg`, lidos por `<app-icon>`.

### 11. Aproximação ao site de referência
A comparação lado a lado, depois da primeira entrega, levou a estes ajustes:

- **Hero:** centralizado com foto redonda abaixo de 1280 px; duas colunas com foto grande a partir daí.
- **Trajetória e Projetos:** faixas em tom próprio, com 9% da cor sobre o fundo. O texto secundário continua acima de 6,9:1 no claro e no escuro. O tom nunca é cor de texto.
- **Imagens dos projetos:** a Ita usa capturas públicas da loja. O AI Weather não tem tela própria e usa um exemplo da documentação do repositório, identificado como tal.
- **Logos de empresas:** arquivos enviados pelo autor, em `public/img/logos/`, na Trajetória, em Projetos e nos cases. Trabalho sem logo mantém o ícone.

Ficam diferentes de propósito: paleta azul, cinza mais legível, menu no celular, tema escuro, pausa das animações e nome em texto.

### 12. Só inglês
Pedido do autor em 29/12/2026. Substitui o que as decisões 1, 2, 3 e 7 dizem sobre idioma: as rotas são `/` e `/work/<slug>`, não há hreflang, seletor nem página de escolha. `/pt` e `/en`, com ou sem case, redirecionam (308) no `vercel.json`, porque já estão em produção.

`pt.ts`, `locale.model.ts` e `Translated<T>` ficam até o autor liberar a mudança de `dictionaries.spec.ts`, `locale.model.spec.ts` e `content.model.spec.ts`, que dependem deles.

## Risks / Trade-offs

- [Demo fora do ar] → A mensagem de erro existente atende o visitante. Recomendação: consertar a API antes de publicar. A lista de cidades não muda sem decisão do autor.
- [Texto dos cases escrito pelo agente] → Só fatos com fonte, e revisão do autor antes do commit.
- [Texto grande em fonte nova desloca o layout] → Fonte de reserva ajustada com `size-adjust` e preload do peso principal.
- [Canvas gasta bateria] → Limite de quadros, parada fora da tela e botão de pausa.
- [SCSS acima do limite] → Estilos repetidos vão para `src/styles/`; os limites não mudam.
- [Âncora disparada de um case] → Conferir a rolagem após trocar de rota no navegador, não só no teste.

## Migration Plan

1. Implementar na branch `joao.david-design-redesign_portfolio_verde`.
2. QA do autor, depois commits e PR com aval.
3. Conferir a prévia da Vercel antes do merge.
4. Volta atrás: promover na Vercel o deploy anterior e reverter o merge. Não há dados a migrar.
