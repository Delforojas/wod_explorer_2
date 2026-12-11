import { Link } from "react-router-dom";
import { useState } from "react";

import DeleteIconButton from "../../../components/DeleteIconButton";

import type { MyWodsViewProps } from "../MyWodsView.Types";

type MyWodsListProps = Pick<
  MyWodsViewProps,
  "wods" | "deletingId" | "onSelectWod" | "onEditWod" | "onDeleteWod"
>;

type WodSort = "default" | "name";

// Etiquetas de presentación; un tipo no previsto se muestra tal cual.
const wodTypeInfo: Record<string, { label: string; tone: string }> = {
  FOR_TIME: { label: "For Time", tone: "for-time" },
  AMRAP: { label: "AMRAP", tone: "amrap" },
  EMOM: { label: "EMOM", tone: "emom" },
};

const emptySteps = [
  "Crea tu WOD",
  "Entrénalo",
  "Registra tu resultado",
] as const;

function StopwatchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l2.5 2M9.5 2.5h5M12 2.5V5" />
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

function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M8 4h8v5a4 4 0 0 1-8 0V4ZM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function MyWodsList({
  wods,
  deletingId,
  onSelectWod,
  onEditWod,
  onDeleteWod,
}: MyWodsListProps) {
  const [sort, setSort] = useState<WodSort>("default");
  const visibleWods =
    sort === "name"
      ? [...wods].sort((firstWod, secondWod) =>
          firstWod.name.localeCompare(secondWod.name, "es", {
            sensitivity: "base",
          }),
        )
      : wods;

  return (
    <section className="wod-page my-wods-page">
      <div className="wod-container">
        <div className="my-wods-top">
          <header className="my-wods-header">
            <p className="my-wods-eyebrow">MIS ENTRENAMIENTOS</p>

            <h1>
              Mis <span>WODs</span>
            </h1>

            <p className="my-wods-subtitle">
              Diseña tus propios entrenamientos, repítelos cuando quieras y
              registra cada resultado.
            </p>

            <p className="my-wods-stat">
              <StopwatchIcon />
              {wods.length} entrenamientos personales
            </p>
          </header>

          {wods.length > 0 && (
            <nav
              className="my-wods-navigation"
              aria-label="Acciones de mis WODs"
            >
              <Link
                to="/my-wod-results"
                className="my-wods-nav-link my-wods-results-link"
              >
                <TrophyIcon />
                Resultados
              </Link>

              <Link
                to="/create-wod"
                className="my-wods-nav-link my-wods-create"
              >
                <PlusIcon />
                Crear WOD
              </Link>
            </nav>
          )}
        </div>

        {wods.length === 0 ? (
          <div className="my-wods-empty">
            <span className="my-wods-empty-icon" aria-hidden="true">
              <StopwatchIcon />
            </span>

            <p className="my-wods-empty-title" role="status">
              Todavía no has creado ningún WOD.
            </p>

            <p className="my-wods-empty-text">
              Crea tu primer entrenamiento For Time, AMRAP o EMOM con tus
              ejercicios y tiempos. Después podrás registrar tus resultados y
              ver cómo progresas.
            </p>

            <ol className="my-wods-steps">
              {emptySteps.map((step, index) => (
                <li key={step}>
                  <span className="my-wods-step-number" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <Link
              to="/create-wod"
              className="my-wods-nav-link my-wods-create my-wods-empty-cta"
            >
              <PlusIcon />
              Crear mi primer WOD
            </Link>

            <Link to="/wods" className="my-wods-empty-link">
              o inspírate en Explorar WODs →
            </Link>
          </div>
        ) : (
          <>
            <div className="my-wods-toolbar">
              <p className="my-wods-toolbar-title">Tus WODs</p>

              <div className="my-wods-sort">
                <label htmlFor="my-wods-sort">Ordenar por</label>
                <select
                  id="my-wods-sort"
                  value={sort}
                  onChange={(event) =>
                    setSort(event.target.value === "name" ? "name" : "default")
                  }
                >
                  <option value="default">Orden habitual</option>
                  <option value="name">Nombre (A-Z)</option>
                </select>
              </div>
            </div>

            <div className="my-wods-list">
              {visibleWods.map((wod) => {
                const type = wodTypeInfo[wod.version.type] ?? {
                  label: wod.version.type,
                  tone: "other",
                };

                return (
                  <article className="my-wod-row my-wods-card" key={wod.id}>
                    <div className="my-wods-card-top">
                      <span
                        className={`my-wods-type my-wods-type--${type.tone}`}
                      >
                        <span className="my-wods-dot" aria-hidden="true" />
                        {type.label}
                      </span>

                      {wod.version.timeCapSeconds != null && (
                        <span className="my-wods-chip">
                          <ClockIcon />
                          {Math.floor(wod.version.timeCapSeconds / 60)} min
                        </span>
                      )}
                    </div>

                    <h2 className="my-wods-card-name">{wod.name}</h2>

                    <div
                      className="my-wods-actions"
                      role="group"
                      aria-label={`Acciones para ${wod.name}`}
                    >
                      <button
                        className="my-wods-action my-wods-view-action"
                        type="button"
                        onClick={() => onSelectWod(wod.id)}
                        aria-label={`Ver WOD ${wod.name}`}
                      >
                        Ver WOD
                      </button>

                      <button
                        className="my-wods-action my-wods-edit-action"
                        type="button"
                        onClick={() => onEditWod(wod)}
                        aria-label={`Editar ${wod.name}`}
                      >
                        Editar
                      </button>

                      <DeleteIconButton
                        label={`Eliminar ${wod.name}`}
                        deleting={deletingId === wod.id}
                        onClick={() => onDeleteWod(wod.id)}
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default MyWodsList;
