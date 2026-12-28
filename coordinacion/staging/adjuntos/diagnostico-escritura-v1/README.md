# Diagnóstico de escritura V1 — solo lectura del encargo denegado

Candidata Cloud para ejecutar UNA VEZ desde PowerShell normal. No es una corrección
ni acredita todavía la causa de EPERM. No se debe ejecutar desde el agente cuyo
acceso de escritura está bloqueado ni repetir la batería TAREA-017.

## Lectura autorizada y controles

- Lee la configuración privada existente de coordinación y su registro V3, sin
  publicar rutas o contenido. Exige estado DETENIDO, seis entradas consumidas,
  publicación verificada del encargo bloqueado, mismo ID/hash y ausencia de locks
  en la sesión V3 identificada. No elimina o modifica ningún estado o lock anterior.
- Lee únicamente salida-privada.jsonl y error-privado.log de ese encargo: máximos
  ocho y un MiB. No recorre el resto de carpetas. Rechaza enlaces, rutas fuera de
  la raíz autorizada, archivos demasiado grandes y estados en curso/interrumpidos.
- De los eventos estructurados extrae solo códigos predefinidos, categorías de
  operación/ruta y controles reconocidos. Ignora razonamiento, prompts y argumentos
  como prueba de error; una mención final de EPERM se distingue del error de una
  herramienta. No publica líneas brutas, nombres arbitrarios, contactos o comandos.
- Consulta Get-Acl y Get-Item de la carpeta del encargo desde la consola nativa,
  sin perfil interactivo. La ruta se transmite como JSON por stdin, nunca como
  código ejecutable. Devuelve únicamente booleans y conteos de reglas de escritura
  cuyas identidades coinciden con el usuario/grupos de esa consola. No publica SIDs,
  cuentas o ACL completa. Esos conteos no prueban permisos efectivos del sandbox.
- No crea la carpeta denegada, ejecuta tests, inicia Codex, cambia permisos,
  variables de entorno, perfiles, políticas o credenciales. Cero Google.

## Publicación separada

Tras la lectura, usa el transporte Git existente para contrastar el acuse DETENIDO y
el informe bloqueado contra la evidencia privada. Publica solo INFORME-030.md en
coord/innovae-staging y lo lee de vuelta. El repositorio bare temporal y un marcador
nuevo propio se guardan bajo el directorio privado de coordinación, fuera de Git.
Esas escrituras pertenecen a la publicación del diagnóstico, no a una repetición de
la operación denegada ni a un nuevo presupuesto del coordinador.

Una única tentativa de publicación. Ante resultado incierto conserva el marcador
para revisión. No borrar el marcador ni volver a intentar un push por suposición.
El diagnóstico no cambia la cola ni reclasifica el encargo BLOQUEADO.

## Ejecución prevista

```text
node coordinacion/staging/adjuntos/diagnostico-escritura-v1/capturar.cjs <raíz local existente>
```

La orden concreta debe verificar este árbol y el árbol coordinador-local-v3 del que
importa el adaptador Git. No usar consola de administrador, instalar software o
cambiar ajustes para ejecutar esta lectura. Si falla una guarda, conservar el código
de error y consultar; no usar otra ruta para forzarla.

## Validación Cloud

Diez pruebas con registros, rutas y estados ficticios: extracción, anonimización por
lista de campos, exclusión de prompts/razonamiento, límites, capturas intactas,
locks y referencias inválidas, enlaces y tipado del resumen ACL. Sintaxis Node y
formato comprobados. Get-Acl y este ayudante no se han ejecutado aún en Windows.
No se afirma que la consulta ACL establezca por sí sola el origen de EPERM.
