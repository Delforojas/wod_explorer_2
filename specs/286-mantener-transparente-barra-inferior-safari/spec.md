# Spec 286 - Mantener transparente la barra inferior de Safari al ocultar el dock

## Objetivo

En iPhone (Safari 26), la zona bajo la barra inferior flotante del navegador debe seguir siendo transparente siempre, también tras ocultar y mostrar el dock móvil, sin cambiar el comportamiento de ocultar al bajar y mostrar al subir.

## Causa

`.mobile-navigation-hidden:not(:focus-within)` (`mobile-dock.css`, sección 9) desplazaba el dock con `translateY(calc(100% + 32px))`. El dock es `position: sticky` y, durante los 0,3 s de la transición, atravesaba el borde inferior de la pantalla. Desde iOS 26 Safari detecta elementos fixed/sticky que tocan ese borde y pinta un fondo sólido bajo su barra, que persiste aunque el dock vuelva. Por eso la barra es transparente al entrar y deja de serlo al primer scroll hacia abajo.

## Alcance

- Solo `frontend/src/styles/mobile-dock.css`:
  - `.mobile-navigation-hidden:not(:focus-within)`: `transform: scale(0.92)` en lugar del desplazamiento.
  - `.mobile-navigation` (regla base): `transform-origin: 50% 100%`.
  - Actualizar el comentario de la sección 9 explicando por qué no debe desplazarse hacia el borde.
- Se mantienen `visibility: hidden`, `opacity: 0` y `pointer-events: none` del estado oculto, y el bloque de `prefers-reduced-motion`.

## Fuera de alcance

- `MobileNavigation.tsx`, `useHideOnScrollDirection` y cualquier lógica (umbral, inicio/final de página, foco, aviso de Progreso, hoja de registro).
- Posición y aspecto del dock visible; archivos nuevos (salvo el SDD).

## Comportamiento esperado

- Al bajar, el dock se desvanece y encoge en su sitio; al subir reaparece al revés.
- La barra inferior de Safari permanece transparente al entrar, bajar, subir y llegar al final.
- Chrome Android y escritorio: sin cambios salvo la animación. Con movimiento reducido el dock sigue siempre visible y sin animación.

## Criterios de aceptación

- [x] No se ha creado ningún archivo; solo se modifica `mobile-dock.css` (más `specs/` y `.workflow/`).
- [x] El dock oculto no se desplaza hacia el borde: `scale(0.92)` + `opacity: 0` + `visibility: hidden`.
- [ ] La barra inferior de Safari permanece transparente al hacer scroll en cualquier dirección (manual, iPhone).
- [x] La lógica de ocultar/mostrar no cambia (ningún archivo TS/TSX modificado).
- [x] Movimiento reducido sin cambios.
- [x] `npm run lint`, `npm run test` y `npm run build` pasan en `frontend/` (con los 2 fallos preexistentes de Legal/Privacy en test).

## Verificación manual (iPhone, Safari 26)

1. Vaciar datos del sitio / caché de la PWA, o usar pestaña privada.
2. En Inicio, comprobar que el contenido se ve a través de la barra inferior.
3. Bajar (el dock se oculta) y subir (reaparece) varias veces: la barra sigue transparente.
4. Llegar al final: el footer llega al borde (#285) y la barra sigue transparente.
5. Si aparece el fondo sólido, ocultar `.scroll-to-top` con Safari Web Inspector para descartarlo y anotar aquí el resultado: _pendiente_.
