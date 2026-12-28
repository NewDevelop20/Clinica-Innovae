'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const {observarSalida,detallar}=require('./capturar.cjs');
const job='C:\\Users\\privado\\Proyecto\\trabajos\\caso',raiz='C:\\Users\\privado\\Proyecto',temp='C:\\Users\\privado\\AppData\\Local\\Temp';
test('mkdtemp observado en error se distingue del código declarado y se clasifica sin exponer ruta',()=>{
 const r=observarSalida({content:[{type:'text',text:"Error: EPERM: operation not permitted, mkdtemp '"+temp+"\\prefijo-XXXXXX'"}]},job,raiz,temp);assert.deepEqual(r.operacionesEnSalida,['mkdtemp']);assert.deepEqual(r.rutasEnSalida,[{origen:'RUTA_EN_ERROR_DE_OPERACION',clase:'TEMP_CONSOLA'}]);assert.ok(!JSON.stringify(r).includes('privado'));assert.ok(!JSON.stringify(r).includes('prefijo'));
});
test('error JSON con syscall y path se interpreta sin ejecutar ni publicar otros campos',()=>{
 const r=observarSalida({text:JSON.stringify({code:'EPERM',syscall:'mkdir',path:job+'\\nueva',privado:'secreto'})},job,raiz,temp);assert.deepEqual(r.operacionesEnSalida,['mkdir']);assert.deepEqual(r.rutasEnSalida,[{origen:'CAMPO_ERROR_PATH',clase:'DENTRO_TRABAJO'}]);assert.ok(!JSON.stringify(r).includes('secreto'));
});
test('entrada que menciona temporales no acredita una operación observada',()=>{
 const line=JSON.stringify({type:'item.completed',item:{type:'mcp_tool_call',server:'node_repl',tool:'js',arguments:{code:'const fs=await import("node:fs/promises");await fs.mkdtemp(os.tmpdir());'},result:{content:[{type:'text',text:'EPERM'}]}}});
 const r=detallar(line,job,raiz,temp);assert.equal(r.eventos[0].usaOsTmpdir,true);assert.ok(r.eventos[0].apisDeclaradas.includes('mkdtemp'));assert.deepEqual(r.eventos[0].operacionesEnSalida,[]);assert.deepEqual(r.eventos[0].rutasEnSalida,[]);
});
test('salidas y metadatos desconocidos no hacen publicar rutas ni mensajes del agente',()=>{
 const r=observarSalida({details:{syscall:'operacion-secreta',path:'C:\\ajeno\\privado',message:'secreto'}},job,raiz,temp);assert.deepEqual(r.operacionesEnSalida,[]);assert.equal(r.rutasEnSalida[0].clase,'FUERA_RAIZ');assert.ok(!JSON.stringify(r).includes('privado'));
 const x=detallar(JSON.stringify({type:'item.completed',item:{type:'agent_message',text:'mkdtemp privado'}}),job,raiz,temp);assert.equal(x.eventos.length,0);
});
