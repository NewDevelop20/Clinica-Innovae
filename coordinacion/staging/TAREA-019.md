# Tarea 019 — Revisión del contrato de valoración manual

ID: contrato-valoracion-manual-001. Alcance PREPARACION_LOCAL.
Informe asignado: INFORME-028.md. Esta tarea no está encolada al publicarse.

Usa exclusivamente el texto y fragmentos Cloud adjuntos. No uses herramientas, archivos, red, Google, configuraciones, carpetas de otros trabajos ni procesos. No cambies controles ni solicites acceso de escritura. No habilites subagentes ni publiques directamente. No es una prueba funcional ni una ejecución de Apps Script.

## Decisiones confirmadas

Solo Carmen y Javier Romero para la primera tabla. Consulta inicial/valoración puede ser con ambos; los siete tratamientos de medicina estética son con Javier. Una primera consulta no necesita otra valoración previa; todos esos tratamientos sí. Antecedente del tratamiento en otra clínica obliga revisión con el médico, aunque la persona ya fuera clienta de Innovae. Ser clienta conocida o tener su contacto no acredita haberse realizado este tratamiento. El antecedente en Innovae se declara y la clínica debe comprobarlo manualmente antes de confirmar. No existe CRM ni base de historiales integrada en esta fase. Las duraciones son propuestas documentadas y permanecen sin habilitar en el catálogo operativo.

Confirmar desde el paciente acepta una propuesta, pero nunca concede aprobación administrativa o comprobación de valoración. Modificar por cualquiera devuelve PENDIENTE y exige nueva comprobación cuando corresponda; los permisos anteriores se revocan. No se debe cambiar el flujo antiguo fuera de los servicios del perfil ni afirmar migración automática de solicitudes históricas.

## Datos de verificación aportados por Cloud

191 pruebas Node completas pasan en el checkout aislado. Entre los casos ya ejecutados con servicios simulados están: nueva consulta con Carmen y Javier; antecedente externo incluso si primeraVisita es false; contacto de clienta conocida sin antecedente; antecedente interno con primera visita contradictoria o desconocida; comprobacion inventada por POST; token de paciente presentado como administrativo; comprobacion true frente a cadenas u objetos; reprogramación de confirmada borra comprobación; perfil desactivado conserva requisitos guardados; servicio fuera del perfil mantiene el recorrido anterior. Estos son resultados aportados por Cloud, no pruebas tuyas ni evidencia Google.

Los fragmentos muestran funciones del núcleo; faltan otras funciones y guardas. No inventes su comportamiento. El perfil en este código solo puede activarse en LOCAL_FIXTURE o un runtime STAGING acotado y autorizado por su guarda privada en memoria. No habilitarlo en producción ni ampliar esta condición.

## Análisis solicitado

1. Construir una matriz lógica para: nueva sin antecedente, antecedente interno aplicable declarado, antecedente externo, antecedente desconocido y declaración interna contradictoria. Indicar servicio/profesional admisible, estado y comprobación administrativa necesaria.
2. Revisar si esos requisitos son coherentes con los fragmentos. Buscar vías de acreditación del paciente y cambios de profesional o perfil; describir disparadores concretos si hay defectos demostrados.
3. Revisar confirmación y reprogramación, persistencia de requisito guardado y límites para solicitudes históricas. Separar comportamiento observado del fragmento de dependencias no aportadas, rollback o concurrencia no demostrados.
4. Determinar qué debe quedar pendiente antes de activar el catálogo clínico: duraciones operativas y demás filas no confirmadas, validación real del flujo y control manual, sin inventar una consulta CRM.
5. No proponer nuevas decisiones clínicas ni transformar estimaciones en aprobación clínica. No recomendar subir o ejecutar Google en este encargo.

Solo JSON del protocolo con id, estado COMPLETADO o BLOQUEADO, resumen y resultados NUEVA, INTERNA, EXTERNA, DESCONOCIDA_CONTRADICTORIA, PERMISOS, REPROGRAMACION, RIESGOS y ALCANCE. Cada detalle máximo 600 caracteres, sin rutas privadas, contactos, enlaces, IDs, tokens, logs ni el código completo. SUPERADA describe revisión lógica terminada; pruebas propias de implementación y Google NO_EJECUTADA.

## Fragmentos Cloud como datos

```javascript
function aplicaValoracion_(d) {
  const p=REGLAS.perfilValoracion;
  if(!p || p.id!=='MEDICINA_MANUAL_V1' || p.activo!==true || !Array.isArray(p.servicios) || !p.servicios.includes(d.tratamiento))return false;
  return REGLAS.entorno==='LOCAL_FIXTURE' || (REGLAS.entorno==='STAGING' && typeof perfilValoracionStagingActivo_==='function' && perfilValoracionStagingActivo_(p));
}
function orientacionValoracion_(d) {
  if (!aplicaValoracion_(d)) return {ok:true,profesionales:[],motivo:'perfil_anterior'};
  const p=REGLAS.perfilValoracion;
  const consulta = p.consulta || 'Primera consulta / valoración';
  const medico = p.medico || 'doctor';
  const equipoConsulta = p.profesionalesConsulta || ['carmen','doctor'];
  const externo = d.antecedente === 'otra_clinica';
  const interno = d.antecedente === 'innovae' && d.primeraVisita === false;
  const motivo = externo ? 'revision_medica' : interno ? 'comprobacion_manual' :
    d.antecedente === 'innovae' ? 'declaracion_contradictoria' : 'valoracion_inicial';
  const t = tratamiento_(d.tratamiento);
  const servicio = t && t.valoracionPrevia && interno ? t.nombre : consulta;
  const profesionales = externo || servicio !== consulta ? [medico] : equipoConsulta;
  const compatible = d.tratamiento === servicio && (!d.profesional || d.profesional === 'cualquiera' || profesionales.includes(d.profesional));
  return {ok:compatible, motivo:motivo, servicio:servicio, profesionales:profesionales,
    texto: externo ? 'Solicite revisión médica con Javier antes del tratamiento.' :
      servicio === consulta ? 'Solicite una primera consulta con Carmen o Javier.' :
      'Solicitud pendiente: la clínica debe comprobar la valoración y el antecedente antes de confirmar.'};
}
function errorValoracion_(d) {
  if(d.perfilEsperado && d.perfilEsperado!==(aplicaValoracion_(d)?'MEDICINA_MANUAL_V1':'ANTERIOR'))return {ok:false,motivo:'perfil_cambiado',error:'La configuración de reservas ha cambiado. Recargue el formulario antes de enviar.'};
  const o = orientacionValoracion_(d);
  return o.ok ? null : {ok:false, motivo:'requiere_valoracion', error:o.texto,
    orientacion:{servicio:o.servicio, profesionales:o.profesionales, motivo:o.motivo}};
}
function contextoValoracion_(r) {
  if (!r.datos || (!aplicaValoracion_(r.datos) && !(r.registro.valoracion && r.registro.valoracion.perfil==='MEDICINA_MANUAL_V1'))) return {};
  const v = r.registro.valoracion || {};
  return {antecedente:v.declaracion || 'no_acreditado', primeraVisita:v.primeraVisita !== false};
}
function validarValoracionGuardada_(r) {
  if (!r.datos) return 'Solicitud no disponible.';
  const v=r.registro.valoracion;
  if(v && v.perfil==='MEDICINA_MANUAL_V1'){
    if(v.servicio!==r.datos.tratamiento || (v.profesionalExigido && v.profesionalExigido!==r.evento.getTag('profesional')))return 'La solicitud necesita revisión de la clínica.';
    if(v.requiereComprobacion && (v.declaracion!=='innovae' || v.primeraVisita!==false))return 'No se ha acreditado un antecedente aplicable.';
    return '';
  }
  const d = Object.assign({}, r.datos, contextoValoracion_(r), {profesional:r.evento.getTag('profesional')});
  const error = errorValoracion_(d);
  return error ? error.error : '';
}

function requiereComprobacionValoracion_(r) {
  const v=r.registro.valoracion;
  if(v && v.perfil==='MEDICINA_MANUAL_V1')return v.requiereComprobacion===true;
  return !!(r.datos && aplicaValoracion_(r.datos) && tratamiento_(r.datos.tratamiento) && tratamiento_(r.datos.tratamiento).valoracionPrevia);
}


function procesarAccion(id, token, accion, mensaje, fecha, hora, comprobacion) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const r = buscarReserva_(id);
    if (!r || r.registro.token !== token) return {ok: false, texto: 'Enlace no válido.'};
    if (accion === 'modificar' && ['PENDIENTE','CONFIRMADA'].includes(r.registro.estado)) {
      if (!r.evento || r.evento.getStartTime().getTime()-Date.now()<86400000) return {ok:false,texto:'Se requieren 24 horas para modificar esta cita.'};
      try { return reprogramarReserva_(r,fecha,hora,true,String(mensaje||'').trim().slice(0,500)); } catch(e) {console.error('Fallo al modificar cita desde clínica.');return {ok:false,texto:'No se pudo completar el cambio. Revise Calendar antes de reintentar.'};}
    }
    if (r.registro.estado !== 'PENDIENTE') return {ok: false, texto: 'Esta solicitud ya está ' + r.registro.estado.toLowerCase() + '.'};
    const ev = r.evento, d = r.datos;
    if (!ev || !d) return {ok: false, texto: 'El evento ya no existe. Revise el calendario antes de gestionar la solicitud.'};
    const inicio = ev.getStartTime();
    mensaje = String(mensaje || '').trim().slice(0, 500);
    if (accion === 'confirmar') {
      const errorFlujo = validarValoracionGuardada_(r);
      if (errorFlujo) return {ok:false,texto:errorFlujo};
      if (requiereComprobacionValoracion_(r)) {
        if (comprobacion !== true) return {ok:false,texto:'Compruebe explícitamente la valoración y el antecedente aplicables antes de confirmar.'};
        r.registro.valoracion.comprobacion = {verificada:true,fecha:Date.now(),via:'gestion_administrativa'};
      }
      ev.setTitle('✅ ' + d.nombre + ' · ' + d.tratamiento + (d.profesionalNombre ? ' · ' + d.profesionalNombre : ''));
      ev.setColor(CalendarApp.EventColor.GREEN);
      ev.setDescription(ev.getDescription().replace(/\n*✅ CONFIRMAR:[\s\S]*$/, '') + '\n\nEstado: CONFIRMADA');
      r.registro.estado = 'CONFIRMADA';
      guardarIndice_(r.registro);
      if (d.email) emailConfirmada_(d, inicio, mensaje, r.registro.pacienteToken ? urlAccion_(id, r.registro.pacienteToken, 'paciente') : '');
      return {ok: true, texto: 'Cita confirmada.' + (d.email ? ' Se ha intentado enviar el aviso al cliente.' : ' Avísele por teléfono o WhatsApp.')};
    }
    if (accion === 'rechazar') {
      ev.deleteEvent();
      r.registro.estado = 'RECHAZADA';
      r.registro.tokenEstado = Utilities.getUuid().replace(/-/g,'') + Utilities.getUuid().replace(/-/g,'');
      r.registro.pacienteToken = '';
      guardarIndice_(r.registro);
      if (d.email) emailRechazada_(d, inicio, mensaje, urlAccion_(id, r.registro.tokenEstado, 'estado'));
      return {ok: true, texto: 'Solicitud rechazada y evento eliminado.' + (d.email ? ' Se ha intentado enviar el aviso al cliente.' : ' Avísele por teléfono o WhatsApp.')};
    }
    return {ok: false, texto: 'Acción no reconocida.'};
  } finally { lock.releaseLock(); }
}


function leerDatos_(e) {
  let raw = {};
  if (e && e.postData && e.postData.contents && /json/i.test(e.postData.type || '')) {
    raw = JSON.parse(e.postData.contents);
  } else if (e && e.postData && e.postData.contents && (e.postData.contents.trim().charAt(0) === '{')) {
    try { raw = JSON.parse(e.postData.contents); } catch (x) { raw = (e && e.parameter) || {}; }
  } else {
    raw = (e && e.parameter) || {};
  }
  const C = CONFIG.CAMPOS, txt = v => String(v == null ? '' : v).trim();
  const pv = txt(raw[C.primeraVisita]).toLowerCase();
  const datos = {
    nombre: txt(raw[C.nombre]).slice(0, 100),
    telefono: txt(raw[C.telefono]).replace(/[^\d+]/g, '').slice(0, 20),
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(txt(raw[C.email])) ? txt(raw[C.email]) : '',
    tratamiento: txt(raw[C.tratamiento]).slice(0, 120),
    profesional: txt(raw[C.profesional]).slice(0, 60),
    fecha: txt(raw[C.fecha]),
    hora: txt(raw[C.hora]),
    primeraVisita: ['true', 'sí', 'si', 'on', '1', 'yes'].indexOf(pv) > -1,
    comentarios: txt(raw[C.comentarios]).slice(0, 1000),
    honeypot: txt(raw[C.honeypot]),
    requestId: /^[A-Za-z0-9_-]{16,80}$/.test(txt(raw.requestId)) ? txt(raw.requestId) : ''
  };
  if (aplicaValoracion_(datos)) {
    datos.antecedente=['nunca','innovae','otra_clinica','no_acreditado'].includes(txt(raw.antecedente))?txt(raw.antecedente):'no_acreditado';
    datos.primeraVisita=['true','sí','si','on','1','yes'].includes(pv)?true:['false','no','0'].includes(pv)?false:null;
  }
  if (typeof raw.perfilEsperado==='string') datos.perfilEsperado=txt(raw.perfilEsperado).slice(0,40);
  return datos;
}


function procesarPaciente(id, token, accion, fecha, hora) {
  const lock=LockService.getScriptLock();lock.waitLock(15000);
  try {
    const r=buscarReserva_(String(id));
    if (!r || !r.registro.pacienteToken || token !== r.registro.pacienteToken || !['PENDIENTE','CONFIRMADA'].includes(r.registro.estado) || !r.evento) return {ok:false,texto:'Enlace no válido o ya utilizado.'};
    const ev=r.evento, inicio=ev.getStartTime(), fin=ev.getEndTime();
    if (inicio.getTime()-Date.now()<86400000) return {ok:false,texto:'Se requieren 24 horas. Llame al 661 73 48 70 o WhatsApp https://wa.me/34661734870.'};
    if (accion==='confirmar') {
      if (r.registro.respuestaCliente==='ACEPTADA') return {ok:false,texto:'Su aceptación ya está registrada. La clínica revisará la solicitud.'};
      r.registro.respuestaCliente='ACEPTADA';r.registro.respuestaFecha=Date.now();
      guardarIndice_(r.registro);
      avisarRespuestaCliente_(r,'ACEPTADA');
      return {ok:true,estado:r.registro.estado,texto:r.registro.estado==='CONFIRMADA'?'Su asistencia queda aceptada.':'Ha aceptado la fecha propuesta. La cita sigue pendiente de confirmación por la clínica.'};
    }
    if (accion==='cancelar' || accion==='rechazar') {
      const anterior=JSON.parse(JSON.stringify(r.registro));
      r.registro.estado='CANCELADA';r.registro.pacienteToken='';
      r.registro.tokenEstado=Utilities.getUuid().replace(/-/g,'')+Utilities.getUuid().replace(/-/g,'');
      guardarIndice_(r.registro);
      try { ev.deleteEvent(); } catch(e) { guardarIndice_(anterior); throw e; }
      const estadoUrl=urlAccion_(id,r.registro.tokenEstado,'estado');
      if (r.datos.email) emailCancelada_(r.datos,inicio,estadoUrl);
      if (accion==='rechazar') avisarRespuestaCliente_(r,'RECHAZADA');
      return {ok:true,texto:'Solicitud cancelada.',enlace:estadoUrl,etiquetaEnlace:'Consultar cancelación'};
    }
    if (accion!=='reprogramar') return {ok:false,texto:'Acción no válida.'};
    return reprogramarReserva_(r,fecha,hora,false,'');
  } catch(e) { console.error('Fallo de gestión de paciente.');return {ok:false,texto:'No se pudo completar la operación. Contacte con la clínica.'}; }
  finally {lock.releaseLock();}
}

function reprogramarReserva_(r,fecha,hora,administrativo,mensaje) {
    const ev=r.evento,inicio=ev.getStartTime(),fin=ev.getEndTime(),id=r.registro.id;
    const d=Object.assign({},r.datos,contextoValoracion_(r),{profesional:ev.getTag('profesional'),hora:String(hora)});
    // Reservas históricas sin profesional no se reasignan silenciosamente.
    if (!d.profesional) return {ok:false,texto:'Contacte con la clínica para gestionar esta cita.'};
    const nuevo=parsearFechaHora_(String(fecha),String(hora));
    if (!nuevo) return {ok:false,texto:'Fecha u hora no válida.'};
    if (nuevo.getTime()===inicio.getTime()) return {ok:false,texto:'Seleccione una fecha u hora diferente.'};
    const error=validarReserva_(d,nuevo);if(error)return {ok:false,texto:error};
    const nuevoFin=new Date(nuevo.getTime()+tratamiento_(d.tratamiento).duracionMin*60000);
    const eventos=calendario_().getEvents(new Date(nuevo.getTime()-REGLAS.margenMin*60000),new Date(nuevoFin.getTime()+REGLAS.margenMin*60000)).filter(e=>e.getId()!==ev.getId());
    const disp=comprobarDisponibilidad_(calendario_(),d.tratamiento,nuevo,nuevoFin,eventos,d.profesional);
    if(!disp.ok)return {ok:false,texto:disp.error};
    const anterior=JSON.parse(JSON.stringify(r.registro));
    const titulo=ev.getTitle(),descripcion=ev.getDescription();
    try {
      ev.setTime(nuevo,nuevoFin);
      ev.setTitle('🟡 PENDIENTE · '+d.nombre+' · '+d.tratamiento+' · '+d.profesionalNombre);
      ev.setColor(CalendarApp.EventColor.YELLOW);
      ev.setDescription(descripcion+'\nReprogramación solicitada; pendiente de confirmación.');
      r.registro.cita=nuevo.getTime();r.registro.estado='PENDIENTE';
      if (r.registro.valoracion && (aplicaValoracion_(d) || r.registro.valoracion.perfil==='MEDICINA_MANUAL_V1')) r.registro.valoracion.comprobacion=null;
      // Consumir permiso; el paciente recibe el enlace actualizado en pantalla.
      r.registro.pacienteToken=Utilities.getUuid().replace(/-/g,'')+Utilities.getUuid().replace(/-/g,'');
      r.registro.respuestaCliente=administrativo?'PENDIENTE':'ACEPTADA';
      {
        r.registro.token=Utilities.getUuid().replace(/-/g,'');
        ev.setDescription(descripcion.replace(/\n*✅ CONFIRMAR:[\s\S]*$/, '')+'\nPropuesta de nueva fecha; PENDIENTE.\n✅ CONFIRMAR: '+urlAccion_(id,r.registro.token,'confirmar')+'\n❌ RECHAZAR: '+urlAccion_(id,r.registro.token,'rechazar'));
      }
      guardarIndice_(r.registro);
    } catch(e) {
      ev.setTime(inicio,fin);ev.setTitle(titulo);ev.setDescription(descripcion);
      ev.setColor(anterior.estado==='CONFIRMADA'?CalendarApp.EventColor.GREEN:CalendarApp.EventColor.YELLOW);
      throw e;
    }
    if (d.email) emailPropuesta_(d,nuevo,mensaje,urlAccion_(id,r.registro.pacienteToken,'paciente'),administrativo);
    let aviso=true;
    try {avisarClinica_(id,d,nuevo,urlAccion_(id,r.registro.token,'confirmar'),urlAccion_(id,r.registro.token,'rechazar'),true);} catch(e){aviso=false;console.error('Aviso de cambio a clínica fallido.');}
    if (administrativo) {
      return {ok:true,estado:'PENDIENTE',texto:'Nueva hora propuesta. La cita queda pendiente; acuerde el cambio con el cliente antes de confirmarla.'+(aviso?'':' No se pudo enviar el aviso a la clínica.'),enlaceAdministrativo:urlAccion_(id,r.registro.token,'confirmar')};
    }
    return {ok:true,texto:'Nueva fecha pendiente de confirmación. Guarde el nuevo enlace de gestión.',enlace:urlAccion_(id,r.registro.pacienteToken,'paciente')};

}
```
