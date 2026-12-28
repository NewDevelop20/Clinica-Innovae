# Coordinador local V3: renovación explícita

Esta versión prepara un nuevo arranque desde PowerShell normal. No acredita por sí sola una conexión activa. El último acuse V2 está vencido; el primer arranque real V3 sigue pendiente.

La entrada `renovar.cjs` lee la configuración privada existente, comprueba el proceso de la sesión anterior mediante PID y fecha de creación y contrasta sus trabajos concluidos con sus informes publicados. Conserva los archivos, marcas y registros anteriores. Los estados interrumpidos, en curso o de publicación incierta detienen la renovación; nunca repite sus encargos. Si una sesión anterior continúa vigente y activa, no crea otro presupuesto.

Un arranque explícito nuevo permite como máximo ocho horas y seis trabajos de PREPARACION_LOCAL. Conserva los identificadores concluidos para impedir su repetición. No instala servicios, no modifica perfiles, políticas, credenciales ni variables de entorno. No modifica Google, calendarios, correo, producción ni despliegues. Requiere Node, Git y el Codex 0.179.0 ya configurado.

La configuración original permanece intacta. El estado nuevo se guarda bajo su directorio privado, en `supervisor-v3`. Ningún lock anterior se elimina automáticamente. Un corte durante el nuevo arranque puede requerir revisión antes de otro intento.

El preflight comprueba la respuesta del CLI y sus controles efectivos; publica y relee un informe disponible entre INFORME-900.md e INFORME-999.md. El coordinador publica ESCUCHANDO después de entrar en su bucle. Publica TRABAJANDO antes de cada ejecutor y el resultado después por Git. Sin un acuse verificado previo al trabajo, no ejecuta el hijo. El equipo debe permanecer encendido, conectado, sin suspensión y con esa consola abierta.

Inicio nativo, después de actualizar y verificar el árbol publicado:

```text
node coordinacion/staging/adjuntos/coordinador-local-v3/renovar.cjs <configuración privada original>
```

Ctrl+C solicita la parada. No borrar archivos, locks ni repetir trabajos por suposición. Las consultas de cola se realizan cada minuto; los latidos sin cambios se publican como máximo cada hora. GitHub transporta tareas e informes, pero no despierta Windows ni una conversación: también hace falta una sesión Cloud activa para revisar y preparar encargos nuevos.

Validación Cloud:

```text
node --test coordinacion/staging/adjuntos/coordinador-local-v3/*.test.cjs
```

44 pruebas con procesos y repositorios simulados, además de comprobación sintáctica. Incluyen deduplicación, presupuestos, cancelación, publicaciones inciertas, conservación de historial y acuses antes del ejecutor. No demuestran todavía el funcionamiento de la renovación ni la terminación de árboles de procesos en Windows real.
