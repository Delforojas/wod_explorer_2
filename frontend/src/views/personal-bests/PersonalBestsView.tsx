import { Link } from "react-router-dom";

import {
  NavigationIcon,
  ProgressHeader,
} from "../../components/layout/NavigationLinks";
import PersonalBestBadge from "../exercise-results/components/PersonalBestBadge";
import type { WodResultResponse } from "../../types/WodResult";
import {
  formatShortResultDate,
  formatWodResultDate,
  formatWodType,
  getWodResultLines,
} from "../wod-results/resultPresentation";

interface PersonalBestsViewProps {
  results: WodResultResponse[];
  loading: boolean;
  error: string | null;
}

const HEADER_DESCRIPTION =
  "Tus mejores resultados en cada WOD. Repite y supérate.";

function TrophyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M8 4h8v5a4 4 0 0 1-8 0V4ZM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4" />
    </svg>
  );
}

function PersonalBestCard({ result }: { result: WodResultResponse }) {
  return (
    <article className="personal-best-card">
      <header className="personal-best-card-header">
        <h3>{result.wodName}</h3>
        <span
          className={`personal-best-type personal-best-type--${result.type.toLowerCase()}`}
        >
          <span className="personal-best-type-dot" aria-hidden="true" />
          {formatWodType(result.type)}
        </span>
      </header>

      <p className="personal-best-result">{getWodResultLines(result)[0]}</p>

      <footer className="personal-best-card-footer">
        <time
          className="progress-date"
          dateTime={result.performedAt}
          title={formatWodResultDate(result.performedAt)}
        >
          <NavigationIcon icon="clock" />
          <span>{formatShortResultDate(result.performedAt)}</span>
        </time>
        <PersonalBestBadge />
      </footer>
    </article>
  );
}

function PersonalBestsGroup({
  id,
  title,
  results,
}: {
  id: string;
  title: string;
  results: WodResultResponse[];
}) {
  if (results.length === 0) {
    return null;
  }

  return (
    <section className="personal-best-group" aria-labelledby={id}>
      <h2 className="personal-best-group-title" id={id}>
        {title}
        <span className="personal-best-group-count"> · {results.length}</span>
      </h2>

      <div className="personal-bests-list">
        {results.map((result) => (
          <PersonalBestCard result={result} key={result.id} />
        ))}
      </div>
    </section>
  );
}

function PersonalBestsView({
  results,
  loading,
  error,
}: PersonalBestsViewProps) {
  const catalogResults = results.filter((result) => result.origin === "GENERIC");
  const ownResults = results.filter((result) => result.origin !== "GENERIC");

  return (
    <section className="exercise-results-page personal-bests-page">
      <div className="exercise-results-container personal-bests-container">
        <ProgressHeader description={HEADER_DESCRIPTION} />

        {loading ? (
          <p className="ui-loading" role="status">
            Cargando tus mejores marcas...
          </p>
        ) : error ? (
          <p className="ui-error" role="alert">
            {error}
          </p>
        ) : results.length === 0 ? (
          <div className="personal-bests-empty">
            <span className="personal-bests-empty-icon" aria-hidden="true">
              <TrophyIcon />
            </span>

            <p className="personal-bests-empty-title">
              Todavía no tienes mejores marcas de WOD registradas.
            </p>

            <p className="personal-bests-empty-text">
              Elige un benchmark como Fran o Cindy, regístralo y vuelve a
              intentarlo dentro de unas semanas para medir tu evolución.
            </p>

            <div className="personal-bests-empty-actions">
              <Link to="/wods" className="personal-bests-cta">
                Explorar WODs
              </Link>
              <Link
                to="/my-wod-results/new"
                className="personal-bests-cta personal-bests-cta--secondary"
              >
                Registrar resultado de WOD
              </Link>
            </div>
          </div>
        ) : (
          <div className="personal-bests-groups">
            <PersonalBestsGroup
              id="personal-bests-catalog"
              title="Benchmarks del catálogo"
              results={catalogResults}
            />
            <PersonalBestsGroup
              id="personal-bests-own"
              title="Tus WODs"
              results={ownResults}
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default PersonalBestsView;
