# Especificación: Issue #263

## Objetivo

Sustituir únicamente la apariencia de `button.scroll-to-top` por un port fiel
del componente «Cue Foundations · Glossy Slider Call Button» (cue172, 21st.dev
id 45361), con paleta naranja del proyecto, conservando la expansión del
slider y el desvanecimiento del texto, pero con **una única flecha hacia
arriba siempre visible** (sin intercambio ni crossfade de iconos).

## Alcance

- `frontend/src/components/layout/ScrollToTopButton.tsx`: solo marcado interno
  del `<button>` existente (slider con un único SVG de flecha, etiqueta).
- `frontend/src/styles/scroll-to-top.css`: diseño y reglas responsive.
- Se conserva la lógica: visibilidad por scroll, cambios de ruta,
  `handleScrollToTop`, desplazamiento condicional y foco en `#main-content`.
- Sin dependencias, Tailwind, shadcn, `"use client"`, fuentes externas ni
  cambios en footer, dock o layout.

## Fuente de referencia

El código original se obtuvo del catálogo 21st.dev (componente 45361, Cue ID
cue172). La Issue, ya actualizada dos veces, pide explícitamente eliminar la
mecánica de intercambio de iconos de ese original (puntos ↔ teléfono) y
sustituirla por un único icono de flecha estático.

## Historial de corrección (actualización del 07/12/2026, prioridad alta)

La implementación previa dejó **dos flechas superpuestas**: un SVG de puntos
(`.scroll-to-top__icon--dots`) y un SVG de flecha sólida, con transiciones de
opacidad/transform que las intercambiaban en hover/focus/táctil. Resultado
incorrecto según el usuario. Se corrige a continuación.

## Comportamiento esperado (versión corregida)

- El `<button>` contiene exactamente:
  - `span.scroll-to-top__slider` con **un único** `svg.scroll-to-top__icon-arrow`
    (`fill="none"`, `stroke="currentColor"`, `path="M12 19V5M5 12l7-7 7 7"`,
    `aria-hidden="true"`), visible y centrado en todos los estados.
  - `span.scroll-to-top__label` (o `__text`) con «Volver arriba».
- Reposo: píldora negra glossy (`#101010`, borde gris, sombras originales),
  slider naranja (`--color-orange-300` → `--color-orange-500`) a la izquierda
  con la flecha negra centrada dentro, etiqueta visible.
- Hover y `focus-visible`: el slider se expande en 0.65 s
  `cubic-bezier(0.22,1,0.36,1)` hasta ocupar la píldora; la flecha permanece
  exactamente igual (sin fade, sin transform, sin segundo icono) y queda
  centrada en el slider expandido; el texto se desvanece.
- Táctil (`hover: none`/`pointer: coarse`): variante compacta circular con el
  slider expandido y la misma flecha visible por defecto; sin etiqueta.
- No existen pseudoelementos `::before`/`::after` en `.scroll-to-top` que
  dibujen flechas adicionales.
- `prefers-reduced-motion`: sin transiciones.
- Posición flotante existente; en <900 px por encima del dock.
- El nombre accesible sigue siendo «Volver arriba» (`aria-label`); el
  contenido interno es decorativo (`aria-hidden`).

## Criterios de aceptación

Los de la Issue #263 más la corrección de prioridad alta:

1. Escritorio: diseño negro/naranja con etiqueta «Volver arriba».
2. Hover/focus-visible: slider expandido, **una sola flecha negra** centrada,
   sin crossfade ni segunda flecha; texto oculto.
3. Táctil: la misma flecha única visible sin hover.
4. Lógica de scroll, ruta y foco intacta.
5. Teclado, nombre accesible, `focus-visible` y contraste suficientes.
6. `prefers-reduced-motion` respetado.
7. Sin solapes problemáticos con dock/footer; `env(safe-area-inset-*)`.
8. Sin scroll horizontal ni regresión visual en desktop.
9. Sin dependencias nuevas ni cambios fuera de alcance.
10. Inspección del DOM: un único `<svg>` de flecha; ningún `::before`/`::after`
    con contenido de flecha en `.scroll-to-top`.
