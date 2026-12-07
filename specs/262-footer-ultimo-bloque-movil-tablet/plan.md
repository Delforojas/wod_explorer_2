# Plan técnico: Issue #262

## Análisis

- `.app-layout` ya es flex en columna con `min-height: 100svh` y `.app-main`
  con `flex: 1`; el footer ya queda al pie con contenido corto.
- `footer.css` (`max-width: 899px`) añade `margin-bottom: calc(80px + safe)`,
  que crea la franja vacía bajo el footer.
- El dock es `fixed`, por lo que tapa visualmente la parte inferior del footer
  al final del scroll.

## Enfoque (solo CSS)

1. `footer.css`: eliminar el margen inferior y, en <900 px, usar
   `height: auto; min-height: 124px; max-height: none` con
   `padding-bottom` que suma `env(safe-area-inset-bottom)`; subir el bloque
   `.delfo-footer__bottom` el mismo valor de área segura. Retirar la
   restricción de 640–899 px solapando con la regla ≤639 px sin duplicar.
2. `mobile-dock.css`: en `@media (max-width: 899px)` poner el dock en
   `position: sticky; bottom: calc(16px + safe); left: auto; transform: none;
   align-self: center; margin` para que ocupe espacio en el flujo antes del
   footer. Ajustar la regla ≤380 px (`bottom`) que ya existe.
3. `layout.css`: sin cambios salvo que la verificación visual los requiera.

## Verificación

- `npm run lint`, `npm run test`, `npm run build` en `frontend/`.
- `git diff --check` y comprobación de que el diff solo contiene `.css`.
- Inspección visual con el navegador a 320, 390, 430, 600, 768, 820, 899 y 900
  px si hay navegador disponible; si no, se declara como pendiente de
  validación manual.
