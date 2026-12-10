# Spec 276 — Mis WODs como «tu biblioteca de entrenamientos»

## Objetivo
Rediseñar `/my-wods` (`MyWodsView` → `MyWodsList`) con el lenguaje de Explorar WODs (#273): cabecera editorial, acción principal clara, estado vacío guiado y tarjetas en cuadrícula a todo el ancho (#275).

## Alcance (solo archivos existentes)
`MyWodsList.tsx`, `my-wods.css`, `myWodsPresentation.test.tsx` (y `MyWodsPage.test.tsx` solo si cambiara algún texto probado; no ha hecho falta). Sin cambios en `useMyWods.ts`, `MyWodsView.tsx`, `MyWodsView.Types.ts`, `MyWodDetail.tsx`, `MyWodEditForm.tsx`, API ni rutas. Estilos nuevos bajo `.my-wods-page` y con prefijo `my-wods-*`; no se tocan `.my-wod-row`, `.my-wods-action`, `.catalog-register-*`, `.wod-*`.

## Comportamiento
- Cabecera: «MIS ENTRENAMIENTOS» (turquesa), `h1` «Mis WODs», subtítulo nuevo y chip `.my-wods-stat` con «N entrenamientos personales».
- Acciones (`nav` con `aria-label="Acciones de mis WODs"`): «Crear WOD» principal (naranja, 48 px) y «Resultados» secundaria (contorno, icono turquesa); a la derecha de la cabecera en ≥900 px, 2 columnas debajo en móvil.
- Estado vacío (`wods.length === 0`): icono, título «Todavía no has creado ningún WOD.» (`role="status"`), texto, 3 pasos, CTA «Crear mi primer WOD» (`/create-wod`) y enlace «o inspírate en Explorar WODs →» (`/wods`).
- Con WODs: barra «Tus WODs» + selector «Ordenar por» (mismas opciones/estado `sort`) y tarjetas (`article.my-wod-row.my-wods-card`): tipo legible con punto (For Time naranja, AMRAP turquesa, EMOM azul; desconocido tal cual), chip «N min», nombre (2 líneas máx.), y pie con «Ver WOD →», «Editar» y `DeleteIconButton`. Mismos `aria-label`, `role="group"`, callbacks.
- Cuadrícula: 1 columna, 2 (≥600 px), `auto-fill minmax(280px, 1fr)` (≥900 px). Hover −3 px; `prefers-reduced-motion` respetado.

## Criterios de aceptación
Los de la Issue #276. Automáticos: lint/test/build. Manuales: 360/390/430 px, tablet y 1280–1920 px.
