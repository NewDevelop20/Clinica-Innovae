# Captura local de diagnóstico: lectura y publicación separadas

Material nuevo preparado por Cloud para continuar REVISION-019-CLOUD. No ha accedido
a registros reales. El lector solo lee logs preexistentes y emite datos estructurados
sin texto libre de origen. El publicador puede escribir una carpeta de evidencia
propia y publicar el resumen en la rama de coordinación; no es una operación Google.
No se suben archivos privados ni registros brutos.

Desde PowerShell normal, con una copia actualizada y limpia de la rama conocida:

```text
node coordinacion/staging/adjuntos/publicar-diagnostico-logs.cjs <raíz privada de Innovae-Staging-Agente>
```

La raíz no se publica. La configuración privada previa se lee solo para estadoDir y
la herramienta Git. No se inspecciona el contenido de autenticación ni se instala nada.
El transporte usa la autenticación Git existente y falla sin iniciar login si falta.

Resultado esperado: DIAGNOSTICO_PUBLICADO. Cloud leerá INFORME-020.md directamente.
DIAGNOSTICO_YA_PUBLICADO indica que hay un informe que revisar, no que se repita la
extracción. Otros errores requieren revisión; no borrar el marcador ni reintentar
una publicación incierta. No cerrar la consola del watcher: usar otra pestaña.

Los logs elegibles pertenecen a .local-tarea-008 y .local-tarea-009 bajo la raíz
indicada, con nombres de operación y extensión log/txt. Si una evidencia está en otra
ubicación o formato, aparecerá como no examinada; no ampliar la búsqueda por todo el
perfil ni declarar una causa a partir de una captura vacía. Los códigos encontrados
requieren contexto, no demuestran por sí mismos qué operación falló.

Pruebas de los ayudantes con datos falsos, no con registros Windows reales:

```text
node --test coordinacion/staging/adjuntos/diagnostico-logs-local.test.cjs coordinacion/staging/adjuntos/publicar-diagnostico-logs.test.cjs
```

Resultado observado en Cloud: 10/10. No supone autorización para Apps Script, correo,
calendario, producción, cambios de permisos ni otro intento de subida.
