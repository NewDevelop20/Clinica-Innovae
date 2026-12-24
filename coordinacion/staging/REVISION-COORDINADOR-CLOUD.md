# Revisión Cloud del coordinador — carrera al confirmar parada

INFORME-016 confirma que la demostración del CLI hijo vuelve a fallar con home no
disponible y que no se inició el watcher. El arranque del agente interactivo visible
no demuestra que sus procesos hijos tengan el mismo entorno. No se asigna todavía
la TAREA-013 ni se modifica COLA-LOCAL.json.

## Hallazgo reproducido y corrección candidata

El adaptador V1 lanzaba taskkill de forma asíncrona. Si recibía close de Codex antes
del fallo de taskkill, resolvía el ejecutor antes de conocer ese fallo. El supervisor
podía tratar la interrupción como detenida y liberar el lock sin confirmar la orden
de cierre del árbol. La prueba de regresión esperaba rechazo y no lo obtuvo.

La candidata adjuntos/coordinador-local-v2 espera la promesa de taskkill antes de
resolver el cierre. Un fallo sigue siendo PROCESO_NO_DETENIDO para que se retenga
el lock y no se inicie otro trabajo. Se añade protección contra doble cierre de logs.
La V1 y sus evidencias originales se conservan; no se modificó ningún proceso Windows.

Resultado observado en Cloud: 34/34 tests Node superados, incluidos 32 originales y
dos nuevos que simulan el orden de eventos Windows. No acredita parada real Windows,
autenticación Git, supervivencia del watcher ni solución del error de home.

## Siguiente comprobación de entorno

Corresponde probar la misma demostración inocua desde una pestaña PowerShell normal,
invocada directamente por el usuario, con el ejecutable existente y sus controles.
No se cambia HOME/CODEX_HOME, PATH, políticas, sesión o credenciales. Si también falla,
conservar el error y revisar su origen; no repetir la secuencia del agente como si
fuera una corrección. La prueba directa todavía no se ha observado desde Cloud.

No se publica acuse ESCUCHANDO ni se encola trabajo por deducción. Sigue PREPARACION_LOCAL;
no Google, nuevo push Apps Script, suites, correo, producción o despliegues.
