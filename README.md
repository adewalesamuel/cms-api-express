# CMS API

A RESTful API for a Content Management System built with **Express**, **TypeScript**, **Sequelize**, and **SQLite**. The project follows a modular, layered architecture that separates concerns into core services, repositories, entities, and routes, making it easy to extend and maintain.

---

## Framework & Dependencies

- **Runtime**: Node.js
- **Framework**: Express.js (v5)
- **Language**: TypeScript (v7)
- **ORM**: Sequelize (v6) with SQLite (sqlite3)
- **Middleware**: helmet, cors, compression, cookie‑parser, rate‑limit, morgan
- **Validation**: zod
- **Testing**: vitest
- **Linting**: eslint
- **Others**: dotenv, morgan, express-rate-limit, etc.

---

## Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/adewalesamuel/cms-api-express
   cd cms-api
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Copy the example environment file and adjust as needed:

   ```bash
   cp .env.exemple .env
   ```

   The `.env` file (shown below) contains the following variables:

   ```env
   NODE_ENV=development
   PORT=3000
   API_PREFIX=/api

   # Database (SQLite by default)
   DB_DRIVER=
   DB_HOSTNAME=
   DB_PORT=
   DB_DATABASE=app.db
   DB_USERNAME=
   DB_PASSWORD=
   DB_POOL_MAX=100
   ```

4. **Database setup**

   The project uses SQLite by default. The database file (`app.db`) is created on first run. If you wish to use another database driver, set `DB_DRIVER` accordingly and adjust the Sequelize configuration.

5. **Build the TypeScript source**

   ```bash
   npm run build
   ```

   This compiles `src/` into `dist/`.

6. **Run the server**

   - **Development** (with hot‑reload):

     ```bash
     npm run dev
     ```

   - **Production**:

     ```bash
     npm start
     ```

     The server will listen on the port defined in `.env` (default `3000`) and automatically sync Sequelize models.

---

## Folder Structure & Architecture

```
src/
├─ app.ts          # Express app configuration & route registration
├─ server.ts       # Entry point that creates the HTTP server
├─ config.ts       # Environment‑based configuration (port, db, apiPrefix)
├─ constants.ts    # Application constants (rate‑limit window, etc.)
├─ db.ts           # Sequelize instance export
├─ model-registry.ts # Central registry of all models
├─ cores/          # Feature‑specific modules (each sub‑folder is a domain)
│   ├─ agencie/
│   ├─ blog-categorie/
│   ├─ blog-post/
│   ├─ blog-post-image/
│   ├─ comments/
│   ├─ contact-request/
│   ├─ faq/
│   ├─ job/
│   ├─ job-application/
│   ├─ job-offer/
│   └─ … (other feature folders)
│
├─ middlewares/    # Express middleware (error handler, not‑found handler, etc.)
├─ routes/         # Feature routers (user, agencie, blog‑post, …)
├─ schemas/        # Zod validation schemas
├─ utils/          # Helper functions
├─ logs/           # Log configuration
├─ static/         # Static assets
├─ tests/          # Test files
├─ .env            # Environment variables (generated from .env.exemple)
└─ .env.exemple    # Example environment file
```

### Core Module Layout (example: `src/core/user`)

Each feature module follows a consistent pattern:

```
user/
├─ entity.ts        # Data shape / type definition
├─ factory.ts       # Factory helper for creating instances
├─ interfaces.ts    # TypeScript interfaces for repository/service
├─ repository.ts    # Database query logic (Sequelize DAO)
├─ service.ts       # Business logic
├─ validator.ts     # Input validation (zod)
└─ … (other helpers)
```

### High‑level Architecture

1. **Presentation Layer** – `app.ts` and `server.ts` configure Express middleware, security headers, CORS, rate limiting, and mount all feature routers.
2. **Routing Layer** – Each router (`src/routes/*.ts`) delegates to the corresponding service.
3. **Service Layer** – `src/core/*/service.ts` contains the business logic, calling repositories for data operations.
4. **Repository Layer** – `src/core/*/repository.ts` encapsulates Sequelize interactions, exposing clean methods to the service layer.
5. **Entity/Interface Layer** – `entity.ts` defines the data shape; `interfaces.ts` defines contracts for repository and service.
6. **Validation Layer** – `validator.ts` (and `schemas/`) uses Zod to validate inbound payloads before they reach the service.
7. **Configuration** – `config.ts` reads environment variables; `constants.ts` holds static values (rate‑limit settings).
8. **Database** – Sequelize model registry (`model-registry.ts`) auto‑loads all models from `src/models/`. Synchronization is handled in `server.ts` (`sequelize.sync({alter:true})`).

This modular structure allows adding new features by simply creating a new folder under `src/core/` and registering its router in `app.ts`. The separation of concerns makes testing and maintenance straightforward.

---

## Available Scripts

| Script      | Description                |
| ----------- | -------------------------- |
| `npm run build`   | Compile TypeScript to `dist/` |
| `npm run start`   | Start the production server (`node dist/server.js`) |
| `npm run dev`     | Start the development server with nodemon/tsx |
| `npm run lint`    | Run ESLint on `src/**/*.ts` |
| `npm test` / `vitest` | Run the test suite |

---
