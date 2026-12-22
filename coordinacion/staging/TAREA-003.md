# Tarea 003 — OAuth y respaldo de lectura de Apps Script staging

Estado: LISTA PARA AGENTE LOCAL.
Predecesoras: TAREA-001 y TAREA-002; INFORME-003 acredita clasp 3.4.1 instalado.
Salida solicitada: INFORME-004.md, conservando todos los informes anteriores.

## Objetivo autorizado

Completar únicamente el acceso oficial a Google y el respaldo de lectura del
proyecto **Innovae — Staging Reservas** en el ordenador del usuario. Estos pasos
ya formaban parte de TAREA-001; no constituyen autorización para subir o ejecutar
código, crear reservas o modificar producción.

## Trabajo

1. Leer README, tareas e INFORME-003. Reutilizar la instalación aislada verificada de
   clasp 3.4.1; consultar su ayuda para las opciones de autenticación y clonación.
   No reinstalar herramientas ni asumir que las excepciones GitHub/npm autorizan
   conexiones a Google. Solicitar los permisos que exija la herramienta para cada
   nueva operación, explicando destino, efecto y alcance real. No afirmar que una
   excepción fuera del sandbox conserva necesariamente la barrera técnica de archivos.
2. Preparar almacenamiento de configuración/autenticación local FUERA de Git y de
   producción. Usar opciones admitidas por la versión instalada. Si existe una
   sesión/configuración clasp previa, preservarla: no sobrescribir ni cerrar otras
   cuentas silenciosamente. Si se requiere escribir fuera de las raíces permitidas,
   solicitar aprobación específica o detenerse; no eludir la política.
3. Iniciar OAuth oficial de clasp. El usuario elige la cuenta y completa credenciales,
   MFA y consentimiento en su navegador. No solicitar contraseñas/tokens en chat ni
   pegarlos en comandos. No copiar el contenido de archivos de credenciales al informe.
   Explicar los permisos solicitados por Google antes de que el usuario acepte.
   Si se exige habilitar la API de Apps Script, pedir autorización específica al
   usuario antes de cambiar esa opción. No habilitar API executable ni scopes nuevos
   del proyecto, no sustituir cliente OAuth ni preparar cuentas de servicio.
4. Identificar con el usuario localmente el proyecto aislado exacto. Obtener su
   Script ID desde la configuración de ese proyecto, sin publicarlo ni reutilizar
   IDs de capturas. No enumerar/descargar proyectos de producción. Si no puede
   distinguirse inequívocamente staging, detenerse.
5. Clonar/descargar el proyecto seleccionado en una carpeta NUEVA fuera del checkout
   Git mediante el comando de lectura documentado por clasp. No sobrescribir una
   carpeta previa. Verificar que se descargaron Código/Code.gs y manifiesto (nombres
   reales según la exportación). Comprobar marcadores ficticios/guardas STAGING y
   presencia de STAGING_AUTOMATICO_V1 en el código, sin ejecutar funciones del proyecto.
   Estas son verificaciones de fuente: no afirmar que se comprobaron propiedades o
   calendario real solo por leer el código. Si el origen descargado no contiene los
   marcadores esperados, conservarlo, detenerse y reportar la discrepancia.
6. Conservar la descarga original como respaldo independiente e intacto, con hash
   SHA-256 de los archivos locales para poder comparar posteriormente. No subir
   respaldo, hashes, código de Google, .clasp.json o autenticación a Git. En el
   informe basta el booleano de respaldo/hash realizados y número de archivos.
7. Publicar solo INFORME-004.md en coord/innovae-staging, con el conector de GitHub
   si es la vía disponible, revisando el diff y verificando el commit remoto.
   Si falta intervención del usuario, dar un estado PARCIAL con el paso preciso.
   No presentar OAuth/clone como completados si solo se abrió el navegador.

## Límites

No clasp push/deploy/run ni operaciones equivalentes de escritura/ejecución en el
proyecto Google. No reanudar suite o continuación. No borrar propiedades ni eventos,
no cambiar despliegues, calendarios, main o producción. No enviar correos. No usar
acceso irrestricto ni cambios globales de seguridad para resolver el acceso.

## Informe 004

Registrar por separado: versión de clasp reutilizada; autenticación completada por
el usuario (booleano, sin email); proyecto staging identificado con él (booleano,
sin ID); lectura completada; fuente con marcadores esperados (booleano); respaldo
intacto fuera de Git; hashes calculados localmente; incidencias sanitizadas y
permisos solicitados/obtenidos. Separar evidencias observadas de confirmaciones del
usuario. Concluir COMPLETADO, PARCIAL o BLOQUEADO. Mantener explícitamente pendiente
la continuación de pruebas reales y cualquier escritura de código en Google.
