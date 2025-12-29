# Permit Request Service Portal

A modern, full-stack monorepo application for managing permit applications with a Nuxt 4 frontend, NestJS backend, and PostgreSQL database. The application features a BFF (Backend for Frontend) architecture using Nuxt server routes as an API Gateway, multi-language support (Arabic/English), and RTL layout support.

## Table of Contents

- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Environment Variables](#environment-variables)
- [Getting Started](#getting-started)
- [Development](#development)
- [API Gateway Pattern](#api-gateway-pattern)
- [Database Management](#database-management)
- [Features](#features)
- [Demo](#demo)

## Architecture

This project follows a **monorepo architecture** with a clear separation between frontend and backend services:

```
┌─────────────────┐
│   Nuxt Frontend │
│   (Port 3000)   │
└────────┬────────┘
         │
         │ API Gateway (Nuxt Server Routes)
         │ /api/permits/*
         │
┌────────▼────────┐
│  NestJS Backend │
│   (Port 3001)   │
└────────┬────────┘
         │
         │ Prisma ORM
         │
┌────────▼────────┐
│   PostgreSQL    │
│   (Port 5432)   │
└─────────────────┘
```

### Key Architectural Decisions

1. **BFF Pattern (Backend for Frontend)**: Nuxt server routes act as an API Gateway, proxying requests to the NestJS backend. This provides:
   - Security: Backend URL is never exposed to the client
   - Flexibility: Easy to add authentication, rate limiting, or request transformation
   - Single origin: Avoids CORS issues

2. **Monorepo Structure**: Both frontend and backend are in the same repository for:
   - Shared types and utilities
   - Easier development workflow
   - Coordinated deployments

3. **Type Safety**: TypeScript throughout the stack ensures type safety from database to UI

## Technology Stack

### Frontend
- **Nuxt 4**: Vue.js framework with SSR and server routes
- **Vue 3.5**: Progressive JavaScript framework with Composition API
- **TypeScript**: Type-safe JavaScript
- **@nuxtjs/i18n**: Internationalization (Arabic/English)
- **Prisma Client**: Type-safe database access (for server-side)

### Backend
- **NestJS 11**: Progressive Node.js framework
- **TypeScript**: Type-safe JavaScript
- **Prisma**: Next-generation ORM
- **PostgreSQL**: Relational database

### Infrastructure
- **Docker & Docker Compose**: Containerization and orchestration
- **PostgreSQL 16**: Database server

## Project Structure

```
challenge-v3/
├── apps/
│   ├── frontend-nuxt/          # Nuxt 4 frontend application
│   │   ├── app/
│   │   │   ├── assets/         # CSS and static assets
│   │   │   ├── components/     # Vue components
│   │   │   ├── composables/    # Vue composables
│   │   │   ├── layouts/        # Layout components
│   │   │   ├── pages/          # Route pages
│   │   │   ├── plugins/        # Nuxt plugins
│   │   │   └── server/         # Server API routes (API Gateway)
│   │   ├── i18n/
│   │   │   └── locales/        # Translation files (ar.json, en.json)
│   │   ├── server/
│   │   │   └── api/            # API Gateway routes
│   │   │       └── permits/     # Permit endpoints
│   │   ├── nuxt.config.ts      # Nuxt configuration
│   │   ├── package.json
│   │   └── .env                # Frontend environment variables
│   │
│   └── backend-nest/           # NestJS backend application
│       ├── src/
│       │   ├── permit-applications/  # Permit module
│       │   │   ├── dto/              # Data Transfer Objects
│       │   │   ├── permit.controller.ts
│       │   │   ├── permit.service.ts
│       │   │   └── permit.module.ts
│       │   ├── prisma/               # Prisma module
│       │   └── main.ts               # Application entry point
│       ├── prisma/
│       │   ├── schema.prisma         # Database schema
│       │   ├── migrations/           # Database migrations
│       │   └── seed.ts               # Database seed script
│       ├── package.json
│       └── .env                      # Backend environment variables
│
├── docker-compose.yml           # Docker services configuration
└── README.md                    # This file
```

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.x or higher
- **npm** 9.x or higher
- **Docker** 20.x or higher (optional, for containerized setup)
- **Docker Compose** 2.x or higher (optional, for containerized setup)
- **PostgreSQL** 16.x (if not using Docker)

## Environment Variables

### Backend Environment Variables

Create `apps/backend-nest/.env` from `apps/backend-nest/.env.sample`:

```env
# Node Environment
NODE_ENV=development

# Server Configuration
PORT=3001

# Database Configuration
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/permit_portal?schema=public
DATABASE_PORT=5432

# Frontend URL (for CORS configuration)
FRONTEND_URL=http://localhost:3000
```

### Frontend Environment Variables

Create `apps/frontend-nuxt/.env` from `apps/frontend-nuxt/.env.sample`:

```env
# Node Environment
NODE_ENV=development

# Server Configuration
PORT=3000

# Backend API URL (server-side only, never exposed to client)
BACKEND_API_URL=http://localhost:3001

# Public API Base URL (exposed to client-side)
NUXT_PUBLIC_API_BASE=/api
```

## Getting Started

### Option 1: Docker Compose (Recommended)

The easiest way to run all services:

```bash
# Start all services (PostgreSQL, Backend, Frontend)
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

### Option 2: Local Development

#### 1. Start PostgreSQL

**Using Docker:**
```bash
docker-compose up -d postgres
```

**Using Local PostgreSQL:**
```bash
# Create database
createdb permit_portal

# Or using psql
psql -U postgres -c "CREATE DATABASE permit_portal;"
```

#### 2. Setup Backend

```bash
cd apps/backend-nest

# Install dependencies
npm install

# Copy environment variables
cp .env.sample .env
# Edit .env with your database credentials

# Generate Prisma Client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Seed the database (optional)
npm run prisma:seed

# Start development server
npm run start:dev
```

The backend will be available at `http://localhost:3001`

#### 3. Setup Frontend

```bash
cd apps/frontend-nuxt

# Install dependencies
npm install

# Copy environment variables
cp .env.sample .env
# Edit .env if needed

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Development

### Backend Development

```bash
cd apps/backend-nest

# Development mode with hot reload
npm run start:dev

# Production build
npm run build
npm run start:prod

# Database operations
npm run prisma:generate    # Generate Prisma Client
npm run prisma:migrate    # Run migrations
npm run prisma:studio     # Open Prisma Studio (database GUI)
npm run prisma:seed       # Seed database
```

### Frontend Development

```bash
cd apps/frontend-nuxt

# Development mode
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Generate static site
npm run generate
```

## API Gateway Pattern

This project implements a **Backend for Frontend (BFF)** pattern using Nuxt server routes as an API Gateway.

### How It Works

1. **Client Request**: Frontend makes requests to `/api/permits/*` (same origin)
2. **Nuxt Server Route**: Handles the request server-side at `server/api/permits/*`
3. **Backend Proxy**: Server route forwards the request to NestJS backend
4. **Response**: Backend response is returned to the client

### Benefits

- **Security**: Backend URL (`BACKEND_API_URL`) is never exposed to the client
- **No CORS**: All requests are same-origin
- **Request Transformation**: Easy to modify requests/responses
- **Authentication**: Can add auth middleware at the gateway level
- **Error Handling**: Centralized error handling and logging

### Example Flow

```
Client → GET /api/permits
  ↓
Nuxt Server Route (server/api/permits/index.get.ts)
  ↓
NestJS Backend → GET http://localhost:3001/permit-applications
  ↓
PostgreSQL → SELECT * FROM permit_applications
  ↓
Response flows back through the chain
```

### API Gateway Routes

Located in `apps/frontend-nuxt/server/api/permits/`:

- `index.get.ts` - GET `/api/permits` (list all permits)
- `index.post.ts` - POST `/api/permits` (create permit)
- `[id].get.ts` - GET `/api/permits/:id` (get permit by ID)
- `[id].patch.ts` - PATCH `/api/permits/:id` (update permit)

## Database Management

### Prisma Commands

```bash
cd apps/backend-nest

# Generate Prisma Client (after schema changes)
npm run prisma:generate

# Create and apply migration
npm run prisma:migrate

# Open Prisma Studio (database GUI)
npm run prisma:studio

# Seed database with sample data
npm run prisma:seed
```

### Database Schema

The main entity is `PermitApplication` with the following fields:

- `id`: UUID (primary key)
- `applicationName`: String
- `applicantEmail`: String
- `permitType`: String
- `applicationStatus`: Enum (Pending, Approved, Rejected)
- `submittedAt`: DateTime
- `createdAt`: DateTime
- `updatedAt`: DateTime

## Features

- ✅ **Permit Application Management**: Create, view, and update permit applications
- ✅ **Status Tracking**: Track application status (Pending, Approved, Rejected)
- ✅ **Multi-language Support**: Arabic (default) and English with language switcher
- ✅ **RTL Layout**: Full right-to-left support for Arabic interface
- ✅ **API Gateway**: BFF pattern with Nuxt server routes
- ✅ **Type Safety**: End-to-end TypeScript
- ✅ **Responsive Design**: Mobile-first responsive UI
- ✅ **Accessibility**: ARIA labels and semantic HTML

## Demo

[![Watch the demo](https://img.youtube.com/vi/LudZ6QxhsLE/hqdefault.jpg)](https://youtu.be/LudZ6QxhsLE)

## License

This project is private and unlicensed.
