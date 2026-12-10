import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import type { ExerciseResponse } from "../../types/Exercise";
import type { ExerciseResultResponse } from "../../types/ExerciseResult";
import PersonalBestsView from "../personal-bests/PersonalBestsView";
import type { WodResultResponse } from "../../types/WodResult";
import MyExerciseResultsView from "./MyExerciseResultsView";
import type { MyExerciseResultsViewProps } from "./MyExerciseResultsView.Types";

function createExercise(id: number, name: string): ExerciseResponse {
  return {
    id,
    name,
    category: "OTHER",
    measurementType: "REPS",
    active: true,
  };
}

function createResult(id: number, exerciseId: number): ExerciseResultResponse {
  return {
    id,
    exerciseId,
    exerciseName: `Exercise ${exerciseId}`,
    measurementType: "REPS",
    reps: 10,
    weightKg: null,
    distanceM: null,
    durationSeconds: null,
    performedAt: "2026-01-01T10:00:00Z",
    createdAt: null,
  };
}

const exercises = [
  createExercise(10, "Back Squat"),
  createExercise(20, "Hang Squat Clean"),
];
const results = [createResult(1, 10)];

function renderView(
  overrides: Partial<MyExerciseResultsViewProps> = {},
  pathname = "/my-exercise-results",
): string {
  const props: MyExerciseResultsViewProps = {
    results,
    personalBests: results,
    exercises,
    mode: "all",
    resultsLoading: false,
    personalBestsLoading: false,
    resultsError: null,
    personalBestsError: null,
    exercisesError: null,
    deleteError: null,
    deletingId: null,
    onModeChange: () => undefined,
    onRetryResults: () => undefined,
    onRetryPersonalBests: () => undefined,
    onRetryExercises: () => undefined,
    onDelete: () => undefined,
    ...overrides,
  };

  return renderToStaticMarkup(
    <MemoryRouter initialEntries={[pathname]}>
      <MyExerciseResultsView {...props} />
    </MemoryRouter>,
  );
}

describe("my exercise results presentation", () => {
  it("renders the mode toggle, search input, and preserves registration", () => {
    const markup = renderView();

    // La cabecera propia y «+ Add Score» se sustituyen por la cabecera común
    // de Progreso con «+ Registrar» (#279).
    expect(markup).toContain("<h1>Progreso</h1>");
    expect(markup).not.toContain("+ Add Score");
    expect(markup).toContain("+ Registrar");
    expect(markup).toContain('aria-label="Secciones de Progreso"');
    expect(markup).toContain('aria-label="Modo de Benchmarks"');
    expect(markup).toContain("Buscar ejercicio");
    expect(markup).toContain('type="search"');
    expect(markup).toContain('placeholder="Buscar ejercicio..."');
    expect(markup).toContain("exercise-results-search-icon");
    expect(markup).toContain("All Scores");
    expect(markup).toContain("Personal Records");
    expect(markup).not.toContain(">Todas las marcas</button>");
    expect(markup).not.toContain(">Mejores marcas</button>");
    expect(markup).toContain('aria-pressed="true"');
    expect(markup).not.toContain("<select");
    expect(markup).toContain('aria-label="Eliminar resultado de Back Squat"');
    expect(markup).not.toContain(">Eliminar</button>");
  });

  it("renders loading, error with recovery, and empty states", () => {
    const loadingMarkup = renderView({ resultsLoading: true });
    const errorMarkup = renderView({
      resultsError: "No se pudieron cargar tus marcas",
    });
    const emptyMarkup = renderView({ results: [] });

    expect(loadingMarkup).toContain("Cargando tus marcas...");
    expect(errorMarkup).toContain("No se pudieron cargar tus marcas");
    expect(errorMarkup).toContain("Reintentar");
    expect(emptyMarkup).toContain("Todavía no has registrado ninguna marca.");
  });

  it("keeps the personal-bests state independent from the history state", () => {
    const historyMarkup = renderView({
      resultsError: "No se pudieron cargar tus marcas",
      personalBestsError: null,
    });
    const personalBestsMarkup = renderView({
      mode: "best",
      resultsError: null,
      personalBestsError: "No se pudieron cargar tus mejores marcas",
    });

    expect(historyMarkup).toContain("No se pudieron cargar tus marcas");
    expect(historyMarkup).not.toContain("No se pudieron cargar tus mejores marcas");
    expect(personalBestsMarkup).toContain("No se pudieron cargar tus mejores marcas");
    expect(personalBestsMarkup).not.toContain("No se pudieron cargar tus marcas");
  });

  it("uses independent loading messages for each mode", () => {
    const historyMarkup = renderView({ resultsLoading: true });
    const personalBestsMarkup = renderView({
      mode: "best",
      personalBestsLoading: true,
    });

    expect(historyMarkup).toContain("Cargando tus marcas...");
    expect(personalBestsMarkup).toContain("Cargando tus mejores marcas...");
  });

  it("shows backend-selected personal bests in both modes", () => {
    const allMarkup = renderView({ results, personalBests: results });
    const bestMarkup = renderView({
      mode: "best",
      results: [],
      personalBests: results,
    });

    expect(allMarkup).toContain('aria-label="Récord personal"');
    expect(bestMarkup).toContain('aria-label="Récord personal"');
  });

  it("renders the same delete action in All Scores and Personal Records", () => {
    const allMarkup = renderView({ mode: "all" });
    const bestMarkup = renderView({ mode: "best" });

    expect(allMarkup).toContain('aria-label="Eliminar resultado de Back Squat"');
    expect(bestMarkup).toContain('aria-label="Eliminar resultado de Back Squat"');
    expect(allMarkup).toContain("delete-icon-button");
    expect(bestMarkup).toContain("delete-icon-button");
  });

  it("communicates a delete error without replacing the current list", () => {
    const markup = renderView({ deleteError: "No se pudo eliminar la marca" });

    expect(markup).toContain('role="alert"');
    expect(markup).toContain("No se pudo eliminar la marca");
    expect(markup).toContain("Back Squat");
  });

  it("disables the result currently being deleted", () => {
    const markup = renderView({ deletingId: 1 });

    expect(markup).toContain('aria-label="Eliminando..."');
    expect(markup).toContain('aria-busy="true"');
    expect(markup).toContain("disabled");
  });

  it("shows PR in the initial all-results mode without switching tabs", () => {
    const markup = renderView({
      mode: "all",
      results,
      personalBests: results,
    });

    expect(markup).toContain(">PR</span>");
    expect(markup).toContain('aria-label="Récord personal"');
  });

  it("exposes an empty state for a mode without personal bests", () => {
    const markup = renderView({ results, personalBests: [] });

    expect(markup).toContain("All Scores");
    expect(markup).toContain("Personal Records");
  });

  it("marks the section with benchmarks-page so Historial keeps its own styles", () => {
    const markup = renderView();

    expect(markup).toContain(
      '<section class="exercise-results-page benchmarks-page">',
    );
    expect(markup).toContain('class="benchmarks-sr-only"');
  });

  it("shows the progress summary with counts derived from the props", () => {
    const markup = renderView({
      results: [createResult(1, 10), createResult(2, 10), createResult(3, 20)],
      personalBests: [createResult(1, 10), createResult(3, 20)],
    });

    expect(markup).toContain("<dt>Marcas registradas</dt><dd>3</dd>");
    expect(markup).toMatch(/<dt>Récords personales<\/dt><dd><svg[^>]*>.*<\/svg>2<\/dd>/);
    expect(markup).toContain("<dt>Ejercicios trabajados</dt><dd>2</dd>");
  });

  it("hides the summary while loading, on error and without results", () => {
    expect(renderView({ resultsLoading: true })).not.toContain(
      "Marcas registradas",
    );
    expect(renderView({ personalBestsLoading: true })).not.toContain(
      "Marcas registradas",
    );
    expect(renderView({ resultsError: "Fallo" })).not.toContain(
      "Marcas registradas",
    );
    expect(renderView({ results: [], personalBests: [] })).not.toContain(
      "Marcas registradas",
    );
  });

  it("guides the first mark from the All Scores empty state", () => {
    const markup = renderView({ results: [], personalBests: [] });

    expect(markup).toContain("Todavía no has registrado ninguna marca.");
    expect(markup).toContain('role="status"');
    expect(markup).toContain("Registrar mi primera marca");
    expect(markup).toContain('href="/exercise-results/new"');
    expect(markup).toContain("Ver ejercicios");
    expect(markup).toContain('href="/exercises"');
  });

  it("explains the Personal Records empty state without a duplicate call to action", () => {
    const markup = renderView({
      mode: "best",
      results: [],
      personalBests: [],
    });

    expect(markup).toContain("Todavía no tienes mejores marcas calculables.");
    expect(markup).toContain(
      "Registra marcas y tus mejores resultados aparecerán aquí.",
    );
    expect(markup).not.toContain("Registrar mi primera marca");
    expect(markup).not.toContain('href="/exercises"');
  });

  it("shows the three Progreso tabs with Récords as the active one", () => {
    const markup = renderView();

    expect(markup).toContain("Tu mejor marca en cada ejercicio.");
    expect(markup).toContain('href="/history"');
    expect(markup).toContain('href="/personal-bests"');
    expect(markup).toMatch(
      /<a(?=[^>]*href="\/my-exercise-results")(?=[^>]*aria-current="page")[^>]*>/,
    );
    expect(markup.match(/aria-current="page"/g)).toHaveLength(1);
    expect(markup).toContain(">Diario</span>");
    expect(markup).toContain(">Récords</span>");
    expect(markup).toContain(">Benchmarks</span>");
  });
});

function createWodBest(
  id: number,
  wodName: string,
  origin: WodResultResponse["origin"],
  type: WodResultResponse["type"] = "FOR_TIME",
): WodResultResponse {
  return {
    id,
    wodId: id,
    wodName,
    origin,
    wodVersionId: 900 + id,
    type,
    performedAt: "2026-01-10T10:00:00",
    completed: true,
    timeSeconds: 125,
    progressRounds: null,
    progressItemId: null,
    progressReps: null,
    progressDistanceM: null,
    progressDurationSeconds: null,
    amrapRounds: type === "AMRAP" ? 7 : null,
    amrapExtraReps: type === "AMRAP" ? 3 : null,
    createdAt: "2026-01-10T10:00:00",
  };
}

function renderBests(
  props: Partial<Parameters<typeof PersonalBestsView>[0]> = {},
): string {
  return renderToStaticMarkup(
    <MemoryRouter initialEntries={["/personal-bests"]}>
      <PersonalBestsView
        results={[]}
        loading={false}
        error={null}
        {...props}
      />
    </MemoryRouter>,
  );
}

describe("personal bests (Benchmarks tab) presentation", () => {
  it("shows the common header with the Benchmarks tab active", () => {
    const markup = renderBests();

    expect(markup).toContain("<h1>Progreso</h1>");
    expect(markup).toContain(
      "Tus mejores resultados en cada WOD. Repite y supérate.",
    );
    expect(markup).toMatch(
      /<a(?=[^>]*href="\/personal-bests")(?=[^>]*aria-current="page")[^>]*>/,
    );
    expect(markup.match(/aria-current="page"/g)).toHaveLength(1);
  });

  it("separates catalog benchmarks from own WODs and hides technical data", () => {
    const markup = renderBests({
      results: [
        createWodBest(1, "Fran", "GENERIC"),
        createWodBest(2, "Mi WOD", "PERSONAL", "AMRAP"),
      ],
    });

    expect(markup).toContain("Benchmarks del catálogo");
    expect(markup).toContain("Tus WODs");
    expect(markup.indexOf("Fran")).toBeLessThan(markup.indexOf("Tus WODs"));
    expect(markup.indexOf("Tus WODs")).toBeLessThan(markup.indexOf("Mi WOD"));
    expect(markup).toContain("personal-best-type--for_time");
    expect(markup).toContain("personal-best-type--amrap");
    expect(markup).toContain("2:05");
    expect(markup).toContain("7 rondas + 3 reps");
    expect(markup).toContain("Mejor marca");
    expect(markup).not.toContain("Versión ID");
    expect(markup).not.toContain("Una marca derivada por versión y modalidad.");
  });

  it("omits a group without results", () => {
    const markup = renderBests({
      results: [createWodBest(1, "Fran", "GENERIC")],
    });

    expect(markup).toContain("Benchmarks del catálogo");
    expect(markup).not.toContain("Tus WODs");
  });

  it("guides an empty state to explore or register a WOD", () => {
    const markup = renderBests();

    expect(markup).toContain(
      "Todavía no tienes mejores marcas de WOD registradas.",
    );
    expect(markup).toContain("Elige un benchmark como Fran o Cindy");
    expect(markup).toContain('href="/wods"');
    expect(markup).toContain("Explorar WODs");
    expect(markup).toContain('href="/my-wod-results/new"');
    expect(markup).toContain("Registrar resultado de WOD");
  });

  it("keeps the loading and error messages with the header visible", () => {
    const loading = renderBests({ loading: true });
    const failed = renderBests({ error: "Fallo de red" });

    expect(loading).toContain("Cargando tus mejores marcas...");
    expect(loading).toContain("<h1>Progreso</h1>");
    expect(failed).toContain('role="alert"');
    expect(failed).toContain("Fallo de red");
  });
});
