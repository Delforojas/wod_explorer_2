import { useState } from "react";

import type { RegisterWodResultViewProps } from "../RegisterWodResultView.Types";

type ForTimeResultFieldsProps = Pick<
  RegisterWodResultViewProps,
  "selectedWod" | "values" | "onChange"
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

/* Valor del formulario (texto con punto decimal) → número. */
function fromFormValue(value: string): number | undefined {
  return value === "" ? undefined : parseNumber(value);
}

/* Número → valor del formulario: el mismo texto que ya enviaban los `input`. */
function toFormValue(value: number | undefined): string {
  return value === undefined ? "" : String(value);
}

/* Evita errores de coma flotante al sumar varias veces. */
function roundValue(value: number): number {
  return Math.round(value * 100) / 100;
}

interface WodStepperFieldProps {
  id: string;
  label: string;
  unit: string;
  value: number | undefined;
  /* Salto de − / +, en la unidad del campo. */
  step: number;
  /* Unidad en los `aria-label` de − / + («Sumar 5 s»). */
  stepLabel: string;
  /* Permite decimales al escribir (distancia). */
  decimal?: boolean;
  /* Tope al escribir (segundos: 59). */
  maxValue?: number;
  required?: boolean;
  onChange: (value: number | undefined) => void;
  /* Sustituye al − / + por defecto (el tiempo se reparte en min y s). */
  onStep?: (direction: 1 | -1) => void;
}

/* Campo numérico grande con − / +. Lo comparten Rondas, Reps extra y los
   tiempos de las modalidades. */
export function WodStepperField({
  id,
  label,
  unit,
  value,
  step,
  stepLabel,
  decimal = false,
  maxValue,
  required = false,
  onChange,
  onStep,
}: WodStepperFieldProps) {
  /* Texto en edición: conserva «12,» mientras se escribe. Se resincroniza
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
    <div className="wr-field">
      <label htmlFor={id} className="wr-field-label">
        {label}
      </label>

      <div className="wr-field-box">
        <button
          type="button"
          className="wr-field-button"
          aria-label={`Restar ${stepText}`}
          onClick={() => handleStep(-1)}
        >
          <span aria-hidden="true">−</span>
        </button>

        <input
          id={id}
          className="wr-field-input"
          type="text"
          inputMode={decimal ? "decimal" : "numeric"}
          autoComplete="off"
          value={text}
          placeholder="0"
          required={required}
          onChange={(event) => handleTextChange(event.target.value)}
        />

        <button
          type="button"
          className="wr-field-button wr-field-button--add"
          aria-label={`Sumar ${stepText}`}
          onClick={() => handleStep(1)}
        >
          <span aria-hidden="true">+</span>
        </button>
      </div>

      <p className="wr-field-unit">{unit}</p>
    </div>
  );
}

interface DurationFieldsProps {
  minutesId: string;
  secondsId: string;
  minutesLabel: string;
  secondsLabel: string;
  /* Total en segundos, como texto (el mismo formato del formulario). */
  value: string;
  required?: boolean;
  onChange: (value: string) => void;
}

/* Tiempo en minutos y segundos; el formulario sigue guardando segundos. */
function DurationFields({
  minutesId,
  secondsId,
  minutesLabel,
  secondsLabel,
  value,
  required = false,
  onChange,
}: DurationFieldsProps) {
  const total = fromFormValue(value);

  const minutes =
    total === undefined ? undefined : Math.floor(total / SECONDS_PER_MINUTE);

  const secondsPart =
    total === undefined ? undefined : total % SECONDS_PER_MINUTE;

  function emit(nextTotal: number | undefined) {
    onChange(toFormValue(nextTotal));
  }

  function handleMinutesChange(nextMinutes: number | undefined) {
    if (nextMinutes === undefined && secondsPart === undefined) {
      emit(undefined);
      return;
    }

    emit((nextMinutes ?? 0) * SECONDS_PER_MINUTE + (secondsPart ?? 0));
  }

  function handleSecondsChange(nextSeconds: number | undefined) {
    if (nextSeconds === undefined && minutes === undefined) {
      emit(undefined);
      return;
    }

    emit((minutes ?? 0) * SECONDS_PER_MINUTE + (nextSeconds ?? 0));
  }

  /* − / + de los segundos arrastran los minutos (0:58 + 5 s → 1:03). */
  function handleStep(direction: 1 | -1, seconds: number) {
    emit(Math.max(0, (total ?? 0) + direction * seconds));
  }

  return (
    <>
      <WodStepperField
        id={minutesId}
        label={minutesLabel}
        unit="min"
        value={minutes}
        step={1}
        stepLabel="min"
        required={required}
        onChange={handleMinutesChange}
        onStep={(direction) => handleStep(direction, SECONDS_PER_MINUTE)}
      />

      <WodStepperField
        id={secondsId}
        label={secondsLabel}
        unit="s"
        value={secondsPart}
        step={5}
        stepLabel="s"
        maxValue={MAX_SECONDS_PART}
        required={required}
        onChange={handleSecondsChange}
        onStep={(direction) => handleStep(direction, 5)}
      />
    </>
  );
}

function ForTimeResultFields({
  selectedWod,
  values,
  onChange,
}: ForTimeResultFieldsProps) {
  if (!selectedWod) {
    return null;
  }

  const composition = [...selectedWod.composition].sort(
    (first, second) => first.position - second.position,
  );

  return (
    <div className="wr-fields">
      {/* ESTADO DEL ENTRENAMIENTO */}

      <div
        id="for-time-completed"
        className="wod-filter"
        role="group"
        aria-label="Estado del entrenamiento"
      >
        {(
          [
            [true, "Terminado"],
            [false, "No terminado"],
          ] as const
        ).map(([completed, label]) => (
          <button
            className="wod-filter-option"
            key={label}
            type="button"
            aria-pressed={values.completed === completed}
            onClick={() => onChange("completed", completed)}
          >
            <span className="wod-filter-label">{label}</span>
          </button>
        ))}
      </div>

      {values.completed ? (
        /* FOR TIME TERMINADO: TIEMPO FINAL */

        <>
          <div className="wr-grid">
            <DurationFields
              minutesId="for-time-minutes"
              secondsId="for-time-seconds"
              minutesLabel="Minutos"
              secondsLabel="Segundos"
              value={values.timeSeconds}
              required
              onChange={(value) => onChange("timeSeconds", value)}
            />
          </div>

          <p className="wr-help">Tu tiempo final</p>
        </>
      ) : (
        /* FOR TIME NO TERMINADO: HASTA DÓNDE LLEGASTE */

        <>
          <div className="wr-grid wr-grid--single">
            <WodStepperField
              id="progress-rounds"
              label="Rondas completadas"
              unit="rondas"
              value={fromFormValue(values.progressRounds)}
              step={1}
              stepLabel="ronda"
              required
              onChange={(value) =>
                onChange("progressRounds", toFormValue(value))
              }
            />
          </div>

          {/* EJERCICIO ALCANZADO */}

          <div className="wr-progress-item">
            <p className="wr-field-label" id="progress-item-label">
              Ejercicio alcanzado
            </p>

            <div
              id="progress-item"
              className="wr-item-list"
              role="group"
              aria-labelledby="progress-item-label"
            >
              {composition.map((item) => (
                <button
                  className="wod-filter-option wr-item-option"
                  key={item.id}
                  type="button"
                  aria-pressed={values.progressItemId === String(item.id)}
                  onClick={() => onChange("progressItemId", String(item.id))}
                >
                  <span className="wr-item-number" aria-hidden="true">
                    {item.position}
                  </span>
                  <span className="wod-filter-label">{item.exerciseName}</span>
                </button>
              ))}
            </div>
          </div>

          {/* CANTIDAD HECHA EN ESE EJERCICIO */}

          <p className="wr-subtitle">Cantidad hecha en ese ejercicio</p>

          <div className="wr-grid">
            <WodStepperField
              id="progress-reps"
              label="Reps"
              unit="reps"
              value={fromFormValue(values.progressReps)}
              step={1}
              stepLabel="rep"
              onChange={(value) => onChange("progressReps", toFormValue(value))}
            />

            <WodStepperField
              id="progress-distance"
              label="Metros"
              unit="metros"
              value={fromFormValue(values.progressDistanceM)}
              step={10}
              stepLabel="m"
              decimal
              onChange={(value) =>
                onChange("progressDistanceM", toFormValue(value))
              }
            />

            <DurationFields
              minutesId="progress-duration-minutes"
              secondsId="progress-duration"
              minutesLabel="Tiempo (min)"
              secondsLabel="Tiempo (s)"
              value={values.progressDurationSeconds}
              onChange={(value) => onChange("progressDurationSeconds", value)}
            />
          </div>

          <p className="wr-help">
            Introduce al menos una cantidad realizada: repeticiones, distancia o
            duración.
          </p>
        </>
      )}
    </div>
  );
}

export default ForTimeResultFields;
