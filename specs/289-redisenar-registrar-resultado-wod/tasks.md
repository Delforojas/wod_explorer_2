# Tasks 289

- [x] T1. Tarjeta del WOD elegido con «Cambiar» y componentes de modalidad y time cap en `WodResultSelected.tsx`. Depende de: ninguna.
- [x] T2. Campos de For Time (interruptor, min:seg, progreso con − / +) y campo con − / + compartido en `ForTimeResultFields.tsx`. Depende de: ninguna.
- [x] T3. `AmrapResultFields.tsx` (Rondas, Reps extra) y `EmomResultFields.tsx` (interruptor). Depende de: T2.
- [x] T4. `WodResultForm.tsx`: selector de WOD, tres pasos, fecha, resumen y acciones. Depende de: T1-T3.
- [x] T5. `RegisterWodResultView.tsx`: cabecera, carga, vacío y error. Depende de: T4.
- [x] T6. Reescribir los seis CSS de la vista y eliminar reglas sin uso. Depende de: T1-T5.
- [x] T7. `RegisterWodResultPage.tsx`: solo la redirección a `/history`. Depende de: ninguna.
- [x] T8. Ejecutar lint, test, build y `git diff --check`; prueba temporal en jsdom del flujo (sin dejar archivos). Depende de: T1-T7.
- [ ] T9. Validación manual en 360/390/430 px, tablet, escritorio e iPhone, y flujo de guardado hasta `/history`. Depende de: T8. Pendiente de dispositivo/navegador.
