import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import DeleteIconButton from "../../components/DeleteIconButton";
import { ProgressHeader } from "../../components/layout/NavigationLinks";
import type { HistoryEntry, HistoryViewProps } from "./HistoryView.Types";
import {
  formatExerciseResultDate,
  formatWodOrigin,
  formatWodType,
  getExerciseResultLines,
  getWodResultLines,
  isHistoryDateRangeInvalid,
} from "./historyPresentation";

// Agrupación y formato de presentación (solo para pintar; no altera `entries`).

interface HistoryDayGroup {
  key: string;
  label: string;
  entries: HistoryEntry[];
}

function getLocalDayKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function getDayLabel(date: Date, now: Date): string {
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  if (getLocalDayKey(date) === getLocalDayKey(now)) {
    return "Hoy";
  }

  if (getLocalDayKey(date) === getLocalDayKey(yesterday)) {
    return "Ayer";
  }

  const label = new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);

  return label.charAt(0).toLocaleUpperCase("es-ES") + label.slice(1);
}

// Respeta el orden recibido: cada día aparece en la posición de su primera entrada.
function groupEntriesByDay(entries: HistoryEntry[]): HistoryDayGroup[] {
  const now = new Date();
  const groups = new Map<string, HistoryDayGroup>();

  for (const entry of entries) {
    const date = new Date(entry.result.performedAt);
    const key = getLocalDayKey(date);
    const group = groups.get(key);

    if (group) {
      group.entries.push(entry);
    } else {
      groups.set(key, {
        key,
        label: getDayLabel(date, now),
        entries: [entry],
      });
    }
  }

  return [...groups.values()];
}

function formatEntryTime(date: string): string {
  return new Intl.DateTimeFormat("es-ES", { timeStyle: "short" }).format(
    new Date(date),
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function HistoryView({
  entries,
  mode,
  filters,
  appliedFilters,
  dateFiltersOpen,
  dateFiltersMounted,
  wodLoading,
  exerciseLoading,
  wodError,
  exerciseError,
  deletingEntryKey,
  deleteError,
  onDeleteEntry,
  onFilterChange,
  onModeChange,
  onToggleDateFilters,
  onDateFiltersAnimationEnd,
  onApplyFilters,
  onClearFilters,
  onRetryWods,
  onRetryExercises,
}: HistoryViewProps) {
  const dateFilterFromRef = useRef<HTMLInputElement>(null);
  const dateFilterToggleRef = useRef<HTMLButtonElement>(null);
  const dateFiltersWasOpenRef = useRef(false);
  const loading = wodLoading && exerciseLoading && entries.length === 0;
  const hasSourceError = wodError !== null || exerciseError !== null;
  const hasCompleteFailure = wodError !== null && exerciseError !== null;
  const invalidDateRange = isHistoryDateRangeInvalid(filters);
  const hasActiveDateFilter = Boolean(appliedFilters.from || appliedFilters.to);
  const dayGroups = groupEntriesByDay(entries);
  const wodCount = entries.filter((entry) => entry.kind === "WOD").length;
  const exerciseCount = entries.length - wodCount;
  const dateFilterChipLabel = appliedFilters.from && appliedFilters.to
    ? `${appliedFilters.from} - ${appliedFilters.to}`
    : appliedFilters.from
      ? `Desde ${appliedFilters.from}`
      : `Hasta ${appliedFilters.to}`;

  useEffect(() => {
    if (dateFiltersOpen) {
      dateFiltersWasOpenRef.current = true;
      dateFilterFromRef.current?.focus();
    } else if (dateFiltersWasOpenRef.current) {
      dateFilterToggleRef.current?.focus();
      dateFiltersWasOpenRef.current = false;
    }
  }, [dateFiltersOpen]);

  return (
    <section className="exercise-results-page history-page">
      <div className="exercise-results-container history-container">
        <ProgressHeader description="Todo lo que has entrenado, día a día." />

        {!loading && entries.length > 0 && (
          <div className="history-summary">
            <dl className="history-stats">
              <div className="history-stat">
                <dt>Resultados</dt>
                <dd>{entries.length}</dd>
              </div>

              <div className="history-stat">
                <dt>WODs</dt>
                <dd>
                  <span
                    className="history-dot history-dot--wod"
                    aria-hidden="true"
                  />
                  {wodCount}
                </dd>
              </div>

              <div className="history-stat">
                <dt>Ejercicios</dt>
                <dd>
                  <span
                    className="history-dot history-dot--exercise"
                    aria-hidden="true"
                  />
                  {exerciseCount}
                </dd>
              </div>
            </dl>

            <p className="history-stats-note">Según los filtros activos</p>
          </div>
        )}

        <div className="history-toolbar">
          <div
            className="exercise-results-mode-toggle"
            role="group"
            aria-label="Tipo de actividad"
          >
            {(
              [
                ["ALL", "Todos"],
                ["WODS", "WODs"],
                ["EXERCISES", "Ejercicios"],
              ] as const
            ).map(([value, label]) => (
              <button
                className="exercise-results-mode-button"
                key={value}
                type="button"
                aria-pressed={mode === value}
                onClick={() => onModeChange(value)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="history-date-summary">
            <div className="history-date-summary-main">
              <div className="history-date-summary-label">
                <CalendarIcon />
                <span>
                  {hasActiveDateFilter ? "Filtro de fechas activo" : "Todas las fechas"}
                </span>
              </div>
              {hasActiveDateFilter && (
                <span className="history-date-chip">
                  <span>{dateFilterChipLabel}</span>
                  <button
                    type="button"
                    className="history-date-chip-remove"
                    aria-label="Eliminar filtro de fechas"
                    onClick={onClearFilters}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <path d="M7 7l10 10M17 7L7 17" />
                    </svg>
                  </button>
                </span>
              )}
            </div>
            <button
              className="history-date-toggle"
              type="button"
              aria-controls="history-date-filters"
              aria-expanded={dateFiltersOpen}
              ref={dateFilterToggleRef}
              onClick={onToggleDateFilters}
            >
              <svg
                className="history-date-filter-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M4 5h16M7 12h10M10 19h4" />
              </svg>
              <span>{dateFiltersOpen ? "Ocultar filtros" : "Filtrar por fecha"}</span>
              <svg
                className={dateFiltersOpen ? "history-date-chevron is-open" : "history-date-chevron"}
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
        </div>

        {dateFiltersMounted && (
          <form
            id="history-date-filters"
            className={`history-filters ${
              dateFiltersOpen
                ? "history-filters-open"
                : "history-filters-closing"
            }`}
            aria-hidden={!dateFiltersOpen}
            aria-label="Filtrar historial por fecha"
            onAnimationEnd={(event) => {
              if (event.animationName === "history-date-filters-out") {
                onDateFiltersAnimationEnd();
              }
            }}
            onSubmit={(event) => {
              event.preventDefault();
              if (!invalidDateRange) {
                onApplyFilters();
              }
            }}
          >
            <div className="history-filter-field">
              <label htmlFor="history-from">Desde</label>
              <input
                id="history-from"
                ref={dateFilterFromRef}
                type="date"
                tabIndex={dateFiltersOpen ? 0 : -1}
                value={filters.from}
                max={filters.to || undefined}
                aria-invalid={invalidDateRange}
                aria-describedby={
                  invalidDateRange ? "history-date-error" : undefined
                }
                onChange={(event) => onFilterChange("from", event.target.value)}
              />
            </div>

            <div className="history-filter-field">
              <label htmlFor="history-to">Hasta</label>
              <input
                id="history-to"
                type="date"
                tabIndex={dateFiltersOpen ? 0 : -1}
                value={filters.to}
                min={filters.from || undefined}
                aria-invalid={invalidDateRange}
                aria-describedby={
                  invalidDateRange ? "history-date-error" : undefined
                }
                onChange={(event) => onFilterChange("to", event.target.value)}
              />
            </div>

            {invalidDateRange && (
              <p
                id="history-date-error"
                className="history-filter-error"
                role="alert"
              >
                La fecha Desde no puede ser posterior a Hasta.
              </p>
            )}

            <div className="history-filter-actions">
              <button
                type="submit"
                className="history-filter-submit"
                disabled={invalidDateRange}
                tabIndex={dateFiltersOpen ? 0 : -1}
              >
                Aplicar
              </button>
              <button
                type="button"
                className="history-filter-clear"
                onClick={onClearFilters}
                tabIndex={dateFiltersOpen ? 0 : -1}
              >
                Limpiar
              </button>
            </div>
          </form>
        )}

        {wodError && (
          <div className="history-source-error" role="alert">
            <p>No se pudieron cargar los resultados de WOD.</p>
            <button type="button" onClick={onRetryWods}>
              Reintentar WODs
            </button>
          </div>
        )}

        {exerciseError && (
          <div className="history-source-error" role="alert">
            <p>No se pudieron cargar los resultados de ejercicios.</p>
            <button type="button" onClick={onRetryExercises}>
              Reintentar ejercicios
            </button>
          </div>
        )}

        {deleteError && (
          <p className="history-delete-error" role="alert">
            {deleteError}
          </p>
        )}

        {loading ? (
          <p className="ui-loading" role="status">
            Cargando historial...
          </p>
        ) : hasCompleteFailure ? (
          <p className="ui-error" role="alert">
            No se pudo cargar ninguna actividad del historial. Reintenta cada
            fuente.
          </p>
        ) : entries.length === 0 ? (
          hasSourceError ? (
            <p className="ui-empty">No hay datos disponibles para mostrar.</p>
          ) : (
            <div className="history-empty">
              <span className="history-empty-icon" aria-hidden="true">
                <CalendarIcon />
              </span>

              <p className="history-empty-title">
                Todavía no has registrado ningún resultado.
              </p>

              <p className="history-empty-text">
                Cada WOD y cada marca que registres aparecerá aquí, ordenada
                por día.
              </p>

              <div className="history-empty-actions">
                <Link
                  to="/my-wod-results/new"
                  className="history-action history-action--primary"
                >
                  + Registrar WOD
                </Link>
                <Link to="/exercise-results/new" className="history-action">
                  + Registrar ejercicio
                </Link>
              </div>
            </div>
          )
        ) : (
          <div className="history-timeline">
            {dayGroups.map((group) => (
              <section
                className="history-group"
                key={group.key}
                aria-labelledby={`history-day-${group.key}`}
              >
                <h3 className="history-day" id={`history-day-${group.key}`}>
                  {group.label}
                  <span className="history-day-count">
                    {" "}
                    · {group.entries.length}
                  </span>
                </h3>

                <div className="history-list">
                  {group.entries.map((entry) => {
                    const fullDate = formatExerciseResultDate(
                      entry.result.performedAt,
                    );
                    const entryKey = `${entry.kind}-${entry.result.id}`;
                    const entryName =
                      entry.kind === "WOD"
                        ? entry.result.wodName
                        : entry.result.exerciseName;
                    const time = (
                      <footer className="history-entry-footer">
                        <p className="history-entry-time" title={fullDate}>
                          <ClockIcon />
                          <span className="history-sr-only">{fullDate}</span>
                          <span aria-hidden="true">
                            {formatEntryTime(entry.result.performedAt)}
                          </span>
                        </p>
                        <DeleteIconButton
                          label={`Eliminar resultado de ${entryName}`}
                          deleting={deletingEntryKey === entryKey}
                          onClick={() => onDeleteEntry(entry)}
                        />
                      </footer>
                    );

                    return entry.kind === "WOD" ? (
                      <article
                        className="history-entry history-entry--wod"
                        key={`${entry.kind}-${entry.result.id}`}
                      >
                        <header>
                          <div className="history-entry-heading">
                            <span className="history-entry-kind">WOD</span>
                            <h2>{entry.result.wodName}</h2>
                          </div>
                          <div className="history-result-badges">
                            <span className="resource-meta">
                              {formatWodType(entry.result.type)}
                            </span>
                            <span className="resource-meta">
                              {formatWodOrigin(entry.result.origin)}
                            </span>
                          </div>
                        </header>
                        <div className="history-result-value">
                          {getWodResultLines(entry.result).map((line, index) => (
                            <p
                              className={index === 0 ? "result-value" : "resource-meta"}
                              key={`${line}-${index}`}
                            >
                              {line}
                            </p>
                          ))}
                        </div>
                        {time}
                      </article>
                    ) : (
                      <article
                        className="history-entry history-entry--exercise"
                        key={`${entry.kind}-${entry.result.id}`}
                      >
                        <header>
                          <div className="history-entry-heading">
                            <span className="history-entry-kind">Ejercicio</span>
                            <h2>{entry.result.exerciseName}</h2>
                          </div>
                        </header>
                        <div className="history-result-value">
                          {getExerciseResultLines(entry.result).map((line, index) => (
                            <p
                              className={index === 0 ? "result-value" : "resource-meta"}
                              key={`${line}-${index}`}
                            >
                              {line}
                            </p>
                          ))}
                        </div>
                        {time}
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default HistoryView;
