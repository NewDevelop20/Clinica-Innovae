'use strict';
// Amplía solo metadatos de los mismos dos registros; no ejecuta su contenido.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const v1=require('../diagnostico-escritura-v1/capturar.cjs');
const {GitRepo}=require('../coordinador-local-v3/adaptadores.cjs');
const INFORME='coordinacion/staging/INFORME-031.md';
const TIPOS=['command_execution','mcp_tool_call','tool_call','file_change','error'];
const CAMPOS=['code','script','cmd','command','path','directory','dir','target','filePath','cwd','workdir','input'];
function tipoServidor(s){
 const t=String(s||'').toLowerCase();
 for(const [rx,id] of [[/cua.*repl/,'CUA_REPL'],[/node.*repl/,'NODE_REPL'],[/filesystem|file_system/,'FILESYSTEM'],[/functions/,'FUNCTIONS'],[/powershell/,'POWERSHELL'],[/terminal|shell|exec/,'TERMINAL'],[/codex/,'CODEX']])if(rx.test(t))return id;
 return 'NO_RECONOCIDO';
}
function metodo(s){
 const t=String(s||'').toLowerCase();
 for(const n of ['exec_command','apply_patch','create_directory','write_file','node_repl','execute_code','execute_script','terminal','python','shell','exec','js','run'])if(t===n||t.endsWith('__'+n)||t.endsWith('.'+n))return n.toUpperCase();
 return 'NO_RECONOCIDO';
}
function salida(v,n=0){
 if(n>8||v==null)return '';
 if(typeof v==='string')return v.slice(0,1048576);
 if(Array.isArray(v))return v.slice(0,30).map(x=>salida(x,n+1)).join('\n');
 if(typeof v==='object')return ['text','output','aggregated_output','message','error','content','result','structuredContent','code','stack','details'].filter(k=>Object.hasOwn(v,k)).map(k=>salida(v[k],n+1)).join('\n');
 return '';
}
function literalDirectorio(code){
 const s=String(code||''),m=s.match(/\b(?:mkdirSync|mkdir|create_directory)\s*\(\s*("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/);
 if(!m)return;
 try{if(m[1][0]==='"')return JSON.parse(m[1]);return m[1].slice(1,-1).replace(/\\([\\'])/g,'$1');}catch{return;}
}
function detallar(jsonl,job,raiz){
 const r={eventos:[],eventosOmitidos:0,lineasNoInterpretadas:0,causa:'NO_DETERMINADA'};
 for(const line of jsonl.split(/\r?\n/)){
  if(!line.trim())continue;let e;try{e=JSON.parse(line);}catch{r.lineasNoInterpretadas++;continue;}
  if(e.type!=='item.completed'&&e.type!=='error')continue;
  const it=e.item||e;if(!TIPOS.includes(it.type))continue;
  if(r.eventos.length>=30){r.eventosOmitidos++;continue;}
  let a=it.arguments||it.args||it.input;if(typeof a==='string'){try{a=JSON.parse(a);}catch{a={code:a};}}if(!a||typeof a!=='object')a={};
  const output=salida(it.result)+'\n'+salida(it.error)+'\n'+salida(it.output)+'\n'+(it.type==='command_execution'?String(it.aggregated_output||''):'')+'\n'+(it.type==='error'?salida(it):'');
  const code=String(a.code||a.script||a.cmd||a.command||it.command||'');
  const method=metodo(it.tool||it.name),server=tipoServidor(it.server||it.server_name||it.tool||it.name);
  const errorRuta=output.match(/\b(?:mkdir|open|writefile|rename)\s+['"]([^'"\r\n]+)['"]/i)?.[1];
  const declarada=a.path||a.directory||a.dir||a.target||a.filePath||literalDirectorio(code);
  const flags={mencionaSandbox:/\bsandbox\b/i.test(output),mencionaFueraWorkspace:/outside.*(?:workspace|allowed)|not.*(?:allowed|permitted).*path|writable roots|allowlist/i.test(output),mencionaAprobacion:/\bapproval|elevat|require_escalated\b/i.test(output),mencionaPermisos:/permission|access denied|not permitted|EPERM|EACCES/i.test(output)};
  r.eventos.push({tipo:it.type.toUpperCase(),servidor:server,metodo:method,argumentosReconocidos:CAMPOS.filter(k=>Object.hasOwn(a,k)),otrosArgumentos:Object.keys(a).filter(k=>!CAMPOS.includes(k)).length,usaFSNode:/node:fs|['"]fs(?:\/promises)?['"]|\bfs\.(?:mkdir|write)/i.test(code),declaraCrearDirectorio:/\bmkdir|New-Item|create_directory/i.test(code)||method==='CREATE_DIRECTORY',codigos:['EPERM','EACCES','EROFS','ENOENT','ENOTDIR'].filter(c=>new RegExp('\\b'+c+'\\b').test(output)),destinoError:v1.claseRuta(errorRuta,job,raiz),destinoDeclarado:v1.claseRuta(declarada,job,raiz),directorioDeclarado:v1.claseRuta(it.cwd||it.workdir||a.cwd||a.workdir,job,raiz),...flags});
 }
 return r;
}
async function main(){
 if(process.argv.length!==3)throw Error('FALTA_RAIZ');const raiz=path.resolve(process.argv[2]),c=v1.capturar(raiz);
 const texto=v1.leer(raiz,path.join(c.jobDir,'salida-privada.jsonl'),8388608),detalle=detallar(texto,c.jobDir,raiz);
 const cfgDir=path.join(raiz,'.local-coordinador-010'),dir=path.join(cfgDir,'diagnostico-metadatos-'+crypto.randomUUID());fs.mkdirSync(dir);
 const repo=new GitRepo(path.join(dir,'repo.git'),c.cfg.gitExe||'git');await repo.init();await repo.fetch();
 const acuse=JSON.parse(await repo.readActual('coordinacion/staging/COORDINADOR-LOCAL-ESTADO.json')),bloqueado=await repo.readActual('coordinacion/staging/INFORME-026.md'),anterior=JSON.parse(await repo.readActual('coordinacion/staging/INFORME-030.md'));
 if(acuse.estado!=='DETENIDO'||acuse.trabajos!==6||acuse.sesion!==c.sesion||(c.contenido&&bloqueado!==c.contenido)||anterior.tipo!=='DIAGNOSTICO_ESCRITURA_LOCAL'||anterior.operacionesGoogle!==0)throw Error('EVIDENCIA_PUBLICA_NO_COINCIDE');
 if((await repo.cmd(['ls-tree','--name-only',repo.ref,'--',INFORME])).trim()){console.log('METADATOS_ESCRITURA_YA_PUBLICADOS');return;}
 const marker=path.join(cfgDir,'diagnostico-escritura-v2.json'),fd=fs.openSync(marker,'wx');try{fs.writeFileSync(fd,JSON.stringify({version:1,estado:'RECLAMADO',dir}));fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
 const body=JSON.stringify({version:2,tipo:'METADATOS_ESCRITURA_LOCAL',fechaUTC:new Date().toISOString(),encargoBloqueadoConservado:true,coordinadorReiniciado:false,pruebaDenegadaRepetida:false,operacionesGoogle:0,cambiosPermisos:0,referenciaACL:'INFORME_030_SIN_NUEVA_LECTURA',datos:detalle},null,2)+'\n';
 try{await repo.publish(INFORME,body);if(await repo.readActual(INFORME)!==body)throw Error('LECTURA_PUBLICA_DISTINTA');console.log('METADATOS_ESCRITURA_PUBLICADOS');}catch{throw Error('PUBLICACION_INCIERTA_CONSERVAR_MARCADOR');}
}
if(require.main===module)main().catch(e=>{console.error(/^[A-Z_]+$/.test(e.message)?e.message:'LECTURA_METADATOS_NO_COMPLETADA_REVISAR');process.exitCode=1;});
module.exports={detallar,tipoServidor,metodo,literalDirectorio};
