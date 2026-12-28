'use strict';
// Lee solo los registros del encargo denegado. No ejecuta comandos de esos registros.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {spawnSync}=require('node:child_process');
const {GitRepo}=require('../coordinador-local-v3/adaptadores.cjs');
const JOB='regresion-nodo-local-001',SHA='cdafac42fcc91bed182a01b64b48c25b3c1bb206f0f6ec667518b1920b6b1dec';
const INFORME='coordinacion/staging/INFORME-030.md',ESTADO='coordinacion/staging/COORDINADOR-LOCAL-ESTADO.json';
const TIPOS=['command_execution','mcp_tool_call','tool_call','file_change','error'];
const CODIGOS=['EPERM','EACCES','ENOENT','ENOTDIR','EROFS'];
function dentro(base,file,p=path){const r=p.relative(base,file);return r===''||(!r.startsWith('..'+p.sep)&&r!=='..'&&!p.isAbsolute(r));}
function claseRuta(valor,job,raiz){
 if(typeof valor!=='string')return 'NO_IDENTIFICADA';
 const p=/^[A-Za-z]:[\\/]/.test(job)?path.win32:path;
 if(!p.isAbsolute(valor))return 'RELATIVA';
 if(dentro(job,valor,p))return 'DENTRO_TRABAJO';
 return dentro(raiz,valor,p)?'DENTRO_RAIZ_FUERA_TRABAJO':'FUERA_RAIZ';
}
function textosSalida(v,n=0){
 if(n>8||v==null)return '';
 if(typeof v==='string')return v.slice(0,1048576);
 if(Array.isArray(v))return v.slice(0,30).map(x=>textosSalida(x,n+1)).join('\n');
 if(typeof v==='object')return ['text','output','aggregated_output','message','error','content','result','structuredContent'].filter(k=>Object.hasOwn(v,k)).map(k=>textosSalida(v[k],n+1)).join('\n');
 return '';
}
function herramienta(item){
 if(item.type==='command_execution')return 'TERMINAL';
 if(item.type==='file_change')return 'EDICION_ARCHIVO';
 const raw=String(item.tool||item.name||'').toLowerCase();
 for(const [rx,id] of [[/apply_patch/,'APPLY_PATCH'],[/exec_command/,'EXEC_COMMAND'],[/node.*repl|node_repl/,'NODE_REPL'],[/cua_repl/,'CUA_REPL'],[/(?:^|[_.])exec$/,'EXEC']])if(rx.test(raw))return id;
 return 'OTRA_NO_PUBLICADA';
}
function extraer(jsonl,stderr,job,raiz){
 const r={lineasJSON:0,lineasNoInterpretadas:0,eventosHerramienta:0,errores:[],erroresOmitidos:0,mencionFinalEPERM:false,controles:{sandbox:'NO_IDENTIFICADO',aprobacion:'NO_IDENTIFICADA',versionCLI:'NO_IDENTIFICADA'},causa:'NO_DETERMINADA'};
 const sb=stderr.match(/^sandbox:\s*([^\r\n]+)/m)?.[1]?.trim();
 if(sb&&/^workspace-write\b/.test(sb))r.controles.sandbox='workspace-write';
 else if(sb&&/^read-only\b/.test(sb))r.controles.sandbox='read-only';
 const ap=stderr.match(/^approval:\s*([^\r\n]+)/m)?.[1]?.trim();
 if(['never','on-request','untrusted','on-failure'].includes(ap))r.controles.aprobacion=ap;
 if(/(?:codex-cli|OpenAI Codex)[^\r\n]*\bv?0\.179\.0\b/.test(stderr))r.controles.versionCLI='0.179.0';
 for(const line of jsonl.split(/\r?\n/)){
  if(!line.trim())continue;let e;try{e=JSON.parse(line);r.lineasJSON++;}catch{r.lineasNoInterpretadas++;continue;}
  const item=e.item;
  if(item?.type==='agent_message'){if(/\bEPERM\b/.test(String(item.text||'')))r.mencionFinalEPERM=true;continue;}
  // Ignorar razonamiento, prompts y argumentos de tareas: solo resultados de herramientas.
  if(!['item.completed','error'].includes(e.type))continue;
  const it=item||e;if(!TIPOS.includes(it.type))continue;r.eventosHerramienta++;
  const output=it.type==='command_execution'?String(it.aggregated_output||''):textosSalida(it.result||it.error||(it.type==='error'?it:null));
  const codes=CODIGOS.filter(c=>new RegExp('\\b'+c+'\\b').test(output));
  if(!codes.length)continue;if(r.errores.length>=30){r.erroresOmitidos++;continue;}
  let args=it.arguments;if(typeof args==='string'){try{args=JSON.parse(args);}catch{args=null;}}
  const command=typeof it.command==='string'?it.command:typeof args?.cmd==='string'?args.cmd:'';
  const ruta=output.match(/\b(?:mkdir|open|writefile|rename)\s+['"]([^'"\r\n]+)['"]/i)?.[1];
  const operacion=/\b(?:mkdir|New-Item)\b/i.test(output+'\n'+command)?'CREAR_DIRECTORIO':/\b(?:writefile|Set-Content|Out-File|apply_patch)\b/i.test(output+'\n'+command)?'ESCRITURA_ARCHIVO':'NO_IDENTIFICADA';
  r.errores.push({herramienta:herramienta(it),codigos:codes,operacion,destino:claseRuta(ruta,job,raiz),directorioDeclarado:claseRuta(it.cwd||it.workdir||args?.workdir||args?.cwd,job,raiz),salidaNoCero:Number.isInteger(it.exit_code)?it.exit_code!==0:null});
 }
 return r;
}
function seguro(base,file){
 if(!dentro(base,file))throw Error('RUTA_NO_ADMITIDA');
 let cursor=base;for(const part of path.relative(base,file).split(path.sep).filter(Boolean)){cursor=path.join(cursor,part);if(fs.lstatSync(cursor).isSymbolicLink())throw Error('ENLACE_NO_ADMITIDO');}
 if(!dentro(fs.realpathSync(base),fs.realpathSync(file)))throw Error('RUTA_REAL_NO_ADMITIDA');return file;
}
function leer(base,file,max=1048576){
 seguro(base,file);const fd=fs.openSync(file,'r');try{const st=fs.fstatSync(fd);if(!st.isFile()||st.size>max)throw Error('LECTURA_LIMITADA_REVISAR');const b=Buffer.alloc(st.size+1);let n=0,k;while(n<b.length&&(k=fs.readSync(fd,b,n,b.length-n,null))>0)n+=k;if(n>st.size)throw Error('ARCHIVO_CAMBIO_DURANTE_LECTURA');return b.subarray(0,n).toString('utf8').replace(/^\uFEFF/,'');}finally{fs.closeSync(fd);}
}
function json(base,file){return JSON.parse(leer(base,file));}
function normalizarACL(v){
 if(!v||v.ok!==true||typeof v.propietarioEsUsuarioActual!=='boolean'||typeof v.atributoSoloLectura!=='boolean'||!Number.isInteger(v.reglasAllowEscrituraCoincidentes)||!Number.isInteger(v.reglasDenyEscrituraCoincidentes)||v.reglasAllowEscrituraCoincidentes<0||v.reglasDenyEscrituraCoincidentes<0||v.reglasAllowEscrituraCoincidentes>1000||v.reglasDenyEscrituraCoincidentes>1000)return {estado:'NO_VERIFICADA'};
 return {estado:'LEIDA',propietarioEsUsuarioActual:v.propietarioEsUsuarioActual,atributoSoloLectura:v.atributoSoloLectura,reglasAllowEscrituraCoincidentes:v.reglasAllowEscrituraCoincidentes,reglasDenyEscrituraCoincidentes:v.reglasDenyEscrituraCoincidentes,alcance:'Usuario de la consola nativa; no prueba acceso del sandbox'};
}
function lecturaACL(jobDir){
 if(process.platform!=='win32')return {estado:'NO_WINDOWS'};
 const exe=path.join(process.env.SystemRoot||'','System32','WindowsPowerShell','v1.0','powershell.exe');
 const script="$ErrorActionPreference='Stop'; try { $r=[Console]::In.ReadToEnd()|ConvertFrom-Json; $a=Get-Acl -LiteralPath $r.carpeta; $i=[System.Security.Principal.WindowsIdentity]::GetCurrent(); $s=@($i.User.Value)+@($i.Groups|ForEach-Object {$_.Value}); $allow=0; $deny=0; foreach($x in $a.GetAccessRules($true,$true,[System.Security.Principal.SecurityIdentifier])) { if(($s -contains $x.IdentityReference.Value) -and (($x.PropagationFlags -band [System.Security.AccessControl.PropagationFlags]::InheritOnly) -eq 0) -and (($x.FileSystemRights -band [System.Security.AccessControl.FileSystemRights]::Write) -ne 0)) { if($x.AccessControlType -eq [System.Security.AccessControl.AccessControlType]::Allow){$allow++}else{$deny++} } }; @{ok=$true; propietarioEsUsuarioActual=($a.GetOwner([System.Security.Principal.SecurityIdentifier]).Value -eq $i.User.Value); atributoSoloLectura=(((Get-Item -LiteralPath $r.carpeta -Force).Attributes -band [System.IO.FileAttributes]::ReadOnly) -ne 0); reglasAllowEscrituraCoincidentes=$allow; reglasDenyEscrituraCoincidentes=$deny}|ConvertTo-Json -Compress } catch { @{ok=$false}|ConvertTo-Json -Compress }";
 const r=spawnSync(exe,['-NoProfile','-NonInteractive','-Command',script],{input:JSON.stringify({carpeta:jobDir}),encoding:'utf8',timeout:10000,maxBuffer:65536,windowsHide:true});
 if(r.error||r.status!==0)return {estado:'NO_VERIFICADA'};
 try{return normalizarACL(JSON.parse(r.stdout.replace(/^\uFEFF/,'')));}catch{return {estado:'NO_VERIFICADA'};}
}
function capturar(raiz){
 if(!path.isAbsolute(raiz)||fs.lstatSync(raiz).isSymbolicLink())throw Error('RAIZ_NO_VALIDA');
 const cfgFile=path.join(raiz,'.local-coordinador-010','config.local.json'),cfg=json(raiz,cfgFile);
 if(cfg.version!==1||cfg.alcance!=='PREPARACION_LOCAL'||!path.isAbsolute(cfg.estadoDir))throw Error('CONFIG_NO_VALIDA');
 const supervisor=path.join(path.dirname(cfgFile),'supervisor-v3');
 const reg=json(raiz,path.join(supervisor,'registro.json'));
 if(reg.version!==1||reg.estado!=='DETENIDO'||!path.isAbsolute(reg.actual?.dir)||!path.isAbsolute(reg.actual?.root)||!dentro(raiz,reg.actual.dir)||!dentro(raiz,reg.actual.root))throw Error('SESION_NO_VERIFICADA');
 seguro(raiz,reg.actual.dir);seguro(raiz,reg.actual.root);seguro(raiz,cfg.estadoDir);
 for(const dir of [supervisor,reg.actual.dir,reg.actual.root])if(fs.existsSync(path.join(dir,'coordinador.lock')))throw Error('LOCK_PRESENTE_REVISAR');
 const state=json(raiz,path.join(reg.actual.dir,'estado.json')),r=state.trabajos?.[JOB];
 if(state.version!==1||state.intentos!==6||!r||r.estado!=='BLOQUEADO'||r.publicado!==true||r.sha256!==SHA||r.informe!=='coordinacion/staging/INFORME-026.md'||Object.values(state.trabajos).some(x=>['EN_CURSO','INTERRUMPIDO'].includes(x.estado)))throw Error('ENCARGO_NO_VERIFICADO');
 const jobDir=path.join(reg.actual.dir,'trabajos',JOB);seguro(raiz,jobDir);
 const jsonl=leer(raiz,path.join(jobDir,'salida-privada.jsonl'),8388608),stderr=leer(raiz,path.join(jobDir,'error-privado.log'),1048576);
 return {cfg,jobDir,sesion:reg.actual.sesion,contenido:r.contenido,datos:extraer(jsonl,stderr,jobDir,raiz)};
}
async function main(){
 if(process.argv.length!==3)throw Error('FALTA_RAIZ');const raiz=path.resolve(process.argv[2]);
 const c=capturar(raiz); // Solo lectura hasta aquí; no se reintenta la creación denegada.
 c.datos.aclNativa=lecturaACL(c.jobDir); // Get-Acl/Get-Item; sin cambios de permisos.
 const cfgDir=path.join(raiz,'.local-coordinador-010'),dir=path.join(cfgDir,'diagnostico-escritura-'+crypto.randomUUID());fs.mkdirSync(dir);
 const repo=new GitRepo(path.join(dir,'repo.git'),c.cfg.gitExe||'git');await repo.init();await repo.fetch();
 const acuse=JSON.parse(await repo.readActual(ESTADO)),anterior=await repo.readActual('coordinacion/staging/INFORME-026.md');
 if(acuse.estado!=='DETENIDO'||acuse.trabajos!==6||acuse.sesion!==c.sesion||acuse.alcance!=='PREPARACION_LOCAL'||(c.contenido&&anterior!==c.contenido))throw Error('EVIDENCIA_PUBLICA_NO_COINCIDE');
 if((await repo.cmd(['ls-tree','--name-only',repo.ref,'--',INFORME])).trim()){console.log('DIAGNOSTICO_ESCRITURA_YA_PUBLICADO');return;}
 const marker=path.join(cfgDir,'diagnostico-escritura-v1.json'),fd=fs.openSync(marker,'wx');try{fs.writeFileSync(fd,JSON.stringify({version:1,estado:'RECLAMADO',dir}));fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
 const body=JSON.stringify({version:1,tipo:'DIAGNOSTICO_ESCRITURA_LOCAL',fechaUTC:new Date().toISOString(),encargoBloqueadoConservado:true,coordinadorReiniciado:false,pruebaDenegadaRepetida:false,operacionesGoogle:0,cambiosPermisos:0,lecturaLocalSinEscrituras:true,publicacionGitSeparada:true,datos:c.datos},null,2)+'\n';
 try{await repo.publish(INFORME,body);if(await repo.readActual(INFORME)!==body)throw Error('LECTURA_PUBLICA_DISTINTA');console.log('DIAGNOSTICO_ESCRITURA_PUBLICADO');}
 catch{throw Error('PUBLICACION_INCIERTA_CONSERVAR_MARCADOR');}
}
if(require.main===module)main().catch(e=>{console.error(/^[A-Z_]+$/.test(e.message)?e.message:'DIAGNOSTICO_ESCRITURA_NO_COMPLETADO_REVISAR');process.exitCode=1;});
module.exports={extraer,claseRuta,capturar,leer,dentro,normalizarACL};
