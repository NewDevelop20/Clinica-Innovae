'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {extraer,claseRuta,capturar,leer,normalizarACL}=require('./capturar.cjs');
const job='C:\\Users\\privado\\Proyecto\\sesion\\trabajos\\regresion-nodo-local-001',raiz='C:\\Users\\privado\\Proyecto';
const linea=item=>JSON.stringify({type:'item.completed',item});
test('clasifica rutas Windows sin publicarlas ni confundir prefijos',()=>{
 assert.equal(claseRuta(job+'\\nueva',job,raiz),'DENTRO_TRABAJO');
 assert.equal(claseRuta(raiz+'\\otra',job,raiz),'DENTRO_RAIZ_FUERA_TRABAJO');
 assert.equal(claseRuta(raiz+'-otra\\nueva',job,raiz),'FUERA_RAIZ');
 assert.equal(claseRuta('relativa',job,raiz),'RELATIVA');assert.equal(claseRuta(undefined,job,raiz),'NO_IDENTIFICADA');
});
test('resultado terminal identifica EPERM y destino dentro del trabajo sin texto privado',()=>{
 const text=linea({type:'command_execution',command:'mkdir ejemplo',cwd:job,exit_code:1,aggregated_output:"EPERM: operation not permitted, mkdir '"+job+"\\nueva'\nprivado@example.invalid Bearer secreto"});
 const r=extraer(text,'sandbox: workspace-write\napproval: on-request\nOpenAI Codex (v0.179.0)',job,raiz);
 assert.equal(r.errores.length,1);assert.deepEqual(r.errores[0],{herramienta:'TERMINAL',codigos:['EPERM'],operacion:'CREAR_DIRECTORIO',destino:'DENTRO_TRABAJO',directorioDeclarado:'DENTRO_TRABAJO',salidaNoCero:true});
 assert.equal(r.controles.sandbox,'workspace-write');assert.equal(r.controles.aprobacion,'on-request');assert.equal(r.controles.versionCLI,'0.179.0');
 const serial=JSON.stringify(r);for(const secreto of ['Users','privado','Bearer','secreto','example.invalid','nueva'])assert.ok(!serial.includes(secreto));assert.equal(r.causa,'NO_DETERMINADA');
});
test('no convierte prompts, razonamiento o declaraciones finales en errores de herramienta',()=>{
 const text=[linea({type:'reasoning',text:'EPERM mkdir privado'}),linea({type:'agent_message',text:'EPERM al crear la carpeta'}),JSON.stringify({type:'item.started',item:{type:'command_execution',aggregated_output:'EPERM'}}),linea({type:'mcp_tool_call',tool:'exec',arguments:{cmd:'EPERM mkdir'},result:{content:[{type:'text',text:'ok'}]}})].join('\n');
 const r=extraer(text,'',job,raiz);assert.equal(r.errores.length,0);assert.equal(r.mencionFinalEPERM,true);assert.equal(r.eventosHerramienta,1);
});
test('extrae resultado MCP y conserva como desconocidos toolnames y controles no admitidos',()=>{
 const r=extraer(linea({type:'mcp_tool_call',tool:'privado@example.invalid',arguments:JSON.stringify({workdir:raiz}),result:{content:[{type:'text',text:"EACCES mkdir 'C:\\Fuera\\nueva'"}]}}),'sandbox: personalizado-privado\napproval: cadena-privada',job,raiz);
 assert.equal(r.errores[0].herramienta,'OTRA_NO_PUBLICADA');assert.equal(r.errores[0].destino,'FUERA_RAIZ');assert.equal(r.errores[0].directorioDeclarado,'DENTRO_RAIZ_FUERA_TRABAJO');assert.equal(r.controles.sandbox,'NO_IDENTIFICADO');assert.ok(!JSON.stringify(r).includes('privado'));
});
test('JSON inválido se cuenta y los errores se limitan a treinta',()=>{
 const text='no JSON\n'+Array.from({length:35},()=>linea({type:'command_execution',exit_code:1,aggregated_output:'EROFS'})).join('\n');const r=extraer(text,'',job,raiz);assert.equal(r.lineasNoInterpretadas,1);assert.equal(r.errores.length,30);assert.equal(r.erroresOmitidos,5);
});
const testRoot=path.resolve(process.cwd(),'..','innovae-diagnostico-fixtures');fs.mkdirSync(testRoot,{recursive:true});
function fixture(){
 const root=fs.mkdtempSync(path.join(testRoot,'caso-')),cfgDir=path.join(root,'.local-coordinador-010'),supervisor=path.join(cfgDir,'supervisor-v3'),outer=path.join(supervisor,'sesiones','sesion-ficticia'),inner=path.join(outer,'sesion-terminal-ficticia'),jobDir=path.join(inner,'trabajos','regresion-nodo-local-001');fs.mkdirSync(jobDir,{recursive:true});
 const write=(f,v)=>fs.writeFileSync(f,JSON.stringify(v));
 write(path.join(cfgDir,'config.local.json'),{version:1,alcance:'PREPARACION_LOCAL',estadoDir:cfgDir});
 write(path.join(supervisor,'registro.json'),{version:1,estado:'DETENIDO',actual:{root:outer,dir:inner,sesion:'sesion-ficticia'}});
 const state={version:1,intentos:6,trabajos:{'regresion-nodo-local-001':{estado:'BLOQUEADO',publicado:true,sha256:'cdafac42fcc91bed182a01b64b48c25b3c1bb206f0f6ec667518b1920b6b1dec',informe:'coordinacion/staging/INFORME-026.md'}}};
 write(path.join(inner,'estado.json'),state);fs.writeFileSync(path.join(jobDir,'salida-privada.jsonl'),linea({type:'command_execution',aggregated_output:'EPERM',exit_code:1}));fs.writeFileSync(path.join(jobDir,'error-privado.log'),'sandbox: workspace-write\napproval: on-request\n');return {root,cfgDir,supervisor,outer,inner,jobDir,state,write};
}
test('captura exclusivamente la sesión detenida y deja intactos estado y directorio del encargo',()=>{
 const f=fixture(),antes=fs.readFileSync(path.join(f.inner,'estado.json'),'utf8'),archivos=fs.readdirSync(f.jobDir);const r=capturar(f.root);assert.equal(r.datos.errores[0].codigos[0],'EPERM');assert.equal(fs.readFileSync(path.join(f.inner,'estado.json'),'utf8'),antes);assert.deepEqual(fs.readdirSync(f.jobDir),archivos);
});
test('un lock, trabajo distinto o estado en curso detienen antes de leer registros',()=>{
 for(const modo of ['lock','hash','publicado','en-curso']){const f=fixture();if(modo==='lock')fs.writeFileSync(path.join(f.inner,'coordinador.lock'),'{}');else{if(modo==='hash')f.state.trabajos['regresion-nodo-local-001'].sha256='0'.repeat(64);if(modo==='publicado')f.state.trabajos['regresion-nodo-local-001'].publicado=false;if(modo==='en-curso')f.state.trabajos.otro={estado:'EN_CURSO'};f.write(path.join(f.inner,'estado.json'),f.state);}assert.throws(()=>capturar(f.root));}
});
test('registro que apunta fuera de la raíz o enlace simbólico no se lee',()=>{
 const f=fixture();f.write(path.join(f.supervisor,'registro.json'),{version:1,estado:'DETENIDO',actual:{root:f.outer,dir:testRoot,sesion:'otra'}});assert.throws(()=>capturar(f.root),/SESION_NO_VERIFICADA/);
 const g=fixture(),target=path.join(testRoot,'externo-'+Date.now());fs.writeFileSync(target,'NO_LEER');fs.unlinkSync(path.join(g.jobDir,'error-privado.log'));fs.symlinkSync(target,path.join(g.jobDir,'error-privado.log'));assert.throws(()=>capturar(g.root),/ENLACE_NO_ADMITIDO/);
});
test('archivos mayores del límite se rechazan sin leer su contenido',()=>{const f=fixture(),file=path.join(f.jobDir,'grande.log');fs.writeFileSync(file,'123456789');assert.throws(()=>leer(f.root,file,4),/LECTURA_LIMITADA/);});
test('ACL pública acepta solo campos tipados y no expone cuentas o valores adicionales',()=>{
 const v={ok:true,propietarioEsUsuarioActual:true,atributoSoloLectura:false,reglasAllowEscrituraCoincidentes:2,reglasDenyEscrituraCoincidentes:0,usuario:'privado@example.invalid',ruta:job};const r=normalizarACL(v);assert.equal(r.estado,'LEIDA');assert.equal(r.reglasAllowEscrituraCoincidentes,2);assert.ok(!JSON.stringify(r).includes('privado'));assert.ok(!JSON.stringify(r).includes('Users'));
 for(const x of [{...v,ok:false},{...v,reglasDenyEscrituraCoincidentes:-1},{...v,propietarioEsUsuarioActual:'true'},{...v,reglasAllowEscrituraCoincidentes:1001}])assert.deepEqual(normalizarACL(x),{estado:'NO_VERIFICADA'});
});
