## Purpose

Define a identidade visual do portfólio, com temas, tipografia, contraste mínimo e controle de movimento.

## ADDED Requirements

### Requirement: Três opções de tema
O site SHALL manter as opções clara, escura e sistema, sem piscar a cor errada ao carregar.

#### Scenario: Escolha salva
- **WHEN** o visitante escolhe o tema escuro e recarrega a página
- **THEN** a primeira pintura já é escura

#### Scenario: Opção sistema
- **WHEN** a opção é sistema e o sistema operacional muda de tema
- **THEN** o site acompanha, inclusive sem JavaScript

### Requirement: Contraste mínimo
Todo texto MUST ter contraste de pelo menos 4,5:1, ou 3:1 em texto grande, e controles e indicadores de foco MUST ter pelo menos 3:1, nos temas claro e escuro.

#### Scenario: Botão principal
- **WHEN** o botão principal é exibido em qualquer tema, em repouso, com ponteiro ou com foco
- **THEN** o texto dele tem pelo menos 4,5:1 contra o fundo

### Requirement: Fontes próprias
O site SHALL servir as fontes do próprio domínio e manter o texto visível enquanto elas carregam.

#### Scenario: Fonte indisponível
- **WHEN** o arquivo de fonte não carrega
- **THEN** o texto aparece na fonte do sistema

### Requirement: Controle de movimento
O site SHALL oferecer um botão que pausa e retoma as animações contínuas e SHALL respeitar a preferência por menos movimento.

#### Scenario: Pausa manual
- **WHEN** o visitante aciona a pausa
- **THEN** o fundo animado e a busca simulada param, e o botão passa a oferecer a retomada

#### Scenario: Preferência por menos movimento
- **WHEN** o sistema pede menos movimento
- **THEN** fundo, busca, contagem e entradas aparecem no estado final, sem animação

#### Scenario: Botão de pausa sem função
- **WHEN** o sistema pede menos movimento
- **THEN** o botão de pausa não é exibido

### Requirement: Uso em telas pequenas
O site MUST funcionar a partir de 320 px de largura sem rolagem horizontal, com alvos de toque de pelo menos 44 px.

#### Scenario: Celular
- **WHEN** qualquer página é aberta em 375 px de largura
- **THEN** não há rolagem horizontal nem texto cortado
