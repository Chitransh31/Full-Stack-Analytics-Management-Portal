# Full-Stack Analytics & Management Portal

A modern SaaS analytics suite featuring real-time user management, data visualization dashboards, and secure multi-level role-based access control. Built with Next.js, NestJS, PostgreSQL, and Docker.

![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?logo=typescript)
![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![NestJS](https://img.shields.io/badge/NestJS-10-red?logo=nestjs)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue?logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-Compose-blue?logo=docker)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-blue?logo=tailwindcss)

---

## Features

- **Real-Time Dashboard** — KPI cards, user growth charts, event distribution, and activity feeds powered by Recharts
- **User Management** — Full CRUD with paginated tables, search, role assignment, and user profiles
- **Analytics Engine** — Event recording, time-series trends, aggregation queries with date range filtering
- **Secure Authentication** — JWT access/refresh token strategy with Passport.js, bcrypt password hashing, and httpOnly cookie storage
- **Role-Based Access Control** — Four-level hierarchy (Super Admin > Admin > Manager > Viewer) enforced on both frontend and backend
- **Responsive UI** — Tailwind CSS utility-first styling with mobile-friendly sidebar and topbar layout
- **API Documentation** — Swagger UI auto-generated in development mode
- **Containerized** — Docker Compose orchestration with multi-stage builds for development and production

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | Next.js 14 (App Router) | SSR, routing, code splitting |
| Styling | Tailwind CSS 3.4 | Utility-first responsive design |
| Charts | Recharts | SVG-based data visualization |
| State (Client) | Zustand | Auth state, role checking |
| State (Server) | TanStack Query | API caching, background refetching |
| Backend | NestJS 10 | Modular REST API, DI, guards, interceptors |
| ORM | TypeORM | Entity mapping, migrations, query builder |
| Auth | Passport.js + JWT | Local, JWT, and JWT-Refresh strategies |
| Validation | class-validator | DTO validation with decorators |
| Database | PostgreSQL 16 | Relational data with JSONB support |
| Containerization | Docker + Docker Compose | Multi-service orchestration |

---

## Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   Next.js App    │────▶│   NestJS API     │────▶│   PostgreSQL    │
│   (Port 3000)    │◀────│   (Port 3001)    │◀────│   (Port 5432)   │
└─────────────────┘     └──────────────────┘     └─────────────────┘
         └───────────────────┴───────────────────────┘
                     Docker Compose
```

### Backend Modules
- **AuthModule** — Login, register, token refresh, logout (Passport strategies)
- **UsersModule** — User CRUD with repository pattern
- **RolesModule** — Role management (4-tier hierarchy)
- **AnalyticsModule** — Event recording and aggregation queries
- **DashboardModule** — Facade composing data from Users/Analytics/Sessions
- **SessionsModule** — Active session tracking
- **HealthModule** — API + database health check

### Frontend Pages
- `/login`, `/register` — Authentication forms
- `/dashboard` — KPI cards, growth chart, event pie chart, activity feed
- `/users` — Paginated user table with search, create/detail views
- `/analytics` — Date-filtered line charts, bar charts, pie charts
- `/settings` — Profile editing, password change

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) >= 20.x
- [Docker](https://www.docker.com/) & Docker Compose
- [Git](https://git-scm.com/)

### Option 1: Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/analytics-management-portal.git
   cd analytics-management-portal
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set secure values for `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET`.

3. **Start all services**
   ```bash
   # Development (with hot reload)
   docker-compose -f docker-compose.dev.yml up --build

   # Production
   docker-compose up --build
   ```

4. **Seed the database** (first time only)
   ```bash
   docker exec -it analytics_api_dev npm run seed
   ```

5. **Access the application**
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - API: [http://localhost:3001/api/v1](http://localhost:3001/api/v1)
   - Swagger Docs: [http://localhost:3001/api/docs](http://localhost:3001/api/docs) (dev only)
   - Health Check: [http://localhost:3001/api/v1/health](http://localhost:3001/api/v1/health)

### Option 2: Local Development (Without Docker)

1. **Start PostgreSQL** (install locally or use Docker for just the DB)
   ```bash
   docker run -d --name analytics_db \
     -e POSTGRES_DB=analytics_portal \
     -e POSTGRES_USER=postgres \
     -e POSTGRES_PASSWORD=postgres \
     -p 5432:5432 \
     postgres:16-alpine
   ```

2. **Install dependencies**
   ```bash
   # From the root directory
   cd backend && npm install
   cd ../frontend && npm install
   ```

3. **Set up environment**
   ```bash
   cp .env.example .env
   ```

4. **Start the backend**
   ```bash
   cd backend
   npm run start:dev
   ```

5. **Seed the database**
   ```bash
   cd backend
   npm run seed
   ```

6. **Start the frontend** (in a new terminal)
   ```bash
   cd frontend
   npm run dev
   ```

### Default Credentials
After seeding, you can log in with:
- **Email:** `admin@analytics-portal.com`
- **Password:** `Admin@123!`

---

## Project Structure

```
├── docker-compose.yml          # Production compose
├── docker-compose.dev.yml      # Development compose (hot reload)
├── .env.example                # Environment template
├── package.json                # Root workspace config
│
├── backend/                    # NestJS API
│   ├── src/
│   │   ├── main.ts             # Bootstrap (pipes, filters, interceptors, Swagger)
│   │   ├── app.module.ts       # Root module
│   │   ├── config/             # Environment, database, JWT, throttle configs
│   │   ├── common/             # Guards, decorators, interceptors, filters, DTOs
│   │   ├── database/           # Migrations, seeds
│   │   ├── modules/
│   │   │   ├── auth/           # JWT + Passport strategies
│   │   │   ├── users/          # User CRUD + entities
│   │   │   ├── roles/          # Role management
│   │   │   ├── analytics/      # Event recording + aggregation
│   │   │   ├── dashboard/      # Facade service
│   │   │   └── sessions/       # Session tracking
│   │   └── health/             # Health check endpoint
│   ├── Dockerfile              # Multi-stage production build
│   └── Dockerfile.dev          # Development with hot reload
│
├── frontend/                   # Next.js App Router
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/         # Login, Register pages
│   │   │   └── (dashboard)/    # Dashboard, Users, Analytics, Settings
│   │   ├── components/         # UI, layout, charts, feature components
│   │   ├── hooks/              # Custom React hooks (useAuth, useUsers, etc.)
│   │   ├── lib/                # API client, utilities, constants
│   │   ├── providers/          # Query, Auth providers
│   │   ├── stores/             # Zustand auth store
│   │   └── types/              # TypeScript interfaces
│   ├── middleware.ts            # Auth route protection
│   ├── Dockerfile              # Multi-stage production build
│   └── Dockerfile.dev          # Development with hot reload
│
└── docs/                       # Documentation
    ├── en/                     # English docs
    └── de/                     # German docs
```

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/v1/auth/register` | Register a new account |
| `POST` | `/api/v1/auth/login` | Login and receive tokens |
| `POST` | `/api/v1/auth/refresh` | Refresh access token (via cookie) |
| `POST` | `/api/v1/auth/logout` | Revoke tokens and logout |
| `GET` | `/api/v1/auth/me` | Get current user profile |

### Users (Admin+)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/v1/users` | List users (paginated, searchable) |
| `GET` | `/api/v1/users/:id` | Get user by ID |
| `POST` | `/api/v1/users` | Create user (Super Admin only) |
| `PATCH` | `/api/v1/users/:id` | Update user |
| `DELETE` | `/api/v1/users/:id` | Deactivate user (Super Admin only) |

### Analytics
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/v1/analytics/events` | Record an analytics event |
| `GET` | `/api/v1/analytics/events` | Query events (Manager+) |
| `GET` | `/api/v1/analytics/summary` | Aggregated statistics |
| `GET` | `/api/v1/analytics/trends` | Time-series trend data |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/v1/dashboard/summary` | KPI metrics |
| `GET` | `/api/v1/dashboard/charts/user-growth` | User growth chart data |
| `GET` | `/api/v1/dashboard/charts/events` | Event distribution data |
| `GET` | `/api/v1/dashboard/recent-activity` | Latest 20 events |

### Health
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/v1/health` | API + database health check |

---

## Authentication Flow

```
1. Login: email + password → POST /auth/login
2. Server validates → returns access token (body) + refresh token (httpOnly cookie)
3. Frontend stores access token in memory (Zustand)
4. API calls attach: Authorization: Bearer <access_token>
5. On 401: Axios interceptor silently refreshes via cookie → retries request
6. Logout: revokes all tokens, clears cookie
```

### Security Measures
- Passwords hashed with **bcrypt** (cost factor 10)
- Access tokens: **15-minute** expiry, stored in **memory only**
- Refresh tokens: **7-day** expiry, **httpOnly + Secure + SameSite=Strict** cookie
- Refresh token **rotation** on every use (old token revoked)
- **Helmet** for HTTP security headers
- **Rate limiting**: 60 requests/minute per IP
- **CORS** restricted to frontend origin
- **Input validation** via class-validator (whitelist mode)

---

## Role-Based Access Control

| Role | Level | Permissions |
|------|-------|------------|
| Super Admin | 4 | Full system access, manage admins, create/delete users |
| Admin | 3 | User management, all analytics |
| Manager | 2 | View analytics, manage team |
| Viewer | 1 | Read-only dashboard and analytics |

Roles are enforced both on the backend (NestJS guards) and frontend (conditional rendering).

---

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_HOST` | PostgreSQL host | `localhost` |
| `DB_PORT` | PostgreSQL port | `5432` |
| `DB_USERNAME` | Database username | `postgres` |
| `DB_PASSWORD` | Database password | `postgres` |
| `DB_NAME` | Database name | `analytics_portal` |
| `JWT_ACCESS_SECRET` | Secret for access tokens | `dev-access-secret` |
| `JWT_REFRESH_SECRET` | Secret for refresh tokens | `dev-refresh-secret` |
| `JWT_ACCESS_EXPIRES` | Access token expiry | `15m` |
| `JWT_REFRESH_EXPIRES` | Refresh token expiry | `7d` |
| `BACKEND_PORT` | API server port | `3001` |
| `CORS_ORIGIN` | Allowed CORS origin | `http://localhost:3000` |
| `NEXT_PUBLIC_API_URL` | API URL for frontend | `http://localhost:3001/api/v1` |

> **Important:** Change `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` to strong, random values in production.

---

## Scripts

### Backend
```bash
npm run start:dev     # Development with hot reload
npm run build         # Compile TypeScript
npm run start:prod    # Run compiled output
npm run seed          # Seed roles + admin user
npm run test          # Run unit tests
npm run test:e2e      # Run integration tests
```

### Frontend
```bash
npm run dev           # Development server
npm run build         # Production build
npm run start         # Serve production build
npm run test          # Run tests
npm run lint          # ESLint check
```

### Docker
```bash
docker-compose -f docker-compose.dev.yml up --build    # Dev environment
docker-compose up --build                              # Production
docker-compose down                                    # Stop all services
docker-compose down -v                                 # Stop + remove volumes
```

---

## License

This project is for educational and portfolio purposes.
