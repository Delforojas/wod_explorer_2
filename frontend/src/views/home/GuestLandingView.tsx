import { Link } from "react-router-dom";

import type { HomeViewProps } from "./HomeView.Types";
import { formatWodCategory, formatWodPrescription } from "./homePresentation";

type GuestLandingViewProps = Pick<
  HomeViewProps,
  "featuredStatus" | "featuredWods" | "featuredError" | "onRetryFeatured"
>;

const tickerMovements = [
  "THRUSTERS",
  "PULL-UPS",
  "WALL BALLS",
  "DOUBLE UNDERS",
  "BURPEES",
  "ROWING",
  "DEADLIFT",
] as const;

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
            <p className="home-eyebrow home-guest-pill">
              <span className="home-guest-pill-dot" aria-hidden="true" />
              Gratis · Explora sin registro
            </p>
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

          <div className="home-guest-visual" aria-hidden="true">
            <div className="home-guest-phone">
              <p className="home-guest-phone-label">
                <b>EJEMPLO</b> · TU PROGRESO EN FRAN
              </p>
              <div className="home-guest-phone-time">
                <strong>3:48</strong>
                <span>−24 s</span>
              </div>
              <svg
                className="home-guest-chart"
                viewBox="0 0 240 90"
                preserveAspectRatio="none"
              >
                <polyline
                  className="home-guest-chart-line"
                  pathLength="1"
                  points="4,78 48,66 92,70 136,44 180,38 236,12"
                />
              </svg>
              <div className="home-guest-phone-row">
                <span>Back squat · 120 kg</span>
                <b>PR</b>
              </div>
              <div className="home-guest-phone-row">
                <span>Cindy · 18 rondas</span>
              </div>
            </div>
            <span className="home-guest-visual-tag">¡Nueva marca personal!</span>
          </div>
        </header>

        <div className="home-guest-ticker" aria-hidden="true">
          <div className="home-guest-ticker-track">
            {[0, 1].map((copy) => (
              <div className="home-guest-ticker-group" key={copy}>
                {tickerMovements.map((movement) => (
                  <span className="home-guest-ticker-item" key={movement}>
                    {movement}
                    <span className="home-guest-ticker-sep">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section
          className="home-guest-benefits"
          aria-labelledby="home-benefits-title"
        >
          <div className="home-guest-benefits-heading">
            <p className="home-eyebrow">CÓMO FUNCIONA</p>
            <h2 id="home-benefits-title">
              Para los que quieren saber si están mejorando
            </h2>
          </div>
          <ul>
            <li>
              <div className="home-guest-mini home-guest-mini--form" aria-hidden="true">
                <span><small>Tiempo</small><b>12:34</b></span>
                <span><small>Rondas</small><b>5 + 12</b></span>
                <span><small>Carga</small><b>60 kg</b></span>
              </div>
              <div>
                <h3>Que no se te escape ninguna marca</h3>
                <p>Registra tiempos, rondas, repeticiones, cargas y resultados.</p>
              </div>
            </li>
            <li>
              <div className="home-guest-mini home-guest-mini--bars" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <div>
                <h3>Descubre cuánto has mejorado</h3>
                <p>Consulta tu historial y tus mejores marcas.</p>
              </div>
            </li>
            <li>
              <div className="home-guest-mini home-guest-mini--wod" aria-hidden="true">
                <b>Mi AMRAP 20'</b>
                <span>10 Thrusters</span>
                <span>15 Pull-ups</span>
                <span>20 Wall balls</span>
              </div>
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
              <div className="home-category-card-top">
                <span className="home-category-card-index" aria-hidden="true">01 ·</span>
                <p>CROSSTRAINING</p>
                <b aria-hidden="true">→</b>
              </div>
              <h3>Fuerza, técnica e intensidad</h3>
            </Link>

            <Link
              className="home-category-card home-category-card--hybrid"
              to="/wods?category=HYBRID"
            >
              <div className="home-category-card-top">
                <span className="home-category-card-index" aria-hidden="true">02 ·</span>
                <p>HYBRID</p>
                <b aria-hidden="true">→</b>
              </div>
              <h3>Carrera, resistencia y estaciones funcionales</h3>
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
