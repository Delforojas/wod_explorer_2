import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { useAuth } from "../../auth/useAuth";

import type { ExercisesViewProps } from "../../views/exercises/ExercisesView.Types";

import {
  filterExercises,
  hasActiveExerciseFilters,
} from "../../views/exercises/exerciseFilters";

type ExercisesListProps = Pick<ExercisesViewProps, "exercises">;

type CategoryTone =
  | "weightlifting"
  | "gymnastics"
  | "cardio"
  | "strongman"
  | "other";

// Etiquetas de presentación en español; un valor no previsto se muestra tal cual.
const categoryInfo: Record<string, { label: string; tone: CategoryTone }> = {
  WEIGHTLIFTING: { label: "Halterofilia", tone: "weightlifting" },
  GYMNASTICS: { label: "Gimnásticos", tone: "gymnastics" },
  CARDIO: { label: "Cardio", tone: "cardio" },
  STRONGMAN: { label: "Strongman", tone: "strongman" },
  OTHER: { label: "Otros", tone: "other" },
};

const measurementLabels: Record<string, string> = {
  WEIGHT: "Peso",
  REPS: "Repeticiones",
  TIME: "Tiempo",
  DISTANCE: "Distancia",
  WEIGHT_DISTANCE: "Peso y distancia",
  DISTANCE_TIME: "Distancia y tiempo",
};

function pluralizeCharacterCount(count: number) {
  return count === 1 ? "1 carácter" : `${count} caracteres`;
}

function ExercisesList({ exercises }: ExercisesListProps) {
  const { isAuthenticated } = useAuth();

  const [search, setSearch] = useState("");
  const hasActiveFilters = hasActiveExerciseFilters(search);

  const filteredExercises = useMemo(
    () => filterExercises(exercises, search),
    [exercises, search],
  );

  return (
    <div className="exercise-catalog">
      {/* ENCABEZADO */}

      <header className="exercise-catalog-header">
        <p className="exercise-catalog-eyebrow">Catálogo de ejercicios</p>

        <h1>
          Aprende cada <span>movimiento.</span>
        </h1>

        <p className="exercise-catalog-subtitle">
          Busca un ejercicio y registra tus marcas.
        </p>
      </header>

      {/* BUSCADOR */}

      <div className="exercise-catalog-search">
        <label
          className="exercise-catalog-sr-only"
          htmlFor="exercise-search-input"
        >
          Buscar ejercicios
        </label>

        <div className="exercise-catalog-search-control">
          <span className="exercise-catalog-search-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <circle cx="11" cy="11" r="6" />
              <path d="m16 16 4 4" />
            </svg>
          </span>

          <input
            id="exercise-search-input"
            type="search"
            placeholder="Back squat, pull-up, remo…"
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
              className="exercise-catalog-search-clear"
              aria-label="Limpiar búsqueda de ejercicios"
              onClick={() => setSearch("")}
            >
              <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
                <path d="m7 7 10 10M17 7 7 17" />
              </svg>
            </button>
          )}
        </div>

        {search.length > 0 && (
          <p className="exercise-catalog-char-count">
            {pluralizeCharacterCount(search.length)}
          </p>
        )}
      </div>

      {/* CONTADOR (solo para lectores de pantalla) */}

      <p className="exercise-catalog-count" role="status" aria-live="polite">
        {hasActiveFilters
          ? `${filteredExercises.length} de ${exercises.length} ejercicios`
          : `${exercises.length} ejercicios disponibles`}
      </p>

      {/* LISTADO */}

      {filteredExercises.length === 0 ? (
        <p className="exercise-catalog-empty">
          {exercises.length === 0
            ? "No hay ejercicios disponibles."
            : "No se encontraron ejercicios con ese nombre."}
        </p>
      ) : (
        <div className="exercise-catalog-grid">
          {filteredExercises.map((exercise) => {
            const category = categoryInfo[exercise.category] ?? {
              label: exercise.category,
              tone: "other" as const,
            };

            return (
              <article key={exercise.id} className="exercise-catalog-card">
                <h2 className="exercise-catalog-card-name">{exercise.name}</h2>

                <p
                  className={`exercise-catalog-category exercise-catalog-category--${category.tone}`}
                >
                  <span
                    className="exercise-catalog-dot"
                    aria-hidden="true"
                  />
                  {category.label}
                </p>

                <div className="exercise-catalog-card-footer">
                  <span className="exercise-catalog-measure">
                    {measurementLabels[exercise.measurementType] ??
                      exercise.measurementType}
                  </span>

                  {isAuthenticated && (
                    <Link
                      to={`/exercise-results/new?exerciseId=${exercise.id}`}
                      className="catalog-register-action exercise-catalog-register"
                      aria-label={`Registrar resultado de ${exercise.name}`}
                    >
                      <span
                        className="catalog-register-icon"
                        aria-hidden="true"
                      >
                        +
                      </span>
                      <span>Registrar</span>
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ExercisesList;
