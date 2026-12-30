# Portfólio — João Pedro Lourenço David

Portfólio pessoal em inglês, construído em Angular 21 com prerender estático.

Não é um template preenchido: o site é o próprio projeto de showcase, então as
decisões técnicas abaixo são deliberadas e estão documentadas no código.

**Stack:** Angular 21 LTS · TypeScript · SCSS · Vitest · prerender via `@angular/ssr`

---

## Decisões que valem explicação

### Prerender estático, não SPA

`outputMode: "static"` gera HTML completo para cada rota em build time. Não há
runtime Node em produção — o `server.ts` do scaffold foi removido junto com a
dependência do Express.

O motivo é concreto: serviços que geram preview de link (LinkedIn, WhatsApp,
Slack) em geral não executam JavaScript. Numa SPA, eles veriam apenas o
`index.html` vazio. Com prerender, cada página tem um documento completo, com
título, descrição e Open Graph próprios.

### Um idioma, na raiz

O site é só em inglês e responde em `/`. As versões antigas `/pt` e `/en`
redirecionam para o endereço novo no `vercel.json`, inclusive nos cases, para
que links já enviados continuem funcionando. Os textos da interface ficam em
`src/app/core/i18n/en.ts` e o conteúdo em `src/app/core/data/`.

### Tema sem flash na primeira pintura

O HTML prerenderizado é agnóstico de tema — não pode
conhecer o `localStorage` do visitante. E o Angular sobe depois da primeira
pintura, então aplicar tema num `effect()` pisca sempre.

A solução tem duas partes. Um script síncrono no `<head>` grava `data-theme`
antes de qualquer stylesheet, e o serviço Angular depois **semeia seu signal a
partir do DOM** em vez de redecidir — assim o primeiro valor bate com o que já
está na tela e não há segundo salto.

O estado `system` não é persistido: a *ausência* da chave é o estado `system`.
Isso devolve o controle ao `@media (prefers-color-scheme)` do CSS, que acompanha
o sistema operacional sem um único listener em JavaScript e funciona com JS
desligado.

### Reveal no scroll que não pode apagar a página

O efeito de revelação exige que o elemento comece com `opacity: 0`. Isso cria um
modo de falha severo: se o mecanismo de detecção não roda, a página fica
permanentemente em branco — não "sem animação", mas vazia.

Duas defesas contra isso:

1. A regra que oculta é escopada em `html.js`, classe adicionada pelo script
   inline. Sem JavaScript nada é ocultado e o HTML prerenderizado aparece
   inteiro.
2. A detecção usa `getBoundingClientRect`, não `IntersectionObserver`. Durante o
   desenvolvimento encontrei um ambiente onde o `IntersectionObserver` existe,
   aceita `observe()` sem erro e nunca chama o callback — um guard de
   `typeof === 'undefined'` não cobre esse caso. O check inicial também é
   síncrono, e não via `requestAnimationFrame`, porque browsers pausam rAF em
   aba oculta: abrir o site em aba de fundo deixaria o conteúdo invisível.

### Nada de API em developer preview

O código é vitrine, então não expõe API instável. `resource()`, `httpResource()`
e Signal Forms ficaram fora (experimentais na 21), e o
`withViewTransitions()` — que eu havia adicionado — foi removido ao descobrir
que é `@developerPreview` e que abortava com `InvalidStateError` a cada
navegação por âncora.

### Conteúdo como dado tipado

Trajetória, projetos e cases são dados tipados, não texto solto no HTML. Datas
são guardadas em ISO e formatadas com `Intl.DateTimeFormat` na renderização.

### Direção visual: azul e IBM Plex

A linguagem visual e a ordem dos tópicos partem do
[brenobrum.com](https://www.brenobrum.com), com paleta própria: o
mesmo azul nos temas claro e escuro. São títulos grandes em peso 400 com a segunda parte
colorida, faixas em tons suaves por empresa e projeto e um bloco de contato
escuro. O conteúdo é próprio.

Tudo passa pelos tokens de `src/styles/_tokens.scss`; os componentes só leem
custom properties. A IBM Plex é servida do próprio domínio, com uma fonte de
reserva de medidas equivalentes para o texto não saltar quando ela chega. O nome
no cabeçalho usa a Caveat, manuscrita, também servida do próprio domínio. Os
ícones são SVGs locais, sem biblioteca.

### Páginas de case

Cada case tem rota literal (`/work/<slug>`), HTML próprio e metadados
próprios. O texto fica em
`src/app/core/data/case-studies.ts`.

### Animação que pode ser parada

O fundo de caracteres, que abre espaço para o mouse, a busca simulada do topo e
a onda de "How I work", que passa uma vez por visita, só rodam no navegador, com
a seção na tela e a aba visível. Há um botão de pausa no cabeçalho. O HTML gerado
já traz o texto final, então nada depende da animação para ser lido.

---

## Acessibilidade

- Contraste WCAG AA verificado numericamente nos dois temas
- Texto sobre o accent vem do token `--accent-on`. O
  `--accent-display` fica em texto grande e decoração; texto pequeno usa
  `--link`
- `prefers-reduced-motion` desliga toda animação, e um botão pausa as contínuas
  e os deslocamentos em hover
- Navegação por teclado com foco visível e link para saltar a navegação

---

## Comandos

```bash
npm start        # servidor de desenvolvimento
npm run build    # build de produção com prerender
npm test         # Vitest
```

Instruções de deploy estão em
[DEPLOY.md](DEPLOY.md).
