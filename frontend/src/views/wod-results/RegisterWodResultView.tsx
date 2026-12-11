import { Link } from "react-router-dom";

import type { RegisterWodResultViewProps } from "./RegisterWodResultView.Types";

import WodResultForm from "./components/WodResultForm";

function RegisterWodResultView(props: RegisterWodResultViewProps) {
  const { wods, loading, error } = props;

  return (
    <section className="wr-page">
      <div className="wr-container">
        {/* VOLVER */}

        <Link className="wr-back" to="/history">
          <span aria-hidden="true">‹</span> Progreso
        </Link>

        {/* ENCABEZADO */}

        <header className="wr-header">
          <p className="wr-eyebrow">Nuevo resultado</p>

          <h1>
            ¿Qué WOD has hecho <span>hoy?</span>
          </h1>
        </header>

        {/* CONTENIDO */}

        {loading ? (
          <p className="wr-status" role="status">
            Cargando entrenamientos...
          </p>
        ) : wods.length === 0 ? (
          <>
            {error && (
              <p className="wr-alert" role="alert">
                {error}
              </p>
            )}

            <div className="wr-empty">
              <h2>Empieza creando tu primer WOD</h2>

              <p>
                No hay WODs disponibles para registrar resultados en este
                momento.
              </p>

              <Link to="/create-wod" className="wr-empty-create">
                + Crear WOD
              </Link>

              <Link to="/wods" className="wr-empty-explore">
                Explorar WODs
              </Link>
            </div>
          </>
        ) : (
          <WodResultForm {...props} />
        )}
      </div>
    </section>
  );
}

export default RegisterWodResultView;
