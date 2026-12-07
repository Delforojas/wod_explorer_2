# Plan técnico: Issue #263

## Corrección (07/12/2026)

La implementación anterior conservó, por error, la mecánica de doble icono
del original de Cue172 (puntos ↔ flecha) en vez de sustituirla por un único
icono fijo, como exige la Issue desde su primera revisión y reitera, con
prioridad alta, la actualización más reciente.

## Enfoque

1. `ScrollToTopButton.tsx`:
   - Eliminar el `<svg>` de puntos (`scroll-to-top__icon--dots` /
     `scroll-to-top__icon` de puntos) y cualquier icono de teléfono.
   - Dejar un único `<svg className="scroll-to-top__icon-arrow">` dentro de
     `span.scroll-to-top__slider`, con el trazo `M12 19V5M5 12l7-7 7 7`,
     `fill="none"`, `stroke="currentColor"`, `aria-hidden="true"`.
   - Mantener `span.scroll-to-top__label` con el texto.
   - No tocar hooks, `handleScrollToTop`, `aria-label` ni el resto del marcado.
2. `scroll-to-top.css`:
   - Eliminar las reglas `.scroll-to-top__icon`, `__icon--dots` e
     `__icon--arrow` (transiciones de opacidad/transform de intercambio).
   - Añadir `.scroll-to-top__icon-arrow`: tamaño fijo, `opacity: 1`,
     `transform: none` en todos los estados (reposo, hover, focus-visible,
     táctil); sin transición de aparición/desaparición.
   - Mantener intacta la transición de `.scroll-to-top__slider` (expansión en
     0.65 s `cubic-bezier(0.22,1,0.36,1)`) y el fade de `__label` en
     hover/focus-visible.
   - Confirmar que no hay `::before`/`::after` en `.scroll-to-top` (ya no
     existen tras la reescritura previa; se deja constancia explícita).
   - Conservar la variante táctil, la posición sobre el dock y
     `prefers-reduced-motion`.

## Verificación

- `npm run lint`, `npm run test`, `npm run build` en `frontend/`.
- `git diff --check`.
- Inspección manual del JSX/CSS resultante: un único `<svg>`, sin
  `::before`/`::after` de flecha, sin reglas de intercambio de iconos.
- Validación visual (capturas en reposo/hover/focus/táctil) queda como tarea
  manual pendiente si no hay navegador disponible en el entorno.
