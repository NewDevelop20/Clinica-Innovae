# Valoración manual — integración local y pruebas completas

Estado: implementación integrada y comprobada en simulación. No desplegada.

## Resultado

Se portó la candidata del agente local al Code.gs y formulario actuales del checkout
Cloud, en rama aislada `feat/valoracion-manual-integrada`. Los informes 009 y 010 se
conservan como resultados parciales históricos; esta revisión añade evidencia nueva.
No se conectó a Google ni se usaron historiales reales, CRM o credenciales locales.

La primera tabla mantiene reglas confirmadas: consulta inicial con Carmen o Javier,
tratamientos médicos con Javier, antecedente externo obliga revisión médica. La
solicitud interna declarada queda pendiente hasta comprobación explícita de clínica.
El paciente no puede acreditar esa comprobación mediante el formulario ni su enlace.

El nuevo perfil es explícito, de servidor y limitado a servicios seleccionados. Solo
el fixture LOCAL_FIXTURE lo activa en esta fase. El contrato operativo no lo activa,
no cambia estados PENDIENTE ni copia las duraciones propuestas a la agenda real.
No se convierte una estimación o una declaración del paciente en aptitud clínica.

## Integración realizada

- Code.gs: parsing contextual, derivación de POST/GET, profesional y duración
  concordantes, constancia mínima de comprobación y preservación de permisos/estados.
- Guardas de staging: wrapper de gestión admite el argumento de comprobación sin
  alterar aislamiento ni catálogo ficticio permitido.
- Web: una única carga de catálogo elige la modalidad; sin bootstrap con dos contratos
  potencialmente distintos. Campos nuevos solo en perfil compatible. La modalidad
  anterior y servicios fuera de alcance conservan su recorrido.
- Horas: conserva antelación exacta, paso, margen, rechazo de respuestas tardías y
  comprobación de servicio/perfil. El servidor rechaza cambios de perfil entre la
  consulta y el POST, también al revalidar bajo lock.
- Solicitudes ya creadas con revisión: conservan ese requisito y la restricción del
  profesional aunque después se desactive el perfil. Una reprogramación vuelve a
  dejar pendiente la comprobación. Los registros anteriores no se migran.
- Gestión: checkbox oculto en valoración inicial y exigido para confirmar tratamientos.
- Chatbot: conserva orientación del backend en errores de catálogo, disponibilidad
  vigente (`horas_libres`), ruta antigua (`horas_bloqueadas`) y POST. La candidata local
  previa solo parcheaba la ruta antigua: las pruebas sobre el checkout real detectaron
  la omisión. Se corrigió; no se atribuye éxito a aquella primera ejecución fallida.
  No se añade acreditación automática ni un diálogo nuevo de historial al chatbot.

El parseo y la huella anteriores se mantienen con perfil inactivo o fuera de alcance.
Los datos de valoración nuevos se guardan solo en solicitudes del perfil, asociados
al índice existente: motivo/declaración, requisito y constancia administrativa mínima,
sin importar historias clínicas. Estos datos no se devuelven en consultas públicas.

## Pruebas ejecutadas

| Comando | Resultado |
|---|---|
| `node --test reservas/tests/*.test.cjs` | 172/172: 110 previas, 39 del nuevo flujo, 19 regresiones de integración, 4 de cambio de perfil |
| `python -m pytest -q` en chatbot | 58/58: 55 previas y 3 de orientación/no acreditación falsa |
| `python reservas/tests/verificar_valoracion.py --salida <carpeta-local>` | 22 escenarios, 390/1440 px, todos superados |
| `python reservas/tests/verificar_formulario.py` | Regresión del formulario anterior y límites temporales superada |
| `node reservas/tests/verificar_gestion.cjs` y `python reservas/tests/verificar_gestion.py` | Gestión anterior, estados y calendario, 390/1440 px, superados |
| `python reservas/generar_reglas.py --check` | Contratos sincronizados |
| `git diff --check` | Sin errores de formato |

Los 19 tests suplementarios comparan con expectativas/referencia canónica del parser
y huella históricos; no afirman ejecutar una segunda copia privada completa del motor
original. La preservación funcional también está cubierta por las 110 pruebas previas.

Los 22 escenarios de navegador usan Chromium y el motor de Apps Script en VM con
Calendar, MailApp y servicios Google en memoria. HTTPS se intercepta/aborta. La
plantilla de gestión y RPC se renderizan/simulan localmente, sin transporte Google real.
Incluyen perfiles nueva/interna/externa/no acreditada/contradictoria, aceptación del
paciente sin confirmar, confirmación clínica con y sin comprobación, error/reintento,
respuestas tardías, catálogo inválido, perfil inactivo, cambio de perfil antes del
envío y servicio fuera de alcance. Las capturas contienen solo datos ficticios.

Durante el portado, la batería Python ampliada falló por pérdida de orientación en
la ruta vigente de horas libres; la ejecución final pasa íntegra tras corregirlo.
Las pruebas del navegador se repitieron desde el ejecutor portable incluido en el
repositorio para comprobar su reproducción, no solo desde un script temporal.

## Pendiente antes de operaciones reales

Esta fase queda cerrada en simulación. No se ha actualizado Apps Script, desplegado
web, ejecutado suites reales, enviado correos ni creado/cancelado eventos de Google.
No se modificaron API/scopes, propiedades de pruebas previas ni producción.

El perfil médico actual está deliberadamente limitado a LOCAL_FIXTURE. No se debe
habilitar en Google modificando guardas o copiando el fixture. Una validación real
posterior necesita código/perfil de staging compatible revisado, recursos aislados,
un plan acotado de efectos y autorización específica. Las duraciones siguen siendo
la base orientativa con salvedades aceptada por el usuario; no una confirmación
clínica directa de tiempos por Carmen.

## Entrega al agente local

Código integrado conservado en Cloud: commit `10c5aaf` de la rama local
`feat/valoracion-manual-integrada`, basada en `e304c0b` del checkout Cloud.
No se han publicado esos commits de código ni integrado main.

Se publica únicamente este informe y
`adjuntos/TAREA-007-integracion-cloud-final.json`, un JSON que conserva el campo `patch` con el diff revisable del código
integrado, pruebas y documentación. No es fuente privada completa descargada de
Google. Se revisó que no contiene una URL privada de Apps Script ni correo personal
literal; los identificadores de los mocks son ficticios.

El parche se refiere al checkout Cloud indicado. No aplicarlo automáticamente al
Code.gs antiguo de main ni al archivo privado de Google con wrappers concatenados:
comprobar contexto y versiones antes. No incluye las credenciales/configuración de
Google ni los respaldos locales del usuario, y no concede autorización de escritura.

TAREA-006 y TAREA-007 quedan cerradas en su alcance local/simulado con esta evidencia
posterior a los informes parciales. El agente local no necesita repetir OAuth,
instalaciones, suites históricas o pruebas ya pasadas sin cambios nuevos que lo
justifiquen. No hay una nueva tarea de ejecución real asignada por este informe.
