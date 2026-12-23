# Tarea 008 — Validación real acotada de valoración manual

Estado: PREPARADA Y PROBADA LOCALMENTE. Publicar INFORME-012.md.
La ejecución en Google requiere que el usuario indique expresamente al agente local
que ejecute TAREA-008 con el presupuesto siguiente. Leer la tarea no concede esa
autorización: sin ella preparar/verificar localmente y detener antes de cualquier
push o ejecución Google. No pedir de nuevo lo ya autorizado si el mensaje la incluye.

## Alcance que debe autorizar el usuario

Actualizar únicamente la fuente del editor del proyecto conocido Innovae — Staging
Reservas y ejecutar UNA VEZ `ejecutarValoracionManualStaging`, con hasta TRES
creaciones ficticias, UN evento propio activo a la vez y ONCE intentos de correo al
único destinatario configurado previamente. El propietario activo debe coincidir con
ese destinatario. No cambiarlo ni publicarlo. No producción, despliegues ni catálogo
clínico. No ejecutar ninguna otra suite. Si falla, solo consulta; no reintentar efectos.

## Material revisable

Leer INFORME-011-CLOUD.md e INFORME-012-CLOUD.md. El segundo documenta la nueva
preparación, no un resultado real. Adjunto: `adjuntos/TAREA-008-runtime-cloud.json`.
Contiene Code.gs NUEVO preparado en Cloud con valores privados predeterminados
vacíos, dos archivos de pruebas con mocks y documentación. No es un respaldo de Google.
No copiar ningún respaldo a Git. El JSON contiene hashes SHA-256 de cada texto UTF-8;
extraer SIN BOM y SIN convertir saltos de línea, verificando los hashes antes de usarlo.
La fuente generada incluye la integración anterior, guardas, suites y diagnósticos
históricos. No concatenarla al archivo antiguo: duplicaría funciones y constantes.

## Preparación y contraste

1. Reutilizar carpeta exclusiva, clasp 3.4.1, autenticación e identidad local privada
   de INFORME-008. No reinstalar, renovar OAuth ni cambiar APIs/scopes si funcionan.
   Si hacen falta aprobaciones de herramientas, usar el mecanismo oficial; no
   cambiar políticas globales ni ejecutar sin aislamiento general para evitarlas.
2. Extraer el adjunto a una carpeta NUEVA fuera de Git. Verificar su hash y los de
   los cuatro archivos con los valores publicados. Ejecutar node --check sobre una
   copia .js de Code.gs (comprobación sintáctica, no ejecutar Apps Script en Node).
3. Reproducir los nueve tests del archivo generado exacto. INNOVAE_STAGING_CODE debe
   apuntar al Code.gs preparado con propiedades predeterminadas vacías, nunca a una
   descarga privada. Desde la carpeta extraída, ejecutar `node --test tests/valoracion-staging.test.cjs`.
   La variable puede establecerse solo para este proceso/sesión; luego retirarla.
   Los tests usan soporte.cjs contiguo, servicios simulados y directorio temporal
   del sistema; no requieren instalar Python, npm o Playwright para esta tarea.
4. Después de la autorización específica, descargar una copia fresca del proyecto
   staging exacto a otra carpeta privada y conservar respaldo/inventario intactos.
   No publicar IDs, URLs, correos, hashes del respaldo ni contenido de propiedades.
   Comparar el diff PRIVADAMENTE contra el paquete nuevo; no aplicarlo ciegamente.
   Identificar los cambios de valoración, séptimo argumento administrativo, alias
   ficticios, adaptadores de presupuesto y suite nueva. Las guardas de aislamiento
   no se debilitan y el diagnóstico histórico se conserva.
5. Preparar otra copia privada de trabajo: sustituir el único archivo de código
   existente por el texto generado exacto, con su mismo nombre remoto. Mantener el
   manifiesto REAL idéntico y la configuración local de clasp fuera de Git.
   No añadir otro Code.gs dejando Código.js anterior; no duplicar definiciones.
   Si existen otros módulos/cambios ajenos no contemplados, detener antes del push y
   describir la divergencia sanitizada. No borrar esos cambios para hacer coincidir.
6. Revisar clasp status: únicamente el archivo de código previsto y el manifiesto
   inalterado; ninguna credencial/configuración como fuente. No editar propiedades:
   las guardas comprobarán las existentes. No reiniciar STAGING_AUTOMATICO_V1,
   STAGING_AUTO_CONT_V1 ni la nueva STAGING_VALORACION_MANUAL_V1.

## Actualización y ejecución real, solo con autorización

7. Hacer un único clasp push sin --force; no deploy ni versiones ni API executable.
   Descargar una lectura posterior separada y comprobar bytes de la fuente y
   manifiesto respecto a la candidata aprobada. Ante error de subida consultar
   estado remoto y reportar, no hacer reintentos ciegos. Si el manifiesto difiere,
   detener antes de ejecutar. Mantener todos los respaldos privados originales.
8. Reutilizar la sesión oficial del editor del proyecto exacto, como INFORME-008.
   Preferir plugin de navegador si está disponible; si no, Chrome nativo autorizado.
   No leer sesiones/credenciales mediante PowerShell. No usar clasp run: no hay
   autorización para crear despliegues API. Si no se puede manejar la interfaz,
   reportar el bloqueo concreto; no afirmar ejecución ni ampliar el acceso.
9. Ejecutar `planificarValoracionManualStaging` desde el editor. Solo lectura:
   fecha futura libre, cuota mínima 11 y presupuesto 3/1/11. Si hay informe previo
   distinto de SIN_EJECUTAR, solo consultarlo: no volver a iniciar ni borrar clave.
   No iniciar con otras pruebas/gestiones en marcha. No abrir enlaces de gestión
   de estos correos: /exec mantiene la versión previa al no haber redeploy.
10. Seleccionar cuidadosamente `ejecutarValoracionManualStaging` y pulsar Ejecutar
    UNA VEZ. Esperar el final. Esta función reclama la clave nueva antes de efectos.
    En corte/timeout/DETENIDA/EN_CURSO no repetir ni borrar eventos o propiedades.
    Solo `consultarValoracionManualStaging` y revisión privada de ejecuciones.
11. Tras finalizar, ejecutar solo `consultarValoracionManualStaging`. Debe conservar
    el resultado. Éxito esperado: 12 casos, COMPLETADA/ok true, tres creaciones,
    once intentos y once correos aceptados por API, cero eventos propios activos,
    tres índices (dos RECHAZADA y uno CANCELADA), configuración restaurada e informes
    anteriores conservados. Si es diferente, conservar evidencia e informar.
    No gestionar reservas ajenas ni limpiar pruebas antiguas para forzar éxito.

## Informe sanitizado

Publicar exclusivamente INFORME-012.md en coord/innovae-staging. Separar local/mock,
lectura/push/verificación remota y ejecución real observada. Indicar invocaciones,
presupuesto observado, cada caso, estados propios, errores de lectura, restauración,
conservación de evidencias anteriores y límites respetados. Incluir JSON público de
consulta, sin la parte privado ni excepciones/links/logs brutos. Si está EN_CURSO,
no cambiarlo a DETENIDA ni COMPLETADA por deducción. Indicar cualquier comando
bloqueado, aprobación automática rechazada y motivo concreto, sin repetir intentos
para evitar la política. No publicar código Google ni sus respaldos.

No leer Gmail en esta tarea. `recepcionCorreoVerificada` permanece false aunque
MailApp acepte los once correos. La entrega la confirmará después el usuario.
No afirmar pruebas HTTP/clics reales del flujo nuevo ni preparación de producción.
No modificar main, workflows, web pública, fuentes reales, scopes o despliegues.
