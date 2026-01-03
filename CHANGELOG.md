# Changelog - BandSpace Web

Wszystkie istotne zmiany w projekcie będą dokumentowane w tym pliku.

## [2026-01-03] - Workspace Architecture & Server-Side Auth

### Dodano
- **Session Cookie Authentication:**
    - Przejście z modelu Client-Side Auth na Session Cookies (bardziej bezpieczne, brak mignięć).
    - Implementacja API Routes (`/api/auth/login`, `/api/auth/logout`) do zarządzania ciasteczkami `httpOnly`.
    - Konfiguracja `firebase-admin` po stronie serwera z bezpieczną obsługą kluczy przez Base64.
- **Proxy (Middleware):** Implementacja pliku `proxy.ts` (zgodnie z Next.js 16.1) do globalnej ochrony tras przed nieautoryzowanym dostępem.
- **Server-Side Hydration:**
    - `RootLayout` pobiera profil użytkownika i preferencje zespołu na serwerze (RSC).
    - Inicjalizacja `AuthContext` i `BandContext` danymi serwerowymi zapobiega layout shiftom i spinnerom przy starcie.
- **Workspace Feature:**
    - Implementacja `BandContext` zarządzającego aktywnym zespołem.
    - Obsługa ciasteczka `lastBandId` do zapamiętywania wybranego workspace'u na poziomie serwera.
    - Nowy feature `src/features/workspace` z komponentem `WorkspaceSwitcher`.
- **Onboarding Flow:** Ekran `/welcome` z formularzem tworzenia pierwszego zespołu dla nowych użytkowników.
- **UI & Components:**
    - Integracja **shadcn/ui** (Radix UI) z Tailwind CSS 4.
    - Stworzenie wysokopoziomowych wrapperów: `AppButton`, `FormInput`, `Logo`.
    - Implementacja reużywalnego komponentu `Logo`.
- **Design Alignment:** Dostosowanie wyglądu Sidebaru do prototypu (ikony 20px, proste linie wskaźników, pełne zaokrąglenia aktywnych elementów).

### Zmieniono
- **Refaktoryzacja Architektury:** Wprowadzenie zasady "Wrappers over Primitives" dla komponentów UI (separacja shadcn od logiki biznesowej).
- **Sidebar:** Przebudowa nagłówka Sidebaru – dodanie selektora zespołu pod logotypem marki.
- **Auth Flow:** Synchronizacja stanu SDK klienta z ciasteczkiem sesyjnym przy inicjalizacji aplikacji.

### Naprawiono
- **Hydration Mismatch:** Dodano `suppressHydrationWarning` dla tagu html obsługującego dynamiczne motywy.
- **Infinite Redirect Loop:** Naprawiono błąd zapętlenia przekierowań przy braku ciasteczka sesyjnego przy jednoczesnym zalogowaniu w SDK.
- **Autofill Styles:** Rozwiązano problem z białym tłem pol tekstowych przy autouzupełnianiu w Chrome (trik z transition delay).
- **TypeScript Errors:** Naprawiono liczne błędy typowania przy rozszerzaniu komponentów shadcn i obsłudze modułów zewnętrznych (`js-cookie`).

## [2026-01-03] - Inicjalizacja i Autentykacja (Early Session)

### Dodano
- **Setup Projektu:** Inicjalizacja Next.js z Tailwind CSS 4 i Lucide React.
- **Architektura:** Wprowadzenie Feature-Based Architecture oraz warstwy Service/API Client.
- **Firebase Auth:** Implementacja logowania przez Google (Client SDK).
- **Auth Shell:** Grupy tras `(auth)` i `(protected)`.