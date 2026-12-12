import { Fragment, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import type { WodAggregateResponse } from "../../types/Wod";

export interface WodDetailLayoutProps {
  selectedWod: WodAggregateResponse | null;
  onBack: () => void;
  eyebrow: string;
  description?: string;
  registrationHref?: string;
}

function formatWodType(type: WodAggregateResponse["version"]["type"]): string {
  return type === "FOR_TIME" ? "For Time" : type;
}

function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  if (remainingSeconds === 0) {
    return `${minutes} min`;
  }

  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")} min`;
}

function formatVariant(variant: "MEN" | "WOMEN"): string {
  return variant === "MEN" ? "Hombres" : "Mujeres";
}

type WodItem = WodAggregateResponse["composition"][number];

function getPrimaryPrescription(item: WodItem): string | null {
  if (item.reps != null) {
    return String(item.reps);
  }
  if (item.distanceM != null) {
    return `${item.distanceM} m`;
  }
  if (item.calories != null) {
    return `${item.calories} cal`;
  }
  if (item.durationSeconds != null) {
    return `${item.durationSeconds} s`;
  }
  return null;
}

/* Peso de un ejercicio para mostrarlo junto al nombre: «43 / 29 kg»
   (hombre / mujer) o «60 kg». */
function formatItemWeight(item: WodItem): string | null {
  const men = item.prescriptions?.find(
    (prescription) => prescription.variant === "MEN",
  );
  const women = item.prescriptions?.find(
    (prescription) => prescription.variant === "WOMEN",
  );

  if (men && women) {
    return `${Math.round(men.weightKg)} / ${Math.round(women.weightKg)} kg`;
  }

  if (item.weightKg != null) {
    return `${item.weightKg} kg`;
  }

  const single = men ?? women;

  return single ? `${Math.round(single.weightKg)} kg` : null;
}

function getWeightSignature(item: WodItem): string {
  return JSON.stringify([item.weightKg, item.prescriptions ?? []]);
}

/* Esquema de repeticiones de un WOD tipo «21-15-9» o «50-40-30-20-10»:
   los mismos ejercicios, en el mismo orden, repetidos en bloques con las
   mismas reps por bloque. Función pura de formato: `null` si no encaja. */
function getRepScheme(
  composition: readonly WodItem[],
): { reps: number[]; movements: WodItem[] } | null {
  if (composition.length < 2) {
    return null;
  }

  const movements: WodItem[] = [];

  for (const item of composition) {
    if (
      !movements.some((movement) => movement.exerciseName === item.exerciseName)
    ) {
      movements.push(item);
    }
  }

  const blockSize = movements.length;

  if (
    composition.length % blockSize !== 0 ||
    composition.length / blockSize < 2
  ) {
    return null;
  }

  const reps: number[] = [];

  for (let start = 0; start < composition.length; start += blockSize) {
    const block = composition.slice(start, start + blockSize);
    const blockReps = block[0].reps;

    if (blockReps == null) {
      return null;
    }

    for (const [index, item] of block.entries()) {
      if (
        item.exerciseName !== movements[index].exerciseName ||
        item.reps !== blockReps ||
        item.distanceM != null ||
        item.calories != null ||
        item.durationSeconds != null ||
        getWeightSignature(item) !== getWeightSignature(movements[index])
      ) {
        return null;
      }
    }

    reps.push(blockReps);
  }

  return { reps, movements };
}

type ProgressionRule = NonNullable<
  WodAggregateResponse["version"]["progressionRule"]
>;

type TimeExtension = NonNullable<
  WodAggregateResponse["version"]["timeExtension"]
>;

function formatProgressionRule(rule: ProgressionRule): string {
  return `Progresión: ${rule.startReps}, ${rule.startReps + rule.incrementReps}, ${
    rule.startReps + rule.incrementReps * 2
  }... reps cada ${rule.everyRounds} ${
    rule.everyRounds === 1 ? "ronda" : "rondas"
  }`;
}

function formatTimeExtension(extension: TimeExtension): string {
  return `${formatTime(extension.initialSeconds)} iniciales + ${formatTime(
    extension.extensionSeconds,
  )} cada ${extension.roundsPerExtension} ${
    extension.roundsPerExtension === 1
      ? "ronda completada"
      : "rondas completadas"
  }`;
}

/* Datos secundarios de un elemento (los mismos que muestra la vista). */
function getSecondaryData(item: WodItem, primary: string | null): string[] {
  const data: string[] = [];

  if (item.weightKg != null) {
    data.push(`${item.weightKg} kg`);
  }

  if (item.reps != null && primary !== String(item.reps)) {
    data.push(`${item.reps} reps`);
  }

  if (item.distanceM != null && primary !== `${item.distanceM} m`) {
    data.push(`${item.distanceM} m`);
  }

  if (item.calories != null && primary !== `${item.calories} cal`) {
    data.push(`${item.calories} cal`);
  }

  if (item.durationSeconds != null && primary !== `${item.durationSeconds} s`) {
    data.push(`${item.durationSeconds} s`);
  }

  for (const prescription of item.prescriptions ?? []) {
    data.push(
      `${formatVariant(prescription.variant)} ${prescription.weightKg} kg`,
    );
  }

  return data;
}

const TIME_CAP_PREFIX = "Time cap ";

/* Partes de la estructura que acompañan a la modalidad: «Time cap 10 min»
   (For Time) o «20 min» (AMRAP/EMOM), y «N ronda(s)». Sin datos, ninguna. */
function formatWodStructure(
  version: WodAggregateResponse["version"],
): string[] {
  const parts: string[] = [];

  if (version.timeCapSeconds != null) {
    const time = formatTime(version.timeCapSeconds);

    parts.push(
      version.type === "FOR_TIME" ? `${TIME_CAP_PREFIX}${time}` : time,
    );
  }

  if (version.rounds != null) {
    parts.push(
      `${version.rounds} ${version.rounds === 1 ? "ronda" : "rondas"}`,
    );
  }

  return parts;
}

/* Texto plano del WOD completo para pegarlo en WhatsApp o en una nota:
   una línea por dato, sin líneas vacías. Función pura de formato. */
function formatWodForCopy(wod: WodAggregateResponse): string {
  const { type, progressionRule, timeExtension } = wod.version;

  const structure = [
    formatWodType(type).toUpperCase(),
    ...formatWodStructure(wod.version),
  ];

  const lines = [wod.name, structure.join(" · ")];
  const scheme = getRepScheme(wod.composition);

  if (scheme) {
    lines.push(scheme.reps.join("-"));

    for (const item of scheme.movements) {
      const weight = formatItemWeight(item);

      lines.push(`- ${item.exerciseName}${weight ? ` (${weight})` : ""}`);
    }
  } else {
    for (const item of wod.composition) {
      const primary = getPrimaryPrescription(item);
      const secondary = getSecondaryData(item, primary);

      lines.push(
        `${[primary, item.exerciseName].filter(Boolean).join(" ")}${
          secondary.length > 0 ? ` (${secondary.join(", ")})` : ""
        }`,
      );
    }
  }

  if (progressionRule) {
    lines.push(formatProgressionRule(progressionRule));
  }

  if (timeExtension) {
    lines.push(formatTimeExtension(timeExtension));
  }

  const notes = wod.version.notes?.trim();

  if (notes) {
    lines.push("Notas del coach:", notes);
  }

  return lines.join("\n");
}

function InfoIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
    </svg>
  );
}

function isAbortError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "name" in error &&
    error.name === "AbortError"
  );
}

function WodDetail({
  selectedWod,
  onBack,
  eyebrow,
  registrationHref,
}: WodDetailLayoutProps) {
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const feedbackTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (feedbackTimer.current !== null) {
        window.clearTimeout(feedbackTimer.current);
      }
    };
  }, []);

  if (!selectedWod) {
    return null;
  }

  const wodName = selectedWod.name;
  const wodToCopy = selectedWod;
  const shareUrl = `${window.location.origin}${window.location.pathname}?wodId=${selectedWod.id}`;
  const structureParts = formatWodStructure(selectedWod.version);

  function showCopyFeedback(message: string): void {
    if (feedbackTimer.current !== null) {
      window.clearTimeout(feedbackTimer.current);
    }

    setCopyFeedback(message);
    feedbackTimer.current = window.setTimeout(() => {
      setCopyFeedback(null);
      feedbackTimer.current = null;
    }, 3000);
  }

  async function handleCopyWod(): Promise<void> {
    if (!navigator.clipboard?.writeText) {
      showCopyFeedback("No se pudo copiar el WOD.");
      return;
    }

    try {
      await navigator.clipboard.writeText(formatWodForCopy(wodToCopy));
      showCopyFeedback("WOD copiado");
    } catch {
      showCopyFeedback("No se pudo copiar el WOD.");
    }
  }

  // Menú nativo si existe; si no (o si falla), se copia el enlace. Cerrar el
  // menú nativo (`AbortError`) no es un error.
  async function handleShareWod(): Promise<void> {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: wodName,
          text: `${wodName} · WOD Explorer`,
          url: shareUrl,
        });
        return;
      } catch (error) {
        if (isAbortError(error)) {
          return;
        }
      }
    }

    if (!navigator.clipboard?.writeText) {
      showCopyFeedback("No se pudo copiar el enlace.");
      return;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showCopyFeedback("Enlace copiado");
    } catch {
      showCopyFeedback("No se pudo copiar el enlace.");
    }
  }

  const scheme = getRepScheme(selectedWod.composition);
  const coachNotes = selectedWod.version.notes?.trim();

  return (
    <section className="wod-detail-page">
      {/* Filtro de tiza suave: solo se aplica a las repeticiones y ejercicios. */}
      <svg
        className="wod-detail-filter"
        width="0"
        height="0"
        aria-hidden="true"
        focusable="false"
      >
        <filter id="wod-chalk" x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="1.2"
            numOctaves="2"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="1.2"
            result="displaced"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="2.4"
            numOctaves="1"
            result="grain"
          />
          <feColorMatrix
            in="grain"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.5"
            result="mask"
          />
          <feComposite in="displaced" in2="mask" operator="in" />
        </filter>
      </svg>

      <div className="wod-detail-container">
        <button className="wod-detail-back" type="button" onClick={onBack}>
          ← Volver
        </button>

        <header className="wod-detail-header">
          <p className="wod-detail-eyebrow">{eyebrow}</p>

          <div className="wod-detail-title-row">
            <h1>{wodName}</h1>

            <div className="wod-detail-actions">
              <button
                className="wod-detail-copy"
                type="button"
                onClick={handleShareWod}
                aria-label="Compartir WOD"
              >
                <ShareIcon />
              </button>

              <button
                className="wod-detail-copy"
                type="button"
                onClick={handleCopyWod}
                aria-label="Copiar WOD"
              >
                <CopyIcon />
              </button>
            </div>
          </div>

          {copyFeedback && (
            <p className="wod-detail-copy-feedback" role="status">
              {copyFeedback}
            </p>
          )}

          <div className="wod-detail-prescription-summary">
            <p className="wod-detail-modality">
              {formatWodType(selectedWod.version.type)}
            </p>

            {structureParts.length > 0 && (
              <div className="wod-detail-structure">
                <div>
                  {structureParts.map((part, index) => (
                    <Fragment key={part}>
                      {index > 0 && " · "}
                      {part.startsWith(TIME_CAP_PREFIX) ? (
                        <>
                          {TIME_CAP_PREFIX}
                          <span>{part.slice(TIME_CAP_PREFIX.length)}</span>
                        </>
                      ) : (
                        <span>{part}</span>
                      )}
                    </Fragment>
                  ))}
                </div>
              </div>
            )}
          </div>
        </header>

        <section className="wod-detail-panel" aria-label="Prescripción">
          {scheme ? (
            <>
              <p
                className="wod-detail-scheme"
                aria-label={scheme.reps.join("-")}
              >
                {scheme.reps.map((rep, index) => (
                  <Fragment key={index}>
                    {index > 0 && " "}
                    <span aria-hidden="true">
                      {rep}
                      {index < scheme.reps.length - 1 && " -"}
                    </span>
                  </Fragment>
                ))}
              </p>

              <ol className="wod-detail-sequence wod-detail-sequence--scheme">
                {scheme.movements.map((item) => {
                  const weight = formatItemWeight(item);

                  return (
                    <li key={item.id} className="wod-detail-exercise">
                      <span className="wod-detail-dash" aria-hidden="true">
                        –
                      </span>

                      <span className="wod-detail-exercise-name">
                        {item.exerciseName}
                      </span>

                      {weight && (
                        <span className="wod-detail-weight">{weight}</span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </>
          ) : (
            <ol className="wod-detail-sequence">
              {selectedWod.composition.map((item) => {
                const primaryPrescription = getPrimaryPrescription(item);

                return (
                  <li key={item.id} className="wod-detail-exercise">
                    <div className="wod-detail-exercise-prescription">
                      {primaryPrescription && (
                        <span className="wod-detail-primary">
                          {primaryPrescription}
                        </span>
                      )}
                    </div>

                    <div className="wod-detail-exercise-content">
                      <h3 className="wod-detail-exercise-title">
                        {item.exerciseName}
                      </h3>

                      <div className="wod-detail-exercise-meta">
                        {item.weightKg != null && (
                          <span>{item.weightKg} kg</span>
                        )}

                        {item.reps != null &&
                          primaryPrescription !== String(item.reps) && (
                            <span>{item.reps} reps</span>
                          )}

                        {item.distanceM != null &&
                          primaryPrescription !== `${item.distanceM} m` && (
                            <span>{item.distanceM} m</span>
                          )}

                        {item.calories != null &&
                          primaryPrescription !== `${item.calories} cal` && (
                            <span>{item.calories} cal</span>
                          )}

                        {item.durationSeconds != null &&
                          primaryPrescription !==
                            `${item.durationSeconds} s` && (
                            <span>{item.durationSeconds} s</span>
                          )}

                        {item.prescriptions?.map((prescription) => (
                          <span key={prescription.variant}>
                            {formatVariant(prescription.variant)}{" "}
                            {prescription.weightKg} kg
                          </span>
                        ))}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}

          {selectedWod.version.progressionRule && (
            <p className="wod-detail-rule">
              <InfoIcon />
              <span>
                {formatProgressionRule(selectedWod.version.progressionRule)}
              </span>
            </p>
          )}

          {selectedWod.version.timeExtension && (
            <p className="wod-detail-rule">
              <InfoIcon />
              <span>
                {formatTimeExtension(selectedWod.version.timeExtension)}
              </span>
            </p>
          )}
        </section>

        {coachNotes && (
          <section className="wod-detail-notes" aria-label="Notas del coach">
            <p className="wod-detail-notes-text">{coachNotes}</p>
          </section>
        )}

        {registrationHref && (
          <Link to={registrationHref} className="wod-detail-register">
            Registrar resultado
          </Link>
        )}
      </div>
    </section>
  );
}

export default WodDetail;
