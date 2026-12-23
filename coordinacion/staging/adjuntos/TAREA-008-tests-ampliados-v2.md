# Pruebas ampliadas del código V2 ya publicado

Origen Cloud: commit da2b83b, rama local feat/valoracion-manual-integrada.
Código Apps Script probado: Code.gs de TAREA-008-runtime-cloud-v2.json, sin cambios.
SHA-256 de ese Code.gs: 1f4be6df0f3f5843b5cfcbc63b00531251aaf4c3cc8fa6b1a697a54924ef43e6.

El archivo TAREA-008-tests-ampliados-v2.cjs contiene los doce casos anteriores y uno
nuevo de fallo PERSISTENTE de guardado del informe. Resultado observado en Cloud:
13 pruebas, 13 superadas, 0 fallos. Calendar y correo simulados; cero Google real.

Para reproducir cuando esté autorizado un trabajo local de revisión, extraer el
paquete V2 a carpeta privada y copiar este test dentro de tests, junto al soporte.cjs
ya incluido. INNOVAE_STAGING_CODE debe apuntar al Code.gs extraído del V2; ejecutar
node --test tests/TAREA-008-tests-ampliados-v2.cjs. No apuntar a un respaldo privado
ni ejecutar el fichero descargado de Google. No hace falta instalar herramientas.

El caso nuevo comprueba que una caída persistente de propiedades deja EN_CURSO,
perfil restaurado, un evento propio pendiente diagnosticable y cero correos, sin
repetir efectos al invocar después la consulta a través del punto de entrada.
No se cambia el código V2, no se reescribe el paquete o informe anterior y no se
autoriza otra subida o ejecución real por publicar este test. La batería general
184/184 corresponde a la revisión anterior; en esta ampliación solo se ejecutaron
los trece tests específicos sobre el Code.gs V2 exacto.
