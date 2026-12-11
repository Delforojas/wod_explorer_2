# Spec 290 - Corregir el botón gigante del estado vacío de Mis WODs y alinear la vista

## Objetivo

Arreglar el CTA «+ Crear mi primer WOD» (≈140 px de alto en móvil) y alinear Mis WODs con el sistema visual actual (#287, #288, #289), dejando un único CTA principal en el estado vacío.

## Causa

En `@media (max-width: 480px)`, `.my-wods-nav-link { flex: 1 1 140px; }` reparte el ancho de la cabecera. El CTA vacío reutiliza esa clase dentro de `.my-wods-empty` (columna), donde el `flex-basis` actúa sobre la altura.

## Alcance (solo estos archivos)

- `frontend/src/styles/my-wods.css`
- `frontend/src/views/my-wods/components/MyWodsList.tsx`
- `frontend/src/views/my-wods/myWodsPresentation.test.tsx`

## Comportamiento esperado

- **CTA vacío** (`.my-wods-page .my-wods-empty-cta`): `flex: none`, `height: auto`, `min-height: 52px`, `padding: 0 28px`; `align-self: stretch` en móvil (<600 px) y `center` desde 600 px. Misma especificidad que `.my-wods-page .my-wods-nav-link` y declarado después, por lo que prevalece sobre su `min-height` y sobre el `flex` móvil.
- **Cabecera:** `<h1>Mis <span>WODs</span></h1>` con el span en `--color-orange-500` (nombre accesible «Mis WODs»); antetítulo turquesa, subtítulo y chip contador sin cambios.
- **Acciones de la cabecera** («Resultados», «+ Crear WOD»): solo con al menos un WOD. Con la lista vacía no se renderiza el `<nav>`.
- **Estado vacío:** tarjeta `#141416`, borde discontinuo `#2A2A2E`, radio 24, padding 32×20 (40×32 desde 600 px); icono 56 px con `rgb(255 107 0 / 12%)`; título con `max-width: 18ch` y `role="status"`; texto gris 15 px, `max-width: 36ch`, con «resultados» en vez de «marcas»; pasos en filas de 44 px con círculo de 22 px y texto de 14 px (1 columna en móvil, 3 desde 600 px); enlace «o inspírate en Explorar WODs →» en `#FF7A1A` (hover `#FFA05C`), 44 px y foco turquesa.
- **Lista con WODs:** sin cambios (tarjetas, orden, Ver/Editar/Eliminar, rutas).

## Restricciones

Sin archivos de código nuevos; sin cambios en `useMyWods`, `MyWodsView`, tipos, API ni rutas; se mantienen `role="status"` y las clases `my-wods-nav-link my-wods-create my-wods-empty-cta`; clases compartidas con otras pantallas sin tocar (solo reglas bajo `.my-wods-page` y las del estado vacío, más la regla `.my-wods-empty-link` y `.my-wods-empty-title/-text`, propias del estado vacío).

## Criterios de aceptación

- [x] Ningún archivo nuevo de código; solo los de la tabla (más `specs/` y `.workflow/`).
- [ ] En móvil el CTA mide 52 px de alto (todo el ancho); en escritorio centrado y ajustado al contenido (manual).
- [x] Con la lista vacía hay un único CTA a `/create-wod` y no aparece «Resultados» (test).
- [x] Título con acento naranja, enlace secundario naranja, «resultados» en vez de «marcas».
- [x] Lista con WODs igual (test existente + `MyWodsPage.test.tsx` sin cambios).
- [ ] Correcto a 360, 390 y 430 px, tablet y escritorio (manual).
- [x] `npm run lint`, `npm run test`, `npm run build` (test con los 2 fallos preexistentes de Legal/Privacy).

## Verificación manual

Mis WODs sin WODs en 360/390/430 px: CTA de 52 px a todo el ancho, sin «Resultados» ni segundo «Crear WOD»; en tablet/escritorio CTA centrado y pasos en 3 columnas. Con WODs: acciones «Resultados» y «+ Crear WOD» visibles (48 px), lista, orden y acciones intactos.
