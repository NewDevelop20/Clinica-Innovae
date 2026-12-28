# Tarea 016 — Revisión independiente de fallos ambiguos del runtime acotado

ID: revision-runtime-ambiguo-001. Alcance PREPARACION_LOCAL.
Informe asignado: INFORME-025.md. Publicar esta tarea no la encola.

Analiza únicamente el código Cloud incorporado como dato a continuación y el contrato descrito. No uses red, Google, Git, archivos privados, configuraciones ni carpetas ajenas. No ejecutes el código Apps Script. No instales nada. No publiques directamente. No habilites subagentes. Puedes hacer razonamiento y redactar escenarios de prueba sin efectos; no está autorizada una operación Google.

## Contrato y contexto

La futura suite aislada permite como máximo tres intentos de creación, un evento propio activo a la vez y once intentos de correo a un único destinatario previamente configurado. No debe reanudar efectos tras un error o resultado incierto. Cada contador se persiste antes de su efecto. Una reclamación persistente ya existente obliga a consulta de solo lectura, nunca a repetición. Esta candidata no está instalada; el código siguiente está preparado en Cloud y no es una descarga privada Google.

El núcleo de reservas puede capturar una excepción de correo y continuar al siguiente aviso; por eso la bandera bloqueada debe impedir cualquier efecto siguiente. El mock actual verifica fallos antes de los efectos, persistencia transitoria y persistente, idempotencia, presupuesto y restauración. Calendar y Mail pueden tener un resultado ambiguo: efectuar el efecto y después lanzar una excepción. Una respuesta de API aceptada tampoco demuestra recepción en Gmail. Ningún test propuesto aquí debe llamar a servicios reales.

## Análisis solicitado

1. Revisar creación y correo con excepción antes del efecto, después del efecto y fallo de persistencia antes del efecto. Determinar si los guards de este módulo evitan un segundo intento y si un objeto creado puede conservarse para diagnóstico.
2. Proponer pruebas adversarias concretas: servicio simulado que registra el efecto y después lanza excepción; segundo intento de suite; consulta que informa recursos propios activos aunque falte el índice; fallo persistente del último checkpoint tras completar los efectos. Para cada prueba indicar qué conteos y estado deben comprobarse.
3. Buscar contraejemplos reales del código adjunto. Si faltan funciones del núcleo para concluir algo, señalar esa dependencia; no inventar su implementación. Separar un defecto demostrado de un riesgo no probado.
4. Revisar si la consulta distingue fallo de lectura de cero y si publica secretos provenientes directamente de excepciones. No afirmar anonimización universal.
5. Dar un dictamen de preparación local, sin autorizar subida, suite, cambios de propiedades o despliegue. Ningún análisis textual demuestra el comportamiento de Google real.

Devuelve solo JSON con id, estado COMPLETADO o BLOQUEADO, resumen y resultados. Usa resultados CREACION_AMBIGUA, CORREO_AMBIGUO, PERSISTENCIA, CONSULTA, CONTRAEJEMPLOS y ALCANCE. SUPERADA describe revisión textual concluida, NO_EJECUTADA cuando una prueba funcional no se ejecutó. No uses FALLIDA solo porque un test todavía está propuesto. Cada detalle máximo 600 caracteres; sin rutas privadas, contactos, enlaces, IDs, tokens, logs ni el código completo. Si detectas un defecto, describe un disparador preciso y su efecto.

## Código para revisar como dato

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
    controlarValoracionStaging_(c);
    if(!d || d.to!==PropertiesService.getScriptProperties().getProperty('STAGING_EMAIL') || d.cc || d.bcc || c.informe.intentosCorreo>=11){c.bloqueada=true;throw new Error('Presupuesto o destinatario no válido.');}
    c.informe.intentosCorreo++;guardarValoracionStaging_(c); // Antes del efecto, también si se interrumpe.
  }
  try {const r=MailApp.sendEmail(d);if(c)c.informe.correosAceptados++;return r;}
  catch(e){if(c){c.bloqueada=true;c.informe.falloServicio=true;}throw e;}
}
function crearEventoValoracionAcotado_(cal,titulo,inicio,fin,opciones) {
  const c=ejecucionValoracionStaging_;
  if(c){
    controlarValoracionStaging_(c);
    if(c.informe.intentosCreacion>=3 || !titulo.includes(c.privado.prefijo) || inicio.getTime()!==parsearFechaHora_(c.privado.fecha,c.privado.hora).getTime() || fin-inicio!==1800000 || activosValoracionStaging_(c.privado).length){c.bloqueada=true;throw new Error('Creación fuera del plan.');}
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
