import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import type { WodType } from "../../types/Wod";
import type { CreateWodViewProps } from "./CreateWodView.Types";

/* Modalidades: título y pista de cada tarjeta-píldora. */
const WOD_TYPE_OPTIONS: ReadonlyArray<{
  value: WodType;
  label: string;
  hint: string;
}> = [
  { value: "FOR_TIME", label: "For Time", hint: "Lo más rápido posible" },
  { value: "AMRAP", label: "AMRAP", hint: "Máximas rondas" },
  { value: "EMOM", label: "EMOM", hint: "Cada minuto" },
];

const WOD_TYPE_LABELS: Record<WodType, string> = {
  FOR_TIME: "For Time",
  AMRAP: "AMRAP",
  EMOM: "EMOM",
};

/* Resumen de la barra de envío: solo formato de lo que ya hay. */
function getSummary(
  type: WodType,
  rounds: number | undefined,
  exerciseCount: number,
): string {
  const parts = [WOD_TYPE_LABELS[type]];

  if (type === "FOR_TIME" && rounds) {
    parts.push(`${rounds} ${rounds === 1 ? "ronda" : "rondas"}`);
  }

  if (exerciseCount > 0) {
    parts.push(
      `${exerciseCount} ${exerciseCount === 1 ? "ejercicio" : "ejercicios"}`,
    );
  }

  return parts.join(" · ");
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12h10l1-12M9 7V4h6v3" />
    </svg>
  );
}

const NOTES_MAX_LENGTH = 1000;

/* Paso 3 (opcional): plegado hasta que el usuario lo abre o ya hay texto. */
function CoachNotesStep({
  notes,
  onNotesChange,
}: {
  notes: string;
  onNotesChange: (value: string) => void;
}) {
  const [opened, setOpened] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const focusOnOpen = useRef(false);
  const expanded = opened || notes.length > 0;

  useEffect(() => {
    if (opened && focusOnOpen.current) {
      focusOnOpen.current = false;
      textareaRef.current?.focus();
    }
  }, [opened]);

  function handleOpen() {
    focusOnOpen.current = true;
    setOpened(true);
  }

  function handleRemove() {
    onNotesChange("");
    setOpened(false);
  }

  return (
    <section
      className="wod-coach-notes"
      aria-labelledby="wod-coach-notes-title"
    >
      <header className="wod-coach-notes-header">
        <span className="create-wod-step-number" aria-hidden="true">
          3
        </span>

        <div className="create-wod-step-heading">
          <span className="wod-coach-notes-eyebrow">NOTAS DEL COACH</span>

          <h2 id="wod-coach-notes-title">Indicaciones</h2>

          <p>Opcional. Escalado, sustituciones o estímulo del WOD.</p>
        </div>
      </header>

      {expanded ? (
        <div className="wod-coach-notes-field" id="coach-notes-field">
          <label htmlFor="coach-notes">Notas del coach</label>

          <textarea
            id="coach-notes"
            ref={textareaRef}
            rows={4}
            maxLength={NOTES_MAX_LENGTH}
            value={notes}
            onChange={(event) => onNotesChange(event.target.value)}
            placeholder="Escalado, sustituciones o estímulo. Ej.: Escala a 30/20 kg · Ring rows en vez de pull-ups"
            aria-describedby="coach-notes-count"
          />

          <div className="wod-coach-notes-footer">
            <button
              className="wod-coach-notes-remove"
              type="button"
              onClick={handleRemove}
            >
              Quitar notas
            </button>

            <p
              className={`wod-coach-notes-count ${
                notes.length >= 950 ? "wod-coach-notes-count--near" : ""
              }`}
              id="coach-notes-count"
            >
              {notes.length} / {NOTES_MAX_LENGTH}
            </p>
          </div>
        </div>
      ) : (
        <button
          className="wod-exercises-add"
          type="button"
          onClick={handleOpen}
          aria-expanded="false"
          aria-controls="coach-notes-field"
        >
          <span className="wod-exercises-add-plus">+</span> Añadir notas del
          coach
        </button>
      )}
    </section>
  );
}

function CreateWodView({
  exercises,
  name,
  type,
  rounds,
  timeCapSeconds,
  notes,
  items,
  loading,
  submitting,
  error,
  success,
  getExercise,
  onNameChange,
  onTypeChange,
  onRoundsChange,
  onTimeCapChange,
  onNotesChange,
  onExerciseChange,
  onRepsChange,
  onWeightChange,
  onDistanceChange,
  onDurationChange,
  onAddExercise,
  onRemoveExercise,
  onSubmit,
}: CreateWodViewProps) {
  if (loading) {
    return (
      <section className="create-wod-page">
        <div className="create-wod-container">
          <p className="create-wod-loading" role="status">
            Cargando ejercicios...
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="create-wod-page">
      <div className="create-wod-container">
        {/* VOLVER */}

        <Link className="create-wod-back" to="/my-wods">
          <span aria-hidden="true">‹</span> Mis WODs
        </Link>

        {/* ENCABEZADO */}

        <header className="create-wod-header">
          <p className="create-wod-eyebrow">WOD PERSONAL</p>

          <h1>
            Crea tu <span>WOD</span>
          </h1>

          <p className="create-wod-description">
            Elige la modalidad, añade los movimientos y guárdalo en Mis WODs.
          </p>
        </header>

        {/* MENSAJES */}

        {error && (
          <p className="create-wod-error" role="alert">
            {error}
          </p>
        )}

        {success && (
          <p className="create-wod-success" role="status">
            {success}
          </p>
        )}

        {/* FORMULARIO PRINCIPAL */}

        <form className="create-wod-form" onSubmit={onSubmit}>
          {/* CONFIGURACIÓN DEL WOD */}

          <section
            className="wod-configuration"
            aria-labelledby="wod-configuration-title"
          >
            <header className="wod-configuration-header">
              <span className="create-wod-step-number" aria-hidden="true">
                1
              </span>

              <div className="create-wod-step-heading">
                <span className="wod-configuration-eyebrow">CONFIGURACIÓN</span>

                <h2 id="wod-configuration-title">Configura tu entrenamiento</h2>

                <p>Define el nombre, la modalidad y la duración del WOD.</p>
              </div>
            </header>

            <div className="wod-configuration-grid">
              {/* NOMBRE */}

              <div className="wod-configuration-field wod-configuration-field--full">
                <label htmlFor="name">Nombre del WOD</label>

                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(event) => onNameChange(event.target.value)}
                  placeholder="Ej. Mi entrenamiento"
                  required
                />
              </div>

              {/* MODALIDAD */}

              <fieldset className="wod-type-group">
                <legend>Modalidad</legend>

                <div className="wod-type-options">
                  {WOD_TYPE_OPTIONS.map((option, optionIndex) => (
                    <label className="wod-type-option" key={option.value}>
                      <input
                        id={optionIndex === 0 ? "type" : undefined}
                        type="radio"
                        name="type"
                        value={option.value}
                        checked={type === option.value}
                        onChange={() => onTypeChange(option.value)}
                      />

                      <span className="wod-type-card">
                        <span className="wod-type-title">{option.label}</span>
                        <span className="wod-type-hint">{option.hint}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* FOR TIME */}

              {type === "FOR_TIME" && (
                <>
                  <div className="wod-configuration-field">
                    <label htmlFor="rounds">Rondas</label>

                    <input
                      id="rounds"
                      type="number"
                      min="1"
                      value={rounds ?? ""}
                      onChange={(event) =>
                        onRoundsChange(
                          event.target.value === ""
                            ? undefined
                            : Number(event.target.value),
                        )
                      }
                    />
                  </div>

                  <div className="wod-configuration-field">
                    <label htmlFor="time-cap">Tiempo límite (segundos)</label>

                    <input
                      id="time-cap"
                      type="number"
                      min="1"
                      value={timeCapSeconds ?? ""}
                      onChange={(event) =>
                        onTimeCapChange(
                          event.target.value === ""
                            ? undefined
                            : Number(event.target.value),
                        )
                      }
                    />

                    <p className="wod-configuration-hint">
                      En segundos · 600 = 10 min
                    </p>
                  </div>
                </>
              )}

              {/* AMRAP / EMOM */}

              {(type === "AMRAP" || type === "EMOM") && (
                <div className="wod-configuration-field">
                  <label htmlFor="time-cap">Duración (segundos)</label>

                  <input
                    id="time-cap"
                    type="number"
                    min="1"
                    value={timeCapSeconds ?? ""}
                    onChange={(event) =>
                      onTimeCapChange(
                        event.target.value === ""
                          ? undefined
                          : Number(event.target.value),
                      )
                    }
                    required
                  />

                  <p className="wod-configuration-hint">
                    En segundos · 600 = 10 min
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* LISTADO DE EJERCICIOS */}

          <section
            className="wod-exercises-list"
            aria-labelledby="wod-exercises-title"
          >
            <header className="wod-exercises-header">
              <span className="create-wod-step-number" aria-hidden="true">
                2
              </span>

              <div className="wod-exercises-heading create-wod-step-heading">
                <span className="wod-exercises-eyebrow">COMPOSICIÓN</span>

                <h2 id="wod-exercises-title">Ejercicios</h2>

                <p>Selecciona los movimientos y configura sus cantidades.</p>
              </div>

              <span
                className={`wod-exercises-count ${
                  items.length > 0 ? "wod-exercises-count--active" : ""
                }`}
              >
                {items.length} {items.length === 1 ? "ejercicio" : "ejercicios"}
              </span>
            </header>

            {/* ESTADO VACÍO: el botón de añadir va dentro */}

            {items.length === 0 && (
              <div className="wod-exercises-empty">
                <span className="wod-exercises-empty-icon" aria-hidden="true">
                  <PlusIcon />
                </span>

                <p className="wod-exercises-empty-title">
                  Añade tu primer movimiento
                </p>

                <p className="wod-exercises-empty-text">
                  Elige ejercicio y cantidades: reps, peso, distancia o tiempo.
                </p>

                <button
                  className="wod-exercises-add"
                  type="button"
                  onClick={onAddExercise}
                  disabled={exercises.length === 0}
                >
                  <span className="wod-exercises-add-plus">+</span> Añadir
                  ejercicio
                </button>
              </div>
            )}

            {/* TARJETAS DE EJERCICIOS */}

            <div className="wod-exercises-grid">
              {items.map((item, index) => {
                const exercise = getExercise(item.exerciseId);

                return (
                  <article className="wod-exercise-card" key={index}>
                    {/* ENCABEZADO DE TARJETA */}

                    <header className="wod-exercise-card-header">
                      <span
                        className="wod-exercise-card-number"
                        aria-hidden="true"
                      >
                        {index + 1}
                      </span>

                      <h3>{exercise?.name ?? `Ejercicio ${index + 1}`}</h3>

                      <span className="wod-exercise-card-badge">
                        {index + 1} / {items.length}
                      </span>
                    </header>

                    {/* CAMPOS */}

                    <div className="wod-exercise-card-fields">
                      {/* SELECCIÓN DE EJERCICIO */}

                      <div className="wod-exercise-card-field wod-exercise-card-field--full">
                        <label htmlFor={`exercise-${index}`}>Ejercicio</label>

                        <select
                          id={`exercise-${index}`}
                          value={item.exerciseId}
                          onChange={(event) =>
                            onExerciseChange(index, Number(event.target.value))
                          }
                        >
                          {exercises.map((availableExercise) => (
                            <option
                              key={availableExercise.id}
                              value={availableExercise.id}
                            >
                              {availableExercise.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* REPETICIONES */}

                      {(exercise?.measurementType === "REPS" ||
                        exercise?.measurementType === "WEIGHT") && (
                        <div className="wod-exercise-card-field">
                          <label htmlFor={`reps-${index}`}>Repeticiones</label>

                          <input
                            id={`reps-${index}`}
                            type="number"
                            min="1"
                            value={item.reps ?? ""}
                            onChange={(event) =>
                              onRepsChange(
                                index,
                                event.target.value === ""
                                  ? undefined
                                  : Number(event.target.value),
                              )
                            }
                          />
                        </div>
                      )}

                      {/* PESO */}

                      {(exercise?.measurementType === "WEIGHT" ||
                        exercise?.measurementType === "WEIGHT_DISTANCE") && (
                        <div className="wod-exercise-card-field">
                          <label htmlFor={`weight-${index}`}>Peso (kg)</label>

                          <input
                            id={`weight-${index}`}
                            type="number"
                            min="0"
                            step="0.01"
                            value={item.weightKg ?? ""}
                            onChange={(event) =>
                              onWeightChange(
                                index,
                                event.target.value === ""
                                  ? undefined
                                  : Number(event.target.value),
                              )
                            }
                          />
                        </div>
                      )}

                      {/* DISTANCIA */}

                      {(exercise?.measurementType === "DISTANCE" ||
                        exercise?.measurementType === "WEIGHT_DISTANCE" ||
                        exercise?.measurementType === "DISTANCE_TIME") && (
                        <div className="wod-exercise-card-field">
                          <label htmlFor={`distance-${index}`}>
                            Distancia (m)
                          </label>

                          <input
                            id={`distance-${index}`}
                            type="number"
                            min="0"
                            step="0.01"
                            value={item.distanceM ?? ""}
                            onChange={(event) =>
                              onDistanceChange(
                                index,
                                event.target.value === ""
                                  ? undefined
                                  : Number(event.target.value),
                              )
                            }
                          />
                        </div>
                      )}

                      {/* DURACIÓN */}

                      {(exercise?.measurementType === "TIME" ||
                        exercise?.measurementType === "DISTANCE_TIME") && (
                        <div className="wod-exercise-card-field">
                          <label htmlFor={`duration-${index}`}>
                            Duración (segundos)
                          </label>

                          <input
                            id={`duration-${index}`}
                            type="number"
                            min="1"
                            value={item.durationSeconds ?? ""}
                            onChange={(event) =>
                              onDurationChange(
                                index,
                                event.target.value === ""
                                  ? undefined
                                  : Number(event.target.value),
                              )
                            }
                          />
                        </div>
                      )}
                    </div>

                    {/* ELIMINAR EJERCICIO */}

                    <button
                      className="wod-exercise-card-delete"
                      type="button"
                      onClick={() => onRemoveExercise(index)}
                    >
                      <TrashIcon />
                      Eliminar ejercicio
                    </button>
                  </article>
                );
              })}
            </div>

            {/* AÑADIR EJERCICIO (cuando ya hay ejercicios) */}

            {items.length > 0 && (
              <button
                className="wod-exercises-add"
                type="button"
                onClick={onAddExercise}
                disabled={exercises.length === 0}
              >
                <span className="wod-exercises-add-plus">+</span> Añadir
                ejercicio
              </button>
            )}
          </section>

          {/* NOTAS DEL COACH (opcional) */}

          {/* La clave pliega el paso al crear el WOD: el formulario vuelve al inicio. */}

          <CoachNotesStep
            key={success ?? ""}
            notes={notes}
            onNotesChange={onNotesChange}
          />

          {/* ACCIONES DEL FORMULARIO */}

          <div className="create-wod-form-actions">
            <div className="create-wod-summary">
              <p className="create-wod-summary-text">
                {getSummary(type, rounds, items.length)}
              </p>

              {items.length === 0 && (
                <p className="create-wod-hint" id="create-wod-hint">
                  Añade al menos un ejercicio para crear el WOD
                </p>
              )}
            </div>

            <button
              className="create-wod-form-submit"
              type="submit"
              disabled={items.length === 0 || submitting}
              aria-describedby={
                items.length === 0 ? "create-wod-hint" : undefined
              }
            >
              {submitting ? "Creando..." : "Crear WOD"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default CreateWodView;
