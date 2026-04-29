# Rick and Morty Explorer

Projeto academico desenvolvido para a Unidade 3 da disciplina de Programacao Web, com foco em interatividade usando JavaScript ES6+ e consumo de API publica.

## Objetivo

Criar um website que busca e exibe dados de personagens famosos usando HTML, CSS e JavaScript. O projeto utiliza a Rick and Morty API para demonstrar como o front-end pode fazer requisicoes HTTP, receber dados em JSON e atualizar a interface sem recarregar a pagina.

## API utilizada

Rick and Morty API:

```text
https://rickandmortyapi.com/
```

A API e gratuita e nao exige token de acesso.

## Funcionalidades

- Listagem de personagens vindos da API.
- Busca por nome.
- Filtro por status: todos, vivos, mortos e desconhecidos.
- Cards com imagem, nome, especie, origem e status.
- Modal com detalhes do personagem.
- Paginacao com botoes anterior e proxima.
- Mensagem de carregamento.
- Tratamento de erro quando nenhum resultado e encontrado.
- Interface responsiva para desktop, tablet e celular.

## Conceitos aplicados

- HTML5 semantico.
- CSS3 responsivo.
- JavaScript ES6+.
- `const` e `let`.
- Funcoes.
- Eventos.
- Manipulacao do DOM.
- Arrays e objetos.
- `fetch`.
- `async` e `await`.
- JSON.
- Tratamento de erros com `try/catch`.

## Estrutura

```text
rick-and-morty-explorer/
+-- index.html
+-- README.md
+-- css/
|   +-- style.css
+-- js/
    +-- app.js
```

## Como visualizar

Abra o arquivo `index.html` no navegador.

Como o projeto consome uma API externa, e necessario estar conectado a internet para carregar os personagens.
