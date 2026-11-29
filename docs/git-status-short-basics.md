# Conceptos básicos de `git status --short`

`git status --short` muestra un resumen de los archivos que Git detecta como
cambiados. Cada línea usa dos columnas: la primera corresponde al área de
staging (índice) y la segunda al directorio de trabajo. Un espacio significa
que no hay cambio en esa columna.

## Indicadores habituales

- `??`: archivo no rastreado por Git. Todavía no se ha añadido al índice.
- ` M`: cambio solo en el directorio de trabajo. El espacio inicial indica que
  no hay una versión del cambio en staging.
- `M `: cambio ya añadido al área de staging. El espacio final indica que no
  hay cambios adicionales sin preparar en el directorio de trabajo.

## Ejemplo

```text
?? docs/notas-locales.md
 M src/contador.ts
M  README.md
```

Interpretación:

- `docs/notas-locales.md` es un archivo nuevo que Git aún no rastrea.
- `src/contador.ts` se modificó, pero ese cambio todavía no está preparado.
- `README.md` tiene un cambio preparado para el próximo commit y no tiene
  modificaciones adicionales sin preparar.
