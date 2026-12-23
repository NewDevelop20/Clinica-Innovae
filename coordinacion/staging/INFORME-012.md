# Informe 012 — Preparación verificada; actualización y ejecución real bloqueadas

Conclusión: BLOQUEADA. Preparación y nueve tests locales completados. Un único push terminó con error; la lectura posterior falló y la aprobación oficial de verificación fue rechazada por la política automática. No se acredita la actualización remota. El ejecutor real NO SE HA INVOCADO.
Fecha: 2026-12-23.
Rama: `coord/innovae-staging`.
TAREA-008 leída: blob `816257f211d28aa681a08889b41f3f443eda70e7`.
INFORME-011-CLOUD: blob `a87fff7fa8fa44dd15fa60aff3a752e840c20451`.
INFORME-012-CLOUD: blob `5d59300aa2675de808b4886c615adae3c9592f62`.
Adjunto runtime: blob `f0f88d6a930f4055bdfe0b60a6bb5e2421e353c6`.

## Autorización y límites

El mensaje del usuario autoriza expresamente la actualización exclusiva del staging conocido y una ejecución con máximo tres reservas ficticias y once intentos de correo al destinatario ya autorizado. No se pidió de nuevo esa autorización. Se conserva además el máximo de un evento propio activo a la vez de TAREA-008.

La autorización del usuario no modifica la política de ejecución de herramientas. No se cambiaron políticas, recursos, destinatario, API, scopes ni despliegues. No se usó el navegador ni otra vía de escritura para eludir los errores o el rechazo de la aprobación.

## Ejecutado y verificado localmente

- Comprobada por el conector la ausencia previa de INFORME-012.md (404). Leídos tarea, ambos informes Cloud y paquete nuevo.
- Reutilizados clasp 3.4.1, autenticación e identificador locales de la sesión anterior. Se comprobó existencia de herramientas/autenticación y versión; no hubo instalación, login, logout ni nuevo consentimiento OAuth.
- Creada carpeta privada nueva `.local-tarea-008/`, fuera de cualquier checkout Git. Se conservaron las carpetas anteriores.
- Extraído el JSON sin BOM ni conversión de saltos de línea. Hash del JSON exacto: `92129174179435e61bb34993043879f875fae81e6feff3d80bf1805effb1ddb9`.
- Verificados los hashes publicados de los cuatro textos: Code.gs, tests/soporte.cjs, tests/valoracion-staging.test.cjs y VALIDACION.md. Hash de la fuente nueva preparada en Cloud: `cf5c6307e6aaceceed1a23d58cd9c60092e45d44b2147287fd95f083cf8f93a0`. Son hashes del material público aprobado, no del respaldo privado.
- `node --check` sobre copia .js de la fuente nueva: correcto. No se ejecutó una descarga privada como código Node.
- Reproducidos los nueve tests portables del archivo generado exacto. INNOVAE_STAGING_CODE apuntó únicamente al Code.gs extraído del paquete, y se retiró al terminar el proceso de pruebas. No se instalaron dependencias.

Comando de pruebas, desde la carpeta extraída:

```text
INNOVAE_STAGING_CODE=<Code.gs extraído y verificado>
node --test tests/valoracion-staging.test.cjs
```

Resultado real local: **9 tests, 9 pass, 0 fail, 0 skipped**. Calendar, correo y demás servicios son mocks en memoria.

| Test portable | Resultado local |
| --- | --- |
| Plan de solo lectura y perfil inactivo | SUPERADO |
| Recorrido completo, 3/11, restauración y no repetición | SUPERADO |
| Guardas de propietario, destinatario, recursos, cuota y bloqueo | SUPERADO |
| Fallo de correo: detención sin reintento | SUPERADO |
| Fallo Calendar/persistencia previa: sin efectos no registrados | SUPERADO |
| EN_CURSO y lectura fallida: sin reinicio ni falso cero | SUPERADO |
| Perfil no activable por configuración pública/POST | SUPERADO |
| Presupuesto previo al servicio y un evento activo | SUPERADO |
| Registros ajenos, evidencia histórica y objetos borrados por ID | SUPERADO |

Los resultados Cloud 181/58/22 se leyeron como evidencia publicada anterior; no se repitieron ni se atribuyen a Google real en esta intervención.

## Lectura fresca y contraste privado

Se descargó una copia fresca del mismo proyecto usando el identificador privado existente y autenticación explícita de clasp. El comando de lectura terminó con código 0: dos archivos Google, fuente y manifiesto; más configuración local de clasp.

- Identificador de la copia fresca coincidente con el guardado previamente: true; valor no publicado.
- Fuente y manifiesto frescos coinciden byte a byte con la verificación posterior de INFORME-008: true. No aparecieron módulos o cambios ajenos.
- Inventario de hashes guardado separado y privado. Comparación final de todos los archivos de esta copia fresca: intactos.
- Respaldo original de INFORME-006 verificado contra su inventario: intacto.
- Comparado privadamente el diff frente al paquete nuevo. Se identificaron cambios de valoración, parseo/huella contextual, metadatos persistentes, séptimo argumento de comprobación administrativa y gestión del paciente; alias ficticios B/D y prueba-1/prueba-2; adaptadores de creación/correo y presupuesto persistido antes de efectos; suite nueva y consulta de diagnóstico.
- Las funciones exigirStaging_, exigirCorreoStaging_ y exigirPropietario_ son idénticas a las de la copia fresca. El diagnóstico histórico diagnosticarSuiteAutomaticaStaging se conserva idéntico, aunque cambia de posición. Las suites históricas están en el paquete y no se invocaron. Su fuente incluye revisión de aserciones de cancelación ya documentada por Cloud; esto no modifica sus informes persistidos.
- Se comprobaron nombres de funciones: ninguna función histórica desaparece. La coincidencia repetida abrirCalendario pertenece a scripts de páginas separadas ya existentes, no a una concatenación adicional del archivo servidor.
- Creada otra carpeta privada de trabajo: sustitución del único Código.js por los bytes exactos del nuevo Code.gs, conservando el nombre remoto original. Sin concatenación, sin segundo módulo Code.gs. Manifiesto y .clasp.json copiados intactos desde la lectura fresca.
- clasp status correcto: solo appsscript.json y Código.js incluidos; .clasp.json no incluido. Fuente de trabajo exacta y manifiesto idéntico comprobados de nuevo al cerrar.

Una primera consulta local de status usó una ruta relativa desde el directorio incorrecto y no encontró el ejecutable. Se corrigió el directorio y status terminó correctamente. No inició ninguna operación Google ni consumió un intento de push.

## Push y verificación remota

| Operación | Resultado observado |
| --- | --- |
| Lectura fresca previa | ÉXITO, código 0 |
| Push sin --force | UN intento, código 1 |
| Reintentos de push | 0 |
| Lectura posterior con clasp clone | Intentada, código 1 |
| Solicitud oficial de aprobación para lectura posterior | RECHAZADA antes de ejecutar |
| Fuente remota coincide con candidata | NO DETERMINADO |
| Manifiesto remoto posterior coincide | NO DETERMINADO |
| Fuente remota sigue siendo la anterior | NO DETERMINADO |

El push y la descarga de verificación informan fallo de solicitud a la API de contenido de Apps Script. La salida conservada no ofrece una causa adicional tras «reason:». No se publican el endpoint con identificador ni los logs brutos. No se atribuye el fallo a OAuth, API desactivada, TLS, firewall ni a una causa exclusiva sin evidencia.

Tras el error de push solo se intentó lectura, nunca otra escritura. La carpeta de verificación permanece vacía. La ausencia de archivos de verificación y el código 1 no prueban que el remoto se haya conservado ni actualizado: el estado posterior queda desconocido.

Se solicitó por el mecanismo oficial `exec_command` una excepción `sandbox_permissions=require_escalated` exclusivamente para la descarga de verificación, con autenticación existente y destino privado vacío. Se explicó que no subía ni ejecutaba código. **La política automática rechazó la petición antes de ejecutarla**, indicando que no permite solicitar permisos elevados con `sandbox_approval=false`. No hubo aprobación obtenida ni solicitud pendiente al usuario. No se reiteró el intento para evitar esa política.

## Ejecución real y presupuesto observado

La condición previa de TAREA-008 —fuente y manifiesto remotos verificados— no se cumplió. Por ello no se abrió el editor para invocar funciones.

| Función o efecto | Observado en esta intervención |
| --- | --- |
| planificarValoracionManualStaging | 0 invocaciones |
| ejecutarValoracionManualStaging | **0 invocaciones** |
| consultarValoracionManualStaging | 0 invocaciones |
| Creaciones reales por ejecución de la suite | 0; suite no iniciada por el agente |
| Intentos de correo por ejecución de la suite | 0; suite no iniciada por el agente |
| Estado guardado de STAGING_VALORACION_MANUAL_V1 | NO CONSULTADO; no inferir SIN_EJECUTAR |
| Cuota y coincidencia de propietario/destinatario en runtime | NO COMPROBADAS en Google |
| Estados propios y eventos activos reales | NO CONSULTADOS; no inferir cero |
| Restauración de configuración en runtime | NO EVALUADA; suite no invocada |
| Comparación de informes históricos reales | NO EJECUTADA; sin escrituras intencionadas sobre sus propiedades |
| recepcionCorreoVerificada | false; Gmail no leído |

Casos reales de la suite:

| Caso | Resultado real |
| --- | --- |
| DERIVAR_NUEVA_SIN_ANTECEDENTE | NO EJECUTADO |
| CREAR_VALORACION_INICIAL | NO EJECUTADO |
| RECHAZAR_VALORACION_INICIAL | NO EJECUTADO |
| DERIVAR_EXTERNA_SOLO_MEDICO | NO EJECUTADO |
| CREAR_REVISION_EXTERNA | NO EJECUTADO |
| RECHAZAR_REVISION_EXTERNA | NO EJECUTADO |
| CREAR_TRATAMIENTO_INTERNO | NO EJECUTADO |
| BLOQUEAR_CONFIRMACION_SIN_COMPROBAR | NO EJECUTADO |
| IMPEDIR_CONFIRMACION_DEL_PACIENTE | NO EJECUTADO |
| CONFIRMAR_TRAS_COMPROBAR | NO EJECUTADO |
| CANCELAR_TRATAMIENTO_PROPIO | NO EJECUTADO |
| CIERRE_Y_HUECO_LIBRE | NO EJECUTADO |

**JSON público de consulta: NO DISPONIBLE**, porque no se invocó la consulta real ni se verificó la instalación. No se fabrica un JSON de runtime a partir de los mocks y no se etiqueta el estado como EN_CURSO, DETENIDA o COMPLETADA por deducción.

## Conservación, publicación y siguiente paso

Se conservan paquete extraído, tests, respaldo fresco, inventario privado, diff privado, copia de trabajo y logs en `.local-tarea-008/`. Fuente fresca y respaldo inicial permanecen intactos. No se publican dichos archivos ni configuración, hashes del respaldo, identificadores, direcciones personales, URLs privadas o propiedades.

Única publicación de esta intervención: este INFORME-012.md por el conector GitHub, con lectura posterior de comprobación. Se preservan informes y adjuntos anteriores. No se publica nuevo código ni se cambia main, workflow, producción o web pública.

La siguiente operación admisible es una **lectura verificable del remoto** en un entorno con los permisos oficiales necesarios; conservar todas las copias y no repetir el push. Si alguna intervención posterior encuentra un informe de ejecución ya existente, solo consultarlo. El mensaje actual no se utiliza para ampliar presupuesto, cambiar recursos, borrar claves o reintentar efectos tras un fallo. Cualquier decisión posterior debe partir del estado real y de los límites de TAREA-008.

No hubo deploy, versiones, API executable, clasp run, otras suites, cambios de destinatario, APIs/scopes, propiedades de pruebas o limpieza. No se abrieron enlaces de correos ni se leyó Gmail. No se acredita transporte HTTP/clics reales del flujo nuevo ni preparación de producción.
