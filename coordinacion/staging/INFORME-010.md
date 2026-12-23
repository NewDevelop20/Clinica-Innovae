# Informe 010 — Integración acotada y regresiones de valoración manual

Conclusión: PARCIAL. Backend integrado en copia privada con perfil del servidor; 58 pruebas Node y 3 pruebas Python superadas en simulación. Portado web preparado con base V2. Pendientes portado al Code.gs público, validación funcional del navegador sobre esta integración y cierre del checkout Cloud. No desplegable.
Fecha: 2026-12-23.
Rama: `coord/innovae-staging`.
TAREA-007: blob `0dd4efb104a1b0e05f80859233b1961bf8e21534`.
REVISION-009-CLOUD: blob `b4d1ba38fbe5e383cfc519d135e089957ff12076`.
Adjunto V2 leído: blob `34a398374631f0e35a0461d0d26914e8baf18db3`.

## Ejecutado

- Comprobada ausencia de INFORME-010 por el conector (404). Recuperadas las carpetas privadas existentes. No se modificaron TAREA-006, sus fuentes ni los respaldos. No se reinstaló clasp ni se repitió OAuth.
- Leídos INFORME-009, revisión Cloud y V2. Los 39+16 resultados de la revisión Cloud se consideran evidencia anterior, no resultados del navegador de esta integración.
- Reconstruido backend en `.local-tarea-007/candidata/Codigo.js` desde la copia de verificación privada de INFORME-008. Se aplicaron los 19 reemplazos V2 con coincidencia única y después cambios acotados de integración. No se incorporó el motor privado completo al adjunto.
- Añadido perfil explícito `REGLAS.perfilValoracion`: identificador `MEDICINA_MANUAL_V1`, activo booleano y lista de servicios. El flujo requiere además entorno `LOCAL_FIXTURE`. Solo el fixture de pruebas lo activa; el backend conserva las guardas originales y los contratos anteriores permanecen sin este perfil. POST no controla su activación.
- Fuera del perfil/alcance, el parser no añade antecedente y conserva el booleano histórico de primera visita. La huella usa exactamente los campos y orden anteriores. No se crean metadatos de valoración ni se borran metadatos preexistentes al reprogramar en modo anterior. No hay migración de registros.
- Con perfil activo se conservan derivación, Javier para antecedente externo, solicitud interna PENDIENTE y comprobación administrativa explícita. La consulta inicial oculta el checkbox y puede confirmarse sin otra valoración previa.
- Preparado JavaScript web compuesto desde base y candidata V2, sin aplicar las sustituciones obsoletas de horario/contrato V1. La selección de modalidad parte del catálogo servidor; fuera del perfil usa el formulario anterior. Los campos se insertan solo con perfil/contrato compatible, y los servicios fuera del alcance no envían antecedente nuevo. La modalidad nueva conserva código V2 de 24 horas exactas, paso, margen vía motor, secuencia de respuestas y concordancia del servicio. Esta preparación web aún no tiene validación funcional de navegador.
- Revisada `chatbot/app/herramientas.py`, blob `a71a5cd968fb938b18795c7c3db69640b8fc4a89`. La versión leída perdía la orientación estructurada al convertir el error de disponibilidad en excepción y al devolver un fallo de POST. Se preparó parche para conservarla en ambas rutas. La ausencia del campo nuevo llega al servidor como antecedente no acreditado en el perfil activo; ni confirmación del resumen ni campo inventado acreditan comprobación clínica. No se incorpora un flujo conversacional nuevo para recoger antecedentes ni se conectan registros reales.

## Verificado en esta integración

Comandos locales sanitizados:

```text
node .local-tarea-007/integrar.cjs
node .local-tarea-007/preparar-web-chatbot.cjs
node --test .local-tarea-007/valoracion.test.cjs .local-tarea-007/regresion.test.cjs
python .local-tarea-007/test_chatbot.py
node --check .local-tarea-007/candidata/Codigo.js
node --check .local-tarea-007/candidata/reservas.js
```

Resultado final Node: **58 tests, 58 pass, 0 fail, 0 skipped**. Son 39 casos activos heredados ejecutados de nuevo contra el backend integrado y 19 regresiones nuevas.

| Área | Evidencia actual |
| --- | --- |
| Reglas del perfil activo | 39 casos superados: POST/GET internos, gestión, paciente, comprobación, reprogramación, duración, margen, estados y tokens |
| Parseo/huella históricos | Comparación con motor original para primera visita ausente, vacía, false, true e inválida; perfil inactivo y servicio fuera de alcance |
| Registros y reintentos anteriores | Comparación de registro serializado con original; sin metadatos nuevos ni duplicados al variar campo nuevo ignorado |
| Metadatos anteriores | Confirmación y modificación conservan constancia previa cuando el perfil no aplica |
| Disponibilidad y paciente anteriores | Bloqueos, consulta de alternativas, aceptación y rechazo superados |
| PRUEBA STAGING A–D | Cuatro servicios ficticios: creación, igualdad con original, reintento, confirmación y reprogramación sin derivación médica ni metadatos nuevos |
| Activación del perfil | POST no lo activa ni lo desactiva |
| Checkbox de consulta | Renderizado simulado oculto en consulta inicial y visible para tratamiento |
| Chatbot | 3 pruebas Python superadas: orientación en disponibilidad, orientación tras POST y ausencia de falsa acreditación, confirmación previa del resumen |
| Sintaxis | JavaScript backend/web y AST Python correctos |
| Navegador integrado 390/1440 | NO EJECUTADO |

Los servicios Google son dobles en memoria en VM Node. El adaptador de TAREA-006 se copió y adaptó en la carpeta nueva. La guarda real sigue presente y se prueba su rechazo al fixture médico; solo el adaptador VM sustituye la comprobación de recursos para esas pruebas. Los tests del chatbot usan cliente ficticio, sin HTTP externo. No se acredita concurrencia entre procesos, autorización real de Google, entrega de correo ni aptitud clínica.

Durante la preparación hubo un fallo de sintaxis en la expresión de URL del bootstrap web generado. Se corrigió el escape y la verificación final de sintaxis pasó. No se usa ese resultado para afirmar comportamiento web superado.

## Bloqueos concretos y pendientes

1. **Portado Code.gs público:** se comprobó secuencialmente V2 sobre la copia pública leída en TAREA-006. Las primeras seis anclas coinciden; la séptima, `'hora','primeraVisita','comentarios'`, tiene cero coincidencias. Se detuvo sin guardar una candidata parcial para ese archivo. La versión pública y los wrappers privados no tienen el mismo formato/funcionalidad. El backend probado es el de wrappers privados; no se afirma integración en Code.gs operativo ni en el checkout Cloud completo ausente.
2. **Instalación para navegador:** Python no tiene Playwright; tampoco se encontró el paquete Node en la comprobación previa. Se intentó instalación NUEVA local aislada, no reinstalación de herramientas existentes, mediante `npm install --prefix .local-tarea-007/herramientas --cache .local-tarea-007/npm-cache --registry=https://registry.npmjs.org --ignore-scripts --no-audit --no-fund --fetch-retries=0 --fetch-timeout=15000 playwright`. Terminó con código 1: petición al registro oficial fallida con **EACCES**. No se obtuvo aprobación de elevación ni se ejecutó fuera del sandbox: la política vigente declara `sandbox_approval=false`. No se atribuye el error a antivirus, TLS o un componente exclusivo sin evidencia.
3. Chrome nativo disponible no demuestra que falten alternativas. V2 aporta batería y servidor reproducibles, pero falta un runtime Playwright utilizable y permitido aquí. No se ha ejecutado ni adaptado completamente esa batería a la integración nueva; no se cuentan sus 16 resultados anteriores como actuales. No se utiliza el navegador personal para eludir el fallo de instalación.
4. Falta probar en 390/1440 la inserción/ocultación de campos, modalidad anterior, servicios fuera de alcance, cambios de perfil/contrato, respuestas tardías, hora/servicio y falso éxito. El bootstrap hace una consulta inicial de perfil y después el formulario consulta su contrato: es necesario verificar ese segundo paso y cambios de contrato entre respuestas antes de considerar la web integrada y lista. Falta también revisar visualmente la gestión y la información de primera visita del HTML operativo.
5. El parche chatbot mantiene la orientación estructurada sin acreditar antecedentes ausentes. Falta su regresión completa en el checkout Cloud y decidir el recorrido conversacional para recoger el nuevo campo con disponibilidad concordante. No se afirma integración global de chatbot.

## Entrega y conservación

Adjunto: [TAREA-007-integracion-parcial-v1.json](adjuntos/TAREA-007-integracion-parcial-v1.json). Incluye reemplazos ordenados y módulo backend, preparadores nuevos que consumen V2, parche chatbot y tests nuevos. Exige coincidencia única por ancla y trabajo sobre copias locales. No incluye fuente privada completa, configuración Google, autenticación, datos de pacientes, URLs privadas o hashes del respaldo. No debe aplicarse automáticamente a versiones diferentes.

La candidata, adaptadores, fixtures, logs y fuentes base quedan privados en `.local-tarea-007/`. Las carpetas anteriores se reutilizaron por lectura; no se ejecutó ningún preparador de TAREA-006 sobre ellas. Comparación final del inventario privado previo: **11.312 archivos comprobados, cero diferencias**; sus hashes permanecen locales. Solo se publican este informe y el adjunto nuevo, preservando los informes previos. La lectura posterior verifica su contenido publicado.

## Plan acotado posterior, no ejecutado

Primero cerrar el portado Code.gs y las regresiones de navegador/checkout en simulación. El perfil actual requiere LOCAL_FIXTURE y no debe habilitarse en Google cambiando guardas para sortearlo. Una posible validación real necesita una tarea nueva con código y contrato aislados revisados, aprobación expresa y comprobación de recursos/destinatarios antes de cualquier efecto.

Para una primera validación mínima del recorrido anterior, proponer **máximo una solicitud ficticia y un evento simultáneo, con tres correos como máximo**: crear una vez (dos avisos), consultar estado/agenda, rechazar desde gestión válida (un aviso) y verificar estado RECHAZADA y ausencia de evento activo. Sin confirmar, modificar ni repetir suites históricas. Este recorrido no validaría el perfil médico nuevo; su plan real necesita revisión separada una vez integrado.

Recuperación ante corte: guardar localmente el identificador de solicitud y requestId antes de avanzar; ante duda consultar por lectura el registro y agenda, no crear otra solicitud ni repetir un rechazo por suposición. Si no puede determinarse el efecto, detener y reportar para decisión del usuario. No borrar índices, reiniciar propiedades ni limpiar eventos automáticamente. Este plan no concede permiso de ejecución y no se ha iniciado.

## No ejecutado

Cero accesos a Google, correos o eventos reales. Sin clasp login/clone/pull/push/deploy/run, funciones reales, suites anteriores, CRM, cambios de API/scopes/configuración o estados de continuaciones. Sin main, producción, despliegues, PR o workflows solicitados. TAREA-007 permanece PARCIAL por los bloqueos y pendientes descritos.
