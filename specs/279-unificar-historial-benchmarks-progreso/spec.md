# Spec 279 — Sección «Progreso» con pestañas Diario, Récords y Benchmarks

## Objetivo
Unificar Historial (`/history`), Benchmarks de ejercicios (`/my-exercise-results`) y Mejores marcas (`/personal-bests`) en una sola sección «Progreso» con 3 pestañas que son enlaces entre las rutas existentes: **Diario**, **Récords** y **Benchmarks** (mejor resultado por WOD).

## Alcance (solo archivos existentes; sin rutas nuevas ni cambios en `App.tsx`)
`navigation.ts`, `NavigationLinks.tsx`, `DesktopNavigation.tsx`, `HistoryView.tsx`, `MyExerciseResultsView.tsx`, `PersonalBestsView.tsx`, `my-exercise-results.css`, `history.css` y los tests `NavigationPlacement`, `HistoryView` y `myExerciseResultsPresentation`. Sin cambios en hooks, API, esquemas, tipos, funciones de presentación ni backend.

## Comportamiento
- **Navegación:** `NavigationItem.activePaths?`; `progressNavigation` (Diario `/history`, Récords `/my-exercise-results`, Benchmarks `/personal-bests`); un único «Progreso» (`to: /history`, icono `progress`, activo en las 3 rutas) en la barra lateral, el dock móvil y `personalNavigation`; vista previa bloqueada para visitantes con «Mis WODs» y «Progreso». Sin `activePaths` el comportamiento no cambia.
- **Cabecera común** (`ProgressHeader`, exportada desde `NavigationLinks.tsx` para no crear archivos): «TU PROGRESO», `<h1>Progreso</h1>`, subtítulo por pestaña, botón «+ Registrar» con menú (`aria-expanded`, foco en la primera opción, `Escape` y clic fuera cierran) hacia «Resultado de WOD» (`/my-wod-results/new`) y «Marca de ejercicio» (`/exercise-results/new`), y `nav.progress-tabs` (`aria-label="Secciones de Progreso"`) con `NavLink` y `aria-current="page"`.
- **Diario y Récords:** se sustituyen su cabecera propia y «+ Add Score»; el resto (filtros, resumen, tarjetas, buscador, modos) se mantiene.
- **Benchmarks:** tarjetas separadas por `origin` («Benchmarks del catálogo» / «Tus WODs»), insignia de tipo con punto de color, resultado protagonista, fecha en el pie, insignia «Mejor marca»; sin «Versión ID»; estado vacío guiado («Explorar WODs», «Registrar resultado de WOD»); carga y error en tarjeta.

## Verificación de Benchmarks
`PersonalBestsView` no tenía test: se añaden casos al test de presentación más cercano (`myExerciseResultsPresentation.test.tsx`), sin crear archivos.

## Trabajo futuro (fuera de alcance)
Récords por repeticiones (1RM/3RM/5RM) y 1RM estimado; gráfica de evolución por ejercicio y WOD; calculadora de porcentajes; aviso «¡Nuevo PR!»; Rx/escalado y notas en WODs; integrar «Resultados» de Mis WODs en Diario.

## Criterios de aceptación
Los de la Issue #279. Automáticos: lint/test/build. Manuales: 360/390/430 px, tablet, 1280–1920 px, sin salto de cabecera/pestañas entre las 3 rutas, `prefers-reduced-motion`.
