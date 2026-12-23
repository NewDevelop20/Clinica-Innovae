# Informe 013 — Remoto verificado: conserva la fuente anterior

Conclusión: LECTURA Y COMPARACIÓN COMPLETADAS. La fuente remota coincide exactamente con la versión anterior de TAREA-008, no con la candidata aprobada. Manifiesto idéntico y proyecto coincidente. Continuación detenida conforme al paso 4 de TAREA-009: no se repite el push ni se ejecuta la suite.
Fecha: 2026-12-23.
Rama: `coord/innovae-staging`.
TAREA-009 leída: blob `f9a2b34d482b70554aa4d74672a46d7bc7b755af`.
INFORME-012 leído: blob `d45a48e0c98305c71a83f24e49917975bf1f06ff`.

## Ejecutado

- Comprobada por el conector la ausencia previa de INFORME-013.md (404). Leídos TAREA-009 e INFORME-012 publicados.
- Recuperadas las herramientas, autenticación e identidad privadas existentes y las copias de `.local-tarea-008/`. No se reinstaló software ni se repitió OAuth; no se mostró contenido de autenticación ni identificadores.
- Creada una carpeta privada nueva `.local-tarea-009/fresca`, inicialmente inexistente y fuera de cualquier checkout Git. Se conservaron los destinos y logs anteriores, incluida la verificación fallida de TAREA-008.
- Ejecutada UNA descarga de lectura del mismo proyecto mediante clasp con su archivo de autenticación explícito y el identificador previamente guardado. Salida bruta conservada únicamente en el nuevo almacenamiento privado. El comando terminó con código 0; no se repitió.
- Comparados por bytes la fuente descargada y la candidata exacta de TAREA-008, la fuente descargada y el respaldo fresco anterior, y ambos manifiestos. Verificada también la identidad de la configuración local generada por clasp y el conjunto de archivos esperado.
- Guardados inventario privado y resultados sanitizados separados de la descarga. No se ejecutó el código descargado ni se repitieron los mocks ya superados.

## Comparación real

| Comprobación | Resultado |
| --- | --- |
| Lectura remota completada | true |
| Identidad del proyecto coincidente con la guardada | true |
| Conjunto de archivos esperado, sin módulos adicionales | true |
| Un único módulo de código, sin duplicado Code.gs/Código.js | true |
| Fuente remota coincide byte a byte con candidata aprobada TAREA-008 | **false** |
| Fuente remota coincide byte a byte con respaldo fresco anterior TAREA-008 | **true** |
| Manifiesto remoto idéntico al respaldo fresco anterior | **true** |
| Candidata privada TAREA-008 conservada y coincidente con el material aprobado | true |
| Respaldo fresco TAREA-008 intacto respecto a su inventario | true |
| Respaldo original INFORME-006 intacto respecto a su inventario | true |
| Descarga nueva intacta respecto a su inventario | true |

Estas comparaciones resuelven la incertidumbre de INFORME-012 para el momento de esta lectura: la fuente actual es la anterior. No se afirma una reconstrucción de todos los posibles estados transitorios durante el push fallido. No se publican hashes del respaldo, fuente, configuración, URLs ni identificadores privados.

## Permisos efectivos y aprobaciones

La política declarada de esta sesión sigue indicando `sandbox_approval=false`. No se supuso que la autorización del chat la cambiara.

La descarga se ejecutó con `sandbox_permissions=use_default`, sin excepción nueva, reutilizando la instalación y la autenticación existentes. La sesión contiene un prefijo previamente aprobado para ese comando concreto de clonación de lectura. El comando normal terminó correctamente esta vez. Esto acredita la lectura observada, no acceso irrestricto ni aprobación general para escrituras o ejecuciones futuras.

En esta intervención no se solicitó `require_escalated`, no hubo una nueva solicitud de aprobación rechazada y no se cambió ninguna política. El rechazo automático de la intervención anterior permanece documentado en INFORME-012; no se borra ni se reinterpreta como aprobado.

## Continuación y presupuesto

TAREA-009 establece: «Si la fuente sigue siendo la anterior, es distinta o el manifiesto difiere: detener, informar de la comparación y NO repetir el push». La coincidencia con la candidata es false, por lo que no se cumplen las condiciones para continuar a los pasos del editor.

| Acción | Invocaciones/efectos en esta intervención |
| --- | --- |
| clasp push | 0 |
| planificarValoracionManualStaging | 0 |
| consultarValoracionManualStaging | 0 |
| ejecutarValoracionManualStaging | **0** |
| Creaciones ficticias reales por el agente | 0 |
| Intentos de correo por el agente | 0 |

La autorización conserva su máximo de tres creaciones, un evento propio activo a la vez y once intentos de correo al único destinatario previamente configurado. No se utilizó ese presupuesto ni se consideró adicional al de TAREA-008. No se intentó otra escritura para instalar la candidata.

El estado de STAGING_VALORACION_MANUAL_V1 **no se ha consultado**: no se deduce SIN_EJECUTAR ni ningún otro estado. No hay JSON público de consulta real y no se fabrica a partir de mocks. No se verificaron cuota, propietario/destinatario o restauración en runtime, porque no se llegó a invocar funciones del editor. No se abrió el navegador ni enlaces de los correos.

`recepcionCorreoVerificada=false`; no se leyó Gmail. Tampoco se verificaron estados de reservas ni eventos activos de Google, y los cero anteriores se refieren exclusivamente a efectos iniciados por este agente en esta intervención.

## Conservación, publicación y pendiente

Se conservan todas las copias y evidencias anteriores. La nueva descarga, inventario privado, log y comparaciones permanecen locales en `.local-tarea-009/`. Única publicación: este INFORME-013.md mediante el conector GitHub, con lectura posterior de comprobación; los informes anteriores permanecen intactos.

La ejecución pendiente de valoración no queda completada. Una nueva escritura requiere revisión del fallo del push y una instrucción que la incluya; TAREA-009 no la autoriza. No se amplía el alcance para resolverla en esta intervención.

Sin instalaciones, OAuth nuevo, cambios de políticas/APIs/scopes/configuración o despliegues; sin clasp run, deploy, API executable, suites históricas, borrado de propiedades, limpieza o manipulación de reservas ajenas. Sin cambios en main, producción, workflows o web pública. La validación HTTP/clics reales del flujo nuevo y la preparación de producción siguen fuera de alcance.
