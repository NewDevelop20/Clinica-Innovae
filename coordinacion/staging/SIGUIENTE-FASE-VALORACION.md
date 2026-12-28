# Siguiente fase: validar la candidata exacta sin alterar producción

Este plan no se ha ejecutado. La preparación autónoma actual solo permite análisis y simulaciones locales. No debe usar el coordinador PREPARACION_LOCAL para acceder a recursos Google, descargar configuraciones, subir código o iniciar funciones.

## Estado de partida contrastado

- La última lectura nativa real, INFORME-021, encontró fuente anterior y manifiesto anterior intactos. V2 no estaba instalada. No consta una instalación de V3.
- La candidata que incorpora el cierre de guardas es `adjuntos/TAREA-008-runtime-cloud-v3.json`, versión 3, fuente SHA-256 `c408eec0da1f17eb8bb25e47133baa98e23b30b5297068a28c2bb13112b5b179`, origen exclusivamente Cloud. V1 y V2 son evidencia histórica y no deben seleccionarse automáticamente.
- 191 pruebas Node completas y 19 del ejecutor sobre el código generado exacto pasan en Cloud. La batería de implementación en Windows no se ejecutó por EPERM. Las revisiones textuales no sustituyen esa evidencia.
- La denegación de escritura del agente Windows debe revisarse por el mecanismo oficial al retomar esa modalidad. No se debe cambiar de ruta, retirar controles, responder aprobaciones automáticamente ni ejecutar la batería denegada con otro identificador.

## Preparación exigida para una operación real posterior

1. Revisar el estado de los trabajos y procesos anteriores. No eliminar locks o marcadores ni reiniciar contadores. El trabajo de pruebas bloqueado cuenta como entrada consumida; no se convierte en COMPLETADO para facilitar una renovación.
2. Identificar con referencias privadas existentes el único proyecto y calendario staging autorizados, el origen local y el único destinatario. Conservar configuración y autenticación fuera de Git. No crear un OAuth nuevo, ampliar scopes ni usar credenciales de otro entorno.
3. Antes de escribir, obtener una lectura fresca por un procedimiento acotado independiente, guardar respaldo privado y comparar fuente y manifiesto reales. El ayudante de lectura ya ejecutado tiene marcador de un solo uso: no borrar su marcador para repetirlo. La próxima lectura necesita su propio encargo revisado.
4. Revisar el diff exacto con la candidata V3 y conservar el manifiesto real. Este paquete no incluye autorización para sustituir el manifiesto ni configura un despliegue. Cualquier cambio inesperado de módulo, configuración o identidad detiene la operación.
5. Solo dentro de la autorización específica aplicable: una actualización del editor, seguida de lectura de comprobación. Ante resultado incierto, consultar primero; nunca repetir una escritura a ciegas. No usar force, deploy, API executable o clasp run.
6. Tras comprobar la fuente remota exacta, planificar y ejecutar como máximo una suite desde la modalidad autorizada. Mantener tres intentos de creación, un evento propio activo a la vez y once intentos de correo al único destinatario. No reutilizar esta autorización para probar varios paquetes o fechas por ensayo y error.
7. Conservar las claves históricas. EN_CURSO o DETENIDA se diagnostica sin borrar la reclamación ni volver a ejecutar. La lectura por rango distingue activos de objetos eliminados devueltos por ID; errores de lectura son desconocidos, no cero.
8. Revisión final separada: resultado runtime, eventos propios y constancias; transporte HTTP/clics y recepción real de correo requieren su evidencia específica. Una respuesta aceptada de MailApp no acredita recepción.

## Fuera de esta fase

No habilitar los 27 servicios operativos, publicar web, cambiar producción, activar duraciones orientativas como clínicas, crear CRM ni importar historias. Los profesionales de la primera tabla están confirmados; las duraciones de agenda y las otras filas conservan sus pendientes. La constancia de comprobación es administrativa y manual, sin verificación automatizada del historial.

No hay actualizador Google automático instalado o activo mediante esta entrega. El canal Git probado no amplía por sí mismo la autoridad del ejecutor.
