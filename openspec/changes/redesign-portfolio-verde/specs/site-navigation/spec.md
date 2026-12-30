## Purpose

Define como o visitante se move pelo site e como cada página se apresenta a buscadores e redes.

## ADDED Requirements

### Requirement: Cabeçalho
O cabeçalho SHALL se recolher ao rolar para baixo, voltar ao rolar para cima e permanecer visível no topo da página, com o menu aberto ou quando contém o foco do teclado.

#### Scenario: Foco no cabeçalho recolhido
- **WHEN** o cabeçalho está recolhido e o foco do teclado entra nele
- **THEN** ele fica visível

### Requirement: Menu no celular
Em telas com menos de 1024 px de largura, o site SHALL oferecer um menu com as mesmas seções.

#### Scenario: Uso por teclado
- **WHEN** o visitante abre o menu e pressiona Esc
- **THEN** o menu fecha e o foco volta ao botão que o abriu

#### Scenario: Escolha de uma seção
- **WHEN** o visitante escolhe uma seção no menu
- **THEN** o menu fecha e a página vai até a seção, também a partir de um case

### Requirement: Endereços antigos
Os endereços com prefixo de idioma SHALL redirecionar de forma permanente para o endereço equivalente sem prefixo.

#### Scenario: Página inicial antiga
- **WHEN** alguém abre `/pt` ou `/en`
- **THEN** chega a `/`

#### Scenario: Case antigo
- **WHEN** alguém abre `/pt/work/ita-calcados`
- **THEN** chega a `/work/ita-calcados`

### Requirement: Salto para o conteúdo
O link de salto SHALL levar ao conteúdo da página atual.

#### Scenario: Salto em um case
- **WHEN** o visitante aciona "Skip to content" em um case
- **THEN** permanece no case e o foco vai para o conteúdo

### Requirement: Metadados por página
Cada página SHALL ter título, descrição, canonical e Open Graph próprios já no HTML entregue.

#### Scenario: Metadados do case
- **WHEN** o HTML de `/work/ita-calcados` é lido sem executar JavaScript
- **THEN** o canonical aponta para esse endereço

#### Scenario: Volta para a página inicial
- **WHEN** o visitante sai de um case para a página inicial
- **THEN** título e canonical passam a ser os da página inicial

#### Scenario: Endereço não encontrado
- **WHEN** a página de endereço não encontrado é exibida
- **THEN** ela pede para não ser indexada e não declara canonical
