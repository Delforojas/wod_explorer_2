# Plan 269
1. `AuthActions.tsx`: rama sin sesión, `aria-label` fijo y dos `span` de etiqueta.
2. `navigation.css`: base `.auth-label-short{display:none}`; en `max-width:899px` fila nowrap, botones compactos, intercambio de etiquetas; en `min-width:900px` etiqueta larga visible; eliminar ocultación de «Crear cuenta» en `max-width:380px`.
3. Tests: `AuthActions.test.tsx` y `NavigationPlacement.test.tsx` comprueban `auth-label-short`/«Entrar» y `aria-label`.
4. Verificación: lint, test, build, `git diff --check`; revisión de alcance.
Trazabilidad: Issue → spec → plan → tasks → verificación.
