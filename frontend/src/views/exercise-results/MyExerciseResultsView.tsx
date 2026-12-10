import { useState } from "react";
import { Link } from "react-router-dom";

import { ProgressHeader } from "../../components/layout/NavigationLinks";

import type { MyExerciseResultsViewProps } from "./MyExerciseResultsView.Types";

import ExerciseResultsList from "./components/ExerciseResultsList";
import { filterExerciseResults } from "./exerciseResultsFilter";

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
  resultsLoading,
  personalBestsLoading,
  resultsError,
  personalBestsError,
  exercisesError,
  onRetryPersonalBests,
  onRetryExercises,
  deleteError,
  deletingId,
  onDelete,
}: MyExerciseResultsViewProps) {
  const [search, setSearch] = useState("");
  // Récords muestra siempre los récords personales; `results` solo alimenta
  // el resumen.
  const visibleResults = filterExerciseResults(personalBests, exercises, search);
  const personalBestIds = new Set(personalBests.map((result) => result.id));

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

        {/* CABECERA COMÚN DE PROGRESO */}

        <ProgressHeader description="Tu mejor marca en cada ejercicio." />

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

        {/* BÚSQUEDA */}

        <div className="benchmarks-toolbar">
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

        {personalBestsLoading ? (
          <p className="exercise-results-loading" role="status">
            Cargando tus mejores marcas...
          </p>
        ) : personalBestsError ? (
          <div className="exercise-results-state">
            <p className="exercise-results-error" role="alert">
              {personalBestsError}
            </p>
            <button
              className="exercise-results-retry"
              type="button"
              onClick={onRetryPersonalBests}
            >
              Reintentar
            </button>
          </div>
        ) : visibleResults.length === 0 ? (
          personalBests.length === 0 ? (
            <div className="benchmarks-empty">
              <span className="benchmarks-empty-icon" aria-hidden="true">
                <TrophyIcon />
              </span>

              <p
                className="benchmarks-empty-title"
                role="status"
                aria-live="polite"
              >
                Todavía no tienes mejores marcas calculables.
              </p>

              <p className="benchmarks-empty-text">
                Registra una marca y aquí verás tu mejor resultado en cada
                ejercicio.
              </p>

              <Link to="/exercise-results/new" className="benchmarks-cta">
                + Registrar mi primera marca
              </Link>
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
