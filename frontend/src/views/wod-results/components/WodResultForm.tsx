import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, MutableRefObject } from "react";
import { Link } from "react-router-dom";

import type { WodAggregateResponse } from "../../../types/Wod";
import type {
  RegisterWodResultViewProps,
  WodResultFormValues,
} from "../RegisterWodResultView.Types";
import { formatReps, formatWodResultTime } from "../resultPresentation";

import WodResultSelected, {
  WodModalityBadge,
  WodTimeCap,
} from "./WodResultSelected";
import AmrapResultFields from "./AmrapResultFields";
import ForTimeResultFields from "./ForTimeResultFields";
import EmomResultFields from "./EmomResultFields";

type WodResultFormProps = Pick<
  RegisterWodResultViewProps,
  | "wods"
  | "selectedWod"
  | "values"
  | "saving"
  | "error"
  | "onChange"
  | "onSubmit"
>;

type DateMode = "today" | "yesterday" | "other";

/* Cuántos WODs de cada grupo se sugieren mientras no se escribe nada. */
const SUGGESTED_PER_GROUP = 4;

/* ==========================================
   FECHA (`datetime-local`: YYYY-MM-DDTHH:mm, hora local)
========================================== */

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

function toLocalDateTimeValue(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate(),
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function getTodayValue(): string {
  return toLocalDateTimeValue(new Date());
}

function getYesterdayValue(): string {
  const date = new Date();

  date.setDate(date.getDate() - 1);

  return toLocalDateTimeValue(date);
}

/* Si ya hay fecha al montar, se elige «Hoy»/«Ayer» cuando coincide el día. */
function getInitialDateMode(performedAt: string): DateMode {
  if (performedAt === "") {
    return "today";
  }

  const day = performedAt.slice(0, 10);

  if (day === getTodayValue().slice(0, 10)) {
    return "today";
  }

  if (day === getYesterdayValue().slice(0, 10)) {
    return "yesterday";
  }

  return "other";
}

function getDateHelp(mode: DateMode, performedAt: string): string {
  if (mode !== "other") {
    const day = mode === "today" ? "Hoy" : "Ayer";

    return performedAt === ""
      ? day
      : `${day}, a las ${performedAt.slice(11, 16)}`;
  }

  const date = new Date(performedAt);

  if (performedAt === "" || Number.isNaN(date.getTime())) {
    return "Elige el día y la hora";
  }

  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
    .format(date)
    .replace(".", "");
}

/* ==========================================
   RESUMEN «VAS A GUARDAR»
========================================== */

function formatRounds(count: number): string {
  return count === 1 ? "1 ronda" : `${count} rondas`;
}

function formatAmount(value: number): string {
  return value.toLocaleString("es-ES", { maximumFractionDigits: 2 });
}

/* `null` mientras falte algún dato de la modalidad. */
function getSummary(
  wod: WodAggregateResponse,
  values: WodResultFormValues,
): string | null {
  switch (wod.version.type) {
    case "FOR_TIME": {
      if (values.completed) {
        return values.timeSeconds === "" || Number(values.timeSeconds) <= 0
          ? null
          : `${wod.name} · ${formatWodResultTime(Number(values.timeSeconds))}`;
      }

      if (values.progressRounds === "") {
        return null;
      }

      const quantities: string[] = [];

      if (values.progressReps !== "") {
        quantities.push(formatReps(Number(values.progressReps)));
      }

      if (values.progressDistanceM !== "") {
        quantities.push(`${formatAmount(Number(values.progressDistanceM))} m`);
      }

      if (values.progressDurationSeconds !== "") {
        quantities.push(
          formatWodResultTime(Number(values.progressDurationSeconds)),
        );
      }

      const item = wod.composition.find(
        (candidate) => String(candidate.id) === values.progressItemId,
      );

      return [
        formatRounds(Number(values.progressRounds)),
        ...quantities.map((quantity) => `+ ${quantity}`),
        item ? `(${item.exerciseName})` : "",
      ]
        .filter(Boolean)
        .join(" ");
    }

    case "AMRAP":
      return values.amrapRounds === "" || values.amrapExtraReps === ""
        ? null
        : `${wod.name} · ${formatRounds(Number(values.amrapRounds))} + ${formatReps(
            Number(values.amrapExtraReps),
          )}`;

    case "EMOM":
      return values.completed ? "Completado" : "No completado";

    default:
      return null;
  }
}

/* ==========================================
   PASOS
========================================== */

interface StepTitleProps {
  id: string;
  number: number;
  children: string;
}

function StepTitle({ id, number, children }: StepTitleProps) {
  return (
    <h2 id={id} className="wr-step-title">
      <span className="wr-step-number" aria-hidden="true">
        {number}
      </span>
      {children}
    </h2>
  );
}

/* ==========================================
   SELECTOR DE WOD (combobox con la lista a la vista)
========================================== */

interface WodSelectorProps {
  wods: WodAggregateResponse[];
  /* WODs con varias versiones: solo ellos muestran «v2». */
  multiVersionIds: ReadonlySet<number>;
  /* Tras «Cambiar», el foco vuelve al buscador al montarse. */
  focusOnMountRef: MutableRefObject<boolean>;
  onSelect: (wod: WodAggregateResponse) => void;
}

function WodSelector({
  wods,
  multiVersionIds,
  focusOnMountRef,
  onSelect,
}: WodSelectorProps) {
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<Map<number, HTMLLIElement>>(new Map());

  const listboxId = useId();

  const query = search.trim().toLowerCase();
  const isSearching = query !== "";

  const matching = wods.filter((wod) => wod.name.toLowerCase().includes(query));

  const catalog = matching.filter((wod) => wod.origin === "GENERIC");
  const personal = matching.filter((wod) => wod.origin !== "GENERIC");

  /* Sin texto: unos pocos de cada grupo; escribiendo: todas las coincidencias. */
  const visible = isSearching
    ? [...catalog, ...personal]
    : [
        ...catalog.slice(0, SUGGESTED_PER_GROUP),
        ...personal.slice(0, SUGGESTED_PER_GROUP),
      ];

  useEffect(() => {
    if (focusOnMountRef.current) {
      focusOnMountRef.current = false;
      inputRef.current?.focus();
    }
  }, [focusOnMountRef]);

  useEffect(() => {
    if (activeIndex < 0) {
      return;
    }

    optionRefs.current.get(activeIndex)?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  function handleSearchChange(value: string) {
    setSearch(value);
    setActiveIndex(-1);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      setSearch("");
      setActiveIndex(-1);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      setActiveIndex((previous) => Math.min(previous + 1, visible.length - 1));
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      setActiveIndex((previous) => (previous <= 0 ? 0 : previous - 1));
    }

    if (event.key === "Enter" && activeIndex >= 0 && visible[activeIndex]) {
      event.preventDefault();

      onSelect(visible[activeIndex]);
    }
  }

  const listTitle = isSearching
    ? `${matching.length} ${matching.length === 1 ? "resultado" : "resultados"}`
    : "Sugeridos";

  return (
    <div className="wr-selector">
      <div className="wr-search">
        <svg
          className="wr-search-icon"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>

        <input
          ref={inputRef}
          id="result-wod"
          type="text"
          role="combobox"
          aria-label="Buscar WOD"
          aria-autocomplete="list"
          aria-expanded="true"
          aria-controls={listboxId}
          aria-activedescendant={
            activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined
          }
          className="wr-search-input"
          placeholder="Fran, Cindy, tu WOD…"
          value={search}
          autoComplete="off"
          onChange={(event) => handleSearchChange(event.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>

      <p className="wr-list-title">{listTitle}</p>

      <ul
        id={listboxId}
        className="wr-list"
        role="listbox"
        aria-label="WODs disponibles"
      >
        {visible.length === 0 ? (
          <li className="wr-list-empty">No se encontraron WODs</li>
        ) : (
          visible.map((wod, index) => {
            const previous = visible[index - 1];
            const startsGroup =
              index === 0 ||
              (previous.origin === "GENERIC") !== (wod.origin === "GENERIC");

            return [
              startsGroup ? (
                <li
                  key={`group-${wod.version.id}`}
                  className="wr-list-group"
                  role="presentation"
                >
                  {wod.origin === "GENERIC" ? "Del catálogo" : "Tus WODs"}
                </li>
              ) : null,
              <li
                key={wod.version.id}
                id={`${listboxId}-option-${index}`}
                role="option"
                aria-selected="false"
                className={`wr-option ${
                  activeIndex === index ? "wr-option-active" : ""
                }`}
                ref={(element) => {
                  if (element) {
                    optionRefs.current.set(index, element);
                  } else {
                    optionRefs.current.delete(index);
                  }
                }}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseDown={(event) => {
                  event.preventDefault();
                  onSelect(wod);
                }}
              >
                <span className="wr-option-name">
                  {wod.name}
                  {multiVersionIds.has(wod.id) && (
                    <span className="wr-option-version">
                      {" "}
                      v{wod.version.versionNumber}
                    </span>
                  )}
                </span>

                <WodModalityBadge type={wod.version.type} />

                <WodTimeCap timeCapSeconds={wod.version.timeCapSeconds} />
              </li>,
            ];
          })
        )}
      </ul>
    </div>
  );
}

/* ==========================================
   FORMULARIO
========================================== */

function WodResultForm({
  wods,
  selectedWod,
  values,
  saving,
  error,
  onChange,
  onSubmit,
}: WodResultFormProps) {
  // FECHA: «HOY» POR DEFECTO

  const [dateMode, setDateMode] = useState<DateMode>(() =>
    getInitialDateMode(values.performedAt),
  );
  const hasDefaultedDateRef = useRef(false);
  const focusSearchRef = useRef(false);

  /* La fecha inicial se calcula al cargar la aplicación: al entrar en la
     pantalla se refresca para que «Hoy» sea realmente ahora, ya que el campo
     queda oculto. Con una fecha de otro día no se toca. */
  useEffect(() => {
    if (hasDefaultedDateRef.current) {
      return;
    }

    hasDefaultedDateRef.current = true;

    if (values.performedAt === "" || dateMode === "today") {
      onChange("performedAt", getTodayValue());
    }
  }, [values.performedAt, dateMode, onChange]);

  function handleDateMode(mode: DateMode) {
    setDateMode(mode);

    if (mode === "today") {
      onChange("performedAt", getTodayValue());
    } else if (mode === "yesterday") {
      onChange("performedAt", getYesterdayValue());
    }
  }

  function handleChangeWod() {
    focusSearchRef.current = true;

    onChange("wodVersionId", "");
  }

  const versionCounts = new Map<number, number>();

  for (const wod of wods) {
    versionCounts.set(wod.id, (versionCounts.get(wod.id) ?? 0) + 1);
  }

  const multiVersionIds = new Set(
    [...versionCounts].filter(([, count]) => count > 1).map(([id]) => id),
  );

  const summary = selectedWod ? getSummary(selectedWod, values) : null;

  return (
    <form className="wr-form" onSubmit={onSubmit}>
      {/* PASO 1 · WOD */}

      <section className="wr-step" aria-labelledby="wr-step-wod">
        <StepTitle id="wr-step-wod" number={1}>
          WOD
        </StepTitle>

        {selectedWod ? (
          <WodResultSelected
            wod={selectedWod}
            showVersion={multiVersionIds.has(selectedWod.id)}
            onChangeWod={handleChangeWod}
          />
        ) : (
          <WodSelector
            wods={wods}
            multiVersionIds={multiVersionIds}
            focusOnMountRef={focusSearchRef}
            onSelect={(wod) => onChange("wodVersionId", String(wod.version.id))}
          />
        )}
      </section>

      {!selectedWod && (
        /* Solo una pista visual de los pasos que vienen. */
        <div className="wr-pending" aria-hidden="true">
          <div className="wr-pending-row">
            <span className="wr-step-number">2</span>
            Resultado
          </div>

          <div className="wr-pending-row">
            <span className="wr-step-number">3</span>
            Cuándo
          </div>

          <p className="wr-pending-hint">Elige un WOD para continuar</p>
        </div>
      )}

      {selectedWod && (
        <>
          {/* PASO 2 · RESULTADO (SEGÚN MODALIDAD) */}

          <section className="wr-step" aria-labelledby="wr-step-result">
            <StepTitle id="wr-step-result" number={2}>
              Resultado
            </StepTitle>

            {selectedWod.version.type === "AMRAP" && (
              <AmrapResultFields values={values} onChange={onChange} />
            )}

            {selectedWod.version.type === "FOR_TIME" && (
              <ForTimeResultFields
                selectedWod={selectedWod}
                values={values}
                onChange={onChange}
              />
            )}

            {selectedWod.version.type === "EMOM" && (
              <EmomResultFields values={values} onChange={onChange} />
            )}
          </section>

          {/* PASO 3 · CUÁNDO */}

          <section className="wr-step" aria-labelledby="wr-step-when">
            <StepTitle id="wr-step-when" number={3}>
              Cuándo
            </StepTitle>

            <div className="wod-filter" role="group" aria-label="Fecha">
              {(
                [
                  ["today", "Hoy"],
                  ["yesterday", "Ayer"],
                  ["other", "Otra fecha"],
                ] as const
              ).map(([mode, label]) => (
                <button
                  className="wod-filter-option"
                  key={mode}
                  type="button"
                  aria-pressed={dateMode === mode}
                  onClick={() => handleDateMode(mode)}
                >
                  <span className="wod-filter-label">{label}</span>
                </button>
              ))}
            </div>

            {dateMode === "other" && (
              <div className="wr-date-input">
                <label htmlFor="result-date">Fecha y hora</label>

                <input
                  id="result-date"
                  type="datetime-local"
                  value={values.performedAt}
                  onChange={(event) =>
                    onChange("performedAt", event.target.value)
                  }
                  required
                />
              </div>
            )}

            <p className="wr-date-help">
              {getDateHelp(dateMode, values.performedAt)}
            </p>
          </section>

          {/* RESUMEN */}

          <div className="wr-summary">
            <p className="wr-summary-label">Vas a guardar</p>

            <p className="wr-summary-value">
              {summary ?? "Completa el resultado"}
            </p>
          </div>
        </>
      )}

      {/* ERROR */}

      {error && (
        <p className="wr-alert" role="alert">
          {error}
        </p>
      )}

      {/* ACCIONES */}

      {selectedWod && (
        <div className="wr-actions">
          <button type="submit" className="wr-submit" disabled={saving}>
            {saving ? "Guardando…" : "Guardar resultado"}
          </button>

          <Link to="/history" className="wr-cancel">
            Cancelar
          </Link>
        </div>
      )}
    </form>
  );
}

export default WodResultForm;
