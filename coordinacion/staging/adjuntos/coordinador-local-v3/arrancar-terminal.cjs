'use strict';
// Entrada para la consola normal del usuario. No reconstruye HOME ni sesiones.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto'),{spawn}=require('node:child_process');
const {bloqueo}=require('./coordinador.cjs');
const {GitRepo,ejecutar}=require('./adaptadores.cjs');
function controles(text){
 const limpio=text.replace(/\x1b\[[0-9;]*m/g,'');
 const sandbox=limpio.match(/^sandbox:\s*([^\r\n]+)/m)?.[1]?.trim();
 const aprobacion=limpio.match(/^approval:\s*([^\r\n]+)/m)?.[1]?.trim();
 if(!sandbox||!/^workspace-write\b/.test(sandbox)||!['never','on-request','untrusted','on-failure'].includes(aprobacion))throw Error('CONTROLES_NO_IDENTIFICADOS');
 // never heredado deniega escalaciones; no se configura ni se concede acceso total.
 return {sandbox:'workspace-write',aprobacion};
}
function configValida(c){
 if(c.version!==1||c.alcance!=='PREPARACION_LOCAL'||!path.isAbsolute(c.estadoDir)||!path.isAbsolute(c.codexExe)||!fs.existsSync(c.codexExe))throw Error('CONFIG_PRIVADA_NO_VALIDA');
 return c;
}
function estadoSinTrabajos(dir){
 const file=path.join(dir,'estado.json');if(!fs.existsSync(file))return;
 const s=JSON.parse(fs.readFileSync(file,'utf8'));
 if(s.version!==1||s.intentos!==0||!s.trabajos||Object.keys(s.trabajos).length)throw Error('ESTADO_PREVIO_REQUIERE_REVISION');
}
function demo(exe,dir){
 return new Promise((resolve,reject)=>{
  const result=path.join(dir,'resultado.json');
  const c=spawn(exe,['exec','--sandbox','workspace-write','--skip-git-repo-check','-C',dir,'--output-last-message',result,'-'],{cwd:dir,shell:false,windowsHide:true,stdio:['pipe','pipe','pipe']});
  const out=[],err=[];let total=0;
  const timer=setTimeout(()=>{c.kill();reject(Error('PREFLIGHT_TIMEOUT_REVISAR_PROCESO'));},60000);
  function collect(dest,b){total+=b.length;if(total>4000000){c.kill();reject(Error('PREFLIGHT_SALIDA_EXCESIVA'));}else dest.push(b);}
  c.stdout.on('data',b=>collect(out,b));c.stderr.on('data',b=>collect(err,b));c.stdin.on('error',()=>{});
  c.on('error',()=>{clearTimeout(timer);reject(Error('PREFLIGHT_NO_INICIADO'));});
  c.on('close',code=>{
   clearTimeout(timer);fs.writeFileSync(path.join(dir,'stdout-privado.log'),Buffer.concat(out));fs.writeFileSync(path.join(dir,'stderr-privado.log'),Buffer.concat(err));
   try{if(code!==0)throw Error('PREFLIGHT_CLI_FALLIDO');const r=JSON.parse(fs.readFileSync(result,'utf8'));if(r.tipo!=='DEMO_COORDINADOR_LOCAL'||r.ok!==true)throw Error('PREFLIGHT_RESULTADO_NO_VALIDO');resolve(controles(Buffer.concat(err).toString('utf8')+'\n'+Buffer.concat(out).toString('utf8')));}catch(e){reject(e);}
  });
  c.stdin.end('Comprobacion autorizada. No uses herramientas, red ni archivos. Devuelve unicamente {"tipo":"DEMO_COORDINADOR_LOCAL","ok":true}.');
 });
}
async function main(opciones={}){
 if(process.argv.length!==3)throw Error('FALTA_CONFIG_PRIVADA');
 const cfg=configValida(JSON.parse(fs.readFileSync(path.resolve(process.argv[2]),'utf8')));
 if(!fs.existsSync(os.homedir()))throw Error('PERFIL_NO_LOCALIZABLE');
 const version=await ejecutar(cfg.codexExe,['--version']);if(!/^codex-cli 0\.179\.0\s*$/.test(version))throw Error('VERSION_CLI_REQUIERE_REVISION');
 fs.mkdirSync(cfg.estadoDir,{recursive:true});
 const release=bloqueo(cfg.estadoDir);let dir,conservarLock=false;
 try{
  estadoSinTrabajos(cfg.estadoDir);
  if(fs.existsSync(path.join(cfg.estadoDir,'DETENER')))throw Error('PARADA_PREVIA_REQUIERE_REVISION');
  const marker=path.join(cfg.estadoDir,'arranque-terminal.json');
  const sesion=crypto.randomUUID();dir=path.join(cfg.estadoDir,'sesion-terminal-'+sesion);
  const fd=fs.openSync(marker,'wx');try{fs.writeFileSync(fd,JSON.stringify({version:1,sesion,estado:'PREPARANDO',dir}));fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
  fs.mkdirSync(dir);const preflight=path.join(dir,'preflight-nativo');fs.mkdirSync(preflight);
  console.log('Comprobando Codex y sus controles desde esta consola...');
  let control;try{control=await demo(cfg.codexExe,preflight);}catch(e){if(e.message==='PREFLIGHT_TIMEOUT_REVISAR_PROCESO'||e.message==='PREFLIGHT_SALIDA_EXCESIVA')conservarLock=true;throw e;}
  const repo=new GitRepo(path.join(dir,'repo.git'),cfg.gitExe||'git');await repo.init();const cola=await repo.queue();
  if(cola.version!==1||cola.repositorio!=='NewDevelop20/Clinica-Innovae'||cola.rama!=='coord/innovae-staging'||!Array.isArray(cola.trabajos)||cola.trabajos.length)throw Error('COLA_INICIAL_NO_VACIA');
  const informe={version:1,tipo:'PREFLIGHT_NATIVO_COORDINADOR',sesion,fechaUTC:new Date().toISOString(),demoCodexValida:true,controles:control,gitLecturaCorrecta:true,alcance:'PREPARACION_LOCAL',maxHoras:8,maxTrabajos:6,watcherIniciado:false};
  const existentes=(await repo.cmd(['ls-tree','-r','--name-only',repo.ref,'--','coordinacion/staging'])).split(/\r?\n/);
  const file=Array.from({length:100},(_,i)=>'coordinacion/staging/INFORME-'+(900+i)+'.md').find(f=>!existentes.includes(f));if(!file)throw Error('SIN_NUMERO_PREFLIGHT');
  const body=JSON.stringify(informe,null,2)+'\n';
  try{await repo.publish(file,body);if(await repo.readActual(file)!==body)throw Error('LECTURA_DISTINTA');}catch{throw Error('PUBLICACION_PREFLIGHT_NO_VERIFICADA');}
  const conservados=validarConservados(cfg.trabajosConservados||{});
  fs.writeFileSync(path.join(dir,'estado.json'),JSON.stringify({version:1,inicio:Date.now(),intentos:0,trabajos:conservados},null,2)+'\n');
  const nueva={...cfg,estadoDir:dir,controlesVerificados:true};delete nueva.trabajosConservados;const config=path.join(dir,'config.local.json');fs.writeFileSync(config,JSON.stringify(nueva,null,2)+'\n');
  if(opciones.onPreparado)opciones.onPreparado({dir,config,sesion,informe:file});
  const heartbeat=GitRepo.prototype.heartbeat;
  GitRepo.prototype.heartbeat=async function(value){await heartbeat.call(this,{...value,sesion,informeArranque:file});if(opciones.onEstado)opciones.onEstado({...value,sesion,informeArranque:file});console.log(value.estado==='ESCUCHANDO'?'COORDINADOR_ESCUCHANDO':'COORDINADOR_'+value.estado);};
  // El arrancador conserva sus guardas y repite el preflight antes de escuchar.
  const args=process.argv;process.argv=[process.execPath,path.join(__dirname,'arrancar.cjs'),config];
  try{await require('./arrancar.cjs').main();}finally{process.argv=args;GitRepo.prototype.heartbeat=heartbeat;}
 }finally{
  if(dir&&fs.existsSync(path.join(dir,'coordinador.lock')))conservarLock=true;
  if(!conservarLock)release();else console.error('LOCK_CONSERVADO_REQUIERE_REVISION');
 }
}
if(require.main===module)main().catch(e=>{const codigo=/^[A-Z_]+$/.test(e.message)?e.message:'ARRANQUE_NO_COMPLETADO_REVISAR_EVIDENCIA';console.error(codigo);process.exitCode=1;});
function validarConservados(obj){
 if(!obj||typeof obj!=='object'||Array.isArray(obj)||Object.keys(obj).length>1000)throw Error('HISTORIAL_NO_VALIDO');
 const out={};for(const [id,r] of Object.entries(obj)){if(!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(id)||r.estado!=='COMPLETADO'||r.publicado!==true||!/^coordinacion\/staging\/INFORME-[0-9]{3}\.md$/.test(r.informe||'')||!/^[a-f0-9]{64}$/.test(r.sha256||''))throw Error('HISTORIAL_NO_CONCLUIDO');out[id]={estado:'COMPLETADO',publicado:true,informe:r.informe,sha256:r.sha256};}return out;
}
module.exports={main,controles,configValida,estadoSinTrabajos,validarConservados};
