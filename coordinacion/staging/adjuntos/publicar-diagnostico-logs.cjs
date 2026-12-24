'use strict';
// Lector sin red + publicación separada de su resumen sanitizado en la rama aprobada.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {revisar}=require('./diagnostico-logs-local.cjs');
const {GitRepo}=require('./coordinador-local-v2/adaptadores.cjs');
const INFORME='coordinacion/staging/INFORME-020.md';
async function publicar(repo,datos){
 const body=JSON.stringify({version:1,tipo:'CAPTURA_DIAGNOSTICO_LOCAL',fechaUTC:new Date().toISOString(),operacionesGoogle:0,pushesAppsScript:0,datos},null,2)+'\n';
 await repo.publish(INFORME,body);
 if(await repo.readActual(INFORME)!==body)throw Error('PUBLICACION_NO_VERIFICADA');
 return 'DIAGNOSTICO_PUBLICADO';
}
async function main(){
 if(process.argv.length!==3||!path.isAbsolute(process.argv[2]))throw Error('RAIZ_ABSOLUTA_REQUERIDA');
 const raiz=process.argv[2],cfg=JSON.parse(fs.readFileSync(path.join(raiz,'.local-coordinador-010','config.local.json'),'utf8'));
 if(cfg.version!==1||cfg.alcance!=='PREPARACION_LOCAL'||!path.isAbsolute(cfg.estadoDir))throw Error('CONFIG_NO_VALIDA');
 // No se usa ni modifica el lock del watcher activo. Esta publicación tiene carpeta propia.
 const dir=path.join(cfg.estadoDir,'diagnostico-logs-'+crypto.randomUUID());fs.mkdirSync(dir,{recursive:true});
 const repo=new GitRepo(path.join(dir,'repo.git'),cfg.gitExe||'git');await repo.init();await repo.fetch();
 const existe=(await repo.cmd(['ls-tree','--name-only',repo.ref,'--',INFORME])).trim();
 if(existe){console.log('DIAGNOSTICO_YA_PUBLICADO');return;}
 const marker=path.join(cfg.estadoDir,'diagnostico-logs-publicacion.json');
 const fd=fs.openSync(marker,'wx');try{fs.writeFileSync(fd,JSON.stringify({version:1,estado:'RECLAMADO',dir}));fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
 try{const resultado=await publicar(repo,revisar(raiz));console.log(resultado);}
 catch(e){fs.writeFileSync(path.join(dir,'error-privado.log'),String(e.salidaPrivada||e.stack||'ERROR'));throw Error('PUBLICACION_DIAGNOSTICO_PENDIENTE_REVISION');}
}
if(require.main===module)main().catch(e=>{console.error(/^[A-Z_]+$/.test(e.message)?e.message:'DIAGNOSTICO_NO_COMPLETADO_REVISAR_EVIDENCIA');process.exitCode=1;});
module.exports={publicar,INFORME};
