# Tarea 021 — Diagnóstico nativo del EPERM, sin repetir la prueba

Solicitud del usuario: resolver el bloqueo del agente Windows. Esta tarea prepara
una captura acotada de evidencia; no autoriza a eludir la denegación ni cambia el
alcance de trabajos anteriores. El coordinador V3 está detenido por seis entradas.

## Acción concreta

Ejecutar desde la consola normal del propietario el ayudante revisado
adjuntos/diagnostico-escritura-v1/capturar.cjs, tras actualizar y contrastar el árbol
publicado y su dependencia coordinador-local-v3. El ayudante lee solo las referencias
privadas de la sesión V3, sus metadatos y los dos logs del encargo bloqueado, consulta
metadatos ACL de su carpeta y publica automáticamente INFORME-030.md por Git.

No se lanza un agente nuevo para esta lectura ni se encola la tarea en el coordinador
agotado. No se necesita copiar los registros al chat. El informe solo contiene
códigos, categorías y booleans; la causa continúa sin determinar hasta su revisión.

## Límites

- No repetir TAREA-017, crear su subcarpeta, ejecutar tests o borrar sus evidencias.
- No retirar locks/marcadores, alterar el estado BLOQUEADO ni reiniciar contadores.
- No modificar ACL, políticas, perfiles, variables de entorno, credenciales o OAuth;
  tampoco usar consola de administrador o contestar aprobaciones automáticamente.
- No Google, reservas, calendarios, correo, despliegues o nuevas instalaciones.
- La lectura local no escribe. Solo la publicación Git usa carpeta/marcador nuevos
  propios, fuera de los registros del encargo. Una tentativa de publicación y lectura
  posterior; incertidumbre significa detener y conservar evidencia.

## Criterio de cierre de esta captura

INFORME-030 publicado y leído de vuelta; Cloud distingue errores reales de herramienta
de una declaración final, comprueba el contexto/ruta y los límites del resumen ACL.
No supone todavía escritura utilizable por el agente ni resolución de EPERM. La
corrección y una comprobación posterior requerirán evidencia de controles efectivos.

Validación Cloud del ayudante: diez pruebas simuladas y sintaxis correctas. Ejecución
nativa Windows y determinación de causa pendientes. No se ha reiniciado el coordinador.
