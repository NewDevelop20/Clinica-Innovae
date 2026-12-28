# Metadatos de herramientas del encargo denegado

Complemento de la captura V1; no es una corrección de permisos ni repite la prueba.
V1 confirmó EPERM real pero clasificó el método como desconocido y no publicó su
servidor. Por ello no se puede atribuir todavía el fallo a una ACL o al sandbox.

V2 reutiliza las guardas de V1 para leer los mismos registros de la sesión detenida,
y amplía exclusivamente los metadatos: servidor/método reconocidos mediante lista,
nombres de argumentos conocidos sin sus valores, uso declarado de filesystem Node,
categorías de ruta y señales de error. Una ruta declarada en argumentos no se
presenta como destino de error observado. No se ejecutan literales, comandos o
contenido de esos registros; se omiten razonamiento y mensajes finales del agente.

No se publica texto bruto, claves desconocidas, rutas, contactos, cuentas, comandos
ni código. Máximo treinta eventos; las etiquetas no reconocidas permanecen como
NO_RECONOCIDO. La salida mantiene causa NO_DETERMINADA hasta revisión humana/Cloud.

La lectura ACL anterior se referencia como INFORME-030, sin volver a consultarla.
Un conteo de reglas coincidentes del usuario de consola no demuestra acceso del
sandbox ni establece por sí solo la causa de EPERM.

## Inicio previsto

Desde PowerShell normal, tras verificar los árboles de esta carpeta, V1 y V3:

```text
node coordinacion/staging/adjuntos/diagnostico-escritura-v2/capturar.cjs <raíz local existente>
```

La fase de publicación conserva el estado y acuse DETENIDO, comprueba los informes
026 y 030 y publica INFORME-031 con lectura posterior. Repositorio bare y marcador
nuevos propios, fuera del encargo. Una tentativa; incertidumbre conserva evidencia.
No se cambia cola, presupuesto, permisos, perfiles o credenciales; no se ejecuta
Codex, tests ni operaciones Google. No se borran marcas de V1 ni se sobrescribe 030.

Validación Cloud: catorce pruebas (diez V1 y cuatro de esta ampliación) superadas y
sintaxis correcta. La nueva captura nativa está pendiente; todavía no acredita una
herramienta concreta ni una escritura utilizable del agente.
