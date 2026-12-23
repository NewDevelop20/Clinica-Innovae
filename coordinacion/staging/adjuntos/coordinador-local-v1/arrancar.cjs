'use strict';
const fs=require('node:fs'),path=require('node:path');
const {Coordinador}=require('./coordinador.cjs');const {GitRepo,CodexRunner,ejecutar}=require('./adaptadores.cjs');
async function main(){
 const configFile=process.argv[2];if(!configFile)throw Error('FALTA_CONFIG_PRIVADA');
 const cfg=JSON.parse(fs.readFileSync(path.resolve(configFile),'utf8'));
 if(cfg.version!==1||!path.isAbsolute(cfg.estadoDir)||!path.isAbsolute(cfg.codexExe)||cfg.alcance!=='PREPARACION_LOCAL'||cfg.controlesVerificados!==true)throw Error('CONFIG_Y_CONTROLES_NO_VERIFICADOS');
 const stateDir=path.resolve(cfg.estadoDir);fs.mkdirSync(stateDir,{recursive:true});
 const repo=new GitRepo(path.join(stateDir,'repo.git'),cfg.gitExe||'git');
 const runner=new CodexRunner(cfg.codexExe);const coord=new Coordinador({dir:stateDir,repo,runner,timeoutMs:30*60000});
 coord.start(); // También protege el preflight contra otra instancia.
 try{
 if(coord.limitado())throw Error('LIMITE_ALCANZADO');
 // No crear HOME/CODEX_HOME, copiar sesiones ni alterar configuración para arrancar.
 const preflight=path.join(stateDir,'preflight-'+Date.now());fs.mkdirSync(preflight);
 const exeVersion=await ejecutar(cfg.codexExe,['--version']);if(!/^codex-cli 0\.179\.0\s*$/.test(exeVersion))throw Error('CLI_REQUIERE_REVISION');
 let demo;
 try{
  demo=await ejecutar(cfg.codexExe,['exec','--sandbox','workspace-write','--skip-git-repo-check','--json','-C',preflight,'--output-last-message',path.join(preflight,'resultado.json'),'-'],{cwd:preflight,timeout:60000,input:'Comprobación de inicio autorizada. No uses herramientas, red ni archivos. Devuelve únicamente {"tipo":"DEMO_COORDINADOR_LOCAL","ok":true}. Si requieres intervención, detente.'});
  fs.writeFileSync(path.join(preflight,'salida-privada.jsonl'),demo);
 }catch(e){if(e.salidaPrivada)fs.writeFileSync(path.join(preflight,'error-privado.log'),e.salidaPrivada);throw Error('PREFLIGHT_CODEX_FALLIDO');}
 const r=JSON.parse(fs.readFileSync(path.join(preflight,'resultado.json'),'utf8'));if(r.tipo!=='DEMO_COORDINADOR_LOCAL'||r.ok!==true)throw Error('PREFLIGHT_NO_VALIDADO');
 await repo.init();
 const timer=setInterval(()=>{if(fs.existsSync(path.join(stateDir,'DETENER')))coord.solicitarParada();},1000);
 const stop=()=>coord.solicitarParada();process.on('SIGINT',stop);process.on('SIGTERM',stop);
 try{await coord.run();}finally{clearInterval(timer);process.removeListener('SIGINT',stop);process.removeListener('SIGTERM',stop);}
 }finally{if(coord.activo)coord.stop();}
}
if(require.main===module)main().catch(()=>{process.stderr.write('COORDINADOR_NO_OPERATIVO: revisar evidencia privada y controles; no se amplían permisos.\n');process.exitCode=1;});
module.exports={main};
