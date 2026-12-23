# Comprobación de valoración previa y antecedentes

Estado: reglas funcionales recibidas; se adopta comprobación manual por la clínica. No se integra un programa de gestión en esta fase.
Alcance actual: primera tabla de medicina estética. No se conecta a registros reales,
no se accede a pacientes ni se cambia la agenda o el despliegue en esta preparación.

## Reglas recibidas del usuario

- El equipo actual es Carmen y Dr. Javier Romero. Los siete tratamientos de medicina
  estética corresponden a Javier. La primera consulta / valoración puede atenderla
  Carmen o Javier y no exige otra valoración anterior.
- Para clientes previos, la clínica dispone de datos que pueden consultarse para
  comprobar antecedentes; ser cliente previo no demuestra por sí solo que se haya
  realizado el mismo tratamiento ni que exista una valoración aplicable.
- Si el mismo tratamiento se realizó previamente en Innovae, su registro permite a
  la clínica comprobar el antecedente antes de gestionar otra solicitud.
- Si se realizó en otra clínica, primero debe haber revisión con el médico:
  Dr. Javier Romero. Esta excepción restringe el profesional de la valoración;
  no se debe ofrecer Carmen como sustituta de esa revisión médica.
- Para clientes nuevos sin registros, la ruta inicial es primera consulta / valoración.

## Flujo de solicitud

| Situación comprobada | Siguiente paso | Profesional |
|---|---|---|
| Tratamiento previo en otra clínica | Solicitar revisión médica antes de solicitar el tratamiento | Javier Romero |
| Registro verificado del mismo tratamiento en Innovae | Permitir que la clínica gestione la solicitud de tratamiento, pendiente de aprobación | Javier Romero |
| Clienta conocida, pero sin antecedente aplicable comprobado | Revisar el historial; mientras no se acredite la valoración, mantener la ruta de valoración | Carmen o Javier para valoración inicial; revisión médica específica con Javier |
| Clienta nueva sin registro | Primera consulta / valoración | Carmen o Javier |
| Fuente de historial no disponible, coincidencia dudosa o consulta fallida | No dar la valoración por acreditada; derivar a comprobación de la clínica | Según el motivo de consulta |

La declaración de tratamiento en otra clínica obliga a revisión con Javier incluso
si existe una ficha de cliente. Una ficha o un «ya soy cliente» no sustituyen esa
revisión. La existencia de antecedentes internos tampoco confirma automáticamente
aptitud médica ni una cita: la clínica conserva la aprobación de las solicitudes.
No se establece aquí una vigencia temporal inventada para valoraciones antiguas.

## Comprobación manual elegida

El usuario aclara después que actualmente no dispone de ese programa y lo deja para
más adelante. La clínica comprobará los antecedentes y la valoración de forma
manual antes de confirmar el tratamiento. La integración con un CRM/base de datos
queda fuera de esta fase. No importar historias clínicas al repositorio o al
formulario público. TAREA-006 prepara la implementación y sus pruebas simuladas.

El formulario podrá recoger si es primera visita y si el tratamiento anterior fue
en Innovae o fuera; esas declaraciones orientan el recorrido, no acreditan el
historial. El backend debe volver a aplicar el requisito y la restricción de
profesional, porque el navegador no puede decidirlos de forma autoritativa.

Las respuestas públicas no deben devolver el historial de una persona al introducir
su email/teléfono. La clínica necesita una comprobación interna autenticada y una
salida mínima (verificado/pendiente y derivación), sin datos de pacientes en logs de
pruebas o Git. Esto es un requisito de la integración propuesta, no una funcionalidad
ya instalada.

## Estado del trabajo

Duraciones orientativas aceptadas por el usuario como base de planificación:
30/30/60/60/40/90/30/60 minutos para la primera tabla. Se mantienen las salvedades de
consulta amplia, Blumed sin fuente cuantitativa específica y técnica vascular no
confirmada. No equivalen a duraciones clínicas confirmadas directamente por Carmen.
No se han aplicado al calendario real. El margen existente de diez minutos es aparte.

No se habilita reserva directa de tratamientos por marcar una casilla de cliente
previo. El catálogo operativo permanece cerrado hasta implementar y verificar el
flujo aplicable. La decisión actual se documenta sin ejecutar reservas de prueba,
consultar bases de datos reales o pedir nuevas credenciales.
