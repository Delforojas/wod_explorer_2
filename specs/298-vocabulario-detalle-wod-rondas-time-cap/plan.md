# Plan 298

## Enfoque técnico

1. `WodDetail.tsx`: añadir `formatWodStructure`; la fila de estructura de la vista y `formatWodForCopy` la consumen; se eliminan los textos antiguos.
2. `WodDetail.test.tsx`: actualizar expectativas («Time cap», «10 min», «5 rondas», «20 min», copias) y añadir casos (1 ronda, sin duración ni rondas en For Time/AMRAP, EMOM con duración).

## Verificación

`npm run lint`, `npm run test`, `npm run build`, `git diff --check`.

## Trazabilidad

Issue #298 -> `spec.md` -> `plan.md` -> `tasks.md` -> verificaciones.
