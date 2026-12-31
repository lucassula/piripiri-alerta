# Piripiri Alerta

> Plataforma web colaborativa de monitoramento urbano para registro, visualização georreferenciada e acompanhamento de ocorrências em **Piripiri - PI**.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Leaflet](https://img.shields.io/badge/Leaflet.js-199900?style=flat-square&logo=leaflet&logoColor=white)
![OpenStreetMap](https://img.shields.io/badge/OpenStreetMap-7EBC6F?style=flat-square&logo=openstreetmap&logoColor=white)

## Sumário

- [Proposta de Valor](#proposta-de-valor)
- [Funcionalidades](#funcionalidades)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Declaração de Uso de IA](#declaração-de-uso-de-ia)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Como Executar Localmente](#como-executar-localmente)
- [Como Contribuir](#como-contribuir)
- [Autor](#autor)

---

## Proposta de Valor

O **Piripiri Alerta** aproxima cidadãos e gestão pública ao oferecer um painel visual, simples e responsivo para mapear demandas urbanas nos bairros de Piripiri - PI. Em poucos cliques, é possível registrar problemas de infraestrutura, iluminação, coleta de lixo, acessibilidade ou focos de dengue, acompanhar a evolução do atendimento por status e visualizar indicadores consolidados em tempo real — tudo rodando diretamente no navegador, sem necessidade de servidor ou banco de dados externo.

---

## Funcionalidades

- **Mapa interativo georreferenciado**: centralizado em Piripiri - PI (`-4.2733, -41.7769`) com marcadores coloridos conforme o status da ocorrência e popups detalhados.
- **Cadastro de ocorrências integrado ao mapa**: clique em qualquer ponto do mapa para capturar latitude e longitude automaticamente ou deixe os campos em branco para usar as coordenadas padrão da cidade.
- **Filtros combinados**: filtragem em tempo real por **Categoria** (`Buraco`, `Iluminação`, `Lixo`, `Acessibilidade`, `Dengue`) e por **Status** (`Pendente`, `Em Análise`, `Resolvido`), sincronizando mapa e lista lateral.
- **Gestão operacional por card**: botões em cada ocorrência para alterar o status (`Pendente`, `Em Análise`, `Resolvido`), simulando o fluxo de atendimento pela prefeitura, além de botão para excluir registros de teste.
- **Indicadores dinâmicos**: cards no topo (`Total de Ocorrências`, `Pendentes`, `Em Análise` e `Resolvidas`) recalculados automaticamente a cada cadastro, alteração de status ou exclusão.
- **Persistência local**: armazenamento no `localStorage` do navegador, mantendo os registros salvos mesmo após recarregar a página, com 6 ocorrências fictícias iniciais em bairros reais de Piripiri - PI (`Centro`, `Floresta`, `Paciência`, `Prado`, `Caixa D'Água` e `São João`).

---

## Tecnologias Utilizadas

| Tecnologia | Finalidade no Projeto |
| :--- | :--- |
| **HTML5** | Estrutura semântica da interface, indicadores, filtros, mapa e formulário |
| **CSS3** | Layout responsivo (desktop, tablet e celular), variáveis de tema e estilização dos componentes |
| **JavaScript (ES6+)** | Lógica de cadastro, filtragem, atualização de status, exclusão e manipulação do DOM |
| **Leaflet.js / OpenStreetMap** | Renderização do mapa interativo via CDN, marcadores customizados, popups e captura de coordenadas |
| **LocalStorage** | Persistência das ocorrências diretamente no navegador do usuário |

---

## Declaração de Uso de IA

Este projeto contou com o apoio de ferramentas de Inteligência Artificial (**Antigravity / Gemini**) como assistente de desenvolvimento para aceleração na escrita da estrutura inicial, estilização responsiva, organização modular em JavaScript e documentação técnica. Todo o escopo, requisitos funcionais, validação e decisões de implementação foram conduzidos e revisados pelo autor.

---

## Estrutura do Projeto

```text
piripiri-alerta/
├── css/
│   └── style.css      # Estilos responsivos, tokens visuais e componentes
├── js/
│   ├── data.js        # Coordenadas de Piripiri - PI e ocorrências fictícias iniciais
│   ├── map.js         # Módulo Leaflet.js (mapa, marcadores, popups e clique no mapa)
│   └── app.js         # Lógica operacional (cadastro, filtros, status, exclusão e LocalStorage)
├── index.html         # Página principal da aplicação
└── README.md          # Documentação do projeto
```

---

## Como Executar Localmente

### Pré-requisitos

- [Git](https://git-scm.com/) instalado para clonar o repositório.
- Um navegador web moderno (Chrome, Edge, Firefox ou Safari).
- Conexão com a internet para carregamento do **Leaflet.js** (CDN), fonte **Inter** e camadas do **OpenStreetMap**.

### Passo a passo

1. Clone o repositório:

   ```bash
   git clone https://github.com/lucassula/piripiri-alerta.git
   ```

2. Acesse a pasta do projeto:

   ```bash
   cd piripiri-alerta
   ```

3. Abra o arquivo `index.html` diretamente no navegador (duplo clique no explorador de arquivos ou via extensão *Live Server* no VS Code).

> **Dica:** Os dados cadastrados ficam salvos no `localStorage` do navegador sob a chave `piripiri_alerta_ocorrencias`. Para restaurar apenas os 6 registros iniciais de demonstração, basta limpar o `localStorage` nas ferramentas de desenvolvedor do navegador (`F12`).

---

## Como Contribuir

Contribuições são bem-vindas! Este projeto adota o fluxo **GitHub Flow**, branches padronizadas (`feature/`) e o padrão **Conventional Commits** para manter o histórico limpo e organizado.

### Fluxo de trabalho (GitHub Flow)

1. Certifique-se de que sua branch `main` local está atualizada:

   ```bash
   git checkout main
   git pull origin main
   ```

2. Crie uma nova branch a partir da `main` usando o prefixo `feature/` (ou `fix/` para correções):

   ```bash
   git checkout -b feature/nome-da-funcionalidade
   ```

3. Faça suas alterações e registre commits claros seguindo **Conventional Commits**:

   ```bash
   git add .
   git commit -m "feat: adiciona filtro de busca por bairro"
   ```

4. Envie a branch para o repositório remoto:

   ```bash
   git push -u origin feature/nome-da-funcionalidade
   ```

5. Abra um **Pull Request** no GitHub descrevendo as mudanças realizadas e aguarde a revisão para merge na `main`.

### Padrão de Commits (Conventional Commits)

Utilize o formato `<tipo>: <descrição curta no imperativo>`:

- `feat:` nova funcionalidade (ex.: `feat: adiciona exportação de ocorrências em CSV`)
- `fix:` correção de bug (ex.: `fix: corrige validação de coordenadas negativas`)
- `style:` ajustes visuais/CSS sem mudança de lógica (ex.: `style: melhora espaçamento dos cards no mobile`)
- `refactor:` refatoração de código sem alterar comportamento (ex.: `refactor: extrai validação do formulário`)
- `docs:` atualizações de documentação (ex.: `docs: atualiza instruções de execução no README`)

---

## Autor

**Lucas Vinicius Morais Silva** — Instituto Federal do Piauí (**IFPI**)
