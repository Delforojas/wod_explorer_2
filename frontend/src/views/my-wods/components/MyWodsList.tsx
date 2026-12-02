import { Link } from "react-router-dom";
import { useState } from "react";

import DeleteIconButton from "../../../components/DeleteIconButton";

import type { MyWodsViewProps } from "../MyWodsView.Types";

type MyWodsListProps = Pick<
  MyWodsViewProps,
  "wods" | "deletingId" | "onSelectWod" | "onEditWod" | "onDeleteWod"
>;

type WodSort = "default" | "name";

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
        <header className="wod-header">
          <p className="wod-eyebrow">MIS ENTRENAMIENTOS</p>

          <h1>Mis WODs</h1>

          <p className="wod-description">
            Consulta, crea y edita tus entrenamientos personales.
          </p>

          <p className="wod-count">{wods.length} entrenamientos personales</p>
        </header>

        <nav className="my-wods-navigation" aria-label="Acciones de mis WODs">
          <Link
            to="/my-wod-results"
            className="my-wods-nav-link my-wods-results-link"
          >
            Resultados
          </Link>

          <Link to="/create-wod" className="my-wods-nav-link my-wods-create">
            + Crear WOD
          </Link>
        </nav>

        {wods.length > 0 && (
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
        )}

        {wods.length === 0 ? (
          <p className="wod-empty my-wods-empty" role="status">
            Todavía no has creado ningún WOD.
          </p>
        ) : (
          <div className="my-wods-list">
            {visibleWods.map((wod) => (
              <article className="my-wod-row" key={wod.id}>
                <div className="my-wod-content">
                  <h2>{wod.name}</h2>

                  <div className="my-wod-meta">
                    <span>{wod.version.type}</span>

                    {wod.version.timeCapSeconds != null && (
                      <span>
                        {Math.floor(wod.version.timeCapSeconds / 60)} min
                      </span>
                    )}
                  </div>
                </div>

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
                    className="my-wods-action"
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
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default MyWodsList;
