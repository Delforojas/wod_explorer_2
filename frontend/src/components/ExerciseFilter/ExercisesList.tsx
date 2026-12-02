import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { useAuth } from "../../auth/useAuth";

import type { ExercisesViewProps } from "../../views/exercises/ExercisesView.Types";

import {
  filterExercises,
  hasActiveExerciseFilters,
  sortExercises,
  type ExerciseSort,
} from "../../views/exercises/exerciseFilters";

type ExercisesListProps = Pick<
  ExercisesViewProps,
  "exercises"
>;

function ExercisesList({ exercises }: ExercisesListProps) {
  const { isAuthenticated } = useAuth();

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<ExerciseSort>("default");
  const hasActiveFilters = hasActiveExerciseFilters(search);

  const filteredExercises = useMemo(
    () => filterExercises(exercises, search),
    [exercises, search],
  );
  const visibleExercises = useMemo(
    () => sortExercises(filteredExercises, sort),
    [filteredExercises, sort],
  );

  return (
    <>
      {/* ENCABEZADO */}

      <header className="exercise-header">
        <h1>Ejercicios</h1>

        <p className="exercise-description">
          Explora los ejercicios disponibles en WOD Explorer y consulta sus
          características.
        </p>
      </header>

      {/* BUSCADOR */}

      <div className="exercise-search">
        <label htmlFor="exercise-search-input">Buscar ejercicios</label>

        <div className="catalog-search-control">
          <span className="catalog-search-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <circle cx="11" cy="11" r="6" />
              <path d="m16 16 4 4" />
            </svg>
          </span>

          <input
            id="exercise-search-input"
            type="search"
            placeholder="Buscar ejercicio..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape" && search.length > 0) {
                setSearch("");
              }
            }}
            autoComplete="off"
          />

          {hasActiveFilters && (
            <button
              type="button"
              className="catalog-search-clear"
              aria-label="Limpiar búsqueda de ejercicios"
              onClick={() => setSearch("")}
            >
              <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
                <path d="m7 7 10 10M17 7 7 17" />
              </svg>
            </button>
          )}
        </div>

        <p className="exercise-search-char-count">
          {search.length} {search.length === 1 ? "carácter" : "caracteres"}
        </p>
      </div>

      {/* CONTADOR */}

      <p className="exercise-count">
        {hasActiveFilters
          ? `${filteredExercises.length} de ${exercises.length} ejercicios`
          : `${exercises.length} ejercicios disponibles`}
      </p>

      {exercises.length > 0 && (
        <div className="exercise-sort">
          <label htmlFor="exercise-sort">Ordenar por</label>
          <select
            id="exercise-sort"
            value={sort}
            onChange={(event) =>
              setSort(
                event.target.value === "name-desc" ? "name-desc" : "default",
              )
            }
          >
            <option value="default">Orden habitual</option>
            <option value="name-desc">Nombre (Z-A)</option>
          </select>
        </div>
      )}

      {/* LISTADO */}

      {visibleExercises.length === 0 ? (
        <p className="exercise-empty">
          {exercises.length === 0
            ? "No hay ejercicios disponibles."
            : "No se encontraron ejercicios con ese nombre."}
        </p>
      ) : (
        <div className="my-wods-list exercise-catalog-list">
          {visibleExercises.map((exercise) => (
            <article
              key={exercise.id}
              className="my-wod-row exercise-catalog-row"
            >
              <div className="my-wod-content">
                <h2>
                  <span>{exercise.name}</span>
                </h2>

                <div className="my-wod-meta">
                  <span>{exercise.category}</span>
                  <span>{exercise.measurementType}</span>
                </div>
              </div>

              {isAuthenticated && (
                <div className="my-wods-actions catalog-row-actions">
                  <Link
                    to={`/exercise-results/new?exerciseId=${exercise.id}`}
                    className="my-wods-action catalog-register-action"
                    aria-label={`Registrar resultado de ${exercise.name}`}
                  >
                    <span className="catalog-register-icon" aria-hidden="true">
                      +
                    </span>
                    <span>Registrar</span>
                  </Link>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </>
  );
}

export default ExercisesList;
