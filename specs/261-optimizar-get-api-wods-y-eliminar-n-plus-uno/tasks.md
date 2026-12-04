# Tasks: Optimizar GET /api/wods y eliminar consultas N+1

## T1. Implementar lecturas agrupadas [completada]

- Dependencias: ninguna.
- Añadir las consultas de repositorio necesarias para obtener versiones vigentes e ítems con ejercicios para todos los WODs visibles.
- Mantener la semántica de versión vigente por `versionNumber` y el orden de los ítems.
- Comprobación: compilación del backend.

Resultado: se añadieron consultas agrupadas para versiones vigentes e ítems con ejercicios, conservando `versionNumber` y el orden por posición.

## T2. Ensamblar el catálogo sin lecturas por WOD [completada]

- Dependencias: T1.
- Actualizar `WodAggregateService.findAll()` para cargar una vez cada tipo de dato relacionado, indexarlo por ID y mapear el catálogo en memoria.
- Mantener inalterados el contrato, las reglas de visibilidad y los flujos de detalle y escritura.
- Comprobación: pruebas de agregados.

Resultado: `findAll()` obtiene cada conjunto relacionado una vez y lo asocia por identificador; los flujos de detalle y escritura no cambiaron.

## T3. Añadir regresión de carga agrupada [completada]

- Dependencias: T2.
- Cubrir múltiples versiones, ítems ordenados, prescripciones y ausencia o presencia de progresión y extensión.
- Verificar que no se use una consulta individual por WOD durante `findAll()`.
- Comprobación: `WodAggregateServiceTest`.

Resultado: la prueba unitaria comprueba que no se usan consultas individuales por WOD. La prueba de integración de catálogo valida HTTP 200, la versión más reciente, composición, prescripciones, progresión y extensión.

## T4. Documentar medición reproducible [completada]

- Dependencias: T2, T3.
- Registrar la línea base de la Issue, las mediciones locales obtenidas durante la verificación y el comando para registrar TTFB tras el despliegue.
- No inventar una medición de producción.
- Comprobación: revisión manual del documento.

Resultado: `measurement.md` conserva la línea base de 140 sentencias JDBC para 23 WODs y el procedimiento reproducible local y posterior al despliegue. No se registró TTFB de producción porque no se desplegó esta rama.

## T5. Verificar y sincronizar [completada]

- Dependencias: T1, T2, T3, T4.
- Ejecutar validación Maven, pruebas y empaquetado aplicables.
- Sincronizar este archivo solo con resultados respaldados por implementación y verificaciones.
- Comprobación: comandos registrados con código de salida cero.

Resultado: validación Maven, pruebas unitarias y de integración, suite completa y empaquetado finalizaron correctamente con un `JWT_SECRET` de prueba Base64 inyectado por entorno. La configuración de fallback existente no es Base64 y hace fallar las pruebas de autenticación si no se proporciona dicha variable.
