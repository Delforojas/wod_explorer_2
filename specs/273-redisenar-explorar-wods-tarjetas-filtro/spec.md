# Spec 273 — Rediseño de Explorar WODs con tarjetas y filtro a todo el ancho

## Objetivo
Rediseñar `/wods` (`WodsView` → `WodsList`) con el estilo de la app: cabecera tipo landing, buscador grande, filtro de categoría segmentado a todo el ancho con recuento, contador y tarjetas de WOD con movimientos. Sin scroll horizontal.

## Alcance (solo archivos existentes)
`WodsList.tsx` (marcado y cálculos de presentación), `wod.css` (estilos nuevos `wod-catalog-*` / `wod-filter-*`), `WodsList.test.tsx`.
Sin cambios en `wodFilters.ts`, `WodsView.tsx`, API, rutas, `exercise-results-mode-*`, `my-wod-row`, `my-wods-*`, `catalog-search-*`.

## Comportamiento
- Cabecera: «CATÁLOGO DE WODS» (turquesa), «Encuentra tu próximo WOD.» («WOD.» naranja), subtítulo.
- Buscador: etiqueta solo para lectores de pantalla (`htmlFor` intacto), 52 px, 16 px de texto, placeholder «Fran, Cindy, Murph…», botón de limpiar, `Escape`, contador de caracteres.
- Filtro `.wod-filter`: rejilla de 3 columnas iguales; etiqueta + punto de color + recuento total por categoría; `role=group`, `aria-label`, `aria-pressed`. En ≥900px, en la misma fila que el buscador (máx. 420 px).
- Contador: mismos textos + «· ordenados por nombre» (la lista se ordena por nombre solo para presentación, con una copia; `filterWods` no se modifica).
- Tarjeta: categoría (punto) + tipo; nombre; time cap o rondas; hasta 3 movimientos por `position` + «+N»; pie con «Ver WOD →» y, con sesión, «+ Registrar».
- Estado vacío: mismos textos y botón; estilo de tarjeta.
- `prefers-reduced-motion` respetado; zonas táctiles ≥44 px; foco visible.

## Criterios de aceptación
Los de la Issue #273. Automáticos: lint/test/build. Manuales: 360/390/430 px, tablet y escritorio.
