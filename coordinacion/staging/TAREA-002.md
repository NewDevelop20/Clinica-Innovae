# Tarea 002 — Diagnosticar acceso HTTPS del agente local

Estado: LISTA PARA AGENTE LOCAL.
Predecesora: TAREA-001, BLOQUEADA según INFORME-001.md.

## Objetivo

Determinar por qué fallaron Git HTTPS y npm dentro de la sesión local. Mantener el
intercambio de informes por el conector de GitHub, que sí permitió publicar el
informe anterior. No atribuir EACCES a sandbox, red o sistema de archivos sin prueba.
No reinstalar Node, npm o Git: sus versiones ya están verificadas.

## Trabajo autorizado

1. Leer INFORME-001.md e inspeccionar las instrucciones/permisos actuales de TU
   agente local. Distinguir ejecución con red restringida, petición de aprobación
   pendiente y comando ya autorizado. Esta comprobación no concede permisos extra.
2. Hacer pruebas acotadas, sin credenciales: resolver github.com y
   registry.npmjs.org; comprobar conexión TCP 443 y una petición HTTPS normal con
   validación de certificados; `git ls-remote` del repositorio Innovae; consulta de
   metadatos de @google/clasp en el registro oficial. Limitar tiempo y reintentos.
   No publicar direcciones locales, proxies, cabeceras, certificados, rutas de
   usuario ni configuración completa de entorno o npm. Evitar el volcado de logs.
3. Si la ejecución está restringida por el sandbox o el permiso de red del agente,
   solicitar aprobación mediante el mecanismo oficial que ofrezca TU herramienta,
   explicando el comando y los destinos GitHub/npm. Solo reintentar fuera de la
   restricción cuando la herramienta y el usuario lo autoricen. No modificar
   manualmente políticas, configuración de seguridad o archivos internos del agente.
   Si el mecanismo no está disponible o se rechaza, detener esa vía y declararlo.
4. Si necesitas comparar con PowerShell del usuario fuera del agente, pedirle
   ejecutar solo una prueba de conexión sin secretos e informar del resultado.
   Esa comparación diagnostica el límite; no equivale a habilitar automáticamente
   nuevos permisos para el agente.
5. Si se resuelven los accesos por una vía autorizada, continuar únicamente los
   pasos pendientes de TAREA-001: instalación local aislada de clasp, ayuda de la
   versión instalada, OAuth completado por el usuario, identificación de staging
   con el usuario y respaldo de lectura fuera de Git. Conservar sus demás límites.
   No volver a clonar sobre archivos existentes ni crear carpetas de respaldo vacías
   como evidencia de descarga correcta.
6. Publicar `INFORME-002.md` en esta rama con acciones, resultados, permisos
   solicitados/obtenidos, pasos realmente verificados y bloqueos pendientes. Se
   permite usar el conector de GitHub si Git local sigue sin red. Publicar solo ese
   informe sanitizado, preservar los archivos anteriores y verificar el commit.

## Límites

No desactivar firewall/antivirus/TLS, no usar certificados ignorados, proxies nuevos,
acceso remoto o credenciales en URLs. No elegir otra red para eludir una prohibición.
No cambiar ExecutionPolicy, configuración global o autorizaciones de Google sin la
aprobación específica requerida por tu herramienta. No pedir tokens en el informe.

No ejecutar clasp push/deploy/run, reservas, suite/continuación, envíos de correo,
limpieza, cambios de propiedades ni operaciones de producción. No habilitar un
API executable. No afirmar que OAuth o el respaldo terminaron por una mera conexión.

## Evidencia mínima

| Verificación | Resultado | Evidencia sanitizada |
| --- | --- | --- |
| Restricción de ejecución/red identificada | PENDIENTE | Evidencia concreta o NO DETERMINADA |
| Aprobación necesaria y obtenida | PENDIENTE | Booleano y alcance, sin secretos |
| HTTPS GitHub y npm desde el agente | PENDIENTE | Éxito/error y cliente |
| Lectura Git del repositorio | PENDIENTE | Booleano |
| Metadatos de clasp | PENDIENTE | Versión o error sanitizado |
| Instalación/OAuth/respaldo de TAREA-001 | PENDIENTE | Cada paso separado |

Conclusión: COMPLETADA / PARCIAL / BLOQUEADA. Distinguir el diagnóstico de red del
estado de configuración de clasp. La suite real de reservas sigue sin reanudarse.
