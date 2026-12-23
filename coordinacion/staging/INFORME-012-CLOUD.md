# Informe 012 Cloud — Ejecutor de valoración preparado para staging

Estado: PREPARADO Y VERIFICADO EN SIMULACIÓN. Ninguna actualización ni operación
Google real ejecutada en esta fase. TAREA-008.md deja el trabajo concreto para el
agente local; el usuario debe autorizarle expresamente ese alcance al iniciarla.

## Implementado

- Perfil médico de staging limitado a una ejecución privada del propietario. Los
  alias usan los tratamientos ficticios B/D y profesionales prueba-1/prueba-2.
  No se modifica la primera tabla clínica ni se habilitan tratamientos reales.
- Tres recorridos: valoración inicial, antecedente externo solo con médico y
  antecedente interno pendiente de comprobación explícita de la clínica.
- Hasta tres intentos de creación, un evento propio activo a la vez y once intentos
  de correo. Instrumentación del núcleo con comprobación de anclas. Registro previo
  al efecto, bloqueo tras fallo de servicio y comparación de incrementos por caso.
- Suite de 12 casos, una sola reclamación persistente; una repetición consulta sin
  crear ni enviar. Resultado y diagnóstico de agenda/índices sanitizados.
- Restauración de configuración en memoria, preservación de informes anteriores,
  guardas y diagnósticos históricos. Un corte conserva EN_CURSO; no se reanuda ni
  limpia por deducción. Error de lectura es desconocido, no cero eventos.

## Verificado localmente

| Comprobación | Resultado |
| --- | --- |
| Node, motor y regresiones | 181/181 (172 previas + 9 del ejecutor) |
| Python, chatbot | 58/58, mediante entorno virtual existente |
| Chromium, integración anterior con cambio del núcleo | 22/22 a 390/1440 px |
| Nueve tests portables sobre Code.gs generado exacto | 9/9 |
| Contratos sincronizados y diff --check | Correctos |
| Adjunto con valores privados predeterminados vacíos | Revisado; sin correo personal literal ni URL privada /exec |

Calendar, MailApp y demás servicios se simulan en estas pruebas. Chromium intercepta
las solicitudes Google y aborta otros HTTPS. Los presupuestos se han verificado en
mocks, no observado todavía en una ejecución de Google. Se cubren fallos de correo,
Calendar, persistencia previa, guardas de propietario/recursos/cuota/bloqueo,
no repetición, interrupción, objetos borrados devueltos por ID y registros ajenos.

La invocación inicial con el Python genérico no encontró pytest. Se utilizó el
entorno virtual ya existente; no se instaló software ni se cambió la configuración.

## Entrega

Código conservado en Cloud: `249856f`, rama local feat/valoracion-manual-integrada.
Solo se publica en la rama de coordinación el informe, la tarea y el adjunto nuevo
preparado en Cloud. No se publica ninguna descarga o respaldo privado de Google.

Adjunto: `adjuntos/TAREA-008-runtime-cloud.json`.

- SHA-256 JSON: `92129174179435e61bb34993043879f875fae81e6feff3d80bf1805effb1ddb9`
- SHA-256 Code.gs extraído UTF-8 sin BOM: `cf5c6307e6aaceceed1a23d58cd9c60092e45d44b2147287fd95f083cf8f93a0`
- STAGING_BUILD preparado: `2028061118010a869484105641d8594c117eee1a82ab464ae8643d1dea62aebf`

El adjunto contiene fuente generada nueva, soporte/mock y test portable, y notas.
Cada texto incluye su hash. Sustituye el único archivo fuente del staging tras
comparación privada; no concatenarlo al anterior ni copiar el manifiesto Cloud.
El manifiesto remoto y configuración privada se conservan. Se incluye el diagnóstico
histórico para no perder ese ayudante al reemplazar la fuente.

## Pendiente real

Autorización específica al agente local y ejecución de TAREA-008: respaldo fresco,
contraste, un push del editor verificado y una sola ejecución real con presupuesto
3/1/11. INFORME-012.md recogerá el resultado observado. No se modifica /exec, no hay
clasp deploy/run ni API executable. No usar enlaces de los correos durante la suite.

Permanecen pendientes la recepción de correo, transporte HTTP/clics reales del nuevo
flujo y activación operativa del catálogo. No hay CRM ni automatización de aptitud
clínica. Esta preparación no acredita que el nuevo flujo funcione ya en Google ni
que esté listo para producción.
