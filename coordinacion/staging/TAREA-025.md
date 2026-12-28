# Tarea 025 — Contrastar la reparación oficial con la versión instalada

Continuación en la MISMA sesión Codex local interactiva de TAREA-024. El propietario
solicita resolver EPERM, preservando aislamiento. INFORME-033 terminó
INTERVENCION_REQUERIDA, sin concesión ni pruebas. Publicar solo INFORME-034.md.

## Datos confirmados

NODE_REPL rechazó mkdtemp dentro del workspace correcto. El cwd coincide, la API
process.permission.has no está expuesta y la sesión menciona revisión automática
de escalaciones. La ayuda general --help no mostró una concesión fs.write propia
de esa herramienta. No se ha demostrado una causa NTFS ni una reparación.

Cloud consultó la documentación oficial pública de Windows sandbox de Codex. Esa
documentación actual menciona implementaciones MXC y heredadas y un comando de
provisión sandbox setup. NO se presupone que tu versión instalada lo incluya o
use una implementación concreta. No adoptar una alternativa menos aislada ni
aplicar configuraciones de otra versión por referencia a esa página.

## Trabajo autorizado: solo ayuda y metadatos

1. Reutiliza el ejecutable CLI existente facilitado por el propietario en el mensaje
   inicial de esta sesión; no publiques su ruta. Consulta --version y sandbox --help
   con el ejecutor autorizado disponible, sin cambiar controles ni elevar el comando.
   No usar otro ejecutor para saltar una denegación del primero. Si hay una denegación,
   registrar el límite, no insistir y conservar evidencia.
2. Solo si sandbox --help enumera setup, consultar sandbox setup --help. NO ejecutar
   setup sin --help. No consultar subcomandos inventados. Recoger los nombres de
   opciones anunciadas y si la ayuda explica administración, cuentas de sandbox,
   firewall, configuración o alcance de permisos. No inferir requisitos no descritos.
3. Obtener solo plataforma y versión de Windows, sin nombre del equipo, usuario o
   entorno: por ejemplo os.release desde Node REPL si esa lectura de metadatos es
   admitida; no usar filesystem ni probar escrituras. No ejecutar sondas de sandbox
   o compatibilidad, ni iniciar WSL, máquinas virtuales o procesos de prueba.
4. Si el arranque o ayuda observados indican implementación efectiva de sandbox,
   registrar mxc/elevated/unelevated; en otro caso desconocida. No leer archivos de
   configuración, credenciales, logs ni otras carpetas para averiguarlo.
5. Redactar la acción oficial exacta que PODRÍA revisarse con el propietario, con
   placeholders para identidad/rutas, sin ejecutarla. Separar requisitos de la ayuda
   instalada de los conocidos solo por documentación pública o no confirmados.
   Si setup no existe o no explica el problema de Node REPL, declarar ese límite;
   no actualizar software, debilitar aislamiento o usar acceso irrestricto.

## Fuera de alcance

Ninguna provisión o reparación se ejecuta todavía. No setup sin --help, cambios ACL,
configuración, perfiles, políticas, variables de entorno, credenciales, instalaciones,
cuentas, firewall, elevación, escritura de prueba, mkdtemp, reservas o Google. No
cambiar modo de sandbox ni parámetros para forzar una concesión. Preservar el
estado BLOQUEADO y el coordinador agotado; no repetir TAREA-017 ni la prueba 024.

## Publicación

Usar solo el conector GitHub ya disponible, en NewDevelop20/Clinica-Innovae, rama
coord/innovae-staging, archivo coordinacion/staging/INFORME-034.md. Leer de vuelta
tras publicar. No crear un clon local ni usar otra autenticación. Si no está el
conector, detener y mostrar PUBLICACION_NO_DISPONIBLE en esta sesión.

JSON sanitizado:
- version:1, tipo:AYUDA_SANDBOX_WINDOWS, estado:CONSULTADA o LIMITADA.
- versionCLI: versión observada sin ruta o no_verificada.
- versionWindows: solo versión numérica observada o no_verificada.
- sandboxSetupAnunciado: boolean o null; ayudaSetupConsultada: boolean;
  opcionesSetup: hasta 30 nombres de flags públicos, sin valores privados.
- implementacionObservada: mxc/elevated/unelevated/desconocida.
- requiereAdministradorSegunAyuda: boolean o null.
- efectosSetupDescritos: hasta cinco textos de máximo 400 caracteres, solo ayuda
  observada; no confundirlos con operaciones realizadas.
- pasosPropuestos: hasta cinco textos de máximo 500 caracteres con la vía exacta
  realmente observada y sus límites, sin valores privados ni tokens.
- setupEjecutado:false, pruebaEscrituraEjecutada:false, cambiosACL:0,
  cambiosConfiguracion:0, operacionesGoogle:0, coordinadorReiniciado:false,
  encargoBloqueadoConservado:true.

No publicar ayuda bruta, comandos con rutas/identidades reales, contactos, cuentas,
logs o configuración. No declarar EPERM corregido ni pedir que el usuario apruebe
una operación todavía no concretada. Cloud revisará el alcance antes de proponerla.
