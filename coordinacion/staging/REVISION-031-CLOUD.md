# Revisión 031 — Herramienta identificada; operación sin determinar

El informe ampliado llegó por Git en 04adc26. Se verificaron versión, tipo, flags y
un único evento con EPERM: servidor NODE_REPL, método JS y uso declarado de filesystem
Node. Los eventos wrapper de EXEC no aportan un error concreto. Encargo bloqueado,
coordinador detenido, presupuestos y permisos se conservan; cero Google.

La evidencia permite localizar la herramienta, pero no la operación ni su ruta.
Los datos de ACL de INFORME-030 describen la consola nativa y no el acceso efectivo
de Node REPL. No se concluye una causa NTFS, sandbox o ruta sin evidencia adicional.

La limitación del lector se corrige en V3: contempla más APIs y errores con syscall
y path estructurados, así como rutas en mensajes de operación; separa esos datos de
las referencias declaradas en el código. Las rutas solo se clasifican y no se
publican. Los temporales de la consola solo se comparan como categoría, sin acceso.

La ampliación no reintenta la prueba ni usa otra herramienta para saltar EPERM.
Publicará INFORME-032 en una captura independiente. Se preservan las tres versiones,
marcadores, informes y estado BLOQUEADO. Dieciocho pruebas Cloud pasan; la captura
nativa nueva, la causa concreta y una corrección autorizada siguen pendientes.
