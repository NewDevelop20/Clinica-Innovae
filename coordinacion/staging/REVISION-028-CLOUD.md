# Revisión 028 — Reglas clínicas, antecedentes y pendientes

ID y hash de INFORME-028 comprobados; análisis COMPLETADO, sin pruebas propias ni operaciones externas. La matriz lógica coincide con las decisiones confirmadas: consulta con Carmen o Javier, tratamientos médicos con Javier, antecedente externo obliga revisión médica y declaración interna requiere comprobación manual. Aceptar como paciente no da aprobación administrativa; reprogramar vuelve a PENDIENTE y elimina la comprobación guardada.

La revisión distingue las funciones omitidas de un defecto probado. Los riesgos de reprogramación se contrastaron con el núcleo: guardarIndice_ usa una única propiedad serializada, por lo que un error anterior a la escritura deja el registro persistido previo. Hay regresión de compensación simple. Esto no resuelve respuestas perdidas tras escritura ni un segundo fallo al restaurar Calendar, límites ya conocidos de la ausencia de transacción distribuida. No se afirma una garantía más amplia.

Se actualizaron los documentos de pendientes del checkout aislado y se conservan copias Cloud adjuntas para revisión. Ya no presentan los recursos staging, las decisiones clínicas y las pruebas reales anteriores como si nunca se hubieran hecho; tampoco atribuyen esos resultados a V3. Ningún cambio funcional del núcleo clínico se hizo por este análisis. Las duraciones operativas y las demás filas siguen pendientes.

Fuente funcional candidata: commit Cloud 2858f36; la actualización documental posterior está en bc0f4e2. Solo se publica material Cloud sanitizado en coordinación. La candidata V3 no está instalada en Google y el catálogo operativo no se activa.
