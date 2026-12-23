# Tarea 006 — Implementar y probar el flujo de valoración manual, sin CRM

Estado: LISTA PARA AGENTE LOCAL por petición del usuario de usar el agente para
realizar automáticamente esta comprobación. Salida: INFORME-009.md.

## Decisión actual

El usuario aclara que no existe un programa de gestión clínica disponible y su
integración se pospone. No buscar ni conectar bases de datos. Se adopta comprobación
manual por la clínica; la automatización verifica derivaciones y controles del
sistema, no decide aptitud clínica ni acredita antecedentes por sí misma.

Leer PROPUESTA-PRIMERA-TABLA-MEDICINA.md y FLUJO-VALORACION-PREVIA.md. El usuario
aceptó los tiempos como base con sus salvedades. Equipo de la primera tabla:
consulta/valoración, Carmen o Dr. Javier Romero; los otros siete tratamientos, solo
Javier. Ante tratamiento en otra clínica, revisión previa obligatoria con Javier.
No aplicar por inferencia estas atribuciones a las otras tablas.

## Alcance de esta fase

Implementar una copia candidata LOCAL y probarla automáticamente con Calendar,
MailApp y respuestas de Google simulados. Sin subir código a Google, ejecutar
funciones reales de Apps Script ni enviar correos. La ejecución real posterior
necesita un plan concreto revisado; no forma parte de este trabajo de preparación.
No se requiere que el usuario compruebe manualmente cada botón de los casos locales.

## Fuente y preparación

1. Reutilizar la sesión local habilitada, herramientas y almacenamiento privados.
   Mantener intactos el respaldo de INFORME-006 y las copias de TAREA-005. La fuente
   de staging recibió la continuación aprobada en INFORME-008: no tomar el respaldo
   inicial como si fuera el estado remoto actual. Puede leerse por clasp el mismo
   proyecto staging para una copia fresca; solo lectura y aprobación específica si
   la herramienta lo exige. No inspeccionar otros proyectos ni registros reales.
2. Trabajar en carpetas privadas nuevas, no sobre el respaldo ni la copia con
   configuración original. Obtener el código web del repo por Git o conector y
   preparar una copia separada para pruebas. No cambiar main ni subir configuraciones.
3. Tener presente que los cambios preparados en Cloud no están en main: dos
   profesionales, ID carmen y doctor, siete tratamientos médicos de Javier y
   consulta de ambos. La rama de coordinación contiene la propuesta y esta tarea,
   no un despliegue. Mantener el ID doctor; no reasignar eventos históricos de alba.
4. Para pruebas usar contrato/servicios ficticios o una copia local del catálogo
   aceptado; marcarlo como fixture. No cambiar por ello las guardas del staging
   real ni presentar el catálogo local como aprobado/desplegado en producción.

## Comportamiento que implementar

- Recoger el antecedente del MISMO tratamiento: nunca realizado, realizado en Innovae,
  realizado en otra clínica o no se puede acreditar. «Ya soy cliente» no equivale
  a haber recibido ese tratamiento. Primera visita y procedencia son datos distintos.
- Cliente nuevo sin antecedente externo: primera consulta con Carmen o Javier.
- Antecedente externo: revisión con Javier incluso si existe ficha/clienta anterior.
  La restricción debe aplicarse también a «cualquier profesional», disponibilidad,
  creación por POST y reprogramación. No ofrecer Carmen para esa revisión médica.
- Mismo tratamiento declarado en Innovae: permitir solicitud del tratamiento con
  Javier, siempre PENDIENTE y con comprobación manual de valoración/antecedente aún
  necesaria. No darlo por acreditado solo por una casilla pública.
- Sin antecedente aplicable, duda o datos contradictorios: orientar a valoración;
  nunca confirmar directamente un tratamiento ni tratar como fallo de una base de
  datos inexistente. Si primera visita y antecedente interno se contradicen,
  no reconocer automáticamente el antecedente interno.
- El backend aplica la regla. Si el navegador intenta enviar tratamiento/profesional
  incompatible, rechazar de forma estructurada y orientar a la consulta adecuada,
  sin crear un evento con duración incorrecta. Las horas consultadas y el servicio
  que se termina solicitando deben coincidir: no convertir silenciosamente una
  cita de 90 minutos en valoración de 30 sin consultar la nueva disponibilidad.
- Añadir a la gestión de la clínica una comprobación explícita de valoración previa
  aplicable antes de CONFIRMAR el tratamiento. El backend debe exigir esa acción
  administrativa válida y conservar una constancia mínima, no una historia clínica.
  Una valoración inicial no requiere una segunda valoración previa.
- Una declaración del paciente, email/número conocido, campo POST inventado o botón
  de aceptación del paciente nunca sustituye esa comprobación administrativa. No
  inferir aptitud clínica ni plazo de validez inventado para antecedentes antiguos.
- Conservar confirmar/rechazar/modificar, rotación de tokens, comprobación bajo lock,
  idempotencia, fecha/horarios, duraciones y margen. Una reprogramación no debe dar
  por comprobado un antecedente que seguía pendiente. No perder el motivo de derivación.
- Mostrar textos sencillos sobre siguiente paso y pendiente de clínica. No exponer
  antecedentes, coincidencias de pacientes o detalles clínicos en consultas públicas
  a partir de email/teléfono. Usar solo datos ficticios en pruebas y sus evidencias.

## Pruebas automáticas mínimas

Usar el motor real de la copia candidata con servicios simulados, además del
navegador en escritorio y móvil. No limitarse a comparar strings o a probar una
función clasificadora sin comprobar las rutas que crean/confirman solicitudes.

1. Nueva clienta: solo valoración inicial, profesional válido y duración correcta.
2. Antecedente del mismo tratamiento en Innovae: solicitud PENDIENTE, no confirmada.
3. Clínica no puede confirmar ese tratamiento sin comprobación manual explícita.
4. Acción administrativa válida con comprobación: puede confirmar; deja evidencia mínima.
5. Paciente no puede confirmar ni falsificar el campo de comprobación clínica.
6. Antecedente externo: valoración médica solo Javier; POST con Carmen y selección
   «cualquiera» no eluden la restricción, tampoco al reprogramar.
7. Clienta anterior sin antecedente aplicable y declaraciones contradictorias:
   valoración, sin acceso directo al tratamiento.
8. Primera consulta no exige otra valoración y conserva opción Carmen/Javier cuando
   no es revisión médica por antecedente externo.
9. Rechazo, modificación, disponibilidad, reintento sin duplicados y estados/token
   mantienen las protecciones anteriores; no crear con duración del servicio equivocado.
10. UI en 390 y 1440 px: campos, derivación, profesional, cambio de hora, mensajes y
    ausencia de falso éxito. Ninguna solicitud a Google real durante la batería.

## Entrega

Publicar INFORME-009.md con cambios, casos y resultados reales de tests locales,
comandos sanitizados, archivos afectados y pendientes. Incluir patch/diff revisable
bajo coordinacion/staging/adjuntos si es posible: solo cambios escritos para esta
tarea, sin fuente privada completa ni contexto con emails, IDs, URLs, propiedades,
auth o datos de Google. Se permite compartir estos parches NUEVOS sin secretos
para revisión Cloud; no se autoriza subir el proyecto descargado o respaldos.

Si no se puede producir un parche seguro, informar y conservarlo localmente; no
ocultar cambios ni declarar integración lista. El informe debe permitir distinguir
casos ejecutados, fallidos y pendientes. No declarar superada una prueba de Google
por pasar una simulación. No cambiar el límite de cero correos/eventos reales en
esta fase ni activar la suite/continuación anteriores, que ya están cerradas.
