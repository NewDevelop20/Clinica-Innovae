# Tarea 012 — Arranque oficial y comprobado de coordinación automática

El usuario tiene PowerShell normal abierto y pide iniciar la coordinación. Esta tarea
continúa TAREA-010 tras INFORME-014. Publicar INFORME-016.md. No ampliar permisos de
Google, producción o despliegues. Cola inicialmente vacía, alcance PREPARACION_LOCAL.

## Bloqueo concreto

El CLI 0.179.0 de la extensión existe, pero el hijo lanzado desde la sesión anterior
falló con Error finding codex home: Could not find home directory. No se verificaron
sesión, controles heredados, Git no interactivo o supervivencia del watcher.
No se da por hecho que el error sea falta de instalación o que requiera otro login.

El usuario arranca este agente desde PowerShell normal usando el codexExe guardado
en la configuración privada. No se han modificado HOME/CODEX_HOME, PATH, políticas,
credenciales o controles para iniciar este intento. Revisar primero si ese arranque
normal resuelve el bloqueo: no recrear el entorno mediante variables arbitrarias.

## Trabajo autorizado

1. Recuperar .local-coordinador-010/config.local.json y las copias existentes en la
   carpeta de Innovae. No mostrar el contenido ni rutas privadas. Verificar identidad
   del ejecutable instalado con --version/--help. No instalar nada ni escoger modelo.
2. Comprobar el entorno efectivo solo mediante resultados booleanos: si se encuentra
   el perfil de usuario EXISTENTE y si el CLI puede usar su configuración/sesión
   oficial. No leer autenticación, copiar sesiones ni crear otra identidad. No editar
   HOME, CODEX_HOME, USERPROFILE, PATH, perfiles de shell o políticas para eludir un
   fallo. Si una corrección real requiere intervención/permiso, informar del hecho
   concreto al usuario, sin marcar controles como verificados por suposición.
3. Reproducir la prueba inocua del ejecutor desde esta sesión oficial con opciones
   observadas. No herramientas/red/archivos por parte del modelo, únicamente JSON
   de demostración. Mantener logs privados. Verificar salida estructurada y código;
   --version correcto por sí solo no prueba una sesión utilizable.
4. Revisar el código del coordinador y repetir sus 32 pruebas simuladas. Verificar
   efectivamente que el sandbox y aprobaciones heredados se conservan; no usar
   bypass, trust, política never o desactivar controles para arrancar. Si el modo
   no interactivo no admite una aprobación necesaria, bloquear ese trabajo.
5. Comprobar acceso Git no interactivo existente a la rama fija, primero lectura.
   No confundir autenticación del conector de esta conversación con la del proceso
   Git. No crear credenciales ni iniciar otro consentimiento sin intervención oficial
   del usuario si hiciera falta. No repetir operaciones de Apps Script.
6. Inspeccionar estado/lock/DETENER y procesos antes de arrancar: nunca quitar un lock
   ni borrar estado para forzar éxito. Si ya hay instancia o trabajo EN_CURSO, detener
   esta preparación y consultar. Si el estado preparado ayer ha vencido sin haber
   existido NINGÚN trabajo/instancia reales, puede preparar un directorio de sesión
   nuevo para ESTE arranque autorizado, conservando íntegros los anteriores y
   documentando el caso; no reiniciar presupuesto de trabajos ejecutados o inciertos.
7. Solo tras verificar los controles reales puede guardar controlesVerificados=true
   en la configuración privada de esta sesión. El valor false no se cambia a mano
   como sustituto de las comprobaciones. No publicar configuración ni logs.
8. Arrancar un único watcher con máximo ocho horas y seis trabajos PREPARACION_LOCAL.
   Conservar todas las restricciones de TAREA-010. Cola vacía antes de arrancar;
   no encolar tareas históricas ni invocar suites. Elegir un lanzamiento soportado
   que conserve proceso/consola; si usa Start-Process desde la herramienta, usar
   -WindowStyle Hidden. No servicios, tarea programada, inicio Windows o cambio de
   suspensión/seguridad. Confirmar que el proceso sobrevive al retorno de la llamada
   que lo lanzó y a una consulta posterior; no basta con obtener un PID.
9. Verificar en remoto el acuse ESCUCHANDO del coordinador, alcance, inicio, vencimiento
   y límites. No publicar ese acuse desde este agente para simular que lo hizo el
   watcher. Verificar otra consulta local del proceso y su estado sin reclamar trabajo.
   Publicar solo INFORME-016 con evidencias sanitizadas y orden de parada confirmada.

Si algún punto falla, publicar BLOQUEADO con operación y error sanitizado. No continuar
con otros mecanismos para evitar un rechazo. No afirmar que hay escucha automática
sin acuse real y supervivencia observada. No cambiar el destinatario, API, scopes,
permisos, estado de suites, fuentes Google, producción/main o despliegues.

Cloud leerá INFORME-016 y revisará el protocolo antes de asignar el primer trabajo
inocuo por cola. No ejecutar TAREA-011 por descubrir su archivo; sigue sin asignar.
El alcance local no incluye nuevas subidas Apps Script ni presupuesto adicional.
