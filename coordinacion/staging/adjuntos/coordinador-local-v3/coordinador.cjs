'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const REPO='NewDevelop20/Clinica-Innovae',RAMA='coord/innovae-staging',COLA='coordinacion/staging/COLA-LOCAL.json';
const PUBLICO='coordinacion/staging/COORDINADOR-LOCAL-ESTADO.json';
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const idValido=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
function validarTrabajo(j){
 if(!j||!idValido(j.id))throw Error('ID_NO_VALIDO');
 const campos=['id','tarea','sha256','estado','alcance','informe'];
 if(Object.keys(j).some(k=>!campos.includes(k)))throw Error('CAMPOS_NO_ADMITIDOS');
 if(j.estado!=='PENDIENTE'||j.alcance!=='PREPARACION_LOCAL')throw Error('ALCANCE_NO_ADMITIDO');
 if(typeof j.tarea!=='string'||!/^coordinacion\/staging\/TAREA-[0-9]{3}\.md$/.test(j.tarea))throw Error('RUTA_NO_VALIDA');
 if(typeof j.informe!=='string'||!/^coordinacion\/staging\/INFORME-[0-9]{3}\.md$/.test(j.informe))throw Error('INFORME_NO_VALIDO');
 if(typeof j.sha256!=='string'||!/^[a-f0-9]{64}$/.test(j.sha256))throw Error('HASH_NO_VALIDO');
 return j;
}
function validarCola(q){
 if(!q||q.version!==1||q.repositorio!==REPO||q.rama!==RAMA||!Array.isArray(q.trabajos)||q.trabajos.length>100)throw Error('COLA_NO_COMPATIBLE');
 return q.trabajos;
}
function guardar(file,value){
 const temp=file+'.tmp-'+crypto.randomUUID();const fd=fs.openSync(temp,'wx');
 try{fs.writeFileSync(fd,JSON.stringify(value,null,2)+'\n');fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
 fs.renameSync(temp,file);
}
function bloqueo(dir){
 fs.mkdirSync(dir,{recursive:true});const file=path.join(dir,'coordinador.lock');
 const fd=fs.openSync(file,'wx');const nonce=crypto.randomUUID();fs.writeFileSync(fd,JSON.stringify({pid:process.pid,nonce}));fs.fsyncSync(fd);
 return ()=>{fs.closeSync(fd);const r=JSON.parse(fs.readFileSync(file,'utf8'));if(r.nonce!==nonce)throw Error('LOCK_CAMBIADO');fs.unlinkSync(file);};
}
function sinSecretos(text){
 if(typeof text!=='string'||text.length>20000)throw Error('RESULTADO_NO_VALIDO');
 if(/(?:Bearer\s+|gh[pousr]_[A-Za-z0-9]|sk-[A-Za-z0-9]|AIza[\w-]{15}|ya29\.|\.clasprc|\.clasp\.json|[A-Z]:[\\/]|\/Users\/|\/home\/)/i.test(text))throw Error('REVISAR_DATOS_PRIVADOS');
 if(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text)||/https?:\/\//i.test(text))throw Error('REVISAR_CONTACTOS_ENLACES');
 return text;
}
function informeTrabajo(job,r){
 if(!r||r.id!==job.id||!['COMPLETADO','BLOQUEADO'].includes(r.estado)||!Array.isArray(r.resultados)||!r.resultados.length||r.resultados.length>30)throw Error('FALTA_INFORME');
 const resumen=sinSecretos(r.resumen);if(!resumen||resumen.length>1500)throw Error('RESUMEN_NO_VALIDO');
 const resultados=r.resultados.map(x=>{
  if(!x||!['SUPERADA','FALLIDA','NO_EJECUTADA'].includes(x.estado)||typeof x.prueba!=='string'||x.prueba.length>120||typeof x.detalle!=='string'||x.detalle.length>600)throw Error('RESULTADO_NO_VALIDO');
  sinSecretos(x.prueba+x.detalle);return {prueba:x.prueba,estado:x.estado,detalle:x.detalle};
 });
 if(r.estado==='COMPLETADO'&&resultados.some(x=>x.estado==='FALLIDA'))throw Error('ESTADO_INCONSISTENTE');
 return {version:1,idTrabajo:job.id,sha256Tarea:job.sha256,alcance:'PREPARACION_LOCAL',estado:r.estado,resumen,resultados};
}
class Coordinador{
 constructor({dir,repo,runner,ahora=()=>Date.now(),timeoutMs=30*60000}){
  if(!Number.isInteger(timeoutMs)||timeoutMs<100||timeoutMs>60*60000)throw Error('TIMEOUT_NO_VALIDO');
  this.dir=path.resolve(dir);fs.mkdirSync(this.dir,{recursive:true});this.repo=repo;this.runner=runner;this.ahora=ahora;this.timeoutMs=timeoutMs;this.activo=false;this.parar=false;
  this.file=path.join(this.dir,'estado.json');this.state=fs.existsSync(this.file)?JSON.parse(fs.readFileSync(this.file,'utf8')):{version:1,inicio:ahora(),trabajos:{},intentos:0};
  if(this.state.version!==1||!Number.isFinite(this.state.inicio)||!Number.isInteger(this.state.intentos)||this.state.intentos<0||!this.state.trabajos)throw Error('ESTADO_NO_VALIDO');
 }
 save(){guardar(this.file,this.state);}
 limitado(){return this.parar||this.state.intentos>=6||this.ahora()-this.state.inicio>=8*3600000;}
 start(){this.release=bloqueo(this.dir);this.activo=true;
  for(const r of Object.values(this.state.trabajos))if(r.estado==='EN_CURSO'){r.estado='INTERRUMPIDO';r.motivo='REINICIO_TRAS_RECLAMACION';r.revisionNecesaria=true;}
  this.save();
 }
 stop(){this.parar=true;if(this.release&&!this.retieneLock){this.release();this.release=null;}this.activo=false;}
 async publicarPendientes(){
  for(const [id,r] of Object.entries(this.state.trabajos)){
   if(r.publicado||!r.informe||!idValido(id))continue;
   const body=r.contenido||JSON.stringify({version:1,idTrabajo:id,sha256Tarea:r.sha256,alcance:'PREPARACION_LOCAL',estado:r.estado,resumen:'Trabajo detenido; requiere revisión humana.',resultados:[{prueba:'COORDINACION',estado:'NO_EJECUTADA',detalle:r.motivo||'REVISION_NECESARIA'}]},null,2)+'\n';
   // Recuperar publicación incierta por LECTURA. Nunca repetir un push automáticamente.
   if(r.publicacionIntentada){
    try{const actual=await this.repo.readActual(r.informe);if(actual===body){r.publicado=true;if(r.resultadoPropuesto)r.estado=r.resultadoPropuesto;this.save();}}catch{r.motivoPublicacion='LECTURA_PENDIENTE';}
    continue;
   }
   r.contenido=body;r.publicacionIntentada=true;this.save();
   try{await this.repo.publish(r.informe,body);const actual=await this.repo.readActual(r.informe);if(actual!==body)throw Error('NO_VERIFICADO');r.publicado=true;if(r.resultadoPropuesto)r.estado=r.resultadoPropuesto;this.save();}
   catch{r.motivoPublicacion='PUBLICACION_INCIERTA';this.save();}
  }
 }
 async anunciar(estado,extra={}){await this.repo.heartbeat({version:1,estado,inicio:new Date(this.state.inicio).toISOString(),vence:new Date(this.state.inicio+8*3600000).toISOString(),maxTrabajos:6,alcance:'PREPARACION_LOCAL',trabajos:this.state.intentos,...extra});this.ultimoLatido=this.ahora();}
 async tick(){
  if(!this.activo)throw Error('NO_ARRANCADO');if(this.ocupado)throw Error('EJECUCION_SIMULTANEA');
  this.ocupado=true;
  try{
   await this.publicarPendientes();if(this.limitado())return {estado:'LIMITE'};
   let jobs;try{jobs=validarCola(await this.repo.queue());this.state.fallosRed=0;}catch{this.state.fallosRed=(this.state.fallosRed||0)+1;this.save();if(this.state.fallosRed>=10)this.parar=true;return {estado:'LECTURA_BLOQUEADA'};}
   const ids=new Map();for(const j of jobs)if(idValido(j?.id))ids.set(j.id,(ids.get(j.id)||0)+1);
   for(const entrada of jobs){
    if(this.limitado())break;
    const id=entrada?.id;if(!idValido(id)||Object.hasOwn(this.state.trabajos,id))continue;
    let j;
    try{j=validarTrabajo(entrada);if(ids.get(id)!==1)throw Error('ID_DUPLICADO');}
    catch(e){this.state.trabajos[id]={estado:'BLOQUEADO',motivo:e.message,revisionNecesaria:true,...(typeof entrada.informe==='string'&&/^coordinacion\/staging\/INFORME-[0-9]{3}\.md$/.test(entrada.informe)?{informe:entrada.informe}:{})};this.state.intentos++;this.save();continue;}
    if(Object.values(this.state.trabajos).some(r=>r.informe===j.informe)){this.state.trabajos[id]={estado:'BLOQUEADO',motivo:'INFORME_REUTILIZADO',revisionNecesaria:true};this.state.intentos++;this.save();continue;}
    let texto;try{texto=await this.repo.task(j.tarea);this.state.fallosTarea=0;}catch{this.state.fallosTarea=(this.state.fallosTarea||0)+1;if(this.state.fallosTarea>=10)this.parar=true;this.save();return {estado:'LECTURA_BLOQUEADA'};}
    const registro={estado:'BLOQUEADO',tarea:j.tarea,sha256:j.sha256,informe:j.informe,inicio:this.ahora()};
    this.state.trabajos[id]=registro;this.state.intentos++;
    if(hash(Buffer.from(texto,'utf8'))!==j.sha256){registro.motivo='HASH_INCORRECTO';registro.revisionNecesaria=true;this.save();continue;}
    registro.estado='EN_CURSO';this.save(); // Persistencia ANTES de iniciar el hijo.
    const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),Math.min(this.timeoutMs,8*3600000-(this.ahora()-this.state.inicio)));this.controller=controller;
    try{
     try{await this.anunciar('TRABAJANDO',{trabajo:id,inicioTrabajo:new Date(registro.inicio).toISOString(),timeoutMin:this.timeoutMs/60000});}catch{this.parar=true;throw Error('ACUSE_TRABAJO_NO_VERIFICADO');}
     if(controller.signal.aborted)throw Error('INTERRUMPIDO');
     const out=await this.runner.run(j,texto,{signal:controller.signal,dir:this.dir});
     if(controller.signal.aborted)throw Error('INTERRUMPIDO');
     if(out.code!==0)throw Error('EJECUTOR_BLOQUEADO');
     const publico=informeTrabajo(j,out.informe);registro.estado='BLOQUEADO';registro.motivo='INFORME_REMOTO_PENDIENTE';registro.resultadoPropuesto=publico.estado;registro.contenido=JSON.stringify(publico,null,2)+'\n';
    }catch(e){registro.estado=controller.signal.aborted?'INTERRUMPIDO':'BLOQUEADO';registro.motivo=controller.signal.aborted?'TIMEOUT_O_PARADA':['FALTA_INFORME','EJECUTOR_BLOQUEADO','ACUSE_TRABAJO_NO_VERIFICADO'].includes(e.message)?e.message:'RESULTADO_REQUIERE_REVISION';registro.revisionNecesaria=true;if(e.message==='PROCESO_NO_DETENIDO'){this.parar=true;this.retieneLock=true;}}
    finally{clearTimeout(timeout);this.controller=null;this.save();}
    await this.publicarPendientes();
    if(registro.publicado){try{await this.anunciar('ESCUCHANDO',{ultimoTrabajo:id,resultadoUltimo:registro.estado});}catch{this.parar=true;}}else this.parar=true;
   }
   await this.publicarPendientes();this.state.latidoLocal=this.ahora();this.save();return {estado:'CONSULTA_COMPLETADA'};
  }finally{this.ocupado=false;}
 }
 solicitarParada(){this.parar=true;if(this.controller)this.controller.abort();clearTimeout(this.timerEspera);if(this.despertar)this.despertar();}
 async run(){
  if(!this.activo)this.start();
  if(this.limitado()){this.stop();return;}
  try{
   await this.repo.heartbeat({version:1,estado:'ESCUCHANDO',inicio:new Date(this.state.inicio).toISOString(),vence:new Date(this.state.inicio+8*3600000).toISOString(),maxTrabajos:6,alcance:'PREPARACION_LOCAL'});
   this.ultimoLatido=this.ahora();
   while(!this.limitado()){
    if(fs.existsSync(path.join(this.dir,'DETENER')))break;
    await this.tick();
    if(this.ahora()-this.ultimoLatido>=3600000){try{await this.repo.heartbeat({version:1,estado:'ESCUCHANDO',inicio:new Date(this.state.inicio).toISOString(),vence:new Date(this.state.inicio+8*3600000).toISOString(),maxTrabajos:6,alcance:'PREPARACION_LOCAL',trabajos:this.state.intentos});}catch{this.parar=true;}this.ultimoLatido=this.ahora();}
    if(!this.limitado())await new Promise(r=>{this.despertar=r;this.timerEspera=setTimeout(r,60000);});
   }
  }finally{clearTimeout(this.timerEspera);this.stop();try{await this.repo.heartbeat({version:1,estado:this.retieneLock?'BLOQUEADO':'DETENIDO',alcance:'PREPARACION_LOCAL',trabajos:this.state.intentos});}catch{}}
 }
}
module.exports={Coordinador,bloqueo,hash,validarTrabajo,validarCola,informeTrabajo,REPO,RAMA,COLA,PUBLICO};
