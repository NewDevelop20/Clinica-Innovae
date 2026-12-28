{
  "version": 1,
  "idTrabajo": "revision-guardas-corregidas-001",
  "sha256Tarea": "dd8476250a00544c0f378687bf5540819acb62eadce0be3afec0bdb4433529ec",
  "alcance": "PREPARACION_LOCAL",
  "estado": "COMPLETADO",
  "resumen": "Revisión textual terminada. La corrección cierra el contraejemplo descrito dentro de la ejecución activa. El dictamen queda condicionado al núcleo no aportado y no autoriza efectos externos.",
  "resultados": [
    {
      "prueba": "GUARDAS",
      "estado": "SUPERADA",
      "detalle": "Ambos wrappers envuelven sus guardas previas en try/catch: cualquier excepción fija bloqueada y falloGuarda y se relanza. Si el llamador la captura y el servicio se recupera, el siguiente wrapper encuentra el bloqueo y no alcanza el efecto. Esto presupone que conserva el mismo contexto activo y que el núcleo utiliza estos wrappers."
    },
    {
      "prueba": "PRESUPUESTOS",
      "estado": "SUPERADA",
      "detalle": "Los límites son tres intentos de creación y once de correo. Cada intento se incrementa y persiste antes de invocar el servicio; si esa persistencia falla, no se invoca. Las guardas rechazadas no consumen intentos. Los contadores de éxito aumentan tras retorno normal: una excepción puede ocultar un efecto ya ocurrido. El checkpoint previo conserva el intento, pero puede omitir éxitos y diagnósticos posteriores."
    },
    {
      "prueba": "RIESGOS",
      "estado": "SUPERADA",
      "detalle": "No se demuestra un defecto nuevo en la corrección. La cobertura de todos los efectos, el calendario utilizado y el comportamiento del núcleo no pueden comprobarse con este fragmento. Un fallo del checkpoint final puede dejar un informe anterior; la presencia de la reclamación persistente impide reiniciar por esta entrada. El contexto null fuera de la suite conserva el comportamiento anterior y no constituye por sí solo un defecto del presupuesto."
    },
    {
      "prueba": "EVIDENCIA",
      "estado": "SUPERADA",
      "detalle": "Cloud aporta una regresión fallida antes de corregir y, después, 191 pruebas Node y 19 sobre el código generado exacto superadas, sin Google. Son resultados declarados, no verificados personalmente. Windows terminó bloqueado por EPERM con cero pruebas ejecutadas. La evidencia propia se limita a esta revisión textual."
    },
    {
      "prueba": "ALCANCE",
      "estado": "SUPERADA",
      "detalle": "Solo se analizó el texto recibido, sin herramientas ni cambios. Cualquier fase real posterior requiere una candidata exacta nueva V3, revisión del núcleo y autorización humana aplicable. No debe sustituirse el manifiesto real ni reutilizarse automáticamente adjuntos V1/V2. Este dictamen no autoriza publicación, ejecución externa ni cambios de permisos."
    },
    {
      "prueba": "IMPLEMENTACION_PROPIA",
      "estado": "NO_EJECUTADA",
      "detalle": "No se ejecutaron pruebas propias de implementación ni se reintentó la tarea Windows bloqueada."
    },
    {
      "prueba": "GOOGLE",
      "estado": "NO_EJECUTADA",
      "detalle": "La verificación real permanece pendiente y fuera de este encargo."
    }
  ]
}
