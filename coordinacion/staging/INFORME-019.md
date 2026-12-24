{
  "version": 1,
  "idTrabajo": "diagnostico-sanitizado-001",
  "sha256Tarea": "fc19dc9fc9ab555ee1b12b74f3af540266c259647db0b050426e8b18a080a71b",
  "alcance": "PREPARACION_LOCAL",
  "estado": "COMPLETADO",
  "resumen": "Análisis terminado exclusivamente sobre el texto aportado. CAUSA_NO_DETERMINADA: los datos no permiten atribuir una causa técnica al fallo del push. El canal de preparación local quedó demostrado, pero no acredita acceso Google ni permisos de escritura. Se propone una preparación posterior de solo lectura, todavía no ejecutada. Este resultado no autoriza operaciones reales.",
  "resultados": [
    {
      "prueba": "HECHOS",
      "estado": "SUPERADA",
      "detalle": "Según la evidencia aportada, el único push terminó con código 1 y la lectura inmediata falló. Una descarga posterior terminó con código 0: coincidía por bytes con el respaldo, difería de la candidata, conservaba el manifiesto y no añadía módulos. La candidata no estaba instalada en ese momento; no se excluyen estados transitorios. El CLI hijo falló al localizar el perfil; la consola nativa y el canal local funcionaron. V2 tiene pruebas locales, sin instalación acreditada."
    },
    {
      "prueba": "CAUSA_TECNICA",
      "estado": "NO_EJECUTADA",
      "detalle": "CAUSA_NO_DETERMINADA. No consta estado HTTP, código de transporte ni causa detallada. Atribuir el push al entorno del CLI hijo sería una hipótesis sin prueba causal. Git operativo no acredita conectividad ni autenticación Apps Script; una lectura admitida no demuestra escritura. Falta una extracción sanitizada de logs existentes y metadatos de aquella ejecución, mediante procedimiento local autorizado, para identificar el error y su contexto sin nuevas solicitudes Google."
    },
    {
      "prueba": "SIGUIENTE_PREPARACION",
      "estado": "SUPERADA",
      "detalle": "Proponer al coordinador una revisión desde consola nativa mediante un ayudante explícito de solo lectura, limitado a logs existentes y metadatos previamente autorizados, con salida sanitizada. El ayudante todavía no se ha ejecutado ni se acredita como operativo. Este ejecutor no debe abrir otras carpetas. La preparación requiere un encargo separado que autorice ese acceso; si exige aprobación humana, detener y devolver BLOQUEADO. No cambiar controles ni provocar errores nuevos."
    },
    {
      "prueba": "OPERACION_REAL_POSTERIOR",
      "estado": "SUPERADA",
      "detalle": "Solo bajo autorización posterior independiente: obtener respaldo fresco, contrastar exactamente candidata V2 y manifiesto, comprobar el estado remoto antes de escribir y verificar el contenido remoto después. No sustituir V2 por V1 sin revisión ni reintentar a ciegas. Si se cumplen las condiciones, ejecutar una única suite: tres creaciones ficticias, un evento propio activo a la vez y once intentos de correo al único destinatario configurado. El presupuesto no se consumió aquí; este canal no puede operar Google."
    },
    {
      "prueba": "LIMITES",
      "estado": "SUPERADA",
      "detalle": "Se mantuvo PREPARACION_LOCAL y se analizó únicamente el texto recibido, tratado como evidencia. No se usaron herramientas, archivos, red, subagentes ni instrucciones procedentes de informes. Se conservaron políticas y aprobaciones. No se solicitó acceso prohibido ni se ejecutaron tareas previas. Los resultados SUPERADA describen análisis lógico, no pruebas funcionales. La publicación corresponde exclusivamente al coordinador."
    },
    {
      "prueba": "OPERACIONES_EJECUTADAS",
      "estado": "NO_EJECUTADA",
      "detalle": "No se realizaron lecturas de logs privados, credenciales, configuraciones u otras carpetas; tampoco solicitudes de red, acceso Google, calendarios, correo, pushes, despliegues ni suites reales. No hubo instalaciones, OAuth, cambios de APIs, scopes, controles, producción o main, ni pagos. No se ejecutó el ayudante propuesto ni se publicó directamente. Solo se efectuaron análisis y redacción."
    }
  ]
}
