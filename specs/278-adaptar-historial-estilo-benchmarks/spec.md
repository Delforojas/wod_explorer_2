# Spec 278 — Historial con el estilo de Benchmarks (#277)

## Objetivo
Aplicar a `HistoryView` el lenguaje visual de Benchmarks: cabecera editorial con acciones, resumen numérico, barra de herramientas compacta, línea de tiempo en tarjetas agrupadas por día y estado vacío guiado.

## Alcance (solo archivos existentes)
`HistoryView.tsx`, `history.css`, `HistoryView.test.tsx`. Sin cambios en `useHistory.ts`, `historyPresentation.ts`, `HistoryView.Types.ts`, página, API ni rutas. Props, callbacks, foco (`useRef`/`useEffect`) y animación del panel de fechas se mantienen. Estilos nuevos bajo `.history-page` y prefijo `history-*`; Benchmarks no cambia. No se añaden clases a los elementos que fijan los tests.

## Comportamiento
- `.history-hero`: cabecera actual + `nav.history-actions` (`aria-label="Registrar actividad"`) con «+ Registrar WOD» (primario, `/my-wod-results/new`) y «+ Registrar ejercicio» (`/exercise-results/new`). Subtítulo nuevo.
- Resumen `dl.history-stats` (Resultados, WODs, Ejercicios) con la nota «Según los filtros activos»; solo sin carga y con entradas.
- `.history-toolbar`: selector de tipo compacto + bloque de fechas en píldora (chip ámbar, botón de contorno); panel de fechas como tarjeta, 2 columnas desde 600 px, inputs 48 px / 16 px.
- Línea de tiempo: grupos por día local respetando el orden recibido, `section[aria-labelledby]` con `h3.history-day` («Hoy», «Ayer» o fecha larga) y contador; tarjetas `history-entry--wod` / `--exercise` con barra lateral de color, resultado protagonista sin monoespaciada, chips de WOD, pie con icono de reloj y hora (fecha completa en `title` y texto para lectores de pantalla).
- Estados: vacío guiado con CTA; carga, error y errores por fuente como tarjeta.

## Criterios de aceptación
Los de la Issue #278. Automáticos: lint/test/build. Manuales: 360/390/430 px, tablet, 1280–1920 px y Benchmarks sin cambios visuales.
