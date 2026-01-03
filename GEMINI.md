# Gemini Context File (Frontend Web)

## Project: BandSpace Web

**Type:** Web Application (Frontend)
**Status:** Phase 1: CORE (Setup - Jan 2026).
**Tech Stack:** 
- **Framework:** Next.js (App Router)
- **Library:** React 19
- **Styling:** Tailwind CSS 4
- **Language:** TypeScript
- **Authentication:** Firebase Auth (Client-side SDK) + Session Cookies (Server-side)

## Architecture & Conventions
- **App Router:** Utilize Next.js App Router for layouts and routing.
- **Server vs Client Components:** Use Server Components by default for better performance. Use `'use client'` only when interactivity or browser APIs are required.
- **UI/UX (Shadcn/UI):** 
    - Treat components in `src/components/ui` as **low-level primitives**. 
    - Do not use them directly in high-level Pages if they involve custom logic or composition.
    - **Composition Pattern:** Create "Wrapper" or "Feature" components (e.g., `WorkspaceSwitcher`, `LoginForm`) in `src/features/<feature>/components/` or `src/components/` (if generic) that compose these primitives.
- **State Management:** Use React Context or specialized libraries (e.g., Zustand) if needed for complex global state.
- **API Communication:** Use Fetch API to communicate with the NestJS Backend (`@backend`).

## Architecture & Patterns (MVVM-like)
To maintain separation of concerns and testability, we follow a pattern similar to Flutter's BLoC or MVVM:
1.  **Services (`src/services/`):** Pure TypeScript classes/functions. Only layer allowed to talk to external SDKs (Firebase, Axios, Fetch). No React dependency.
2.  **Logic/State (`src/features/<domain>/hooks/` or `src/context/`):** React Hooks that manage state and orchestrate services. This is where business logic resides.
3.  **UI Components (`src/features/<domain>/components/`):** "Dumb" components focused on rendering. They receive data and callbacks from hooks/context.

## Data Fetching & UX Strategy
- **Streaming & Suspense:** Prioritize **Streaming Server Rendering**.
    - Never block the main page navigation with heavy data fetching.
    - Wrap data-dependent components in `<Suspense fallback={<Skeleton />}>`.
    - This ensures the "App Shell" (Layout, Navigation) renders immediately, while content loads asynchronously.
- **Loading UI:** Use `loading.tsx` for route-level loading states and granular `<Suspense>` boundaries for component-level loading.
- **Hybrid Approach:** 
    - Use **Server Components** for initial data fetching (SEO, Performance).
    - Use **Client Components** only when real-time updates (e.g., sockets) or heavy client-side interactivity is required.

## Development Rules
1.  **Clean Code:** Maintain high readability and self-documenting code.
2.  **Strong Typing:** No `any`. Define interfaces/types for all data structures and component props.
3.  **Folder Structure (Feature-Based):** 
    - **`src/app/`**: **ROUTING ONLY.** Pages (`page.tsx`) should be thin wrappers importing feature containers.
    - **`src/features/`**: Business logic and domain components.
        - `src/features/<domain>/<MainComponent>.tsx`: Entry point / Container (e.g., `LoginForm.tsx`).
        - `src/features/<domain>/components/`: Internal sub-components (e.g., `LoginInput.tsx`).
        - `src/features/<domain>/hooks/`: Logic & State.
        - `src/features/<domain>/api/`: Services/API calls.
    - **`src/components/`**: **SHARED UI** atoms/molecules (Buttons, Inputs, Modal) agnostic to business logic.
    - **`src/lib/`**: Global configuration, utility functions, and providers.
4.  **Testing:** Plan for Playwright (E2E) and Vitest (Unit) as the project grows.
5.  **Documentation:** Keep this file updated with frontend-specific architectural decisions.

## 🔗 References
- **Global Context:** `../GEMINI.md`
- **Core Specs:** `@docs/1_core/3_frontend.md`
- **Backend API:** `@docs/1_core/2_backend.md`