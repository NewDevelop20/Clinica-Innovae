# Informe 005 — Continuación de OAuth y respaldo de lectura de staging

Conclusión: PARCIAL. OAuth de clasp completado según la ejecución observada; respaldo pendiente de identificación del proyecto con el usuario.
Fecha UTC: 2026-12-22 12:50 UTC.
Tarea: TAREA-003.md; continuación desde esta sesión por instrucción expresa del usuario.
Rama: `coord/innovae-staging`.
Blob de TAREA-003 leído: `600166fc24be84d41db78cb7614409ebf521df58`.
Blob de INFORME-004 leído: `f87e29c94543ddf38d6c143cfe75bd504d7e9c25`.

## Ejecutado

- Leídos INFORME-004 y TAREA-003 de la rama de intercambio y revisado INFORME-003 local. Conservados los informes anteriores.
- Comprobado primero el mecanismo de aprobaciones con una petición oficial require_escalated para un comando inocuo que solo imprime un marcador. La herramienta aceptó la solicitud y el comando terminó con código 0.
- Reutilizada la instalación aislada de clasp 3.4.1. Consultadas su versión y ayudas de login y clone; código conjunto 0. No se reinstaló software.
- Revisado el código distribuido del cliente para confirmar opciones de almacenamiento, comportamiento del login y clonación. No se leyeron credenciales previas.
- Creado un nuevo destino exclusivo de autenticación dentro del workspace permitido, fuera de Git y de producción. Se seleccionó explícitamente con -A; no se usó logout ni se sobrescribió otra sesión.
- Explicados al usuario los permisos estándar amplios de clasp: Apps Script y despliegues, Drive, servicios de Google Cloud, lectura de logs y perfil. Estos permisos del cliente no autorizan escrituras de código dentro de esta tarea.
- Solicitada y aceptada la aprobación oficial del comando clasp login, con navegador OAuth, callback local y almacenamiento exclusivo de autenticación/salida. La salida completa se conservó localmente para evitar exponer cuenta o URL de autorización.
- El login terminó con código 0. Se comprobó únicamente la existencia del archivo nuevo de autenticación y la presencia del mensaje de éxito en la salida, sin mostrar contenido de credenciales, cuenta ni URL OAuth.
- Solicitada al usuario la confirmación del resultado OAuth y, después, que abriera localmente el proyecto exacto Innovae — Staging Reservas y confirmara su identidad antes de leer la configuración. No se recibió respuesta textual a estas solicitudes al preparar este informe.
- Consultado el inventario de ventanas para localizar la interfaz pertinente. El acceso de navegador del host no estaba disponible; existe Chrome nativo. No se abrió ni inspeccionó un proyecto Google, ni se automatizaron credenciales, MFA o consentimiento.
- Preparado este único informe remoto sanitizado. La verificación del commit se realiza después de su creación.

## Verificado

| Comprobación | Resultado | Evidencia sanitizada |
| --- | --- | --- |
| Solicitudes de aprobación admitidas en esta sesión | true | Petición oficial aceptada; prueba inocua con código 0 |
| Versión de clasp reutilizada | VERIFICADA | 3.4.1 |
| Ayudas de login y clone consultadas | true | Comando conjunto con código 0 |
| Almacenamiento nuevo fuera de Git y producción | true | Destino exclusivo creado dentro de la raíz permitida |
| Aprobación del login obtenida | true | Ejecución autorizada por la herramienta |
| Login ejecutado | true | Código de salida 0 |
| OAuth completado, evidencia del cliente | true | Login exitoso y archivo de autenticación creado |
| Confirmación textual del usuario sobre OAuth | NO RECIBIDA | Se distingue de la evidencia observada del cliente |
| Proyecto staging identificado conjuntamente | false | Pendiente de confirmación local del usuario |
| Script ID obtenido desde configuración del proyecto confirmado | false | No se obtuvo ni reutilizó ningún ID |
| Lectura/descarga de Google completada | false | No se ejecutó clone ni pull |
| Code/Código y manifiesto descargados y verificados | false | Sin descarga |
| Guardas/marcadores STAGING y STAGING_AUTOMATICO_V1 verificados | false | Fuente de Google no inspeccionada |
| Respaldo original intacto fuera de Git | false | No se creó carpeta de respaldo |
| Hashes SHA-256 calculados localmente | false | Sin archivos descargados |
| Número de archivos de Google descargados | 0 | Descarga pendiente |
| Informe revisado sin secretos | true | Solo adición documental prevista |

Los false de identificación, marcadores y respaldo indican pasos no completados; no demuestran ausencia de los marcadores en el proyecto. No se comprobaron propiedades ni calendario real.

## Permisos solicitados y obtenidos

Se usó el mecanismo oficial exec_command con sandbox_permissions=require_escalated en dos solicitudes:

1. Prueba inocua del mecanismo: sin red, sin lectura/escritura de archivos; aceptada y ejecutada.
2. OAuth oficial de clasp: accounts.google.com, oauth2.googleapis.com y API de perfil, apertura del navegador, callback local y escritura del nuevo almacenamiento de autenticación/salida; aceptada y ejecutada.

La justificación del login explicó que es una excepción por comando fuera del sandbox y que no garantiza la misma barrera técnica de archivos. No se cambió la política ni se solicitó acceso irrestricto para toda la sesión. La herramienta notificó que guardó prefijos de aprobación para la prueba y el comando exacto de login; no se interpretan como permiso general para Google, clonaciones ni otros comandos.

Todas las escrituras intencionadas se limitaron al workspace exclusivo. No se modificaron ACL, raíces permitidas, configuración global ni archivos internos del agente. No se solicitó aprobar una descarga mientras el proyecto siguiera sin identificar.

La negativa de INFORME-004 sigue siendo evidencia histórica de otra ejecución. En esta sesión sí se admitieron las aprobaciones; no se eludió aquel rechazo ni se reutilizaron aprobaciones GitHub/npm como autorización de Google.

## Pendiente y motivo de la pausa

El paso preciso pendiente es el 4 de TAREA-003: identificar localmente con el usuario el proyecto aislado exacto y obtener su Script ID de su configuración.

La tarea exige detenerse ante ambigüedad y no reutilizar IDs de capturas ni enumerar proyectos de producción. Como no se recibió la confirmación local solicitada, no se seleccionó un proyecto por suposición ni se inició descarga. El tiempo transcurrido no se ha tratado como confirmación.

El siguiente paso requiere que el usuario deje abierto y confirme Innovae — Staging Reservas. Después podrá leerse únicamente su configuración y solicitar la aprobación específica de una descarga de lectura a una carpeta nueva fuera de Git. Se conservará el original, se verificarán los archivos y marcadores de fuente y se calcularán hashes solo localmente.

No se determinó si hace falta habilitar la API de Apps Script. No se cambió esa opción; si la descarga lo exige, se requerirá autorización específica antes de habilitarla.

## Cambios realizados

- Nuevo almacenamiento exclusivo de autenticación de clasp y salida local del login; no se publican.
- Copia local de este informe sanitizado.
- Única escritura remota prevista: coordinacion/staging/INFORME-005.md en coord/innovae-staging, mediante el conector de GitHub. Se preservan los archivos anteriores.
- Sin checkout, commit ni push mediante Git local; sin PR ni ejecución de workflows. La adición documental en esta rama no coincide con el disparador push a main del workflow previamente revisado.

## No ejecutado

No se subió ni ejecutó código. No se ejecutaron clasp push, deploy, run, clone o pull, ni operaciones equivalentes de escritura/ejecución en el proyecto. No se modificaron despliegues, cliente OAuth, scopes del proyecto, API executable ni cuentas de servicio.

No se ejecutaron pruebas de reservas, suite/continuación, reservas/cancelaciones, correos, limpieza, borrado de propiedades/eventos ni cambios en producción, main o calendarios.

No se publican autenticación, logs, código Google, respaldos, hashes, identificadores privados ni datos de cuenta. No se afirma que el respaldo esté completado.
