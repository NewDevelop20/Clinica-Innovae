# Caso técnico preparado: EPERM al crear dentro del workspace

Borrador para soporte del entorno/Codex. No enviado. No contiene rutas privadas,
cuentas, credenciales o logs. Autorizar cualquier envío por separado.

## Síntoma y alcance

Codex CLI0.179.0 en Windows10.0.26200 anuncia workspace-write. Node REPL tiene cwd
coincidente con la carpeta de trabajo, pero fs.mkdtemp devuelve EPERM al operar
dentro de ella. La ejecución se detuvo; no se reprodujo el intento. Las lecturas
posteriores con Node REPL en esa carpeta funcionaron para el análisis acotado.

La llamada usa path.join con nodeRepl.cwd y un literal de catorce caracteres como
único argumento, sin opciones adicionales. Prefijo 229 caracteres, plantilla del
error 235, último componente 20. Formato absoluto válido según análisis de cadenas;
ningún defecto de argumentos identificado. No se afirma que la longitud sea causa.
El error no aporta errno numérico o código Windows explícitos. process y
process.permission.has no están disponibles en la interfaz del runtime.

## Comprobaciones realizadas

- Lectura ACL desde consola nativa: propietario coincidente con esa consola, sin
  atributo solo lectura, una regla de escritura Allow coincidente y cero Deny.
  No es una prueba de acceso efectivo del proceso Node REPL o su token restringido.
- Ayuda instalada: sandbox enumera uninstall/help, no setup. No se ejecutó una
  provisión no anunciada ni se desinstaló el aislamiento.
- La sesión describe revisión automática de escalaciones; no se ha verificado una
  política humana on-request efectiva para esa herramienta.
- No se identificó un mecanismo acotado para conceder fs.write a Node REPL.
- Sin cambios de ACL, configuración, perfiles, políticas, instalaciones o credenciales;
  cero Google y ninguna nueva prueba de escritura durante este diagnóstico.

## Preguntas para soporte

1. ¿Qué capa y permiso efectivo gobiernan las operaciones fs de Node REPL en esta
   versión, cuando cwd coincide pero workspace-write no permite mkdtemp?
2. ¿Cómo inspeccionar y reparar oficialmente la concesión del workspace manteniendo
   aislamiento y aprobación humana, sin acceso irrestricto ni edición manual de ACL?
3. ¿Existe una corrección de versión aplicable al CLI integrado y al servicio Node
   REPL? ¿La corrección de ACL Windows anunciada en CLI0.180.0 corresponde a este caso?

## Evidencias sanitizadas

INFORME-026 y su tarea denegada se conservan como histórico. INFORME-030 aporta la
lectura nativa, 031 identifica la herramienta, 032 operación/categoría de ruta,
033 controles, 034 ayuda y 035 análisis de argumentos. No adjuntar archivos privados
completos, tokens, transcripciones de razonamiento o fuentes descargadas de Google.

La comprobación de escritura utilizable y la coordinación con tareas de archivos
siguen pendientes. El transporte de informes por GitHub sí está comprobado.
