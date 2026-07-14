# KIBO

**Tu sistema Kakeibo personal.**  
*Pequeños pasos, construyen grandes cambios.*

App de finanzas personales inspirada en la filosofía japonesa Kakeibo: claridad, calma y disciplina — sin ansiedad.

## Estructura

```
kibo/
├── frontend/   # React + Vite + TypeScript
└── backend/    # Express + Prisma + SQLite
```

## Requisitos

- Node.js 20+
- npm

## Desarrollo local

### Backend (puerto 3001)

```bash
cd backend
cp .env.example .env   # si aún no tenés .env
npm install
npx prisma migrate dev
npm run dev
```

Health check: [http://localhost:3001/api/health](http://localhost:3001/api/health)

Seed de demo:

```bash
npm run prisma:seed
```

API (todas responden `{ success, message, data }`):

- `GET/POST /api/ingresos` · `PUT/DELETE /api/ingresos/:id`
- `GET/POST /api/egresos` · `PUT/DELETE /api/egresos/:id`
- `GET/POST /api/gastos-fijos` · `PUT/DELETE /api/gastos-fijos/:id`
- `PATCH /api/gastos-fijos/:id/pagar`
- `GET /api/resumen?mes=2025-07`

### Frontend (puerto 5173)

```bash
cd frontend
npm install
npm run dev
```

Abrí [http://localhost:5173](http://localhost:5173). Las llamadas a `/api` se proxifican a `http://localhost:3001`.

### Probar PWA (service worker)

El service worker se genera en el build de producción:

```bash
cd frontend
npm run build
npm run preview
```

Abrí la URL de preview y, en Chrome DevTools → Application, verificá el manifest y el service worker. En mobile/desktop podés usar “Instalar app” / “Add to Home Screen”.

## Stack

| Capa | Tecnología |
|------|------------|
| Frontend | React 18, Vite, TypeScript (strict), MUI (Fase 3+) |
| Backend | Node.js, Express, TypeScript, Prisma |
| DB (dev) | SQLite → PostgreSQL en producción |
| Auth | JWT (futuro) |

## Fases

1. **Fase 1** — Setup y arquitectura ✅
2. **Fase 2** — Backend completo (CRUD + resumen) ✅
3. **Fase 3** — Frontend base (tema, router, layout) ✅
4. **Fase 4** — Pantallas funcionales ✅
5. **Fase 5** — Polish (animaciones, dark mode, PWA) ✅
