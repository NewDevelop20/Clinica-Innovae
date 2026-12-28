# Tarea 018 — Segunda revisión del bloqueo de efectos

ID: revision-guardas-corregidas-001. Alcance PREPARACION_LOCAL.
Informe asignado: INFORME-027.md. Esta tarea no está encolada al publicarse.

Solo análisis del texto adjunto. No uses herramientas, archivos, red, Google, configuraciones, carpetas de otros trabajos ni procesos. No cambies controles ni solicites acceso de escritura. No habilites subagentes. No publiques directamente. Este es un encargo distinto de la batería Windows bloqueada; no intenta repetirla ni sortear sus permisos.

## Evidencia aportada por Cloud

En el módulo anterior una excepción de lectura de agenda dentro de la guarda de creación dejaba bloqueada=false. Cloud reprodujo el contraejemplo con Calendar en memoria: el llamador capturaba el fallo y después el envío no lanzaba excepción. Esa regresión falló antes de la corrección. La versión adjunta incorpora try/catch alrededor de TODAS las guardas previas de ambos wrappers, fija bloqueada y falloGuarda sin copiar mensajes privados y relanza el error. La persistencia del contador y las llamadas a servicios conservan su propio tratamiento de fallos.

Después de corregir: 191 pruebas Node completas superadas en Cloud; 19 del ejecutor sobre el Code.gs generado exacto. Incluyen agenda incierta seguida de envío, identidad que falla y se recupera al crear y al enviar, efectos Calendar/Mail ocurridos antes de una excepción, y pérdida persistente del checkpoint final. No hubo Google. No has ejecutado personalmente esas pruebas: son evidencia aportada, no resultados propios.

La tarea separada de pruebas de implementación en Windows terminó BLOQUEADO por EPERM al crear la subcarpeta; cero tests allí. El canal de lectura de encargos y publicación de informes sigue operativo. No se necesita modificar archivos ni políticas para este análisis textual.

## Revisión solicitada

1. Comprobar si el contraejemplo descrito queda cerrado: error en cualquiera de las guardas, llamador captura el error, servicio vuelve a responder, siguiente wrapper no debe producir efectos.
2. Revisar dónde se consumen y persisten los presupuestos. No confundir intentos, respuestas aceptadas y efectos reales posibles tras respuesta perdida.
3. Buscar errores nuevos de la corrección. Distinguir cualquier defecto demostrado de una dependencia del núcleo no aportado. Fuera de una suite activa los wrappers conservan su comportamiento anterior: contexto null no es por sí solo un defecto del presupuesto de la suite.
4. Separar evidencia Cloud, evidencia Windows, revisión textual propia y verificación Google pendiente. No recomendar modificar permisos, reintentar la tarea denegada ni subir a Google en este encargo.
5. Dictamen y condición mínima para cualquier fase real posterior: candidata exacta nueva V3, sin sustituir el manifiesto real ni usar automáticamente adjuntos V1/V2 anteriores. Este dictamen no autoriza efectos externos.

Devuelve solo JSON con id, estado COMPLETADO o BLOQUEADO, resumen y resultados GUARDAS, PRESUPUESTOS, RIESGOS, EVIDENCIA y ALCANCE. Detalles máximo 600 caracteres, sin datos privados ni código completo. SUPERADA significa revisión textual terminada; las pruebas propias de implementación y Google están NO_EJECUTADA.

## Código Cloud corregido como dato

```javascript
// Runtime acotado: tres reservas ficticias, hasta once intentos de correo.
// El perfil solo vive en esta ejecución; no se publica ni se guarda en propiedades.
const CLAVE_VALORACION_STAGING = 'STAGING_VALORACION_MANUAL_V1';
let ejecucionValoracionStaging_ = null;
function exigirOwnerValoracion_() {
  exigirPropietario_();exigirStaging_();
  if(Session.getEffectiveUser().getEmail()!==PropertiesService.getScriptProperties().getProperty('STAGING_EMAIL'))throw new Error('El propietario debe ser el único destinatario autorizado.');
}
function perfilValoracionStagingActivo_(p) {
  const c=ejecucionValoracionStaging_;
  return !!(c && !c.bloqueada && Date.now()-c.inicio<240000 && p===c.perfil && p.validacionStaging===true && p.consulta==='PRUEBA STAGING D' && p.medico==='prueba-2' && JSON.stringify(p.servicios)==='["PRUEBA STAGING B","PRUEBA STAGING D"]' && JSON.stringify(p.profesionalesConsulta)==='["prueba-1","prueba-2"]');
}
function guardarValoracionStaging_(c) {
  try {PropertiesService.getScriptProperties().setProperty(CLAVE_VALORACION_STAGING,JSON.stringify({informe:c.informe,privado:c.privado}));}
  catch(e){c.bloqueada=true;c.informe.falloPersistencia=true;throw e;}
}
function activosValoracionStaging_(p) {
  const i=parsearFechaHora_(p.fecha,p.hora);
  return calendario_().getEvents(i,new Date(i.getTime()+1800000)).filter(e=>e.getTitle().includes(p.prefijo));
}
function controlarValoracionStaging_(c) {
  exigirOwnerValoracion_();
  if(c.bloqueada || Date.now()-c.inicio>=240000)throw new Error('Ejecución detenida.');
}
function enviarCorreoValoracionAcotado_(d) {
  const c=ejecucionValoracionStaging_;
  if(c){
    try {
      controlarValoracionStaging_(c);
      if(!d || d.to!==PropertiesService.getScriptProperties().getProperty('STAGING_EMAIL') || d.cc || d.bcc || c.informe.intentosCorreo>=11)throw new Error('Presupuesto o destinatario no válido.');
    } catch(e){c.bloqueada=true;c.informe.falloGuarda=true;throw e;}
    c.informe.intentosCorreo++;guardarValoracionStaging_(c); // Antes del efecto, también si se interrumpe.
  }
  try {const r=MailApp.sendEmail(d);if(c)c.informe.correosAceptados++;return r;}
  catch(e){if(c){c.bloqueada=true;c.informe.falloServicio=true;}throw e;}
}
function crearEventoValoracionAcotado_(cal,titulo,inicio,fin,opciones) {
  const c=ejecucionValoracionStaging_;
  if(c){
    try {
      controlarValoracionStaging_(c);
      if(c.informe.intentosCreacion>=3 || !titulo.includes(c.privado.prefijo) || inicio.getTime()!==parsearFechaHora_(c.privado.fecha,c.privado.hora).getTime() || fin-inicio!==1800000 || activosValoracionStaging_(c.privado).length)throw new Error('Creación fuera del plan.');
    } catch(e){c.bloqueada=true;c.informe.falloGuarda=true;throw e;}
    c.informe.intentosCreacion++;guardarValoracionStaging_(c);
  }
  try {const e=cal.createEvent(titulo,inicio,fin,opciones);if(c)c.informe.eventosCreados++;return e;}
  catch(e){if(c){c.bloqueada=true;c.informe.falloServicio=true;}throw e;}
}
function consultarValoracionManualStaging() {
  exigirOwnerValoracion_();
  const raw=PropertiesService.getScriptProperties().getProperty(CLAVE_VALORACION_STAGING);
  if(!raw)return {tipo:'VALORACION_MANUAL_STAGING',estado:'SIN_EJECUTAR',ok:false};
  const b=JSON.parse(raw),r=JSON.parse(JSON.stringify(b.informe));
  // Diagnóstico por rango: Calendar puede devolver por ID un objeto eliminado.
  try {r.eventosPropiosActivos=activosValoracionStaging_(b.privado).length;r.lecturaAgendaCorrecta=true;}
  catch(e){r.eventosPropiosActivos=null;r.lecturaAgendaCorrecta=false;}
  try {const encontrados=b.privado.requests.map(buscarRequest_).filter(Boolean);r.solicitudesEncontradas=encontrados.length;r.estadosPropios=encontrados.reduce((a,x)=>{const k=['PENDIENTE','CONFIRMADA','CANCELADA','RECHAZADA'].includes(x.estado)?x.estado:'OTRO';a[k]=(a[k]||0)+1;return a;},{});r.lecturaIndicesCorrecta=true;}
  catch(e){r.solicitudesEncontradas=null;r.lecturaIndicesCorrecta=false;}
  Logger.log(JSON.stringify(r));return r;
}
function planificarValoracionManualStaging() {
  exigirOwnerValoracion_();
  const anterior=PropertiesService.getScriptProperties().getProperty(CLAVE_VALORACION_STAGING);
  if(anterior)return consultarValoracionManualStaging();
  const plan=planificarCapacidadStaging_();
  const r={tipo:'PLAN_VALORACION_MANUAL_STAGING',fecha:plan.fecha,hora:plan.hora,maxReservas:3,maxEventosPropiosActivos:1,maxIntentosCorreo:11,cuotaCorreoRestante:MailApp.getRemainingDailyQuota(),creaEventos:false,enviaCorreos:false,escribePropiedades:false,alcance:'Runtime Google; sin HTTP, clics ni lectura de Gmail'};
  Logger.log(JSON.stringify(r));return r;
}
function ejecutarValoracionManualStaging() {
  exigirOwnerValoracion_();
  const lock=LockService.getUserLock();
  if(!lock.tryLock(1000))throw new Error('Suite en uso. Consultar sin repetir.');
  try {
    const props=PropertiesService.getScriptProperties();
    if(props.getProperty(CLAVE_VALORACION_STAGING))return consultarValoracionManualStaging();
    if(MailApp.getRemainingDailyQuota()<11)throw new Error('Cuota insuficiente; no se ha iniciado.');
    const plan=planificarCapacidadStaging_(),b=tratamiento_('PRUEBA STAGING B'),d=tratamiento_('PRUEBA STAGING D');
    if(!b || b.duracionMin!==30 || JSON.stringify(b.profesionales)!=='["prueba-2"]' || b.valoracionPrevia!==false || !d || d.valoracionPrevia!==false || REGLAS.perfilValoracion)throw new Error('Catálogo inicial no compatible.');
    const original=JSON.stringify(REGLAS),equipo=d.profesionales,valoracion=b.valoracionPrevia;
    const anteriores=['STAGING_AUTOMATICO_V1','STAGING_AUTO_CONT_V1'].map(k=>props.getProperty(k));
    const informe={tipo:'VALORACION_MANUAL_STAGING',version:1,estado:'EN_CURSO',ok:false,fecha:plan.fecha,hora:plan.hora,maxReservas:3,maxEventosPropiosActivos:1,maxIntentosCorreo:11,intentosCreacion:0,eventosCreados:0,intentosCorreo:0,correosAceptados:0,recepcionCorreoVerificada:false,alcance:'Runtime Google; sin HTTP, clics ni lectura de Gmail',casos:[]};
    const c={inicio:Date.now(),informe:informe,privado:{fecha:plan.fecha,hora:plan.hora,prefijo:'PRUEBA VALORACION '+Utilities.getUuid().replace(/-/g,''),requests:[]},bloqueada:false};
    guardarValoracionStaging_(c); // Una sola reclamación persistente; no reiniciar tras corte.
    ejecucionValoracionStaging_=c;
    let id='';
    function paso(nombre,correos,creaciones,accion) {
      controlarValoracionStaging_(c);
      informe.pasoEnCurso=nombre;guardarValoracionStaging_(c);
      const mails=informe.correosAceptados,eventos=informe.eventosCreados;
      if(accion()!==true || c.bloqueada || informe.falloServicio || informe.correosAceptados-mails!==correos || informe.eventosCreados-eventos!==creaciones)throw new Error('Verificación fallida.');
      informe.casos.push({caso:nombre,ok:true});delete informe.pasoEnCurso;guardarValoracionStaging_(c);
    }
    function datos(t,p,antecedente,primera) {
      const requestId='valoracion_'+Utilities.getUuid().replace(/-/g,'');
      c.privado.requests.push(requestId);guardarValoracionStaging_(c);
      return {nombre:c.privado.prefijo,telefono:'600000000',email:props.getProperty('STAGING_EMAIL'),tratamiento:'PRUEBA STAGING '+t,profesional:p,antecedente:antecedente,primeraVisita:String(primera),perfilEsperado:'MEDICINA_MANUAL_V1',fecha:plan.fecha,hora:plan.hora,website:'',requestId:requestId};
    }
    function post(t,p,a,pv){return JSON.parse(doPost({parameter:datos(t,p,a,pv)}).getContent());}
    function reserva(){const r=buscarReserva_(id);if(!r)throw new Error('Registro no disponible.');return r;}
    function pendiente(profesional,manual){const r=reserva();return !!(r.evento && r.registro.estado==='PENDIENTE' && r.evento.getTag('profesional')===profesional && r.evento.getEndTime()-r.evento.getStartTime()===1800000 && r.registro.valoracion.requiereComprobacion===manual && !r.registro.valoracion.comprobacion && activosValoracionStaging_(c.privado).length===1);}
    function terminal(estado){const r=reserva();return r.registro.estado===estado && !r.registro.pacienteToken && activosValoracionStaging_(c.privado).length===0;}
    try {
      c.perfil={id:'MEDICINA_MANUAL_V1',activo:true,validacionStaging:true,servicios:['PRUEBA STAGING B','PRUEBA STAGING D'],consulta:'PRUEBA STAGING D',medico:'prueba-2',profesionalesConsulta:['prueba-1','prueba-2']};
      REGLAS.perfilValoracion=c.perfil;b.valoracionPrevia=true;d.profesionales=['prueba-1','prueba-2'];
      paso('DERIVAR_NUEVA_SIN_ANTECEDENTE',0,0,()=>{const r=post('B','prueba-2','nunca',true);return r.ok===false && r.motivo==='requiere_valoracion' && r.orientacion.servicio==='PRUEBA STAGING D' && r.orientacion.profesionales.length===2;});
      paso('CREAR_VALORACION_INICIAL',2,1,()=>{const r=post('D','prueba-1','nunca',true);id=r.id;return r.ok===true && r.aviso_enviado===true && pendiente('prueba-1',false);});
      paso('RECHAZAR_VALORACION_INICIAL',1,0,()=>procesarAccion(id,reserva().registro.token,'rechazar','PRUEBA').ok===true && terminal('RECHAZADA'));
      paso('DERIVAR_EXTERNA_SOLO_MEDICO',0,0,()=>['D','B'].every(t=>{const r=post(t,'prueba-1','otra_clinica',false);return r.ok===false && r.motivo==='requiere_valoracion' && r.orientacion.servicio==='PRUEBA STAGING D' && JSON.stringify(r.orientacion.profesionales)==='["prueba-2"]';}));
      paso('CREAR_REVISION_EXTERNA',2,1,()=>{const r=post('D','cualquiera','otra_clinica',false);id=r.id;return r.ok===true && r.aviso_enviado===true && pendiente('prueba-2',false);});
      paso('RECHAZAR_REVISION_EXTERNA',1,0,()=>procesarAccion(id,reserva().registro.token,'rechazar','PRUEBA').ok===true && terminal('RECHAZADA'));
      paso('CREAR_TRATAMIENTO_INTERNO',2,1,()=>{const r=post('B','prueba-2','innovae',false);id=r.id;return r.ok===true && r.aviso_enviado===true && pendiente('prueba-2',true);});
      paso('BLOQUEAR_CONFIRMACION_SIN_COMPROBAR',0,0,()=>procesarAccion(id,reserva().registro.token,'confirmar','').ok===false && pendiente('prueba-2',true));
      paso('IMPEDIR_CONFIRMACION_DEL_PACIENTE',1,0,()=>procesarPaciente(id,reserva().registro.pacienteToken,'confirmar').ok===true && pendiente('prueba-2',true));
      paso('CONFIRMAR_TRAS_COMPROBAR',1,0,()=>procesarAccion(id,reserva().registro.token,'confirmar','',null,null,true).ok===true && reserva().registro.estado==='CONFIRMADA' && reserva().registro.valoracion.comprobacion.verificada===true && reserva().evento.getColor()===CalendarApp.EventColor.GREEN);
      paso('CANCELAR_TRATAMIENTO_PROPIO',1,0,()=>procesarPaciente(id,reserva().registro.pacienteToken,'cancelar').ok===true && terminal('CANCELADA'));
      paso('CIERRE_Y_HUECO_LIBRE',0,0,()=>activosValoracionStaging_(c.privado).length===0 && horasBloqueadas_(plan.fecha,'PRUEBA STAGING B','prueba-2',null,{antecedente:'innovae',primeraVisita:false}).libres.includes(plan.hora) && informe.eventosCreados===3 && informe.correosAceptados===11);
      informe.estado='COMPLETADA';informe.ok=true;
    } catch(e) {
      informe.estado='DETENIDA';informe.ok=false;informe.casos.push({caso:informe.pasoEnCurso||'PREPARACION',ok:false});
      informe.error='Conservar evidencias. Consultar resultado; no repetir ni borrar propiedades.';
    } finally {
      delete REGLAS.perfilValoracion;b.valoracionPrevia=valoracion;d.profesionales=equipo;
      ejecucionValoracionStaging_=null;
      informe.configuracionRestaurada=JSON.stringify(REGLAS)===original;
      informe.informesAnterioresConservados=['STAGING_AUTOMATICO_V1','STAGING_AUTO_CONT_V1'].every((k,n)=>props.getProperty(k)===anteriores[n]);
      if(!informe.configuracionRestaurada || !informe.informesAnterioresConservados){informe.ok=false;informe.estado='DETENIDA';}
      informe.duracionMs=Date.now()-c.inicio;guardarValoracionStaging_(c);
    }
    return consultarValoracionManualStaging();
  } finally {lock.releaseLock();}
}

```
