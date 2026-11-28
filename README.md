
# MangaVerse

## Sobre o projeto

O MangaVerse é uma aplicação web desenvolvida para apresentar uma biblioteca de mangás e personagens, permitindo que os usuários explorem títulos, consultem informações, realizem buscas e favoritem suas obras preferidas.

O projeto foi desenvolvido como atividade acadêmica da disciplina de Desenvolvimento Web.

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- HTML
- CSS
- JSON
- Git e GitHub

## Como executar o projeto

Pré-requisitos: Node.js e npm instalados.

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse o endereço apresentado no terminal.

## Funcionalidades

- Biblioteca com 10 mangás.
- Exibição de título, autor, gênero, ano e imagem.
- Listagem secundária de 3 personagens.
- Interface responsiva.
- Sistema de favoritos.
- Carregamento assíncrono de dados.
- Indicador de carregamento.
- Tratamento de erros.
- Busca em tempo real.
- Persistência local dos favoritos.

## Fonte dos dados

A listagem principal utiliza o arquivo JSON localizado em:

`public/mangas.json`

Os dados são carregados utilizando a API nativa fetch dentro do hook useEffect.

A listagem secundária de personagens permanece utilizando um vetor local, localizado em:

`src/data/personagens.ts`

Os tipos utilizados pela aplicação estão definidos em:

`src/data/tipos.ts`

## Fase 4 - Consumo de dados externos

Nesta fase, a listagem principal deixou de utilizar um vetor estático no TypeScript e passou a consumir dados de um arquivo JSON.

Foram implementados estados de carregamento e erro, mantendo a tipagem dos dados e a organização dos componentes.

## Desafios bonificados

### Persistência local

Os favoritos são armazenados no localStorage do navegador.

O useEffect sincroniza o estado dos favoritos com o armazenamento local, permitindo que as preferências sejam mantidas mesmo após atualizar a página.

### Busca em tempo real

Foi implementado um campo de pesquisa controlado pelo useState.

A filtragem permite pesquisar mangás pelo título, autor ou gênero, atualizando os resultados a cada digitação, sem realizar novas requisições.

## Decisões técnicas

- Utilização de fetch nativo, sem bibliotecas adicionais.
- Separação entre dados, tipos e componentes.
- Utilização de JSON local como fonte de dados.
- Persistência dos favoritos por meio do ID de cada mangá.
- Filtragem dos dados diretamente no cliente.
- Reutilização dos componentes desenvolvidos nas fases anteriores.
- Estilização utilizando CSS.

## Dependências adicionais

Nenhuma dependência adicional foi instalada na Fase 4.
