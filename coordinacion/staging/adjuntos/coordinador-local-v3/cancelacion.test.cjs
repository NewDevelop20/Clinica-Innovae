'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),{EventEmitter}=require('node:events');
function preparar(){
 let codex,kill;
 function spawn(exe){const c=new EventEmitter();c.pid=4321;c.stdout=new EventEmitter();c.stderr=new EventEmitter();c.stdin=new EventEmitter();c.stdin.end=()=>{};c.kill=()=>true;if(exe==='taskkill.exe')kill=c;else codex=c;return c;}
 const sandbox={require:n=>n==='node:child_process'?{spawn}:n==='./coordinador.cjs'?require('./coordinador.cjs'):require(n),module:{exports:{}},process:{platform:'win32',env:{}},setTimeout,clearTimeout,Buffer};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'adaptadores.cjs'),'utf8'),sandbox);
 const dir=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'innovae-cancelacion-'));
 const runner=new sandbox.module.exports.CodexRunner(process.execPath),controller=new AbortController();
 const result=runner.run({id:'demo-inocua'},'No usar herramientas',{signal:controller.signal,dir});
 return {result,controller,codex:()=>codex,kill:()=>kill};
}
test('la parada fallida del árbol se informa aunque Codex haya cerrado antes',async()=>{
 const s=preparar();s.controller.abort();s.codex().emit('close',0);s.kill().emit('close',1);
 await assert.rejects(s.result,/PROCESO_NO_DETENIDO/);
});
test('no se acredita parada hasta confirmar taskkill',async()=>{
 const s=preparar();let resuelto=false;s.result.then(()=>{resuelto=true;});s.controller.abort();s.codex().emit('close',0);
 await Promise.resolve();assert.equal(resuelto,false);s.kill().emit('close',0);const r=await s.result;assert.equal(r.code,0);
});
