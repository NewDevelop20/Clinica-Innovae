# Preparación del arranque directo en la consola del usuario

Hechos comunicados por el usuario: Codex directo en PowerShell devolvió ok:true,
Node informa v24.14.0 y Git ls-remote lee la rama conocida. Esto distingue esa consola
del proceso de herramientas que INFORME-016 no pudo usar. No acredita todavía el
watcher, autenticación de escritura Git ni una tarea automática completada.

Se añade arrancar-terminal.cjs al coordinador V2. No cambia variables de perfil,
configuración global, credenciales o políticas para arrancar. Exige perfil existente,
versión observada, respuesta válida y cabecera real del sandbox/política. Conserva
locks y presupuestos; rehúsa estados previos con trabajos y no borra evidencia.
Solo prepara una sesión nueva para el primer watcher real, preservando la anterior.

El helper verifica la publicación Git con INFORME-018.md sanitizado antes de arrancar.
La configuración original mantiene su bandera previa; la nueva solo se marca tras
las comprobaciones. Se mantiene la cola vacía y la configuración del sandbox. El
coordinador publica y relee su propio acuse con una sesión pública aleatoria; el helper
no inventa ESCUCHANDO. La consola muestra el estado solo tras la lectura remota.

Resultado Cloud: 37 pruebas Node superadas (32 originales, dos de parada y tres de
los requisitos del arranque nativo), más sintaxis. La integración completa sigue
pendiente de ejecutarse en la consola Windows del usuario. No se presentan los tests
como evidencia de una instalación activa ni se toca Google o producción.

Tras el arranque se revisarán INFORME-018 y COORDINADOR-LOCAL-ESTADO antes de asignar
la única tarea inocua TAREA-013 por la cola, con hash exacto. INFORME-017 será su
resultado si se completa. TAREA-011 sigue sin asignar. El presupuesto Apps Script
3/1/11 permanece pendiente, sin nuevos pushes ni ejecuciones.
