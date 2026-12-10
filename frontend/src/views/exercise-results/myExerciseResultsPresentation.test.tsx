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
  it("renders the search input and the records without an internal mode selector", () => {
    const markup = renderView();

    // La cabecera propia y «+ Add Score» se sustituyen por la cabecera común
    // de Progreso con «+ Registrar» (#279).
    expect(markup).toContain("<h1>Tu <span>progreso.</span></h1>");
    expect(markup).not.toContain("+ Add Score");
    expect(markup).toContain("+ Registrar");
    expect(markup).toContain('aria-label="Secciones de Progreso"');
    expect(markup).toContain("Buscar ejercicio");
    expect(markup).toContain('type="search"');
    expect(markup).toContain('placeholder="Buscar ejercicio..."');
    expect(markup).toContain("exercise-results-search-icon");
    // El selector «All Scores / Personal Records» se eliminó a propósito (#280):
    // Récords muestra solo récords.
    expect(markup).not.toContain("All Scores");
    expect(markup).not.toContain("Personal Records");
    expect(markup).not.toContain('aria-label="Modo de Benchmarks"');
    expect(markup).not.toContain("exercise-results-mode-toggle");
    expect(markup).not.toContain("<select");
    expect(markup).toContain('aria-label="Eliminar resultado de Back Squat"');
    expect(markup).not.toContain(">Eliminar</button>");
  });

  it("renders loading, error with recovery, and empty states of the records", () => {
    const loadingMarkup = renderView({ personalBestsLoading: true });
    const errorMarkup = renderView({
      personalBestsError: "No se pudieron cargar tus mejores marcas",
    });
    const emptyMarkup = renderView({ personalBests: [] });

    expect(loadingMarkup).toContain("Cargando tus mejores marcas...");
    expect(errorMarkup).toContain("No se pudieron cargar tus mejores marcas");
    expect(errorMarkup).toContain("Reintentar");
    expect(emptyMarkup).toContain(
      "Todavía no tienes mejores marcas calculables.",
    );
  });

  it("ignores the results state for the list and uses the records state only", () => {
    const markup = renderView({
      resultsError: "No se pudieron cargar tus marcas",
      mode: "all",
    });

    expect(markup).not.toContain("No se pudieron cargar tus marcas");
    expect(markup).toContain("Back Squat");
    expect(renderView({ resultsLoading: true })).not.toContain(
      "Cargando tus marcas...",
    );
  });

  it("always paints the personal bests with PR badge and delete button, whatever the mode prop", () => {
    for (const mode of ["all", "best"] as const) {
      const markup = renderView({ mode, results: [], personalBests: results });

      expect(markup).toContain(">PR</span>");
      expect(markup).toContain('aria-label="Récord personal"');
      expect(markup).toContain('aria-label="Eliminar resultado de Back Squat"');
      expect(markup).toContain("delete-icon-button");
    }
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

  it("guides the first record from the empty state with a call to action", () => {
    const markup = renderView({ results: [], personalBests: [] });

    expect(markup).toContain("Todavía no tienes mejores marcas calculables.");
    expect(markup).toContain('role="status"');
    expect(markup).toContain(
      "Registra una marca y aquí verás tu mejor resultado en cada ejercicio.",
    );
    expect(markup).toContain("+ Registrar mi primera marca");
    expect(markup).toContain('href="/exercise-results/new"');
  });

  it("shows the shared short date footer and no long date or mono font", () => {
    const markup = renderView();

    expect(markup).toMatch(
      /<time class="progress-date" dateTime="2026-01-01T10:00:00Z" title="[^"]+">/,
    );
    // La fecha larga solo vive en `title`; el texto visible es el corto.
    expect(markup).not.toMatch(/<span>[^<]*\d{4},/);
  });

  it("does not show the first-record call to action when records exist", () => {
    expect(renderView()).not.toContain("Registrar mi primera marca");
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

    expect(markup).toContain("<h1>Tu <span>progreso.</span></h1>");
    expect(markup).toContain(
      "Tus mejores resultados en cada WOD. Repite y supérate.",
    );
    expect(markup).toMatch(
      /<a(?=[^>]*href="\/personal-bests")(?=[^>]*aria-current="page")[^>]*>/,
    );
    expect(markup.match(/aria-current="page"/g)).toHaveLength(1);
  });

  it("uses the shared short date footer in Benchmarks cards", () => {
    const markup = renderBests({
      results: [createWodBest(1, "Fran", "GENERIC")],
    });

    expect(markup).toMatch(
      /<time class="progress-date" dateTime="2026-01-10T10:00:00" title="[^"]+">/,
    );
    expect(markup).toContain("10 ene · 10:00");
    // La fecha larga solo vive en `title`; el texto visible es el corto.
    expect(markup).not.toMatch(/<span>[^<]*\d{4},/);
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
    // «Mejor marca» se sustituyó por la insignia común «PR» (#283).
    expect(markup).toContain('aria-label="Récord personal"');
    expect(markup).toContain(">PR</span>");
    expect(markup).not.toContain("Mejor marca");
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
    expect(loading).toContain("<h1>Tu <span>progreso.</span></h1>");
    expect(failed).toContain('role="alert"');
    expect(failed).toContain("Fallo de red");
  });
});
