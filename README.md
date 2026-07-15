# KIBO

**Tu sistema Kakeibo personal.**  
*Pequeños pasos, construyen grandes cambios.*

App de finanzas personales inspirada en la filosofía japonesa Kakeibo: claridad, calma y disciplina — sin ansiedad.

## Estructura

```
kibo/
├── frontend/   # React + Vite + TypeScript
├── backend/    # Express + Prisma + PostgreSQL
├── Dockerfile  # Deploy (frontend + API juntos)
└── render.yaml # Blueprint para Render
```

## Requisitos

- Node.js 20+
- npm
- Una base **PostgreSQL** (gratis en [Neon](https://neon.tech) o con Docker Compose)

## Desarrollo local

### 1. Postgres

**Sin Docker (recomendada):**  
1. Creá cuenta en [https://neon.tech](https://neon.tech) → New Project.  
2. Copiá la **connection string** (URI).

**Con Docker (opcional):**

```bash
docker compose up -d db
# URI: postgresql://kibo:kibo@localhost:5432/kibo?schema=public
```

### 2. Backend (puerto 3001)

```bash
cd backend
cp .env.example .env
# Pegá DATABASE_URL de Neon (o la de Docker) en .env
npm install
npx prisma migrate deploy
npm run prisma:seed    # opcional
npm run dev
```

Health check: [http://localhost:3001/api/health](http://localhost:3001/api/health)

### 3. Frontend (puerto 5173)

```bash
cd frontend
npm install
npm run dev
```

Abrí [http://localhost:5173](http://localhost:5173).

## Publicar en internet (usar afuera / en el celular sin tu PC)

Una sola URL HTTPS con frontend + API + Postgres. **No hace falta** estar en el mismo Wi‑Fi ni dejar la PC encendida.

### Render (recomendado para empezar)

1. Subí este repo a **GitHub**.
2. Entrá a [https://dashboard.render.com](https://dashboard.render.com).
3. **New → Blueprint** → conectá el repo.
4. Render lee `render.yaml` y crea Postgres + la web (Docker).
5. Cuando termine el deploy, abrí la URL:  
   `https://kibo-xxxx.onrender.com`
6. En el celular: abrí esa URL → *Agregar a pantalla de inicio* / *Instalar app*.

> Plan free: la app puede “dormirse” sin tráfico; la primera visita tarda ~30–60 s.

### Railway (alternativa)

1. [railway.app](https://railway.app) → Deploy from GitHub.  
2. Agregá **PostgreSQL**.  
3. Variables: `DATABASE_URL` (del plugin), `NODE_ENV=production`, `PORT=3001`.  
4. Usá el `Dockerfile` de la raíz del repo.

## Celular en la misma Wi‑Fi (sin cloud)

```bash
# terminal 1
cd backend && npm run dev
# terminal 2
cd frontend && npm run dev:phone
```

Abrí `http://TU_IP:5173` en el celular. Esto **no** funciona afuera de casa.

## Stack

| Capa | Tecnología |
|------|------------|
| Frontend | React 18, Vite, TypeScript, MUI, PWA |
| Backend | Node.js, Express, TypeScript, Prisma |
| DB | PostgreSQL (Neon / Render / Docker) |
| Auth | JWT (futuro) |

## Fases

1. **Fase 1** — Setup y arquitectura ✅  
2. **Fase 2** — Backend completo (CRUD + resumen) ✅  
3. **Fase 3** — Frontend base (tema, router, layout) ✅  
4. **Fase 4** — Pantallas funcionales ✅  
5. **Fase 5** — Polish (animaciones, dark mode, PWA) ✅  
6. **Fase 6** — Deploy cloud (usar afuera) ✅  
