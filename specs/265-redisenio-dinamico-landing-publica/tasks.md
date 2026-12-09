# Tareas: Issue #265

1. [x] `GuestLandingView.tsx`: hero con píldora e ilustración decorativa,
   cinta de ejercicios, beneficios con mini-visual, catálogo, destacados y
   cierre reorganizados (sin cambiar props, enlaces ni estados).
   - Dependencias: ninguna.
2. [x] `home.css`: reescribir el bloque de la landing de visitante (hero,
   ilustración, cinta, beneficios, catálogo naranja/turquesa, destacados con
   shimmer, cierre naranja, animaciones y reduced-motion).
   - Dependencias: tarea 1.
3. [x] `homePresentation.test.tsx`: aserciones nuevas de visitante.
   - Dependencias: tarea 1.
4. [ ] Lint, test, build y `git diff --check`; sin archivos de código nuevos ni
   cambios en archivos prohibidos.
   - Dependencias: tareas 1–3.
5. [ ] Validación visual manual (390 px, tablet, escritorio, reduced-motion).
   - Dependencias: tareas 1 y 2. No ejecutable sin navegador.

## Estado de verificación (tarea 4: INCOMPLETA)

- `npm run lint`: exit 0. `npm run build`: exit 0. `git diff --check`: exit 0.
- `npm run test`: 203 pasan, 2 fallan. Ambos preexistentes y ajenos a la Issue
  (fallan igual en esta rama con el árbol limpio, línea base previa):
  `LegalView.test.tsx` y `PrivacyView.test.tsx` esperan «borrador
  informativo», texto que eliminó el commit `8f3c85e`. Repair Guard: BLOCK
  (corregirlo exige tocar contenido legal o relajar tests).
- `git status`: solo modifican `GuestLandingView.tsx`, `home.css` y
  `homePresentation.test.tsx` (más `specs/` y `.workflow/`). El CSS anterior
  a la landing y el del dashboard son idénticos byte a byte a `HEAD`;
  `HomeView.tsx`, `useHome.ts`, `HomeView.Types.ts` y `homePresentation.ts`
  no cambian. Sin archivos de código nuevos.
- Tarea 5 pendiente (validación visual manual; sin navegador).
