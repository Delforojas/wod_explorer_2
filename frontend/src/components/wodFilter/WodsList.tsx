import { Link, useSearchParams } from "react-router-dom";
import { useMemo, useState } from "react";
import { useAuth } from "../../auth/useAuth";

import type { WodsViewProps } from "../../views/wods/WodsView.Types";
import type { WodAggregateResponse } from "../../types/Wod";
import {
  filterWods,
  getWodCategorySearchParams,
  hasActiveWodFilters,
  isWodCategory,
} from "../../views/wods/wodFilters";

type WodsListProps = Pick<WodsViewProps, "wods" | "onSelectWod">;

function formatWodType(type: WodAggregateResponse["version"]["type"]) {
  return type === "FOR_TIME" ? "For Time" : type === "AMRAP" ? "AMRAP" : "EMOM";
}

function pluralizeWod(count: number) {
  return `${count} WOD${count === 1 ? "" : "s"}`;
}

function pluralizeCharacterCount(count: number) {
  return count === 1 ? "1 carácter" : `${count} caracteres`;
}

function getWodCategoryBadge(category: WodAggregateResponse["category"]) {
  if (category === "HYBRID") {
    return { label: "HYBRID", tone: "hybrid" };
  }

  if (category === "CROSSTRAINING") {
    return { label: "CROSSTRAINING", tone: "crosstraining" };
  }

  return {
    label: category?.replaceAll("_", " ") || "SIN CATEGORÍA",
    tone: "neutral",
  };
}

const MAX_VISIBLE_MOVEMENTS = 3;

const categoryFilters = [
  { value: null, label: "Todos", tone: "all" },
  { value: "CROSSTRAINING", label: "Crosstraining", tone: "crosstraining" },
  { value: "HYBRID", label: "Hybrid", tone: "hybrid" },
] as const;

function getWodMovements(composition: WodAggregateResponse["composition"]) {
  const ordered = [...composition].sort((a, b) => a.position - b.position);

  return {
    visible: ordered.slice(0, MAX_VISIBLE_MOVEMENTS),
    hidden: Math.max(ordered.length - MAX_VISIBLE_MOVEMENTS, 0),
  };
}

function WodsList({ wods, onSelectWod }: WodsListProps) {
  const { isAuthenticated } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const categoryParam = searchParams.get("category");
  const category = isWodCategory(categoryParam) ? categoryParam : null;
  const hasActiveFilters = hasActiveWodFilters(search) || category !== null;

  const filteredWods = useMemo(
    () => filterWods(wods, search, category),
    [category, search, wods],
  );
  const sortedWods = useMemo(
    () =>
      [...filteredWods].sort((first, second) =>
        first.name.localeCompare(second.name, "es"),
      ),
    [filteredWods],
  );
  const categoryCounts = useMemo(
    () => ({
      all: wods.length,
      CROSSTRAINING: wods.filter((wod) => wod.category === "CROSSTRAINING")
        .length,
      HYBRID: wods.filter((wod) => wod.category === "HYBRID").length,
    }),
    [wods],
  );
  const hasFilteredResults = filteredWods.length > 0;
  const shouldShowSearchClear = hasActiveFilters && hasFilteredResults;
  const shouldShowEmptyClear =
    hasActiveFilters && wods.length > 0 && !hasFilteredResults;

  function clearFilters() {
    setSearch("");
    setSearchParams(getWodCategorySearchParams(searchParams, null));
  }

  function selectCategory(nextCategory: typeof category) {
    setSearchParams(getWodCategorySearchParams(searchParams, nextCategory));
  }

  return (
    <section className="wod-page wod-catalog-page">
      <div className="wod-container wod-catalog-container">
        {/* ENCABEZADO */}

        <header className="wod-catalog-header">
          <p className="wod-catalog-eyebrow">Catálogo de WODs</p>

          <h1>
            Encuentra tu próximo <span>WOD.</span>
          </h1>

          <p className="wod-catalog-subtitle">
            Elige uno, entrénalo y guarda tu resultado.
          </p>
        </header>

        {/* BUSCADOR Y FILTRO */}

        <div className="wod-catalog-toolbar">
          <div className="wod-catalog-search">
            <label className="wod-catalog-sr-only" htmlFor="wod-search-input">
              Buscar WODs
            </label>

            <div className="wod-catalog-search-control">
              <span className="wod-catalog-search-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                  <circle cx="11" cy="11" r="6" />
                  <path d="m16 16 4 4" />
                </svg>
              </span>

              <input
                id="wod-search-input"
                type="search"
                placeholder="Fran, Cindy, Murph…"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape" && search.length > 0) {
                    setSearch("");
                  }
                }}
                autoComplete="off"
              />

              {shouldShowSearchClear && (
                <button
                  type="button"
                  className="wod-catalog-search-clear"
                  aria-label="Limpiar búsqueda de WODs"
                  onClick={() => setSearch("")}
                >
                  <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
                    <path d="m7 7 10 10M17 7 7 17" />
                  </svg>
                </button>
              )}
            </div>

            {search.length > 0 && (
              <p className="wod-catalog-char-count">
                {pluralizeCharacterCount(search.length)}
              </p>
            )}
          </div>

          <div
            className="wod-filter"
            role="group"
            aria-label="Filtrar WODs por categoría"
          >
            {categoryFilters.map(({ value, label, tone }) => (
              <button
                className="wod-filter-option"
                key={label}
                type="button"
                aria-pressed={category === value}
                onClick={() => selectCategory(value)}
              >
                <span
                  className={`wod-filter-dot wod-filter-dot--${tone}`}
                  aria-hidden="true"
                />
                <span className="wod-filter-label">{label}</span>
                <span className="wod-filter-count">
                  {categoryCounts[value ?? "all"]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* CONTADOR */}

        <p className="wod-catalog-count" role="status" aria-live="polite">
          {hasActiveFilters
            ? `${filteredWods.length} de ${pluralizeWod(wods.length)}`
            : `${pluralizeWod(wods.length)} disponible${
                wods.length === 1 ? "" : "s"
              }`}
        </p>

        {/* LISTADO */}

        {filteredWods.length === 0 ? (
          <div className="wod-empty-state" role="status" aria-live="polite">
            <span className="wod-empty-state-icon" aria-hidden="true">
              ?
            </span>

            <h2>
              {wods.length === 0
                ? "No hay entrenamientos disponibles"
                : "No se encontraron WODs"}
            </h2>

            <p>
              {wods.length === 0
                ? "Ahora mismo no hay WODs disponibles en el catálogo."
                : "No hay entrenamientos que coincidan con los criterios seleccionados."}
            </p>

            {shouldShowEmptyClear && (
              <button
                type="button"
                className="wod-clear-filters"
                onClick={clearFilters}
              >
                Limpiar filtros
              </button>
            )}
          </div>
        ) : (
          <div className="wod-catalog-grid">
            {sortedWods.map((wod) => {
              const categoryBadge = getWodCategoryBadge(wod.category);
              const movements = getWodMovements(wod.composition);

              return (
                <article className="wod-catalog-card" key={wod.id}>
                  <div className="wod-catalog-card-top">
                    <span
                      className={`wod-category-badge wod-category-badge--${categoryBadge.tone} wod-catalog-category`}
                    >
                      {categoryBadge.label}
                    </span>

                    <span className="wod-catalog-type">
                      {formatWodType(wod.version.type)}
                    </span>
                  </div>

                  <h2 className="wod-catalog-card-name">{wod.name}</h2>

                  {wod.version.timeCapSeconds != null ? (
                    <p className="wod-catalog-card-detail">
                      {Math.floor(wod.version.timeCapSeconds / 60)} min
                    </p>
                  ) : (
                    wod.version.rounds != null && (
                      <p className="wod-catalog-card-detail">
                        {wod.version.rounds}{" "}
                        {wod.version.rounds === 1 ? "ronda" : "rondas"}
                      </p>
                    )
                  )}

                  {movements.visible.length > 0 && (
                    <ul
                      className="wod-catalog-movements"
                      aria-label={`Movimientos de ${wod.name}`}
                    >
                      {movements.visible.map((movement) => (
                        <li key={movement.id}>{movement.exerciseName}</li>
                      ))}
                      {movements.hidden > 0 && (
                        <li className="wod-catalog-movements-more">
                          +{movements.hidden}
                        </li>
                      )}
                    </ul>
                  )}

                  <div
                    className="wod-catalog-card-footer"
                    role="group"
                    aria-label={`Acciones para ${wod.name}`}
                  >
                    <button
                      className="wod-catalog-view"
                      type="button"
                      onClick={() => onSelectWod(wod.id)}
                      aria-label={`Ver WOD ${wod.name}`}
                    >
                      Ver WOD
                    </button>

                    {isAuthenticated && (
                      <Link
                        to={`/my-wod-results/new?wodId=${wod.id}`}
                        className="catalog-register-action wod-catalog-register"
                        aria-label={`Registrar resultado de ${wod.name}`}
                      >
                        <span
                          className="catalog-register-icon"
                          aria-hidden="true"
                        >
                          +
                        </span>
                        <span>Registrar</span>
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default WodsList;
