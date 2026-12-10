# Spec 285 - Integrar el footer con el borde inferior del iPhone

## Objetivo

Integrar visualmente el extremo inferior de WOD Explorer con Safari en iPhone y la app instalada: el footer debe continuar hasta el borde inferior sin una franja negra y el fondo de puntos debe conservarse tras las barras flotantes del navegador cuando estas se muestren u oculten.

## Alcance

- Añadir tokens explícitos para los colores de los extremos del documento: cabecera `#0b0b0c` y footer `#080a0c`; `--color-bg` permanece en `#000`.
- Usar en `html` un fondo dividido verticalmente para que el rebote superior coincida con la cabecera y el inferior con el footer. `body` y `.app-layout` conservan su fondo negro.
- Reutilizar el token del footer como fondo base de `.delfo-footer` y conservar su resplandor, aurora, marquesina, enlaces y dimensiones de escritorio.
- Reutilizar el token de cabecera en `.site-navbar`, preservando los metadatos, `viewport-fit=cover` y las safe areas introducidos en la Issue #284.
- Ajustar el canvas fijo de puntos para que su capa visual cubra el viewport grande estable, incluido el espacio que pueden cubrir las barras dinámicas de Safari y Chrome Android. Su buffer debe medir la altura CSS real de la capa.

## Fuera de alcance

- Cambios de lógica de producto, marcado del footer, rutas, backend, API, dependencias o navegación.
- Cambios visuales de escritorio, salvo sustituir valores literales por los tokens equivalentes.
- Atribuir a un comportamiento interno no verificado del navegador cualquier resultado que requiera comprobación en un dispositivo real.

## Comportamiento esperado

- Al llegar al final del documento o rebotar hacia abajo, el área visible bajo la interfaz de Safari usa el color base del footer, sin una franja negra independiente.
- Al rebotar hacia arriba, el fondo visible usa el color de la cabecera.
- La capa fija de puntos no se contrae con el viewport dinámico durante la aparición o desaparición de barras del navegador. No intercepta interacciones ni modifica el flujo del documento.
- La safe area inferior mantiene los enlaces y el copyright del footer por encima del indicador de inicio en móvil.
- En escritorio, el contenido intermedio continúa sobre negro y el footer mantiene la misma altura y aspecto.

## Criterios de aceptación

- [ ] En Safari de iPhone y en la app instalada, el footer llega visualmente al borde inferior sin una franja negra al final del documento.
- [ ] El rebote superior usa `#0b0b0c` y el inferior usa `#080a0c`.
- [ ] Al desplazar en Safari de iPhone o Chrome Android, la capa de puntos no queda cortada por el viewport dinámico ni introduce saltos visuales por las barras del navegador.
- [ ] El footer conserva color, resplandor, aurora, marquesina, enlaces y altura de escritorio.
- [ ] Los colores de cabecera y footer proceden de `--color-header-bg` y `--color-footer-bg`; las safe areas, `theme-color` y `viewport-fit=cover` de la Issue #284 no regresan.
- [ ] `npm run lint`, `npm run test`, `npm run build` y `git diff --check` finalizan correctamente.

## Restricciones

- Solo se modifican los estilos y el componente de canvas necesarios, además del SDD requerido por este workflow.
- La comprobación de Safari iPhone, app instalada y Chrome Android es manual y no puede sustituirse por una afirmación basada solo en compilación.
