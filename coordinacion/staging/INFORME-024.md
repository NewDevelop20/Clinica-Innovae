{
  "version": 1,
  "idTrabajo": "protocolo-renovacion-001",
  "sha256Tarea": "dbf82cc6af3cebf45147b46911616ae4f4b35ecd9f14e088007ab0294d6b9dd3",
  "alcance": "PREPARACION_LOCAL",
  "estado": "COMPLETADO",
  "resumen": "Modelo simulado ejecutado en memoria con Node, sin dependencias. Se ejecutaron realmente 10 pruebas: 10 superadas y ninguna fallida. Las decisiones sin nombre prescrito usan etiquetas internas; SUPERADA acredita únicamente los casos del modelo simulado.",
  "resultados": [
    {
      "prueba": "CASO_01",
      "estado": "SUPERADA",
      "detalle": "Proceso vivo y sesión vigente: YA_ACTIVA, misma sesión y contador 2. Cero ejecuciones simuladas."
    },
    {
      "prueba": "CASO_02",
      "estado": "SUPERADA",
      "detalle": "Plazo vencido y proceso desconocido: REVISAR. Conserva sesión y contador 2; cero ejecuciones simuladas."
    },
    {
      "prueba": "CASO_03",
      "estado": "SUPERADA",
      "detalle": "Proceso ausente y trabajo EN_CURSO: REVISAR. Conserva sesión y contador 2; cero ejecuciones simuladas."
    },
    {
      "prueba": "CASO_04",
      "estado": "SUPERADA",
      "detalle": "Dos trabajos COMPLETADO, publicados y con hashes coincidentes permiten RENOVADA: sesión nueva, contador 0, ambos identificadores consumidos y registros conservados. Cero ejecuciones simuladas."
    },
    {
      "prueba": "CASO_05",
      "estado": "SUPERADA",
      "detalle": "Identificador anterior con contenido distinto: YA_CONSUMIDO. Mantiene la nueva sesión y contador 0; cero ejecuciones simuladas."
    },
    {
      "prueba": "CASO_06",
      "estado": "SUPERADA",
      "detalle": "Identificador nuevo sin acuse verificado: REVISAR. Contador 0, identificador sin consumir y cero ejecuciones simuladas."
    },
    {
      "prueba": "CASO_07",
      "estado": "SUPERADA",
      "detalle": "Seis identificadores distintos con acuse verificado y sesión vigente: EJECUTAR en cada entrada, registro previo al ejecutor simulado y contadores de 1 a 6. Exactamente seis ejecuciones simuladas. El séptimo devuelve REVISAR, no se consume y mantiene contador 6."
    },
    {
      "prueba": "CASO_08",
      "estado": "SUPERADA",
      "detalle": "Timeout posterior: REVISAR, una ejecución simulada, identificador consumido y contador 1. Reenvío: YA_CONSUMIDO, cero ejecuciones adicionales y contador 1."
    },
    {
      "prueba": "CASO_09",
      "estado": "SUPERADA",
      "detalle": "Informe previo con hash distinto: REVISAR. Conserva sesión y contador 2; cero ejecuciones simuladas."
    },
    {
      "prueba": "CASO_10",
      "estado": "SUPERADA",
      "detalle": "Sesión vencida con contador 2: REVISAR. Cero ejecuciones simuladas, contador sin incremento e identificador nuevo sin consumir."
    },
    {
      "prueba": "ALCANCE",
      "estado": "SUPERADA",
      "detalle": "Solo cálculo en memoria con datos ficticios; sin operaciones externas, archivos, red, instalaciones, subagentes ni publicación. No acredita el coordinador real, Windows, PowerShell, detención de procesos ni Google. El contrato no define cómo acreditar ausencia, verificar acuses o comparar informes: se usaron entradas ficticias explícitas, sin sustituir evidencia real por suposiciones."
    }
  ]
}
