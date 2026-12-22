# Primera tabla — consulta y medicina estética

Confirmación recibida del usuario tras hablar con Carmen: solo Carmen y Dr. Javier Romero. Los siete tratamientos de medicina estética son de Javier; primera consulta / valoración puede atenderla cualquiera de los dos. Se conserva el ID `doctor` para Javier; no se migran eventos históricos.

La primera consulta / valoración no requiere valoración previa. Los otros siete tratamientos sí la requieren. No se ha confirmado cómo acreditar esa valoración realizada ni habilitado la reserva directa de tratamientos.

Duraciones: propuesta de planificación, no tiempos clínicos confirmados por Innovae. El margen existente de 10 minutos se añade aparte y no sustituye preparación/anestesia u observación. Las referencias externas incluyen protocolos y técnicas que pueden diferir.

| Opción | Profesional confirmado | Valoración previa | Referencia externa | Bloque propuesto | Fuente |
|---|---|---|---|---|---|
| Primera consulta / valoración | Carmen o Javier Romero | No | 30 min focalizada; 45–60 min completa | 30 min * | [F1](#fuentes) |
| Eliminación de Arrugas | Javier Romero | Sí | 15–30 min | 30 min | [F2](#fuentes) |
| Rellenos con Ácido Hialurónico | Javier Romero | Sí | Pocos minutos hasta 60 min | 60 min | [F3](#fuentes) |
| Hilos Tensores | Javier Romero | Sí | 45–60 min | 60 min | [F4](#fuentes) |
| Mesoterapia | Javier Romero | Sí | 30–40 min facial | 40 min | [F5](#fuentes) |
| Endolifting con Fibra Óptica | Javier Romero | Sí | 60–90 min | 90 min | [F6](#fuentes) |
| Eliminación de Manchas y Lesiones (Blumed) | Javier Romero | Sí | Sin duración específica verificada | 30 min * | Sin fuente cuantitativa |
| Eliminación de Arañas Vasculares | Javier Romero | Sí | Escleroterapia: 30–45 min; posible observación 15 min | 60 min * | [F7](#fuentes) |

## Condiciones de las propuestas

- **Primera consulta / valoración:** Propuesta para valoración focalizada. Una evaluación amplia puede requerir 45–60 minutos; no es duración confirmada por Innovae.
- **Eliminación de Arrugas:** Referencia de neuromoduladores, técnica descrita en la ficha actual de la web. Ajustar según zonas y protocolo.
- **Rellenos con Ácido Hialurónico:** Propuesta para el extremo superior publicado; depende de las zonas y del procedimiento concreto.
- **Hilos Tensores:** Propuesta basada en el extremo superior del rango publicado; revisar preparación local.
- **Mesoterapia:** Referencia de mesoterapia facial; otras zonas o protocolos pueden necesitar otro bloque.
- **Endolifting con Fibra Óptica:** Propuesta basada en el extremo superior publicado; preparación/anestesia y extensión pueden añadir tiempo.
- **Eliminación de Manchas y Lesiones (Blumed):** Hipótesis operativa de 30 minutos SIN fuente cuantitativa específica verificada para Blumed. No equiparar con otros láseres ni activar este tiempo como dato clínico validado.
- **Eliminación de Arañas Vasculares:** Referencia condicional de escleroterapia (30–45 minutos más posible observación de 15). No está confirmada la técnica concreta de Innovae; si es otra, revisar el bloque.

## Fuentes

Páginas consultadas por HTTP el 2026-12-22; se comprobó el contenido de cada enlace citado, no solo el resumen de búsqueda. Consultas de buscadores sin resultado, páginas redirigidas o errores no se usan como evidencia de duración.

- **F1:** [Dr. Pablo Ifrán — Primera consulta](https://drpabloifran.com/primera-consulta/) — «Evaluación Estética Focalizada ~30 minutos; Evaluación Dermatológica-Estética ~45–60 minutos.»
- **F2:** [Clínica Carmen Fontes — Toxina botulínica](https://www.clinicacarmenfontes.com/medicina-estetica/toxina-botulinica-neuromoduladores) — «La sesión completa dura entre 15 y 30 minutos.»
- **F3:** [Cleveland Clinic — Dermal Fillers](https://my.clevelandclinic.org/health/treatments/22667-dermal-fillers) — «The whole process can take a few minutes or up to an hour.»
- **F4:** [Instituto de Benito — Hilos tensores](https://www.institutodebenito.com/medicina-estetica/hilos-tensores/) — «El procedimiento dura aproximadamente entre 45 y 60 minutos.»
- **F5:** [e-Quirónsalud — Mesoterapia facial](https://e-quironsalud.es/medicina-estetica/mesoterapia-facial) — «El procedimiento dura entre 30 y 40 minutos.»
- **F6:** [Airklinic — Endolifting](https://airklinic.com/tratamientos-laser/endolifting/) — «La sesión suele durar aproximadamente entre 60 y 90 minutos.»
- **F7:** [Cleveland Clinic — Sclerotherapy](https://my.clevelandclinic.org/health/treatments/6763-sclerotherapy) — «It takes about 30 to 45 minutes. After treatment, the provider may ask you to keep lying down for 15 minutes or so.»

## Cambios preparados en Cloud, sin aplicar a Google

En el checkout de trabajo Cloud se actualizan únicamente el equipo de reservas y los campos confirmados de esta primera tabla en `reservas/reglas.json`, regenerando Apps Script y la copia Python. Los otros 19 registros permanecen sin nuevas atribuciones.

Las duraciones propuestas se guardan aparte en `reservas/propuesta-medicina-estetica.json`. `duracionMin` sigue sin definir y los estados operativos siguen PENDIENTE. Esto evita que una estimación se presente como duración aprobada o abra un tratamiento sin comprobar su valoración previa.

No hay despliegue, push de código a Google ni modificación del staging ficticio ya validado. La capacidad técnica global de tres no se cambia: con dos profesionales el motor ya impide más de una cita simultánea por profesional. Cambiar personal no confirma por sí solo número de cabinas o recursos.


Validación del checkout Cloud: 110 pruebas Node de reservas y 55 pruebas Python del
chatbot superadas; contrato generado sincronizado. Este informe de propuesta no
ordena operaciones al agente local. La rama de coordinación transporta la tabla
para revisión, no el código del checkout Cloud ni un despliegue. Los enlaces a
archivos de reservas describen ese trabajo preparado, no una actualización de main.
