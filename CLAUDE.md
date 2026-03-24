# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Vue 3 + TypeScript starter template with enterprise-grade frontend architecture including authentication, state management, UI components, and build tooling.

**Tech Stack:** Vue 3, TypeScript, Vite, Pinia, Vue Router, Element Plus, Axios, SCSS

## Common Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite development server (port 3000) |
| `npm run build` | TypeScript check + production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Lint and auto-fix Vue/JS/TS files |
| `npm run format` | Auto-format all files with Prettier |

## Architecture Overview

### Authentication Flow
- **Router Guards:** Check `requiresAuth` meta flag on routes
- **User Store:** Pinia store with persisted `token` and `userInfo` in localStorage
- **Request Interceptor:** Adds `Authorization: Bearer ${token}` header automatically
- **Response Interceptor:** Handles 401 errors with re-login prompt

### API Layer
- Centralized Axios instance in `src/utils/request.ts`
- Helper methods: `request()`, `get()`, `post()`, `put()`, `del()`
- API modules organized in `src/api/modules/`
- Expected response format: `{ code: 200, message: string, data: T }`

### State Management
- **user store:** Token, user info, login/logout actions (persisted)
- Persistence configured to save only specific paths to localStorage
- Stores use Composition API syntax (`setup()` function pattern)

### Auto-Import Configuration
- **Vue APIs:** `ref`, `computed`, `watch`, `onMounted`, etc.
- **Vue Router:** `useRouter`, `useRoute`
- **Pinia:** `defineStore`, `storeToRefs`
- **Element Plus:** Components auto-imported on demand
- Type declarations in `src/types/auto-imports.d.ts` and `components.d.ts`

## Key File Paths

| Purpose | Path |
|---------|------|
| App entry | `src/main.ts` |
| Router config | `src/router/index.ts` |
| Axios setup | `src/utils/request.ts` |
| User store | `src/stores/modules/user.ts` |
| Build config | `vite.config.ts` |
| TypeScript config | `tsconfig.json` |
| ESLint config | `.eslintrc.cjs` |
| Prettier config | `.prettierrc` |
| Dev env vars | `.env.development` |
| Prod env vars | `.env.production` |

## Environment Variables

| Variable | Purpose |
|----------|---------|
| `VITE_APP_TITLE` | Application title |
| `VITE_APP_BASE_API` | API base path |
| `VITE_APP_TARGET_URL` | Backend target URL for proxy |

## Default Routes

| Path | Component | Requires Auth |
|------|-----------|---------------|
| `/login` | Login | No |
| `/home` | Home | Yes |
| `/user` | User Management | Yes |
| `/user/profile` | User Profile | Yes |

## Important Conventions

- Path alias: `@/*` → `src/*`
- SCSS variables auto-imported in all SCSS files
- Element Plus icons registered globally
- No semicolons, single quotes, 2-space indentation
