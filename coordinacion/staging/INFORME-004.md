# Informe 004 — OAuth y respaldo de lectura de Apps Script staging

Conclusión: BLOQUEADO.
Fecha UTC: 2026-12-22 12:37:29 UTC.
Tarea: TAREA-003.md.
Commit de referencia de instrucciones: a563bc363060e73e5b2da5c99c1e2ccfbbf151e6.
Blob de TAREA-003 leído: 600166fc24be84d41db78cb7614409ebf521df58.
Rama de intercambio: `coord/innovae-staging`.

## Ejecutado

- Leídos README, TAREA-001, TAREA-002, TAREA-003 e INFORME-003 mediante el conector de GitHub. Revisadas las instrucciones y permisos vigentes. No se encontraron nuevos AGENTS.md en las ubicaciones locales aplicables consultadas.
- Localizada la instalación aislada existente de clasp; no se reinstalaron herramientas. Ejecutados --version, --help, login --help y clone --help; el comando conjunto terminó con código 0.
- Confirmadas las opciones de la versión instalada: -A/--auth para elegir almacenamiento de autenticación; login para OAuth oficial; clone [scriptId] y --rootDir para descarga a una carpeta nueva.
- Revisado el código distribuido con clasp relativo al login y al almacenamiento de credenciales para comprobar su comportamiento, sin leer archivos de credenciales existentes.
- Preparada una carpeta temporal nueva y exclusiva de autenticación fuera de Git y de producción, dentro de una ubicación temporal permitida. Se eligió una ruta de autenticación nueva con -A, preservando las cuentas/configuraciones previas; no se ejecutó logout.
- Explicado al usuario que el OAuth estándar de esta versión solicita permisos amplios: proyectos y despliegues Apps Script, despliegues web, metadatos/archivos de Drive, gestión de servicios y Google Cloud, lectura de logs, correo y perfil. Estos son permisos solicitados por el cliente clasp, no evidencia de operaciones realizadas ni autorización para escribir código.
- Intentada solicitud oficial de aprobación para un único comando clasp login, con navegador oficial, callback local y almacenamiento exclusivo de autenticación/salida local fuera de Git. La herramienta rechazó la solicitud antes de ejecutar el comando.
- Comprobado después del rechazo que la carpeta de autenticación permanece vacía: no hay archivo de autenticación ni salida del login.
- Preparado y revisado únicamente este informe sanitizado para publicación por el conector de GitHub. La verificación del commit remoto se realiza después de crear el archivo.

## Verificado

| Comprobación | Resultado | Evidencia sanitizada |
| --- | --- | --- |
| Versión de clasp reutilizada | VERIFICADA | 3.4.1 devuelto por la instalación local |
| Ayuda de autenticación y clonación | VERIFICADA | Ayuda general, login y clone; código conjunto 0 |
| Nueva ubicación de autenticación fuera de Git | true | Carpeta temporal exclusiva creada y comprobada vacía |
| Conservación de sesiones/configuraciones previas | VERIFICADA por acciones | Sin leer, sobrescribir ni cerrar credenciales previas; destino nuevo elegido explícitamente |
| Aprobación de ejecución Google solicitada | true | Solicitud require_escalated para login oficial |
| Aprobación obtenida | false | Solicitud rechazada por la política de la herramienta |
| Comando de login ejecutado | false | Rechazo previo a la ejecución |
| Navegador OAuth abierto por esta tarea | false | Login no iniciado |
| Autenticación completada por el usuario | false | No iniciado OAuth en esta tarea |
| Proyecto staging identificado con el usuario | false | Sin identificación local conjunta ni Script ID obtenido |
| Lectura del proyecto completada | false | No se ejecutó clone/pull |
| Code/Código y manifiesto descargados y verificados | false | No hay descarga |
| Fuente con guardas/marcadores STAGING y STAGING_AUTOMATICO_V1 verificada | false | Fuente de Google no inspeccionada |
| Respaldo original intacto fuera de Git | false | No se creó descarga ni carpeta de respaldo |
| Hashes SHA-256 del respaldo calculados localmente | false | Sin archivos descargados |
| Número de archivos de Google descargados | 0 | No se ejecutó descarga |
| Informe sin secretos | REVISADO | Solo esta adición documental; sin rutas personales, IDs, hashes del respaldo ni datos de cuenta |

Los false de identificación y marcadores indican verificaciones no realizadas; no demuestran ausencia de staging o de sus marcadores. No se verificaron propiedades ni calendario real.

## Permisos solicitados y obtenidos

Las consultas de versión/ayuda, la lectura del paquete instalado y la creación de la carpeta temporal se realizaron con los permisos disponibles, sin excepción de red.

Para login se solicitó exec_command con sandbox_permissions=require_escalated. La justificación indicó acceso OAuth a accounts.google.com, oauth2.googleapis.com y API de perfil, apertura del navegador, callback local y escritura en el almacenamiento temporal nuevo. También explicó que se trataba de una excepción por comando fuera del sandbox, sin garantía de conservar la misma barrera técnica de archivos. No se solicitó una regla persistente ni acceso irrestricto para toda la sesión.

Respuesta observada: la política granular actual contiene sandbox_approval=false y no permite solicitar require_escalated. La solicitud fue rechazada por la herramienta antes de ejecutar el login; no llegó a quedar pendiente de decisión del usuario. Aprobación obtenida: false. Ejecución fuera del sandbox: false.

INFORME-003 documenta excepciones aceptadas para GitHub/npm en otra ejecución. Se conserva esa evidencia histórica; no se extrapoló a Google ni se asumió que la herramienta actual aceptase las mismas excepciones. En esta tarea no se ejecutó ningún comando de acceso a Google tras el rechazo ni se utilizó otra vía para eludirlo.

## Bloqueado

El bloqueo preciso está en el paso 3 de TAREA-003: iniciar OAuth oficial con el permiso de ejecución necesario. La política actual rechaza el mecanismo expuesto por la herramienta. No se modificaron sus archivos internos, políticas ni configuración para resolverlo.

El usuario todavía tendría que elegir cuenta, completar MFA/consentimiento y confirmar localmente el proyecto aislado exacto. No se solicitaron contraseñas, códigos OAuth, tokens ni Script ID en el chat o en el informe. No hay confirmaciones del usuario sobre OAuth/proyecto recibidas durante esta tarea.

No se comprobó conectividad a Google ni se obtuvo un error remoto de su API: el fallo registrado es el rechazo local de la solicitud, anterior al login. No se atribuye a Google, TLS, firewall ni al estado de su API.

## Cambios realizados

- Una carpeta temporal exclusiva vacía para autenticación, fuera de Git y de producción. Es preparación de almacenamiento, no un respaldo ni evidencia de OAuth.
- Copia local de este informe sanitizado.
- Única escritura remota prevista: coordinacion/staging/INFORME-004.md en la rama de intercambio por el conector de GitHub. Se preservan los informes anteriores y no se publican herramientas, autenticación, logs, respaldos, hashes o código Google.
- No se reinstaló clasp, no se cambió configuración global ni se añadieron cuentas o credenciales.

## No ejecutado

No se completaron OAuth, identificación de staging, lectura/descarga, comprobación de fuente ni hashes del respaldo. No se habilitó la API de Apps Script ni se solicitó cambiarla, dado que no se llegó a comprobar si era necesario.

No se ejecutaron clasp push/deploy/run ni operaciones equivalentes; tampoco API executable, cambio de cliente OAuth, cuentas de servicio o scopes del proyecto.

No se ejecutaron pruebas de reservas, suite/continuación, reservas/cancelaciones, correos, limpieza, borrado de propiedades/eventos o modificaciones de producción/main/calendarios/despliegues. No hubo commit/push mediante Git local ni PR.

## Siguiente paso

Reanudar exclusivamente el login en una sesión cuyo mecanismo oficial permita aprobar esa operación con el alcance real revisado por el usuario. Completar consentimiento en navegador sin intercambiar secretos por chat. Después, identificar con el usuario únicamente Innovae — Staging Reservas y descargar en una carpeta nueva fuera de Git; conservar el original, comprobar fuentes y calcular hashes solo localmente.

Siguen explícitamente pendientes, y fuera de esta autorización, cualquier escritura de código en Google y la continuación de pruebas reales de reservas.
