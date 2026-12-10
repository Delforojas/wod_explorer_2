# Tasks 276
- [x] T1 `MyWodsList.tsx`: cabecera, barra de acciones, estado vacío guiado, barra de lista con «Ordenar por» y tarjetas con tipo legible.
- [x] T2 `my-wods.css`: restyling de `.my-wods-sort`; estilos nuevos anidados bajo `.my-wods-page`; limpieza de reglas móviles obsoletas.
- [x] T3 `myWodsPresentation.test.tsx`: «For Time»; tests nuevos (estado vacío, tipos legibles y fallback).
- [x] T4 `MyWodsPage.test.tsx`: sin cambios; sigue pasando.
- [x] T5 Verificación automática en alcance (ver abajo).
- [ ] T6 Revisión visual a 360, 390 y 430 px, tablet y 1280–1920 px; estado vacío y lista; hover y reduced-motion. Pendiente: requiere navegador.

## Verificación y Change Review (fases 7–9)
- `npm run lint`: exit 0. `npm run build`: exit 0. `git diff --check`: exit 0.
- `npm run test`: 212 pasan, 2 fallan: `LegalView.test.tsx` y `PrivacyView.test.tsx` (commit `8f3c85e`), preexistentes, ajenos y declarados por el usuario como fuera de alcance (issues aparte).
- Diffs: solo `MyWodsList.tsx`, `my-wods.css` y `myWodsPresentation.test.tsx`. `useMyWods.ts`, `MyWodsView.tsx`, tipos, detalle, formulario de edición, API y rutas intactos. Sin archivos nuevos fuera de `specs/` y `.workflow/`.
- Decisiones: (1) «Tus WODs» es un `<p>` y no un `h2`, para no alterar los `heading level 2` que usa `MyWodsPage.test.tsx` al comprobar la ordenación. (2) El selector «Ordenar por» mide 44 px (la Issue cita 40 px en el diseño y 44 px como mínimo táctil en accesibilidad; prevalece la zona táctil). (3) El título del estado vacío sigue siendo un `<p role="status">` con estilo de titular.
- Change Review Guard: PASS.
