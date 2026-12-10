# Plan 273
1. `WodsList.tsx`: nuevo marcado con clases `wod-catalog-*` / `wod-filter-*`; recuentos por categoría, copia ordenada por nombre y movimientos (3 + «+N») calculados dentro del componente. `filterWods` y compañía sin tocar.
2. `wod.css`: bloque nuevo al final (gana a los estilos móviles compartidos sin editarlos); selectores solo con prefijo propio.
3. `WodsList.test.tsx`: adaptar selectores (filtro, contador, orden de la tarjeta, icono del buscador) y añadir tests de etiqueta oculta, orden por nombre y chips de movimientos.
4. Verificación: lint, test, build, `git diff --check`; revisión de alcance.
Trazabilidad: Issue → spec → plan → tasks → verificación.
