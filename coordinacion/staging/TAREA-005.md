# Tarea 005 — Habilitar Apps Script API y continuar TAREA-004

Estado: AUTORIZADA POR EL USUARIO.
Salida: INFORME-008.md en coord/innovae-staging, sin sobrescribir informes anteriores.

## Autorización concreta

El agente Cloud explicó que habilitar Google Apps Script API es un ajuste de cuenta,
no exclusivo de staging, y permite acceso a aplicaciones autorizadas como clasp.
El usuario respondió: «Pues vamos a habilitarla en la configuración para futuros
casos y que siga». Se autoriza habilitar ese ajuste y dejarlo activo para futuros
usos de clasp, además de continuar TAREA-004 con sus límites originales.

Esta autorización sustituye SOLO la prohibición de cambiar ese ajuste específico
de API en TAREA-004. No autoriza otras APIs, scopes, cliente OAuth, nuevos permisos
de cuenta, API executable, despliegues ni operaciones de producción. El cambio
queda documentado como ajuste de cuenta y no como modificación exclusiva de staging.

## Habilitación

1. Leer INFORME-007 y TAREA-004. Continuar en la sesión local con aprobaciones
   disponibles y reutilizar las credenciales privadas ya verificadas, sin publicarlas.
2. En la interfaz oficial https://script.google.com/home/usersettings, comprobar con
   el usuario la cuenta prevista si hay ambigüedad. Localizar exactamente el ajuste
   Google Apps Script API. Leer su estado antes de actuar. Si ya está habilitado,
   no alternarlo. Si está deshabilitado, habilitarlo mediante la interfaz oficial.
   No usar endpoints internos ni cambios de configuración por vías no documentadas.
   Respetar cualquier aprobación específica de acción que exija la herramienta local.
3. Verificar visualmente el estado habilitado después de guardar y recargar la misma
   configuración. Registrar solo el booleano y si fue cambio efectivo o ya estaba
   habilitado. Mantenerlo activo al finalizar, conforme pidió el usuario; no revocarlo
   automáticamente. No publicar la cuenta, IDs, capturas con información personal,
   cookies ni URLs de autorización.
4. Si el control UI está indisponible o Google exige intervención del usuario,
   pedirle únicamente ese paso en su navegador. Si existe una política administrada
   que impide cambiar el ajuste, detenerse y reportarlo; no eludirla.

## Continuación de staging, sin repetir efectos

5. Una vez verificada la API activa, retomar TAREA-004 en la preparación. El único
   intento previo de push falló y la lectura posterior coincidió con el respaldo;
   aun así, hacer una nueva lectura/comparación del remoto ANTES de escribir.
   Conservar el respaldo original intacto. Si el código remoto cambió respecto al
   respaldo o hay funciones diferentes, detenerse. Si ya contiene exactamente la
   adición autorizada, no volver a incorporarla ni subirla.
6. Verificar de nuevo el hash del adjunto, sintaxis, adición única y lista de subida
   limitada a fuente/manifiesto. Se permite UN nuevo intento de clasp push al mismo
   proyecto staging después de habilitar la API. Sin --force ni despliegue. Ante
   error o resultado incierto, verificar el remoto por lectura y no insistir.
7. Solo tras verificar la fuente remota correcta, ejecutar mediante el editor
   continuarPruebasAutomaticasStaging UNA VEZ, como en TAREA-004. No ejecutar suite
   original ni otros ayudantes. Si la continuación ya tiene resultado guardado,
   únicamente consultar consultarContinuacionAutomaticaStaging; no reiniciar ni
   borrar propiedades. Si hubo timeout o duda sobre una invocación, solo consultar.
8. Publicar INFORME-008.md con estado de API observado, actualización de fuente
   verificada, ejecución/JSON reales o motivo de bloqueo, y recepción de correo
   sin verificar salvo confirmación independiente del usuario. Mantener separado
   el informe original detenido del resultado posterior de continuación.

## Límites conservados

Máximo una reserva adicional y tres correos previstos al destinatario autorizado
que verifican las guardas. No repetir cancelación previa, no borrar recursos ni
propiedades, no cambiar main/producción/calendarios/despliegues. No clasp run ni API
executable. No publicar código Google, respaldos, autenticación, hashes del respaldo,
logs brutos o identificadores. No afirmar que habilitar la API completó las pruebas:
registrar cada paso con su evidencia real. Ninguna autorización permanente de
operaciones futuras se deduce de dejar este ajuste de cuenta habilitado.
