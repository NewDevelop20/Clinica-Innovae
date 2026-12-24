# Comprobación nativa del proyecto staging: solo descarga

Código nuevo preparado en Cloud y probado con datos ficticios. Reutiliza herramientas,
referencias y autenticación privadas de las tareas anteriores sin publicar sus valores.
No está validado todavía en Windows/Google: ese es el resultado que recogerá INFORME-021.

Desde PowerShell normal y una copia de coordinación actualizada y limpia:

```text
node coordinacion/staging/adjuntos/lectura-staging-nativa.cjs <raíz privada de Innovae-Staging-Agente>
```

Esta orden sí hace una descarga Apps Script al proyecto conocido, sin modificarlo.
No ejecuta funciones ni crea calendario, reservas o correo. No despliega ni sube
código. No hay instalaciones, cambios de permisos, HOME alternativo o credenciales
nuevas. No debe ejecutarse dentro de un trabajo PREPARACION_LOCAL del coordinador.

Si hay más de una instalación/auth, identidad distinta o referencia no localizable,
no adivina: muestra un código de revisión antes de solicitar Google. No inspeccionar
ni publicar el contenido de autenticación para resolverlo. La fuente original y
manifiestos previos se conservan; la nueva lectura va en una carpeta propia privada.

LECTURA_STAGING_INFORMADA significa que el resultado, incluso un fallo de descarga,
está publicado y leído de vuelta; Cloud debe revisar lecturaCompletada/comparacion.
LECTURA_YA_INFORMADA implica que se consulta el informe existente, no otro intento.
Cualquier otro error requiere revisar la evidencia privada. No borrar el marcador
lectura-staging-intento.json ni repetir una operación incierta por suposición.

La versión de clasp debe seguir siendo 3.4.1 y el paquete/candidata deben corresponder
al material revisado. La búsqueda se limita al proyecto exclusivo, no a todo el perfil.
Los datos de referencia se verifican localmente y nunca se copian al informe Git.
