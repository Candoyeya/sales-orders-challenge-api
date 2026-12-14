# Sales Orders API Challenge

REST API for sales order management: create, query (with filters) and cancel sales orders, backed by a product catalog with frozen pricing per order.

## Project structure

```
sales-orders-challenge-api/
├── docker-compose.yml       # orchestrates the db, api and web services together
├── .env.example             # environment variable template
├── backend/
│   ├── Dockerfile           # backend image (multi-stage, non-root, healthcheck)
│   ├── package.json
│   ├── src/
│   │   ├── config/          # Sequelize database configuration
│   │   ├── controllers/     # HTTP request/response handling
│   │   ├── middlewares/     # error handling, request validation
│   │   ├── migrations/      # Sequelize schema migrations
│   │   ├── models/          # Sequelize models and associations
│   │   ├── repositories/    # data access layer (wraps Sequelize)
│   │   ├── routes/
│   │   ├── seeders/         # initial catalog data
│   │   ├── services/        # business logic (pricing, mapping, orchestration)
│   │   ├── utils/
│   │   ├── app.js           # Express app setup
│   │   └── server.js        # entry point
│   └── tests/unit/          # Jest unit tests
├── frontend/                 # Angular UI: item/order creation and order query screens
│   ├── Dockerfile            # frontend image (multi-stage: build with Node, serve with Nginx)
│   ├── nginx.conf            # SPA routing fallback for Angular Router
│   ├── package.json
│   └── src/
│       ├── app/
│       │   ├── core/
│       │   │   ├── models/       # TypeScript interfaces mirroring API responses
│       │   │   └── services/     # HTTP data access (ItemService, OrderService)
│       │   └── features/
│       │       ├── item-form/      # catalog item creation
│       │       ├── order-form/     # order creation with dynamic item rows
│       │       └── order-query/    # order search by date and status
│       └── styles.css        # design tokens (colors, typography, spacing)
├── postman/
│   └── SalesOrdersAPI.postman_collection.json
└── docs/
    └── database-schema.md   # database design and schema rationale
```

## Requirements

- [Docker](https://www.docker.com/) and Docker Compose (recommended way to run the project).
- Node.js `26.15.0` (LTS) and npm `11.21.3` — only if you want to run the backend or the frontend outside Docker. Matching versions avoid `EBADENGINE` warnings from the project's dependencies.
- PostgreSQL `19` reachable at the host/port configured in `.env`, if not using the Docker Compose database service.

## Environment variables

Copy `.env.example` to `.env` at the project root and fill in real values:

| Variable | Description |
|---|---|
| `DB_USER` | PostgreSQL username |
| `DB_PASSWORD` | PostgreSQL password |
| `DB_NAME` | PostgreSQL database name |
| `DB_PORT` | Host port PostgreSQL is published on (container always uses `5432` internally) |
| `PORT` | Port the API listens on |

```bash
cp .env.example .env
```

## Running the project

### Option A — Docker Compose (recommended)

Builds and starts the database, the API and the web interface together; the API waits for the database's health check before starting.

```bash
docker compose up --build
```

The API will be available at `http://localhost:${PORT}` (default `3000`), and the web interface at `http://localhost:8080`.

### Option B — Backend only, outside Docker

Requires a PostgreSQL instance reachable at the host/port configured in `.env`.

```bash
cd backend
npm install
npm run dev
```

### Option C — Frontend only, outside Docker

Requires the API reachable at `http://localhost:3000` (either via Docker Compose or Option B).

```bash
cd frontend
npm install
npm start
```

The Angular dev server will be available at `http://localhost:4200`.

## Generating the database schema

With PostgreSQL reachable (either via `docker compose up` or a local instance), run the migrations and seed the initial catalog from the `backend/` folder:

```bash
cd backend
npm install
npm run migrate-db
npm run seed-db
```

- `npm run migrate-undo` reverts the last migration.
- `npm run seed-undo` removes the seeded catalog data.

See [`docs/database-schema.md`](docs/database-schema.md) for the full schema design and the reasoning behind it (frozen pricing, naming conventions, relationships).

## Running tests

```bash
cd backend
npm test
```

Unit tests cover order totals calculation (including rounding), the frozen-pricing rule, and the guard against cancelling an already-cancelled order — run with mocked repositories, no database required.

## Importing the Postman collection

1. Open Postman.
2. **Import** → select `postman/SalesOrdersAPI.postman_collection.json`.
3. The collection includes a `baseUrl` variable (default `http://localhost:3000`) — update it if you changed `PORT` in `.env`.
4. Every request has at least one saved example response for reference.

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Server health check |
| `POST` | `/items` | Create a catalog item |
| `GET` | `/items` | List catalog items |
| `PATCH` | `/items/:id` | Update a catalog item's price |
| `POST` | `/orders` | Create a sales order (freezes current catalog prices) |
| `GET` | `/orders` | List orders, optionally filtered by `createdFrom`/`createdTo`/`cancelledFrom`/`cancelledTo` |
| `GET` | `/orders/:id` | Get a single order by id |
| `PATCH` | `/orders/:id/cancel` | Cancel an order |

## Frontend

An optional Angular web interface is included, covering:

- **Item creation** — add catalog items with name and price.
- **Order creation** — select a customer name and multiple catalog items with quantities; prices are frozen at creation time.
- **Order query** — search orders by creation date range and status (active/cancelled), with an expandable view of each order's items, subtotal, tax and total.

## License

MIT — see [`LICENSE`](LICENSE).