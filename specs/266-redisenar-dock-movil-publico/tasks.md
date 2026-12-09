# Tareas: Issue #266

1. [x] `navigation.ts`: iconos `stopwatch`/`progress` y `mobilePublicNavigation`.
   - Dependencias: ninguna.
2. [x] `NavigationLinks.tsx`: paths nuevos, `NavigationIcon` exportado y
   `children` en la lista.
   - Dependencias: tarea 1.
3. [x] `MobileNavigation.tsx`: variante visitante (píldora, Progreso + aviso,
   Entrar, ocultar al bajar / mostrar al subir con umbral 8 px, siempre
   visible con `scrollY < 80`, al final de la página, con `pinned` por aviso
   abierto o con `prefers-reduced-motion`).
   - Dependencias: tareas 1 y 2.
4. [x] `tokens.css`: tokens del dock.
   - Dependencias: ninguna.
5. [x] `mobile-dock.css`: nuevo aspecto, estado oculto y reduced-motion.
   - Dependencias: tareas 3 y 4.
6. [x] `layout.css`, `home.css` y `scroll-to-top.css`: hueco inferior y
   posición del botón.
   - Dependencias: tarea 5.
7. [x] `NavigationPlacement.test.tsx`: pruebas de visitante y sesión.
   - Dependencias: tarea 3.
8. [ ] Lint, test, build y `git diff --check`; sin archivos de código nuevos.
   - Dependencias: tareas 1–7.
9. [ ] Validación visual manual (320–900 px, Safari iOS, teclado, reduced
   motion).
   - Dependencias: tareas 1–6. No ejecutable sin navegador.

## Estado de verificación (tarea 8: INCOMPLETA)

- `npm run lint`: exit 0. `npm run build`: exit 0. `git diff --check`: exit 0.
- `npm run test`: 202 pasan, 2 fallan. Ambos preexistentes y ajenos a la Issue
  (fallan igual en esta rama con el árbol limpio, línea base previa):
  `LegalView.test.tsx` y `PrivacyView.test.tsx` esperan «borrador
  informativo», texto que eliminó el commit `8f3c85e`. Repair Guard: BLOCK
  (corregirlo exige tocar contenido legal o relajar tests).
- Sin archivos de código nuevos (solo `specs/266-…`).
- Las pruebas son de marcado estático: el aviso (4 s, tocar fuera, Escape) y
  la ocultación por scroll no tienen prueba automática; quedan para la
  validación manual (tarea 9, pendiente, sin navegador).
