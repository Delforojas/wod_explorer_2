import { Link } from "react-router-dom";

import {
  formatWodResultDate,
  formatWodType,
  getWodResultLines,
} from "../wod-results/resultPresentation";
import type { HomeViewProps } from "./HomeView.Types";
import GuestLandingView from "./GuestLandingView";
import { getHomeDisplayName } from "./homePresentation";

function HomeView({
  isAuthenticated,
  username,
  activityStatus,
  activityResults,
  activityError,
  onRetry,
  featuredStatus,
  featuredWods,
  featuredError,
  onRetryFeatured,
}: HomeViewProps) {
  if (isAuthenticated) {
    return (
      <section className="home-page home-dashboard-page">
        <div className="home-dashboard">
          <header className="home-dashboard-hero">
            <div className="home-dashboard-hero-copy">
              <p className="home-eyebrow">TU ESPACIO DE ENTRENAMIENTO</p>
              <h1>
                Hola, <span>{getHomeDisplayName(username)}</span>
              </h1>
              <p className="home-description">
                Continúa donde lo dejaste y registra cada sesión para ver tu
                progreso.
              </p>
            </div>

            <div className="home-dashboard-mark" aria-hidden="true">
              <div>
                <span>WE</span>
              </div>
              <small>ENTRENA / REGISTRA / SUPÉRATE</small>
            </div>

            <div className="home-dashboard-hero-actions">
              <Link
                className="home-dashboard-primary"
                to="/my-wod-results/new"
              >
                Registrar resultado de WOD <span aria-hidden="true">→</span>
              </Link>
              <Link
                className="home-dashboard-secondary"
                to="/exercise-results/new"
              >
                Registrar resultado de ejercicio
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </header>

          <section
            className="home-dashboard-actions"
            aria-labelledby="home-quick-actions-title"
          >
            <header className="home-dashboard-section-header">
              <div>
                <p className="home-dashboard-label">ACCESOS RÁPIDOS</p>
                <h2 id="home-quick-actions-title">Tu siguiente movimiento</h2>
              </div>
            </header>

            <nav
              className="home-dashboard-actions-grid"
              aria-label="Acciones de entrenamiento"
            >
              <Link className="home-dashboard-action" to="/my-wods">
                <span>
                  <strong>Mis WODs</strong>
                  <small>Revisa tus entrenamientos personales</small>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                className="home-dashboard-action"
                to="/my-exercise-results"
              >
                <span>
                  <strong>Benchmarks</strong>
                  <small>Consulta tus marcas de ejercicios</small>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link className="home-dashboard-action" to="/create-wod">
                <span>
                  <strong>Crear WOD personal</strong>
                  <small>Diseña una sesión a tu medida</small>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link className="home-dashboard-action" to="/wods">
                <span>
                  <strong>Explorar WODs</strong>
                  <small>Encuentra tu próximo entrenamiento</small>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            </nav>
          </section>

          <section
            className="home-dashboard-discovery"
            aria-labelledby="home-dashboard-discovery-title"
          >
            <header className="home-dashboard-section-header">
              <div>
                <p className="home-dashboard-label">DESCUBRE EL CATÁLOGO</p>
                <h2 id="home-dashboard-discovery-title">Elige tu reto de hoy</h2>
              </div>
              <Link className="home-activity-link" to="/wods">
                Ver todos <span aria-hidden="true">→</span>
              </Link>
            </header>

            <div className="home-dashboard-discovery-grid">
              <Link
                className="home-dashboard-discovery-card home-dashboard-discovery-card--cross"
                to="/wods?category=CROSSTRAINING"
              >
                <span aria-hidden="true">01</span>
                <div>
                  <p>CROSSTRAINING</p>
                  <h3>Fuerza, técnica e intensidad</h3>
                </div>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                className="home-dashboard-discovery-card home-dashboard-discovery-card--hybrid"
                to="/wods?category=HYBRID"
              >
                <span aria-hidden="true">02</span>
                <div>
                  <p>HYBRID</p>
                  <h3>Carrera, resistencia y estaciones funcionales</h3>
                </div>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>

          <section
            className="home-activity"
            aria-labelledby="home-activity-title"
          >
            <header className="home-activity-header">
              <div>
                <p className="home-dashboard-label">TU REGISTRO</p>
                <h2 id="home-activity-title">Actividad reciente</h2>
              </div>

              <Link className="home-activity-link" to="/history">
                Ver historial <span aria-hidden="true">→</span>
              </Link>
            </header>

            {activityStatus === "loading" ? (
              <p className="home-activity-state" role="status" aria-live="polite">
                Cargando tu actividad...
              </p>
            ) : activityStatus === "error" ? (
              <div className="home-activity-state" role="alert">
                <p>{activityError ?? "No se pudo cargar tu actividad."}</p>
                <button className="home-retry" type="button" onClick={onRetry}>
                  Reintentar
                </button>
              </div>
            ) : activityResults.length === 0 ? (
              <div className="home-activity-state">
                <p className="home-activity-empty-title">
                  No hay resultados aún
                </p>
                <p>Registra tu primer WOD para empezar a seguir tu progreso.</p>
                <div className="home-activity-empty-actions">
                  <Link className="home-activity-link" to="/my-wod-results/new">
                    Registrar primer WOD
                  </Link>
                  <Link className="home-activity-link" to="/wods">
                    Explorar WODs
                  </Link>
                </div>
              </div>
            ) : (
              <ol className="home-activity-list">
                {activityResults.map((result) => (
                  <li className="home-activity-item" key={result.id}>
                    <div>
                      <h3>{result.wodName}</h3>
                      <p className="home-activity-meta">
                        <span className="home-activity-kind">WOD</span>
                        {formatWodType(result.type)} ·{" "}
                        {formatWodResultDate(result.performedAt)}
                      </p>
                    </div>
                    <div className="home-activity-result">
                      <strong>{getWodResultLines(result)[0]}</strong>
                      <span>
                        {result.completed ? "Completado" : "En progreso"}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>
      </section>
    );
  }

  return (
    <GuestLandingView
      featuredStatus={featuredStatus}
      featuredWods={featuredWods}
      featuredError={featuredError}
      onRetryFeatured={onRetryFeatured}
    />
  );
}

export default HomeView;
