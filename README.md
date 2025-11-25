# Agenda Online Frontend

Proyecto frontend base creado con Vite + React (JSX). Esta carpeta contiene el scaffold inicial con:

- `src/firebase` : configuración e inicialización de Firebase.
- `src/api` : `apiClient` y `authService` stub.
- `src/context` : `AuthContext` (stubs).
- `src/query` : configuración de React Query y keys.
- `src/routes` / `src/layouts` / `src/pages` : enrutado y layout base.

Instrucciones:

Instalar dependencias:
```bash
cd agenda_online_frontend
npm install
```

Arrancar en desarrollo:
```bash
npm run dev
```

Completar:
- Implementar `loginEmailPassword` y `loginGoogle` en `AuthContext`.
- Añadir interceptores para refresh de tokens y manejo 401.
- Implementar servicios por dominio (`appointmentsService`, `clientsService`, ...).
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
