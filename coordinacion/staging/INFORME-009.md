# Informe 009 — Valoración manual: candidata local y pruebas del motor

Conclusión: PARCIAL. Candidata local preparada; 39 pruebas del motor simulado superadas. Pendientes las pruebas automáticas de navegador a 390 y 1440 px y la revisión de integración con el checkout Cloud. No está lista para subir a Google.
Fecha: 2026-12-23.
Rama de intercambio: `coord/innovae-staging`.
TAREA-006 leída: blob `8d5bd41be0e7d67e3295850683ee3ad9d94734fe`.
Commit base del código web leído: `9505c951c6dcc1f9926d1a5b2159a4b2cd641eee`.

## Ejecutado

- Comprobada por el conector la ausencia de INFORME-009.md (404) y en los archivos locales. Leídos los ocho informes anteriores, las reglas de valoración, la propuesta de primera tabla y el cierre de continuación. El cierre recoge confirmación posterior de recepción por el usuario; no se ha consultado Gmail.
- La raíz local no es un checkout Git. Se ha conservado así, sin clonar encima. Código web y tests base obtenidos del repositorio mediante el conector, en una carpeta privada nueva.
- Localizados clasp 3.4.1, archivo de autenticación y copias anteriores. No se reinstalaron herramientas ni se repitió OAuth. La existencia del archivo no acredita vigencia actual de la sesión: no se intentó utilizarla.
- Reutilizada como base histórica la copia de verificación posterior al push de INFORME-008, que contiene la continuación. No se tomó el respaldo inicial de INFORME-006 como estado actual. No hubo nueva lectura de Google y no se afirma que la copia siga coincidiendo con el remoto hoy.
- Creada candidata separada con 19 reemplazos acotados del backend y módulo nuevo de valoración. El código de las guardas de staging permanece en la candidata; no se adapta el staging real a un catálogo médico.
- Preparados cambios de `assets/reservas.js` y un formulario local aislado a partir del formulario del repositorio. Se eliminan del documento de prueba mapas, chat y dependencias externas. Este formulario no se ha ejecutado en navegador todavía.

## Comportamiento preparado

- Antecedente del mismo tratamiento separado de primera visita: nunca, Innovae, otra clínica o no acreditado. Datos ausentes o contradictorios no acreditan el antecedente interno.
- Sin antecedente aplicable, orientación a consulta con Carmen o Javier. Antecedente externo obliga revisión con Javier incluso para clienta anterior y selección «cualquiera».
- Declaración interna compatible permite solicitar tratamiento con Javier, siempre PENDIENTE y con comprobación manual aún necesaria.
- POST y disponibilidad rechazan servicio/profesional incompatibles de forma estructurada. No convierten una cita de tratamiento en una valoración manteniendo una hora consultada para otra duración.
- Antes de confirmar un tratamiento, la acción con token administrativo válido exige un booleano explícito de comprobación. Un campo POST o token de paciente no lo sustituye. Se conserva constancia mínima: verificada, fecha y vía administrativa; sin historia clínica ni vigencia inventada. Se mantiene el mecanismo existente de autorización mediante enlace administrativo; no se incorpora un sistema nuevo de cuentas.
- Consulta inicial no exige otra valoración. Reprogramación conserva motivo y profesional, rota tokens y deja pendiente la comprobación para la nueva confirmación. No reasigna eventos históricos a otro profesional.
- La web candidata recoge el antecedente, muestra la derivación y vuelve a consultar horas al cambiar el recorrido. Usa horas del motor en lugar del cálculo antiguo fijo de 60 minutos. El catálogo incompatible falla cerrado. Estos cambios de UI requieren todavía ejecución y revisión visual.

## Verificado: motor simulado

Resultado final de `node --test .local-tarea-006/valoracion.test.cjs`: **39 tests, 39 pass, 0 fail, 0 skipped**.
Sintaxis de `candidata/Codigo.js` y `candidata/reservas.js`: `node --check`, sin errores.

Se evalúa el motor de la copia candidata en VM Node. Calendar, MailApp, PropertiesService, LockService, Session y respuestas Google son dobles locales en memoria. El contrato de ocho servicios y dos profesionales es un fixture explícito. Las duraciones 30/30/60/60/40/90/30/60 son la base de planificación de la tarea, no tiempos clínicos validados en Google.

Las pruebas funcionales llaman las rutas internas reales de POST/GET y gestión de la candidata, no únicamente la función clasificadora. Para admitir ese contrato local se sustituye **solo dentro de la VM de pruebas** la función de aislamiento por un doble que exige fixture y destinatarios ficticios. La guarda real se conserva aparte y otra prueba comprueba que rechaza ese entorno. Esto no verifica las guardas con configuración real ni el transporte de un despliegue Google.

La primera batería registró 20 fallos porque el adaptador dejaba activa la guarda de recursos de staging frente al fixture médico. Se corrigió el adaptador de simulación, conservando el código de la guarda en la candidata; la batería final pasó íntegra. No se presenta la primera ejecución fallida como superada.

| Caso de TAREA-006 | Resultado observado |
| --- | --- |
| 1. Nueva clienta, consulta y duración | SUPERADO en motor simulado |
| 2. Antecedente interno, tratamiento PENDIENTE | SUPERADO |
| 3. Confirmación sin comprobación manual | Rechazada, SUPERADO |
| 4. Acción administrativa válida y constancia mínima | SUPERADO |
| 5. Paciente/campo POST no acreditan comprobación | SUPERADO |
| 6. Externo, Carmen, cualquiera y reprogramación | SUPERADO en rutas del motor |
| 7. Clienta conocida, duda y contradicciones | SUPERADO |
| 8. Primera consulta con ambos profesionales | SUPERADO |
| 9. Rechazo, modificación, disponibilidad y reintentos | SUPERADO en los escenarios simulados descritos |
| 10. Navegador 390 y 1440 px | PENDIENTE; no ejecutado |

También se comprobaron margen de diez minutos, duraciones del servicio, festivo, domingo, pasado, fecha inexistente, hora fuera de paso/horario, fallo de correo sin duplicación, fallo de persistencia con reversión del evento, rechazo de token anterior y ausencia de contacto/historial en disponibilidad pública. Los locks son simulados: no se acredita concurrencia real entre procesos ni entrega real de correo.

Inventario de conservación antes/después: **11.312 archivos preexistentes comprobados, cero diferencias** en herramientas y carpetas privadas anteriores. Sus hashes y rutas individuales permanecen privados.

## Bloqueado y pendiente

- No está instalado Playwright/Puppeteer en el entorno local consultado. El runtime del conector Node devolvió `The requested module './index.js' does not provide an export named 'default'`. El inventario CUA devolvió `The browser access host is unavailable`; Chrome nativo sí aparece disponible. No se han instalado paquetes para resolverlo ni se ha probado el formulario con Chrome nativo. Estos hechos dejan pendiente la batería automática de navegador, no demuestran un fallo de la candidata.
- Falta montar el transporte simulado de navegador conectado al mismo motor, ejecutar 390/1440, comprobar cambios de hora y respuestas tardías, falso éxito, mensajes y controles administrativos/paciente. No hay capturas ni resultados de esas pruebas.
- El código web de la rama y el backend privado difieren del checkout Cloud no publicado. El adjunto es para revisión y portado controlado; no acredita integración con esos cambios ni compatibilidad completa con otras tablas. El fixture solo cubre la primera tabla. No se ha habilitado el catálogo operativo.
- Antes de cualquier operación real posterior hacen falta revisión de los cambios, plan específico y autorización correspondiente. La preparación actual conserva el límite de cero correos y eventos reales.

## Archivos y entrega revisable

Trabajo privado conservado en `.local-tarea-006/`: fuentes base, candidata, preparadores, fixture, adaptador VM, tests, log final e inventarios. No se publica esa carpeta ni la fuente Google.

Adjunto permitido: [TAREA-006-cambios-locales-v1.json](adjuntos/TAREA-006-cambios-locales-v1.json). Contiene reemplazos textuales exactos y ordenados, módulo nuevo, cambios del JavaScript web, campos nuevos del formulario, fixture y tests nuevos. Cada ancla debe existir una sola vez; detener ante cualquier diferencia. No es un paquete desplegable ni incluye el motor privado completo. El adaptador VM permanece local y se describe arriba; para reproducir los tests se necesita una copia privada del motor y adaptar sus servicios simulados.

Se revisó el adjunto para excluir configuración, emails reales, identificadores, URLs privadas, autenticación, hashes del respaldo y logs brutos. Solo se publican este informe y ese adjunto bajo `coordinacion/staging/`; no se modifica main ni se solicita PR o workflow. La publicación y lectura posterior se realizan con el conector GitHub.

## No ejecutado

Ninguna conexión a Google, login, clone/pull, push, deploy, run, función real, suite anterior, continuación, cambio de API/scopes o configuración. Ningún correo, evento o acceso a registros reales. Ninguna integración CRM. Ninguna afirmación de aptitud clínica ni prueba real de Google superada. TAREA-006 permanece PARCIAL por los pendientes indicados.
