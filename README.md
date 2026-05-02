# TrackSales API

Estrutura inicial de uma API REST em JavaScript com Express, autenticacao JWT, conexao com MongoDB e documentacao via Swagger.

## Stack

- Node.js + Express
- MongoDB + Mongoose
- JWT (`jsonwebtoken`)
- Hash de senha com `bcryptjs`
- Swagger UI (`/api/docs`)
- Variaveis de ambiente com `dotenv`

## Arquitetura de Camadas

O projeto foi organizado com as seguintes camadas em `src/`:

- `routes`: definicao de rotas e composicao de endpoints
- `middlewares`: autenticacao JWT e tratamento global de erros
- `controllers`: entrada/saida HTTP
- `services`: regras de negocio e autenticacao
- `models`: schemas Mongoose
- `config`: configuracoes de ambiente, banco e Swagger

## Estrutura

```txt
src/
  app.js
  server.js
  config/
  controllers/
  middlewares/
  models/
  routes/
  services/
swagger.yaml
.env.example
```

## Configuracao de Ambiente

1. Copie o arquivo de exemplo:

```bash
cp .env.example .env
```

2. Ajuste os valores no `.env`:

- `PORT`
- `MONGODB_URI`
- `JWT_SECRET`
- `BASE_URL`

## Scripts

- `npm run start`: inicia a API de forma estatica
- `npm run dev`: inicia com `nodemon` (auto-reload em alteracoes)

## Endpoints Iniciais

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/protected` (requer token JWT em `Authorization: Bearer <token>`)
- `GET /api/docs` (Swagger UI)

## Como executar

```bash
npm install
npm run dev
```
