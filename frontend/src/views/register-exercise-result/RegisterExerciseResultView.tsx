import { Link } from "react-router-dom";

import type { RegisterExerciseResultViewProps } from "./RegisterExerciseResultView.Types";

import ExerciseResultForm from "./components/ExerciseResultForm";

function RegisterExerciseResultView(props: RegisterExerciseResultViewProps) {
  const { loading } = props;

  if (loading) {
    return (
      <section className="mark-page">
        <p className="mark-status" role="status">
          Cargando ejercicios...
        </p>
      </section>
    );
  }

  return (
    <section className="mark-page">
      <div className="mark-container">
        <Link className="mark-back" to="/my-exercise-results">
          <span aria-hidden="true">‹</span> Récords
        </Link>

        <header className="mark-header">
          <p className="mark-eyebrow">Nuevo resultado</p>

          <h1>
            ¿Qué has hecho <span>hoy?</span>
          </h1>
        </header>

        <ExerciseResultForm {...props} />
      </div>
    </section>
  );
}

export default RegisterExerciseResultView;
