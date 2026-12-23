# Tarea 011 — Diagnóstico local del intento de subida fallido

Estado: PREPARADA PARA ASIGNAR cuando TAREA-010 confirme el protocolo de cola y el
arranque real. No ejecutar automáticamente por descubrir este archivo. Alcance
PREPARACION_LOCAL; no es autorización para otra subida ni operación Google.
Informe esperado: INFORME-015.md, con identificador de trabajo asignado por la cola.

## Contexto comprobado

INFORME-012: un push de TAREA-008 falló, sin causa adicional visible tras reason.
La verificación inmediata también falló y require_escalated fue rechazado porque
sandbox_approval=false. No se inició la suite.
INFORME-013: una descarga posterior sí terminó con éxito mediante el comando de
lectura ya permitido. Confirmó la fuente ANTERIOR exacta y manifiesto intacto.
No se repitió push ni se ejecutó el nuevo runtime. Esto resuelve el estado remoto
observado entonces, pero no identifica por sí mismo la causa del fallo de subida.

## Trabajo autorizado, solo local

1. Leer los logs privados YA EXISTENTES del único push fallido y descarga fallida
   de .local-tarea-008 y del comando correcto de .local-tarea-009. No abrir archivos
   de autenticación ni mostrar cuentas, tokens, cabeceras, endpoints privados o IDs.
   No publicar logs brutos. No repetir comandos Google para producir nuevos logs.
2. Revisar la invocación exacta y la ayuda de clasp 3.4.1 instalado. Comparar
   directorios de ejecución, opción de autenticación explícita, versión efectiva,
   opciones y código de salida. Informar solo booleans o nombres de opciones públicos,
   nunca rutas/argumentos que revelen configuración privada.
3. Si los logs contienen códigos de error de sistema/transporte (p. ej. EACCES,
   ENOTFOUND, ECONNRESET, ETIMEDOUT) o estado HTTP, registrar SOLO códigos y qué
   operación los produjo. No inferir OAuth/API/TLS/firewall a partir de reason vacío.
   Si no existe esa evidencia, decir CAUSA_NO_DETERMINADA.
4. Inspeccionar, si resulta útil, la implementación LOCAL distribuida de clasp que
   da formato al error del contenido. Solo lectura de código del paquete ya instalado,
   sin instalaciones, descargas, parches ni ejecución de solicitudes. Identificar qué
   campos podría haber omitido la salida. No modificar ni instrumentar credenciales.
5. Revisar los permisos efectivos OBSERVABLES de la sesión que realizó cada comando,
   sin leer ficheros secretos ni cambiar política/configuración. Distinguir prefijo
   de lectura previamente aprobado, permiso general de red y autorización de una
   escritura. Una lectura que funciona no demuestra que la escritura esté permitida.
6. Verificar de nuevo SOLO LOCALMENTE que la candidata y manifiesto preparados
   permanecen intactos respecto a sus inventarios. No descargar nada ni consultar
   propiedades, eventos, correo o runtime Google.
7. Preparar una recomendación concreta para un futuro intento autorizado, basada
   en evidencia. Si no puede determinarse la causa sin una nueva operación real,
   indicar qué comprobación acotada falta y sus efectos; NO ejecutarla. No sugerir
   acceso irrestricto ni cambios globales como solución genérica.

## Informe sanitizado

Publicar únicamente INFORME-015.md y, si el coordinador lo requiere, su acuse de
trabajo conforme al protocolo acordado, en coord/innovae-staging. Separar hechos,
inferencias y desconocidos. Indicar cero comandos Google, cero pushes, cero
invocaciones de suites y cero cambios de permisos en esta intervención.
No publicar fuentes/respaldos de Google, hashes privados, logs brutos o credenciales.
No repetir OAuth ni instalaciones, modificar main/producción/despliegues/API/scopes,
limpiar recursos, borrar claves o ampliar el presupuesto 3/1/11 pendiente.
