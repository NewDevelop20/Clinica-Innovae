# Tarea 001 — Preparar acceso local a Innovae staging

Estado: LISTA PARA AGENTE LOCAL. No se ha ejecutado en el Windows del usuario.

## Objetivo autorizado

Configurar herramientas de PowerShell y una copia local de respaldo exclusivamente
del proyecto Google **Innovae — Staging Reservas**. Publicar aquí un informe para
que el agente Cloud continúe sin que el usuario copie resultados entre chats.

El usuario debe haber abierto un agente local con ejecución de comandos (por
ejemplo, Codex local). La extensión de Chrome por sí sola no acredita ese acceso.
Si solo tienes acceso a un entorno Cloud, detente e informa de ese límite.

## Trabajo

1. Leer las instrucciones aplicables del agente y comprobar Windows/PowerShell,
   Git, Node.js y npm. No copiar nombre de usuario, hostname o rutas personales al
   informe. Si faltan herramientas, usar fuentes oficiales y versiones compatibles
   (Node LTS), respetando las aprobaciones del agente local. No desactivar políticas
   de seguridad ni abrir acceso remoto para resolver instalaciones.
2. Preparar `@google/clasp` desde npm oficial en una carpeta exclusiva FUERA del
   repositorio y de cualquier carpeta de producción. Consultar ayuda de la versión
   instalada antes de ejecutar; no inventar opciones de CLI. Informar versiones.
3. Autenticar GitHub en el flujo oficial si hace falta. Obtener esta rama con Git
   HTTPS, preservando cambios locales. Trabajar en una copia/worktree independiente.
   No mostrar tokens ni utilizar credenciales dentro de URLs.
4. Realizar `clasp login` en el equipo del usuario mediante OAuth oficial. El usuario
   completa selección de cuenta, credenciales y consentimiento. Nunca guardar esos
   datos en el informe. Si hace falta habilitar la API de Apps Script, explicar al
   usuario el acceso requerido y obtener su autorización antes de cambiarlo.
5. Identificar con el usuario, localmente, SOLO el proyecto **Innovae — Staging
   Reservas**. Obtener el Script ID desde su configuración en Google sin pegarlo
   en Git ni en el informe. Ante ambigüedad, detenerse. No usar un ID encontrado
   casualmente en una captura o un proyecto distinto.
6. Descargar/clonar el código de ese proyecto en una carpeta nueva fuera de Git,
   usando los comandos documentados de esa versión de clasp. Esta operación es
   de lectura del proyecto remoto. Si la carpeta ya tiene archivos, usar otra
   carpeta; no sobrescribir. Verificar coincidencia del nombre y marcadores de
   aislamiento, y conservar esa primera descarga como respaldo independiente.
   Registrar únicamente los booleanos de verificación, nunca valores privados.
7. Crear `INFORME-001.md` a partir de `PLANTILLA-INFORME.md`. Revisar que solo incluya
   resultados sanitizados. Desde esta rama: añadir EXCLUSIVAMENTE el informe,
   commit y push a `origin coord/innovae-staging`, sin force. Si hay avances remotos,
   traerlos y conservarlos antes de publicar; si hay conflicto, detenerse.
   No publicar respaldos, configuración clasp ni otros archivos.

## Límites de esta tarea

- No ejecutar `clasp push`, `deploy`, `run` ni comandos equivalentes de escritura
  en Google. No habilitar un despliegue API ejecutable ni cambiar OAuth/scopes.
- No tocar producción, main, sus despliegues o sus calendarios.
- No ejecutar ni reiniciar suites: no crear/cancelar reservas, enviar correos,
  borrar eventos ni borrar propiedades STAGING_AUTOMATICO_V1 o STAGING_AUTO_CONT_V1.
- No intentar eludir errores de autenticación o permisos. Informar del bloqueo
  concreto y completar el resto del trabajo independiente.

## Criterio de finalización

Informe publicado con evidencia de versiones, autenticación sin secretos, proyecto
staging verificado y respaldo local de lectura, o bloqueos concretos. Publicar un
informe BLOQUEADO si solo se pudo completar parte. El agente Cloud comprobará el
commit remoto: no declarar una entrega completa si falló el push.
