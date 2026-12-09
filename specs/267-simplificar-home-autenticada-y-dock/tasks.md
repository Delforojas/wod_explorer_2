# Tareas: Issue #267

1. [x] `navigation.ts` y `NavigationLinks.tsx`: icono `search` y
   `mobileAuthNavigation`.
   - Dependencias: ninguna.
2. [x] `MobileNavigation.tsx`: dock autenticado de 5 huecos, «+» y panel
   accesible (`pinned`, Escape, velo, foco).
   - Dependencias: tarea 1.
3. [x] `mobile-dock.css`: estilos de la variante autenticada, «+» y panel.
   - Dependencias: tarea 2.
4. [x] `HomeView.tsx`: nueva rama autenticada (saludo con fecha, registrar,
   accesos 2×2, actividad, explorar).
   - Dependencias: ninguna.
5. [x] `home.css`: nuevo bloque único del dashboard y la actividad.
   - Dependencias: tarea 4.
6. [x] Tests autenticados (`homePresentation.test.tsx`) y del dock
   (`NavigationPlacement.test.tsx`).
   - Dependencias: tareas 2 y 4.
7. [ ] Lint, test, build y `git diff --check`; sin archivos de código nuevos ni
   cambios en archivos prohibidos.
   - Dependencias: tareas 1–6.
8. [ ] Validación visual manual (390 px, tablet, escritorio, teclado,
   reduced-motion).
   - Dependencias: tareas 1–5. No ejecutable sin navegador.

## Estado de verificación (tarea 7: INCOMPLETA)

- lint, build y `git diff --check`: exit 0.
- `npm run test`: 203 pasan, 2 fallan, preexistentes y ajenos (`LegalView` y
  `PrivacyView` esperan «borrador informativo», eliminado en `8f3c85e`).
  Repair Guard: BLOCK.
- Solo se modifican archivos de la tabla de la Issue; sin archivos de código
  nuevos. Bloque de visitante de `home.css` idéntico a `HEAD`.
- Tarea 8 pendiente (validación visual y de teclado manual).
