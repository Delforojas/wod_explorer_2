import type { WodAggregateResponse, WodType } from "../../../types/Wod";

/* Máximo de ejercicios que se nombran en la tarjeta; el resto, «+N». */
const MAX_EXERCISE_NAMES = 3;

const modalityInfo: Record<WodType, { label: string; tone: string }> = {
  FOR_TIME: { label: "For Time", tone: "for-time" },
  AMRAP: { label: "AMRAP", tone: "amrap" },
  EMOM: { label: "EMOM", tone: "emom" },
};

/* Minutos del time cap: «20′», o «7,5′» si no es exacto. */
function formatTimeCapMinutes(timeCapSeconds: number): string {
  const minutes = timeCapSeconds / 60;

  const text = Number.isInteger(minutes)
    ? String(minutes)
    : minutes.toFixed(1).replace(".", ",");

  return `${text}′`;
}

interface WodModalityBadgeProps {
  type: WodType;
}

/* Insignia legible de la modalidad (sin `FOR_TIME` en pantalla). */
export function WodModalityBadge({ type }: WodModalityBadgeProps) {
  const info = modalityInfo[type];

  return (
    <span className={`wr-modality wr-modality--${info.tone}`}>
      <span className="wr-modality-dot" aria-hidden="true" />
      {info.label}
    </span>
  );
}

interface WodTimeCapProps {
  timeCapSeconds: number | null;
}

/* Time cap compacto para las filas de la lista («20′»). */
export function WodTimeCap({ timeCapSeconds }: WodTimeCapProps) {
  if (timeCapSeconds === null) {
    return null;
  }

  return (
    <span className="wr-time-cap" title="Time cap">
      {formatTimeCapMinutes(timeCapSeconds)}
    </span>
  );
}

interface WodResultSelectedProps {
  wod: WodAggregateResponse;
  /* Solo se muestra «v2» si el WOD tiene varias versiones. */
  showVersion: boolean;
  onChangeWod: () => void;
}

function WodResultSelected({
  wod,
  showVersion,
  onChangeWod,
}: WodResultSelectedProps) {
  const exerciseNames = [...wod.composition]
    .sort((first, second) => first.position - second.position)
    .map((item) => item.exerciseName);

  const visibleNames = exerciseNames.slice(0, MAX_EXERCISE_NAMES);
  const hiddenCount = exerciseNames.length - visibleNames.length;

  const timeCapSeconds = wod.version.timeCapSeconds;

  return (
    <div className="wr-selected">
      <div className="wr-selected-info">
        <WodModalityBadge type={wod.version.type} />

        <p className="wr-selected-name">
          {wod.name}
          {showVersion && (
            <span className="wr-selected-version">
              {" "}
              v{wod.version.versionNumber}
            </span>
          )}
        </p>

        {timeCapSeconds !== null && (
          <p className="wr-pill">
            Time cap {Math.round(timeCapSeconds / 60)} min
          </p>
        )}

        {visibleNames.length > 0 && (
          <p className="wr-selected-exercises">
            {visibleNames.join(" · ")}
            {hiddenCount > 0 ? ` +${hiddenCount}` : ""}
          </p>
        )}
      </div>

      <button type="button" className="wr-change" onClick={onChangeWod}>
        Cambiar
      </button>
    </div>
  );
}

export default WodResultSelected;
