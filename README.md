# GeoPoint — Frontend

Interface web do projeto GeoPoint, desenvolvida em React, que permite visualizar e gerenciar pontos geográficos por meio de um mapa interativo e de uma interface de cadastro, consulta, edição e exclusão.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- React Router DOM
- Leaflet
- React Leaflet
- OpenStreetMap
- CSS

## Funcionalidades

- Login demonstrativo.
- Cadastro demonstrativo de usuário.
- Visualização dos pontos geográficos em mapa interativo.
- Exibição de marcadores no mapa.
- Cadastro de novos pontos.
- Consulta de detalhes dos pontos cadastrados.
- Edição de pontos.
- Exclusão de pontos.
- Listagem de pontos em tabela.
- Filtro de pontos por nome.

## Estrutura do projeto

```text
geopontos/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   ├── App.css
│   ├── global.css
│   └── main.jsx
├── package.json
└── README.md
```

## Requisitos

- Node.js
- npm
- Backend GeoPoint em execução

## Instalação

Clone o repositório e entre na pasta do projeto.

Instale as dependências:

```bash
npm install
```

## Executando a aplicação

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O frontend estará disponível em:

`http://localhost:5173`

## Integração com Backend

O frontend utiliza a API REST do GeoPoint para realizar operações de cadastro, consulta, atualização e exclusão de pontos geográficos.

API local:

`http://localhost:8080`

## Login demonstrativo

O sistema possui uma tela de login simulada para demonstração da interface.

Credenciais:

- **E-mail:** `batata@gmail.com`
- **Senha:** `1234`

O cadastro de usuário também é demonstrativo e não utiliza autenticação real ou persistência de contas no Backend.

## Capturas de tela

Adicionar capturas de tela das principais funcionalidades:

- Tela de login.
- Tela de cadastro de usuário.
- Mapa principal com os pontos cadastrados.
- Cadastro de ponto.
- Listagem e filtro de pontos.
- Tela de detalhes.
- Tela de edição.

## Desenvolvedor
- Talysson da costa