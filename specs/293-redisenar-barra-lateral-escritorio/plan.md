# Plan 293

## Enfoque técnico

1. `NavigationLinks.tsx`: extraer el menú de `ProgressHeader` a `RegisterResultMenu({ variant })` (mismo archivo); `ProgressHeader` lo usa con `variant="progress"` sin cambios de marcado.
2. `navigation.ts`: `exploreNavigation` y `trainingNavigation` derivadas de los datos actuales.
3. `DesktopNavigation.tsx`: botón (con sesión) + dos `NavigationGroup`; visitante con candados; sin `hr`.
4. `UserMenu.tsx` y `Navbar.tsx`: nombre de usuario en la cuenta y frase de visitante.
5. `navigation.css`: alineación arriba, grupos, elementos de 44 px, botón y menú de registro, cuenta, `margin-top: auto` en `.navbar-actions`, ampliación del hover/teclado de #291 y transiciones.
6. Tests: `NavigationPlacement.test.tsx` y `AuthActions.test.tsx`.

## Componentes afectados

Ver `spec.md` (Alcance).

## Verificación

`npm run lint`, `npm run test`, `npm run build`, `git diff --check`; prueba temporal en jsdom del menú (abrir, foco, Escape, clic fuera, ambas variantes; eliminada después); manual en escritorio.

## Trazabilidad

Issue #293 -> `spec.md` -> `plan.md` -> `tasks.md` -> verificaciones.
