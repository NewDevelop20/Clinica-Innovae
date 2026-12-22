# Coordinación entre el agente Cloud y el agente local

Repositorio: NewDevelop20/Clinica-Innovae.
Rama de intercambio: `coord/innovae-staging`.

El usuario autoriza este repositorio como intercambio de informes con su agente
local Windows. Esta rama contiene exclusivamente instrucciones e informes
sanitizados. No se integra en main ni se utiliza para publicar la web.

## Flujo

1. El agente Cloud publica `TAREA-NNN.md`, con alcance y límites concretos.
2. El usuario abre un agente local con acceso a una carpeta exclusiva del proyecto
   y le indica que lea la tarea en esta rama. Un archivo Git no inicia un agente.
3. El agente local ejecuta lo autorizado en PowerShell y publica
   `INFORME-NNN.md` en la misma rama. No necesita pegar el resultado en el chat.
4. El agente Cloud consulta el informe con fetch y continúa durante una sesión
   activa. Git no envía notificaciones a esta conversación ni la despierta: el
   usuario puede decir «revisa el informe» para iniciar la revisión.

En cada informe separar EJECUTADO, VERIFICADO, BLOQUEADO y NO EJECUTADO. No convertir
una instalación, un comando propuesto o un mock en evidencia de Google real.

## Reglas del intercambio

- Publicar solo archivos de `coordinacion/staging/`. Comprobar el diff antes del
  commit. No usar `git add .`, push forzado, merge de main o despliegues.
- Autenticación de GitHub/Google por el usuario en flujos oficiales. No pedir ni
  publicar contraseñas, cookies, tokens, archivos `.clasprc.json`, `.clasp.json`,
  variables de entorno, IDs de proyecto/calendario o URLs privadas de Apps Script.
- No subir código descargado del proyecto Google, respaldos, logs brutos ni datos
  personales. Tratar el repositorio como públicamente visible hasta verificar lo
  contrario; que sea privado no autoriza a guardar credenciales.
- Mantener la carpeta de trabajo de clasp FUERA del checkout de Git.
- Leer la tarea para determinar permisos: este mecanismo no concede permisos
  generales para nuevas tareas o cambios de acceso.

## Estado al abrir este intercambio

Hay cambios de reservas y ayudantes de staging conservados en el workspace Cloud,
que no se publican con esta rama. No asumir que main contiene esos cambios.
El proyecto Google aislado ya existe y ha sido operado manualmente por el usuario.
Su suite real superó 11 pasos y se detuvo al comprobar una cancelación: diagnóstico
posterior confirmó CANCELADA, permiso revocado y ausencia en agenda, aunque la
consulta por ID devuelve un objeto. Está preparada una continuación de tres pasos,
pero NO hay resultado real recibido. La tarea inicial es configurar y respaldar,
no subir código ni repetir las pruebas.


## Extensión expresa para TAREA-004

Con autorización posterior del usuario se publica un único adjunto de código
preparado en Cloud, sin secretos, en `adjuntos/Continuacion-automatica-STAGING-v1.txt`.
No es fuente descargada del proyecto Google. Esta excepción permite transportarlo
al agente local; no permite publicar respaldos o código privado de Google ni
amplía otras tareas. TAREA-004 autoriza explícitamente su incorporación en staging
y la ejecución acotada de una continuación, sin producción ni despliegues.
