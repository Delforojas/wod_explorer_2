import { Link } from "react-router-dom";

import type { HomeViewProps } from "./HomeView.Types";
import { formatWodCategory, formatWodPrescription } from "./homePresentation";

type GuestLandingViewProps = Pick<
  HomeViewProps,
  "featuredStatus" | "featuredWods" | "featuredError" | "onRetryFeatured"
>;

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

function GuestLandingView({
  featuredStatus,
  featuredWods,
  featuredError,
  onRetryFeatured,
}: GuestLandingViewProps) {
  return (
    <section className="home-page home-guest-page">
      <div className="home-guest">
        <header className="home-guest-hero">
          <div className="home-guest-hero-copy">
            <p className="home-eyebrow">WOD EXPLORER 2.0</p>
            <h1>
              No entrenes de <span>memoria.</span>
            </h1>
            <p>
              Ese tiempo que bajaste. Esas repeticiones de más. Esa marca que
              tanto te costó conseguir. Guarda tus resultados y descubre
              cuánto has mejorado cuando vuelvas a entrenar.
            </p>
            <div className="home-guest-actions">
              <Link className="home-guest-primary" to="/register">
                Crear cuenta gratis <span aria-hidden="true">→</span>
              </Link>
              <Link className="home-guest-secondary" to="/wods">
                Ver WODs
              </Link>
            </div>
            <p className="home-guest-note">Puedes explorar sin registrarte.</p>
          </div>
        </header>

        <section
          className="home-guest-benefits"
          aria-labelledby="home-benefits-title"
        >
          <h2 id="home-benefits-title">
            Para los que quieren saber si están mejorando
          </h2>
          <ul>
            <li>
              <svg {...iconProps}>
                <path d="M9 11l3 3 8-8" />
                <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h9" />
              </svg>
              <div>
                <h3>Que no se te escape ninguna marca</h3>
                <p>Registra tiempos, rondas, repeticiones, cargas y resultados.</p>
              </div>
            </li>
            <li>
              <svg {...iconProps}>
                <path d="M3 17l6-6 4 4 8-8" />
                <path d="M15 7h6v6" />
              </svg>
              <div>
                <h3>Descubre cuánto has mejorado</h3>
                <p>Consulta tu historial y tus mejores marcas.</p>
              </div>
            </li>
            <li>
              <svg {...iconProps}>
                <path d="M12 5v14M5 12h14" />
              </svg>
              <div>
                <h3>Entrena también a tu manera</h3>
                <p>Crea y guarda tus propios WODs personales.</p>
              </div>
            </li>
          </ul>
        </section>

        <section className="home-discovery" aria-labelledby="home-discovery-title">
          <div className="home-section-heading">
            <h2 id="home-discovery-title">¿Buscas tu próximo WOD?</h2>
          </div>

          <div className="home-category-grid">
            <Link
              className="home-category-card home-category-card--cross"
              to="/wods?category=CROSSTRAINING"
            >
              <span className="home-category-card-index" aria-hidden="true">01</span>
              <div>
                <p>CROSSTRAINING</p>
                <h3>Fuerza, técnica e intensidad</h3>
                <span>Explorar sesiones <b aria-hidden="true">→</b></span>
              </div>
            </Link>

            <Link
              className="home-category-card home-category-card--hybrid"
              to="/wods?category=HYBRID"
            >
              <span className="home-category-card-index" aria-hidden="true">02</span>
              <div>
                <p>HYBRID</p>
                <h3>Carrera, resistencia y estaciones funcionales</h3>
                <span>Explorar sesiones <b aria-hidden="true">→</b></span>
              </div>
            </Link>
          </div>
        </section>

        <section className="home-featured" aria-labelledby="home-featured-title">
          <header className="home-featured-header">
            <div>
              <h2 id="home-featured-title">WODs destacados</h2>
            </div>
            <Link to="/wods">Ver todos <span aria-hidden="true">→</span></Link>
          </header>

          {featuredStatus === "loading" ? (
            <div className="home-featured-grid" role="status" aria-live="polite">
              <p className="home-featured-loading">Cargando WODs destacados...</p>
              {[0, 1, 2].map((index) => (
                <div className="home-featured-skeleton" key={index} aria-hidden="true" />
              ))}
            </div>
          ) : featuredStatus === "error" ? (
            <div className="home-featured-state" role="alert">
              <p>{featuredError ?? "No se pudieron cargar los WODs destacados."}</p>
              <button type="button" onClick={onRetryFeatured}>Reintentar</button>
            </div>
          ) : featuredWods.length === 0 ? (
            <div className="home-featured-state" role="status">
              <p>Aún no hay WODs públicos disponibles en el catálogo.</p>
              <Link to="/wods">Explorar el catálogo</Link>
            </div>
          ) : (
            <div className="home-featured-grid">
              {featuredWods.map((wod, index) => (
                <Link className="home-featured-card" to={`/wods?wodId=${wod.id}`} key={wod.id}>
                  <span className="home-featured-number" aria-hidden="true">0{index + 1}</span>
                  <div>
                    <p>{formatWodCategory(wod.category)}</p>
                    <h3>{wod.name}</h3>
                    <span>{wod.version.type === "FOR_TIME" ? "For Time" : wod.version.type} · {formatWodPrescription(wod)}</span>
                  </div>
                  <span className="home-featured-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="home-value-grid" aria-label="Ejercicios y cierre">
          <Link className="home-exercises-panel" to="/exercises">
            <p>CATÁLOGO DE EJERCICIOS</p>
            <h2>Explora los movimientos que construyen cada WOD.</h2>
            <span>Ver ejercicios <b aria-hidden="true">→</b></span>
          </Link>
          <div className="home-value-panel">
            <h2>Tu próximo resultado merece quedar guardado.</h2>
            <Link to="/register">Crear cuenta gratis <span aria-hidden="true">→</span></Link>
            <Link className="home-value-login" to="/login">
              ¿Ya tienes cuenta? Iniciar sesión
            </Link>
          </div>
        </section>
      </div>
    </section>
  );
}

export default GuestLandingView;
