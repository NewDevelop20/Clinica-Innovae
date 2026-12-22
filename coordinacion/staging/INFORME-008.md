# Informe 008 — API activa y continuación de staging completada

Conclusión: COMPLETADA. Ajuste de cuenta habilitado y conservado activo; adición aprobada verificada en remoto; continuación ejecutada una sola vez con tres casos correctos y resultado persistido.
Fecha UTC: 2026-12-22 13:48 UTC.
Tarea: TAREA-005.md, blob `18e2b5f13c2d8dd6fd7e3e71d06a803f7561d15b`.
Alcance de ejecución: TAREA-004.md, blob `86e59bbfac1812eac741d749b87002d16511ff42`.
Rama: `coord/innovae-staging`.

Esta actualización sustituye el estado PARCIAL de este mismo informe tras recibir el «Sí» del usuario para aplicar el ajuste localizado. No se sobrescriben los informes anteriores; la versión parcial permanece en el historial Git.

## Ejecutado y verificado

- Activada mediante la interfaz oficial la API de Google Apps Script que aparecía desactivada. La cuenta coincide con la sesión prevista de staging. Tras recargar la misma configuración se observó de nuevo Activado.
- El cambio es un ajuste de cuenta, no exclusivo de staging. Se deja activo conforme a la autorización del usuario; no autoriza operaciones futuras por sí mismo.
- Reutilizados clasp 3.4.1, autenticación e identificador locales exclusivos. No se reinstalaron herramientas ni se cambiaron cliente OAuth o scopes.
- Descargada una nueva copia fresca del mismo proyecto antes de escribir. Fuente y manifiesto coincidieron byte a byte con el respaldo de INFORME-006; el respaldo original y su inventario permanecen intactos.
- Revalidado el SHA-256 del adjunto aprobado: 5b613723aea4a4ac251c3d054ffeda57d821454d28eec258a53963a049d5b444. Las funciones todavía no estaban presentes.
- Preparada una nueva copia de trabajo privada: todos los bytes previos de Código.js conservados; solo un salto de línea separador y el adjunto exacto añadidos. appsscript.json permanece idéntico.
- Comprobadas sintaxis con node --check y lista de clasp status: únicamente Código.js y appsscript.json incluidos; .clasp.json no incluido. Sin ejecución local del código Apps Script.
- Realizado UN nuevo intento de clasp push después de habilitar la API, sin --force ni despliegue. Terminó con código 0.
- Descargada otra copia remota tras el push, con código 0. Coincide byte a byte con la copia de trabajo aprobada y con el mismo identificador local. El respaldo original sigue intacto.
- En el editor del proyecto confirmado se seleccionó consultarContinuacionAutomaticaStaging y se ejecutó una consulta previa de lectura: devolvió SIN_EJECUTAR.
- Seleccionada y comprobada continuarPruebasAutomaticasStaging; pulsado Ejecutar UNA VEZ. Se observó el inicio y la finalización de esa ejecución en el registro del editor, sin nuevas solicitudes de OAuth.
- Recogido el JSON real COMPLETADA/ok:true. Después se ejecutó únicamente consultarContinuacionAutomaticaStaging para verificar el estado guardado: devolvió exactamente el mismo JSON. No se volvió a invocar la continuación.

| Comprobación | Resultado |
| --- | --- |
| API habilitada inicialmente | false |
| Cambio efectivo de API realizado | true |
| API activa después de recargar | true |
| API dejada activa | true |
| Respaldo original intacto | true |
| Lectura fresca previa coincide con respaldo | true |
| Adjunto, sintaxis y adición única verificados | true |
| Manifiesto y bytes anteriores preservados | true |
| Nuevo push completado | true; un intento, código 0 |
| Fuente remota coincide con adición aprobada | true |
| Estado previo de continuación | SIN_EJECUTAR |
| Invocaciones de continuarPruebasAutomaticasStaging | 1 |
| Consultas de estado, sin repetir efectos | 2; una previa y otra posterior |
| Resultado guardado coincide con ejecución | true |
| Recepción de correo verificada | false |

## Resultado real sanitizado

El siguiente JSON se observó en la ejecución y, de nuevo, en la consulta del estado persistido:

```json
{
  "tipo": "CONTINUACION_AUTOMATICO_STAGING",
  "estado": "COMPLETADA",
  "ok": true,
  "informeOriginalConservado": true,
  "cancelacionVerificadaPorEstadoYAgenda": true,
  "cancelacionRepetida": false,
  "maxReservasAdicionales": 1,
  "correosAdicionalesPrevistos": 3,
  "recepcionCorreoVerificada": false,
  "casos": [
    {
      "caso": "HUECO_CANCELADO_LIBRE",
      "ok": true
    },
    {
      "caso": "SEGUNDA_SOLICITUD",
      "ok": true
    },
    {
      "caso": "RECHAZO_CLINICA",
      "ok": true
    }
  ],
  "recorridoCompletadoConVerificacionPosterior": true,
  "duracionMs": 28077
}
```

| Caso | Resultado real |
| --- | --- |
| HUECO_CANCELADO_LIBRE | SUPERADO |
| SEGUNDA_SOLICITUD | SUPERADO |
| RECHAZO_CLINICA | SUPERADO |

Según las aserciones reales de la continuación, se verificó la cancelación histórica por estado y ausencia en agenda, se creó una solicitud ficticia adicional y se rechazó, quedando RECHAZADA, con permiso de paciente revocado y sin evento activo en el rango correspondiente. No se repitió la cancelación histórica.

Los tres correos son los previstos por el recorrido aprobado. El éxito de sus llamadas/aserciones no acredita recepción en el buzón: no se leyó Gmail ni hubo confirmación independiente del usuario. recepcionCorreoVerificada permanece false.

informeOriginalConservado:true es el resultado declarado por la continuación aprobada, cuyo código remoto se verificó antes de invocarla. No se tomó una instantánea independiente del contenido de la propiedad original antes y después. No se borraron ni reiniciaron STAGING_AUTOMATICO_V1 o STAGING_AUTO_CONT_V1.

La suite original sigue siendo un informe histórico DETENIDA. Esta continuación completa el recorrido con verificación posterior; no convierte en exitosa aquella ejecución original.

## Permisos obtenidos y alcance

- Autorización expresa de TAREA-005 y confirmación «Sí» del usuario al aplicar el ajuste de API mediante el control del navegador. Se utilizó exclusivamente la interfaz oficial; no endpoints internos.
- Tres comandos con sandbox_permissions=require_escalated aceptados por el mecanismo oficial: lectura fresca, único nuevo push y lectura de verificación. Se aplicaron las aprobaciones/reglas vigentes para esos comandos concretos; no se dedujo acceso general.
- Las excepciones por comando se ejecutan fuera del sandbox y no garantizan la misma barrera técnica de archivos. Todas las escrituras intencionadas quedaron en las carpetas privadas del workspace, separadas de Git y producción.
- La ejecución por UI se limitó a la continuación y sus consultas expresamente autorizadas, con máximo una reserva adicional y tres correos previstos al destinatario que comprueban las guardas. No se copió ni cambió dicho destinatario.

## Cambios realizados y límites conservados

- Ajuste API de Google Apps Script activo en la cuenta.
- Fuente de staging actualizada exclusivamente con el adjunto aprobado y verificada por una nueva lectura.
- Copias locales privadas fresca, de trabajo y de verificación; resultado sanitizado y logs locales. El respaldo inicial y sus hashes se conservan sin cambios.
- Actualización remota exclusiva de coordinacion/staging/INFORME-008.md mediante el conector de GitHub, con revisión de contenido sanitizado y verificación posterior del commit.

No se modificaron producción, main, despliegue web, versiones web, otras APIs, scopes ni acceso. No se utilizó clasp run, API executable, --force o deploy. No se reejecutó la suite original ni otros ayudantes; no hubo limpieza, borrado manual de eventos/propiedades ni repetición de casos.

No se publican código Google, respaldos, autenticación, hashes del respaldo, logs brutos, datos de cuenta, identificadores o URLs privadas. No se solicitó ejecutar workflows ni se creó PR.

## Cierre

TAREA-005 y la continuación acotada de TAREA-004 quedan completadas con evidencia real y resultado persistido. La recepción de correo sigue pendiente de una comprobación separada del usuario. No se requiere ni se ha iniciado ninguna nueva operación sobre reservas.
