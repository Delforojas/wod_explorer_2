import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

import type { ExerciseResponse } from "../../../types/Exercise";

interface ExerciseSelectorProps {
  exercises: ExerciseResponse[];
  selectedExerciseId: number | undefined;
  onExerciseChange: (value: string) => void;
}

/* Cuántos ejercicios se sugieren mientras no se escribe nada. */
const SUGGESTED_COUNT = 8;

type CategoryTone =
  "weightlifting" | "gymnastics" | "cardio" | "strongman" | "other";

/* Etiquetas en español; un valor no previsto se muestra tal cual. */
const categoryInfo: Record<string, { label: string; tone: CategoryTone }> = {
  WEIGHTLIFTING: { label: "Halterofilia", tone: "weightlifting" },
  GYMNASTICS: { label: "Gimnásticos", tone: "gymnastics" },
  CARDIO: { label: "Cardio", tone: "cardio" },
  STRONGMAN: { label: "Strongman", tone: "strongman" },
  OTHER: { label: "Otros", tone: "other" },
};

const measurementLabels: Record<string, string> = {
  WEIGHT: "peso y reps",
  REPS: "repeticiones",
  TIME: "tiempo",
  DISTANCE: "distancia",
  WEIGHT_DISTANCE: "peso y distancia",
  DISTANCE_TIME: "distancia y tiempo",
};

function getCategory(exercise: ExerciseResponse) {
  return (
    categoryInfo[exercise.category] ?? {
      label: exercise.category,
      tone: "other" as CategoryTone,
    }
  );
}

function getMeasurementLabel(exercise: ExerciseResponse) {
  return (
    measurementLabels[exercise.measurementType] ?? exercise.measurementType
  );
}

function ExerciseSelector({
  exercises,
  selectedExerciseId,
  onExerciseChange,
}: ExerciseSelectorProps) {
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<Map<number, HTMLLIElement>>(new Map());
  const shouldFocusSearchRef = useRef(false);

  const inputId = useId();
  const listboxId = useId();

  const selectedExercise = exercises.find(
    (exercise) => exercise.id === selectedExerciseId,
  );

  const query = search.trim().toLowerCase();
  const isSearching = query !== "";

  const matchingExercises = exercises.filter((exercise) =>
    exercise.name.toLowerCase().includes(query),
  );

  /* Sin texto: solo los primeros del catálogo; escribiendo: todas las coincidencias. */
  const visibleExercises = isSearching
    ? matchingExercises
    : matchingExercises.slice(0, SUGGESTED_COUNT);

  // MANTENER VISIBLE LA OPCIÓN ACTIVA

  useEffect(() => {
    if (activeIndex < 0) {
      return;
    }

    optionRefs.current.get(activeIndex)?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  // TRAS «CAMBIAR», EL FOCO VUELVE AL BUSCADOR

  useEffect(() => {
    if (!selectedExercise && shouldFocusSearchRef.current) {
      shouldFocusSearchRef.current = false;
      inputRef.current?.focus();
    }
  }, [selectedExercise]);

  function selectExercise(exercise: ExerciseResponse) {
    onExerciseChange(String(exercise.id));

    setSearch("");
    setActiveIndex(-1);
  }

  function handleChangeExercise() {
    shouldFocusSearchRef.current = true;

    onExerciseChange("");
  }

  function handleSearchChange(value: string) {
    setSearch(value);
    setActiveIndex(-1);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      setSearch("");
      setActiveIndex(-1);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      setActiveIndex((previous) =>
        Math.min(previous + 1, visibleExercises.length - 1),
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      setActiveIndex((previous) => (previous <= 0 ? 0 : previous - 1));
    }

    if (
      event.key === "Enter" &&
      activeIndex >= 0 &&
      visibleExercises[activeIndex]
    ) {
      event.preventDefault();

      selectExercise(visibleExercises[activeIndex]);
    }
  }

  // EJERCICIO ELEGIDO: TARJETA CON «CAMBIAR»

  if (selectedExercise) {
    const category = getCategory(selectedExercise);

    return (
      <div className="exercise-selector exercise-selector--selected">
        <div className="exercise-selector-card">
          <div className="exercise-selector-card-info">
            <p
              className={`exercise-selector-category exercise-selector-tone--${category.tone}`}
            >
              {category.label}
            </p>

            <p className="exercise-selector-card-name">
              {selectedExercise.name}
            </p>

            <p className="exercise-selector-measurement">
              Se mide en {getMeasurementLabel(selectedExercise)}
            </p>
          </div>

          <button
            type="button"
            className="exercise-selector-change"
            onClick={handleChangeExercise}
          >
            Cambiar
          </button>
        </div>
      </div>
    );
  }

  // SIN EJERCICIO: BUSCADOR Y LISTA A LA VISTA

  const listTitle = isSearching
    ? `${matchingExercises.length} ${
        matchingExercises.length === 1 ? "resultado" : "resultados"
      }`
    : "Sugeridos";

  return (
    <div className="exercise-selector">
      <label htmlFor={inputId} className="exercise-selector-label">
        Buscar ejercicio
      </label>

      <div className="exercise-selector-control">
        <svg
          className="exercise-selector-search-icon"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>

        <input
          ref={inputRef}
          id={inputId}
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded="true"
          aria-controls={listboxId}
          aria-activedescendant={
            activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined
          }
          className="exercise-selector-input"
          placeholder="Back squat, pull-up, remo…"
          value={search}
          autoComplete="off"
          onChange={(event) => handleSearchChange(event.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>

      <p className="exercise-selector-list-title">{listTitle}</p>

      <ul
        id={listboxId}
        className="exercise-selector-list"
        role="listbox"
        aria-label="Ejercicios disponibles"
      >
        {visibleExercises.length === 0 ? (
          <li className="exercise-selector-empty">
            No se encontraron ejercicios
          </li>
        ) : (
          visibleExercises.map((exercise, index) => {
            const category = getCategory(exercise);

            return (
              <li
                key={exercise.id}
                id={`${listboxId}-option-${index}`}
                role="option"
                aria-selected={selectedExerciseId === exercise.id}
                className={`exercise-selector-option ${
                  activeIndex === index ? "exercise-selector-option-active" : ""
                }`}
                ref={(element) => {
                  if (element) {
                    optionRefs.current.set(index, element);
                  } else {
                    optionRefs.current.delete(index);
                  }
                }}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseDown={(event) => {
                  event.preventDefault();
                  selectExercise(exercise);
                }}
              >
                <span
                  className={`exercise-selector-dot exercise-selector-tone--${category.tone}`}
                  aria-hidden="true"
                />

                <span className="exercise-selector-option-name">
                  {exercise.name}
                </span>

                <span className="exercise-selector-option-measurement">
                  {getMeasurementLabel(exercise)}
                </span>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
}

export default ExerciseSelector;
