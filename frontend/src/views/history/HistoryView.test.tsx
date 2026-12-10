// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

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

function renderView(overrides: Partial<HistoryViewProps> = {}, pathname = "/history"): string {
  const props: HistoryViewProps = {
    entries,
    modeCounts: { ALL: 2, WODS: 1, EXERCISES: 1 },
    personalBestKeys: new Set<string>(),
    mode: "ALL",
    filters: { from: "", to: "" },
    appliedFilters: { from: "", to: "" },
    dateFiltersOpen: false,
    dateFiltersMounted: false,
    wodLoading: false,
    exerciseLoading: false,
    wodError: null,
    exerciseError: null,
    deletingEntryKey: null,
    deleteError: null,
    onDeleteEntry: () => undefined,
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
    <MemoryRouter initialEntries={[pathname]}>
      <HistoryView {...props} />
    </MemoryRouter>,
  );
}

afterEach(cleanup);

describe("history view", () => {
  it("renders mixed WOD and exercise entries with explicit types", () => {
    const markup = renderView();

    expect(markup).toContain('class="exercise-results-page history-page"');
    expect(markup).toContain('class="exercise-results-container history-container"');
    expect(markup).toContain('class="progress-eyebrow"');
    expect(markup).toContain('class="progress-description"');
    // El control segmentado del filtro se sustituyó por las píldoras comunes
    // de filtros (#281).
    expect(markup).toContain('class="wod-filter"');
    expect(markup).toContain('class="wod-filter-option"');
    expect(markup).not.toContain("exercise-results-mode-toggle");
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

  it("uses the common Progreso header with the Diario tab active", () => {
    const markup = renderView();

    expect(markup).toContain("<h1>Tu <span>progreso.</span></h1>");
    expect(markup).toContain("Todo lo que has entrenado, día a día.");
    expect(markup).toContain("+ Registrar");
    expect(markup).toContain('aria-label="Secciones de Progreso"');
    expect(markup).toMatch(
      /<a(?=[^>]*href="\/history")(?=[^>]*aria-current="page")[^>]*>/,
    );
    expect(markup.match(/aria-current="page"/g)).toHaveLength(1);
    expect(markup).toContain('href="/my-exercise-results"');
    expect(markup).toContain('href="/personal-bests"');
    expect(markup).toContain(">Diario</span>");
    expect(markup).toContain(">Récords</span>");
    expect(markup).toContain(">Benchmarks</span>");
  });

  it("shows the shared short date footer on every card", () => {
    const markup = renderView();

    expect(markup.match(/<time class="progress-date"/g)).toHaveLength(2);
    expect(markup).toContain('dateTime="2026-01-10T10:00:00"');
    expect(markup).toContain('dateTime="2026-01-09T10:00:00"');
    expect(markup).toMatch(/<time class="progress-date"[^>]*title="[^"]+"/);
    expect(markup).toContain("10 ene · 10:00");
    expect(markup).toContain("9 ene · 10:00");
    expect(markup).not.toContain("history-entry-time");
  });

  it("marks the current records with the PR badge and amber card", () => {
    const markup = renderView({
      personalBestKeys: new Set(["WOD-1", "EXERCISE-4"]),
    });

    expect(markup.match(/aria-label="Récord personal"/g)).toHaveLength(2);
    expect(markup.match(/>PR<\/span>/g)).toHaveLength(2);
    expect(markup).toContain("history-entry history-entry--wod history-entry--pr");
    expect(markup).toContain(
      "history-entry history-entry--exercise history-entry--pr",
    );
  });

  it("marks only the cards whose key is a current record", () => {
    const markup = renderView({ personalBestKeys: new Set(["EXERCISE-4"]) });

    expect(markup.match(/aria-label="Récord personal"/g)).toHaveLength(1);
    expect(markup).toContain(
      "history-entry history-entry--exercise history-entry--pr",
    );
    expect(markup).not.toContain("history-entry--wod history-entry--pr");
    expect(markup).toContain('class="history-entry history-entry--wod"');
  });

  it("shows no PR badge without records", () => {
    const markup = renderView();

    expect(markup).not.toContain("Récord personal");
    expect(markup).not.toContain("history-entry--pr");
  });

  it("filters by type with the shared pills, colored dots and counters", () => {
    const markup = renderView({
      modeCounts: { ALL: 7, WODS: 3, EXERCISES: 4 },
    });

    expect(markup).toContain('aria-label="Tipo de actividad"');
    expect(markup).toContain("wod-filter-dot wod-filter-dot--all");
    expect(markup).toContain("wod-filter-dot wod-filter-dot--wod");
    expect(markup).toContain("wod-filter-dot wod-filter-dot--exercise");
    expect(markup).toContain('<span class="wod-filter-label">Todos</span>');
    expect(markup).toContain('<span class="wod-filter-count">7</span>');
    expect(markup).toContain('<span class="wod-filter-count">3</span>');
    expect(markup).toContain('<span class="wod-filter-count">4</span>');
    expect(markup.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(renderView({ mode: "WODS" })).toMatch(
      /aria-pressed="true"[^>]*><span[^>]*wod-filter-dot--wod/,
    );
  });

  it("does not repeat the count in a separate summary", () => {
    const markup = renderView();

    expect(markup).not.toContain("history-stats");
    expect(markup).not.toContain("<dt>Resultados</dt>");
    expect(markup).not.toContain("Según los filtros activos");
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
    expect(markup).toContain('href="/my-wod-results/new"');
    expect(markup).toContain('href="/exercise-results/new"');
  });

  it("paints a delete button per entry with a descriptive label", () => {
    const markup = renderView();

    expect(markup).toContain('aria-label="Eliminar resultado de Fran"');
    expect(markup).toContain('aria-label="Eliminar resultado de Back Squat"');
    expect(markup.match(/delete-icon-button/g)).toHaveLength(2);
    expect(markup).toContain('class="history-entry-footer"');
  });

  it("disables only the entry being deleted", () => {
    const markup = renderView({ deletingEntryKey: "WOD-1" });

    expect(markup).toContain('aria-label="Eliminando..."');
    expect(markup.match(/aria-busy="true"/g)).toHaveLength(1);
    expect(markup).toContain('aria-label="Eliminar resultado de Back Squat"');
  });

  it("shows the delete error as an alert without hiding the entries", () => {
    const markup = renderView({
      deleteError: "No se pudo eliminar el resultado. Inténtalo de nuevo.",
    });

    expect(markup).toContain('role="alert"');
    expect(markup).toContain(
      "No se pudo eliminar el resultado. Inténtalo de nuevo.",
    );
    expect(markup).toContain("Fran");
    expect(markup).toContain("Back Squat");
  });

  it("calls onDeleteEntry with the entry when the trash is pressed", () => {
    const onDeleteEntry = vi.fn();

    render(
      <MemoryRouter initialEntries={["/history"]}>
        <HistoryView
          entries={entries}
          modeCounts={{ ALL: 2, WODS: 1, EXERCISES: 1 }}
          personalBestKeys={new Set<string>()}
          mode="ALL"
          filters={{ from: "", to: "" }}
          appliedFilters={{ from: "", to: "" }}
          dateFiltersOpen={false}
          dateFiltersMounted={false}
          wodLoading={false}
          exerciseLoading={false}
          wodError={null}
          exerciseError={null}
          deletingEntryKey={null}
          deleteError={null}
          onDeleteEntry={onDeleteEntry}
          onFilterChange={() => undefined}
          onModeChange={() => undefined}
          onToggleDateFilters={() => undefined}
          onDateFiltersAnimationEnd={() => undefined}
          onApplyFilters={() => undefined}
          onClearFilters={() => undefined}
          onRetryWods={() => undefined}
          onRetryExercises={() => undefined}
        />
      </MemoryRouter>,
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Eliminar resultado de Fran" }),
    );

    expect(onDeleteEntry).toHaveBeenCalledWith(entries[0]);
  });

  it("opens the + Registrar menu with both options and closes it with Escape", () => {
    render(
      <MemoryRouter initialEntries={["/history"]}>
        <HistoryView
          entries={entries}
          modeCounts={{ ALL: 2, WODS: 1, EXERCISES: 1 }}
          personalBestKeys={new Set<string>()}
          mode="ALL"
          filters={{ from: "", to: "" }}
          appliedFilters={{ from: "", to: "" }}
          dateFiltersOpen={false}
          dateFiltersMounted={false}
          wodLoading={false}
          exerciseLoading={false}
          wodError={null}
          exerciseError={null}
          deletingEntryKey={null}
          deleteError={null}
          onDeleteEntry={() => undefined}
          onFilterChange={() => undefined}
          onModeChange={() => undefined}
          onToggleDateFilters={() => undefined}
          onDateFiltersAnimationEnd={() => undefined}
          onApplyFilters={() => undefined}
          onClearFilters={() => undefined}
          onRetryWods={() => undefined}
          onRetryExercises={() => undefined}
        />
      </MemoryRouter>,
    );

    const trigger = screen.getByRole("button", { name: "+ Registrar" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("Resultado de WOD")).toBeNull();

    fireEvent.click(trigger);

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(
      screen.getByText("Resultado de WOD").getAttribute("href"),
    ).toBe("/my-wod-results/new");
    expect(
      screen.getByText("Marca de ejercicio").getAttribute("href"),
    ).toBe("/exercise-results/new");
    expect(document.activeElement).toBe(screen.getByText("Resultado de WOD"));

    fireEvent.keyDown(document, { key: "Escape" });

    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("Resultado de WOD")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});
