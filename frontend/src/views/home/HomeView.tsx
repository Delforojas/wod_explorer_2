import { Link } from "react-router-dom";

import {
  formatWodResultDate,
  formatWodType,
  getWodResultLines,
} from "../wod-results/resultPresentation";
import type { HomeViewProps } from "./HomeView.Types";
import GuestLandingView from "./GuestLandingView";
import { getHomeDisplayName } from "./homePresentation";

type HomeIconName =
  | "stopwatch"
  | "dumbbell"
  | "clipboard"
  | "trophy"
  | "pencil"
  | "clock";

const ICON_PATHS: Record<HomeIconName, string> = {
  stopwatch: "M12 8v5l3 2M9 2h6M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z",
  dumbbell: "M6 6v12M18 6v12M3 9v6M21 9v6M6 12h12",
  clipboard:
    "M9 4h6v3H9V4Zm-2 1H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-1M9 12h6M9 16h4",
  trophy:
    "M8 4h8v5a4 4 0 0 1-8 0V4Zm0 2H4v2a3 3 0 0 0 4 3m8-5h4v2a3 3 0 0 1-4 3M12 13v4m-4 3h8M10 17h4",
  pencil: "M4 20l1-4L16 5l3 3L8 19l-4 1Zm9-13 3 3",
  clock: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 4v4l3 2",
};

function HomeIcon({ name }: { name: HomeIconName }) {
  return (
    <svg
      className="home-dashboard-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

const quickActions: readonly {
  to: string;
  title: string;
  description: string;
  icon: HomeIconName;
}[] = [
  {
    to: "/my-wods",
    title: "Mis WODs",
    description: "Tus entrenos guardados",
    icon: "clipboard",
  },
  {
    to: "/my-exercise-results",
    title: "Mis marcas",
    description: "Tus récords personales",
    icon: "trophy",
  },
  {
    to: "/create-wod",
    title: "Crear WOD",
    description: "Diseña tu sesión",
    icon: "pencil",
  },
  {
    to: "/history",
    title: "Historial",
    description: "Todo lo que has hecho",
    icon: "clock",
  },
];

function getTodayLabel(): string {
  const label = new Date().toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return label.charAt(0).toUpperCase() + label.slice(1);
}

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
            <p className="home-eyebrow">{getTodayLabel()}</p>
            <h1>
              Hola, <span>{getHomeDisplayName(username)}</span>
            </h1>
            <p className="home-dashboard-subtitle">¿Qué entrenas hoy?</p>
          </header>

          <section
            className="home-dashboard-register"
            aria-labelledby="home-register-title"
          >
            <h2 id="home-register-title">Registrar resultado</h2>
            <div className="home-dashboard-register-grid">
              <Link
                className="home-dashboard-register-card home-dashboard-register-card--wod"
                to="/my-wod-results/new"
              >
                <span className="home-dashboard-icon" aria-hidden="true">
                  <HomeIcon name="stopwatch" />
                </span>
                <span>
                  <strong>Un WOD</strong>
                  <small>Tiempo, rondas o repeticiones</small>
                </span>
              </Link>
              <Link
                className="home-dashboard-register-card home-dashboard-register-card--exercise"
                to="/exercise-results/new"
              >
                <span className="home-dashboard-icon" aria-hidden="true">
                  <HomeIcon name="dumbbell" />
                </span>
                <span>
                  <strong>Un ejercicio</strong>
                  <small>Carga o marca de un movimiento</small>
                </span>
              </Link>
            </div>
          </section>

          <section
            className="home-dashboard-actions"
            aria-labelledby="home-quick-actions-title"
          >
            <h2 id="home-quick-actions-title">Accesos rápidos</h2>

            <nav
              className="home-dashboard-actions-grid"
              aria-label="Acciones de entrenamiento"
            >
              {quickActions.map((action) => (
                <Link
                  className="home-dashboard-action"
                  to={action.to}
                  key={action.to}
                >
                  <span className="home-dashboard-icon" aria-hidden="true">
                    <HomeIcon name={action.icon} />
                  </span>
                  <strong>{action.title}</strong>
                  <small>{action.description}</small>
                </Link>
              ))}
            </nav>
          </section>

          <section
            className="home-activity"
            aria-labelledby="home-activity-title"
          >
            <header className="home-activity-header">
              <h2 id="home-activity-title">Actividad reciente</h2>
              <Link className="home-activity-link" to="/history">
                Ver historial <span aria-hidden="true">→</span>
              </Link>
            </header>

            {activityStatus === "loading" ? (
              <div className="home-activity-state">
                <p className="home-activity-loading" role="status" aria-live="polite">
                  Cargando tu actividad...
                </p>
                <div className="home-activity-skeletons" aria-hidden="true">
                  <span className="home-activity-skeleton" />
                  <span className="home-activity-skeleton" />
                  <span className="home-activity-skeleton" />
                </div>
              </div>
            ) : activityStatus === "error" ? (
              <div className="home-activity-state" role="alert">
                <p>{activityError ?? "No se pudo cargar tu actividad."}</p>
                <button className="home-retry" type="button" onClick={onRetry}>
                  Reintentar
                </button>
              </div>
            ) : activityResults.length === 0 ? (
              <div className="home-activity-state home-activity-empty">
                <span className="home-dashboard-icon" aria-hidden="true">
                  <HomeIcon name="stopwatch" />
                </span>
                <p className="home-activity-empty-title">
                  Aún no has registrado nada
                </p>
                <p>Registra tu primer WOD y empieza a ver tu progreso.</p>
                <div className="home-activity-empty-actions">
                  <Link
                    className="home-activity-empty-primary"
                    to="/my-wod-results/new"
                  >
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
                      <span
                        className={
                          result.completed ? "home-activity-done" : undefined
                        }
                      >
                        {result.completed ? "Completado" : "En progreso"}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </section>

          <section
            className="home-dashboard-discovery"
            aria-labelledby="home-dashboard-discovery-title"
          >
            <header className="home-dashboard-section-header">
              <h2 id="home-dashboard-discovery-title">Explorar</h2>
              <Link className="home-activity-link" to="/wods">
                Ver todo <span aria-hidden="true">→</span>
              </Link>
            </header>

            <div className="home-dashboard-discovery-grid">
              <Link
                className="home-dashboard-discovery-card home-dashboard-discovery-card--cross"
                to="/wods?category=CROSSTRAINING"
              >
                <p>CROSSTRAINING</p>
                <span>Fuerza, técnica e intensidad</span>
              </Link>
              <Link
                className="home-dashboard-discovery-card home-dashboard-discovery-card--hybrid"
                to="/wods?category=HYBRID"
              >
                <p>HYBRID</p>
                <span>Carrera, resistencia y estaciones</span>
              </Link>
              <Link
                className="home-dashboard-discovery-card home-dashboard-discovery-card--exercises"
                to="/exercises"
              >
                <span className="home-dashboard-icon" aria-hidden="true">
                  <HomeIcon name="dumbbell" />
                </span>
                <span>
                  <strong>Ejercicios</strong>
                  <small>Cómo se hace cada movimiento</small>
                </span>
              </Link>
            </div>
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
