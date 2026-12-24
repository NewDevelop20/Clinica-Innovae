'use strict';
// Una descarga Google de solo lectura al proyecto ya identificado; nunca push/run/deploy/login.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),{execFile}=require('node:child_process');
const {GitRepo}=require('./coordinador-local-v2/adaptadores.cjs');
const INFORME='coordinacion/staging/INFORME-021.md';
function dentro(base,file){const r=path.relative(base,file);return r===''||(!r.startsWith('..'+path.sep)&&r!=='..'&&!path.isAbsolute(r));}
function ficheroSeguro(base,file){const s=fs.lstatSync(file);if(!s.isFile()||s.isSymbolicLink()||!dentro(fs.realpathSync(base),fs.realpathSync(file)))throw Error('ARCHIVO_LOCAL_NO_ADMITIDO');return file;}
function leerJson(base,file){ficheroSeguro(base,file);return JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));}
function descubrir(raiz){
 if(!path.isAbsolute(raiz))throw Error('RAIZ_ABSOLUTA_REQUERIDA');
 const referencia=path.join(raiz,'.local-tarea-009','fresca'),meta=leerJson(raiz,path.join(referencia,'.clasp.json'));
 if(typeof meta.scriptId!=='string'||!/^[A-Za-z0-9_-]{20,}$/.test(meta.scriptId))throw Error('REFERENCIA_STAGING_NO_VALIDA');
 const otra=path.join(raiz,'.local-tarea-008','fresca','.clasp.json');if(fs.existsSync(otra)&&leerJson(raiz,otra).scriptId!==meta.scriptId)throw Error('IDENTIDADES_LOCALES_DISTINTAS');
 const auth=[],bins=[];let entradas=0,limitada=false;
 function paquete(file){try{const p=leerJson(raiz,file);if(p.name!=='@google/clasp'||p.version!=='3.4.1')return;const bin=typeof p.bin==='string'?p.bin:p.bin?.clasp;if(typeof bin!=='string')return;const base=path.dirname(file),dest=path.resolve(base,bin);if(!dentro(base,dest))throw Error('BIN_FUERA_PAQUETE');ficheroSeguro(raiz,dest);bins.push(dest);}catch(e){if(e.message==='BIN_FUERA_PAQUETE')throw e;}}
 function scan(dir,prof){
  if(prof>8){limitada=true;return;}
  const paqueteLocal=path.join(dir,'node_modules','@google','clasp','package.json');if(fs.existsSync(paqueteLocal))paquete(paqueteLocal);
  for(const e of fs.readdirSync(dir,{withFileTypes:true})){
   if(++entradas>20000){limitada=true;return;}
   const file=path.join(dir,e.name);if(e.isSymbolicLink())continue;
   if(e.isDirectory()){if(!/^(?:\.git|\.codex|assets|node_modules|Coordinador-.*)$/i.test(e.name))scan(file,prof+1);continue;}
   // Solo nombres/rutas de autenticación existente. Nunca se lee su contenido.
   if(e.isFile()&&/\.json$/i.test(e.name)&&(/clasprc/i.test(e.name)||/clasp.*auth|auth.*clasp/i.test(e.name)||/^auth\.json$/i.test(e.name))){ficheroSeguro(raiz,file);auth.push(file);}
  }
 }
 scan(raiz,0);if(limitada)throw Error('INVENTARIO_LIMITADO_REQUIERE_REVISION');
 const unicos=a=>[...new Set(a.map(x=>fs.realpathSync(x)))];const a=unicos(auth),b=unicos(bins);
 if(a.length!==1)throw Error(a.length?'AUTENTICACION_LOCAL_AMBIGUA':'AUTENTICACION_LOCAL_NO_LOCALIZADA');
 if(b.length!==1)throw Error(b.length?'CLASP_LOCAL_AMBIGUO':'CLASP_LOCAL_NO_LOCALIZADO');
 return {scriptId:meta.scriptId,authFile:a[0],claspJs:b[0],referencia};
}
function modulo(dir){const files=fs.readdirSync(dir).filter(n=>/\.(?:js|gs)$/i.test(n));if(files.length!==1)throw Error('MODULOS_NO_ESPERADOS');return fs.readFileSync(path.join(dir,files[0]));}
function comparar(raiz,contexto,fresca){
 const meta=leerJson(fresca,path.join(fresca,'.clasp.json'));if(meta.scriptId!==contexto.scriptId)throw Error('PROYECTO_DISTINTO');
 const anterior=modulo(contexto.referencia),actual=modulo(fresca);
 const paquete=JSON.parse(fs.readFileSync(path.join(__dirname,'TAREA-008-runtime-cloud-v2.json'),'utf8'));
 const candidato=Buffer.from(paquete.archivos['Code.gs'].contenido,'utf8');const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
 if(sha(candidato)!==paquete.sha256Code||paquete.sha256Code!=='1f4be6df0f3f5843b5cfcbc63b00531251aaf4c3cc8fa6b1a697a54924ef43e6')throw Error('CANDIDATA_V2_CAMBIADA');
 return {identidadCoincide:true,unModulo:true,fuenteCoincideAnterior:actual.equals(anterior),fuenteCoincideV2:actual.equals(candidato),manifiestoCoincideAnterior:fs.readFileSync(path.join(fresca,'appsscript.json')).equals(fs.readFileSync(path.join(contexto.referencia,'appsscript.json')))};
}
function descargar(c,dir){
 return new Promise((resolve,reject)=>{
  const args=[c.claspJs,'-A',c.authFile,'clone',c.scriptId];
  execFile(process.execPath,args,{cwd:dir,env:process.env,timeout:90000,maxBuffer:4000000,windowsHide:true},(error,stdout,stderr)=>{
   fs.writeFileSync(path.join(dir,'stdout-privado.log'),stdout||'');fs.writeFileSync(path.join(dir,'stderr-privado.log'),stderr||'');if(error)reject(error);else resolve();
  });
 });
}
async function main(){
 if(process.argv.length!==3)throw Error('FALTA_RAIZ');const raiz=process.argv[2];
 const c=descubrir(raiz),cfg=leerJson(raiz,path.join(raiz,'.local-coordinador-010','config.local.json'));
 if(cfg.version!==1||cfg.alcance!=='PREPARACION_LOCAL'||!path.isAbsolute(cfg.estadoDir))throw Error('CONFIG_PRIVADA_NO_VALIDA');
 const dir=path.join(cfg.estadoDir,'lectura-staging-'+crypto.randomUUID());fs.mkdirSync(dir,{recursive:true});
 const repo=new GitRepo(path.join(dir,'repo.git'),cfg.gitExe||'git');await repo.init();await repo.fetch();
 if((await repo.cmd(['ls-tree','--name-only',repo.ref,'--',INFORME])).trim()){console.log('LECTURA_YA_INFORMADA');return;}
 const marker=path.join(cfg.estadoDir,'lectura-staging-intento.json');const fd=fs.openSync(marker,'wx');try{fs.writeFileSync(fd,JSON.stringify({version:1,estado:'RECLAMADA',dir}));fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
 const fresca=path.join(dir,'fresca');fs.mkdirSync(fresca);
 const r={version:1,tipo:'LECTURA_NATIVA_STAGING',fechaUTC:new Date().toISOString(),intentosDescarga:1,lecturaCompletada:false,pushesAppsScript:0,funcionesEjecutadas:0,calendariosModificados:0,intentosCorreo:0};
 try{await descargar(c,fresca);r.lecturaCompletada=true;r.comparacion=comparar(raiz,c,fresca);r.estado='VERIFICADA';}
 catch(e){r.estado='REQUIERE_REVISION';const conocidos=['EACCES','EPERM','ENOTFOUND','ECONNRESET','ETIMEDOUT','ECONNREFUSED'];r.codigoSistema=conocidos.includes(e.code)?e.code:'NO_DETERMINADO';fs.writeFileSync(path.join(dir,'error-privado.log'),String(e.stack||'ERROR'));}
 const body=JSON.stringify(r,null,2)+'\n';try{await repo.publish(INFORME,body);if(await repo.readActual(INFORME)!==body)throw Error('DISTINTO');}catch{throw Error('PUBLICACION_LECTURA_PENDIENTE_REVISION');}
 console.log('LECTURA_STAGING_INFORMADA');
}
if(require.main===module)main().catch(e=>{console.error(/^[A-Z_]+$/.test(e.message)?e.message:'LECTURA_NO_INICIADA_REVISAR_EVIDENCIA');process.exitCode=1;});
module.exports={descubrir,comparar,dentro,modulo};
