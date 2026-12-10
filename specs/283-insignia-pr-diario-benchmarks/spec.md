# Spec 283 — Insignia PR en el Diario y «PR» como única insignia de récord

## Objetivo
El Diario marca los **récords vigentes** (ejercicio y WOD) con la insignia PR y borde ámbar suave; Benchmarks sustituye «Mejor marca» por la misma insignia. Una sola insignia de récord en toda la app.

## Alcance
Solo los archivos de la Issue (dependencia #282, ya en `main`). Sin backend, APIs, rutas, filtros, fechas ni borrado (salvo recargar los récords tras borrar). Se reutiliza `PersonalBestBadge` sin cambiar su marcado.

## Comportamiento
- `useHistory`: carga en paralelo `getExercisePersonalBests()` y `getPersonalBests()` y expone `personalBestKeys: ReadonlySet<string>` (`EXERCISE-<id>`, `WOD-<id>`, la misma clave que las tarjetas). Si alguna falla, el conjunto queda vacío sin error visible. Tras un borrado correcto se recargan los récords. No cambian carga de resultados, filtros, fechas, borrado ni `modeCounts`.
- `HistoryView`: si `personalBestKeys.has(clave)`, `<PersonalBestBadge />` a la derecha de la cabecera y clase `history-entry--pr` en el `article`; la barra lateral del tipo se mantiene.
- `PersonalBestsView`: `<PersonalBestBadge />` en lugar de la píldora «Mejor marca», misma posición.
- CSS (`history.css`): píldora ámbar común para `.history-page` y `.personal-bests-page`; `.history-entry--pr` con borde y brillo ámbar (valores de Récords); se elimina `.personal-best-badge*`.
- La insignia marca el récord vigente; el «fue PR en su día» queda fuera de alcance (requiere histórico en backend).

## Fuera de alcance
Píldora de filtro «★ PRs N»; PR histórico y aviso «¡Nuevo PR!».

## Criterios de aceptación
Los de la Issue #283. Automáticos: lint/test/build. Manual: la insignia y el borde ámbar se ven en el Diario sin desbordar a 360 px y en escritorio.
