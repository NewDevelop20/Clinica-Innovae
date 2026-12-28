# Tarea 015 — Comprobación simulada del protocolo de coordinación

ID: protocolo-renovacion-001. Alcance PREPARACION_LOCAL.
Informe asignado: INFORME-024.md. Esta tarea no está encolada al publicarla.

Usa exclusivamente estos requisitos y datos ficticios. Puedes crear un modelo y pruebas Node sin dependencias dentro de tu propia carpeta de este trabajo, y ejecutarlos allí mediante las herramientas ya disponibles. No uses red, Git, Google, configuraciones privadas, procesos del sistema, otras carpetas ni archivos de otros trabajos. No instales nada. No publiques directamente. Si una herramienta necesita aprobación, devuelve BLOQUEADO; no cambies controles. No habilites subagentes.

## Objetivo

Construir y probar un modelo independiente, sin efectos externos, para comprobar qué decisiones de coordinación son válidas. Este ejercicio comprueba el contrato propuesto; no prueba el coordinador real, PowerShell, la detención de procesos ni Google.

## Contrato del modelo

- Dos tipos de entrada: RENOVAR y RECLAMAR. El modelo solo devuelve una decisión y un presupuesto simulado; nunca crea procesos ni ejecuta órdenes.
- RENOVAR con proceso anterior vivo y sesión vigente devuelve YA_ACTIVA, conserva su sesión y contador. No abre otro presupuesto.
- RENOVAR requiere plazo anterior vencido, proceso anterior acreditado ausente, y TODOS los trabajos anteriores COMPLETADO, publicados y coincidentes con sus informes. Si falta cualquier dato o hay estado incierto, devuelve REVISAR, no abre sesión ni presupuesto. Nunca borra registros para satisfacer estas condiciones.
- RENOVAR válida abre una sesión nueva con contador cero y conserva TODOS los identificadores anteriores como consumidos, independientemente de su contador nuevo.
- RECLAMAR requiere acuse remoto verificado, sesión vigente, contador inferior a seis e identificador nunca consumido. Registra el ID antes del ejecutor y consume una entrada. El acuse inicial de escucha por sí solo no equivale a un resultado de trabajo.
- RECLAMAR de ID consumido no abre intento, no incrementa contador y no ejecuta nada, incluso si cambia el contenido del encargo.
- RECLAMAR con sesión vencida, seis entradas consumidas o acuse no verificado no puede ejecutar nada. Un timeout posterior deja el ID consumido y requiere revisión, sin repetición automática.

## Casos obligatorios

1. Sesión previa viva y vigente, contador dos: YA_ACTIVA, mismo contador y sesión.
2. Sesión previa vencida pero proceso desconocido: REVISAR, cero nuevas ejecuciones.
3. Vencida y proceso ausente pero trabajo EN_CURSO: REVISAR.
4. Vencida, proceso ausente, dos trabajos COMPLETADO/publicados/coincidentes: nueva sesión, contador cero, ambos IDs consumidos.
5. En esa sesión nueva, reclamar un ID anterior con contenido distinto: no ejecutar ni incrementar.
6. Reclamar un ID nuevo con acuse no verificado: no ejecutar.
7. Con acuse verificado y plazo vigente, seis IDs nuevos distintos consumen exactamente seis entradas; el séptimo no ejecuta nada.
8. Un trabajo nuevo que termina en timeout queda consumido; un reenvío del mismo ID no ejecuta otra vez.
9. Vencida y proceso ausente con informe previo de hash distinto: REVISAR.
10. Sesión actual vencida con contador inferior al límite: no reclamar.

Incluye en tus pruebas tanto la decisión como el número simulado de ejecuciones y los contadores relevantes. Si detectas una ambigüedad del contrato, señálala sin ampliar permisos ni sustituir evidencia faltante por suposiciones.

## Respuesta

Solo JSON del protocolo con id, estado COMPLETADO o BLOQUEADO, resumen y resultados. Devuelve un resultado por caso con nombres CASO_01 a CASO_10 y un resultado ALCANCE. Cada detalle máximo 600 caracteres; sin rutas privadas, contactos, enlaces, tokens ni logs. Indica cuántas pruebas se ejecutaron realmente, cuáles fallaron y si no se pudo ejecutar el modelo. SUPERADA se refiere únicamente al modelo simulado: no acredita la implementación real ni la conexión Windows. ALCANCE debe dejar claro que no hubo operaciones externas. No copies el código del modelo al informe; el coordinador publica únicamente el resultado estructurado.
