# Plan 292

## Enfoque técnico

1. `Footer.tsx`: constante `SOCIAL_LINKS` (mismas URL y `aria-label`) y 4 copias del grupo (`MARQUEE_COPIES`); la primera accesible, las demás `aria-hidden` con `tabIndex={-1}`. Nuevo marcado: banda, cuerpo (marca, lema, descripción, legales) y barra inferior con el botón de cookies.
2. `footer.css`: reescrito sin alturas fijas, con los valores de la Issue; animación `-25 %`, pausa con hover/foco, movimiento reducido con una sola copia; se eliminan aurora, rejilla, estrellas y lema antiguo.
3. `footer.test.tsx`: se mantienen las aserciones y se añaden lema con `<span>`, botón de cookies, orden de las 4 redes por copia, portfolio en la primera copia y copias con `aria-hidden`/`tabindex="-1"`.

## Componentes afectados

`Footer.tsx`, `footer.css`, `footer.test.tsx`.

## Verificación

`npm run lint`, `npm run test`, `npm run build`, `git diff --check`; manual en dispositivo (ver `spec.md`).

## Trazabilidad

Issue #292 -> `spec.md` -> `plan.md` -> `tasks.md` -> verificaciones.
