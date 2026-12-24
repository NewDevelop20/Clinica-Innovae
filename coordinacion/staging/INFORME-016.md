# Informe 016 — Arranque oficial bloqueado por entorno home no disponible

**Estado: BLOQUEADO.** La prueba inocua del CLI instalado vuelve a fallar antes de abrir sesión. No se ha arrancado ningún watcher en esta tarea ni se ha publicado un acuse ESCUCHANDO.

Fecha: 2026-12-24 (Europe/Madrid).  
Repositorio: NewDevelop20/Clinica-Innovae.  
Rama: `coord/innovae-staging`.  
Tarea leída mediante el conector: TAREA-012, blob `edbf9723b1910d55850edf66d50dec289422d799`. También se leyó TAREA-010 y la entrega local INFORME-014.

## Evidencia comprobada

Se recuperó la configuración privada existente, sin mostrar su contenido ni rutas privadas. Se consultaron las copias locales del README, arrancador y adaptadores del coordinador. La carpeta de trabajo local no es un checkout Git; esto no acredita ni refuta la autenticación del proceso Git.

| Comprobación | Resultado observado |
| --- | --- |
| Configuración versión 1 y alcance PREPARACION_LOCAL | true |
| Ejecutable configurado existente | true |
| Perfil existente localizable mediante la API del sistema en este proceso | false |
| controlesVerificados en la configuración existente | false; conservado |
| CLI --version | código 0; codex-cli 0.179.0 |
| CLI --help y exec --help | ambos código 0 |
| Prueba inocua por stdin con el entorno heredado | código 1 |
| Resultado estructurado de demostración válido | false |
| Error concreto reconocido en stderr privado | `Error finding codex home: Could not find home directory` |

La comprobación del perfil informa únicamente de lo que puede resolver este proceso. No demuestra que el perfil del usuario no exista en Windows ni permite afirmar desde qué consola se inició la sesión exterior.

La prueba usó exclusivamente opciones observadas: `exec --sandbox workspace-write --skip-git-repo-check --json -C <directorio privado> --output-last-message <resultado privado> -`. Se pidió devolver únicamente `{"tipo":"DEMO_COORDINADOR_LOCAL","ok":true}`, sin herramientas, red ni archivos por parte del modelo. Los archivos de captura fueron escritos por el proceso de preparación y permanecen privados. No se obtuvo una sesión utilizable ni una respuesta estructurada.

No se modificaron HOME, CODEX_HOME, USERPROFILE, PATH, perfiles, políticas o credenciales. No hubo instalación, selección de modelo, login, copia de sesiones ni lectura de autenticación. No se usaron bypass, trust, política never o desactivación de controles.

## Detención del procedimiento

TAREA-012 ordena: «Si algún punto falla, publicar BLOQUEADO con operación y error sanitizado. No continuar con otros mecanismos para evitar un rechazo». Tras reproducir el fallo se detuvo la preparación dependiente.

Por tanto, siguen **NO VERIFICADOS en este intento**:

- Uso de la configuración/sesión oficial y herencia efectiva de sandbox y aprobaciones. La opción de sandbox y la ayuda no prueban los controles reales.
- Repetición de las 32 pruebas simuladas. El resultado histórico de INFORME-014 no se presenta como una ejecución nueva.
- Acceso Git no interactivo de lectura o publicación a la rama fija. La publicación de este informe por el conector no prueba el acceso del proceso Git.
- Inventario de procesos, estado/lock/DETENER y ausencia de trabajos EN_CURSO.
- Cola remota vacía, supervivencia de un watcher y acuse remoto ESCUCHANDO con inicio, vencimiento y límites.

No se ha cambiado controlesVerificados a true, creado un nuevo directorio de sesión del watcher, retirado locks, borrado estados ni reiniciado presupuesto. La única carpeta nueva es la de evidencia privada de esta revisión y su demostración fallida; no es una sesión operativa del coordinador.

No se inició un watcher ni se reclamó o ejecutó un trabajo de cola durante esta tarea. No se afirma que no existan otros procesos: ese inventario no llegó a comprobarse. Tampoco se ha emitido un acuse desde este agente para simular escucha.

## Parada y condición pendiente

La orden documentada del coordinador sigue siendo:

```text
node coordinacion/staging/adjuntos/coordinador-local-v1/detener.cjs .local-coordinador-010/config.local.json
```

El código/documentación consultados indican que escribe DETENER en el estado privado. **No se ha ejecutado ni confirmado una parada real en este intento**, porque no se arrancó el watcher y se interrumpió la preparación al fallar el CLI. No se presenta esta orden como evidencia de detención. Una futura parada debe comprobar proceso, estado y lock, sin borrar evidencia.

La condición pendiente es que el CLI instalado pueda resolver su entorno oficial existente y superar la misma prueba inocua sin cambiar controles ni reconstruir el entorno mediante variables. Este intento no ha resuelto ese requisito. Si hace falta intervención del usuario sobre el arranque oficial, debe preceder a otro intento; no se ha intentado una configuración alternativa.

No hubo una solicitud de escalación rechazada por revisión automática: el bloqueo observado procede del arranque del CLI.

Publicación limitada a INFORME-016.md mediante el conector GitHub existente. Cero operaciones Google, Apps Script, suites, calendarios o correo. TAREA-011 no se ejecutó. Sin cambios en producción/main, despliegues, permisos, APIs/scopes, suspensión, servicios o tareas programadas.
