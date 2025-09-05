# Especificações do Projeto

<span style="color:red">Pré-requisitos: <a href="1-Documentação de Contexto.md"> Documentação de Contexto</a></span>

Definição do problema e ideia de solução a partir da perspectiva do usuário. É composta pela definição do  diagrama de personas, histórias de usuários, requisitos funcionais e não funcionais além das restrições do projeto.

Apresente uma visão geral do que será abordado nesta parte do documento, enumerando as técnicas e/ou ferramentas utilizadas para realizar a especificações do projeto

## Personas

|Nome| Dados |Contexto|
|----|------|---------|
|1-André | 18 anos, classe média|  Estuda Engenharia e mora na grande São Paulo. Ele quer começar a investir em Cripto-moedas mas devido a sua rotina corrida ele não consegue estudar esse mercado então ele precisa de algo objetivo, simples e rápido de entender  |
|2-Amanda| 28 anos, classe alta |  Atua como gerente de estratégias de negócio para uma startup em Belo Horizonte. Ela já sabe do potencial do mercado de cripto moedas e já tem uma carteira de investimentos há um tempo, porém acha um mercado muito volátil e arriscado então ela quer saber como esses ativos tem se comportado com o tempo para organizar melhor sua estratégia de investimentos. |
|3-Eva|35 anos, classe média|Atua na bolsa de valores integralmente do conforto de sua casa. Ela já sabe em que e no que investir mas sofre com o excesso de informações que muitas vezes mais atrapalham do que ajudam seu julgamento, ela precisa de uma interface amigável que à ajude a pensar melhor.
||| 

> **Links Úteis**:
> - [Rock Content](https://rockcontent.com/blog/personas/)
> - [Hotmart](https://blog.hotmart.com/pt-br/como-criar-persona-negocio/)
> - [O que é persona?](https://resultadosdigitais.com.br/blog/persona-o-que-e/)
> - [Persona x Público-alvo](https://flammo.com.br/blog/persona-e-publico-alvo-qual-a-diferenca/)
> - [Mapa de Empatia](https://resultadosdigitais.com.br/blog/mapa-da-empatia/)
> - [Mapa de Stalkeholders](https://www.racecomunicacao.com.br/blog/como-fazer-o-mapeamento-de-stakeholders/)

## Histórias de Usuários

Com base na análise das personas forma identificadas as seguintes histórias de usuários:

|EU COMO... `PERSONA`| QUERO/PRECISO ... `FUNCIONALIDADE` |PARA ... `MOTIVO/VALOR`                 |
|--------------------|------------------------------------|----------------------------------------|
|1-André  | Informações coesas e objetivas | Para que não se perca muito tempo tentando entender um monte de gráficos |
|2-amanda | Histórico/timeline dos ativos  | Permitir melhor aproveitamento de oportunidades |
|3-Eva    | Interface simples e estéticamente agradável | Valorização dos elementos essenciais e eliminar distrações |

> **Links Úteis**:
> - [Histórias de usuários com exemplos e template](https://www.atlassian.com/br/agile/project-management/user-stories)
> - [Como escrever boas histórias de usuário (User Stories)](https://medium.com/vertice/como-escrever-boas-users-stories-hist%C3%B3rias-de-usu%C3%A1rios-b29c75043fac)
> - [User Stories: requisitos que humanos entendem](https://www.luiztools.com.br/post/user-stories-descricao-de-requisitos-que-humanos-entendem/)
> - [Histórias de Usuários: mais exemplos](https://www.reqview.com/doc/user-stories-example.html)
> - [9 Common User Story Mistakes](https://airfocus.com/blog/user-story-mistakes/)

## Requisitos

### 1. Requisitos Funcionais (RF)

| ID    | Descrição                                                                                                                              | Prioridade |
| :---- | :------------------------------------------------------------------------------------------------------------------------------------- | :--------- |
| RF-01 | O sistema deve consumir periodicamente uma API pública.                                                                                | Alta       |
| RF-02 | O sistema deve armazenar em um banco de dados NoSQL os dados coletados: preço, volume, market cap e data/hora da coleta.                  | Alta       |
| RF-03 | O sistema deve manter registros históricos dos dados por moeda.                                                                        | Alta       |
| RF-04 | O sistema deve fornecer endpoints REST para consulta de informações: lista de moedas monitoradas e histórico de cada moeda monitorada. | Alta       |
| RF-05 | O sistema deve permitir aplicar filtros por moeda e período.                                                                           | Alta       |
| RF-06 | O sistema deve permitir ordenação por preço, volume ou market cap.                                                                     | Alta       |
| RF-07 | O sistema deve permitir que o usuário exporte e baixe os dados filtrados (por moeda e período) em formato CSV diretamente pela interface.  | Alta       |
| RF-08 | O sistema deve exibir um painel com dados resumidos para o período selecionado, incluindo preço máximo, preço mínimo e variação percentual (%). | Alta       |
| RF-09 | O sistema deve exibir gráficos de vela e tabelas de preços de criptomoedas.                                                            | Alta       |
| RF-10 | O sistema deve exibir loading states durante a coleta de dados ou carregamento de gráficos.                                            | Alta       |
| RF-11 | O sistema deve permitir ao usuário selecionar uma moeda e um período para análise.                                                     | Alta       |
| RF-12 | O sistema deve atualizar os dados automaticamente em intervalos configuráveis.                                                         | Alta       |

### Requisitos não Funcionais

|ID     | Descrição do Requisito  |Prioridade |
|-------|-------------------------|----|
|RNF-01| O sistema deve ser multiplataforma, funcionando em dispositivos móveis (Android e iOS) e também na versão web. | Alta | 
|RNF-02| O sistema deve utilizar um banco de dados não relacional. |  Alta | 
|RNF-03| O sistema deve possuir responsividade na interface, adaptando-se automaticamente a diferentes tamanhos de tela (celulares, tablets, desktops). |  Alta |
|RNF-04| O sistema deve garantir alta disponibilidade, permitindo que os usuários acessem os dados 24/7, salvo períodos programados de manutenção. |  Média |
|RNF-05| O sistema deve apresentar uma interface intuitiva e minimalista, priorizando usabilidade e clareza das informações. |  Alta |
|RNF-06| O sistema deve suportar atualizações automáticas periódicas dos dados sem intervenção manual do usuário. |  Média |

Com base nas Histórias de Usuário, enumere os requisitos da sua solução. Classifique esses requisitos em dois grupos:

- [Requisitos Funcionais
 (RF)](https://pt.wikipedia.org/wiki/Requisito_funcional):
 correspondem a uma funcionalidade que deve estar presente na
  plataforma (ex: cadastro de usuário).
- [Requisitos Não Funcionais
  (RNF)](https://pt.wikipedia.org/wiki/Requisito_n%C3%A3o_funcional):
  correspondem a uma característica técnica, seja de usabilidade,
  desempenho, confiabilidade, segurança ou outro (ex: suporte a
  dispositivos iOS e Android).
Lembre-se que cada requisito deve corresponder à uma e somente uma
característica alvo da sua solução. Além disso, certifique-se de que
todos os aspectos capturados nas Histórias de Usuário foram cobertos.

## Restrições

O projeto está restrito pelos itens apresentados na tabela a seguir.

|ID| Restrição                                             |
|--|-------------------------------------------------------|
|01| O projeto deverá ser entregue até o final do semestre |
|02| Não pode ser desenvolvido um módulo de backend        |

Enumere as restrições à sua solução. Lembre-se de que as restrições geralmente limitam a solução candidata.

> **Links Úteis**:
> - [O que são Requisitos Funcionais e Requisitos Não Funcionais?](https://codificar.com.br/requisitos-funcionais-nao-funcionais/)
> - [O que são requisitos funcionais e requisitos não funcionais?](https://analisederequisitos.com.br/requisitos-funcionais-e-requisitos-nao-funcionais-o-que-sao/)

## Diagrama de Casos de Uso

O diagrama de casos de uso é o próximo passo após a elicitação de requisitos, que utiliza um modelo gráfico e uma tabela com as descrições sucintas dos casos de uso e dos atores. Ele contempla a fronteira do sistema e o detalhamento dos requisitos funcionais com a indicação dos atores, casos de uso e seus relacionamentos. 

As referências abaixo irão auxiliá-lo na geração do artefato “Diagrama de Casos de Uso”.

> **Links Úteis**:
> - [Criando Casos de Uso](https://www.ibm.com/docs/pt-br/elm/6.0?topic=requirements-creating-use-cases)
> - [Como Criar Diagrama de Caso de Uso: Tutorial Passo a Passo](https://gitmind.com/pt/fazer-diagrama-de-caso-uso.html/)
> - [Lucidchart](https://www.lucidchart.com/)
> - [Astah](https://astah.net/)
> - [Diagrams](https://app.diagrams.net/)


# Gerenciamento de Projeto

De acordo com o PMBoK v6 as dez áreas que constituem os pilares para gerenciar projetos, e que caracterizam a multidisciplinaridade envolvida, são: Integração, Escopo, Cronograma (Tempo), Custos, Qualidade, Recursos, Comunicações, Riscos, Aquisições, Partes Interessadas. Para desenvolver projetos um profissional deve se preocupar em gerenciar todas essas dez áreas. Elas se complementam e se relacionam, de tal forma que não se deve apenas examinar uma área de forma estanque. É preciso considerar, por exemplo, que as áreas de Escopo, Cronograma e Custos estão muito relacionadas. Assim, se eu amplio o escopo de um projeto eu posso afetar seu cronograma e seus custos.

## Gerenciamento de Tempo

Com diagramas bem organizados que permitem gerenciar o tempo nos projetos, o gerente de projetos agenda e coordena tarefas dentro de um projeto para estimar o tempo necessário de conclusão.

![Diagrama de rede simplificado notação francesa (método francês)](img/02-diagrama-rede-simplificado.png)

O gráfico de Gantt ou diagrama de Gantt também é uma ferramenta visual utilizada para controlar e gerenciar o cronograma de atividades de um projeto. Com ele, é possível listar tudo que precisa ser feito para colocar o projeto em prática, dividir em atividades e estimar o tempo necessário para executá-las.

![Gráfico de Gantt](img/02-grafico-gantt.png)

## Gerenciamento de Equipe

O gerenciamento adequado de tarefas contribuirá para que o projeto alcance altos níveis de produtividade. Por isso, é fundamental que ocorra a gestão de tarefas e de pessoas, de modo que os times envolvidos no projeto possam ser facilmente gerenciados. 

![Simple Project Timeline](img/02-project-timeline.png)

