# Operación de archivos y categoría de ruta — lectura V3

INFORME-031 identificó NODE_REPL/JS y uso de filesystem Node con EPERM. No identificó
la operación ni el destino. V2 reconocía un conjunto pequeño de formatos de error;
esta ampliación añade operaciones y estructuras de errores sin atribuir de antemano
que alguna sea la causa.

La lectura conserva las guardas V1, el encargo BLOQUEADO y los estados detenidos.
Solo examina los mismos registros. De los eventos NODE_REPL separa APIs declaradas
en el código de operaciones/rutas que aparecen en la salida o campos de error.
Distingue llamadas a temporales y referencias a cwd sin ejecutar ese código.

El directorio temporal de la consola se obtiene solo para comparar la categoría de
una ruta ya registrada; no se lee ni escribe esa carpeta. Una categoría TEMP_CONSOLA
no se trata como workspace del agente. Una API declarada no acredita ejecución.
Las rutas, código, mensajes, nombres privados y valores de variables no se publican.

El ayudante no crea la carpeta denegada ni ejecuta tests o Codex. No cambia ACL,
perfiles, políticas, permisos, credenciales, contadores, estados o locks. No Google.
Solo el transporte de publicación crea carpeta/marcador nuevos propios, contrasta
los informes 026/031 y el acuse DETENIDO, y publica INFORME-032 con lectura posterior.
Una tentativa de publicación; un resultado incierto se conserva para revisión.

Inicio nativo previsto, tras verificar el árbol adjuntos completo que contiene sus
dependencias V1/V2/V3:

```text
node coordinacion/staging/adjuntos/diagnostico-escritura-v3/capturar.cjs <raíz local existente>
```

Validación Cloud: dieciocho pruebas de los tres lectores y sintaxis correctas. Son
fixtures ficticias; la captura real nueva sigue pendiente. No se presupone que el
fallo original ocurriera en temporales, dentro o fuera del trabajo, ni que pueda
corregirse cambiando de herramienta o retirando controles.
