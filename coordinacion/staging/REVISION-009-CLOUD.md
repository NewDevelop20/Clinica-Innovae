# Revisión Cloud de INFORME-009

Estado: candidata validada en simulación; integración final pendiente. No desplegable.
El informe original del agente local se conserva sin cambios.

## Reproducción del motor

El agente Cloud aplicó las 19 sustituciones del adjunto V1, comprobando una única
coincidencia por ancla, sobre una copia generada con el código actual de Cloud y
sus guardas de staging. Añadió el módulo y montó el fixture médico en VM, con
Calendar, MailApp y demás servicios exclusivamente en memoria. La guarda real se
conserva y se comprueba por separado; solo el adaptador simulado sustituye su
comprobación de recursos. Se reprodujeron las 39 pruebas: 39 pass, cero fallos.

No se descargó ni modificó Google para esta revisión. La base procede del generador
local Cloud, no de una nueva lectura de la cuenta del usuario.

## Portado de la candidata web para prueba

La base web de V1 es anterior al formulario actual. No se aplicaron sus sustituciones
obsoletas de horario fijo ni versión de contrato. Se conservaron el paso configurable,
las 24 horas exactas y contrato v3 del formulario actual; se añadió comprobación de
que la disponibilidad corresponda al servicio realmente solicitado. Los demás
cambios compatibles se aplicaron con ancla única en una copia separada.

Se añadieron los campos de V1 a una copia del HTML actual, ocultando el selector
interno del servicio derivado. Esta candidata está separada del código operativo.
Se preparó un servidor de pruebas local conectado al mismo motor VM, no un stub que
respondiese siempre éxito. Se sirvió la plantilla real de gestión con un adaptador
local para las expresiones de Apps Script y google.script.run simulado.

## Navegador ejecutado

Chromium headless en 390 y 1440 px, fecha de prueba fija y todos los accesos HTTPS
interceptados/abortados. Google JSONP, POST iframe y RPC de gestión responden desde
el motor simulado. No hay peticiones efectivas a servicios de Google ni envío real.

16 escenarios: cinco perfiles por ancho (nueva, interna, externa, no acreditada y
contradictoria), más error/reintento, respuestas tardías al cambiar recorrido y
catálogo inválido por ancho. Resultado: 16 superados. Las rutas se comprueban contra
el estado del motor, duración real del evento simulado y profesional asignado.

En ambos anchos, la aceptación del paciente conserva PENDIENTE sin comprobación;
la gestión de clínica rechaza confirmación sin marcar la comprobación y confirma
al marcarla con acción administrativa válida. Se comprueba persistencia de esa
constancia mínima. Los datos son ficticios.

En la primera revisión visual, el servidor de pruebas omitía charset en su cabecera
HTML y causaba texto mal decodificado. Se corrigió SOLO el transporte local a UTF-8,
se repitió la batería (16/16) y se comprobó la captura de móvil. No se atribuye ese
fallo del adaptador a Google ni a la plantilla real de producción.

## Pendientes de integración detectados

1. El módulo V1 clasifica globalmente: no contiene una activación acotada al perfil
   de primera tabla. Integrarlo así podría derivar a consulta servicios del catálogo
   ficticio previo y otras tablas. Hace falta alcance explícito y regresiones.
2. La modificación de parsing/huella de idempotencia afecta también entradas antiguas
   si se activa globalmente. Debe conservarse la semántica del perfil anterior cuando
   el flujo nuevo no esté activo; no migrar registros previos por suposición.
3. El checkbox administrativo aparece también en la consulta inicial. Debe mostrarse
   como requisito solo donde corresponda, manteniendo accesible la confirmación de
   una primera valoración sin exigir otra valoración anterior.
4. No se ha aplicado el módulo al Code.gs operativo ni al formulario operativo del
   repositorio, ni corrido las baterías generales sobre tal integración. Los 39+16
   resultados acreditan la candidata aislada y su portado web, no esa integración.

## Entrega

`adjuntos/TAREA-006-revision-cloud-v2.json` aporta la candidata web portada, la base
web usada para comparar, sustituciones/módulo backend, fixture, pruebas y adaptadores
simulados para reproducir la revisión. No contiene fuente privada completa de Google,
credenciales, IDs de recursos ni datos de pacientes. La fuente del backend debe
reconstruirse en una copia aislada; detenerse ante cualquier ancla no única.

TAREA-007 solicita únicamente cerrar esa integración y sus regresiones con datos
simulados. Sin nuevas operaciones reales, sin borrar estados de suites anteriores
y sin afirmar que el requisito clínico se comprueba automáticamente.
