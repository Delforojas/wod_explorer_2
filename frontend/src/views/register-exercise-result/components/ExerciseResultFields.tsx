import { useState } from "react";

import type { RegisterExerciseResultViewProps } from "../RegisterExerciseResultView.Types";

type ExerciseResultFieldsProps = Pick<
  RegisterExerciseResultViewProps,
  | "selectedExercise"
  | "reps"
  | "weightKg"
  | "distanceM"
  | "durationSeconds"
  | "onRepsChange"
  | "onWeightChange"
  | "onDistanceChange"
  | "onDurationChange"
>;

/* Reparto del tiempo en minutos y segundos (solo presentación). */
const SECONDS_PER_MINUTE = 60;
const MAX_SECONDS_PART = 59;

/* Texto de un número como se escribe en español (coma decimal). */
function formatNumber(value: number | undefined): string {
  return value === undefined ? "" : String(value).replace(".", ",");
}

/* Texto escrito → número; vacío o no numérico → `undefined`. */
function parseNumber(text: string): number | undefined {
  const normalized = text.trim().replace(",", ".");

  if (normalized === "") {
    return undefined;
  }

  const parsed = Number(normalized);

  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

/* Evita errores de coma flotante al sumar 2,5 varias veces. */
function roundValue(value: number): number {
  return Math.round(value * 100) / 100;
}

interface StepperFieldProps {
  id: string;
  label: string;
  unit: string;
  value: number | undefined;
  /* Salto de − / +, en la unidad del campo. */
  step: number;
  /* Unidad en los `aria-label` de − / + («Sumar 2,5 kg»). */
  stepLabel: string;
  /* Permite decimales al escribir (peso y distancia). */
  decimal?: boolean;
  /* Tope al escribir (segundos: 59). */
  maxValue?: number;
  onChange: (value: number | undefined) => void;
  /* Sustituye al − / + por defecto (el tiempo se reparte en min y s). */
  onStep?: (direction: 1 | -1) => void;
}

function StepperField({
  id,
  label,
  unit,
  value,
  step,
  stepLabel,
  decimal = false,
  maxValue,
  onChange,
  onStep,
}: StepperFieldProps) {
  /* Texto en edición: conserva «52,» mientras se escribe. Se resincroniza
     cuando el valor cambia desde fuera (− / +, reinicio del formulario). */
  const [text, setText] = useState(formatNumber(value));
  const [previousValue, setPreviousValue] = useState(value);

  if (value !== previousValue) {
    setPreviousValue(value);

    if (parseNumber(text) !== value) {
      setText(formatNumber(value));
    }
  }

  function handleTextChange(nextText: string) {
    const pattern = decimal ? /^\d*[.,]?\d{0,2}$/ : /^\d*$/;

    if (!pattern.test(nextText)) {
      return;
    }

    let nextValue = parseNumber(nextText);

    if (nextValue !== undefined && maxValue !== undefined) {
      nextValue = Math.min(nextValue, maxValue);
    }

    setText(
      nextValue !== undefined && nextValue === maxValue
        ? formatNumber(nextValue)
        : nextText,
    );
    onChange(nextValue);
  }

  function handleStep(direction: 1 | -1) {
    if (onStep) {
      onStep(direction);
      return;
    }

    onChange(Math.max(0, roundValue((value ?? 0) + direction * step)));
  }

  const stepText = `${formatNumber(step)} ${stepLabel}`;

  return (
    <div className="mark-field">
      <label htmlFor={id} className="mark-field-label">
        {label}
      </label>

      <div className="mark-field-box">
        <button
          type="button"
          className="mark-field-button"
          aria-label={`Restar ${stepText}`}
          onClick={() => handleStep(-1)}
        >
          <span aria-hidden="true">−</span>
        </button>

        <input
          id={id}
          className="mark-field-input"
          type="text"
          inputMode={decimal ? "decimal" : "numeric"}
          autoComplete="off"
          value={text}
          placeholder="0"
          onChange={(event) => handleTextChange(event.target.value)}
        />

        <button
          type="button"
          className="mark-field-button mark-field-button--add"
          aria-label={`Sumar ${stepText}`}
          onClick={() => handleStep(1)}
        >
          <span aria-hidden="true">+</span>
        </button>
      </div>

      <p className="mark-field-unit">{unit}</p>
    </div>
  );
}

function ExerciseResultFields({
  selectedExercise,
  reps,
  weightKg,
  distanceM,
  durationSeconds,
  onRepsChange,
  onWeightChange,
  onDistanceChange,
  onDurationChange,
}: ExerciseResultFieldsProps) {
  if (!selectedExercise) {
    return null;
  }

  const measurementType = selectedExercise.measurementType;

  const showReps = measurementType === "REPS" || measurementType === "WEIGHT";

  const showWeight =
    measurementType === "WEIGHT" || measurementType === "WEIGHT_DISTANCE";

  const showDistance =
    measurementType === "DISTANCE" ||
    measurementType === "DISTANCE_TIME" ||
    measurementType === "WEIGHT_DISTANCE";

  const showDuration =
    measurementType === "TIME" || measurementType === "DISTANCE_TIME";

  // TIEMPO: LA PROP SIGUE SIENDO EL TOTAL EN SEGUNDOS

  const minutes =
    durationSeconds === undefined
      ? undefined
      : Math.floor(durationSeconds / SECONDS_PER_MINUTE);

  const secondsPart =
    durationSeconds === undefined
      ? undefined
      : durationSeconds % SECONDS_PER_MINUTE;

  function handleMinutesChange(nextMinutes: number | undefined) {
    if (nextMinutes === undefined && secondsPart === undefined) {
      onDurationChange(undefined);
      return;
    }

    onDurationChange(
      (nextMinutes ?? 0) * SECONDS_PER_MINUTE + (secondsPart ?? 0),
    );
  }

  function handleSecondsChange(nextSeconds: number | undefined) {
    if (nextSeconds === undefined && minutes === undefined) {
      onDurationChange(undefined);
      return;
    }

    onDurationChange((minutes ?? 0) * SECONDS_PER_MINUTE + (nextSeconds ?? 0));
  }

  /* − / + de los segundos arrastran los minutos (0:58 + 5 s → 1:03). */
  function handleSecondsStep(direction: 1 | -1) {
    onDurationChange(Math.max(0, (durationSeconds ?? 0) + direction * 5));
  }

  return (
    <div className="exercise-result-fields">
      {/* PESO */}

      {showWeight && (
        <StepperField
          id="weightKg"
          label="Peso"
          unit="kg"
          value={weightKg}
          step={2.5}
          stepLabel="kg"
          decimal
          onChange={onWeightChange}
        />
      )}

      {/* REPETICIONES */}

      {showReps && (
        <StepperField
          id="reps"
          label="Repeticiones"
          unit="reps"
          value={reps}
          step={1}
          stepLabel="rep"
          onChange={onRepsChange}
        />
      )}

      {/* DISTANCIA */}

      {showDistance && (
        <StepperField
          id="distanceM"
          label="Distancia"
          unit="metros"
          value={distanceM}
          step={100}
          stepLabel="m"
          decimal
          onChange={onDistanceChange}
        />
      )}

      {/* TIEMPO: MINUTOS Y SEGUNDOS */}

      {showDuration && (
        <>
          <StepperField
            id="durationMinutes"
            label="Minutos"
            unit="min"
            value={minutes}
            step={1}
            stepLabel="min"
            onChange={handleMinutesChange}
            onStep={(direction) =>
              onDurationChange(
                Math.max(
                  0,
                  (durationSeconds ?? 0) + direction * SECONDS_PER_MINUTE,
                ),
              )
            }
          />

          <StepperField
            id="durationSeconds"
            label="Segundos"
            unit="s"
            value={secondsPart}
            step={5}
            stepLabel="s"
            maxValue={MAX_SECONDS_PART}
            onChange={handleSecondsChange}
            onStep={handleSecondsStep}
          />
        </>
      )}
    </div>
  );
}

export default ExerciseResultFields;
