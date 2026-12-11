# Plan 286

## Enfoque técnico

1. Sustituir el desplazamiento del estado oculto del dock por `transform: scale(0.92)`, de modo que el elemento nunca cruce el borde inferior del viewport.
2. Añadir `transform-origin: 50% 100%` a `.mobile-navigation` para que encoja y crezca desde su borde inferior tanto al ocultarse como al volver (la regla base aplica en ambos sentidos de la transición).
3. Documentar en la sección 9 la razón (comportamiento de Safari iOS 26+).
4. No tocar la transición (`transform`/`opacity` 0,3 s, `visibility` con retardo), `pointer-events: none` ni el bloque de movimiento reducido, que ya fuerza el dock visible y sin transform.

## Componentes afectados

- `frontend/src/styles/mobile-dock.css` (únicamente).

## Dependencias

- #285 (footer al borde y capa de puntos con `lvh`) ya está en `main`.

## Verificación

- `npm run lint`, `npm run test`, `npm run build` en `frontend/`; `git diff --check` en la raíz.
- Inspección del CSS compilado: ausencia de `translateY(calc(100% + 32px))` y presencia de `scale(.92)`.
- Manual en iPhone con Safari 26 (ver `spec.md`).

## Trazabilidad

Issue #286 -> `spec.md` -> `plan.md` -> `tasks.md` -> verificaciones.
