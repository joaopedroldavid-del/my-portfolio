## 1. Base visual

- [x] 1.1 Trocar no `CLAUDE.md` as regras que contradizem esta mudança (cartão clicável, 5 seções, 3 rotas, fonte do sistema); verificar que nenhuma delas resta
- [x] 1.2 Substituir tokens, mixins e base em `src/styles/` e `src/styles.scss`, retirando a rolagem suave global; verificar os contrastes da paleta, inclusive hover, e `npm run build`
- [x] 1.3 Adicionar fontes, licença, fonte de reserva, preload em `src/index.html` e cache no `vercel.json`; verificar que o navegador as carrega do próprio domínio
- [x] 1.4 Gerar a foto recortada em WebP; verificar bordas sobre fundo claro e escuro
- [x] 1.5 Reunir os ícones de tecnologia; verificar que cada um aparece nos dois temas

## 2. Rotas e metadados

- [x] 2.1 Criar a página Home, o `router-outlet` no `Shell` e corrigir o link de salto; verificar que `/pt` e `/en` continuam gerados
- [x] 2.2 Criar `PageMetaService`, chamado por Home, `/` e 404, e retirar os metadados do `I18nService`; verificar título, canonical e hreflang de `/`, `/pt` e `/en` no HTML gerado e `noindex` no 404
- [x] 2.3 Criar os dados dos cases com teste de slugs e paridade entre idiomas; verificar que o teste falha ao remover um case
- [x] 2.4 Criar a página de case, as rotas e as entradas em `app.routes.server.ts`; verificar 7 rotas geradas, ordem das partes, títulos sem pular nível, slug inválido no 404 e metadados na volta à Home

## 3. Navegação

- [x] 3.1 Implementar a troca de idioma que preserva a página, com teste; verificar o caminho Home, case, troca de idioma
- [x] 3.2 Implementar o cabeçalho que se recolhe, com teste da regra; verificar foco do teclado, clique de mouse e âncora sem ficar sob o cabeçalho
- [x] 3.3 Implementar o menu no celular; verificar Esc, foco e âncora a partir de um case

## 4. Movimento

- [x] 4.1 Criar `MotionService` e o botão de pausa; verificar pausa, retomada, preferência por menos movimento e console sem erro de hidratação
- [x] 4.2 Criar o fundo em canvas; verificar parada fora da tela e nenhum quadro ativo depois de sair da Home
- [x] 4.3 Criar a busca simulada, com teste da sequência; verificar o HTML sem JavaScript
- [x] 4.4 Criar a contagem, com teste; verificar início só com a seção na tela e valor final ao ocultar a aba

## 5. Seções

- [x] 5.1 Refazer Hero e Sobre e remover os retratos antigos; verificar currículo por idioma e um único `h1`
- [x] 5.2 Criar Em números e Como trabalho; verificar valores contra o currículo
- [x] 5.3 Refazer Trajetória; verificar ordem dos cargos e intervalo derivado
- [x] 5.4 Refazer Projetos com ações separadas e ajustar o modal; verificar retorno de foco, erro com link para o case e estado limpo ao reabrir
- [x] 5.5 Refazer Tecnologias; verificar que todos os itens de `skills.ts` aparecem
- [x] 5.6 Refazer Contato e rodapé, e remover `YourComponentName`; verificar cópia nos dois idiomas e ausência de confirmação quando ela é recusada

## 6. Fechamento

- [x] 6.1 Refazer as imagens de `public/og/`; verificar 1200 × 630 px
- [x] 6.2 Atualizar `README.md`, `CLAUDE.md` e `DEPLOY.md`; verificar que não restam regras do design antigo
- [x] 6.3 Rodar `npm test`, `npx tsc --noEmit -p tsconfig.app.json` e `npm run build`; verificar sucesso sem mudar limites nem testes existentes
- [x] 6.4 Conferir no navegador em 320, 375, 768, 1280 e 1800 px, nos dois idiomas e temas; verificar ausência de rolagem horizontal e alvos de 44 px
- [x] 6.5 Conferir "Cassol" só na Trajetória e todos os links internos do HTML gerado; verificar que nenhum aponta para arquivo inexistente
- [x] 6.6 Revisar com `code-reviewer`; verificar que não restam achados bloqueadores ou altos

## 7. Aproximação ao site de referência

- [x] 7.1 Ajustar fonte, botões, tons e ícones de interface; verificar contraste do botão e das faixas acima de 4,5:1
- [x] 7.2 Refazer o Hero em dois formatos; verificar 320, 375, 390, 768, 1024, 1280, 1440 e 1920 px
- [x] 7.3 Dar ícone, tom e imagem a Trajetória, Projetos e cases; verificar ausência de imagem quebrada
- [x] 7.4 Refazer Números, Tecnologias e Contato; verificar, com teste, que todo ícone usado existe
- [x] 7.5 Revisar com `code-reviewer`; verificar que não restam achados bloqueadores ou altos

## 8. Só inglês

- [x] 8.1 Servir o site em `/` e `/work/<slug>`, sem seletor nem hreflang, com só o currículo em inglês; verificar 3 rotas geradas e nenhum texto em português no HTML
- [x] 8.2 Redirecionar `/pt` e `/en` no `vercel.json` e atualizar a documentação
- [ ] 8.3 Conferir os redirects na prévia da Vercel
- [ ] 8.4 Remover o português do código e ajustar os três testes que dependem dele; verificar o aval do autor antes

## 9. Logos das empresas

- [x] 9.1 Trocar os ícones de Cassol, Ita Calçados e Vetto AI pelas logos; verificar os temas claro e escuro e 320 px

## 10. Refino do acabamento

- [x] 10.1 Ajustar números, hero, stack, contato e ritmo; verificar 1452 × 825, 1024 × 768 e 390 × 844 nos dois temas
- [x] 10.2 Refinar a caixa de pergunta, a chuva, a onda de Como trabalho, a Trajetória e o cartão de projeto; verificar pausa e movimento reduzido
- [x] 10.3 Trocar a paleta verde por azul-marinho no tema claro e azul no escuro, com a imagem de compartilhamento; verificar contraste AA nos dois temas
- [x] 10.4 Usar no tema claro o mesmo azul do tema escuro, com a imagem de compartilhamento; verificar contraste AA e as três páginas
- [x] 10.5 Trocar o retrato pela foto nova, colorida, no Hero, no Contato e na imagem de compartilhamento; verificar os dois temas e o celular

## 11. Entrega

- [ ] 11.1 Entregar a lista de arquivos com justificativa e os textos novos (selo, busca, Como trabalho e cases); verificar o aval do autor antes de qualquer commit
