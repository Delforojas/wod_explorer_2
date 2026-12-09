# Plan 270
1. Propiedades prod/local (forward headers, redirect-uri, CORS).
2. `SecurityConfig`: `app.cors.allowed-origins` (lista) en lugar de `frontendUrl`, manteniendo `localhost:4173`.
3. Success handler: validación de `frontendUrl` y log del host.
4. Tests del handler: dominio canónico con/sin barra, error en mismo dominio, URL inválida rechazada.
5. `docker-compose.yml`: documentar `CORS_ALLOWED_ORIGINS` (comentado).
6. Verificación: `./mvnw test`, lint/test/build frontend, `git diff --check`.
Trazabilidad: Issue → spec → plan → tasks → verificación.
