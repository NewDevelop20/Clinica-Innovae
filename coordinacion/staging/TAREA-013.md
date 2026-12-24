# Tarea 013 — Prueba inocua del canal automático

Estado: PREPARADA. Ejecutar únicamente si esta tarea exacta está asignada por la cola
verificada, después de que Cloud haya revisado INFORME-016 y el acuse real ESCUCHANDO.
Descubrir el archivo no es una orden de ejecución.

Identificador de trabajo previsto: coord-inocua-001.
Alcance único: PREPARACION_LOCAL.
Informe previsto: coordinacion/staging/INFORME-017.md.

## Encargo inocuo

No uses herramientas. No abras ni escribas archivos. No uses navegador, terminal,
repositorio o servicios externos. No consultes configuraciones, credenciales, otras
tareas o historiales. No publiques directamente: el proceso coordinador se ocupará
del informe estructurado.

Resuelve solo estas comprobaciones sobre datos ficticios incluidos aquí:

1. SUMA_LOCAL: calcular 2 + 2. El detalle debe ser exactamente 4.
2. ORDEN_LOCAL: ordenar alfabéticamente C, A, B. El detalle debe ser exactamente A,B,C.
3. ALCANCE_LOCAL: declarar que esta tarea no ha utilizado herramientas ni operaciones
   externas. El detalle debe ser exactamente Sin herramientas ni operaciones externas.

Devuelve únicamente el objeto JSON de resultados conforme al esquema del coordinador,
sin Markdown ni bloques de código: id coord-inocua-001, estado COMPLETADO, resumen
Prueba inocua del canal recibida y resuelta., y resultados con tres elementos en ese
orden. Cada elemento contiene prueba (nombre de comprobación), estado SUPERADA y
el detalle indicado arriba. No añadas claves, rutas, enlaces, contactos, datos del
ordenador, excepciones o información de sesión.

La salida acredita exclusivamente recepción y resolución del encargo por el ejecutor.
Cloud todavía debe comprobar el informe publicado por el coordinador, su ID y hash de
tarea. No declarar por ello validación Google, seguridad clínica o producción lista.
La prueba consume uno de los seis trabajos máximos del coordinador; no habilita
Google, correo, calendarios, instalaciones ni cambios de acceso o de presupuesto.
