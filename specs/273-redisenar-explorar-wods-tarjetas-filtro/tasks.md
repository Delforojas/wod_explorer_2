# Tasks 273
- [x] T1 `WodsList.tsx`: cabecera, buscador, filtro segmentado con recuentos, contador, tarjetas y estado vacío.
- [x] T2 `wod.css`: estilos `wod-catalog-*` / `wod-filter-*` (móvil, ≥900px, hover, reduced-motion).
- [x] T3 `WodsList.test.tsx`: selectores actualizados + 3 tests nuevos.
- [x] T4 Verificación automática en alcance (ver abajo).
- [ ] T5 Revisión visual a 360, 390 y 430 px, tablet y escritorio, sin scroll horizontal; hover y reduced-motion. Pendiente: requiere navegador.
- [ ] T6 Comprobar que Benchmarks y Mis WODs se ven igual (no se tocó ningún estilo compartido; revisión visual pendiente).

## Verificación y Change Review (fases 7–9)
- `npm run lint`: exit 0. `npm run build`: exit 0. `git diff --check`: exit 0.
- `npm run test`: 209 pasan, 2 fallan: `LegalView.test.tsx` y `PrivacyView.test.tsx` (commit `8f3c85e`), preexistentes, ajenos a esta Issue y declarados por el usuario como fuera de alcance (issues aparte).
- Diffs: solo `WodsList.tsx`, `wod.css` (añadido al final, sin editar reglas existentes) y `WodsList.test.tsx`. Sin archivos nuevos fuera de `specs/` y `.workflow/`. `wodFilters.ts`, `WodsView.tsx`, API y rutas intactos.
- Change Review Guard: PASS.

## Ampliación (ronda 1)

Dos ajustes adicionales del usuario, dentro del alcance de #273:

1. **Filtro debajo del buscador también en escritorio**: en `wod.css`, eliminada la regla `@media (min-width: 900px) .wod-catalog-toolbar { grid-template-columns: ...; align-items: start; }`. `.wod-catalog-toolbar` queda en una columna a todos los anchos (buscador arriba, `.wod-filter` debajo, `gap: var(--space-3)`). `.wod-filter` no tenía `max-width`, así que ocupa el mismo ancho que el buscador.
2. **Contador oculto visualmente**: en `WodsList.tsx` se quitó el `<span className="wod-catalog-count-note">`. En `wod.css`, `.wod-catalog-count` pasa al patrón *visually hidden* (sigue anunciándose a lectores de pantalla vía `role="status"`/`aria-live`). `.wod-catalog-grid` recibe `margin-top: var(--space-5)` (20px) para no dejar un hueco donde estaba el contador visible.
3. `WodsList.test.tsx`: las dos aserciones del contador exacto ya no esperan el `<span>` de la nota.

### Verificación
- `npm run lint`: exit 0. `npm run build`: exit 0. `git diff --check`: exit 0.
- `npm run test`: 209 pasan, 2 fallan (los mismos preexistentes `LegalView`/`PrivacyView`, ajenos).
- Sin archivos nuevos. Solo `WodsList.tsx`, `wod.css`, `WodsList.test.tsx` modificados.

## Ampliación (ronda 2) — Filtro como píldoras

Cambio de estilo del control segmentado a píldoras redondas (artboard de escritorio), misma lógica (`role="group"`, `aria-label`, `aria-pressed`, `onClick`):

- `WodsList.tsx`: cada `.wod-filter-option` pasa a una sola línea: punto de color, etiqueta y recuento (solo el número, sin «WODs»).
- `wod.css`: `.wod-filter` sin fondo/borde/padding de contenedor, `display:flex; flex-wrap:wrap; gap:8px` (el `flex-wrap` es solo red de seguridad, no debería activarse a los anchos admitidos). `.wod-filter-option` como píldora (44px alto, radio 999px, borde `#2A2A2E`, fondo `#141416`). Activo: fondo/borde `#F5F5F4`, texto `#0B0B0C`. Hover solo en inactivas (`:not([aria-pressed="true"]):hover`) bajo `(hover: hover) and (pointer: fine)`, con transición de color 0,2s ya cubierta por la regla `prefers-reduced-motion` existente de `.wod-filter-option`. Móvil `≤480px`: `gap:6px`, `padding:0 12px`, `font-size:13px`.
- `WodsList.test.tsx`: aserciones del filtro actualizadas al nuevo orden de marcado (punto → etiqueta → número) y al recuento sin «WODs»; un test renombrado («...renders the three category pills») porque ya no es un control segmentado a todo el ancho.

### Verificación
- `npm run lint`: exit 0. `npm run build`: exit 0. `git diff --check`: exit 0.
- `npm run test`: 209 pasan, 2 fallan (mismos preexistentes `LegalView`/`PrivacyView`, ajenos).
- Sin archivos nuevos. Solo `WodsList.tsx`, `wod.css`, `WodsList.test.tsx` modificados.

### Nota
El punto de «Todos» es blanco (`#F5F5F4`) y, en estado activo, el fondo de la píldora también es `#F5F5F4`: el punto queda sin contraste frente al fondo cuando «Todos» está seleccionado. No añadí una excepción porque no se pidió; si quieres, puedo oscurecer el punto en ese estado (como hacía la versión anterior con `background: #0b0b0c`).
