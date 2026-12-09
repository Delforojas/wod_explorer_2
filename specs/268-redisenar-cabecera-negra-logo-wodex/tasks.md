# Tareas: Issue #268

1. [x] `Navbar.tsx`: logo con punto y `aria-label`.
2. [x] `AuthActions.tsx`: «Crear cuenta» para visitantes.
3. [x] `UserMenu.tsx`: inicial del usuario en el avatar.
4. [x] `navigation.css`: rediseño completo (cabecera, logo, cuenta, escritorio,
   foco, reduced-motion). Depende de 1–3.
5. [x] Tests: `AuthActions.test.tsx` y `NavigationPlacement.test.tsx`.
   Depende de 1–3.
6. [ ] Lint, test, build y `git diff --check`; sin archivos de código nuevos ni
   fuera de la tabla. Depende de 1–5.
7. [ ] Validación visual manual (360 px, 390 px, tablet, escritorio, teclado,
   reduced-motion). No ejecutable sin navegador.

## Estado de verificación (tarea 6: INCOMPLETA)

- lint, build y `git diff --check`: exit 0.
- `npm run test`: 204 pasan, 2 fallan, preexistentes y ajenos (`LegalView` y
  `PrivacyView` esperan «borrador informativo», eliminado en `8f3c85e`).
  Repair Guard: BLOCK.
- Solo se modifican archivos de la tabla de la Issue; sin archivos de código
  nuevos; `layout.css` no se toca (la cabecera es hija directa del contenedor
  flex, `sticky` no requiere compensación).
- Tarea 7 pendiente (validación visual y de teclado manual).

## Ampliación (ronda 3): estructura gemela de la barra sin sesión

- [x] `DesktopNavigation.tsx`: rama sin sesión con `publicNavigation`, separador
  (`hr.desktop-nav-divider`) y lista bloqueada (`nav-list-locked`) con tres
  `Link` a `/register` (Mis WODs, Benchmarks, Historial) usando
  `NavigationIcon` y un candado `aria-hidden`. Definidos en el propio
  componente, sin tocar `navigation.ts`.
- [x] `AuthActions.tsx`: fila `.auth-actions-guest` («Modo invitado») en lugar
  del antetítulo; «Crear cuenta» antes de «Iniciar sesión» (sin cambios de
  orden respecto a la ronda anterior).
- [x] `navigation.css`: estilos de `nav-link-locked`, `desktop-nav-divider`,
  `auth-actions-guest` y botones gemelos, todo dentro de
  `@media (min-width: 900px)` (más un bloque combinado con
  `(hover: hover) and (pointer: fine)` para el hover del candado).
- [x] Tests: `NavigationPlacement.test.tsx` (vista previa bloqueada + «Modo
  invitado» en invitados; ausencia de ambos con sesión) y
  `AuthActions.test.tsx` (`auth-actions-guest` con/sin sesión).

### Verificación

- `npm run lint`, `npm run build`, `git diff --check`: exit 0.
- `npm run test`: 206 pasan, 2 fallan (preexistentes, `LegalView`/`PrivacyView`,
  ya reportados).
- `git status`: solo archivos de la tabla de la Issue; sin archivos nuevos;
  `UserMenu.tsx`, `mobile-dock.css` y `mobilePrimaryNavigation` no cambian en
  esta ronda.
- Validación visual manual sigue pendiente (sin navegador).

## Ampliación (ronda 4): altura de pantalla y limpieza de «Modo invitado»

- [x] Quitada «Modo invitado» (`.auth-actions-guest*`) de `AuthActions.tsx` y
  `navigation.css`; tests ajustados para comprobar su ausencia con y sin
  sesión.
- [x] `navigation.css` dentro de `@media (min-width: 900px)`: `.site-navbar`
  a `height: 100dvh` con `box-sizing: border-box`; `.navbar-header` en
  columna a `height: 100%` con `overflow-y: auto` como red de seguridad;
  tres zonas (`.navbar-brand` arriba, `.desktop-navigation { flex: 1;
  justify-content: center }` centrado, `.desktop-auth-actions { flex: none }`
  abajo); listas compactadas a `min-height: 40px` y `gap: 4px`; separador a
  `var(--space-3)`.
- [x] Botones gemelos a `width: 100%`, `min-height: 44px`, `border-radius:
  999px`, sin padding/ancho que los deje como píldora pequeña.

### Verificación

- `npm run lint`, `npm run build`, `git diff --check`: exit 0.
- `npm run test`: 206 pasan, 2 fallan (preexistentes, ya reportados).
- `UserMenu.tsx`, `mobile-dock.css` y `navigation.ts` no se tocaron en esta
  ronda; sin archivos nuevos.
- Validación visual manual (1280×720, 1440×900) sigue pendiente (sin
  navegador).
