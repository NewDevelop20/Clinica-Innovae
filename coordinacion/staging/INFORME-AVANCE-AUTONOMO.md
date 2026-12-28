# Avance autónomo — 28 de diciembre de 2026

## Resultado comprobado

La coordinación automática Cloud–agente local funcionó por Git sin copiar resultados
de PowerShell al chat. El coordinador V3 superó su arranque nativo, publicó escucha,
recogió seis encargos, publicó sus informes y terminó por el límite establecido.
Cloud verificó ID, hash, alcance y resultado de los seis informes y el acuse final
DETENIDO con seis entradas consumidas. Balance: cinco COMPLETADO y uno BLOQUEADO.
La cola queda vacía; no se borraron históricos ni se reiniciaron presupuestos.

La sesión terminó. Este informe no promete vigilancia posterior, acceso interactivo
a PowerShell o funcionamiento del equipo después de suspenderlo o apagarlo.

## Trabajo realizado

1. Renovación explícita del coordinador: comprobación del proceso previo y de los
   informes concluidos, conservación de identificadores para no repetir trabajos,
   acuses ESCUCHANDO/TRABAJANDO y presupuesto de ocho horas/seis entradas.
2. Revisión automática del runtime de valoración manual. El agente detectó que un
   error al leer la agenda en una guarda no dejaba la ejecución bloqueada. Cloud
   reprodujo el contraejemplo y obtuvo una regresión fallida antes de corregirlo.
3. Corrección en la candidata: cualquier excepción de las guardas previas de correo
   o creación bloquea efectos posteriores en el mismo contexto, aunque el llamador
   capture el error y el servicio vuelva a responder. Se mantiene el presupuesto.
4. Comprobaciones adversarias: Calendar crea y falla después; Mail acepta y pierde
   la respuesta; falla el checkpoint final; falla una lectura de agenda o identidad.
   En las simulaciones no se repiten los efectos y se conserva evidencia consultable.
5. Revisión de profesionales, antecedentes, confirmación y reprogramación. Las reglas
   de valoración manual se mantienen coherentes con las decisiones confirmadas.
6. Actualización de pendientes: se corrigen documentos obsoletos que presentaban la
   preparación inicial y las pruebas históricas como inexistentes. Se separa esa
   evidencia del flujo médico nuevo, todavía pendiente de Google real.

## Evidencia de cada encargo

| Tarea | Informe automático | Resultado | Evidencia propia del encargo |
|---|---|---|---|
| 015: modelo de renovación | [024](INFORME-024.md) | COMPLETADO | Diez casos del modelo simulado ejecutados con Node en Windows |
| 016: revisión de efectos ambiguos | [025](INFORME-025.md) | COMPLETADO | Análisis textual; señaló la guarda no bloqueante |
| 017: batería de implementación local | [026](INFORME-026.md) | BLOQUEADO | EPERM al crear la carpeta; cero tests de esa batería ejecutados |
| 018: revisión de la corrección | [027](INFORME-027.md) | COMPLETADO | Análisis textual del código corregido |
| 019: contrato de valoración manual | [028](INFORME-028.md) | COMPLETADO | Análisis de reglas y límites del núcleo aportado |
| 020: contraste de evidencias | [029](INFORME-029.md) | COMPLETADO | Revisión textual final; Cloud verificó después informe y cierre |

Arranque real: [INFORME-900](INFORME-900.md). Cierre real del protocolo:
[COORDINADOR-LOCAL-ESTADO.json](COORDINADOR-LOCAL-ESTADO.json).
Los informes textuales no equivalen a ejecución de tests de implementación.

## Pruebas Cloud superadas

| Batería | Resultado | Alcance |
|---|---|---|
| Reservas, Node completo | 191/191 | Servicios Google simulados |
| Ejecutor acotado, archivo generado exacto | 19/19 | Subconjunto de los 191, repetido sobre Code.gs exacto |
| Coordinador V3 | 44/44 | Repositorios, procesos y cancelación simulados |
| Bootstrap portable de esa batería | 44/44 | Ejecución Cloud; no es la batería Windows bloqueada |
| Sincronización de reglas y formato | Correctos | Generador --check y git diff --check |

No sumar las repeticiones o subconjuntos como casos únicos. Las pruebas Python y de
navegador de la integración anterior se conservan como evidencia histórica; no se
reejecutaron aquí porque los cambios nuevos afectan al runtime y su documentación.

## Candidata conservada

Paquete Cloud nuevo: [TAREA-008-runtime-cloud-v3.json](adjuntos/TAREA-008-runtime-cloud-v3.json).
Fuente SHA-256: `c408eec0da1f17eb8bb25e47133baa98e23b30b5297068a28c2bb13112b5b179`.
Commit funcional Cloud: `2858f36`; documentación posterior: `a50cd3a`.

V3 difiere de V2 en las guardas previas de ambos wrappers y su build. El paquete
incluye soporte y pruebas Cloud, sin manifiesto privado. V1 y V2 permanecen como
históricos. No deben seleccionarse automáticamente para una operación posterior.
Límites conservados: tres intentos de creación, un evento propio activo a la vez,
once intentos de correo a un único destinatario previamente configurado.

## Google y producción: pendientes explícitos

En esta preparación no se hicieron operaciones Google, subidas Apps Script,
despliegues, envíos reales ni cambios de calendario. La última lectura real anterior,
[INFORME-021](INFORME-021.md), encontró la fuente previa y el manifiesto intacto;
V2 no estaba instalada. No hay evidencia de V3 instalada.

Las pruebas reales históricas del flujo anterior siguen siendo válidas para sus
versiones: capacidad, idempotencia, concurrencia, duración/margen, restricciones,
formulario y continuación automática. Proceden de resultados y confirmaciones
anteriores, incluidos [INFORME-008](INFORME-008.md) y los registros aportados por el
usuario. No se repitieron aquí y no validan por herencia la candidata médica nueva.

Pendientes concretos:

- Revisar por el mecanismo oficial la escritura denegada en el agente Windows.
  No hubo retirada de controles, cambio de ruta ni reintento de la tarea bloqueada.
  Ese resultado consume una entrada y permanece BLOQUEADO. Una futura renovación
  requiere revisar este estado; no reclasificarlo para abrir otro presupuesto.
- Preparar una lectura fresca y una actualización de staging revisadas por separado,
  con respaldo privado, identidad y manifiesto contrastados. No reutilizar un
  marcador de un solo uso ni repetir una escritura incierta.
- Instalar y contrastar la candidata exacta y validar el flujo médico real dentro
  de sus límites; separar runtime, HTTP/clics y recepción real de correo. La API
  aceptada no prueba recepción. El despliegue antiguo no acredita las páginas nuevas.
- Confirmar duraciones operativas y las demás filas pendientes antes de habilitar
  el catálogo. Las 27 opciones no se activan por estas simulaciones.
- Conservar los límites de Calendar/Properties: no existe transacción distribuida;
  respuestas perdidas, fallos de restauración y ediciones externas pueden requerir
  reconciliación. No se promete atomicidad ni recuperación universal.

## Reglas clínicas que se conservan

La consulta inicial/valoración puede ser con Carmen o Javier Romero. Los siete
tratamientos de medicina estética corresponden a Javier y requieren valoración;
la consulta inicial no necesita otra valoración previa. Antecedente externo obliga
revisión médica. Una declaración interna queda pendiente de comprobación manual por
la clínica; conocer el contacto no lo acredita. No hay CRM integrado ni consulta
personal automatizada de historiales.

Aceptar como paciente no da aprobación administrativa. Modificar vuelve a PENDIENTE
y borra la comprobación previa cuando corresponde. Las duraciones orientativas no
se convierten en tiempos clínicos aprobados ni en tratamientos habilitados.

El plan para la siguiente fase está en
[SIGUIENTE-FASE-VALORACION.md](SIGUIENTE-FASE-VALORACION.md). Las copias revisadas de
[pendientes staging](adjuntos/PENDIENTES-STAGING-REVISADOS.md) y
[pendientes producción](adjuntos/PENDIENTES-PRODUCCION-REVISADOS.md) recogen el estado
actual sin borrar las evidencias anteriores. Esta entrega cierra la preparación
acotada; el sistema completo no está declarado listo para producción.
