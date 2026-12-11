# Plan 295

## Enfoque técnico

1. `CreateWodView.tsx`: marcado nuevo (enlace atrás, cabecera, dos pasos con `aria-labelledby`, `fieldset` de radios para la modalidad, estado vacío con el botón, tarjetas con nombre, barra de envío con resumen y pista). Mismas props y handlers; `id` y `htmlFor` conservados.
2. CSS: `create-wod-form.css` (página, cabecera, mensajes, número de paso, envío), `wod-configuration.css` (tarjeta, campos, píldoras), `wod-exercises-list.css` (tarjeta, contador, vacío, añadir) y `wod-exercise-card.css` (tarjeta de ejercicio). Se eliminan las reglas del estilo anterior.
3. Especificidad: `.create-wod-form …` sobre las reglas genéricas de `forms.css`/`preferences.css`.

## Componentes afectados

Ver `spec.md` (Alcance).

## Verificación

`npm run lint`, `npm run test`, `npm run build`, `git diff --check`; prueba temporal en jsdom (eliminada); manual en 390/768/1280/1920 px.

## Trazabilidad

Issue #295 -> `spec.md` -> `plan.md` -> `tasks.md` -> verificaciones.
