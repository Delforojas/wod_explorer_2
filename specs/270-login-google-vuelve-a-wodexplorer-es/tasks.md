# Tasks 270
- [x] T1 Propiedades `application-prod.properties` y `application.properties`.
- [x] T2 `SecurityConfig.corsConfigurationSource()` con `app.cors.allowed-origins`.
- [x] T3 Success handler: validación + log de host. Failure handler: sin cambios (ya usa `app.frontend-url`).
- [x] T4 `OAuth2AuthenticationSuccessHandlerTest` ampliado.
- [x] T5 `docker-compose.yml` documentado.
- [ ] T6 Verificación completa: BLOQUEADA, `./mvnw test` mantiene 4 errores JWT preexistentes (ver abajo).
- [ ] T7 Configuración Render/Google y verificación manual en producción (fuera del repo, pendiente).

Evidencia: tests del handler OK; 69 ejecutados, 4 errores `DecodingException: Illegal base64 character '-'` (`ApiSecurityTests`, `OAuthLoginHandoffIntegrationTests`, `ProviderOnlySecurityTests`), idénticos en árbol limpio (66 ejecutados, 4 errores).

## Fase 9 — Change Review

Decisión del usuario (confirmada): los fallos preexistentes están fuera del alcance de la #270 y no se amplía el alcance para corregirlos aquí. Se documentan y se tratarán en issues aparte:
- 4 errores `DecodingException: Illegal base64 character '-'` (secreto JWT de test) en `ApiSecurityTests`, `OAuthLoginHandoffIntegrationTests`, `ProviderOnlySecurityTests`: confirmados en el árbol limpio (sin estos cambios), ajenos a OAuth/CORS.
- 2 fallos `LegalView.test.tsx` / `PrivacyView.test.tsx` (commit `8f3c85e`): ajenos al frontend de login.

Con esa acotación, las comprobaciones aplicables al alcance de #270 pasan:
- Tests propios del `OAuth2AuthenticationSuccessHandler` (4/4, incluidos los 2 nuevos de dominio canónico y el de rechazo de URL inválida): PASS.
- `npm run lint`: exit 0.
- `npm run build`: exit 0.
- `git diff --check`: exit 0.
- Revisión de diffs: `SecurityConfig.java`, `OAuth2AuthenticationSuccessHandler.java`, `application-prod.properties`, `application.properties`, `docker-compose.yml`, `OAuth2AuthenticationSuccessHandlerTest.java` — cada cambio corresponde 1:1 a la tabla de la Issue. Sin archivos nuevos fuera de `specs/` y `.workflow/`. `OAuth2AuthenticationFailureHandler.java`, `GoogleCallbackPage.tsx`, `googleCallback.ts`, `authApi.ts`, `GoogleOAuthService`, `OAuthLoginHandoffService`, `AuthController` sin tocar, como pedía la Issue.

T6: resuelta dentro de alcance (ver arriba). T7 (configuración Render/Google Cloud Console y verificación manual en producción) sigue pendiente: es trabajo fuera del repositorio y no verificable desde aquí.

**Resultado del Change Review Guard: PASS** (alcance justificado, sin cambios ajenos, verificación en alcance en verde).
