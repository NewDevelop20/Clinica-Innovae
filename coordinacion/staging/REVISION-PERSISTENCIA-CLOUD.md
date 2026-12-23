# Revisión Cloud — Guardado de presupuesto antes de efectos

Se encontró y reprodujo un caso adicional en simulación sobre la candidata V1:
una escritura transitoria fallida del informe justo antes del primer correo no
bloqueaba el contexto. El núcleo capturaba la excepción y podía intentar el aviso
siguiente. La prueba esperaba cero envíos y observó uno; la suite terminaba DETENIDA,
pero faltaba detener ese aviso posterior al fallo de persistencia.

## Corrección y pruebas

El ayudante de guardado ahora marca bloqueada la ejecución en memoria ante un error
de PropertiesService y añade únicamente falloPersistencia=true al informe seguro.
No se copian excepciones privadas. Los siguientes adaptadores de creación/correo
rechazan efectos mientras el contexto está bloqueado. Si persiste el fallo de
propiedades, queda la reclamación previa y no se reinicia la suite automáticamente.

Resultado local: **184/184 pruebas Node superadas**, incluidas 12 del ejecutor.
Los tres casos nuevos cubren fallo al guardar antes de creación, antes del primer
correo y antes del segundo correo tras uno aceptado. Se conserva el evento propio
para revisión, configuración restaurada y no repetición. El test portable del Code.gs
generado V2 supera 12/12 casos. No se repiten las pruebas UI/chatbot: no cambia su
código ni el núcleo web; el cambio pertenece al ayudante exclusivo de staging.

## Entrega nueva, sin sustituir el material histórico

Commit Cloud: 0112856, rama local feat/valoracion-manual-integrada.
Adjunto: adjuntos/TAREA-008-runtime-cloud-v2.json.

- SHA-256 JSON: `287d1d02baae7c9e515ba95a7187582d830a5e25daff2057e7e117e642a75abd`
- SHA-256 Code.gs: `1f4be6df0f3f5843b5cfcbc63b00531251aaf4c3cc8fa6b1a697a54924ef43e6`
- STAGING_BUILD: `2a037048f1269ec983bc12e673517985c4b48e09637bc97f02b0a6d349f38350`

Código nuevo preparado en Cloud y revisado sin correo personal literal ni URL privada
/exec; no proviene de una descarga de Google. Se conserva V1 e INFORME-012-CLOUD como
evidencias anteriores. No se afirma que sus nueve pruebas anteriores cubrieran este
fallo: se añade la reproducción posterior y su corrección explícita.

No se ha actualizado ni ejecutado Google. Este adjunto NO autoriza otro push, no
cambia TAREA-009 ni el presupuesto 3/1/11. TAREA-011 debe analizar primero los logs
locales del push V1 sin operaciones Google ni sustituir sus copias de evidencia.
Una futura tarea de actualización deberá seleccionar explícitamente V2; el
coordinador PREPARACION_LOCAL no debe instalar ninguna de las dos candidatas.

Continúa pendiente INFORME-014 con evidencia real del arranque del coordinador.
No se ha publicado una cola ni declarado conexión automática operativa por deducción.
