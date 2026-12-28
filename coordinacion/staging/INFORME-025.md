{
  "version": 1,
  "idTrabajo": "revision-runtime-ambiguo-001",
  "sha256Tarea": "cd6cf6774dbafb55a5bd5325ada73c29b61a6f77d3f46a7ceb4dce6d57a8c731",
  "alcance": "PREPARACION_LOCAL",
  "estado": "COMPLETADO",
  "resumen": "Revisión textual concluida. Los wrappers bloquean tras excepciones del servicio y fallos de escritura, pero existe una vía demostrada que no activa el bloqueo. La seguridad integral depende del núcleo omitido. Todas las pruebas funcionales quedan propuestas y no ejecutadas.",
  "resultados": [
    {
      "prueba": "CREACION_AMBIGUA",
      "estado": "SUPERADA",
      "detalle": "Simular createEvent que lanza antes del efecto y que registra un evento antes de lanzar: comprobar intentosCreacion=1, eventosCreados=0, bloqueo=true y efectos reales simulados=0/1. Una segunda llamada al wrapper debe quedar impedida. El objeto ambiguo no se devuelve ni se guarda como referencia; el módulo no lo elimina y puede localizarlo mediante consulta por rango y prefijo. Su conservación frente al núcleo omitido no queda demostrada. Pruebas no ejecutadas."
    },
    {
      "prueba": "CORREO_AMBIGUO",
      "estado": "SUPERADA",
      "detalle": "Simular sendEmail con excepción antes y después del envío: comprobar intentosCorreo=1, correosAceptados=0, bloqueo=true y envíos simulados=0/1. Aunque el núcleo capture la excepción y continúe, otro envío mediante este wrapper debe detenerse antes del efecto. Una respuesta normal solo incrementa aceptación; no acredita recepción. La garantía depende de que todos los envíos atraviesen el wrapper. Pruebas no ejecutadas."
    },
    {
      "prueba": "PERSISTENCIA",
      "estado": "SUPERADA",
      "detalle": "Proponer fallo transitorio y persistente al guardar el contador: intento en memoria=1, efecto=0 y bloqueo=true; el valor persistido puede seguir en 0. Con reclamación existente, otra suite solo consulta y añade 0 efectos. Fallar persistentemente el checkpoint final tras el recorrido completo: memoria con 3 creaciones y 11 aceptaciones, reclamación conservada y excepción propagada; el informe almacenado puede seguir EN_CURSO sin reflejar el fallo final. Pruebas no ejecutadas."
    },
    {
      "prueba": "CONSULTA",
      "estado": "SUPERADA",
      "detalle": "Las lecturas de agenda e índices distinguen error mediante null y bandera false, frente a cero y true. Proponer evento propio activo sin índice: activos=1, solicitudes=0 y ambas lecturas correctas; una nueva suite no añade efectos. Autorización, lectura de propiedades y JSON inválido pueden lanzar fuera de esos catch. No se copian mensajes de excepción al informe registrado, pero se propagan errores y se copia íntegro el informe almacenado: no hay anonimización universal. Prueba no ejecutada."
    },
    {
      "prueba": "CONTRAEJEMPLOS",
      "estado": "SUPERADA",
      "detalle": "Defecto demostrado: activosValoracionStaging_ lanza durante el guard de creación, fuera del try del servicio; bloqueada permanece false. Si el núcleo captura ese error y continúa, un correo posterior válido puede ejecutarse: comprobar 0 intentos de creación y 1 intento de correo. Además, con contexto null los wrappers permiten efectos sin límites; su alcance depende de los llamadores. Faltan doPost y procesadores para demostrar cobertura total, ausencia de limpieza o efectos directos. Prueba no ejecutada."
    },
    {
      "prueba": "ALCANCE",
      "estado": "SUPERADA",
      "detalle": "Dictamen local: revisión terminada con un defecto de bloqueo identificado y dependencias pendientes de verificar. No queda acreditada la prohibición integral de continuar efectos tras cualquier error. Solo se analizó el texto suministrado; no se ejecutó código, servicios ni pruebas funcionales, ni se consultaron archivos o red. Este informe no autoriza subida, suite, cambios de propiedades ni despliegue. El análisis textual no demuestra el comportamiento de servicios reales."
    }
  ]
}
