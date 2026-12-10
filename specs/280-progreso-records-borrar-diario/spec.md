# Spec 280 — Progreso: Récords solo con récords, borrar desde el Diario y sin «+ Registrar» duplicado en móvil

## Objetivo
1. **Récords = solo récords**: sin selector «All Scores / Personal Records»; una tarjeta por ejercicio con su mejor marca.
2. **Diario con borrado**: cualquier resultado de WOD o de ejercicio se puede eliminar, con confirmación.
3. **Móvil**: una sola forma de registrar (el «+» del dock); «+ Registrar» de la cabecera solo en ≥ 900 px.

## Alcance
Solo los archivos de la Issue. Sin backend, APIs, rutas, esquemas, tipos de dominio, `exerciseResultsMode.ts`, `exerciseResultsFilter.ts`, `historyPresentation.ts` ni la pestaña Benchmarks (`PersonalBestsView.tsx`). Excepción acotada: `useHistory.ts` se amplía solo con el borrado.

## Comportamiento
- **Récords:** `MyExerciseResultsPage` inicia `mode` en `"best"`; la vista deja de pintar el selector y usa siempre `personalBests` (lista, carga, error con «Reintentar», vacío, búsqueda). `results` solo alimenta el resumen. Vacío: «Todavía no tienes mejores marcas calculables.» + «Registra una marca y aquí verás tu mejor resultado en cada ejercicio.» + CTA «+ Registrar mi primera marca» (`/exercise-results/new`). `mode`/`onModeChange` siguen en los tipos.
- **Borrado en el Diario:** `onDeleteEntry(entry)` (confirmación «¿Quieres eliminar este resultado?», `deleteWodResult` / `deleteExerciseResult`, `createSubmissionGuard`, quita la entrada del estado local sin recargar), `deletingEntryKey` (`${kind}-${id}`) y `deleteError` («No se pudo eliminar el resultado. Inténtalo de nuevo.»). La vista pinta `DeleteIconButton` (`Eliminar resultado de {nombre}`) en el pie de cada tarjeta junto a la hora y el error con `role="alert"` sobre la lista.
- **Móvil:** `.progress-register { display: none }` por debajo de 900 px; la cabecera queda con antetítulo, título y descripción.

## Criterios de aceptación
Los de la Issue #280. Automáticos: lint/test/build. Manuales: 360/390/430 px, tablet y escritorio; «+ Registrar» ausente en móvil y presente en escritorio.
