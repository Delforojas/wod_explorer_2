import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import HistoryView from "./HistoryView";
import type { HistoryViewProps } from "./HistoryView.Types";

const entries: HistoryViewProps["entries"] = [
  {
    kind: "WOD",
    result: {
      id: 1,
      wodId: 2,
      wodName: "Fran",
      origin: "GENERIC",
      wodVersionId: 3,
      type: "FOR_TIME",
      performedAt: "2026-01-10T10:00:00",
      completed: true,
      timeSeconds: 120,
      progressRounds: null,
      progressItemId: null,
      progressReps: null,
      progressDistanceM: null,
      progressDurationSeconds: null,
      amrapRounds: null,
      amrapExtraReps: null,
      createdAt: "2026-01-10T10:00:00",
    },
  },
  {
    kind: "EXERCISE",
    result: {
      id: 4,
      exerciseId: 5,
      exerciseName: "Back Squat",
      measurementType: "WEIGHT",
      reps: 5,
      weightKg: 100,
      distanceM: null,
      durationSeconds: null,
      performedAt: "2026-01-09T10:00:00",
      createdAt: null,
    },
  },
];

function renderView(overrides: Partial<HistoryViewProps> = {}): string {
  const props: HistoryViewProps = {
    entries,
    mode: "ALL",
    filters: { from: "", to: "" },
    appliedFilters: { from: "", to: "" },
    dateFiltersOpen: false,
    dateFiltersMounted: false,
    wodLoading: false,
    exerciseLoading: false,
    wodError: null,
    exerciseError: null,
    onFilterChange: () => undefined,
    onModeChange: () => undefined,
    onToggleDateFilters: () => undefined,
    onDateFiltersAnimationEnd: () => undefined,
    onApplyFilters: () => undefined,
    onClearFilters: () => undefined,
    onRetryWods: () => undefined,
    onRetryExercises: () => undefined,
    ...overrides,
  };

  return renderToStaticMarkup(
    <MemoryRouter>
      <HistoryView {...props} />
    </MemoryRouter>,
  );
}

describe("history view", () => {
  it("renders mixed WOD and exercise entries with explicit types", () => {
    const markup = renderView();

    expect(markup).toContain('class="exercise-results-page history-page"');
    expect(markup).toContain('class="exercise-results-container history-container"');
    expect(markup).toContain('class="exercise-results-eyebrow"');
    expect(markup).toContain('class="exercise-results-description"');
    expect(markup).toContain('class="exercise-results-mode-toggle"');
    expect(markup).toContain('class="exercise-results-mode-button"');
    expect(markup).toContain('aria-expanded="false"');
    expect(markup).toContain("Todas las fechas");
    expect(markup).toContain("Filtrar por fecha");
    expect(markup).not.toContain('id="history-date-filters"');
    expect(markup).not.toContain('id="history-from"');
    expect(markup).not.toContain('id="history-to"');
    expect(markup).not.toContain("history-date-chip");
    expect(markup).toContain("Fran");
    expect(markup).toContain("Back Squat");
    expect(markup).toContain(">WOD</span>");
    expect(markup).toContain(">Ejercicio</span>");
    expect(markup).toContain("Todos");
    expect(markup).toContain("WODs");
    expect(markup).toContain("Ejercicios");
    expect(markup).toContain('role="group"');
    expect(markup).toContain('aria-pressed="true"');
    expect(markup).not.toContain('id="history-wod"');
    expect(markup).not.toContain('id="history-type"');
    expect(markup).not.toContain('id="history-origin"');
    expect(markup).not.toContain("Versión ID");
  });

  it("keeps available data visible when one source fails", () => {
    const markup = renderView({
      entries: entries.slice(0, 1),
      exerciseError: "exercise source failed",
    });

    expect(markup).toContain("Fran");
    expect(markup).toContain("No se pudieron cargar los resultados de ejercicios.");
    expect(markup).toContain("Reintentar ejercicios");
  });

  it("shows a clear total error when both sources fail", () => {
    const markup = renderView({
      entries: [],
      wodError: "wod source failed",
      exerciseError: "exercise source failed",
    });

    expect(markup).toContain("No se pudo cargar ninguna actividad del historial");
    expect(markup).toContain("Reintentar WODs");
    expect(markup).toContain("Reintentar ejercicios");
  });

  it("communicates an invalid date range and disables applying it", () => {
    const markup = renderView({
      dateFiltersOpen: true,
      dateFiltersMounted: true,
      filters: { from: "2026-02-01", to: "2026-01-01" },
    });

    expect(markup).toContain("La fecha Desde no puede ser posterior a Hasta.");
    expect(markup).toContain('aria-invalid="true"');
    expect(markup).toContain("disabled");
  });

  it("keeps the date range visible across activity modes", () => {
    const filters = { from: "2026-01-01", to: "2026-01-31" };

    expect(
      renderView({
        mode: "WODS",
        filters,
        dateFiltersOpen: true,
        dateFiltersMounted: true,
      }),
    ).toContain('value="2026-01-01"');
    expect(
      renderView({
        mode: "EXERCISES",
        filters,
        dateFiltersOpen: true,
        dateFiltersMounted: true,
      }),
    ).toContain('value="2026-01-31"');
  });

  it("shows the active date summary and open panel state", () => {
    const markup = renderView({
      dateFiltersOpen: true,
      dateFiltersMounted: true,
      filters: { from: "2026-01-01", to: "" },
      appliedFilters: { from: "2026-01-01", to: "" },
    });

    expect(markup).toContain('aria-expanded="true"');
    expect(markup).toContain("Filtro de fechas activo");
    expect(markup).toContain("Ocultar filtros");
    expect(markup).toContain('id="history-date-filters"');
    expect(markup).toContain('aria-hidden="false"');
    expect(markup).toContain("Aplicar");
    expect(markup).toContain("Limpiar");
    expect(markup).toContain('class="history-date-filter-icon"');
    expect(markup).toContain("Desde 2026-01-01");
    expect(markup).toContain('aria-label="Eliminar filtro de fechas"');
  });

  it("renders the closing panel without focusable date controls", () => {
    const markup = renderView({
      dateFiltersMounted: true,
      dateFiltersOpen: false,
    });

    expect(markup).toContain('class="history-filters history-filters-closing"');
    expect(markup).toContain('aria-hidden="true"');
    expect(markup).toContain('id="history-from"');
    expect(markup).toContain('id="history-to"');
    expect(markup).toContain('tabindex="-1"');
  });

  it("offers the register actions with the primary one for WODs", () => {
    const markup = renderView();

    expect(markup).toContain('aria-label="Registrar actividad"');
    expect(markup).toContain('href="/my-wod-results/new"');
    expect(markup).toContain('href="/exercise-results/new"');
    expect(markup).toContain("+ Registrar WOD");
    expect(markup).toContain("+ Registrar ejercicio");
  });

  it("summarizes the visible entries by kind", () => {
    const markup = renderView();

    expect(markup).toContain("<dt>Resultados</dt><dd>2</dd>");
    expect(markup).toMatch(/<dt>WODs<\/dt><dd><span[^>]*><\/span>1<\/dd>/);
    expect(markup).toMatch(/<dt>Ejercicios<\/dt><dd><span[^>]*><\/span>1<\/dd>/);
    expect(markup).toContain("Según los filtros activos");
    expect(renderView({ entries: [] })).not.toContain("<dt>Resultados</dt>");
    expect(
      renderView({ wodLoading: true, exerciseLoading: true, entries: [] }),
    ).not.toContain("<dt>Resultados</dt>");
  });

  it("paints entries as cards grouped by day with kind modifiers", () => {
    const markup = renderView();

    expect(markup).toContain("history-entry history-entry--wod");
    expect(markup).toContain("history-entry history-entry--exercise");
    expect(markup).toContain('class="history-day"');
    expect(markup).toContain("aria-labelledby=");
    // Dos días distintos: un encabezado por grupo.
    expect(markup.match(/class="history-day"/g)).toHaveLength(2);
  });

  it("groups entries of the same day under one heading", () => {
    const sameDay: HistoryViewProps["entries"] = [
      entries[0],
      {
        ...entries[1],
        result: {
          ...(entries[1].result as { id: number }),
          performedAt: "2026-01-10T18:00:00",
        },
      } as HistoryViewProps["entries"][number],
    ];

    expect(
      renderView({ entries: sameDay }).match(/class="history-day"/g),
    ).toHaveLength(1);
  });

  it("guides an empty history to registering a WOD or an exercise", () => {
    const markup = renderView({ entries: [] });

    expect(markup).toContain("Todavía no has registrado ningún resultado.");
    expect(markup).toContain(
      "Cada WOD y cada marca que registres aparecerá aquí, ordenada por día.",
    );
    expect(markup).toContain('class="history-empty"');
    expect(markup.match(/href="\/my-wod-results\/new"/g)).toHaveLength(2);
    expect(markup.match(/href="\/exercise-results\/new"/g)).toHaveLength(2);
  });
});
