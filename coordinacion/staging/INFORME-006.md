# Informe 006 — Respaldo de lectura de staging completado

Conclusión: COMPLETADO para el alcance de TAREA-003: OAuth, identificación local y respaldo de lectura.
Fecha UTC: 2026-12-22 12:58 UTC.
Rama de intercambio: `coord/innovae-staging`.
Tarea: TAREA-003.md, blob `600166fc24be84d41db78cb7614409ebf521df58`.
Salida INFORME-006.md por instrucción expresa del usuario; se conservan todos los informes anteriores.

## Ejecutado

- Continuada la misma sesión de INFORME-005, que acreditó clasp 3.4.1, ayudas consultadas y OAuth oficial completado. Se reutilizó su autenticación exclusiva, sin reinstalar herramientas ni iniciar otro consentimiento.
- El usuario confirmó en su mensaje que tenía abierto el proyecto Innovae — Staging Reservas y autorizó obtener su identificador desde la configuración y descargar únicamente el respaldo de lectura.
- Comprobado en la ventana local que el nombre visible coincide exactamente. Abierta Configuración del proyecto y leído el campo ID de script de ese proyecto. No se reutilizó un ID de capturas anteriores ni se enumeraron proyectos de producción. No se modificó ninguna opción de configuración.
- El acceso especializado de navegador no estaba disponible; se usó la interfaz nativa de Chrome. Una acción fue detenida por detección de entrada del usuario y una lectura falló; se recuperó la ventana y se obtuvo un estado nuevo antes de continuar. No se pulsaron Ejecutar, Depurar, Guardar ni Implementar.
- Conservado el identificador únicamente en almacenamiento local privado fuera de Git. No se publica.
- Preparada una carpeta nueva y exclusiva fuera de Git y de producción, con comprobación previa para no sobrescribir un destino existente.
- Solicitada y aceptada la aprobación oficial para un único clasp clone del proyecto confirmado, reutilizando la autenticación exclusiva. El comando terminó con código 0 y mensaje de clonación correcta; su salida completa se conserva solo localmente.
- Verificados mediante lectura de archivos Código.js y appsscript.json. El manifiesto se pudo interpretar como JSON válido. La exportación produce extensión .js para la fuente Apps Script.
- Inspeccionada la fuente sin ejecutarla: contiene exigirStaging_ y exigirPropietario_, comprobaciones de entorno e identidad, marcadores ficticios de profesionales/tratamientos y STAGING_AUTOMATICO_V1.
- Conservada la descarga original intacta. Calculados hashes SHA-256 de los tres archivos locales y guardados en un inventario separado del original. Una comparación posterior confirmó coincidencia de los tres hashes.

## Verificado

| Comprobación | Resultado | Evidencia sanitizada |
| --- | --- | --- |
| Versión de clasp reutilizada | VERIFICADA | 3.4.1, comprobada en la continuación anterior de esta sesión |
| OAuth completado | true | Login previo con código 0 y archivo de autenticación; ahora lectura autenticada completada |
| Proyecto staging identificado con el usuario | true | Confirmación del usuario y nombre exacto observado localmente |
| Script ID obtenido desde configuración | true | Campo ID de script del proyecto confirmado; valor no publicado |
| Aprobación de descarga solicitada y obtenida | true | Mecanismo oficial require_escalated aceptado |
| Lectura/descarga completada | true | clasp clone con código 0 y mensaje de éxito |
| Fuente y manifiesto presentes | true | Código.js y appsscript.json |
| Manifiesto JSON válido | true | Lectura e interpretación local, sin ejecutar el proyecto |
| Fuente con guardas y marcadores STAGING | true | Inspección estática de guardas, entorno y datos ficticios |
| STAGING_AUTOMATICO_V1 presente en fuente | true | Búsqueda estática |
| Archivos de Google descargados | 2 | Una fuente y un manifiesto |
| Archivos locales del respaldo | 3 | Dos archivos de Google y configuración local generada por clasp |
| Respaldo original fuera de Git, conservado intacto | true | Sin edición posterior; comparación con inventario inicial coincidente |
| Hashes SHA-256 calculados y guardados localmente | true | Tres archivos; valores no publicados |
| Propiedades/calendario real comprobados | NO EJECUTADO | La lectura de fuente no verifica el estado del runtime |
| Informe sin secretos | REVISADO | Única adición documental prevista |

La confirmación del usuario identifica el proyecto. El éxito de la descarga y las verificaciones de archivos son evidencias observadas por el agente. La presencia de guardas en la fuente no demuestra que sus comprobaciones se hayan ejecutado ni que las propiedades reales tengan valores correctos.

## Permisos solicitados y obtenidos

Se solicitó exec_command con sandbox_permissions=require_escalated exclusivamente para descargar el proyecto staging identificado mediante script.googleapis.com y, si fuese necesario renovar la sesión, oauth2.googleapis.com. La solicitud explicó el destino local, la reutilización de autenticación y la ausencia de subida o ejecución de código.

Aprobación obtenida: true. Comando ejecutado: true. Solicitud pendiente: ninguna. La herramienta notificó que guardó un prefijo para el comando concreto aprobado; no se interpreta como acceso general a Google.

Es una excepción por comando fuera del sandbox: no garantiza conservar la misma barrera técnica de archivos durante ese comando. Todas las escrituras intencionadas quedaron dentro del workspace exclusivo, separadas de Git y producción. No se ampliaron raíces, ACL ni políticas globales.

La API permitió la lectura; no fue necesario solicitar ni realizar su habilitación. No se cambiaron cliente OAuth, scopes del proyecto ni API executable.

## Cambios realizados

- Carpeta local exclusiva con la descarga original del proyecto y la configuración local de clasp.
- Inventario local de hashes separado del original, identificador local privado, salida local de clonación y ayudante de verificación estática. Ninguno se publica.
- Posible renovación normal de la autenticación por el cliente, si fue necesaria; no se inspeccionó el contenido de credenciales para determinarlo.
- Copia local de este informe sanitizado.
- Única escritura remota prevista: coordinacion/staging/INFORME-006.md en la rama de intercambio mediante el conector de GitHub. La verificación del commit se realiza después de crear el archivo.
- Sin commit/push mediante Git local ni PR. No se solicitaron workflows; esta adición documental en la rama de coordinación no coincide con el disparador push a main previamente revisado.

## No ejecutado

No se subió ni ejecutó código. No se ejecutaron clasp push, deploy, run ni equivalentes. No se ejecutaron pruebas de ninguna clase, suites ni continuaciones de reservas.

No se crearon/cancelaron reservas, enviaron correos, borraron eventos o propiedades, ni modificaron producción, main, calendarios o despliegues. No se ejecutaron funciones de diagnóstico del proyecto; cualquier registro ya visible en el editor era previo a esta intervención.

No se publican código Google, respaldo, configuración clasp, autenticación, logs, hashes, IDs privados, datos de cuenta ni rutas personales.

## Cierre

El objetivo de configuración y respaldo de lectura de TAREA-003 queda completado. El original y su inventario de hashes permanecen locales, fuera de Git. Cualquier escritura de código en Google o continuación de pruebas requiere una tarea y autorización posteriores; no forma parte de este resultado.
