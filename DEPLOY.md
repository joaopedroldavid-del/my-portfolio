# Deploy

## Antes do primeiro deploy

O currículo que o site oferece é `public/cv/Resume-JoaoPedroLourencoDavid.pdf`.
`public/cv/Curriculo-JoaoPedroLourencoDavid.pdf` continua publicado, mas nenhuma
página aponta para ele.

O caminho fica em `src/app/core/data/contact.ts` como string literal.
Renomear um PDF sem atualizar o código gera **404 silencioso**: o link continua
clicável e o build não acusa nada. Depois de qualquer troca, rode `npm run build`
e confirme que cada `href="/cv/..."` do HTML gerado tem arquivo correspondente em
`dist/my-portfolio/browser/cv/`.

## Depois do primeiro deploy

Feito: `SITE_URL` em `src/app/core/site.ts` aponta para
`https://www.joaopedroldavid.dev`. Ao trocar de domínio, atualize-o com a URL
final (a que responde 200, não a que redireciona). Ela alimenta
canonical e Open Graph, e OG **exige URL absoluta** — com o valor
errado o preview do link no LinkedIn e no WhatsApp cai para texto puro.

## Configuração da Vercel

Nenhuma configuração manual é necessária: o preset Angular detecta o projeto,
roda `ng build` e serve `dist/my-portfolio/browser`. As 3 rotas
prerenderizadas (`/` e os cases em `/work/`) são servidas pelo handler de filesystem, que é avaliado antes do
fallback de SPA.

### Sobre o `vercel.json`

Ele contém os redirects dos endereços antigos e cabeçalhos de cache, em três
faixas:

- `*.js` / `*.css` — a saída do build tem hash no nome, então cache eterno é seguro
- `/fonts/*.woff2` — a versão está no nome do arquivo; cache eterno
- `/img`, `/cv`, `/og`, `/icons` — podem ser trocados sem mudar de nome; cache de 1 dia

### Redirects dos endereços antigos

`/pt` e `/en` levam a `/`, e `/pt/work/<slug>` e `/en/work/<slug>` levam a
`/work/<slug>`, com 308. Só valem na Vercel: em `npm start` esses endereços
mostram o 404.

## Comandos

Build de produção com prerender:

```bash
npm run build
```

Testes:

```bash
npm test
```
