# Tarea 004 — Incorporar y ejecutar la continuación acotada en staging

Estado: AUTORIZADA POR EL USUARIO para el alcance exacto siguiente.
Salida: INFORME-007.md en esta rama, conservando todos los informes anteriores.

## Autorización y objetivo

Tras revisar INFORME-006, el agente Cloud pidió autorización concreta para que el
agente local incorporase la continuación únicamente en staging y la ejecutase,
con máximo una reserva adicional y tres correos previstos. El usuario respondió
«Sí». Esta tarea materializa esa autorización; no concede acceso a producción.
No se requiere volver a pedir confirmación general de ese mismo alcance, aunque
siguen vigentes las aprobaciones específicas que exija la herramienta local.

Único proyecto: Innovae — Staging Reservas, identificado localmente en INFORME-006.
Único destinatario: el ya autorizado y guardado en STAGING_EMAIL, que las guardas
comparan con EMAIL_AVISOS. No copiar su valor al informe ni elegir otro destinatario.

## Código aprobado

Adjunto en esta rama: adjuntos/Continuacion-automatica-STAGING-v1.txt.
SHA-256 del adjunto:
5b613723aea4a4ac251c3d054ffeda57d821454d28eec258a53963a049d5b444

Es fuente preparada por el agente Cloud, sin valores privados, validada dentro de
109 pruebas Node con servicios simulados. No es código descargado de Google.
No sustituye la aplicación: se añade al final de su única fuente existente.
Define sinEventoActivoAutomatico_, consultarContinuacionAutomaticaStaging y
continuarPruebasAutomaticasStaging. No renombrar funciones ni inventar reinicios.

## Preparación antes de escribir en Google

1. Leer INFORME-006 y recuperar instalación/autenticación, Script ID y respaldo
   desde el almacenamiento privado de esa misma sesión. No publicar esos valores.
   Mantener intactos el respaldo original y su inventario.
2. Consultar ayuda de clasp 3.4.1 sobre push y estado de archivos. Solicitar las
   aprobaciones de comandos/red necesarias por el mecanismo oficial; no asumir que
   permisos de lectura conceden escritura. Explicar que push actualiza la fuente
   del proyecto, no crea un despliegue. No usar acceso irrestricto ni --force.
3. Descargar una copia fresca del mismo proyecto en una carpeta nueva fuera de
   Git. Compararla localmente con el respaldo verificado (fuente y manifiesto).
   Si cambiaron desde INFORME-006, DETENERSE y reportar la diferencia sanitizada,
   sin sobreescribirla. No publicar el código descargado ni hashes del respaldo.
4. Descargar el adjunto con el conector de GitHub o Git autorizado, verificar su
   SHA-256 y comparar sus funciones con la fuente. Si ya hay funciones con esos
   nombres, no duplicarlas ni sobrescribirlas: si son iguales usar lo existente;
   si difieren, detenerse. No ejecutar el adjunto desde la rama Git como JS local.
5. En una copia de trabajo privada separada del respaldo, añadir SOLO ese adjunto
   a la fuente Código.js/Code.gs exportada (nombre exacto local). Preservar todos
   los bytes del contenido previo y del manifiesto. Comparar que el diff es solo
   esa adición. Comprobar sintaxis sin ejecutar Apps Script localmente, y verificar
   que clasp solo incluirá los archivos originales, sin logs, auth o respaldos.

## Actualización y ejecución autorizadas

6. Ejecutar un push de clasp al MISMO Script ID staging desde esa copia aislada,
   únicamente si las verificaciones anteriores pasan. Preservar manifiesto,
   propiedades, guardas y código previo. No desplegar ni cambiar versiones web,
   scopes, APIs o acceso. Si push da error/resultado incierto, consultar por lectura
   el código remoto para verificar el efecto antes de cualquier nuevo intento.
7. Descargar/leer la fuente resultante para comprobar que coincide con la fuente
   anterior más la adición prevista. No continuar ante diferencias inesperadas.
8. En el editor de Apps Script del proyecto confirmado, seleccionar
   continuarPruebasAutomaticasStaging y ejecutar UNA VEZ. Usar control de UI
   disponible en el agente local; no habilitar API executable ni usar clasp run.
   Si el control UI no está disponible, pedir al usuario únicamente ese clic y
   conservar el resto del trabajo automático. No ejecutar la suite original.
9. Registrar el JSON sanitizado del resultado. Si hay timeout, duda o corte, NO
   volver a invocar la ejecución: seleccionar consultarContinuacionAutomaticaStaging
   y consultar únicamente lo guardado. No borrar ninguna propiedad ni intentar
   manualmente los casos detenidos. Una consulta no puede acreditar un caso que
   no se ejecutó. No interpretar EN_CURSO como éxito.

## Efectos esperados y límites

La continuación verifica por lectura la cancelación histórica y la ausencia del
evento en agenda; nunca repite aquella cancelación. Conserva STAGING_AUTOMATICO_V1
intacto y reclama STAGING_AUTO_CONT_V1 antes de operar. Ejecuta solamente:
HUECO_CANCELADO_LIBRE, SEGUNDA_SOLICITUD y RECHAZO_CLINICA.

Como máximo crea una nueva solicitud ficticia y se prevén tres correos al único
destinatario autorizado. Si completa, la nueva solicitud queda RECHAZADA y sin
evento activo. Si falla conserva los efectos existentes y no continúa ni limpia.
La presencia de un objeto por ID no equivale a presencia en la agenda; el código
comprueba estado terminal, permiso revocado y ausencia en el rango correspondiente.

No borrar eventos previos, índices o propiedades de pruebas. No ejecutar otros
ayudantes, suite original, limpieza ni cambios de configuración. No tocar producción,
main o el despliegue web. No leer Gmail: recepcionCorreoVerificada sigue false
hasta una comprobación separada del usuario. Si Google pide permisos nuevos no
previstos o cambios OAuth/scopes, detenerse y explicarlos antes de aceptar.

## Informe 007

Publicar únicamente INFORME-007.md sanitizado por el conector o Git en la misma rama.
Incluir verificación de adjunto y respaldo intacto, comparación de fuente remota,
fuente actualizada o ya presente, ejecución real o pendiente, casos/resultados del
JSON, estado original conservado, efectos observados y permisos obtenidos. No subir
código Google, configuraciones, logs brutos, tokens, URLs privadas o IDs.
Distinguir COMPLETADA, DETENIDA, BLOQUEADA y NO EJECUTADA. La suite original sigue
siendo un informe histórico detenido: el éxito de la continuación completa el
recorrido con verificación posterior, no convierte en exitosa aquella ejecución.
