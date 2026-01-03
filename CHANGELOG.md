# Changelog - BandSpace Web

Wszystkie istotne zmiany w projekcie będą dokumentowane w tym pliku.

## [2026-01-03] - Inicjalizacja i Autentykacja

### Dodano
- **Setup Projektu:** Inicjalizacja Next.js z Tailwind CSS 4 i Lucide React.
- **Architektura:** Wprowadzenie Feature-Based Architecture oraz warstwy Service/API Client (inspirowane BLoC/Repository).
- **Firebase Auth:** Implementacja logowania przez Google (Client SDK).
- **Auth Shell:**
    - Grupy tras `(auth)` i `(protected)`.
    - Komponent `Sidebar` z dynamicznymi danymi użytkownika i nawigacją.
    - Globalny `AuthContext` zarządzający sesją i danymi użytkownika z backendu.
- **API Client:** Stworzenie wrappera na `fetch` z automatyczną obsługą tokenów Bearer i Base URL.
- **UX Improvements:**
    - Obsługa stanów ładowania (spinner) zapobiegająca miganiu treści.
    - Automatyczne przekierowania dla zalogowanych/niezalogowanych.
    - Naprawa kursora i paddingu w Sidebarze.

### Zmieniono
- **Backend Sync:** Przejście z obiektu `FirebaseUser` na pełny profil domenowy `User` pobierany z backendu jako "Single Source of Truth".
- **Refaktoryzacja:** Zamiana klas statycznych na moduły funkcyjne w warstwie Service.
- **Routing:** Ustawienie Dashboardu jako strony głównej `/`.

### Naprawiono
- **CORS:** Skonfigurowano backend NestJS, aby akceptował połączenia z frontendu (zmienne środowiskowe).
- **Backend Mapping:** Poprawiono mapowanie pola `displayName` (z `name`) w tokenie Firebase na backendzie.
- **Race Condition:** Wyeliminowano podwójne wywołanie profilu użytkownika przy starcie aplikacji przez rozdzielenie efektów synchronizacji i nawigacji.
