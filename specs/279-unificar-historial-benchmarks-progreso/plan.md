# Plan 279
1. `navigation.ts`: `activePaths`, `progressNavigation`, ítem «Progreso» en dock, barra lateral y navegación personal.
2. `NavigationLinks.tsx`: activo por `activePaths` (con `Link` + `aria-current`, sin tocar el resto) y `ProgressHeader` (cabecera, menú «+ Registrar», pestañas).
3. `DesktopNavigation.tsx`: vista previa bloqueada «Mis WODs» + «Progreso».
4. Vistas: Diario y Récords sustituyen su cabecera por `ProgressHeader`; `PersonalBestsView` se rediseña con agrupación por `origin`.
5. CSS: `progress-*` en `my-exercise-results.css`; `.personal-bests-page` en `history.css`; se retiran las reglas de cabecera/CTA propios que quedaron sin uso.
6. Tests: navegación, pestañas, menú (jsdom), Benchmarks. Verificación: lint, test, build, `git diff --check`.
Trazabilidad: Issue → spec → plan → tasks → verificación.
