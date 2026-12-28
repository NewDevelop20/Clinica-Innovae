# Revisión 030 — EPERM confirmado, contexto de herramienta incompleto

INFORME-030 llegó por Git en c94352e después de la ejecución nativa del usuario. Su
estructura y flags se verificaron: diez líneas JSON interpretadas, tres eventos de
herramienta, un error EPERM, cero cambios de permisos u operaciones Google y encargo
bloqueado conservado. El coordinador no se reinició ni se repitió la creación.

La consulta ACL nativa pudo leer la carpeta: propietario igual al usuario de consola,
sin atributo solo lectura, una regla de escritura coincidente de tipo Allow y cero
de tipo Deny. Esos datos no son una prueba efectiva de escritura del sandbox, ni
permiten descartar grupos restringidos, aislamiento de herramienta u otras capas.

El primer extractor no publicó el servidor y no reconoció el método; operación y
rutas siguen desconocidas. La causa continúa NO_DETERMINADA. No se debe conceder
administración, cambiar ACL o desactivar controles basándose en este resumen.

Se prepara complemento V2, de lectura de los mismos registros y metadatos conocidos
sin valores privados. Amplía la identificación servidor/método, argumentos conocidos,
uso declarado de filesystem Node y categoría de rutas. No intenta crear una carpeta,
no ejecuta la batería bloqueada ni usa otro ejecutor para sortear EPERM. Publicará
INFORME-031 en una captura independiente, preservando marcadores e informes previos.

Pruebas Cloud: catorce correctas, con datos ficticios. La nueva lectura Windows y
una eventual corrección oficial están pendientes. No se atribuye causa todavía.
