# Spec 270 — El login con Google debe volver a wodexplorer.es

## Objetivo
Tras el login con Google el usuario vuelve siempre a `https://wodexplorer.es` (dominio canónico) y entra en Home con sesión.

## Alcance (solo archivos existentes)
`application-prod.properties`, `application.properties`, `SecurityConfig.java`, `OAuth2AuthenticationSuccessHandler.java`, `OAuth2AuthenticationFailureHandler.java` (sin cambios de lógica), `OAuth2AuthenticationSuccessHandlerTest.java`, `docker-compose.yml`.
Sin cambios en frontend, `GoogleOAuthService`, `OAuthLoginHandoffService`, `AuthController`. Handoff (un solo uso, TTL, vínculo a sesión) y login usuario/contraseña intactos.

## Comportamiento esperado
- Prod: `server.forward-headers-strategy=framework`, `redirect-uri` de Google = `${FRONTEND_URL}/login/oauth2/code/{registrationId}`, `app.cors.allowed-origins=${CORS_ALLOWED_ORIGINS:${FRONTEND_URL}}`.
- Local: `app.cors.allowed-origins` con valor por defecto `http://localhost:5174`; `redirect-uri` no se fija.
- CORS: lista separada por comas (sin barras finales) + `http://localhost:4173`.
- Success handler: valida al arrancar que `frontendUrl` es `https://` absoluta o `http://localhost`; registra solo el host destino (sin código).
- Éxito → `<frontendUrl>/auth/google/callback?code=…`; error → `…?error=oauth_failed`, mismo dominio.

## Fuera del repo (despliegue, no verificable aquí)
Render (`FRONTEND_URL=https://wodexplorer.es`, dominio principal, rewrites `/api`, `/oauth2`, `/login/oauth2`) y Google Cloud Console (orígenes y URI de redirección).

## Criterios de aceptación
Los de la Issue #270; verificación automática: `./mvnw test` y `npm run lint && npm run test && npm run build`. Los pasos de producción son manuales.
