# Tarea 007 — Cerrar integración y regresiones de valoración manual

Estado: LISTA PARA AGENTE LOCAL. Publicar INFORME-010.md.
Alcance: continuación LOCAL de TAREA-006, cero eventos/correos reales.

Leer INFORME-009.md y REVISION-009-CLOUD.md. El agente Cloud reprodujo las 39 pruebas
motor y completó 16 escenarios Chromium 390/1440, con motor real simulado. Esas
pruebas validan una candidata aislada, todavía no un cambio operativo integrado.
Usar adjuntos/TAREA-006-revision-cloud-v2.json para el portado y las reproducciones;
no aplicar las sustituciones obsoletas de horario/contrato del V1 sobre código nuevo.

## Trabajo necesario

1. Recuperar las carpetas privadas existentes sin reinstalar ni repetir OAuth. No
   modificar respaldos ni Google. Reconstruir en copia separada y comprobar anclas
   de sustitución exactas, formato de Code.gs frente a wrappers de staging y contrato
   del formulario. No duplicar funciones. La rama de coordinación no contiene el
   checkout Cloud completo; el V2 incluye base y candidata web para comparación.
2. Acotar el flujo nuevo mediante un perfil explícito del contrato/servidor, activo
   solo en fixture de la primera tabla en esta fase. El cliente no puede activarlo
   o desactivarlo por POST. Mantener el comportamiento anterior cuando el perfil
   está desactivado o el servicio no está en ese alcance. No derivar por accidente
   PRUEBA STAGING A–D ni otras tablas a una consulta médica nueva.
3. Preservar parseo, huella/idempotencia y metadatos de registros previos en el modo
   anterior; no tratar una declaración nueva ausente como cambio silencioso del
   payload histórico. Pruebas que lo demuestren. No migrar estados o eventos antiguos.
4. En modo nuevo conservar las reglas ya probadas: externa solo Javier, interna
   pendiente de comprobación, nueva/no acreditada/contradictoria a valoración,
   paciente no acredita revisión, confirmación administrativa explícita. Ocultar
   o señalar adecuadamente el checkbox en consulta inicial: no exigir otra valoración.
5. En web, habilitar nuevos campos SOLO con contrato compatible y perfil activo;
   conservar el formulario anterior al desactivarlo. Mantener 24 horas exactas,
   paso, margen, rechazo de respuestas tardías y concordancia disponibilidad/servicio.
   No habilitar tratamientos por este trabajo en el catálogo operativo.
6. Revisar la interfaz de la herramienta del chatbot: la falta del nuevo campo no
   debe convertirse en antecedente acreditado. Si el perfil está activo, trasladar
   la orientación estructurada; no abrir una vía de reserva de tratamiento que
   eluda la revisión. No hace falta CRM, historial real ni decisión clínica automática.
7. Ejecutar regresiones funcionales con perfil inactivo (catálogo ficticio anterior,
   creación/gestión/reintento, bloqueos y consulta/paciente) y los casos nuevos con
   perfil activo. Reutilizar la batería Cloud o un adaptador equivalente para UI
   390/1440 sobre la integración, no una página con respuestas siempre exitosas.
   Si hace falta instalar Playwright, usar registro oficial, instalación local
   aislada y aprobación de la herramienta; no usar acceso irrestricto. No confundir
   disponibilidad de Chrome nativo con inexistencia de alternativas de prueba.
8. Publicar solo INFORME-010.md y parche/módulos nuevos revisables sin secretos bajo
   coordinacion/staging/adjuntos, preservando informes anteriores. No subir fuente
   privada completa de Google ni respaldos. Distinguir resultados de candidatos
   anteriores de resultados de la integración actual, y pruebas no ejecutadas.

## Límites

No clasp push/deploy/run, ningún ayudante o función Google real, suites anteriores,
correos, reservas o cambios de API/scopes/configuración. No modificar main, producción,
despliegues ni estados STAGING_AUTOMATICO_V1 o STAGING_AUTO_CONT_V1. No conectar bases
de pacientes. Si una limitación impide integrar o reproducir, informar del archivo/
ancla o error concreto sin afirmar que quedó completo. El resultado debe ser una
candidata integrada verificable y un plan acotado para posible validación real
posterior, con número de eventos/correos y recuperación ante corte, sin ejecutarlo.
