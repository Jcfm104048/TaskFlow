# TaskFlow — Organiza. Planeia. Conclui.

O **TaskFlow** é uma aplicação web de organização pessoal e produtividade, criada para ajudar a planear tarefas, acompanhar compromissos e visualizar o progresso diário num ambiente digital personalizável.

O projeto começou como um trabalho de formação, mas foi desenvolvido com uma ambição maior: construir uma aplicação com identidade visual própria, funcionalidades úteis e uma base que possa continuar a evoluir para uma utilização real no futuro.

> **Estado do projeto:** versão demonstrativa funcional, desenvolvida com HTML, CSS e JavaScript puro. Não é ainda um serviço online com contas reais, sincronização ou colaboração entre utilizadores.

---

## Índice

- [Objetivo e visão](#objetivo-e-visão)
- [A minha participação no projeto](#a-minha-participação-no-projeto)
- [Funcionalidades](#funcionalidades)
- [Experiência visual e decisões de design](#experiência-visual-e-decisões-de-design)
- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como executar](#como-executar)
- [Como funciona o armazenamento](#como-funciona-o-armazenamento)
- [Limitações da versão demonstrativa](#limitações-da-versão-demonstrativa)
- [Possíveis evoluções futuras](#possíveis-evoluções-futuras)
- [Aprendizagens e desenvolvimento](#aprendizagens-e-desenvolvimento)

---

## Objetivo e visão

A ideia do TaskFlow não foi criar apenas mais uma lista de tarefas. O objetivo foi pensar numa experiência de organização que pudesse ser útil em diferentes contextos:

- Organização pessoal e gestão da rotina.
- Gestão de tarefas domésticas.
- Organização do trabalho e de atividades profissionais.
- Planeamento de tarefas de pessoas com responsabilidades de coordenação ou gestão.
- Apoio à organização diária de pequenos negócios e empreendedores.

A aplicação foi pensada para ser simples de compreender, agradável de utilizar e suficientemente flexível para poder receber novas funcionalidades numa fase posterior.

A frase que representa o projeto é:

**Organiza. Planeia. Conclui.**

## A minha participação no projeto

O TaskFlow foi desenvolvido num processo de trabalho colaborativo com apoio de inteligência artificial. O código de várias páginas, componentes e funcionalidades foi produzido com assistência do ChatGPT e integrado no projeto através do Visual Studio Code. No entanto, a direção do produto, as escolhas funcionais e visuais, a avaliação dos resultados e a decisão sobre o que deveria ser melhorado foram conduzidas por mim.

A minha participação não se limitou a copiar código para concluir um exercício. Ao longo do desenvolvimento, tomei decisões para transformar a proposta inicial numa aplicação mais completa e coerente, com potencial de utilização para além da entrega do curso.

Entre as minhas principais contribuições estiveram:

- **Definição da visão do produto:** decidi desenvolver uma aplicação de produtividade com uma experiência mais completa do que uma lista de tarefas básica, pensando na sua utilidade pessoal e profissional.
- **Decisões de experiência e identidade visual:** escolhi uma direção visual premium, com temas claro e escuro, fundos personalizáveis e cartões translúcidos que permitem ver a imagem de fundo sem comprometer a leitura.
- **Personalização com significado:** defendi que a personalização deveria abranger não só as cores, mas também diferentes ambientes e personagens para o assistente.
- **Experiência do assistente:** optei por apresentar o assistente no Dashboard e também através de um botão flutuante nas restantes páginas, com mensagens, resumo diário e indicação de prioridades.
- **Organização e coerência da navegação:** acompanhei a integração das páginas e pedi que a área de tarefas tivesse uma navegação lateral consistente com o restante produto.
- **Evolução das funcionalidades:** acompanhei e validei a criação da edição de tarefas, calendário, estatísticas e personalização, procurando que as páginas trabalhassem em conjunto.
- **Revisão e melhoria do código:** participei na identificação de problemas, na revisão de trechos de código e em ajustes necessários para preservar o funcionamento e melhorar a experiência.
- **Testes e validação:** experimentei as páginas no navegador, verifiquei ligações entre secções, testei funcionalidades e utilizei o validador HTML do W3C para identificar e corrigir problemas de semântica e acessibilidade.
- **Gestão do âmbito:** decidi concentrar o trabalho nas funcionalidades essenciais para concluir uma versão demonstrativa sólida, deixando funcionalidades mais avançadas para uma fase futura.

A assistência de IA foi uma ferramenta de apoio à implementação e à resolução de problemas. As decisões sobre o que construir, como deveria funcionar e que experiência pretendia oferecer foram parte central da minha participação no projeto.

## Funcionalidades

### 1. Dashboard

- Área de boas-vindas com apresentação do assistente.
- Resumo do estado das tarefas.
- Indicadores de tarefas totais, concluídas e pendentes.
- Progresso geral de conclusão.
- Acesso rápido às principais áreas da aplicação.

### 2. Gestão de tarefas

- Criação de tarefas.
- Definição de data para cada tarefa.
- Marcação de tarefas como concluídas.
- Edição do título e da data.
- Eliminação de tarefas.
- Filtros para consultar todas, pendentes ou concluídas.
- Mensagens de incentivo e animação de celebração ao concluir tarefas.

### 3. Calendário

- Visualização mensal.
- Navegação entre meses.
- Acesso rápido ao dia atual.
- Consulta das tarefas associadas a cada dia.
- Identificação de tarefas pendentes e atrasadas.
- Resumo das tarefas do mês.

As tarefas com data ultrapassada e ainda não concluídas continuam visíveis nos dias seguintes, para não desaparecerem do acompanhamento.

### 4. Estatísticas

- Total de tarefas.
- Tarefas concluídas.
- Tarefas pendentes dentro do prazo.
- Tarefas atrasadas.
- Percentagem global de conclusão.
- Gráfico de tarefas agendadas para os próximos sete dias.
- Distribuição mensal das tarefas por data agendada.
- Barras de distribuição por estado.

**Nota sobre os gráficos:** a versão atual analisa as datas atribuídas às tarefas. Não regista ainda o histórico temporal de conclusão, pelo que os gráficos não devem ser interpretados como uma análise histórica de produtividade ou de tarefas concluídas em cada período.

### 5. Personalização

- Tema claro e tema escuro.
- Seleção de fundos: natureza, casa, escritório, comércio e cidade.
- Seleção de diferentes personagens para o assistente: masculino, feminino, robô, cão, panda e gato.
- Pré-visualização do fundo antes de o aplicar.
- Preferências guardadas no navegador.

### 6. Assistente TaskFlow

- Presença na área de boas-vindas do Dashboard.
- Botão flutuante disponível nas restantes páginas.
- Saudação adaptada ao período do dia.
- Resumo de tarefas pendentes, atrasadas e concluídas.
- Mensagens de orientação e indicação de prioridades.
- Personagem associada à preferência escolhida na personalização.

### 7. Entrada demonstrativa

- Formulário de entrada com nome, e-mail e palavra-passe obrigatórios.
- Validação básica do formato do e-mail.
- Acesso de demonstração sem criação de conta real.
- Botão para terminar a sessão demonstrativa.

A entrada serve apenas para controlar a navegação durante a demonstração. Não corresponde a um sistema de autenticação seguro.

---

## Experiência visual e decisões de design

O desenvolvimento visual procurou afastar-se da aparência de um exercício básico e aproximar-se de uma aplicação de produtividade moderna.

Principais decisões:

- Identidade visual própria para o TaskFlow.
- Tipografia DM Sans.
- Paleta de cores com tons de azul-petróleo e cores de apoio.
- Tema claro e tema escuro.
- Cartões e painéis com transparência, criando uma relação visual com os fundos escolhidos.
- Contraste e superfícies de proteção para manter a legibilidade.
- Fundos associados a diferentes ambientes de utilização.
- Personagens para tornar o assistente mais próximo e personalizável.
- Navegação lateral consistente entre as páginas.
- Componentes e mensagens visuais para dar feedback às ações do utilizador.

A personalização do fundo foi pensada para complementar a identidade cromática da aplicação, e não para substituir as cores funcionais da interface.

## Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| HTML5 | Estrutura semântica das páginas e dos componentes. |
| CSS3 | Layout, temas, responsividade, animações e identidade visual. |
| JavaScript (Vanilla JS) | Interações, gestão de tarefas, calendário, estatísticas e assistente. |
| localStorage | Persistência local das tarefas e preferências. |
| sessionStorage | Estado temporário de acesso à demonstração. |
| Google Fonts | Carregamento da tipografia DM Sans. |
| W3C Nu HTML Checker | Validação da estrutura HTML. |
| Visual Studio Code | Ambiente de desenvolvimento. |
| Git e GitHub | Preparação para controlo de versões e publicação do portefólio. |

O projeto não depende atualmente de frameworks JavaScript nem de uma ferramenta de compilação.

## Estrutura do projeto

```text
TaskFlow/
│
├── index.html
├── login.html
├── README.md
├── .gitignore
│
├── CSS/
│   ├── auth.css
│   ├── assistant.css
│   ├── global.css
│   └── index.css
│
├── JS/
│   ├── auth-guard.js
│   ├── assistant.js
│   ├── assistant-widget.js
│   ├── global.js
│   └── login.js
│
├── IMAGENS/
│   ├── Fundo/
│   ├── Icones/
│   └── Personagens/
│
└── PAGINAS/
    ├── Calendário/
    │   ├── calendario.html
    │   ├── CSS/
    │   │   └── calendario.css
    │   └── JS/
    │       └── calendario.js
    │
    ├── Estatísticas/
    │   ├── estatisticas.html
    │   ├── CSS/
    │   │   └── estatisticas.css
    │   └── JS/
    │       └── estatisticas.js
    │
    ├── Personalização/
    │   ├── personalizacao.html
    │   ├── CSS/
    │   │   └── personalizacao.css
    │   └── JS/
    │       └── personalizacao.js
    │
    └── Tarefas/
        ├── tarefas.html
        ├── CSS/
        │   └── tarefas.css
        └── JS/
            └── tarefas.js
```

## Como executar

### Requisitos

- Um navegador moderno.
- Visual Studio Code.
- Extensão Live Server (recomendada para executar o projeto localmente).

### Passos

1. Descarregar ou clonar o repositório.
2. Abrir a pasta `TaskFlow` no Visual Studio Code.
3. Executar o ficheiro `login.html` com a extensão Live Server.
4. Preencher os três campos do formulário demonstrativo.
5. Explorar o Dashboard e as restantes páginas através do menu lateral.

Não é necessário instalar dependências nem executar comandos de compilação.

## Como funciona o armazenamento

A versão demonstrativa utiliza o armazenamento do próprio navegador:

- `localStorage`: guarda as tarefas, o tema, o fundo selecionado e a personagem do assistente.
- `sessionStorage`: guarda apenas o estado temporário que permite entrar na demonstração.

As tarefas e preferências permanecem no navegador utilizado, mesmo depois de fechar e voltar a abrir o separador, devido ao `localStorage`. O acesso demonstrativo termina quando a sessão é terminada ou quando os dados de sessão são eliminados.

Não existe uma base de dados remota nem sincronização entre dispositivos.

## Limitações da versão demonstrativa

O TaskFlow é uma demonstração funcional de front-end. Para ser utilizado como serviço real por várias pessoas, necessita de desenvolvimento adicional.

Limitações atuais:

- Não existe backend nem API.
- Não existem contas de utilizador reais.
- O formulário de entrada não autentica identidades.
- A palavra-passe não é guardada nem validada contra um servidor.
- O controlo de acesso é feito no lado do cliente e não constitui uma barreira de segurança.
- Os dados ficam guardados apenas no navegador e dispositivo utilizados.
- Não existe sincronização entre dispositivos.
- Não existe colaboração em tempo real, partilha de tarefas ou gestão de equipas.
- Não existem perfis de permissões ou funções administrativas.
- Não existem notificações push nem lembretes enviados por serviços externos.
- As estatísticas não guardam um histórico de alterações nem datas de conclusão.
- A aplicação ainda necessita de testes adicionais em diferentes navegadores, resoluções e dispositivos antes de ser considerada pronta para produção.

**Não utilizar a versão demonstrativa para guardar informação confidencial ou dados sensíveis.**

## Possíveis evoluções futuras

A arquitetura e as decisões do projeto permitem pensar em futuras melhorias, sem as incluir nesta versão:

- Backend e base de dados.
- Registo, autenticação e recuperação de conta.
- Sincronização de tarefas entre dispositivos.
- Perfis pessoais e profissionais.
- Projetos e categorias.
- Quadros Kanban.
- Tarefas recorrentes e lembretes.
- Colaboração entre utilizadores e equipas.
- Permissões e gestão de espaços de trabalho.
- Histórico de atividade e estatísticas baseadas em datas reais de conclusão.
- Notificações e integrações externas.

Estas funcionalidades são possibilidades para uma evolução futura e não fazem parte do âmbito implementado nesta demonstração.

## Aprendizagens e desenvolvimento

O TaskFlow permitiu aplicar conhecimentos de desenvolvimento front-end num projeto com várias páginas e funcionalidades interligadas.

Durante o processo foram trabalhados conceitos como:

- Estruturação de páginas com HTML semântico.
- Separação de HTML, CSS e JavaScript.
- Organização de pastas e recursos.
- Criação de layouts e componentes reutilizáveis.
- Gestão de temas e preferências.
- Manipulação do DOM e tratamento de eventos.
- Armazenamento de dados no navegador.
- Renderização dinâmica de listas, calendários e gráficos.
- Validação de formulários.
- Feedback visual e acessibilidade.
- Testes manuais e validação de HTML.
- Revisão iterativa com base nos resultados observados no navegador.

Mais do que concluir uma atividade de formação, este projeto representou uma experiência de planeamento, tomada de decisões, implementação, teste e melhoria contínua de um produto digital.

---

## Autor e contexto

**Projeto:** TaskFlow — Organiza. Planeia. Conclui.  
**Tipo:** Aplicação web demonstrativa de produtividade.  
**Desenvolvimento:** Projeto individual desenvolvido com apoio de ferramentas de inteligência artificial.  
**Objetivo:** Formação, portefólio e base para possível evolução futura.

---

*TaskFlow — Pequenos passos. Grandes conquistas.*
