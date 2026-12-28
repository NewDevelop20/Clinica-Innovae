'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const {detallar,literalDirectorio}=require('./capturar.cjs');
const job='C:\\Users\\privado\\Proyecto\\trabajos\\caso',raiz='C:\\Users\\privado\\Proyecto';
const item=x=>JSON.stringify({type:'item.completed',item:x});
test('identifica servidor REPL y método JS separados sin publicar texto privado',()=>{
 const code='const fs=require("node:fs");fs.mkdirSync('+JSON.stringify(job+'\\nueva')+');';
 const r=detallar(item({type:'mcp_tool_call',server:'mcp__cua_repl',tool:'js',arguments:{code,privado:'NO_PUBLICAR'},result:{content:[{type:'text',text:'EPERM: operation not permitted; privado@example.invalid'}]}}),job,raiz);
 assert.equal(r.eventos[0].servidor,'CUA_REPL');assert.equal(r.eventos[0].metodo,'JS');assert.equal(r.eventos[0].usaFSNode,true);assert.equal(r.eventos[0].destinoDeclarado,'DENTRO_TRABAJO');assert.deepEqual(r.eventos[0].codigos,['EPERM']);assert.equal(r.eventos[0].otrosArgumentos,1);const text=JSON.stringify(r);for(const s of ['privado','NO_PUBLICAR','Users','example.invalid','mkdirSync'])assert.ok(!text.includes(s));
});
test('distingue ruta de argumentos de ruta de error y campos desconocidos no se publican',()=>{
 const r=detallar(item({type:'mcp_tool_call',server:'filesystem',tool:'create_directory',arguments:JSON.stringify({path:job+'\\nueva',cwd:raiz,credencial:'no'}),error:{code:'EACCES',message:"access denied, mkdir 'C:\\otra\\privada'"}}),job,raiz);assert.equal(r.eventos[0].servidor,'FILESYSTEM');assert.equal(r.eventos[0].destinoError,'FUERA_RAIZ');assert.equal(r.eventos[0].destinoDeclarado,'DENTRO_TRABAJO');assert.equal(r.eventos[0].directorioDeclarado,'DENTRO_RAIZ_FUERA_TRABAJO');assert.ok(!JSON.stringify(r).includes('credencial'));
});
test('no ejecuta literales ni convierte instrucciones de entrada en errores observados',()=>{
 assert.equal(literalDirectorio('mkdirSync(JSON.parse("secreto"))'),undefined);
 const r=detallar(item({type:'mcp_tool_call',tool:'exec_command',arguments:{cmd:'EPERM sandbox approval'},result:{output:'ok'}}),job,raiz);assert.deepEqual(r.eventos[0].codigos,[]);assert.equal(r.eventos[0].mencionaAprobacion,false);assert.equal(r.eventos[0].metodo,'EXEC_COMMAND');
});
test('razonamiento y mensaje final se omiten, nombres desconocidos permanecen clasificados',()=>{
 const text=[item({type:'reasoning',text:'EPERM secreto'}),item({type:'agent_message',text:'EPERM'}),item({type:'mcp_tool_call',server:'secreto',tool:'secreto',result:{output:'EPERM writable roots outside workspace'}}),'invalido'].join('\n');const r=detallar(text,job,raiz);assert.equal(r.eventos.length,1);assert.equal(r.lineasNoInterpretadas,1);assert.equal(r.eventos[0].servidor,'NO_RECONOCIDO');assert.equal(r.eventos[0].mencionaFueraWorkspace,true);assert.ok(!JSON.stringify(r).includes('secreto'));
});
