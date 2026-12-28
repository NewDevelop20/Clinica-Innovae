{
  "version": 1,
  "idTrabajo": "contrato-valoracion-manual-001",
  "sha256Tarea": "78e81b44325c06bce7f591ff566fbda98e13b62ecd4426bc32fef3f26d8cccae",
  "alcance": "PREPARACION_LOCAL",
  "estado": "COMPLETADO",
  "resumen": "Revisión lógica terminada exclusivamente sobre el texto aportado. La orientación y la confirmación son coherentes con las decisiones confirmadas, con dependencias y límites pendientes de verificar. No se ejecutaron herramientas ni pruebas propias.",
  "resultados": [
    {
      "prueba": "NUEVA",
      "estado": "SUPERADA",
      "detalle": "Sin antecedente aplicable: primera consulta/valoración con Carmen o Javier; los siete tratamientos requieren valoración previa y corresponden a Javier. La consulta no exige otra valoración anterior. Estado exigido: PENDIENTE hasta confirmación administrativa. El fragmento orienta hacia consulta, pero no muestra la creación ni permite verificar su estado inicial."
    },
    {
      "prueba": "INTERNA",
      "estado": "SUPERADA",
      "detalle": "Antecedente interno declarado y primeraVisita estrictamente false: permite solicitar el tratamiento marcado con valoración previa, con Javier. Debe permanecer PENDIENTE hasta comprobar manualmente valoración y antecedente aplicables. La consulta admite Carmen o Javier. Ser clienta conocida o disponer de su contacto no acredita el tratamiento; no hay consulta CRM integrada."
    },
    {
      "prueba": "EXTERNA",
      "estado": "SUPERADA",
      "detalle": "Antecedente en otra clínica: orienta a consulta de revisión exclusivamente con Javier, incluso con primeraVisita false. No permite pasar directamente al tratamiento por esa declaración. Estado exigido: PENDIENTE hasta gestión administrativa. El fragmento no exige la casilla de antecedente interno para esta consulta; la revisión médica debe preceder al tratamiento."
    },
    {
      "prueba": "DESCONOCIDA_CONTRADICTORIA",
      "estado": "SUPERADA",
      "detalle": "Antecedente desconocido, o declaración interna con primeraVisita true o null: orienta a primera consulta con Carmen o Javier, sin acreditar tratamiento previo. El lector conserva null para respuestas desconocidas dentro del perfil. Estado exigido: PENDIENTE. Una comprobación guardada requerida con declaración distinta de interna o primeraVisita distinta de false bloquea la confirmación."
    },
    {
      "prueba": "PERMISOS",
      "estado": "SUPERADA",
      "detalle": "Aceptar como paciente solo registra aceptación; no confirma administrativamente ni acredita valoración. La confirmación administrativa exige comprobacion estrictamente true cuando corresponde. El lector no incorpora una acreditación enviada por POST. Se comprueba servicio guardado y profesional exigido si existe; falta su construcción para verificar cobertura completa. La expectativa de perfil solo se valida si se envía. No se demuestra una vía de acreditación del paciente."
    },
    {
      "prueba": "REPROGRAMACION",
      "estado": "SUPERADA",
      "detalle": "Modificar por cualquiera devuelve PENDIENTE, borra la comprobación guardada y renueva ambos permisos. La confirmación posterior conserva el requisito guardado aunque se desactive el perfil. Una reserva histórica sin profesional se bloquea al modificar; no se demuestra migración automática. La validación completa de cambios depende de funciones ausentes. El requisito persistido también depende de su creación, no aportada."
    },
    {
      "prueba": "RIESGOS",
      "estado": "SUPERADA",
      "detalle": "Si falla una operación tras mutar el registro al reprogramar, el catch restaura el evento pero no restaura explícitamente el registro anterior; la persistencia parcial depende del guardado ausente. Si falla el aviso por correo posterior al guardado, puede comunicarse error con el cambio ya aplicado. Hay bloqueo en los puntos mostrados, sin prueba de concurrencia global. Quedan pendientes duraciones operativas, demás filas no confirmadas y validación real del flujo y control manual."
    },
    {
      "prueba": "ALCANCE",
      "estado": "NO_EJECUTADA",
      "detalle": "Pruebas propias de implementación y Google no ejecutadas. Las 191 pruebas satisfactorias son evidencia aportada por Cloud, sin reproducción independiente. Solo se realizó análisis textual local; no se usaron herramientas, archivos, red ni procesos. La activación permanece limitada al entorno local simulado o staging acotado con su guarda privada. No se habilitó catálogo, publicó informe ni convirtió ninguna duración propuesta en aprobación clínica."
    }
  ]
}
