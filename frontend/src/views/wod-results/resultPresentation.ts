import type { WodResultResponse } from "../../types/WodResult";

export function formatWodResultDate(date: string): string {
  return new Intl.DateTimeFormat("es-ES", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

function getLocalDayKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

/**
 * Fecha corta y cercana para las tarjetas de Progreso, según el día local:
 * «Hoy · 23:44», «Ayer · 16:10», «3 nov · 16:10» o «3 nov 2025 · 16:10».
 */
export function formatShortResultDate(
  date: string,
  now: Date = new Date(),
): string {
  const value = new Date(date);
  const time = new Intl.DateTimeFormat("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(value);
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  if (getLocalDayKey(value) === getLocalDayKey(now)) {
    return `Hoy · ${time}`;
  }

  if (getLocalDayKey(value) === getLocalDayKey(yesterday)) {
    return `Ayer · ${time}`;
  }

  const parts = new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).formatToParts(value);
  const part = (type: string) =>
    parts.find((item) => item.type === type)?.value ?? "";
  // Algunos navegadores añaden un punto a la abreviatura («sept.»).
  const day = `${part("day")} ${part("month").replace(/\.$/, "")}`;
  const label =
    value.getFullYear() === now.getFullYear()
      ? day
      : `${day} ${part("year")}`;

  return `${label} · ${time}`;
}

export function formatReps(count: number): string {
  return count === 1 ? "1 rep" : `${count} reps`;
}

export function formatWodResultTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

export function formatWodOrigin(origin: WodResultResponse["origin"]): string {
  return origin === "PERSONAL" ? "Personal" : "Genérico";
}

export function formatWodType(type: WodResultResponse["type"]): string {
  return type === "FOR_TIME" ? "FOR TIME" : type;
}

export function getWodResultLines(result: WodResultResponse): string[] {
  if (result.type === "AMRAP") {
    return [
      `${result.amrapRounds ?? 0} rondas + ${formatReps(result.amrapExtraReps ?? 0)}`,
    ];
  }

  if (result.type === "EMOM") {
    return [result.completed ? "Completado" : "No completado"];
  }

  if (result.completed && result.timeSeconds !== null) {
    return [`Tiempo: ${formatWodResultTime(result.timeSeconds)}`];
  }

  const progress = ["No completado"];

  if (result.progressRounds !== null) {
    progress.push(`Rondas completadas: ${result.progressRounds}`);
  }

  if (result.progressReps !== null) {
    progress.push(`Progreso: ${formatReps(result.progressReps)}`);
  }

  if (result.progressDistanceM !== null) {
    progress.push(`Progreso: ${result.progressDistanceM} m`);
  }

  if (result.progressDurationSeconds !== null) {
    progress.push(`Progreso: ${result.progressDurationSeconds} segundos`);
  }

  return progress;
}
