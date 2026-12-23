'use strict';
const fs=require('node:fs'),path=require('node:path');
const config=process.argv[2];if(!config)throw Error('FALTA_CONFIG_PRIVADA');
const cfg=JSON.parse(fs.readFileSync(path.resolve(config),'utf8'));
if(!path.isAbsolute(cfg.estadoDir))throw Error('ESTADO_NO_VALIDO');
fs.writeFileSync(path.join(cfg.estadoDir,'DETENER'),'PARADA_SOLICITADA\n',{flag:'wx'});
console.log('Parada solicitada. Verifique cierre del hijo, liberación del lock y estado final.');
