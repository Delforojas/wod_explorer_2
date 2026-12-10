import { describe, expect, it } from "vitest";

import type { WodResultResponse } from "../../types/WodResult";
import {
  formatReps,
  formatShortResultDate,
  getWodResultLines,
} from "./resultPresentation";

function createResult(
  overrides: Partial<WodResultResponse> = {},
): WodResultResponse {
  return {
    id: 1,
    wodId: 1,
    wodName: "Fran",
    origin: "GENERIC",
    wodVersionId: 10,
    type: "FOR_TIME",
    performedAt: "2026-01-01T10:00:00",
    completed: true,
    timeSeconds: 300,
    progressRounds: null,
    progressItemId: null,
    progressReps: null,
    progressDistanceM: null,
    progressDurationSeconds: null,
    amrapRounds: null,
    amrapExtraReps: null,
    createdAt: "2026-01-01T10:00:00",
    ...overrides,
  };
}

describe("WOD result presentation", () => {
  it("formats completed FOR_TIME results", () => {
    expect(getWodResultLines(createResult())).toEqual(["Tiempo: 5:00"]);
  });

  it("preserves AMRAP rounds and extra repetitions", () => {
    expect(
      getWodResultLines(
        createResult({
          type: "AMRAP",
          completed: null,
          timeSeconds: null,
          amrapRounds: 8,
          amrapExtraReps: 5,
        }),
      ),
    ).toEqual(["8 rondas + 5 reps"]);
  });

  it("shows incomplete FOR_TIME progress", () => {
    expect(
      getWodResultLines(
        createResult({
          completed: false,
          timeSeconds: null,
          progressRounds: 4,
          progressReps: 7,
        }),
      ),
    ).toEqual(["No completado", "Rondas completadas: 4", "Progreso: 7 reps"]);
  });
});

describe("short result date", () => {
  // Fechas sin zona horaria: se interpretan en hora local, como el día local
  // que usa la función.
  const now = new Date(2026, 10, 3, 12, 0);

  it("shows today with the time", () => {
    expect(formatShortResultDate("2026-11-03T23:44:00", now)).toBe(
      "Hoy · 23:44",
    );
  });

  it("shows yesterday with the time", () => {
    expect(formatShortResultDate("2026-11-02T16:10:00", now)).toBe(
      "Ayer · 16:10",
    );
  });

  it("omits the year within the current year", () => {
    expect(formatShortResultDate("2026-01-05T08:05:00", now)).toBe(
      "5 ene · 08:05",
    );
  });

  it("adds the year for other years", () => {
    expect(formatShortResultDate("2025-11-03T16:10:00", now)).toBe(
      "3 nov 2025 · 16:10",
    );
  });

  it("changes day at local midnight", () => {
    const justAfterMidnight = new Date(2026, 10, 4, 0, 5);

    expect(formatShortResultDate("2026-11-03T23:59:00", justAfterMidnight)).toBe(
      "Ayer · 23:59",
    );
    expect(formatShortResultDate("2026-11-04T00:00:00", justAfterMidnight)).toBe(
      "Hoy · 00:00",
    );
  });

  it("never leaves a dot after the month abbreviation", () => {
    expect(formatShortResultDate("2026-09-01T10:00:00", now)).not.toMatch(
      /\.\s/,
    );
  });
});

describe("repetitions text", () => {
  it("uses the singular only for one repetition", () => {
    expect(formatReps(0)).toBe("0 reps");
    expect(formatReps(1)).toBe("1 rep");
    expect(formatReps(5)).toBe("5 reps");
  });

  it("applies it to AMRAP and progress lines", () => {
    expect(
      getWodResultLines(
        createResult({ type: "AMRAP", amrapRounds: 12, amrapExtraReps: 1 }),
      ),
    ).toEqual(["12 rondas + 1 rep"]);
    expect(
      getWodResultLines(
        createResult({
          completed: false,
          timeSeconds: null,
          progressReps: 1,
        }),
      ),
    ).toEqual(["No completado", "Progreso: 1 rep"]);
  });
});
