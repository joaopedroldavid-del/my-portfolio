## Purpose

Define as seções, a ordem e as regras de conteúdo da página inicial do portfólio, em inglês.

## ADDED Requirements

### Requirement: Ordem das seções
A página inicial SHALL apresentar, nesta ordem: Hero, Sobre, Em números, Como trabalho, Trajetória, Projetos, Tecnologias e Contato, em `/`.

#### Scenario: Leitura de cima para baixo
- **WHEN** o visitante abre `/`
- **THEN** as oito seções aparecem nessa ordem, com textos em inglês

#### Scenario: Página sem JavaScript
- **WHEN** a página é aberta com JavaScript desligado
- **THEN** todos os textos, números finais e links das oito seções estão visíveis

### Requirement: Hero
O Hero SHALL exibir selo de disponibilidade, título em duas linhas com a segunda em destaque, resumo, ação para a Trajetória, download do currículo em inglês, busca simulada e foto do autor.

#### Scenario: Download do currículo
- **WHEN** o visitante aciona o download
- **THEN** recebe o currículo em inglês

#### Scenario: Busca simulada para leitores de tela
- **WHEN** um leitor de tela percorre o Hero
- **THEN** a busca simulada é ignorada, e cada fato mostrado nela também aparece em outra seção

#### Scenario: Tela menor que 1280 px
- **WHEN** a página é aberta abaixo de 1280 px de largura
- **THEN** o conteúdo do Hero fica centralizado, com a foto em círculo no topo

#### Scenario: Tela a partir de 1280 px
- **WHEN** a página é aberta com 1280 px de largura ou mais
- **THEN** o texto fica à esquerda e a foto recortada, grande, à direita

### Requirement: Números com origem comprovada
A seção Em números SHALL exibir somente valores presentes no currículo, nos dados de trajetória ou informados pelo João, com um rótulo que diga a que se referem.

#### Scenario: Valores exibidos
- **WHEN** a seção é exibida
- **THEN** mostra Mensageria com mais de 1.000 clientes por dia, ERP com mais de 2.000 funcionários, TMS com mais de 800 pedidos integrados e rastreados por dia e, desde 2022, mais de 4 anos de experiência em tecnologia, sendo 2 como desenvolvedor de software

#### Scenario: Contagem animada interrompida
- **WHEN** a aba fica oculta durante a contagem ou o visitante prefere menos movimento
- **THEN** o valor final é exibido, nunca zero ou um valor parcial permanente

### Requirement: Empresa empregadora restrita à Trajetória
O nome da empresa empregadora MUST aparecer somente na seção Trajetória.

#### Scenario: Busca pelo nome da empresa
- **WHEN** o HTML gerado de todas as páginas é pesquisado por "Cassol"
- **THEN** só há ocorrências dentro da Trajetória

### Requirement: Trajetória como progressão
A Trajetória SHALL agrupar os cargos de uma mesma empresa em um único cartão, do mais recente ao mais antigo, e listar os projetos paralelos depois deles.

#### Scenario: Cargos na mesma empresa
- **WHEN** a Trajetória é exibida
- **THEN** os três cargos aparecem em um só cartão, com o cargo atual identificado por texto, e os projetos paralelos vêm depois

### Requirement: Ações dos projetos
Cada cartão de projeto SHALL oferecer o link do case e, conforme o projeto, o link do site ou a abertura da demo, como controles separados.

#### Scenario: Projeto com site
- **WHEN** o visitante vê o cartão da Ita Calçados
- **THEN** encontra o link do case e o link do site, que abre em nova aba

#### Scenario: Projeto com demo
- **WHEN** o visitante abre e fecha a demo do AI Weather
- **THEN** o foco volta ao botão que a abriu

#### Scenario: Demo indisponível
- **WHEN** a API da demo falha
- **THEN** o visitante lê uma mensagem de erro em inglês e pode tentar de novo ou seguir um link para o case

### Requirement: Imagem dos projetos
Cada cartão de projeto SHALL mostrar uma imagem real do produto ou, quando não houver tela pública, um exemplo tirado da documentação do projeto e identificado como exemplo.

#### Scenario: Projeto sem tela pública
- **WHEN** o visitante vê o cartão do AI Weather
- **THEN** encontra uma requisição e uma resposta com a legenda "Example from the API documentation"

### Requirement: Contato
A seção Contato SHALL oferecer e-mail visível, cópia do e-mail, LinkedIn, GitHub e currículo, sem formulário.

#### Scenario: Cópia do e-mail
- **WHEN** o visitante aciona a cópia do e-mail
- **THEN** a confirmação aparece e é anunciada em inglês

#### Scenario: Cópia bloqueada pelo navegador
- **WHEN** o navegador recusa a cópia
- **THEN** o e-mail continua visível e selecionável, e nenhuma confirmação falsa aparece
