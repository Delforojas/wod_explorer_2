import type { RegisterWodResultViewProps } from "../RegisterWodResultView.Types";

import { WodStepperField } from "./ForTimeResultFields";

type AmrapResultFieldsProps = Pick<
  RegisterWodResultViewProps,
  "values" | "onChange"
>;

/* Valor del formulario (texto) → número del campo; vacío → `undefined`. */
function toNumber(value: string): number | undefined {
  return value === "" ? undefined : Number(value);
}

function AmrapResultFields({ values, onChange }: AmrapResultFieldsProps) {
  return (
    <div className="wr-fields">
      <div className="wr-grid">
        {/* RONDAS COMPLETAS */}

        <WodStepperField
          id="amrap-rounds"
          label="Rondas"
          unit="rondas"
          value={toNumber(values.amrapRounds)}
          step={1}
          stepLabel="ronda"
          required
          onChange={(value) =>
            onChange("amrapRounds", value === undefined ? "" : String(value))
          }
        />

        {/* REPETICIONES ADICIONALES */}

        <WodStepperField
          id="amrap-extra-reps"
          label="Reps extra"
          unit="reps"
          value={toNumber(values.amrapExtraReps)}
          step={1}
          stepLabel="rep"
          required
          onChange={(value) =>
            onChange("amrapExtraReps", value === undefined ? "" : String(value))
          }
        />
      </div>
    </div>
  );
}

export default AmrapResultFields;
