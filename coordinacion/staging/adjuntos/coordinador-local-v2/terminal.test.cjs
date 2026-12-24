'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {controles,configValida,estadoSinTrabajos}=require('./arrancar-terminal.cjs');
test('terminal exige sandbox declarado y política conocida sin cambiarlos',()=>{
 for(const a of ['never','on-request','untrusted','on-failure'])assert.equal(controles('sandbox: workspace-write [workdir]\napproval: '+a+'\n').aprobacion,a);
 for(const s of ['sandbox: danger-full-access\napproval: never','sandbox: workspace-write','approval: never','sandbox: read-only\napproval: on-request','sandbox: workspace-write\napproval: desconocida'])assert.throws(()=>controles(s));
});
test('terminal comprueba configuración con ejecutable existente y alcance local',()=>{
 const c={version:1,alcance:'PREPARACION_LOCAL',estadoDir:os.tmpdir(),codexExe:process.execPath};assert.equal(configValida(c),c);
 for(const cambio of [{alcance:'GOOGLE'},{codexExe:'relativo'},{estadoDir:'relativo'},{version:2}])assert.throws(()=>configValida({...c,...cambio}));
});
test('terminal no reinicia presupuestos consumidos o estado incierto',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'innovae-terminal-'));estadoSinTrabajos(dir);
 for(const estado of [{version:1,intentos:1,trabajos:{}},{version:1,intentos:0,trabajos:{demo:{estado:'EN_CURSO'}}},{version:2,intentos:0,trabajos:{}}]){fs.writeFileSync(path.join(dir,'estado.json'),JSON.stringify(estado));assert.throws(()=>estadoSinTrabajos(dir));}
 fs.writeFileSync(path.join(dir,'estado.json'),JSON.stringify({version:1,intentos:0,trabajos:{}}));estadoSinTrabajos(dir);
});
