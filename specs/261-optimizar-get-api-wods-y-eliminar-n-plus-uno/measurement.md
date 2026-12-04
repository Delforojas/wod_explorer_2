# Medición: GET /api/wods

## Línea base proporcionada

Entorno local del 04/12/2026, 23 WODs, Spring Boot 3.5.5, Java 21 y MySQL 8.4:

| Métrica | Valor |
| --- | ---: |
| HTTP `GET /api/wods` | 326,826 ms |
| `WodAggregateService.findAll()` | 226,365 ms |
| `wodService.findVisible()` | 65,125 ms |
| Construcción de DTO | 161,240 ms |
| Sentencias JDBC | 140 |
| Tiempo JDBC acumulado | 57,557 ms |

La Issue también registra una observación previa de 423,480 ms HTTP y 250,792 ms en el servicio. Las condiciones de cada ejecución deben mantenerse comparables.

## Procedimiento local

Con Docker Compose local operativo, activar temporalmente las estadísticas solo para el diagnóstico, reiniciar el backend y repetir la petición varias veces con el mismo conjunto de datos:

```bash
curl -s -o /dev/null -w "HTTP %{http_code} | Tiempo: %{time_total}s\\n" http://localhost:8080/api/wods
docker compose logs --tail=150 backend
```

Registrar el número de sentencias JDBC, tiempo de servicio y tiempo HTTP. Desactivar las estadísticas y el nivel de log temporal antes de integrar los cambios. El objetivo de referencia es que las sentencias no crezcan por WOD y sean como máximo 15 para 23 WODs, salvo desviación documentada.

## Producción

El TTFB debe medirse y anotarse después del despliegue usando la URL de producción autorizada. No se registra una estimación desde el entorno local ni se habilita instrumentación de Hibernate en producción como parte de esta Issue.

## Estado de esta implementación

Se validó el ensamblado agrupado mediante pruebas unitarias y de integración con MySQL de Testcontainers. El contenedor Docker local activo fue creado antes de estos cambios y no se reconstruyó durante esta ejecución para no interrumpir un proceso local existente. Por ello, la comparación HTTP/JDBC posterior al cambio y el TTFB de producción deben ejecutarse sobre un despliegue de esta rama siguiendo el procedimiento anterior.
