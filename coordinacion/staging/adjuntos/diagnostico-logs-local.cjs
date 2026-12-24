'use strict';
// Solo lectura de logs preexistentes; no red, procesos hijos, escrituras o credenciales.
const fs=require('node:fs'),path=require('node:path');
const CODIGOS=['EACCES','EPERM','ENOTFOUND','ECONNRESET','ECONNREFUSED','ETIMEDOUT','EHOSTUNREACH','EAI_AGAIN','CERT_HAS_EXPIRED','SELF_SIGNED_CERT_IN_CHAIN','DEPTH_ZERO_SELF_SIGNED_CERT','ERR_TLS_CERT_ALTNAME_INVALID','UNABLE_TO_VERIFY_LEAF_SIGNATURE','ERR_SOCKET_CONNECTION_TIMEOUT'];
function extraer(texto){
 const codigos=CODIGOS.filter(c=>new RegExp('\\b'+c+'\\b').test(texto));
 const http=new Set();for(const rx of [/\bHTTP(?:\/\d(?:\.\d)?)?\s+([45]\d\d)\b/gi,/\b(?:statusCode|status_code|status|response code)["']?\s*[:=]\s*["']?([45]\d\d)\b/gi])for(const m of texto.matchAll(rx))http.add(Number(m[1]));
 return {codigos,estadosHTTP:[...http].sort(),razonVacia:/\breason:\s*(?:\r?\n|$)/i.test(texto),errorPerfil:/Error finding codex home: Could not find home directory/.test(texto)};
}
function elegible(nombre){return /(?:push|clone|clon|verif|lectur|salida|stderr|stdout|error)/i.test(nombre)&&/\.(?:log|txt)$/i.test(nombre)&&!/(?:auth|oauth|login|credential|secret|token|password|config|clasprc|backup|respaldo|fuente|source|c[oó]digo|inventario|inventory|hash|diff)/i.test(nombre);}
function dentro(base,objetivo){const rel=path.relative(base,objetivo);return rel===''||(!rel.startsWith('..'+path.sep)&&rel!=='..'&&!path.isAbsolute(rel));}
function leerAcotado(file,max){
 const fd=fs.openSync(file,'r');try{const st=fs.fstatSync(fd);if(!st.isFile()||st.size>max)return null;const b=Buffer.alloc(st.size+1);let n=0,r;while(n<b.length&&(r=fs.readSync(fd,b,n,b.length-n,null))>0)n+=r;if(n>st.size)return null;const data=b.subarray(0,n);
 if(data[0]===0xff&&data[1]===0xfe)return data.subarray(2).toString('utf16le');
 if(data.includes(0))return null;return data.toString('utf8').replace(/^\uFEFF/,'');
 }finally{fs.closeSync(fd);}
}
function revisar(raiz){
 if(!path.isAbsolute(raiz))throw Error('RAIZ_ABSOLUTA_REQUERIDA');
 const resultado={version:1,tipo:'DIAGNOSTICO_LOGS_SIN_EFECTOS',sinRed:true,sinEscrituras:true,causa:'NO_DETERMINADA_AUTOMATICAMENTE',limites:{maxArchivos:50,maxBytesPorArchivo:1048576,maxBytesTotales:5242880,maxProfundidad:5},grupos:[],registros:[],lecturaLimitada:false};
 let bytes=0,archivos=0;
 for(const [carpeta,id] of [['.local-tarea-008','TAREA_008'],['.local-tarea-009','TAREA_009']]){
  const base=path.join(raiz,carpeta),grupo={id,presente:false,examinados:0,omitidos:0,erroresLectura:0};resultado.grupos.push(grupo);
  try{const st=fs.lstatSync(base);if(!st.isDirectory()||st.isSymbolicLink()){grupo.omitidos++;continue;}}catch(e){if(e.code!=='ENOENT'){grupo.presente=null;grupo.erroresLectura++;}continue;}
  grupo.presente=true;const realBase=fs.realpathSync(base);
  function recorrer(dir,prof){
   if(prof>5||archivos>=50||bytes>=5242880){resultado.lecturaLimitada=true;return;}
   let entradas;try{entradas=fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name));}catch{grupo.erroresLectura++;return;}
   for(const e of entradas){
    if(archivos>=50||bytes>=5242880){resultado.lecturaLimitada=true;return;}
    const file=path.join(dir,e.name);try{
     const st=fs.lstatSync(file);if(st.isSymbolicLink()||!dentro(realBase,fs.realpathSync(file))){grupo.omitidos++;continue;}
     if(st.isDirectory()){if(!/(?:auth|oauth|login|credential|secret|token|backup|respaldo|config|node_modules|\.git)/i.test(e.name))recorrer(file,prof+1);continue;}
     if(!st.isFile()||!elegible(e.name))continue;
     if(st.size>1048576||bytes+st.size>5242880){grupo.omitidos++;resultado.lecturaLimitada=true;continue;}
     const texto=leerAcotado(file,1048576);if(texto===null){grupo.omitidos++;continue;}
     archivos++;grupo.examinados++;bytes+=st.size;
     resultado.registros.push({registro:'R'+String(archivos).padStart(3,'0'),grupo:id,nombreSugiereSubida:/push/i.test(e.name),operacionNoVerificada:true,...extraer(texto)});
    }catch{grupo.erroresLectura++;}
   }
  }
  recorrer(base,0);
 }
 return resultado;
}
if(require.main===module){try{if(process.argv.length!==3)throw Error('FALTA_RAIZ');console.log(JSON.stringify(revisar(process.argv[2]),null,2));}catch{console.error('LECTURA_LOCAL_NO_COMPLETADA');process.exitCode=1;}}
module.exports={extraer,elegible,dentro,revisar};
