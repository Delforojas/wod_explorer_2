import type { RegisterWodResultViewProps } from "../RegisterWodResultView.Types";

type EmomResultFieldsProps = Pick<
  RegisterWodResultViewProps,
  "values" | "onChange"
>;

function EmomResultFields({ values, onChange }: EmomResultFieldsProps) {
  return (
    <div className="wr-fields">
      {/* ESTADO DEL ENTRENAMIENTO */}

      <div
        id="emom-completed"
        className="wod-filter"
        role="group"
        aria-label="Estado del entrenamiento"
      >
        {(
          [
            [true, "Completado"],
            [false, "No completado"],
          ] as const
        ).map(([completed, label]) => (
          <button
            className="wod-filter-option"
            key={label}
            type="button"
            aria-pressed={values.completed === completed}
            onClick={() => onChange("completed", completed)}
          >
            <span className="wod-filter-label">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default EmomResultFields;
