# Plan técnico: Issue #268

1. `Navbar.tsx`: nuevo contenido y `aria-label` del enlace de marca.
2. `AuthActions.tsx`: `NavLink` «Crear cuenta» tras «Iniciar sesión» en la rama
   de visitante.
3. `UserMenu.tsx`: `getInitial(username)`; el avatar muestra la inicial o el
   `UserIcon`. Estados, efectos y `aria-*` sin cambios.
4. `navigation.css`: cabecera, logo, acciones sin sesión, disparador circular,
   panel de cristal, escritorio, ≤380 px, foco turquesa y reduced-motion. La
   cabecera ya es hija directa del contenedor flex en columna, por lo que
   `position: sticky` no requiere compensar nada en `layout.css` (no se toca).
   z-index 900 < dock (1000) y paneles (1100).
5. Tests ampliados según la Issue.

## Verificación

`npm run lint`, `npm run test`, `npm run build`, `git diff --check`; `git
status` sin archivos de código nuevos ni fuera de la tabla. Línea base conocida:
`LegalView` y `PrivacyView` ya fallan (commit `8f3c85e`), ajenos. Validación
visual manual pendiente (sin navegador).
