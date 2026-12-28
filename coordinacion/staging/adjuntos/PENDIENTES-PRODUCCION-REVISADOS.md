# Pendientes antes de producción — revisión del 28 de diciembre

El catálogo operativo conserva las 27 opciones PENDIENTE y la web mantiene su modo
de pruebas. Existe staging privado y hay evidencia de varias pruebas reales del
flujo anterior; la nueva candidata de valoración manual V3 solo está verificada en
simulación. No se publica producción ni se activa el catálogo por estos resultados.

## Decisiones recibidas y pendientes clínicos

- La primera consulta/valoración puede ser con Carmen o Javier Romero. Los siete
  tratamientos de medicina estética de la primera tabla corresponden a Javier y
  requieren valoración previa; la consulta inicial no requiere otra valoración.
- Ser clienta conocida o aportar contacto no acredita un antecedente aplicable.
  Una declaración de tratamiento previo en Innovae queda pendiente de comprobación
  manual de la clínica. Un antecedente externo obliga revisión médica con Javier.
  No existe CRM ni verificación automática de historias clínicas en esta fase.
- Quedan por confirmar las duraciones operativas y las otras filas de la matriz.
  Las estimaciones documentadas no se convierten en tiempos clínicos aprobados ni
  abren tratamientos. Mantener sin habilitar lo que siga pendiente.
- Revisar solicitudes históricas sin profesional o permiso de paciente. No reasignar
  sus IDs, migrar antecedentes ni dar por comprobada una valoración automáticamente.
- Confirmar titular, datos legales y retención, incluida la conservación de eventos
  confirmados en Calendar. No prometer borrado universal del historial.

## Validación pendiente de la candidata nueva

191 pruebas Node completas y 19 específicas sobre el archivo generado exacto pasan
en Cloud. Los servicios Google de esas pruebas son simulados. Las pruebas reales
anteriores de capacidad, idempotencia, concurrencia, margen y restricciones no
acreditan por sí mismas la integración médica nueva. Ver PENDIENTES-STAGING.md.

Falta contrastar e instalar la candidata exacta en el proyecto aislado y verificar
el flujo médico real, sus notificaciones y el transporte HTTP/RPC de la versión
correspondiente. Mantener presupuesto y evidencia separados. No ejecutar una suite
nueva borrando propiedades de una suite anterior ni cambiar el endpoint público.

## Límites operativos que se conservan

- LockService serializa este proyecto; no impide ediciones externas en Calendar.
- Calendar y Properties no forman una transacción distribuida. Hay compensación
  para fallos simples; respuestas perdidas, persistencias ambiguas o fallos de
  restauración requieren reconciliación. No prometer atomicidad general.
- Los cambios vuelven a PENDIENTE, rotan permisos y envían propuestas/avisos según
  el flujo implementado. Aceptar como paciente no aprueba administrativamente un
  tratamiento ni sustituye la comprobación manual; cambiarlo la invalida de nuevo.
- Quien carezca de email o permiso de paciente debe contactar con la clínica.
  Los enlaces son permisos de gestión: conservarlos privados y no publicar tokens.
- Propiedades y correo tienen cuotas; honeypot e idempotencia no equivalen a una
  protección distribuida contra abuso. Evaluar volumen y control de acceso antes
  de abrir el servicio, sin inventar capacidad no probada.
- Los años posteriores a 2027 siguen sin calendario verificado y se bloquean por
  defecto. No convertir una prueba futura en apertura automática del año.
- IA, Cloud Run y WhatsApp no se activan en esta preparación. La coordinación por
  Git no concede al ejecutor acceso Google ni amplía sus controles locales.

La batería de implementación del coordinador en Windows quedó bloqueada por EPERM:
cero casos ejecutados en ese encargo. Las revisiones textuales y el transporte de
informes sí funcionaron; resolver la escritura requiere revisar la sesión oficial,
sin retirar controles o repetir automáticamente el trabajo bloqueado.
