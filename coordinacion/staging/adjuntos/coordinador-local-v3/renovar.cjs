'use strict';
// Renueva únicamente una sesión concluida/vencida. No borra marcas anteriores.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),{execFile}=require('node:child_process');
const {bloqueo}=require('./coordinador.cjs');const {GitRepo}=require('./adaptadores.cjs');
const {main:arrancar,configValida,validarConservados}=require('./arrancar-terminal.cjs');
const PUBLICO='coordinacion/staging/COORDINADOR-LOCAL-ESTADO.json';
function dentro(base,file){const r=path.relative(base,file);return r===''||(!r.startsWith('..'+path.sep)&&r!=='..'&&!path.isAbsolute(r));}
function leer(file){return JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));}
function procesoOriginal(info,creado){
 if(!info||typeof info.existe!=='boolean')throw Error('PROCESO_NO_VERIFICADO');
 if(!info.existe)return false;
 const t=Date.parse(info.creacionUTC);if(!Number.isFinite(t)||!Number.isFinite(creado))throw Error('PROCESO_NO_VERIFICADO');
 return t<=creado+2000; // Un PID creado después pertenece a otra ejecución.
}
function consultarProceso(pid){
 if(!Number.isInteger(pid)||pid<=0||pid>2147483647)throw Error('PID_NO_VALIDO');
 if(process.platform!=='win32')throw Error('COMPROBACION_REQUIERE_WINDOWS');
 const exe=path.join(process.env.SystemRoot,'System32','WindowsPowerShell','v1.0','powershell.exe');
 const cmd='$p=Get-Process -Id '+pid+' -ErrorAction SilentlyContinue; if($null -eq $p){ @{existe=$false}|ConvertTo-Json -Compress } else { try { @{existe=$true;creacionUTC=$p.StartTime.ToUniversalTime().ToString("o")}|ConvertTo-Json -Compress } catch { @{existe=$true;creacionUTC=$null}|ConvertTo-Json -Compress } }';
 return new Promise((resolve,reject)=>execFile(exe,['-NoProfile','-NonInteractive','-Command',cmd],{timeout:10000,windowsHide:true},(e,out)=>{if(e)return reject(Error('PROCESO_NO_VERIFICADO'));try{resolve(JSON.parse(out.replace(/^\uFEFF/,'')));}catch{reject(Error('PROCESO_NO_VERIFICADO'));}}));
}
async function comprobarHistorial(repo,state){
 if(!state||state.version!==1||!Number.isInteger(state.intentos)||state.intentos<0||state.intentos>6)throw Error('ESTADO_ANTERIOR_NO_VALIDO');
 const conservados=validarConservados(state.trabajos);
 for(const [id,r] of Object.entries(conservados)){
  const text=await repo.readActual(r.informe),publico=JSON.parse(text);
  if(publico.idTrabajo!==id||publico.sha256Tarea!==r.sha256||publico.estado!=='COMPLETADO'||publico.alcance!=='PREPARACION_LOCAL')throw Error('INFORME_ANTERIOR_NO_COINCIDE');
  if(state.trabajos[id].contenido&&state.trabajos[id].contenido!==text)throw Error('CONTENIDO_ANTERIOR_DISTINTO');
 }
 return conservados;
}
async function main(){
 if(process.argv.length!==3)throw Error('FALTA_CONFIG_PRIVADA');
 const configFile=path.resolve(process.argv[2]),cfg=configValida(leer(configFile));
 const control=path.join(path.dirname(configFile),'supervisor-v3');fs.mkdirSync(control,{recursive:true});
 const registroFile=path.join(control,'registro.json');
 // No se retira automáticamente un lock del supervisor si hubo un corte.
 const release=bloqueo(control);let nuevaDir,realDir,conservar=false;
 const guardar=r=>{const temp=registroFile+'.tmp-'+crypto.randomUUID();fs.writeFileSync(temp,JSON.stringify(r,null,2)+'\n');fs.renameSync(temp,registroFile);};
 try{
  const repo=new GitRepo(path.join(control,'repo.git'),cfg.gitExe||'git');await repo.init();const cola=await repo.queue();
  if(cola.version!==1||cola.repositorio!=='NewDevelop20/Clinica-Innovae'||cola.rama!=='coord/innovae-staging'||!Array.isArray(cola.trabajos)||cola.trabajos.length)throw Error('COLA_NO_VACIA_REVISAR');
  const publico=JSON.parse(await repo.readActual(PUBLICO));
  if(publico.alcance!=='PREPARACION_LOCAL'||publico.maxTrabajos!==6||!Number.isFinite(Date.parse(publico.vence)))throw Error('ACUSE_ANTERIOR_NO_VALIDO');
  let anterior;
  if(fs.existsSync(registroFile))anterior=leer(registroFile).actual;
  else{const m=leer(path.join(cfg.estadoDir,'arranque-terminal.json'));anterior={root:cfg.estadoDir,dir:m.dir,sesion:m.sesion};}
  if(!anterior||!path.isAbsolute(anterior.dir)||!dentro(fs.realpathSync(cfg.estadoDir),fs.realpathSync(anterior.dir))||anterior.sesion!==publico.sesion)throw Error('REFERENCIA_ANTERIOR_NO_VERIFICADA');
  const state=leer(path.join(anterior.dir,'estado.json'));
  const lock=path.join(anterior.dir,'coordinador.lock');let vivo=false,pid,creado;
  if(fs.existsSync(lock)){const r=leer(lock);pid=r.pid;creado=fs.statSync(lock).mtimeMs;vivo=procesoOriginal(await consultarProceso(pid),creado);}
  if(vivo&&Date.now()<Date.parse(publico.vence)&&['ESCUCHANDO','TRABAJANDO'].includes(publico.estado)){console.log('COORDINADOR_YA_ACTIVO');return;}
  const historial=await comprobarHistorial(repo,state);
  if(vivo){
   if(Date.now()<Date.parse(publico.vence))throw Error('SESION_VIGENTE_REQUIERE_REVISION');
   fs.writeFileSync(path.join(anterior.dir,'DETENER'),'Renovacion tras vencimiento y trabajos concluidos.\n');
   console.log('Solicitando parada del coordinador anterior vencido...');
   const limite=Date.now()+30000;while(vivo&&Date.now()<limite){await new Promise(r=>setTimeout(r,1000));vivo=procesoOriginal(await consultarProceso(pid),creado);}
   if(vivo)throw Error('PARADA_ANTERIOR_NO_CONFIRMADA');
  }
  if(Date.now()<Date.parse(publico.vence))throw Error('SESION_NO_VENCIDA_REVISAR');
  // Nuevo presupuesto por arranque explícito del usuario; historial concluido conservado.
  nuevaDir=path.join(control,'sesiones','sesion-'+crypto.randomUUID());fs.mkdirSync(nuevaDir,{recursive:true});
  const nueva={...cfg,estadoDir:nuevaDir,controlesVerificados:false,trabajosConservados:historial};const file=path.join(nuevaDir,'config-base.local.json');fs.writeFileSync(file,JSON.stringify(nueva,null,2)+'\n');
  let registro={version:1,estado:'PREPARANDO',actual:{root:nuevaDir,pid:process.pid}};guardar(registro);
  const args=process.argv;process.argv=[process.execPath,path.join(__dirname,'arrancar-terminal.cjs'),file];
  try{await arrancar({onPreparado(m){realDir=m.dir;registro.actual={root:nuevaDir,dir:m.dir,sesion:m.sesion,informe:m.informe,pid:process.pid};registro.estado='PREPARADA';guardar(registro);},onEstado(a){registro.estado=a.estado;registro.fechaUTC=new Date().toISOString();guardar(registro);}});}
  finally{process.argv=args;}
 }finally{
  if((realDir&&fs.existsSync(path.join(realDir,'coordinador.lock')))||(nuevaDir&&fs.existsSync(path.join(nuevaDir,'coordinador.lock'))))conservar=true;
  if(conservar)console.error('LOCK_SUPERVISOR_CONSERVADO_REVISAR');else release();
 }
}
if(require.main===module)main().catch(e=>{console.error(/^[A-Z_]+$/.test(e.message)?e.message:'RENOVACION_NO_COMPLETADA_REVISAR_EVIDENCIA');process.exitCode=1;});
module.exports={procesoOriginal,comprobarHistorial,dentro};
