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
- `MONGODB_DATABASE` (padrao: `TrackSalesDB`)
- `MONGODB_USER` (opcional)
- `MONGODB_PASSWORD` (opcional)
- `MONGODB_AUTH_SOURCE` (padrao: `admin`)
- `JWT_SECRET`
- `BASE_URL`

### Conexao com MongoDB

Defina `MONGODB_URI` de acordo com o tipo de banco que voce esta usando:

- MongoDB local:

```env
MONGODB_URI=mongodb://127.0.0.1:27017
MONGODB_DATABASE=TrackSalesDB
```

- MongoDB Atlas:

```env
MONGODB_URI=mongodb+srv://<usuario>:<senha>@<cluster>.mongodb.net/?retryWrites=true&w=majority
MONGODB_DATABASE=TrackSalesDB
```

- Com credenciais informadas separadamente (ex.: via linha de comando):

```env
MONGODB_URI=mongodb+srv://<cluster>.mongodb.net/?retryWrites=true&w=majority
MONGODB_USER=<usuario>
MONGODB_PASSWORD=<senha>
MONGODB_AUTH_SOURCE=admin
MONGODB_DATABASE=TrackSalesDB
```

Observacao: a API sempre conecta no banco `TrackSalesDB` via `MONGODB_DATABASE`. Se o banco ainda nao existir, ele sera criado automaticamente pelo MongoDB no primeiro insert.

Checklist rapido para evitar erro de conexao:

- No Atlas, libere o IP do cliente em *Network Access*.
- No Atlas, garanta que o usuario/senha em `Database Access` estao corretos.
- Em senha com caracteres especiais (`@`, `#`, `/`), use URL encode.
- Em banco local, confirme se o servico MongoDB esta ativo.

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
