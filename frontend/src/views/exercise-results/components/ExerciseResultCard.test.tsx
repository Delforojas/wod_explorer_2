import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { ExerciseResultResponse } from "../../../types/ExerciseResult";
import ExerciseResultCard from "./ExerciseResultCard";

const result: ExerciseResultResponse = {
  id: 1,
  exerciseId: 112,
  exerciseName: "Run",
  measurementType: "DISTANCE_TIME",
  reps: null,
  weightKg: null,
  distanceM: 5000,
  durationSeconds: 1472,
  performedAt: "2026-01-01T10:00:00Z",
  createdAt: null,
};

function renderCard(isPersonalBest: boolean): string {
  return renderToStaticMarkup(
    <ExerciseResultCard
      result={result}
      exerciseName="Run"
      isPersonalBest={isPersonalBest}
      deleting={false}
      onDelete={() => undefined}
    />,
  );
}

describe("exercise result personal-best badge", () => {
  it("renders the accessible trophy badge for backend-selected personal bests", () => {
    const markup = renderCard(true);

    expect(markup).toContain('aria-label="Récord personal"');
    expect(markup).toContain('title="Récord personal"');
    expect(markup).toContain(">PR</span>");
    expect(markup).toContain("exercise-result-personal-best");
    expect(markup).toContain("exercise-result-card");
    expect(markup).toContain("exercise-result-card-header");
    expect(markup).toContain("delete-icon-button");
    expect(markup).toContain('data-variant="destructive"');
    expect(markup).toContain('data-size="icon"');
    expect(markup).toContain('aria-label="Eliminar resultado de Run"');
    expect(markup).not.toContain(">Eliminar</button>");
  });

  it("does not render the badge for regular results", () => {
    const markup = renderCard(false);

    expect(markup).not.toContain("aria-label=\"Récord personal\"");
    expect(markup).not.toContain("exercise-result-personal-best");
    expect(markup).toContain("exercise-result-card-header");
  });

  it("communicates the loading state without showing delete text", () => {
    const markup = renderToStaticMarkup(
      <ExerciseResultCard
        result={result}
        exerciseName="Run"
        isPersonalBest={false}
        deleting
        onDelete={() => undefined}
      />,
    );

    expect(markup).toContain('aria-label="Eliminando..."');
    expect(markup).toContain('aria-busy="true"');
    expect(markup).toContain("disabled");
    expect(markup).not.toContain(">Eliminando...</button>");
  });

  it("shows the shared short date footer with dateTime and the full date", () => {
    const markup = renderCard(false);

    expect(markup).toMatch(
      /<time class="progress-date" dateTime="2026-01-01T10:00:00Z" title="[^"]+">/,
    );
    expect(markup).toContain("nav-icon");
    expect(markup).not.toContain("resource-meta");
  });

  it("writes one repetition in singular", () => {
    const markup = renderToStaticMarkup(
      <ExerciseResultCard
        result={{
          ...result,
          measurementType: "WEIGHT",
          distanceM: null,
          durationSeconds: null,
          weightKg: 120,
          reps: 1,
        }}
        exerciseName="Back Squat"
        isPersonalBest={false}
        deleting={false}
        onDelete={() => undefined}
      />,
    );

    expect(markup).toContain("120 kg × 1 rep<");
    expect(markup).not.toContain("1 reps");
  });
});
