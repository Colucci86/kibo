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

## Usar en el celular (misma Wi‑Fi)

1. En la PC, levantá backend y frontend:

```bash
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm run dev:phone
```

2. Anotá la IP de tu PC (en Windows: `ipconfig` → IPv4, algo como `192.168.1.42`). Vite también la muestra al arrancar como `Network: http://192.168.x.x:5173/`.

3. En el celular (misma Wi‑Fi), abrí:

`http://TU_IP:5173`

Ejemplo: `http://192.168.1.42:5173`

4. **Instalar en la pantalla de inicio**
   - **iPhone (Safari):** Compartir → “Agregar a pantalla de inicio”.
   - **Android (Chrome):** menú ⋮ → “Instalar app” / “Agregar a la pantalla de inicio”.

> Tip: si Android no ofrece instalar, usá el modo producción con HTTPS local (ver abajo) o al menos `npm run build` + `npm run preview:phone` en la PC.

### Modo “como app” (recomendado en el celu)

Con el backend corriendo:

```bash
cd frontend
npm run build
npm run preview:phone
```

Abrí en el celular `http://TU_IP:4173` e instalá desde el navegador.

Si querés HTTPS (mejor para instalar PWA en Android) con el PC encendido:

```bash
npx cloudflared tunnel --url http://localhost:4173
```

Usá la URL `https://....trycloudflare.com` que imprima en el celular.

### Firewall

Si el celular no carga, permití Node.js / puertos **5173**, **4173** y **3001** en el Firewall de Windows (red privada).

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
