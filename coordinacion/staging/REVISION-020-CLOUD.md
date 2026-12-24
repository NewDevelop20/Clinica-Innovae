# Revisión 020 Cloud — Registros reales recibidos; causa sin determinar

INFORME-020 llegó en a2ec2ad como captura nativa, sin solicitudes Google o pushes Apps
Script. Se examinaron tres logs elegibles de TAREA-008 y uno de TAREA-009, sin errores
de lectura ni límite alcanzado. No se publicaron rutas, fuentes, credenciales o logs.

Los cuatro registros carecen de códigos de transporte y estados HTTP detectados.
Dos muestran reason vacío; uno de ellos tiene nombre que sugiere subida, sin que
eso verifique la operación. Ninguno muestra el error de home. La captura no demuestra
la causa original ni cubre archivos excluidos o formatos distintos. No se atribuye
el fallo a OAuth, API, TLS o sandbox sin prueba causal.

## Siguiente comprobación preparada: descarga nativa de solo lectura

Se entrega lectura-staging-nativa.cjs. Es para la consola normal del usuario, no para
el canal PREPARACION_LOCAL. No contiene push, run, deploy, login o creación de recursos.
No se ha ejecutado en Google desde Cloud ni se presenta como ya operativa.

- Usa la referencia privada fresca de TAREA-009 y contrasta la de TAREA-008 si existe.
- Localiza en la raíz exclusiva la instalación existente de clasp 3.4.1 y una única
  ruta de autenticación ya existente. Solo comprueba nombres/rutas, sin leer su
  contenido. Ante ambigüedad, versión distinta, enlaces o identidad inconsistente,
  detiene antes de la solicitud. No instala ni crea autenticación o perfil alternativo.
- Un marcador privado reclama el intento antes del efecto. Conserva todas las copias
  anteriores y descarga a una carpeta nueva. No usa el lock ni el presupuesto del
  watcher; no reinicia intentos de suites.
- Ejecuta UNA invocación de clone al proyecto previamente identificado con autenticación
  explícita existente. Clasp puede efectuar las solicitudes internas normales de esa
  descarga; no se afirma un número exacto de peticiones HTTP. No escribe Google.
- Verifica identidad, módulo único, comparación por bytes con la fuente anterior,
  candidata pública V2 exacta y manifiesto anterior. Los hashes/IDs privados no salen.
- Publica exclusivamente el resumen sanitizado en INFORME-021 por Git, con lectura
  posterior. Ante fallo conserva evidencia local y no reintenta. La autenticación
  existente puede renovarse normalmente por el cliente, sin login o scopes nuevos.

Pruebas Cloud observadas: 8/8 con archivos ficticios. Cubren selección única, no leer
el contenido de autenticación, rechazo de identidades distintas, versiones no revisadas,
traversal del bin, módulos duplicados y comparaciones de fuente/manifest. Sintaxis
correcta. No equivalen a ejecución real del CLI o descarga Google.

La futura ejecución desde la consola del usuario es una lectura de Apps Script,
distinta del análisis local. No autoriza ni realiza la subida pendiente o la suite
3/1/11. Su resultado permitirá decidir un siguiente paso sin repetir la escritura a
ciegas. El canal automático mantiene PREPARACION_LOCAL y cola vacía.
