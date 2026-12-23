# Tarea 009 — Verificar remoto tras el push fallido de TAREA-008

Continuación de TAREA-008 y del alcance que el usuario ya autorizó. Leer INFORME-012.md
antes de actuar. Publicar INFORME-013.md. No repetir el push, instalar herramientas,
renovar OAuth ni modificar políticas/APIs/scopes/despliegues.

## Bloqueo observado

El único push terminó con error y no se pudo descargar la verificación. La política
automática rechazó require_escalated porque la sesión tenía sandbox_approval=false.
Esto no acredita que el código remoto sea nuevo ni que sea anterior. La suite nueva
no se invocó; no inferir el estado de su clave sin consultarlo.

Usar una sesión local que admita las aprobaciones oficiales necesarias. Comprobar los
permisos efectivos; no asumir que la autorización del chat cambia la política.
No usar acceso irrestricto, cambiar políticas administradas ni otra vía de escritura
para evitar un rechazo. Si la sesión vuelve a rechazar el mecanismo oficial, detener
la operación bloqueada y comunicar el motivo concreto. No reiterar el mismo intento.

## Primera fase: exclusivamente lectura remota

1. Reutilizar clasp, autenticación e identificador privados de la tarea anterior y
   las copias .local-tarea-008 fuera de Git. No mostrar credenciales, IDs o URLs.
2. Solicitar, si corresponde, aprobación oficial para UNA descarga de verificación
   del mismo proyecto Apps Script a una carpeta privada nueva. No subir ni ejecutar
   código. Conservar todas las copias y logs anteriores. Si no puede obtenerse una
   lectura verificable, publicar el bloqueo y detener sin efectos.
3. Comparar privadamente la fuente remota con los bytes exactos de la candidata de
   TAREA-008 y el manifiesto con el respaldo fresco anterior. Comprobar identidad
   del proyecto y número de módulos: no deben aparecer duplicados o cambios ajenos.
   Publicar solo resultados booleanos, no hashes del respaldo ni su contenido.
4. Si la fuente sigue siendo la anterior, es distinta o el manifiesto difiere:
   detener, informar de la comparación y NO repetir el push. Una nueva escritura
   requiere revisión del fallo; esta tarea no la incluye.

## Continuación condicional del alcance ya autorizado

Solo si la fuente remota coincide exactamente con la candidata aprobada y el
manifiesto permanece idéntico, continuar los pasos 8–11 de TAREA-008 sin ampliar su
alcance: editor oficial, plan de solo lectura y UNA ejecución de la suite nueva.
No usar clasp run, deploy, API executable, enlaces de los correos ni suites históricas.
Si no se puede manejar la interfaz oficial, informar del bloqueo; no sustituir la
sesión del usuario ni leer sus credenciales por PowerShell.

Consultar antes el estado con consultarValoracionManualStaging. Si hay un estado
previo EN_CURSO, DETENIDA o COMPLETADA, solo consultar y reportar; no ejecutar de
nuevo ni borrar propiedades. Si devuelve SIN_EJECUTAR y el plan confirma cuota y
recursos correctos, ejecutar ejecutarValoracionManualStaging UNA VEZ, como ya autorizó
el usuario: hasta tres creaciones ficticias, un evento propio activo a la vez y once
intentos de correo al único destinatario previamente configurado. No son reservas
adicionales a otro presupuesto: es la misma ejecución pendiente de TAREA-008.

Ante corte/fallo, solo consultar el resultado y conservar evidencias. No limpiar ni
reintentar efectos. Las comprobaciones de aislamiento/propietario/destinatario deben
superarse realmente; no modificarlas para que pasen. No leer Gmail en esta tarea.

## Informe

Publicar únicamente INFORME-013.md en coord/innovae-staging. Separar lectura real,
comparación, permisos efectivos/aprobaciones y cualquier ejecución observada. Si se
llega al runtime, incluir solo su JSON público sanitizado y número de invocaciones.
Si no se llega, decirlo y no fabricar estados/resultados con los mocks. Mantener
recepcionCorreoVerificada=false y señalar que la validación HTTP/clics del nuevo
flujo y la producción siguen fuera de alcance. Conservar todos los informes previos.
