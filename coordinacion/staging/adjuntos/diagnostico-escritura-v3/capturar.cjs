'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto');
const v1=require('../diagnostico-escritura-v1/capturar.cjs');
const {tipoServidor}=require('../diagnostico-escritura-v2/capturar.cjs');
const {GitRepo}=require('../coordinador-local-v3/adaptadores.cjs');
const INFORME='coordinacion/staging/INFORME-032.md';
const APIS=['mkdtempSync','mkdtemp','mkdirSync','mkdir','writeFileSync','writeFile','readFileSync','readFile','openSync','open','renameSync','rename','chdir'];
function clasificar(ruta,job,raiz,temp){
 if(typeof ruta!=='string')return 'NO_IDENTIFICADA';
 const c=v1.claseRuta(ruta,job,raiz),p=/^[A-Za-z]:[\\/]/.test(job)?path.win32:path;
 if(c==='FUERA_RAIZ'&&temp&&p.isAbsolute(ruta)&&v1.dentro(temp,ruta,p))return 'TEMP_CONSOLA';return c;
}
function observarSalida(value,job,raiz,temp){
 const operaciones=new Set(),rutas=[];let limite=false;
 const add=(origen,ruta)=>{if(rutas.length>=20){limite=true;return;}const c=clasificar(ruta,job,raiz,temp);if(!rutas.some(r=>r.origen===origen&&r.clase===c))rutas.push({origen,clase:c});};
 function texto(s,n){
  if(s.length>1048576){limite=true;s=s.slice(0,1048576);}
  if(n<8&&/^\s*[\[{]/.test(s)){try{visitar(JSON.parse(s),n+1);}catch{}}
  // La operación se reconoce en la salida real, no en el código enviado.
  for(const api of APIS)if(new RegExp('\\b'+api+'\\b').test(s))operaciones.add(api);
  const rx=/\b(mkdtempSync|mkdtemp|mkdirSync|mkdir|writeFileSync|writeFile|readFileSync|readFile|openSync|open|renameSync|rename|chdir)\s+['"]([^'"\r\n]+)['"]/g;
  for(const m of s.matchAll(rx)){operaciones.add(m[1]);add('RUTA_EN_ERROR_DE_OPERACION',m[2]);}
 }
 function visitar(v,n=0){
  if(n>8){limite=true;return;}if(v==null)return;
  if(typeof v==='string'){texto(v,n);return;}
  if(Array.isArray(v)){for(const x of v.slice(0,30))visitar(x,n+1);if(v.length>30)limite=true;return;}
  if(typeof v!=='object')return;
  if(typeof v.syscall==='string'&&APIS.includes(v.syscall))operaciones.add(v.syscall);
  for(const k of ['path','dest','directory','filePath'])if(typeof v[k]==='string')add('CAMPO_ERROR_'+k.toUpperCase(),v[k]);
  for(const k of ['text','output','aggregated_output','message','error','content','result','structuredContent','code','stack','details'])if(Object.hasOwn(v,k))visitar(v[k],n+1);
 }
 visitar(value);return {operacionesEnSalida:[...operaciones].sort(),rutasEnSalida:rutas,lecturaLimitada:limite};
}
function detallar(jsonl,job,raiz,temp){
 const eventos=[];let omitidos=0;
 for(const line of jsonl.split(/\r?\n/)){
  if(!line.trim())continue;let e;try{e=JSON.parse(line);}catch{continue;}
  if(e.type!=='item.completed')continue;const it=e.item;if(!it||tipoServidor(it.server||it.server_name||it.tool||it.name)!=='NODE_REPL')continue;
  if(eventos.length>=10){omitidos++;continue;}
  let a=it.arguments||it.args||it.input;if(typeof a==='string'){try{a=JSON.parse(a);}catch{a={code:a};}}const code=String(a?.code||a?.script||'');
  const salida=observarSalida([it.result,it.error,it.output],job,raiz,temp);
  eventos.push({servidor:'NODE_REPL',apisDeclaradas:APIS.filter(api=>new RegExp('\\b'+api+'\\b').test(code)),usaOsTmpdir:/\btmpdir\s*\(/.test(code),usaNodeReplTmp:/\bnodeRepl\.tmp(?:Dir|dir)\b/.test(code),usaProcessCwd:/\bprocess\.cwd\s*\(/.test(code),usaNodeReplCwd:/\bnodeRepl\.cwd\b/.test(code),...salida});
 }
 return {eventos,eventosOmitidos:omitidos,causa:'NO_DETERMINADA_AUTOMATICAMENTE'};
}
async function main(){
 if(process.argv.length!==3)throw Error('FALTA_RAIZ');const raiz=path.resolve(process.argv[2]),c=v1.capturar(raiz);
 const detalle=detallar(v1.leer(raiz,path.join(c.jobDir,'salida-privada.jsonl'),8388608),c.jobDir,raiz,os.tmpdir());
 const cfgDir=path.join(raiz,'.local-coordinador-010'),dir=path.join(cfgDir,'diagnostico-operacion-'+crypto.randomUUID());fs.mkdirSync(dir);
 const repo=new GitRepo(path.join(dir,'repo.git'),c.cfg.gitExe||'git');await repo.init();await repo.fetch();
 const acuse=JSON.parse(await repo.readActual('coordinacion/staging/COORDINADOR-LOCAL-ESTADO.json')),bloqueado=await repo.readActual('coordinacion/staging/INFORME-026.md'),previo=JSON.parse(await repo.readActual('coordinacion/staging/INFORME-031.md'));
 if(acuse.estado!=='DETENIDO'||acuse.trabajos!==6||acuse.sesion!==c.sesion||(c.contenido&&bloqueado!==c.contenido)||previo.tipo!=='METADATOS_ESCRITURA_LOCAL'||!previo.datos.eventos.some(x=>x.servidor==='NODE_REPL'&&x.codigos.includes('EPERM')))throw Error('EVIDENCIA_PUBLICA_NO_COINCIDE');
 if((await repo.cmd(['ls-tree','--name-only',repo.ref,'--',INFORME])).trim()){console.log('OPERACION_ESCRITURA_YA_PUBLICADA');return;}
 const marker=path.join(cfgDir,'diagnostico-escritura-v3.json'),fd=fs.openSync(marker,'wx');try{fs.writeFileSync(fd,JSON.stringify({version:1,estado:'RECLAMADO',dir}));fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
 const body=JSON.stringify({version:3,tipo:'OPERACION_ESCRITURA_LOCAL',fechaUTC:new Date().toISOString(),encargoBloqueadoConservado:true,coordinadorReiniciado:false,pruebaDenegadaRepetida:false,operacionesGoogle:0,cambiosPermisos:0,tempSoloComparadoSinLeerNiEscribir:true,datos:detalle},null,2)+'\n';
 try{await repo.publish(INFORME,body);if(await repo.readActual(INFORME)!==body)throw Error('LECTURA_PUBLICA_DISTINTA');console.log('OPERACION_ESCRITURA_PUBLICADA');}catch{throw Error('PUBLICACION_INCIERTA_CONSERVAR_MARCADOR');}
}
if(require.main===module)main().catch(e=>{console.error(/^[A-Z_]+$/.test(e.message)?e.message:'LECTURA_OPERACION_NO_COMPLETADA_REVISAR');process.exitCode=1;});
module.exports={clasificar,observarSalida,detallar};
