# GeoPoint

Sistema web de gerenciamento e visualização de pontos geográficos, desenvolvido como projeto acadêmico. A aplicação permite cadastrar, consultar, editar e excluir pontos geográficos, apresentando os registros em um mapa interativo.

## Sobre o projeto

O GeoPoint foi desenvolvido com o objetivo de permitir o gerenciamento de pontos geográficos por meio de uma interface web integrada a uma API REST.

A aplicação permite que o usuário visualize pontos cadastrados em um mapa, registre novos locais utilizando latitude e longitude e gerencie os registros existentes.

## Funcionalidades

- Login demonstrativo.
- Cadastro demonstrativo de usuário.
- Visualização dos pontos em mapa interativo.
- Cadastro de pontos geográficos.
- Consulta de detalhes.
- Edição de registros.
- Exclusão de registros.
- Listagem de pontos em tabela.
- Filtro de pontos por nome.

## Tecnologias utilizadas

### Backend

- Java
- Spring Boot
- Spring JDBC
- PostgreSQL
- Maven

### Frontend

- React
- JavaScript
- Vite
- React Router DOM
- Leaflet
- React Leaflet
- OpenStreetMap
- CSS

## Arquitetura do projeto

O projeto está dividido em duas aplicações:

- **Backend:** responsável pela API REST, validações, regras de negócio e persistência dos dados no PostgreSQL.
- **Frontend:** responsável pela interface do usuário, mapa interativo e interação com a API.

## Estrutura do projeto

```text
G2/
├── README.md
├── GeoPoint API/
│   └── Backend Spring Boot
└── GeoPoint Front/
    └── Frontend React
```

## Como executar

Para executar o projeto, é necessário iniciar o Backend e o Frontend separadamente.

### Backend

Consulte o README localizado na pasta `GeoPoint` para instruções de configuração e execução da API.

### Frontend

Consulte o README localizado na pasta `geopontos` para instruções de instalação das dependências e execução da interface web.

## API

A API REST disponibiliza os seguintes endpoints:

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/points` | Lista todos os pontos |
| GET | `/api/points/{id}` | Consulta um ponto específico |
| POST | `/api/points` | Cadastra um novo ponto |
| PUT | `/api/points/{id}` | Atualiza um ponto |
| DELETE | `/api/points/{id}` | Exclui um ponto |

## Autenticação

O sistema possui telas de login e cadastro demonstrativas, implementadas no Frontend. A autenticação não é integrada ao Backend e não possui persistência real de usuários.

## Capturas de tela

Inserir capturas de tela da aplicação:

- Login.
- Cadastro de usuário.
- Mapa principal.
- Cadastro de ponto.
- Listagem de pontos.
- Detalhes e edição.

## Dev

* Talysson antonio da costa
