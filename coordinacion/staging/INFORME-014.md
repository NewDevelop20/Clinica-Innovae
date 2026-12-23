# Informe 014 — Coordinador implementado y probado; arranque real bloqueado

Conclusión: PREPARACIÓN COMPLETADA; ARRANQUE BLOQUEADO. Código y protocolo preparados, 32 pruebas locales superadas con repositorio/ejecutor falsos y transporte inocuo. **No se ha dejado ningún watcher real ejecutándose ni escuchando.** El CLI instalado falla antes de abrir sesión con `Error finding codex home: Could not find home directory`.
Fecha: 2026-12-23.
Rama: `coord/innovae-staging`.
TAREA-010 leída: blob `9133376016ac77fa08104d4d545722d22cee04b4`.

## Interfaz realmente encontrada

`codex` no está en PATH. Se localizó el ejecutable existente en la extensión instalada de VS Code, sin instalar herramientas ni cambiar PATH. Se consultaron directamente `--version`, `--help` y `exec --help` del ejecutable: **codex-cli 0.179.0**. Git existente: **2.55.0.windows.5**. No se escogió ni cambió modelo.

La ayuda confirma ejecución no interactiva con `exec`, tarea por stdin, `--json` para eventos JSONL, `--output-last-message`, `-C`, `--sandbox workspace-write` y `--skip-git-repo-check`. La ayuda y versión terminaron con código 0, aunque avisaron de que no podían localizar el directorio home ni crear alias de PATH. Una comprobación de la ubicación npm del usuario recibió acceso denegado; no se amplió ese permiso y el ejecutable se encontró en la extensión.

Se intentó UNA prueba inocua del ejecutor real: devolver únicamente un JSON de demostración, sin herramientas, red ni archivos por parte del modelo. Se usaron opciones observadas, stdin y un directorio privado separado; sin flags de confianza, bypass, ignorar reglas/configuración o cambiar aprobaciones. **Terminó con código 1 antes de iniciar sesión**, por el error de home indicado. No hay resultado de demostración ni informe remoto de demo. Su salida bruta permanece privada.

La prueba no acredita autenticación, acceso a modelos, herencia efectiva de las aprobaciones ni una sesión Codex utilizable. No se crearon HOME/CODEX_HOME alternativos, no se copiaron sesiones, no hubo login ni se cambió configuración para hacerla funcionar. No hubo una solicitud de aprobación automática rechazada en esta tarea: el fallo observado es el arranque del CLI, no un rechazo de `require_escalated`.

## Código y protocolo publicados

Código nuevo bajo [adjuntos/coordinador-local-v1](adjuntos/coordinador-local-v1/README.md):

- [coordinador.cjs](adjuntos/coordinador-local-v1/coordinador.cjs): estados, cola, límites, claim durable, bloqueo y recuperación.
- [adaptadores.cjs](adjuntos/coordinador-local-v1/adaptadores.cjs): Codex por stdin y Git con rama/rutas fijas, sin interpolar comandos desde la cola.
- [arrancar.cjs](adjuntos/coordinador-local-v1/arrancar.cjs): preflight, exclusión desde el inicio y comprobaciones previas.
- [detener.cjs](adjuntos/coordinador-local-v1/detener.cjs): señal privada de parada.
- [coordinador.test.cjs](adjuntos/coordinador-local-v1/coordinador.test.cjs): pruebas con servicios falsos.
- [README.md](adjuntos/coordinador-local-v1/README.md): protocolo, controles, operaciones y límites pendientes.

Creada [COLA-LOCAL.json](COLA-LOCAL.json), versión 1, con repositorio y rama fijos y **trabajos: []**. Su ausencia previa se comprobó por el conector. No contiene TAREA-008, TAREA-009 ni otra entrada que pueda ejecutar efectos anteriores.

Cada entrada futura requiere ID único, ruta TAREA-NNN.md, SHA-256 del texto UTF-8 exacto, estado PENDIENTE, alcance PREPARACION_LOCAL y ruta de informe INFORME-NNN.md. Se rechazan campos no admitidos, duplicados, traversal, rutas absolutas, comandos y otros alcances. El hash se comprueba antes del claim y del arranque. Solo se lee la rama/ruta fijas del repositorio conocido; informes y otros archivos no son instrucciones.

La configuración, estado, prueba de arranque y logs permanecen privados en `.local-coordinador-010/`, fuera de Git. La configuración preparada **mantiene controlesVerificados=false** y el registro local indica NO_ARRANCADO. No se publican rutas personales del ejecutable, configuración privada, autenticación, sesiones ni logs brutos.

## Límites implementados

| Límite | Comportamiento preparado |
| --- | --- |
| Permiso inicial | Solo PREPARACION_LOCAL: análisis, simulación y redacción |
| Duración | Ocho horas acumuladas del estado; reiniciar no reinicia el plazo |
| Trabajos | Máximo seis entradas reclamadas/bloqueadas |
| Paralelismo | Un ejecutor a la vez; lock exclusivo por carpeta de estado |
| Consulta | Cada 60 segundos |
| Timeout | 30 minutos por trabajo y dentro del plazo global |
| Caída de red | Espera limitada a diez fallos consecutivos de lectura de cola/tarea y al plazo global |
| Claim | EN_CURSO persistido y sincronizado antes de iniciar el hijo |
| Reinicio tras claim | INTERRUMPIDO y revisión; nunca repetir automáticamente |
| Éxito | Requiere informe estructurado y lectura remota exacta con ID/resultados; código 0 no basta |
| Publicación incierta | Una tentativa por informe; después solo lectura, sin repetir trabajo ni push automáticamente |
| Parada incierta de hijo | Retiene lock y detiene el coordinador para revisión |

El ejecutor no recibe una ampliación de permisos desde la cola. Las restricciones se incluyen en su encargo y conserva la configuración y mecanismos existentes; no se usan `--trust`, bypass de sandbox/aprobaciones, `--ignore-rules`, `--ignore-user-config`, `--approve-for-me` ni política `never`. La seguridad técnica depende del sandbox/políticas efectivamente heredados: **esa herencia no se ha podido validar porque el CLI no arranca**. Por ello no se habilita el watcher real.

La publicación preparada usa Git existente con repositorio bare privado, remoto fijo, índice privado y archivo explícito. No usa `git add .`, push forzado, merge, checkout sobre los archivos del usuario ni commits de estado/credenciales. No crea autenticación; ante falta de acceso Git no interactivo debe fallar y conservar evidencia. **La autenticación del conector de este chat no se transfiere automáticamente al proceso Git y ese acceso real sigue sin probarse.**

Los informes se generan desde resultados estructurados con límites de tamaño y filtros de patrones privados. Nunca se sube JSONL o stderr del ejecutor. Estos filtros son defensa adicional, no garantía general de anonimización; el encargo exige datos ficticios y resultados sanitizados.

## Pruebas ejecutadas

```text
node --test coordinacion/staging/adjuntos/coordinador-local-v1/coordinador.test.cjs
node --check coordinacion/staging/adjuntos/coordinador-local-v1/arrancar.cjs
node --check coordinacion/staging/adjuntos/coordinador-local-v1/detener.cjs
node --check coordinacion/staging/adjuntos/coordinador-local-v1/adaptadores.cjs
```

La variable de directorio de pruebas se limitó al proceso y se retiró al terminar. Artefactos de prueba conservados en almacenamiento privado, sin publicación. Resultado final: **32 tests, 32 pass, 0 fail, 0 skipped**; sintaxis comprobada sin errores.

| Escenario | Resultado con repositorio/ejecutor falsos |
| --- | --- |
| Cola vacía | No ejecuta ni publica informe |
| Un trabajo | Claim previo, resultado e informe remoto verificado |
| Reconsulta y duplicado de ID | No repite; duplicado en cola se bloquea |
| Reinicio tras EN_CURSO | INTERRUMPIDO y publicación sanitizada, sin repetición |
| Hash incorrecto | Sin ejecutor |
| Alcance Google | Rechazado |
| Cinco variantes de rutas peligrosas | Rechazadas |
| Dos instancias | Segunda instancia no obtiene lock |
| Caída de red de cola/tarea | Sin claim y espera acotada |
| Fallo de publicación | No repite ejecución ni push; sin falso COMPLETADO |
| Publicación incierta que sí llegó | Recuperación solo por lectura |
| Código 0 sin informe, ID incorrecto o informe remoto distinto | Bloqueo, no éxito |
| Resultado con ruta privada | No se publica el dato |
| Seis trabajos y secuencialidad | Máximo seis, sin solapamiento |
| Plazo de ocho horas | Impide nuevos claims |
| Timeout y parada explícita | INTERRUMPIDO, sin repetición |
| Hijo no detenido | Lock retenido y sin siguiente trabajo |
| Cambio de hash de ID ya consumido | No abre otro intento |
| Acuse y parada del bucle | Comprobados únicamente con repositorio falso |
| Latido y transporte de texto | Lectura posterior exigida en adaptador falso; UTF-8 conservado entre chunks con un hijo Node inocuo, sin red |

Las pruebas crecieron de 23 a 27, 29, 31 y finalmente 32 al añadir comprobaciones de parada, publicación incierta, espera acotada, latido, preservación de UTF-8 y publicación del último trabajo bloqueado al alcanzar el límite. Los resultados finales corresponden al código entregado. No se ha probado con ellos la terminación real del árbol de procesos Windows, autenticación Git, publicación por Git al repositorio real ni supervivencia de un proceso tras cerrar esta herramienta. No se convierte el test de acuse falso en evidencia de watcher activo.

## Estado real, orden de parada y acuse

| Estado observado | Resultado |
| --- | --- |
| CLI localizado y ayuda consultada | Sí |
| Preflight Codex real | Fallido, código 1, home no disponible |
| Sesión/ejecutor real operativo | No acreditado |
| Watcher real lanzado | **No** |
| Proceso separado superviviente comprobado | **No** |
| Trabajos reales reclamados/ejecutados | 0 |
| Cola inicial | Vacía |
| Acuse remoto ESCUCHANDO publicado | **No** |
| Servicio/tarea programada/inicio Windows | Ninguno |

Orden clara de parada para un futuro arranque validado, usando el mismo archivo privado preparado:

```text
node coordinacion/staging/adjuntos/coordinador-local-v1/detener.cjs .local-coordinador-010/config.local.json
```

La orden escribe únicamente DETENER en la carpeta privada de estado; no borra evidencia. El proceso preparado lo comprueba cada segundo y solicita la terminación de su propio hijo. También admite Ctrl+C en su consola. Debe verificarse cierre/estado/lock; si no se acredita la detención, no retirar el lock ni relanzar por suposición. **Actualmente no hay watcher de esta entrega que detener.**

El diseño permite a Cloud comprobar un acuse en COORDINADOR-LOCAL-ESTADO.json solo después de superar preflight y acceso al repositorio: inicio, vencimiento, límite y alcance. Latido remoto como máximo cada hora y estado final, sin commits cada minuto. El latido por consulta permanece local. Acuse viejo o ausencia de latido requiere revisión; no implica permiso para repetir trabajos.

## Bloqueo y siguiente condición técnica

La tarea ordena arrancar solo si el proceso puede mantenerse con los controles vigentes y comunicar el bloqueo si no es posible. El error de home impide verificar una sesión CLI, sus aprobaciones y la ejecución no interactiva. Por esa condición no se lanzó un proceso vacío que aparentase escuchar ni se intentó configurar autenticación alternativa.

Hace falta una sesión oficial donde el CLI instalado pueda encontrar su entorno existente y superar el preflight sin cambiar políticas, copiar sesiones ni crear credenciales; después comprobar el acceso Git no interactivo existente y la supervivencia del lanzamiento. Solo entonces podrá marcarse la configuración local como verificada y probar el arranque real. No se han instalado herramientas, solicitado nuevos pagos, habilitado APIs ni creado claves para resolverlo.

No se garantiza coordinación desatendida mientras este bloqueo siga presente. Mantener el equipo encendido y la sesión necesaria será una condición técnica, pero no se ha cambiado suspensión, seguridad ni persistencia del sistema para forzarla. El objetivo Cloud activo no despierta Windows; GitHub transporta archivos y no envía mensajes privados ni activa este hilo por sí mismo.

## Alcance conservado y publicación

Publicación limitada al código nuevo/documentación de este coordinador, COLA-LOCAL.json vacía y este INFORME-014.md mediante el conector existente, con lectura posterior de comprobación. Se conservan informes y archivos privados anteriores; no se publica estado, configuración, credenciales ni logs del ejecutor.

**Cero operaciones Google**, reintentos de push Apps Script, suites, calendarios o correos. Las autorizaciones anteriores no se consumen por observar nombres de tareas. Sin producción, main, deploy, políticas, aprobaciones desactivadas, servicios persistentes, tareas programadas o cambios globales. La preparación está probada en mocks; el objetivo de dejar un coordinador real arrancado permanece BLOQUEADO.
