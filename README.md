# Concept BPO — Multi-Tenant Micro-Architecture

Prueba técnica Full-Stack. Implementa un "Slice Vertical" de arquitectura multi-tenant con aislamiento de datos, control de acceso por roles y gestión de estado global.

## Backend

**Stack:** Node.js · Express · TypeScript · PostgreSQL 16 · Docker · pnpm

### Levantar con Docker

**Requisitos:** Docker Desktop corriendo · puertos `4000` y `5432` libres.

```bash
git clone <url-del-repo>
cd concept/backend
cp .env.example .env
docker compose up --build
```

Al iniciar, el contenedor ejecuta el seed automáticamente.

- **API:** http://localhost:4000

### Levantar en local (sin Docker)

**Requisitos:** Node.js 20+ · pnpm · PostgreSQL 16 local.

**1. Base de datos** — ejecutar el script SQL de inicialización:

```bash
psql -U <usuario> -d <base_de_datos> -f backend/db/init.sql
```

Crea las tablas `tenants`, `users` y `records` con datos de prueba.

**2. Backend:**

```bash
cd backend
cp .env.example .env    # editar POSTGRES_HOST=localhost y demás valores
pnpm install
pnpm seed               # crear usuarios (solo la primera vez)
pnpm dev                # http://localhost:4000
```

### Variables de entorno (`backend/.env`)

| Variable            | Descripción                          | Ejemplo                 |
| ------------------- | ------------------------------------ | ----------------------- |
| `PORT`              | Puerto del servidor Express          | `4000`                  |
| `POSTGRES_HOST`     | Host de PostgreSQL                   | `localhost` / `db`      |
| `POSTGRES_PORT`     | Puerto de PostgreSQL                 | `5432`                  |
| `POSTGRES_USER`     | Usuario de la base de datos          | `concept_user`          |
| `POSTGRES_PASSWORD` | Contraseña                           | `concept_pass`          |
| `POSTGRES_DB`       | Nombre de la base de datos           | `concept_db`            |
| `JWT_SECRET`        | Clave secreta para firmar JWT (≥16c) | `super_secret_key`      |
| `JWT_EXPIRES_IN`    | Duración del token                   | `8h`                    |
| `CORS_ORIGINS`      | Orígenes permitidos (coma como sep.) | `http://localhost:5173` |

### Usuarios de prueba

| Empresa | Slug     | Email            | Contraseña | Rol   |
| ------- | -------- | ---------------- | ---------- | ----- |
| ACME    | `acme`   | admin@acme.com   | concept123 | ADMIN |
| ACME    | `acme`   | user@acme.com    | concept123 | USER  |
| Globex  | `globex` | admin@globex.com | concept123 | ADMIN |
| Globex  | `globex` | user@globex.com  | concept123 | USER  |

> Los usuarios de ACME **no pueden** acceder a datos de Globex y viceversa.

### API Reference

Todas las rutas protegidas requieren:

- `X-Tenant-ID: <uuid-del-tenant>`
- `Authorization: Bearer <jwt>`

#### Autenticación

| Método | Ruta                        | Auth | Descripción                                     |
| ------ | --------------------------- | ---- | ----------------------------------------------- |
| `GET`  | `/api/v1/auth/tenant/:slug` | No   | Resuelve slug → ID del tenant                   |
| `POST` | `/api/v1/auth/login`        | No\* | Login, devuelve JWT (\* requiere `X-Tenant-ID`) |

#### Registros

| Método | Ruta                                | Rol   | Descripción                |
| ------ | ----------------------------------- | ----- | -------------------------- |
| `GET`  | `/api/v1/records?limit=10&offset=0` | USER+ | Listar registros paginados |
| `POST` | `/api/v1/records`                   | USER+ | Crear registro             |

### Arquitectura de seguridad

```
Cliente HTTP
  │  X-Tenant-ID: <uuid>
  │  Authorization: Bearer <jwt>
  ▼
identifyTenant middleware
  │  Lee X-Tenant-ID, valida en BD, adjunta req.tenant
  ▼
checkAuth middleware
  │  1. Verifica firma del JWT
  │  2. Compara payload.tenantId === req.tenant.id  ← clave del aislamiento
  │  3. Verifica rol (ADMIN / USER) si se requiere
  ▼
Controller → Service → PostgreSQL
  │  Todas las queries filtran WHERE tenant_id = req.tenant.id
  │  Nunca confía en datos del cliente para el filtro
  ▼
Response
```

**Garantía de aislamiento:** incluso si un usuario malintencionado envía un
`X-Tenant-ID` ajeno, el backend rechaza la petición porque el `tenantId`
dentro del JWT firmado no coincide con ese header.

### Scripts disponibles

| Comando      | Descripción                                    |
| ------------ | ---------------------------------------------- |
| `pnpm dev`   | Inicia el servidor en modo watch               |
| `pnpm build` | Compila TypeScript a `dist/`                   |
| `pnpm start` | Ejecuta el build compilado                     |
| `pnpm seed`  | Inserta usuarios de prueba en la base de datos |

## Frontend

**Stack:** React · Vite · TypeScript · Tailwind CSS 4 · Redux Toolkit · TanStack Query · React Router · Axios

> El frontend y el backend son **proyectos independientes**: no comparten red de Docker. El navegador llama al backend directamente mediante `VITE_API_URL`.

### Levantar con Docker

**Requisitos:** Docker Desktop corriendo · backend ya levantado · puerto `3000` libre.

```bash
cd concept/frontend
cp .env.example .env
docker compose up --build
```

- **App:** http://localhost:3000

`VITE_API_URL` se inyecta como build arg en la imagen (Nginx sirve los estáticos).

### Levantar en local (sin Docker)

**Requisitos:** Node.js 20+ · pnpm · backend corriendo en `http://localhost:4000`.

```bash
cd frontend
cp .env.example .env
pnpm install
pnpm dev                # http://localhost:5173
```

### Variables de entorno (`frontend/.env`)

| Variable       | Descripción                          | Ejemplo                        |
| -------------- | ------------------------------------ | ------------------------------ |
| `APP_PORT`     | Puerto expuesto del contenedor Nginx | `3000`                         |
| `VITE_API_URL` | URL base del backend (build-time)    | `http://localhost:4000/api/v1` |
