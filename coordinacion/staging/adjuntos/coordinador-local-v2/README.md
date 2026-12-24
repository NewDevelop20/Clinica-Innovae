# Coordinador local v2 — candidata revisada en Cloud

Preparación de TAREA-010. **No hay watcher real activo.** El CLI instalado falló antes de abrir sesión con `Error finding codex home: Could not find home directory`. Consultar INFORME-014.md; las pruebas de esta entrega usan repositorio y ejecutor falsos.

## Código y dependencias

- `coordinador.cjs`: cola, límites, reclamación durable, exclusión y recuperación.
- `adaptadores.cjs`: Codex por stdin/JSONL y transporte Git de la rama fija.
- `arrancar.cjs`: entrada con preflight y controles previamente verificados; falla cerrado.
- `detener.cjs`: señal local de parada, sin borrar estados.
- `coordinador.test.cjs`: batería con repositorio/ejecutor falsos y cero Google.

Solo Node y Git existentes; sin npm, API nueva ni claves nuevas. Los adaptadores reales todavía no tienen validación de extremo a extremo. No modificar HOME/CODEX_HOME, copiar sesiones ni crear otra configuración para sortear el fallo observado.

## Protocolo v1

Única cola: `coordinacion/staging/COLA-LOCAL.json` en `NewDevelop20/Clinica-Innovae`, rama `coord/innovae-staging`. Inicialmente **vacía**. No escanea nombres de tareas anteriores ni recibe encargos de informes.

Ejemplo **no encolado**:

```json
{
  "id": "preparacion-ejemplo-001",
  "tarea": "coordinacion/staging/TAREA-100.md",
  "sha256": "<64 caracteres hexadecimales del texto UTF-8 exacto>",
  "estado": "PENDIENTE",
  "alcance": "PREPARACION_LOCAL",
  "informe": "coordinacion/staging/INFORME-100.md"
}
```

El SHA-256 cubre los bytes exactos, sin cambiar saltos de línea ni añadir BOM. Git lee blobs sin checkout/conversión de finales de línea. Se validan campos, ID, ruta, hash, alcance e informe. No admite traversal, rutas absolutas, comandos, argumentos CLI ni ampliación del presupuesto desde la cola. Solo se leen tareas TAREA-NNN.md de la ruta fija. Los informes nunca son instrucciones.

Cloud debe revisar cada trabajo. Solo análisis, simulación y redacción: Google, calendarios, correo, producción, main, deploy, políticas, scopes, nuevas instalaciones, pagos y cambios de acceso están fuera del alcance inicial. El prompt repite esas restricciones; la autoridad técnica depende también del sandbox y políticas existentes. Un prompt no sustituye al aislamiento. Si no pueden verificarse los controles efectivos, no arrancar.

## Persistencia y límites

El estado privado fuera de Git incluye `estado.json`, `coordinador.lock`, logs y repositorio bare privado. Cada trabajo tiene carpeta propia. El lock se crea exclusivamente; una segunda instancia falla. Un lock antiguo no se retira automáticamente: primero comprobar que no queda coordinador/hijo y revisar EN_CURSO.

- Ocho horas acumuladas desde el primer arranque de ese estado y seis entradas reclamadas/bloqueadas. Reiniciar no reinicia el presupuesto.
- Una ejecución a la vez; consultas cada 60 segundos. Timeout: 30 minutos por trabajo, limitado también por el plazo global.
- Diez fallos consecutivos al leer cola o tarea detienen la espera.
- EN_CURSO sincronizado a disco antes de iniciar el hijo. Reinicio: INTERRUMPIDO, revisión necesaria y publicación sanitizada, sin repetición automática.
- Código 0 sin informe válido no acredita éxito. COMPLETADO exige informe remoto leído de vuelta con ID, hash, estado y resultados esperados.
- Publicación fallida/incierta: una tentativa de push por informe; después solo lectura para determinar si llegó. No se repite el trabajo ni el push automáticamente.
- Timeout/parada: terminar solo el árbol del hijo identificado. Si no puede acreditarse su detención, conservar lock y detener el coordinador para revisión. La terminación real Windows está pendiente; los tests cubren el contrato simulado de ese fallo.

Interfaz observada de Codex CLI 0.179.0:

```text
codex exec --sandbox workspace-write --skip-git-repo-check --json -C <carpeta privada> --output-last-message <resultado privado> -
```

Tarea por stdin; sin shell interpolado. Sin bypass de aprobaciones/sandbox, `--trust`, `--ignore-rules`, `--ignore-user-config`, `--approve-for-me` o política `never`. Hereda configuración y controles existentes sin escribirlos. Si necesita aprobación humana y no puede avanzar, bloquear/interrumpir el trabajo; no contestar ni deshabilitar la aprobación. La herencia efectiva está pendiente de verificar porque el CLI falla antes de abrir sesión.

El ejecutor debe devolver JSON con `id`, `estado` COMPLETADO/BLOQUEADO, `resumen` y `resultados` no vacíos; cada resultado con `prueba`, `estado` SUPERADA/FALLIDA/NO_EJECUTADA y `detalle`. No se publica JSONL, stderr ni logs brutos. Hay límites de tamaño y filtros de contactos, enlaces, rutas y patrones conocidos de credenciales. Son una defensa adicional, no garantía general de anonimización; solo redactar evidencia ficticia y sanitizada.

Git usa remoto fijo, fetch exclusivo de la rama, índice privado y publicación del archivo explícito. Sin `git add .`, checkout del workspace, push forzado o merge. No crea autenticación. Los prompts de autenticación Git se desactivan para fallar sin iniciar login; no modifica credenciales ni aprobaciones. Si no puede publicar con acceso existente, bloquea y conserva evidencia. La conexión del conector de este chat no se transfiere automáticamente al proceso Git: falta comprobar ese acceso real.

## Configuración privada y órdenes

La configuración local contiene `version:1`, `estadoDir` absoluto fuera de Git, `codexExe` absoluto al CLI existente, `gitExe` opcional y `alcance:"PREPARACION_LOCAL"`. No contiene tokens ni claves. `controlesVerificados` debe permanecer false hasta revisar realmente el preflight, la herencia de aprobaciones/sandbox y el acceso Git no interactivo. La cola no puede habilitarlo. El archivo preparado en esta sesión mantiene false y el estado local NO_ARRANCADO.

Entrada futura, únicamente tras resolver el entorno oficial y verificar controles:

```text
node coordinacion/staging/adjuntos/coordinador-local-v2/arrancar.cjs <configuración privada>
```

Para un lanzamiento separado en Windows se debe conservar proceso/consola y verificar que sobrevive al cierre de la herramienta que lo lanzó; si se usa Start-Process, usar `-WindowStyle Hidden`. Esta entrega no ha hecho ese lanzamiento ni acreditado supervivencia. Sin servicio, tarea programada, inicio con Windows ni cambios de suspensión/seguridad. Equipo encendido, sesión y conectividad son condiciones técnicas.

Orden de parada:

```text
node coordinacion/staging/adjuntos/coordinador-local-v2/detener.cjs <misma configuración privada>
```

Crea exclusivamente `DETENER` dentro del estado. Se comprueba cada segundo; también sirve Ctrl+C en la consola. Verificar salida del hijo, estado final y lock. No borrar estado ni reenviar una entrada interrumpida por suposición. DETENER se conserva como evidencia e impide reclamar más trabajos.

## Acuse y latido

Solo un proceso que supera preflight y acceso al repositorio puede publicar `coordinacion/staging/COORDINADOR-LOCAL-ESTADO.json` con ESCUCHANDO. Un acuse de arranque, como máximo un latido por hora y un estado final; nunca commits cada minuto. El latido de cada consulta es privado. Un acuse no demuestra que el equipo continúe encendido: comprobar hora/plazo y estado final. La falta de latido requiere revisión, no repetición de trabajos.

**No se ha publicado ningún acuse ESCUCHANDO en esta entrega.** GitHub transporta la cola; no despierta Windows ni una conversación ChatGPT. El flujo requiere simultáneamente objetivo Cloud activo y coordinador local comprobado.

## Pruebas

```text
node --test coordinacion/staging/adjuntos/coordinador-local-v2/coordinador.test.cjs
```

Directorios temporales privados, repositorio/ejecutor falsos y cero Google. Se puede fijar INNOVAE_TEST_STATE solo para el proceso de prueba; no cambia configuración global. Artefactos de prueba conservados para revisión y no publicados.

## Revisión Cloud V2

La V1 se conserva. La V2 espera el resultado de taskkill antes de acreditar parada,
retiene el fallo si el árbol no pudo detenerse y evita cerrar dos veces los mismos
logs. Se reprodujo una carrera de eventos en V1 con hijo/orden de cierre simulados.

Pruebas Cloud: `node --test coordinacion/staging/adjuntos/coordinador-local-v2/*.test.cjs`,
34/34 superadas (32 originales y dos de cancelación). Son simulaciones incluso para
el caso Windows; no acreditan terminación real ni sesión utilizable en ese equipo.
El cambio no resuelve el error de home y no altera entorno, credenciales o políticas.
La V2 no está instalada ni activa en Windows. Requiere revisión y comprobación real
antes de arrancar; no cambiar controlesVerificados a true por estas pruebas.

## Arranque desde PowerShell normal

El usuario confirmó una respuesta ok:true de Codex ejecutado DIRECTAMENTE desde su
consola, Node v24.14.0 y lectura Git de la rama. El mismo preflight dentro de las
herramientas del agente fallaba con home no disponible. No se modifican variables
ni se copian sesiones: arrancar-terminal.cjs hereda el entorno normal de esa consola.

La nueva entrada lee la configuración privada existente, toma su lock y solo acepta
un estado anterior sin trabajos. Conserva la configuración y evidencias originales.
Reclama un marcador de arranque antes de efectos; un segundo intento requiere revisión,
no borra ese marcador ni reinicia presupuestos. Usa una sesión privada nueva para el
primer arranque real (ocho horas/seis trabajos), con su propio lock, manteniendo el
lock original durante su vida. Nunca retira un lock anterior para forzar inicio.

Verifica la respuesta del CLI y su cabecera REAL: sandbox workspace-write y política
de aprobación reconocida. No configura otra política. Si hereda never, se conserva
como denegación de escalaciones; no se pasa una opción que permita aprobar acciones
sin revisión ni acceso irrestricto. Si la cabecera no puede interpretarse, se detiene.

Después comprueba la cola vacía y publica/lee el informe nativo INFORME-018.md con
booleans y controles públicos, sin rutas ni configuración privada. Esa escritura
prueba el transporte Git existente; si falla, no continúa ni repite la publicación.
Solo entonces guarda una configuración de sesión verificada, sin modificar la
original, y llama al arrancador que repite el preflight y conserva sus guardas.

El acuse ESCUCHANDO lo publica únicamente el coordinador que ha empezado a ejecutar
su bucle. La consola escribe COORDINADOR_ESCUCHANDO tras verificar ese acuse remoto.
No se encola nada desde el arrancador. El usuario debe dejar esa consola abierta.
El marcador/informe previenen repetir este arranque si su resultado es incierto.

Validación Cloud de esta ampliación: 37/37 pruebas simuladas y comprobación sintáctica.
No se ejecutó el nuevo arrancador en Windows ni se acredita aún supervivencia real.
