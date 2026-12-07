# Tareas: Issue #263

1. [x] Quitar el SVG de puntos y cualquier icono de teléfono en
   `ScrollToTopButton.tsx`; dejar un único `<svg className="scroll-to-top__icon-arrow">`
   dentro del slider, con la flecha hacia arriba. No tocar la lógica.
   - Dependencias: ninguna.

2. [x] Reescribir en `scroll-to-top.css` las reglas de iconos: eliminar
   `.scroll-to-top__icon`, `__icon--dots`, `__icon--arrow` y sus transiciones
   de intercambio; añadir `.scroll-to-top__icon-arrow` siempre visible
   (`opacity: 1`, sin transform) en reposo, hover, focus-visible y táctil.
   Conservar la expansión del slider y el fade del texto. Confirmar ausencia
   de `::before`/`::after` con contenido de flecha.
   - Dependencias: tarea 1.

3. [x] Ejecutar `npm run lint`, `npm run test`, `npm run build` y
   `git diff --check`; inspeccionar el código resultante para confirmar un
   único SVG de flecha y ningún resto de la mecánica de intercambio.
   - Dependencias: tareas 1 y 2.

4. [ ] Validación visual manual (reposo, hover/focus, táctil, Safari iOS,
   320–900+ px, reduced motion).
   - Dependencias: tareas 1 y 2. No ejecutable desde este entorno si no hay
     navegador.

Nota: la tarea 4 sigue pendiente (validación visual manual; sin navegador en
este entorno).
