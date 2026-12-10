# Tasks 285

- [x] T1. Añadir en `tokens.css` los tokens de fondo de cabecera y footer. Depende de: ninguna.
- [x] T2. Configurar el fondo de extremos en `html` y sustituir los literales de footer y cabecera por los tokens. Preservar el fondo negro de contenido, el resplandor y las safe areas. Depende de: T1.
- [x] T3. Estabilizar la capa fija de puntos frente a las barras dinámicas: usar el viewport grande y dimensionar el buffer a la altura CSS de la capa. Depende de: ninguna.
- [ ] T4. Sincronizar este SDD con la implementación y ejecutar lint, tests, build, comprobación de espacios e inspección del CSS compilado. Depende de: T1, T2, T3.
- [ ] T5. Validar manualmente en Safari iPhone, app instalada y Chrome Android: rebotes, extremo inferior, barras dinámicas, safe areas y ausencia de regresión de escritorio. Depende de: T4. Pendiente de dispositivo compatible.

## Criterios de finalización

- T1-T4 solo se marcarán como completadas tras implementar los cambios y obtener evidencia de sus comprobaciones.
- T5 permanece pendiente hasta contar con validación en dispositivos reales; no bloquea las verificaciones automáticas ni se declarará completada sin esa evidencia.
