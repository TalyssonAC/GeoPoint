# GeoPoint — Backend

API REST para gerenciamento de pontos geográficos, desenvolvida com Java, Spring Boot e PostgreSQL.

## Tecnologias

- Java
- Spring Boot
- Spring JDBC
- PostgreSQL
- Maven

## Funcionalidades

- Cadastro de pontos geográficos.
- Listagem de todos os pontos.
- Consulta de ponto por identificador.
- Atualização de pontos.
- Exclusão de pontos.
- Validação de dados.
- Tratamento de erros.
- Persistência dos dados em PostgreSQL.

## Estrutura

A aplicação utiliza uma arquitetura organizada em camadas:

- **Controller:** recebe e responde às requisições HTTP.
- **Service:** aplica as regras de negócio e validações.
- **Repository:** realiza as operações com o banco de dados.
- **Entity:** representa os dados do ponto geográfico.
- **DTO:** organiza os dados enviados e recebidos pela API.

## Requisitos

- Java 17 ou superior.
- PostgreSQL.
- Maven (o projeto disponibiliza Maven Wrapper).

## Configuração

Crie um banco de dados PostgreSQL chamado:

```sql
CREATE DATABASE geopoint;
```

Configure as variáveis de ambiente no PowerShell:

```powershell
$env:DB_USERNAME = 'postgres'
$env:DB_PASSWORD = 'SUA_SENHA'
```

## Executando a aplicação

Na raiz do projeto, execute:

```powershell
.\mvnw.cmd spring-boot:run
```

A API será executada em:

`http://localhost:8080`

## Endpoints

| Método HTTP | Endpoint | Descrição |
|---|---|---|
| GET | `/api/points` | Listar pontos |
| GET | `/api/points/{id}` | Buscar ponto por ID |
| POST | `/api/points` | Cadastrar ponto |
| PUT | `/api/points/{id}` | Atualizar ponto |
| DELETE | `/api/points/{id}` | Excluir ponto |

## Exemplos de dados

```json
{
  "name": "Parque Central",
  "description": "Área de lazer",
  "latitude": -28.262,
  "longitude": -52.408
}
```
