# Plan 285

## Enfoque técnico

1. Declarar `--color-header-bg` y `--color-footer-bg` en `tokens.css` para eliminar los literales repetidos de los extremos de la aplicación.
2. Aplicar en `base.css` un `linear-gradient` de dos mitades únicamente a `html`; conservar `body` y `.app-layout` con `--color-bg` para no cambiar el fondo del contenido.
3. Sustituir el color base literal del footer y el fondo de la cabecera por sus tokens equivalentes. Mantener el gradiente radial y el relleno de safe area del footer.
4. En la capa fija `.pulsar-grid`, reemplazar la altura basada en el viewport dinámico por el viewport grande (`lvh`), que permanece estable cuando las barras del navegador se expanden. El fallback `vh` mantiene la compatibilidad. El canvas medirá su propia altura CSS para alinear el buffer con la capa visible.
5. Verificar estáticamente el CSS y el artefacto de build; completar la validación manual en Safari iPhone, app instalada y Chrome Android cuando haya dispositivo disponible.

## Componentes afectados

- `frontend/src/styles/tokens.css`
- `frontend/src/styles/base.css`
- `frontend/src/styles/footer.css`
- `frontend/src/styles/navigation.css`
- `frontend/src/styles/layout.css`
- `frontend/src/components/layout/PulsarGridBackground.tsx`

## Dependencias

- La Issue #284 ya está integrada en `main`; se preservan sus metadatos y safe areas.
- `lvh` está documentado para representar el viewport grande, mientras que `dvh` se ajusta a las barras dinámicas y puede redimensionarse durante el scroll.

## Verificación

- `npm run lint`, `npm run test` y `npm run build` desde `frontend/`.
- `git diff --check` desde la raíz.
- Inspección del CSS compilado: tokens de extremos, degradado de `html` y `100lvh` para la capa de puntos.
- Manual en dispositivo: Safari iPhone, app instalada y Chrome Android; revisar rebote, barra inferior, safe areas, aparición y desaparición de barras, y escritorio.

## Trazabilidad

Issue #285 -> `spec.md` -> `plan.md` -> `tasks.md` -> verificaciones automáticas y manuales.
