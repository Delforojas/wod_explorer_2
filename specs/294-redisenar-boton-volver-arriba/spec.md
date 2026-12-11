# Spec 294 - Rediseñar el botón «Volver arriba»

## Objetivo

Sustituir la píldora de 220 × 60 px con deslizador degradado por un círculo plano con el lenguaje de las tarjetas (#141416 / #2A2A2E) y el hover naranja invertido de la barra lateral (#291).

## Alcance (solo estos archivos)

- `frontend/src/components/layout/ScrollToTopButton.tsx`: solo marcado; el botón contiene únicamente el SVG de la flecha (`scroll-to-top__icon`, `aria-hidden`, `M12 19V5M5 12l7-7 7 7`, `strokeWidth` 2.2). Se mantienen `type="button"`, `className="scroll-to-top"` y `aria-label="Volver arriba"`. La lógica (`shouldShowScrollTop`, `getScrollToTopOptions`, listeners, `handleScrollToTop`) y `utils/scrollToTop.ts` no cambian.
- `frontend/src/styles/scroll-to-top.css`: reescrito; se elimina todo lo del deslizador, la etiqueta y la expansión, y se actualiza el comentario de cabecera.
- `frontend/src/styles/footer.css`: `padding-right: 72px` en `.delfo-footer__bottom` desde 900 px, para que el botón no tape el copyright ni «Configurar cookies».

## Comportamiento

- Fijo, 48 px (44 px por debajo de 900 px), `border-radius: 999px`, `display: grid; place-items: center`, sin padding, `z-index: 20`.
- Reposo: fondo `#141416`, borde `1px solid #2A2A2E`, flecha `#FF7A1A` de 20 px, sombra `0 8px 24px rgb(0 0 0 / 45%)`.
- Hover (`hover: hover` y `pointer: fine`): fondo y borde `--color-orange-500`, flecha `#0B0B0C`, `translateY(-2px)`, sombra `0 10px 28px rgb(255 107 0 / 28%)`.
- Pulsado: `scale(.94)`, fondo y borde `#E85F00`, flecha `#0B0B0C`, sin sombra (también con el puntero encima).
- Foco de teclado: contorno turquesa de 2 px con 3 px de separación.
- Transiciones de 0,2 s `ease` en fondo, borde, color, transform y sombra; animación de entrada `opacity 0 → 1` y `scale(.9) → 1` en 0,2 s (sin `forwards`, para no anular el `translateY` del hover). El componente sigue montándose y desmontándose como antes.
- Posición: escritorio `right/bottom: calc(var(--space-6) + env(safe-area-inset-*))`; móvil y tablet `right: calc(var(--space-4) + …)` y `bottom: calc(100px + env(safe-area-inset-bottom))`, por encima del dock.
- `prefers-reduced-motion: reduce`: sin animación, sin transiciones y sin `translateY`/`scale`. `-webkit-tap-highlight-color: transparent`.

## Tests

No hay tests ni snapshots que dependan de `.scroll-to-top__slider` ni `.scroll-to-top__label` (búsqueda en `src/`); no existe test del componente y la Issue no permite crear archivos. `utils/scrollToTop.test.ts` no cambia.

## Criterios de aceptación

- [x] Solo se modifican los archivos de la tabla (más `specs/` y `.workflow/`); sin archivos nuevos.
- [x] Lógica de visibilidad, scroll y foco sin cambios.
- [x] Círculo plano de 48/44 px con los estados de la Issue (CSS).
- [x] `padding-right: 72px` en la fila inferior del footer en escritorio.
- [ ] En escritorio no tapa enlaces del footer ni «Configurar cookies» al final de la página (manual).
- [ ] En móvil queda sobre el dock sin solaparse con el «+» (manual).
- [x] Con `prefers-reduced-motion` no hay animaciones (CSS).
- [x] `npm run lint`, `npm run test`, `npm run build` (test con los 2 fallos preexistentes de Legal/Privacy).

## Verificación manual

Escritorio: reposo, hover (naranja invertido), pulsado, Tab; al llegar al final el botón no tapa los enlaces legales ni «Configurar cookies». Móvil/tablet: 44 px sobre el dock sin tocar el «+», sin hover pegado tras tocar. Con «Reducir movimiento»: sin animaciones ni desplazamientos.
