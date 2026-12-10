import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import type { MyExerciseResultsViewProps } from "./MyExerciseResultsView.Types";

import ExerciseResultsList from "./components/ExerciseResultsList";
import { filterExerciseResults } from "./exerciseResultsFilter";
import { getResultsForMode } from "./exerciseResultsMode";

function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M8 4h8v5a4 4 0 0 1-8 0V4ZM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4" />
    </svg>
  );
}

function MyExerciseResultsView({
  results,
  personalBests,
  exercises,
  mode,
  resultsLoading,
  personalBestsLoading,
  resultsError,
  personalBestsError,
  exercisesError,
  onModeChange,
  onRetryResults,
  onRetryPersonalBests,
  onRetryExercises,
  deleteError,
  deletingId,
  onDelete,
}: MyExerciseResultsViewProps) {
  const [search, setSearch] = useState("");
  const activeResults = getResultsForMode(results, personalBests, mode);
  const visibleResults = filterExerciseResults(activeResults, exercises, search);
  const personalBestIds = new Set(personalBests.map((result) => result.id));
  const activeLoading = mode === "best" ? personalBestsLoading : resultsLoading;
  const activeError = mode === "best" ? personalBestsError : resultsError;
  const activeErrorRetry =
    mode === "best" ? onRetryPersonalBests : onRetryResults;

  // Resumen de progreso: solo presentación, calculado con las props.
  const showSummary =
    !resultsLoading &&
    !personalBestsLoading &&
    !resultsError &&
    !personalBestsError &&
    results.length > 0;
  const workedExercises = new Set(results.map((result) => result.exerciseId))
    .size;

  return (
    <section className="exercise-results-page benchmarks-page">
      <div className="exercise-results-container">

        {/* ENCABEZADO Y ACCIÓN PRINCIPAL */}

        <div className="benchmarks-top">
          <header className="exercise-results-header benchmarks-header">
            <p className="exercise-results-eyebrow">
              Seguimiento personal
            </p>

            <h1>Benchmarks</h1>

            <p className="exercise-results-description">
              Tus marcas en cada ejercicio y tus récords personales, en un solo
              sitio.
            </p>
          </header>

          <nav
            className="exercise-results-navigation"
            aria-label="Secciones de Benchmarks"
          >
            <NavLink
              to="/exercise-results/new"
              className="exercise-results-nav-link exercise-results-nav-action"
            >
              + Add Score
            </NavLink>
          </nav>
        </div>

        {/* RESUMEN DE PROGRESO */}

        {showSummary && (
          <dl className="benchmarks-stats">
            <div className="benchmarks-stat">
              <dt>Marcas registradas</dt>
              <dd>{results.length}</dd>
            </div>

            <div className="benchmarks-stat benchmarks-stat--records">
              <dt>Récords personales</dt>
              <dd>
                <TrophyIcon />
                {personalBests.length}
              </dd>
            </div>

            <div className="benchmarks-stat">
              <dt>Ejercicios trabajados</dt>
              <dd>{workedExercises}</dd>
            </div>
          </dl>
        )}

        {/* HERRAMIENTAS: MODO + BÚSQUEDA */}

        <div className="benchmarks-toolbar">
          <div
            className="exercise-results-mode-toggle"
            role="group"
            aria-label="Modo de Benchmarks"
          >
            <button
              type="button"
              className="exercise-results-mode-button"
              aria-pressed={mode === "all"}
              onClick={() => onModeChange("all")}
            >
              All Scores
            </button>
            <button
              type="button"
              className="exercise-results-mode-button"
              aria-pressed={mode === "best"}
              onClick={() => onModeChange("best")}
            >
              <TrophyIcon />
              Personal Records
            </button>
          </div>

          <div className="exercise-results-filter">
            <label
              className="benchmarks-sr-only"
              htmlFor="exercise-results-exercise-filter"
            >
              Buscar ejercicio
            </label>
            <div className="exercise-results-search-control">
              <span className="exercise-results-search-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                  <circle cx="11" cy="11" r="6" />
                  <path d="m16 16 4 4" />
                </svg>
              </span>

              <input
                id="exercise-results-exercise-filter"
                type="search"
                placeholder="Buscar ejercicio..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                autoComplete="off"
              />

              {search.length > 0 && (
                <button
                  type="button"
                  className="exercise-results-search-clear"
                  aria-label="Limpiar búsqueda de ejercicio"
                  onClick={() => setSearch("")}
                >
                  <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
                    <path d="m7 7 10 10M17 7 7 17" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* CONTENIDO */}

        {exercisesError && (
          <div className="exercise-results-state">
            <p className="exercise-results-error" role="alert">
              {exercisesError}
            </p>
            <button
              className="exercise-results-retry"
              type="button"
              onClick={onRetryExercises}
            >
              Reintentar nombres
            </button>
          </div>
        )}

        {deleteError && (
          <p className="exercise-results-error" role="alert">
            {deleteError}
          </p>
        )}

        {activeLoading ? (
          <p className="exercise-results-loading" role="status">
            {mode === "best"
              ? "Cargando tus mejores marcas..."
              : "Cargando tus marcas..."}
          </p>
        ) : activeError ? (
          <div className="exercise-results-state">
            <p className="exercise-results-error" role="alert">
              {activeError}
            </p>
            <button
              className="exercise-results-retry"
              type="button"
              onClick={activeErrorRetry}
            >
              Reintentar
            </button>
          </div>
        ) : visibleResults.length === 0 ? (
          activeResults.length === 0 ? (
            <div className="benchmarks-empty">
              <span className="benchmarks-empty-icon" aria-hidden="true">
                <TrophyIcon />
              </span>

              <p
                className="benchmarks-empty-title"
                role="status"
                aria-live="polite"
              >
                {mode === "best"
                  ? "Todavía no tienes mejores marcas calculables."
                  : "Todavía no has registrado ninguna marca."}
              </p>

              <p className="benchmarks-empty-text">
                {mode === "best"
                  ? "Registra marcas y tus mejores resultados aparecerán aquí."
                  : "Registra tu primera marca —peso, repeticiones, tiempo o distancia— y aquí verás tu evolución y tus récords personales."}
              </p>

              {mode !== "best" && (
                <>
                  <Link
                    to="/exercise-results/new"
                    className="benchmarks-cta"
                  >
                    + Registrar mi primera marca
                  </Link>

                  <Link to="/exercises" className="benchmarks-empty-link">
                    Ver ejercicios →
                  </Link>
                </>
              )}
            </div>
          ) : (
            <p
              className="exercise-results-empty"
              role="status"
              aria-live="polite"
            >
              {`No se encontraron marcas para "${search.trim()}".`}
            </p>
          )
        ) : (
          <ExerciseResultsList
            results={visibleResults}
            exercises={exercises}
            personalBestIds={personalBestIds}
            deletingId={deletingId}
            onDelete={onDelete}
          />
        )}
      </div>
    </section>
  );
}

export default MyExerciseResultsView;
