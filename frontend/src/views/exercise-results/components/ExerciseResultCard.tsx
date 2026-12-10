import type { ExerciseResultResponse } from "../../../types/ExerciseResult";
import DeleteIconButton from "../../../components/DeleteIconButton";
import { NavigationIcon } from "../../../components/layout/NavigationLinks";
import {
  formatReps,
  formatShortResultDate,
  formatWodResultDate,
} from "../../wod-results/resultPresentation";

import PersonalBestBadge from "./PersonalBestBadge";

interface ExerciseResultCardProps {
  result: ExerciseResultResponse;
  exerciseName: string;
  isPersonalBest: boolean;
  deleting: boolean;
  onDelete: (id: number) => void;
}

function ExerciseResultCard({
  result,
  exerciseName,
  isPersonalBest,
  deleting,
  onDelete,
}: ExerciseResultCardProps) {
  // FORMATO DE DURACIÓN

  function formatDuration(totalSeconds: number): string {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  }

  // REPRESENTACIÓN DEL RESULTADO

  function renderResult() {
    // DISTANCIA + TIEMPO

    if (result.distanceM !== null && result.durationSeconds !== null) {
      return (
        <p className="result-value">
          {result.distanceM} m · {formatDuration(result.durationSeconds)}
        </p>
      );
    }

    // PESO + REPETICIONES

    if (result.weightKg !== null && result.reps !== null) {
      return (
        <p className="result-value">
          {result.weightKg} kg × {formatReps(result.reps)}
        </p>
      );
    }

    // REPETICIONES

    if (result.reps !== null) {
      return <p className="result-value">{formatReps(result.reps)}</p>;
    }

    // TIEMPO

    if (result.durationSeconds !== null) {
      return (
        <p className="result-value">{formatDuration(result.durationSeconds)}</p>
      );
    }

    // PESO + DISTANCIA

    if (result.distanceM !== null && result.weightKg !== null) {
      return (
        <p className="result-value">
          {result.weightKg} kg · {result.distanceM} m
        </p>
      );
    }

    // DISTANCIA

    if (result.distanceM !== null) {
      return <p className="result-value">{result.distanceM} m</p>;
    }

    // SIN DATOS

    return <p className="result-value">Resultado sin datos</p>;
  }

  return (
    <article className="resource-row resource-row-static exercise-result-card">
      {/* NOMBRE DEL EJERCICIO */}

      <header className="exercise-result-card-header">
        <h2>{exerciseName}</h2>
        {isPersonalBest && <PersonalBestBadge />}
      </header>

      {/* RESULTADO */}

      {renderResult()}

      {/* FECHA */}

      <footer className="exercise-result-card-footer">
        <time
          className="progress-date"
          dateTime={result.performedAt}
          title={formatWodResultDate(result.performedAt)}
        >
          <NavigationIcon icon="clock" />
          <span>{formatShortResultDate(result.performedAt)}</span>
        </time>
        <DeleteIconButton
          label={`Eliminar resultado de ${exerciseName}`}
          deleting={deleting}
          onClick={() => onDelete(result.id)}
        />
      </footer>
    </article>
  );
}

export default ExerciseResultCard;
