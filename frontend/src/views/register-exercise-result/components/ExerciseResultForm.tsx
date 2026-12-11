import { useEffect, useRef, useState } from "react";

import type { ExerciseResponse } from "../../../types/Exercise";
import type { RegisterExerciseResultViewProps } from "../RegisterExerciseResultView.Types";
import {
  formatReps,
  formatWodResultTime,
} from "../../wod-results/resultPresentation";

import ExerciseResultFields from "./ExerciseResultFields";
import ExerciseSelector from "./ExerciseSelector";

type ExerciseResultFormProps = Pick<
  RegisterExerciseResultViewProps,
  | "exercises"
  | "selectedExerciseId"
  | "selectedExercise"
  | "reps"
  | "weightKg"
  | "distanceM"
  | "durationSeconds"
  | "performedAt"
  | "submitting"
  | "error"
  | "success"
  | "onExerciseChange"
  | "onRepsChange"
  | "onWeightChange"
  | "onDistanceChange"
  | "onDurationChange"
  | "onPerformedAtChange"
  | "onSubmit"
>;

type DateMode = "today" | "yesterday" | "other";

/* ==========================================
   FECHA (`datetime-local`: YYYY-MM-DDTHH:mm, hora local)
========================================== */

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

function toLocalDateTimeValue(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate(),
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function getTodayValue(): string {
  return toLocalDateTimeValue(new Date());
}

function getYesterdayValue(): string {
  const date = new Date();

  date.setDate(date.getDate() - 1);

  return toLocalDateTimeValue(date);
}

/* Si ya hay fecha al montar, se elige «Hoy»/«Ayer» cuando coincide el día. */
function getInitialDateMode(performedAt: string): DateMode {
  if (performedAt === "") {
    return "today";
  }

  const day = performedAt.slice(0, 10);

  if (day === getTodayValue().slice(0, 10)) {
    return "today";
  }

  if (day === getYesterdayValue().slice(0, 10)) {
    return "yesterday";
  }

  return "other";
}

function formatTime(performedAt: string): string {
  return performedAt.slice(11, 16);
}

function getDateHelp(mode: DateMode, performedAt: string): string {
  if (mode !== "other") {
    const day = mode === "today" ? "Hoy" : "Ayer";

    return performedAt === ""
      ? day
      : `${day}, a las ${formatTime(performedAt)}`;
  }

  const date = new Date(performedAt);

  if (performedAt === "" || Number.isNaN(date.getTime())) {
    return "Elige el día y la hora";
  }

  const formatted = new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);

  return formatted.replace(".", "");
}

/* ==========================================
   RESUMEN «VAS A GUARDAR»
========================================== */

function formatAmount(value: number): string {
  return value.toLocaleString("es-ES", { maximumFractionDigits: 2 });
}

/* `null` mientras falte algún dato del tipo de medición. */
function getSummary(
  exercise: ExerciseResponse,
  values: Pick<
    ExerciseResultFormProps,
    "reps" | "weightKg" | "distanceM" | "durationSeconds"
  >,
): string | null {
  const { reps, weightKg, distanceM, durationSeconds } = values;

  switch (exercise.measurementType) {
    case "WEIGHT":
      return weightKg === undefined || reps === undefined
        ? null
        : `${formatAmount(weightKg)} kg × ${formatReps(reps)}`;

    case "REPS":
      return reps === undefined ? null : formatReps(reps);

    case "TIME":
      return durationSeconds === undefined
        ? null
        : formatWodResultTime(durationSeconds);

    case "DISTANCE":
      return distanceM === undefined ? null : `${formatAmount(distanceM)} m`;

    case "WEIGHT_DISTANCE":
      return weightKg === undefined || distanceM === undefined
        ? null
        : `${formatAmount(weightKg)} kg · ${formatAmount(distanceM)} m`;

    case "DISTANCE_TIME":
      return distanceM === undefined || durationSeconds === undefined
        ? null
        : `${formatAmount(distanceM)} m · ${formatWodResultTime(
            durationSeconds,
          )}`;

    default:
      return null;
  }
}

/* ==========================================
   PASOS
========================================== */

interface StepTitleProps {
  id: string;
  number: number;
  children: string;
}

function StepTitle({ id, number, children }: StepTitleProps) {
  return (
    <h2 id={id} className="mark-step-title">
      <span className="mark-step-number" aria-hidden="true">
        {number}
      </span>
      {children}
    </h2>
  );
}

function ExerciseResultForm(props: ExerciseResultFormProps) {
  const {
    exercises,
    selectedExerciseId,
    selectedExercise,
    reps,
    weightKg,
    distanceM,
    durationSeconds,
    performedAt,
    submitting,
    error,
    success,
    onExerciseChange,
    onPerformedAtChange,
    onSubmit,
  } = props;

  // FECHA: «HOY» POR DEFECTO

  const [dateMode, setDateMode] = useState<DateMode>(() =>
    getInitialDateMode(performedAt),
  );
  const hasDefaultedDateRef = useRef(false);

  useEffect(() => {
    if (hasDefaultedDateRef.current) {
      return;
    }

    hasDefaultedDateRef.current = true;

    if (performedAt === "") {
      onPerformedAtChange(getTodayValue());
    }
  }, [performedAt, onPerformedAtChange]);

  function handleDateMode(mode: DateMode) {
    setDateMode(mode);

    if (mode === "today") {
      onPerformedAtChange(getTodayValue());
    } else if (mode === "yesterday") {
      onPerformedAtChange(getYesterdayValue());
    }
  }

  const summary = selectedExercise
    ? getSummary(selectedExercise, {
        reps,
        weightKg,
        distanceM,
        durationSeconds,
      })
    : null;

  return (
    <form className="exercise-result-form" onSubmit={onSubmit}>
      {/* PASO 1 · EJERCICIO */}

      <section className="mark-step" aria-labelledby="mark-step-exercise">
        <StepTitle id="mark-step-exercise" number={1}>
          Ejercicio
        </StepTitle>

        <ExerciseSelector
          exercises={exercises}
          selectedExerciseId={selectedExerciseId}
          onExerciseChange={onExerciseChange}
        />
      </section>

      {!selectedExercise && (
        /* Solo una pista visual de los pasos que vienen. */
        <div className="mark-pending" aria-hidden="true">
          <div className="mark-pending-row">
            <span className="mark-step-number">2</span>
            Resultado
          </div>

          <div className="mark-pending-row">
            <span className="mark-step-number">3</span>
            Cuándo
          </div>

          <p className="mark-pending-hint">Elige un ejercicio para continuar</p>
        </div>
      )}

      {selectedExercise && (
        <>
          {/* PASO 2 · RESULTADO */}

          <section className="mark-step" aria-labelledby="mark-step-result">
            <StepTitle id="mark-step-result" number={2}>
              Resultado
            </StepTitle>

            <ExerciseResultFields {...props} />
          </section>

          {/* PASO 3 · CUÁNDO */}

          <section className="mark-step" aria-labelledby="mark-step-when">
            <StepTitle id="mark-step-when" number={3}>
              Cuándo
            </StepTitle>

            <div className="wod-filter" role="group" aria-label="Fecha">
              {(
                [
                  ["today", "Hoy"],
                  ["yesterday", "Ayer"],
                  ["other", "Otra fecha"],
                ] as const
              ).map(([mode, label]) => (
                <button
                  className="wod-filter-option"
                  key={mode}
                  type="button"
                  aria-pressed={dateMode === mode}
                  onClick={() => handleDateMode(mode)}
                >
                  <span className="wod-filter-label">{label}</span>
                </button>
              ))}
            </div>

            {dateMode === "other" && (
              <div className="mark-date-input">
                <label htmlFor="performedAt">Fecha y hora</label>

                <input
                  id="performedAt"
                  type="datetime-local"
                  value={performedAt}
                  onChange={(event) => onPerformedAtChange(event.target.value)}
                />
              </div>
            )}

            <p className="mark-date-help">
              {getDateHelp(dateMode, performedAt)}
            </p>
          </section>

          {/* RESUMEN */}

          <div className="mark-summary">
            <p className="mark-summary-label">Vas a guardar</p>

            <p className="mark-summary-value">
              {summary ?? "Completa el resultado"}
            </p>
          </div>
        </>
      )}

      {/* AVISOS */}

      {error && (
        <p className="mark-alert mark-alert--error" role="alert">
          {error}
        </p>
      )}

      {success && (
        <p className="mark-alert mark-alert--success" role="status">
          {success}
        </p>
      )}

      {/* GUARDAR */}

      {selectedExercise && (
        <button
          className="exercise-result-submit"
          type="submit"
          disabled={submitting}
        >
          {submitting ? "Guardando…" : "Guardar resultado"}
        </button>
      )}
    </form>
  );
}

export default ExerciseResultForm;
