const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {execFileSync}=require('node:child_process'),{montar}=require('./soporte.cjs');
const dir=fs.mkdtempSync(require('node:path').join(require('node:os').tmpdir(),'innovae-valoracion-staging-test-'));
if(process.env.INNOVAE_STAGING_CODE)fs.copyFileSync(process.env.INNOVAE_STAGING_CODE,dir+'/Code.gs');
else execFileSync('python',['reservas/staging/generar.py','--destino',dir]);
function suite(){const s=montar(true,dir+'/Code.gs',{STAGING_SCRIPT_ID:'proyecto-ficticio',ENVIRONMENT:'STAGING',STAGING_CALENDAR_ID:'calendario-ficticio',CALENDAR_ID:'calendario-ficticio',STAGING_EMAIL:'owner@example.com',EMAIL_AVISOS:'owner@example.com',STAGING_WEB_APP_URL:'https://script.google.com/macros/s/STAGINGTEST/exec',WEB_APP_URL:'https://script.google.com/macros/s/STAGINGTEST/exec',STAGING_ORIGIN:'http://127.0.0.1:8765'});s.props.STAGING_AUTOMATICO_V1='EVIDENCIA ORIGINAL';s.props.STAGING_AUTO_CONT_V1='EVIDENCIA CONTINUACION';return s;}
const reglas=s=>vm.runInContext('JSON.stringify(REGLAS)',s.ctx);
test('plan es de solo lectura y no activa perfil',()=>{const s=suite(),antes=JSON.stringify(s.props),r=reglas(s);const p=s.ctx.planificarValoracionManualStaging();assert.equal(p.maxIntentosCorreo,11);assert.equal(p.creaEventos,false);assert.equal(JSON.stringify(s.props),antes);assert.equal(reglas(s),r);assert.equal(s.eventos.length,0);assert.equal(s.mails.length,0);});
test('runtime completo: tres reservas, once correos, restauración y no repetición',()=>{
 const s=suite(),antes=reglas(s),r=s.ctx.ejecutarValoracionManualStaging();assert.equal(r.ok,true,JSON.stringify(r));assert.equal(r.casos.length,12);assert.equal(s.eventos.length,3);assert.ok(s.eventos.every(e=>e.deleted));assert.equal(s.mails.length,11);assert.ok(s.mails.every(m=>m.to==='owner@example.com'));assert.equal(r.eventosPropiosActivos,0);assert.equal(r.solicitudesEncontradas,3);assert.equal(r.estadosPropios.RECHAZADA,2);assert.equal(r.estadosPropios.CANCELADA,1);assert.equal(r.configuracionRestaurada,true);assert.equal(reglas(s),antes);assert.equal(r.informesAnterioresConservados,true);assert.equal(r.recepcionCorreoVerificada,false);
 const serial=JSON.stringify(r);for(const reg of s.ctx.indices_())for(const k of ['id','token','tokenEstado','requestId','eventId','pacienteToken'])if(reg[k])assert.ok(!serial.includes(reg[k]));assert.ok(!serial.includes('example.com'));assert.ok(!serial.includes('/exec'));
 const props=JSON.stringify(s.props);assert.equal(s.ctx.ejecutarValoracionManualStaging().ok,true);assert.equal(s.mails.length,11);assert.equal(s.eventos.length,3);assert.equal(JSON.stringify(s.props),props);
});
test('guardas de propietario, destinatario, recursos, cuota y bloqueo antes de efectos',()=>{
 for(const romper of [s=>s.ctx.Session.getActiveUser=()=>({getEmail:()=>''}),s=>s.ctx.Session.getEffectiveUser=()=>({getEmail:()=> 'otro@example.invalid'}),s=>{s.props.STAGING_EMAIL='otro@example.invalid';s.props.EMAIL_AVISOS='otro@example.invalid';},s=>s.props.ENVIRONMENT='PROD',s=>s.props.STAGING_SCRIPT_ID='otro',s=>s.cal.getName=()=> 'Produccion',s=>s.ctx.MailApp.getRemainingDailyQuota=()=>10,s=>s.ctx.LockService.getUserLock=()=>({tryLock:()=>false})]){
  const s=suite();romper(s);assert.throws(()=>s.ctx.ejecutarValoracionManualStaging());assert.equal(s.eventos.length,0);assert.equal(s.mails.length,0);assert.ok(!s.props.STAGING_VALORACION_MANUAL_V1);
 }
});
test('fallo de correo detiene, conserva evento y restaura perfil sin reintentar',()=>{const s=suite(),antes=reglas(s);s.setFalloMail(true);const r=s.ctx.ejecutarValoracionManualStaging();assert.equal(r.estado,'DETENIDA');assert.equal(r.pasoEnCurso,'CREAR_VALORACION_INICIAL');assert.equal(r.intentosCorreo,1);assert.equal(r.correosAceptados,0);assert.equal(s.eventos.length,1);assert.equal(s.eventos[0].deleted,false);assert.equal(reglas(s),antes);s.setFalloMail(false);s.ctx.ejecutarValoracionManualStaging();assert.equal(s.mails.length,0);assert.equal(s.eventos.length,1);});
test('fallo de Calendar y de escritura previa impide reintentos o efectos no registrados',()=>{
 const s=suite(),antes=reglas(s);s.cal.createEvent=()=>{throw Error('dato privado');};let r=s.ctx.ejecutarValoracionManualStaging();assert.equal(r.estado,'DETENIDA');assert.equal(r.intentosCreacion,1);assert.equal(s.mails.length,0);assert.equal(reglas(s),antes);assert.ok(!JSON.stringify(r).includes('dato privado'));s.ctx.ejecutarValoracionManualStaging();assert.equal(s.eventos.length,0);
 const t=suite();t.setFalloProps(true);assert.throws(()=>t.ctx.ejecutarValoracionManualStaging());assert.equal(t.eventos.length,0);assert.equal(t.mails.length,0);
});
test('informe EN_CURSO se consulta sin escrituras ni reinicio; fallo de lectura no equivale a cero',()=>{
 const s=suite();s.ctx.ejecutarValoracionManualStaging();const b=JSON.parse(s.props.STAGING_VALORACION_MANUAL_V1);b.informe.estado='EN_CURSO';b.informe.ok=false;s.props.STAGING_VALORACION_MANUAL_V1=JSON.stringify(b);const antes=JSON.stringify(s.props),m=s.mails.length;s.cal.getEvents=()=>{throw Error('privado');};const r=s.ctx.ejecutarValoracionManualStaging();assert.equal(r.estado,'EN_CURSO');assert.equal(r.eventosPropiosActivos,null);assert.equal(r.lecturaAgendaCorrecta,false);assert.equal(JSON.stringify(s.props),antes);assert.equal(s.mails.length,m);
});
test('perfil STAGING no se activa con configuración pública ni parámetro de POST',()=>{
 const s=suite();vm.runInContext(`REGLAS.perfilValoracion={id:'MEDICINA_MANUAL_V1',activo:true,validacionStaging:true,servicios:['PRUEBA STAGING B','PRUEBA STAGING D'],consulta:'PRUEBA STAGING D',medico:'prueba-2',profesionalesConsulta:['prueba-1','prueba-2']}`,s.ctx);assert.equal(s.ctx.aplicaValoracion_({tratamiento:'PRUEBA STAGING B'}),false);assert.throws(()=>s.ctx.ejecutarValoracionManualStaging());assert.equal(s.eventos.length,0);
});
test('presupuesto y un solo evento activo se aplican antes del servicio',()=>{
 for(const modo of ['correo','cc','creacion','activo','plazo']){
  const s=suite();const p=s.ctx.planificarCapacidadStaging_(),i=s.ctx.parsearFechaHora_(p.fecha,p.hora),f=new Date(i.getTime()+1800000);if(modo==='activo')s.cal.createEvent('PRUEBA VALORACION PROPIA',i,f,{description:''});
  vm.runInContext(`ejecucionValoracionStaging_={inicio:Date.now(),informe:{intentosCorreo:${modo==='correo'?11:0},intentosCreacion:${modo==='creacion'?3:0}},privado:{fecha:${JSON.stringify(p.fecha)},hora:'11:00',prefijo:'PRUEBA VALORACION PROPIA'},bloqueada:false}`,s.ctx);
  if(modo==='plazo')vm.runInContext('ejecucionValoracionStaging_.inicio-=240001',s.ctx);
  if(['correo','cc'].includes(modo))assert.throws(()=>s.ctx.enviarCorreoValoracionAcotado_({to:'owner@example.com',cc:modo==='cc'?'otro@example.invalid':''}));
  else assert.throws(()=>s.ctx.crearEventoValoracionAcotado_(s.cal,'PRUEBA VALORACION PROPIA',i,f,{description:''}));
  assert.equal(s.mails.length,0);assert.equal(s.eventos.length,modo==='activo'?1:0);
 }
});
test('reserva ajena y evidencias anteriores se conservan; objetos borrados por ID no falsifican cancelación',()=>{const s=suite(),buscar=s.cal.getEventById;const ajeno=s.cal.createEvent('AJENO',new Date('2026-10-17T09:00:00Z'),new Date('2026-10-17T10:00:00Z'),{description:'No tocar'});s.cal.getEventById=id=>buscar(id)||s.eventos.find(e=>e.id===id)||null;const r=s.ctx.ejecutarValoracionManualStaging();assert.equal(r.ok,true,JSON.stringify(r));assert.equal(ajeno.deleted,false);assert.equal(s.props.STAGING_AUTOMATICO_V1,'EVIDENCIA ORIGINAL');assert.equal(s.props.STAGING_AUTO_CONT_V1,'EVIDENCIA CONTINUACION');});
test('fallo transitorio al persistir presupuesto de correo bloquea los avisos siguientes',()=>{
 const s=suite(),antes=reglas(s),store=s.ctx.PropertiesService.getScriptProperties(),set=store.setProperty;
 let fallo=false;store.setProperty=function(k,v){if(!fallo && k==='STAGING_VALORACION_MANUAL_V1' && JSON.parse(v).informe.intentosCorreo===1){fallo=true;throw Error('fallo transitorio privado');}return set.call(this,k,v);};
 const r=s.ctx.ejecutarValoracionManualStaging();assert.equal(fallo,true);assert.equal(r.estado,'DETENIDA');assert.equal(r.pasoEnCurso,'CREAR_VALORACION_INICIAL');assert.equal(s.mails.length,0);assert.equal(s.eventos.length,1);assert.equal(s.eventos[0].deleted,false);assert.equal(reglas(s),antes);assert.ok(!JSON.stringify(r).includes('fallo transitorio privado'));
 s.ctx.ejecutarValoracionManualStaging();assert.equal(s.mails.length,0);assert.equal(s.eventos.length,1);
});
test('fallo al persistir creación detiene antes de crear y conserva la reclamación previa',()=>{
 const s=suite(),antes=reglas(s),store=s.ctx.PropertiesService.getScriptProperties(),set=store.setProperty;
 let fallo=false;store.setProperty=function(k,v){if(!fallo && k==='STAGING_VALORACION_MANUAL_V1' && JSON.parse(v).informe.intentosCreacion===1){fallo=true;throw Error('privado');}return set.call(this,k,v);};
 const r=s.ctx.ejecutarValoracionManualStaging();assert.equal(fallo,true);assert.equal(r.estado,'DETENIDA');assert.equal(r.falloPersistencia,true);assert.equal(s.eventos.length,0);assert.equal(s.mails.length,0);assert.equal(reglas(s),antes);assert.equal(s.ctx.ejecutarValoracionManualStaging().estado,'DETENIDA');assert.equal(s.eventos.length,0);
});
test('fallo de segundo presupuesto tras un correo aceptado conserva el primero sin nuevos avisos',()=>{
 const s=suite(),antes=reglas(s),store=s.ctx.PropertiesService.getScriptProperties(),set=store.setProperty;
 let fallo=false;store.setProperty=function(k,v){if(!fallo && k==='STAGING_VALORACION_MANUAL_V1' && JSON.parse(v).informe.intentosCorreo===2){fallo=true;throw Error('privado');}return set.call(this,k,v);};
 const r=s.ctx.ejecutarValoracionManualStaging();assert.equal(fallo,true);assert.equal(r.estado,'DETENIDA');assert.equal(r.falloPersistencia,true);assert.equal(s.mails.length,1);assert.equal(r.correosAceptados,1);assert.equal(s.eventos.length,1);assert.equal(s.eventos[0].deleted,false);assert.equal(reglas(s),antes);s.ctx.ejecutarValoracionManualStaging();assert.equal(s.mails.length,1);assert.equal(s.eventos.length,1);
});
test('fallo persistente del informe deja EN_CURSO consultable sin repetir efectos y restaura el perfil',()=>{
 const s=suite(),antes=reglas(s),store=s.ctx.PropertiesService.getScriptProperties(),set=store.setProperty;
 let fallo=false;store.setProperty=function(k,v){if(k==='STAGING_VALORACION_MANUAL_V1' && (fallo || JSON.parse(v).informe.intentosCorreo===1)){fallo=true;throw Error('dato privado');}return set.call(this,k,v);};
 assert.throws(()=>s.ctx.ejecutarValoracionManualStaging());assert.equal(fallo,true);assert.equal(s.mails.length,0);assert.equal(s.eventos.length,1);assert.equal(s.eventos[0].deleted,false);assert.equal(reglas(s),antes);
 const propiedades=JSON.stringify(s.props);const r=s.ctx.ejecutarValoracionManualStaging();assert.equal(r.estado,'EN_CURSO');assert.equal(r.ok,false);assert.equal(r.eventosPropiosActivos,1);assert.equal(r.solicitudesEncontradas,1);assert.equal(r.estadosPropios.PENDIENTE,1);assert.equal(JSON.stringify(s.props),propiedades);assert.equal(s.mails.length,0);assert.equal(s.eventos.length,1);assert.equal(reglas(s),antes);assert.ok(!JSON.stringify(r).includes('dato privado'));
});
