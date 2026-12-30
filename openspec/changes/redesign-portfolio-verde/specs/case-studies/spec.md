## Purpose

Define as páginas de estudo de caso, que explicam problema, solução e parte difícil de cada projeto do autor.

## ADDED Requirements

### Requirement: Endereço de cada case
O site SHALL publicar um case para `ita-calcados` e um para `ai-weather-forecasting` em `/work/<slug>`, legíveis sem JavaScript.

#### Scenario: Acesso direto
- **WHEN** alguém abre `/work/ita-calcados` pelo link
- **THEN** a página completa é entregue em inglês

#### Scenario: Slug inexistente
- **WHEN** alguém abre `/work/qualquer-coisa`
- **THEN** vê a página de endereço não encontrado

### Requirement: Estrutura do case
Cada case SHALL apresentar, nesta ordem: volta aos projetos, título, resumo, ficha com papel, período e tecnologias, telas ou exemplo do projeto, problema, o que foi construído, parte difícil, situação atual, próximo case e contato. O período é omitido quando não houver fonte.

#### Scenario: Leitura do case
- **WHEN** o visitante abre um case
- **THEN** encontra as partes nessa ordem, com um único título principal e subtítulos sem pular nível

#### Scenario: Volta aos projetos
- **WHEN** o visitante aciona a volta
- **THEN** chega à seção Projetos da página inicial

### Requirement: Fatos com origem
Os cases MUST conter apenas fatos presentes nos dados do portfólio ou no repositório público do projeto, e MUST informar limitações conhecidas.

#### Scenario: Case da Ita Calçados
- **WHEN** o case é lido
- **THEN** a parte difícil trata de impedir cobrança dupla e de reservar estoque em pedidos simultâneos, sem números de venda ou de uso

#### Scenario: Case do AI Weather
- **WHEN** o case é lido
- **THEN** explica que os números são calculados pelo código e a IA só redige o texto, e que as estimativas usam dados históricos, não previsão em tempo real
