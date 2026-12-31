var Ql=Object.create;var Vo=Object.defineProperty;var ec=Object.getOwnPropertyDescriptor;var tc=Object.getOwnPropertyNames;var nc=Object.getPrototypeOf,ic=Object.prototype.hasOwnProperty;var Be=(o,e)=>()=>(e||o((e={exports:{}}).exports,e),e.exports);var sc=(o,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of tc(e))!ic.call(o,i)&&i!==t&&Vo(o,i,{get:()=>e[i],enumerable:!(n=ec(e,i))||n.enumerable});return o};var wt=(o,e,t)=>(t=o!=null?Ql(nc(o)):{},sc(e||!o||!o.__esModule?Vo(t,"default",{value:o,enumerable:!0}):t,o));var ht=Be((Ip,Wo)=>{"use strict";var Ho=["nodebuffer","arraybuffer","fragments"],Go=typeof Blob<"u";Go&&Ho.push("blob");Wo.exports={BINARY_TYPES:Ho,CLOSE_TIMEOUT:3e4,EMPTY_BUFFER:Buffer.alloc(0),GUID:"258EAFA5-E914-47DA-95CA-C5AB0DC85B11",hasBlob:Go,kForOnEventAttribute:Symbol("kIsForOnEventAttribute"),kListener:Symbol("kListener"),kStatusCode:Symbol("status-code"),kWebSocket:Symbol("websocket"),NOOP:()=>{}}});var Dn=Be((Pp,on)=>{"use strict";var{websocketMask:Xo,websocketUnmask:rc}=require("http"),{types:{isAnyArrayBuffer:oc}}=require("util"),{EMPTY_BUFFER:qo}=ht(),Ii=Buffer[Symbol.species];function ac(o,e){if(o.length===0)return qo;if(o.length===1)return o[0];let t=Buffer.allocUnsafe(e),n=0;for(let i=0;i<o.length;i++){let s=o[i];t.set(s,n),n+=s.length}return n<e?new Ii(t.buffer,t.byteOffset,n):t}function lc(o,e){if(o.length===0)return qo;if(o.length===1){let i=o[0];if(i.length===i.buffer.byteLength)return i;let s=Buffer.allocUnsafeSlow(i.length);return s.set(i),s}let t=Buffer.allocUnsafeSlow(e),n=0;for(let i=0;i<o.length;i++){let s=o[i];t.set(s,n),n+=s.length}return n<e?new Ii(t.buffer,t.byteOffset,n):t}function Zs(o,e,t,n,i){for(let s=0;s<i;s++)t[n+s]=o[s]^e[s&3]}function Js(o,e){for(let t=0;t<o.length;t++)o[t]^=e[t&3]}function cc(o){return o.length===o.buffer.byteLength?o.buffer:o.buffer.slice(o.byteOffset,o.byteOffset+o.length)}function Ks(o){if(Ks.readOnly=!0,Buffer.isBuffer(o))return o;let e;return oc(o)?e=new Ii(o):ArrayBuffer.isView(o)?e=new Ii(o.buffer,o.byteOffset,o.byteLength):(e=Buffer.from(o),Ks.readOnly=!1),e}on.exports={concat:ac,concatSlow:lc,mask:Zs,toArrayBuffer:cc,toBuffer:Ks,unmask:Js};if(Xo)on.exports.mask=function(o,e,t,n,i){i<24?Zs(o,e,t,n,i):Xo(o,e,t,n,i)},on.exports.unmask=function(o,e){o.length<24?Js(o,e):rc(o,e)};else if(!process.env.WS_NO_BUFFER_UTIL)try{let o=require("bufferutil");on.exports.mask=function(e,t,n,i,s){s<48?Zs(e,t,n,i,s):o.mask(e,t,n,i,s)},on.exports.unmask=function(e,t){e.length<32?Js(e,t):o.unmask(e,t)}}catch{}});var Zo=Be((Lp,$o)=>{"use strict";var Yo=Symbol("kDone"),js=Symbol("kRun"),Qs=class{constructor(e){this[Yo]=()=>{this.pending--,this[js]()},this.concurrency=e||1/0,this.jobs=[],this.pending=0}add(e){this.jobs.push(e),this[js]()}[js](){if(this.pending!==this.concurrency&&this.jobs.length){let e=this.jobs.shift();this.pending++,e(this[Yo])}}};$o.exports=Qs});var ln=Be((Dp,ea)=>{"use strict";var Un=require("zlib"),er=Dn(),hc=Zo(),{kStatusCode:Ko,NOOP:uc}=ht(),fc=Buffer[Symbol.species],dc=Buffer.from([0,0,255,255]),Nn=Symbol("permessage-deflate"),ut=Symbol("total-length"),an=Symbol("callback"),Tt=Symbol("buffers"),Jo=/^(?:[89]|1[0-5])$/,Pi,tr=class{constructor(e){if(this._options=e||{},this._threshold=this._options.threshold!==void 0?this._options.threshold:1024,this._maxPayload=this._options.maxPayload|0,this._isServer=!!this._options.isServer,this._deflate=null,this._inflate=null,this.params=null,!Pi){let t=this._options.concurrencyLimit!==void 0?this._options.concurrencyLimit:10;Pi=new hc(t)}}static get extensionName(){return"permessage-deflate"}offer(){let e={};return this._options.serverNoContextTakeover&&(e.server_no_context_takeover=!0),this._options.clientNoContextTakeover&&(e.client_no_context_takeover=!0),this._options.serverMaxWindowBits&&(e.server_max_window_bits=this._options.serverMaxWindowBits),this._options.clientMaxWindowBits?e.client_max_window_bits=this._options.clientMaxWindowBits:this._options.clientMaxWindowBits==null&&(e.client_max_window_bits=!0),e}accept(e){return e=this.normalizeParams(e),this.params=this._isServer?this.acceptAsServer(e):this.acceptAsClient(e),this.params}cleanup(){if(this._inflate&&(this._inflate.close(),this._inflate=null),this._deflate){let e=this._deflate[an];this._deflate.close(),this._deflate=null,e&&e(new Error("The deflate stream was closed while data was being processed"))}}acceptAsServer(e){let t=this._options,n=e.find(i=>!(t.serverNoContextTakeover===!1&&i.server_no_context_takeover||i.server_max_window_bits&&(t.serverMaxWindowBits===!1||typeof t.serverMaxWindowBits=="number"&&t.serverMaxWindowBits>i.server_max_window_bits)||typeof t.clientMaxWindowBits=="number"&&(typeof i.client_max_window_bits=="number"?t.clientMaxWindowBits>i.client_max_window_bits:!i.client_max_window_bits)));if(!n)throw new Error("None of the extension offers can be accepted");return t.serverNoContextTakeover&&(n.server_no_context_takeover=!0),t.clientNoContextTakeover&&(n.client_no_context_takeover=!0),typeof t.serverMaxWindowBits=="number"&&(n.server_max_window_bits=t.serverMaxWindowBits),typeof t.clientMaxWindowBits=="number"?n.client_max_window_bits=t.clientMaxWindowBits:(n.client_max_window_bits===!0||t.clientMaxWindowBits===!1)&&delete n.client_max_window_bits,n}acceptAsClient(e){if(e.length>1)throw new Error("Multiple extension negotiation responses");let t=e[0];if(!t.client_no_context_takeover)this._options.clientNoContextTakeover&&(t.client_no_context_takeover=!0);else if(this._options.clientNoContextTakeover===!1)throw new Error('Unexpected parameter "client_no_context_takeover"');if(this._options.serverNoContextTakeover&&!t.server_no_context_takeover)throw new Error('Missing parameter "server_no_context_takeover"');if(!t.client_max_window_bits)typeof this._options.clientMaxWindowBits=="number"&&(t.client_max_window_bits=this._options.clientMaxWindowBits);else if(this._options.clientMaxWindowBits===!1||typeof this._options.clientMaxWindowBits=="number"&&t.client_max_window_bits>this._options.clientMaxWindowBits)throw new Error('Unexpected or invalid parameter "client_max_window_bits"');if(typeof this._options.serverMaxWindowBits=="number"&&(!t.server_max_window_bits||t.server_max_window_bits>this._options.serverMaxWindowBits))throw new Error('Missing or invalid parameter "server_max_window_bits"');return t}normalizeParams(e){return e.forEach(t=>{Object.keys(t).forEach(n=>{let i=t[n];if(i.length>1)throw new Error(`Parameter "${n}" must have only a single value`);if(i=i[0],n==="client_max_window_bits"){if(i!==!0){if(!Jo.test(i))throw new TypeError(`Invalid value for parameter "${n}": ${i}`);i=+i}else if(!this._isServer)throw new TypeError(`Invalid value for parameter "${n}": ${i}`)}else if(n==="server_max_window_bits"){if(!Jo.test(i))throw new TypeError(`Invalid value for parameter "${n}": ${i}`);i=+i}else if(n==="client_no_context_takeover"||n==="server_no_context_takeover"){if(i!==!0)throw new TypeError(`Invalid value for parameter "${n}": ${i}`)}else throw new Error(`Unknown parameter "${n}"`);t[n]=i})}),e}decompress(e,t,n){Pi.add(i=>{this._decompress(e,t,(s,r)=>{i(),n(s,r)})})}compress(e,t,n){Pi.add(i=>{this._compress(e,t,(s,r)=>{i(),n(s,r)})})}_decompress(e,t,n){let i=this._isServer?"client":"server";if(!this._inflate){let s=`${i}_max_window_bits`,r=typeof this.params[s]!="number"?Un.Z_DEFAULT_WINDOWBITS:this.params[s];this._inflate=Un.createInflateRaw({...this._options.zlibInflateOptions,windowBits:r}),this._inflate[Nn]=this,this._inflate[ut]=0,this._inflate[Tt]=[],this._inflate.on("error",Qo),this._inflate.on("data",jo)}this._inflate[an]=n,this._inflate.write(e),t&&this._inflate.write(dc),this._inflate.flush(()=>{if(!this._inflate)return;let r=(t?er.concat:er.concatSlow)(this._inflate[Tt],this._inflate[ut]);this._inflate._readableState.endEmitted?(this._inflate.close(),this._inflate=null):(this._inflate[ut]=0,this._inflate[Tt]=[],t&&this.params[`${i}_no_context_takeover`]&&this._inflate.reset()),n(null,r)})}_compress(e,t,n){let i=this._isServer?"server":"client";if(!this._deflate){let s=`${i}_max_window_bits`,r=typeof this.params[s]!="number"?Un.Z_DEFAULT_WINDOWBITS:this.params[s];this._deflate=Un.createDeflateRaw({...this._options.zlibDeflateOptions,windowBits:r}),this._deflate[ut]=0,this._deflate[Tt]=[],this._deflate.on("data",pc)}this._deflate[an]=n,this._deflate.write(e),this._deflate.flush(Un.Z_SYNC_FLUSH,()=>{if(!this._deflate)return;let s=er.concat(this._deflate[Tt],this._deflate[ut]);t&&(s=new fc(s.buffer,s.byteOffset,s.length-4)),this._deflate[an]=null,this._deflate[ut]=0,this._deflate[Tt]=[],t&&this.params[`${i}_no_context_takeover`]&&this._deflate.reset(),n(null,s)})}};ea.exports=tr;function pc(o){this[Tt].push(o),this[ut]+=o.length}function jo(o){if(this[ut]+=o.length,this[Nn]._maxPayload<1||this[ut]<=this[Nn]._maxPayload){this[Tt].push(o);return}this.removeListener("data",jo),this.removeListener("error",Qo),this.on("error",uc),this.close(),this[Nn]._inflate=null;let e=new RangeError("Max payload size exceeded");e.code="WS_ERR_UNSUPPORTED_MESSAGE_LENGTH",e[Ko]=1009,this[an](e)}function Qo(o){this[Nn]._inflate=null,o[Ko]=1007,this[an](o)}});var cn=Be((Up,Li)=>{"use strict";var{isUtf8:ta}=require("buffer"),{hasBlob:mc}=ht(),gc=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,1,1,1,1,0,0,1,1,0,1,1,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,1,0];function _c(o){return o>=1e3&&o<=1014&&o!==1004&&o!==1005&&o!==1006||o>=3e3&&o<=4999}function nr(o){let e=o.length,t=0;for(;t<e;)if((o[t]&128)===0)t++;else if((o[t]&224)===192){if(t+1===e||(o[t+1]&192)!==128||(o[t]&254)===192)return!1;t+=2}else if((o[t]&240)===224){if(t+2>=e||(o[t+1]&192)!==128||(o[t+2]&192)!==128||o[t]===224&&(o[t+1]&224)===128||o[t]===237&&(o[t+1]&224)===160)return!1;t+=3}else if((o[t]&248)===240){if(t+3>=e||(o[t+1]&192)!==128||(o[t+2]&192)!==128||(o[t+3]&192)!==128||o[t]===240&&(o[t+1]&240)===128||o[t]===244&&o[t+1]>143||o[t]>244)return!1;t+=4}else return!1;return!0}function xc(o){return mc&&typeof o=="object"&&typeof o.arrayBuffer=="function"&&typeof o.type=="string"&&typeof o.stream=="function"&&(o[Symbol.toStringTag]==="Blob"||o[Symbol.toStringTag]==="File")}Li.exports={isBlob:xc,isValidStatusCode:_c,isValidUTF8:nr,tokenChars:gc};if(ta)Li.exports.isValidUTF8=function(o){return o.length<24?nr(o):ta(o)};else if(!process.env.WS_NO_UTF_8_VALIDATE)try{let o=require("utf-8-validate");Li.exports.isValidUTF8=function(e){return e.length<32?nr(e):o(e)}}catch{}});var or=Be((Np,la)=>{"use strict";var{Writable:yc}=require("stream"),na=ln(),{BINARY_TYPES:vc,EMPTY_BUFFER:ia,kStatusCode:Sc,kWebSocket:Mc}=ht(),{concat:ir,toArrayBuffer:bc,unmask:wc}=Dn(),{isValidStatusCode:Tc,isValidUTF8:sa}=cn(),Fn=Buffer[Symbol.species],He=0,ra=1,oa=2,aa=3,hn=4,sr=5,Di=6,rr=class extends yc{constructor(e={}){super(),this._allowSynchronousEvents=e.allowSynchronousEvents!==void 0?e.allowSynchronousEvents:!0,this._binaryType=e.binaryType||vc[0],this._extensions=e.extensions||{},this._isServer=!!e.isServer,this._maxBufferedChunks=e.maxBufferedChunks|0,this._maxFragments=e.maxFragments|0,this._maxPayload=e.maxPayload|0,this._skipUTF8Validation=!!e.skipUTF8Validation,this[Mc]=void 0,this._bufferedBytes=0,this._buffers=[],this._headIndex=0,this._compressed=!1,this._payloadLength=0,this._mask=void 0,this._fragmented=0,this._masked=!1,this._fin=!1,this._opcode=0,this._totalPayloadLength=0,this._messageLength=0,this._numFragments=0,this._fragments=[],this._errored=!1,this._loop=!1,this._state=He}_write(e,t,n){if(this._errored||this._opcode===8&&this._state===He){n();return}if(this._maxBufferedChunks>0&&this._buffers.length>=this._maxBufferedChunks){n(this.createError(RangeError,"Too many buffered chunks",!1,1008,"WS_ERR_TOO_MANY_BUFFERED_PARTS"));return}this._bufferedBytes+=e.length,this._buffers.push(e),this.startLoop(n)}consume(e){this._bufferedBytes-=e;let t=this._buffers[this._headIndex];if(e===t.length){if(this._headIndex++,!this._fin&&!this._compressed&&this._state===hn&&t.length!==t.buffer.byteLength){let i=Buffer.allocUnsafeSlow(e);return i.set(t),i}return t}if(e<t.length){if(this._buffers[this._headIndex]=new Fn(t.buffer,t.byteOffset+e,t.length-e),!this._fin&&!this._compressed&&this._state===hn){let i=Buffer.allocUnsafeSlow(e);return i.set(new Uint8Array(t.buffer,t.byteOffset,e)),i}return new Fn(t.buffer,t.byteOffset,e)}let n;!this._fin&&!this._compressed&&this._state===hn?n=Buffer.allocUnsafeSlow(e):n=Buffer.allocUnsafe(e);do{let i=this._buffers[this._headIndex],s=n.length-e;e>=i.length?(n.set(i,s),this._headIndex++):(n.set(new Uint8Array(i.buffer,i.byteOffset,e),s),this._buffers[this._headIndex]=new Fn(i.buffer,i.byteOffset+e,i.length-e)),e-=i.length}while(e>0);return n}flushConsumedBuffers(){this._headIndex!==0&&(this._buffers.splice(0,this._headIndex),this._headIndex=0)}startLoop(e){this._loop=!0;do switch(this._state){case He:this.getInfo(e);break;case ra:this.getPayloadLength16(e);break;case oa:this.getPayloadLength64(e);break;case aa:this.getMask();break;case hn:this.getData(e);break;case sr:case Di:this.flushConsumedBuffers(),this._loop=!1;return}while(this._loop);this.flushConsumedBuffers(),this._errored||e()}getInfo(e){if(this._bufferedBytes<2){this._loop=!1;return}let t=this._buffers[this._headIndex];if(t.length>2?(this._bufferedBytes-=2,this._buffers[this._headIndex]=new Fn(t.buffer,t.byteOffset+2,t.length-2)):t=this.consume(2),(t[0]&48)!==0){let i=this.createError(RangeError,"RSV2 and RSV3 must be clear",!0,1002,"WS_ERR_UNEXPECTED_RSV_2_3");e(i);return}let n=(t[0]&64)===64;if(n&&!this._extensions[na.extensionName]){let i=this.createError(RangeError,"RSV1 must be clear",!0,1002,"WS_ERR_UNEXPECTED_RSV_1");e(i);return}if(this._fin=(t[0]&128)===128,this._opcode=t[0]&15,this._payloadLength=t[1]&127,this._opcode===0){if(n){let i=this.createError(RangeError,"RSV1 must be clear",!0,1002,"WS_ERR_UNEXPECTED_RSV_1");e(i);return}if(!this._fragmented){let i=this.createError(RangeError,"invalid opcode 0",!0,1002,"WS_ERR_INVALID_OPCODE");e(i);return}this._opcode=this._fragmented}else if(this._opcode===1||this._opcode===2){if(this._fragmented){let i=this.createError(RangeError,`invalid opcode ${this._opcode}`,!0,1002,"WS_ERR_INVALID_OPCODE");e(i);return}this._compressed=n}else if(this._opcode>7&&this._opcode<11){if(!this._fin){let i=this.createError(RangeError,"FIN must be set",!0,1002,"WS_ERR_EXPECTED_FIN");e(i);return}if(n){let i=this.createError(RangeError,"RSV1 must be clear",!0,1002,"WS_ERR_UNEXPECTED_RSV_1");e(i);return}if(this._payloadLength>125||this._opcode===8&&this._payloadLength===1){let i=this.createError(RangeError,`invalid payload length ${this._payloadLength}`,!0,1002,"WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH");e(i);return}}else{let i=this.createError(RangeError,`invalid opcode ${this._opcode}`,!0,1002,"WS_ERR_INVALID_OPCODE");e(i);return}if(!this._fin&&!this._fragmented&&(this._fragmented=this._opcode),this._masked=(t[1]&128)===128,this._isServer){if(!this._masked){let i=this.createError(RangeError,"MASK must be set",!0,1002,"WS_ERR_EXPECTED_MASK");e(i);return}}else if(this._masked){let i=this.createError(RangeError,"MASK must be clear",!0,1002,"WS_ERR_UNEXPECTED_MASK");e(i);return}this._payloadLength===126?this._state=ra:this._payloadLength===127?this._state=oa:this.haveLength(e)}getPayloadLength16(e){if(this._bufferedBytes<2){this._loop=!1;return}this._payloadLength=this.consume(2).readUInt16BE(0),this.haveLength(e)}getPayloadLength64(e){if(this._bufferedBytes<8){this._loop=!1;return}let t=this.consume(8),n=t.readUInt32BE(0);if(n>Math.pow(2,21)-1){let i=this.createError(RangeError,"Unsupported WebSocket frame: payload length > 2^53 - 1",!1,1009,"WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH");e(i);return}this._payloadLength=n*Math.pow(2,32)+t.readUInt32BE(4),this.haveLength(e)}haveLength(e){if(this._payloadLength&&this._opcode<8&&(this._totalPayloadLength+=this._payloadLength,this._totalPayloadLength>this._maxPayload&&this._maxPayload>0)){let t=this.createError(RangeError,"Max payload size exceeded",!1,1009,"WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");e(t);return}this._masked?this._state=aa:this._state=hn}getMask(){if(this._bufferedBytes<4){this._loop=!1;return}this._mask=this.consume(4),this._state=hn}getData(e){let t=ia;if(this._payloadLength){if(this._bufferedBytes<this._payloadLength){this._loop=!1;return}t=this.consume(this._payloadLength),this._masked&&(this._mask[0]|this._mask[1]|this._mask[2]|this._mask[3])!==0&&wc(t,this._mask)}if(this._mask=void 0,this._opcode>7){this.controlMessage(t,e);return}if(this._maxFragments>0&&++this._numFragments>this._maxFragments){let n=this.createError(RangeError,"Too many message fragments",!1,1008,"WS_ERR_TOO_MANY_BUFFERED_PARTS");e(n);return}if(this._compressed){this._state=sr,this.decompress(t,e);return}t.length&&(this._messageLength=this._totalPayloadLength,this._fragments.push(t)),this.dataMessage(e)}decompress(e,t){this._extensions[na.extensionName].decompress(e,this._fin,(i,s)=>{if(i)return t(i);if(s.length){if(this._messageLength+=s.length,this._messageLength>this._maxPayload&&this._maxPayload>0){let r=this.createError(RangeError,"Max payload size exceeded",!1,1009,"WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");t(r);return}this._fragments.push(s)}this.dataMessage(t),this._state===He&&this.startLoop(t)})}dataMessage(e){if(!this._fin){this._state=He;return}let t=this._messageLength,n=this._fragments;if(this._totalPayloadLength=0,this._messageLength=0,this._fragmented=0,this._numFragments=0,this._fragments=[],this._opcode===2){let i;this._binaryType==="nodebuffer"?i=ir(n,t):this._binaryType==="arraybuffer"?i=bc(ir(n,t)):this._binaryType==="blob"?i=new Blob(n):i=n,this._allowSynchronousEvents?(this.emit("message",i,!0),this._state=He):(this._state=Di,setImmediate(()=>{this.emit("message",i,!0),this._state=He,this.startLoop(e)}))}else{let i=ir(n,t);if(!this._skipUTF8Validation&&!sa(i)){let s=this.createError(Error,"invalid UTF-8 sequence",!0,1007,"WS_ERR_INVALID_UTF8");e(s);return}this._state===sr||this._allowSynchronousEvents?(this.emit("message",i,!1),this._state=He):(this._state=Di,setImmediate(()=>{this.emit("message",i,!1),this._state=He,this.startLoop(e)}))}}controlMessage(e,t){if(this._opcode===8){if(e.length===0)this._loop=!1,this.emit("conclude",1005,ia),this.end();else{let n=e.readUInt16BE(0);if(!Tc(n)){let s=this.createError(RangeError,`invalid status code ${n}`,!0,1002,"WS_ERR_INVALID_CLOSE_CODE");t(s);return}let i=new Fn(e.buffer,e.byteOffset+2,e.length-2);if(!this._skipUTF8Validation&&!sa(i)){let s=this.createError(Error,"invalid UTF-8 sequence",!0,1007,"WS_ERR_INVALID_UTF8");t(s);return}this._loop=!1,this.emit("conclude",n,i),this.end()}this._state=He;return}this._allowSynchronousEvents?(this.emit(this._opcode===9?"ping":"pong",e),this._state=He):(this._state=Di,setImmediate(()=>{this.emit(this._opcode===9?"ping":"pong",e),this._state=He,this.startLoop(t)}))}createError(e,t,n,i,s){this._loop=!1,this._errored=!0;let r=new e(n?`Invalid WebSocket frame: ${t}`:t);return Error.captureStackTrace(r,this.createError),r.code=s,r[Sc]=i,r}};la.exports=rr});var cr=Be((Op,ua)=>{"use strict";var{Duplex:Fp}=require("stream"),{randomFillSync:Ec}=require("crypto"),{types:{isUint8Array:Ac}}=require("util"),ca=ln(),{EMPTY_BUFFER:Cc,kWebSocket:Rc,NOOP:Ic}=ht(),{isBlob:un,isValidStatusCode:Pc}=cn(),{mask:ha,toBuffer:Vt}=Dn(),Ge=Symbol("kByteLength"),Lc=Buffer.alloc(4),Ui=8*1024,Ht,fn=Ui,Je=0,Dc=1,Uc=2,ar=class o{constructor(e,t,n){this._extensions=t||{},n&&(this._generateMask=n,this._maskBuffer=Buffer.alloc(4)),this._socket=e,this._firstFragment=!0,this._compress=!1,this._bufferedBytes=0,this._queue=[],this._state=Je,this.onerror=Ic,this[Rc]=void 0}static frame(e,t){let n,i=!1,s=2,r=!1;t.mask&&(n=t.maskBuffer||Lc,t.generateMask?t.generateMask(n):(fn===Ui&&(Ht===void 0&&(Ht=Buffer.alloc(Ui)),Ec(Ht,0,Ui),fn=0),n[0]=Ht[fn++],n[1]=Ht[fn++],n[2]=Ht[fn++],n[3]=Ht[fn++]),r=(n[0]|n[1]|n[2]|n[3])===0,s=6);let a;typeof e=="string"?(!t.mask||r)&&t[Ge]!==void 0?a=t[Ge]:(e=Buffer.from(e),a=e.length):(a=e.length,i=t.mask&&t.readOnly&&!r);let c=a;a>=65536?(s+=8,c=127):a>125&&(s+=2,c=126);let l=Buffer.allocUnsafe(i?a+s:s);return l[0]=t.fin?t.opcode|128:t.opcode,t.rsv1&&(l[0]|=64),l[1]=c,c===126?l.writeUInt16BE(a,2):c===127&&(l[2]=l[3]=0,l.writeUIntBE(a,4,6)),t.mask?(l[1]|=128,l[s-4]=n[0],l[s-3]=n[1],l[s-2]=n[2],l[s-1]=n[3],a?r?[l,e]:i?(ha(e,n,l,s,a),[l]):(ha(e,n,e,0,a),[l,e]):[l]):a?[l,e]:[l]}close(e,t,n,i){let s;if(e===void 0)s=Cc;else{if(typeof e!="number"||!Pc(e))throw new TypeError("First argument must be a valid error code number");if(t===void 0||!t.length)s=Buffer.allocUnsafe(2),s.writeUInt16BE(e,0);else{let a=Buffer.byteLength(t);if(a>123)throw new RangeError("The message must not be greater than 123 bytes");if(s=Buffer.allocUnsafe(2+a),s.writeUInt16BE(e,0),typeof t=="string")s.write(t,2);else if(Ac(t))s.set(t,2);else throw new TypeError("Second argument must be a string or a Uint8Array")}}let r={[Ge]:s.length,fin:!0,generateMask:this._generateMask,mask:n,maskBuffer:this._maskBuffer,opcode:8,readOnly:!1,rsv1:!1};this._state!==Je?this.enqueue([this.dispatch,s,!1,r,i]):this.sendFrame(o.frame(s,r),i)}ping(e,t,n){let i,s;if(typeof e=="string"?(i=Buffer.byteLength(e),s=!1):un(e)?(i=e.size,s=!1):(e=Vt(e),i=e.length,s=Vt.readOnly),i>125)throw new RangeError("The data size must not be greater than 125 bytes");let r={[Ge]:i,fin:!0,generateMask:this._generateMask,mask:t,maskBuffer:this._maskBuffer,opcode:9,readOnly:s,rsv1:!1};un(e)?this._state!==Je?this.enqueue([this.getBlobData,e,!1,r,n]):this.getBlobData(e,!1,r,n):this._state!==Je?this.enqueue([this.dispatch,e,!1,r,n]):this.sendFrame(o.frame(e,r),n)}pong(e,t,n){let i,s;if(typeof e=="string"?(i=Buffer.byteLength(e),s=!1):un(e)?(i=e.size,s=!1):(e=Vt(e),i=e.length,s=Vt.readOnly),i>125)throw new RangeError("The data size must not be greater than 125 bytes");let r={[Ge]:i,fin:!0,generateMask:this._generateMask,mask:t,maskBuffer:this._maskBuffer,opcode:10,readOnly:s,rsv1:!1};un(e)?this._state!==Je?this.enqueue([this.getBlobData,e,!1,r,n]):this.getBlobData(e,!1,r,n):this._state!==Je?this.enqueue([this.dispatch,e,!1,r,n]):this.sendFrame(o.frame(e,r),n)}send(e,t,n){let i=this._extensions[ca.extensionName],s=t.binary?2:1,r=t.compress,a,c;typeof e=="string"?(a=Buffer.byteLength(e),c=!1):un(e)?(a=e.size,c=!1):(e=Vt(e),a=e.length,c=Vt.readOnly),this._firstFragment?(this._firstFragment=!1,r&&i&&i.params[i._isServer?"server_no_context_takeover":"client_no_context_takeover"]&&(r=a>=i._threshold),this._compress=r):(r=!1,s=0),t.fin&&(this._firstFragment=!0);let l={[Ge]:a,fin:t.fin,generateMask:this._generateMask,mask:t.mask,maskBuffer:this._maskBuffer,opcode:s,readOnly:c,rsv1:r};un(e)?this._state!==Je?this.enqueue([this.getBlobData,e,this._compress,l,n]):this.getBlobData(e,this._compress,l,n):this._state!==Je?this.enqueue([this.dispatch,e,this._compress,l,n]):this.dispatch(e,this._compress,l,n)}getBlobData(e,t,n,i){this._bufferedBytes+=n[Ge],this._state=Uc,e.arrayBuffer().then(s=>{if(this._socket.destroyed){let a=new Error("The socket was closed while the blob was being read");process.nextTick(lr,this,a,i);return}this._bufferedBytes-=n[Ge];let r=Vt(s);t?this.dispatch(r,t,n,i):(this._state=Je,this.sendFrame(o.frame(r,n),i),this.dequeue())}).catch(s=>{process.nextTick(Nc,this,s,i)})}dispatch(e,t,n,i){if(!t){this.sendFrame(o.frame(e,n),i);return}let s=this._extensions[ca.extensionName];this._bufferedBytes+=n[Ge],this._state=Dc,s.compress(e,n.fin,(r,a)=>{if(this._socket.destroyed){let c=new Error("The socket was closed while data was being compressed");lr(this,c,i);return}this._bufferedBytes-=n[Ge],this._state=Je,n.readOnly=!1,this.sendFrame(o.frame(a,n),i),this.dequeue()})}dequeue(){for(;this._state===Je&&this._queue.length;){let e=this._queue.shift();this._bufferedBytes-=e[3][Ge],Reflect.apply(e[0],this,e.slice(1))}}enqueue(e){this._bufferedBytes+=e[3][Ge],this._queue.push(e)}sendFrame(e,t){e.length===2?(this._socket.cork(),this._socket.write(e[0]),this._socket.write(e[1],t),this._socket.uncork()):this._socket.write(e[0],t)}};ua.exports=ar;function lr(o,e,t){typeof t=="function"&&t(e);for(let n=0;n<o._queue.length;n++){let i=o._queue[n],s=i[i.length-1];typeof s=="function"&&s(e)}}function Nc(o,e,t){lr(o,e,t),o.onerror(e)}});var va=Be((Bp,ya)=>{"use strict";var{kForOnEventAttribute:On,kListener:hr}=ht(),fa=Symbol("kCode"),da=Symbol("kData"),pa=Symbol("kError"),ma=Symbol("kMessage"),ga=Symbol("kReason"),dn=Symbol("kTarget"),_a=Symbol("kType"),xa=Symbol("kWasClean"),ft=class{constructor(e){this[dn]=null,this[_a]=e}get target(){return this[dn]}get type(){return this[_a]}};Object.defineProperty(ft.prototype,"target",{enumerable:!0});Object.defineProperty(ft.prototype,"type",{enumerable:!0});var Gt=class extends ft{constructor(e,t={}){super(e),this[fa]=t.code===void 0?0:t.code,this[ga]=t.reason===void 0?"":t.reason,this[xa]=t.wasClean===void 0?!1:t.wasClean}get code(){return this[fa]}get reason(){return this[ga]}get wasClean(){return this[xa]}};Object.defineProperty(Gt.prototype,"code",{enumerable:!0});Object.defineProperty(Gt.prototype,"reason",{enumerable:!0});Object.defineProperty(Gt.prototype,"wasClean",{enumerable:!0});var pn=class extends ft{constructor(e,t={}){super(e),this[pa]=t.error===void 0?null:t.error,this[ma]=t.message===void 0?"":t.message}get error(){return this[pa]}get message(){return this[ma]}};Object.defineProperty(pn.prototype,"error",{enumerable:!0});Object.defineProperty(pn.prototype,"message",{enumerable:!0});var Bn=class extends ft{constructor(e,t={}){super(e),this[da]=t.data===void 0?null:t.data}get data(){return this[da]}};Object.defineProperty(Bn.prototype,"data",{enumerable:!0});var Fc={addEventListener(o,e,t={}){for(let i of this.listeners(o))if(!t[On]&&i[hr]===e&&!i[On])return;let n;if(o==="message")n=function(s,r){let a=new Bn("message",{data:r?s:s.toString()});a[dn]=this,Ni(e,this,a)};else if(o==="close")n=function(s,r){let a=new Gt("close",{code:s,reason:r.toString(),wasClean:this._closeFrameReceived&&this._closeFrameSent});a[dn]=this,Ni(e,this,a)};else if(o==="error")n=function(s){let r=new pn("error",{error:s,message:s.message});r[dn]=this,Ni(e,this,r)};else if(o==="open")n=function(){let s=new ft("open");s[dn]=this,Ni(e,this,s)};else return;n[On]=!!t[On],n[hr]=e,t.once?this.once(o,n):this.on(o,n)},removeEventListener(o,e){for(let t of this.listeners(o))if(t[hr]===e&&!t[On]){this.removeListener(o,t);break}}};ya.exports={CloseEvent:Gt,ErrorEvent:pn,Event:ft,EventTarget:Fc,MessageEvent:Bn};function Ni(o,e,t){typeof o=="object"&&o.handleEvent?o.handleEvent.call(o,t):o.call(e,t)}});var Fi=Be((zp,Sa)=>{"use strict";var{tokenChars:zn}=cn();function nt(o,e,t){o[e]===void 0?o[e]=[t]:o[e].push(t)}function Oc(o){let e=Object.create(null),t=Object.create(null),n=!1,i=!1,s=!1,r,a,c=-1,l=-1,h=-1,u=0;for(;u<o.length;u++)if(l=o.charCodeAt(u),r===void 0)if(h===-1&&zn[l]===1)c===-1&&(c=u);else if(u!==0&&(l===32||l===9))h===-1&&c!==-1&&(h=u);else if(l===59||l===44){if(c===-1)throw new SyntaxError(`Unexpected character at index ${u}`);h===-1&&(h=u);let p=o.slice(c,h);l===44?(nt(e,p,t),t=Object.create(null)):r=p,c=h=-1}else throw new SyntaxError(`Unexpected character at index ${u}`);else if(a===void 0)if(h===-1&&zn[l]===1)c===-1&&(c=u);else if(l===32||l===9)h===-1&&c!==-1&&(h=u);else if(l===59||l===44){if(c===-1)throw new SyntaxError(`Unexpected character at index ${u}`);h===-1&&(h=u),nt(t,o.slice(c,h),!0),l===44&&(nt(e,r,t),t=Object.create(null),r=void 0),c=h=-1}else if(l===61&&c!==-1&&h===-1)a=o.slice(c,u),c=h=-1;else throw new SyntaxError(`Unexpected character at index ${u}`);else if(i){if(zn[l]!==1)throw new SyntaxError(`Unexpected character at index ${u}`);c===-1?c=u:n||(n=!0),i=!1}else if(s)if(zn[l]===1)c===-1&&(c=u);else if(l===34&&c!==-1)s=!1,h=u;else if(l===92)i=!0;else throw new SyntaxError(`Unexpected character at index ${u}`);else if(l===34&&o.charCodeAt(u-1)===61)s=!0;else if(h===-1&&zn[l]===1)c===-1&&(c=u);else if(c!==-1&&(l===32||l===9))h===-1&&(h=u);else if(l===59||l===44){if(c===-1)throw new SyntaxError(`Unexpected character at index ${u}`);h===-1&&(h=u);let p=o.slice(c,h);n&&(p=p.replace(/\\/g,""),n=!1),nt(t,a,p),l===44&&(nt(e,r,t),t=Object.create(null),r=void 0),a=void 0,c=h=-1}else throw new SyntaxError(`Unexpected character at index ${u}`);if(c===-1||s||l===32||l===9)throw new SyntaxError("Unexpected end of input");h===-1&&(h=u);let f=o.slice(c,h);return r===void 0?nt(e,f,t):(a===void 0?nt(t,f,!0):n?nt(t,a,f.replace(/\\/g,"")):nt(t,a,f),nt(e,r,t)),e}function Bc(o){return Object.keys(o).map(e=>{let t=o[e];return Array.isArray(t)||(t=[t]),t.map(n=>[e].concat(Object.keys(n).map(i=>{let s=n[i];return Array.isArray(s)||(s=[s]),s.map(r=>r===!0?i:`${i}=${r}`).join("; ")})).join("; ")).join(", ")}).join(", ")}Sa.exports={format:Bc,parse:Oc}});var zi=Be((Hp,La)=>{"use strict";var zc=require("events"),kc=require("https"),Vc=require("http"),Ta=require("net"),Ma=require("querystring"),Hc=require("tls"),{randomBytes:Gc,createHash:Wc}=require("crypto"),{Duplex:kp,Readable:Vp}=require("stream"),{URL:Oi}=require("url"),Et=ln(),Xc=or(),qc=cr(),{isBlob:Yc}=cn(),{BINARY_TYPES:ba,CLOSE_TIMEOUT:$c,EMPTY_BUFFER:kn,GUID:Zc,kForOnEventAttribute:ur,kListener:Jc,kStatusCode:Kc,kWebSocket:Se,NOOP:jc}=ht(),{EventTarget:{addEventListener:Qc,removeEventListener:eh}}=va(),{format:th,parse:nh}=Fi(),{toBuffer:ih}=Dn(),Vn=Symbol("kAborted"),fr=[8,13],dt=["CONNECTING","OPEN","CLOSING","CLOSED"],sh=/^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/,re=class o extends zc{constructor(e,t,n){super(),this._binaryType=ba[0],this._closeCode=1006,this._closeFrameReceived=!1,this._closeFrameSent=!1,this._closeMessage=kn,this._closeTimer=null,this._errorEmitted=!1,this._extensions={},this._paused=!1,this._protocol="",this._readyState=o.CONNECTING,this._receiver=null,this._sender=null,this._socket=null,e!==null?(this._bufferedAmount=0,this._isServer=!1,this._redirects=0,t===void 0?!n||n.protocols===void 0?t=[]:Array.isArray(n.protocols)?t=n.protocols:t=[n.protocols]:Array.isArray(t)||(typeof t=="object"&&t!==null?(n=t,n.protocols===void 0?t=[]:Array.isArray(n.protocols)?t=n.protocols:t=[n.protocols]):t=[t]),n=Ea(this,e,t,n)):this._isServer=!0,n.autoPong&&(this._autoPong=!0,this._autoPongComplete=()=>fh(this),this._pendingAutoPongs=0,this._maxPendingAutoPongs=n.maxPendingAutoPongs|0),this._closeTimeout=n.closeTimeout}get binaryType(){return this._binaryType}set binaryType(e){ba.includes(e)&&(this._binaryType=e,this._receiver&&(this._receiver._binaryType=e))}get bufferedAmount(){return this._socket?this._socket._writableState.length+this._sender._bufferedBytes:this._bufferedAmount}get extensions(){return Object.keys(this._extensions).join()}get isPaused(){return this._paused}get onclose(){return null}get onerror(){return null}get onopen(){return null}get onmessage(){return null}get protocol(){return this._protocol}get readyState(){return this._readyState}get url(){return this._url}setSocket(e,t,n){let i=new Xc({allowSynchronousEvents:n.allowSynchronousEvents,binaryType:this.binaryType,extensions:this._extensions,isServer:this._isServer,maxBufferedChunks:n.maxBufferedChunks,maxFragments:n.maxFragments,maxPayload:n.maxPayload,skipUTF8Validation:n.skipUTF8Validation}),s=new qc(e,this._extensions,n.generateMask);this._receiver=i,this._sender=s,this._socket=e,i[Se]=this,s[Se]=this,e[Se]=this,i.on("conclude",ah),i.on("drain",lh),i.on("error",ch),i.on("message",hh),i.on("ping",uh),i.on("pong",dh),s.onerror=ph,e.setTimeout&&e.setTimeout(0),e.setNoDelay&&e.setNoDelay(),t.length>0&&e.unshift(t),e.on("close",Ra),e.on("data",Bi),e.on("end",Ia),e.on("error",Pa),this._readyState=o.OPEN,this.emit("open")}emitClose(){if(!this._socket){this._readyState=o.CLOSED,this.emit("close",this._closeCode,this._closeMessage);return}this._extensions[Et.extensionName]&&this._extensions[Et.extensionName].cleanup(),this._receiver.removeAllListeners(),this._readyState=o.CLOSED,this.emit("close",this._closeCode,this._closeMessage)}close(e,t){if(this.readyState!==o.CLOSED){if(this.readyState===o.CONNECTING){Ue(this,this._req,"WebSocket was closed before the connection was established");return}if(this.readyState===o.CLOSING){this._closeFrameSent&&(this._closeFrameReceived||this._receiver._writableState.errorEmitted)&&this._socket.end();return}this._sender.close(e,t,!this._isServer,n=>{n||(this._closeFrameSent=!0,(this._closeFrameReceived||this._receiver._writableState.errorEmitted)&&this._socket.end())}),this._readyState=o.CLOSING,Ca(this)}}pause(){this.readyState===o.CONNECTING||this.readyState===o.CLOSED||(this._paused=!0,this._socket.pause())}ping(e,t,n){if(this.readyState===o.CONNECTING)throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");if(typeof e=="function"?(n=e,e=t=void 0):typeof t=="function"&&(n=t,t=void 0),typeof e=="number"&&(e=e.toString()),this.readyState!==o.OPEN){dr(this,e,n);return}t===void 0&&(t=!this._isServer),this._sender.ping(e||kn,t,n)}pong(e,t,n){if(this.readyState===o.CONNECTING)throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");if(typeof e=="function"?(n=e,e=t=void 0):typeof t=="function"&&(n=t,t=void 0),typeof e=="number"&&(e=e.toString()),this.readyState!==o.OPEN){dr(this,e,n);return}t===void 0&&(t=!this._isServer),this._sender.pong(e||kn,t,n)}resume(){this.readyState===o.CONNECTING||this.readyState===o.CLOSED||(this._paused=!1,this._receiver._writableState.needDrain||this._socket.resume())}send(e,t,n){if(this.readyState===o.CONNECTING)throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");if(typeof t=="function"&&(n=t,t={}),typeof e=="number"&&(e=e.toString()),this.readyState!==o.OPEN){dr(this,e,n);return}let i={binary:typeof e!="string",mask:!this._isServer,compress:!0,fin:!0,...t};this._extensions[Et.extensionName]||(i.compress=!1),this._sender.send(e||kn,i,n)}terminate(){if(this.readyState!==o.CLOSED){if(this.readyState===o.CONNECTING){Ue(this,this._req,"WebSocket was closed before the connection was established");return}this._socket&&(this._readyState=o.CLOSING,this._socket.destroy())}}};Object.defineProperty(re,"CONNECTING",{enumerable:!0,value:dt.indexOf("CONNECTING")});Object.defineProperty(re.prototype,"CONNECTING",{enumerable:!0,value:dt.indexOf("CONNECTING")});Object.defineProperty(re,"OPEN",{enumerable:!0,value:dt.indexOf("OPEN")});Object.defineProperty(re.prototype,"OPEN",{enumerable:!0,value:dt.indexOf("OPEN")});Object.defineProperty(re,"CLOSING",{enumerable:!0,value:dt.indexOf("CLOSING")});Object.defineProperty(re.prototype,"CLOSING",{enumerable:!0,value:dt.indexOf("CLOSING")});Object.defineProperty(re,"CLOSED",{enumerable:!0,value:dt.indexOf("CLOSED")});Object.defineProperty(re.prototype,"CLOSED",{enumerable:!0,value:dt.indexOf("CLOSED")});["binaryType","bufferedAmount","extensions","isPaused","protocol","readyState","url"].forEach(o=>{Object.defineProperty(re.prototype,o,{enumerable:!0})});["open","error","close","message"].forEach(o=>{Object.defineProperty(re.prototype,`on${o}`,{enumerable:!0,get(){for(let e of this.listeners(o))if(e[ur])return e[Jc];return null},set(e){for(let t of this.listeners(o))if(t[ur]){this.removeListener(o,t);break}typeof e=="function"&&this.addEventListener(o,e,{[ur]:!0})}})});re.prototype.addEventListener=Qc;re.prototype.removeEventListener=eh;La.exports=re;function Ea(o,e,t,n){let i={allowSynchronousEvents:!0,autoPong:!0,closeTimeout:$c,protocolVersion:fr[1],maxBufferedChunks:262144,maxFragments:16384,maxPayload:104857600,maxPendingAutoPongs:60,skipUTF8Validation:!1,perMessageDeflate:!0,followRedirects:!1,maxRedirects:10,...n,socketPath:void 0,hostname:void 0,protocol:void 0,protocols:void 0,timeout:void 0,method:"GET",host:void 0,path:void 0,port:void 0};if(!fr.includes(i.protocolVersion))throw new RangeError(`Unsupported protocol version: ${i.protocolVersion} (supported versions: ${fr.join(", ")})`);let s;if(e instanceof Oi)s=e;else try{s=new Oi(e)}catch{throw new SyntaxError(`Invalid URL: ${e}`)}(s.protocol==="http:"||s.protocol==="https:")&&(s=new Oi(s),s.protocol=s.protocol==="http:"?"ws:":"wss:"),o._url=s.href;let r=s.protocol==="wss:",a=s.protocol==="ws+unix:",c;if(s.protocol!=="ws:"&&!r&&!a?c=`The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`:a&&!s.pathname?c="The URL's pathname is empty":s.hash&&(c="The URL contains a fragment identifier"),c){let d=new SyntaxError(c);if(o._redirects===0)throw d;Hn(o,d);return}let l=r?443:80,h=Gc(16).toString("base64"),u=r?kc.request:Vc.request,f=new Set,p;if(i.createConnection=i.createConnection||(r?oh:rh),i.defaultPort=i.defaultPort||l,i.port=s.port||l,i.host=s.hostname.startsWith("[")?s.hostname.slice(1,-1):s.hostname,i.headers={...i.headers,"Sec-WebSocket-Version":i.protocolVersion,"Sec-WebSocket-Key":h,Connection:"Upgrade",Upgrade:"websocket"},i.path=s.pathname+s.search,i.timeout=i.handshakeTimeout,i.perMessageDeflate&&(p=new Et({...i.perMessageDeflate,isServer:!1,maxPayload:i.maxPayload}),i.headers["Sec-WebSocket-Extensions"]=th({[Et.extensionName]:p.offer()})),t.length){for(let d of t){if(typeof d!="string"||!sh.test(d)||f.has(d))throw new SyntaxError("An invalid or duplicated subprotocol was specified");f.add(d)}i.headers["Sec-WebSocket-Protocol"]=t.join(",")}if(i.origin&&(i.protocolVersion<13?i.headers["Sec-WebSocket-Origin"]=i.origin:i.headers.Origin=i.origin),s.username||s.password){let d=Ma.unescape(s.username),g=Ma.unescape(s.password);i.auth=`${d}:${g}`}if(a){let d=i.path.indexOf(":");d===-1?(i.socketPath=i.path,i.path=""):(i.socketPath=i.path.slice(0,d),i.path=i.path.slice(d+1))}let m;if(i.followRedirects){if(o._redirects===0){o._originalIpc=a,o._originalSecure=r,o._originalHostOrSocketPath=a?i.socketPath:s.host;let d=n&&n.headers;if(n={...n,headers:{}},d)for(let[g,_]of Object.entries(d))n.headers[g.toLowerCase()]=_}else if(o.listenerCount("redirect")===0){let d=a?o._originalIpc?i.socketPath===o._originalHostOrSocketPath:!1:o._originalIpc?!1:s.host===o._originalHostOrSocketPath;(!d||o._originalSecure&&!r)&&(delete i.headers.authorization,delete i.headers.cookie,d||delete i.headers.host,i.auth=void 0)}i.auth&&!n.headers.authorization&&(n.headers.authorization="Basic "+Buffer.from(i.auth).toString("base64"));try{m=o._req=u(i)}catch(d){if(o._redirects===0)throw d;Hn(o,d);return}o._redirects&&o.emit("redirect",o.url,m)}else m=o._req=u(i);return i.timeout&&m.on("timeout",()=>{Ue(o,m,"Opening handshake has timed out")}),m.on("error",d=>{m===null||m[Vn]||(m=o._req=null,Hn(o,d))}),m.on("information",d=>{m[Vn]||Ue(o,m,`Unexpected server response: ${d.statusCode}`)}),m.on("response",d=>{if(m[Vn])return;let g=d.headers.location,_=d.statusCode;if(g&&i.followRedirects&&_>=300&&_<400){if(++o._redirects>i.maxRedirects){Ue(o,m,"Maximum redirects exceeded");return}m.abort();let S;try{S=new Oi(g,e)}catch{let y=new SyntaxError(`Invalid URL: ${g}`);Hn(o,y);return}Ea(o,S,t,n)}else o.emit("unexpected-response",m,d)||Ue(o,m,`Unexpected server response: ${d.statusCode}`)}),m.on("upgrade",(d,g,_)=>{if(m[Vn]||(o.emit("upgrade",d),o.readyState!==re.CONNECTING))return;m=o._req=null;let S=d.headers.upgrade;if(S===void 0||S.toLowerCase()!=="websocket"){Ue(o,g,"Invalid Upgrade header");return}let v=Wc("sha1").update(h+Zc).digest("base64");if(d.headers["sec-websocket-accept"]!==v){Ue(o,g,"Invalid Sec-WebSocket-Accept header");return}let y=d.headers["sec-websocket-protocol"],b;if(y!==void 0?f.size?f.has(y)||(b="Server sent an invalid subprotocol"):b="Server sent a subprotocol but none was requested":f.size&&(b="Server sent no subprotocol"),b){Ue(o,g,b);return}y&&(o._protocol=y);let T=d.headers["sec-websocket-extensions"];if(T!==void 0){if(!p){Ue(o,g,"Server sent a Sec-WebSocket-Extensions header but no extension was requested");return}let A;try{A=nh(T)}catch{Ue(o,g,"Invalid Sec-WebSocket-Extensions header");return}let x=Object.keys(A);if(x.length!==1||x[0]!==Et.extensionName){Ue(o,g,"Server indicated an extension that was not requested");return}try{p.accept(A[Et.extensionName])}catch{Ue(o,g,"Invalid Sec-WebSocket-Extensions header");return}o._extensions[Et.extensionName]=p}o.setSocket(g,_,{allowSynchronousEvents:i.allowSynchronousEvents,generateMask:i.generateMask,maxBufferedChunks:i.maxBufferedChunks,maxFragments:i.maxFragments,maxPayload:i.maxPayload,skipUTF8Validation:i.skipUTF8Validation})}),i.finishRequest?i.finishRequest(m,o):m.end(),i}function Hn(o,e){o._readyState=re.CLOSING,o._errorEmitted=!0,o.emit("error",e),o.emitClose()}function rh(o){return o.path=o.socketPath,Ta.connect(o)}function oh(o){return o.path=void 0,!o.servername&&o.servername!==""&&(o.servername=Ta.isIP(o.host)?"":o.host),Hc.connect(o)}function Ue(o,e,t){o._readyState=re.CLOSING;let n=new Error(t);Error.captureStackTrace(n,Ue),e.setHeader?(e[Vn]=!0,e.abort(),e.socket&&!e.socket.destroyed&&e.socket.destroy(),process.nextTick(Hn,o,n)):(e.destroy(n),e.once("error",o.emit.bind(o,"error")),e.once("close",o.emitClose.bind(o)))}function dr(o,e,t){if(e){let n=Yc(e)?e.size:ih(e).length;o._socket?o._sender._bufferedBytes+=n:o._bufferedAmount+=n}if(t){let n=new Error(`WebSocket is not open: readyState ${o.readyState} (${dt[o.readyState]})`);process.nextTick(t,n)}}function ah(o,e){let t=this[Se];t._closeFrameReceived=!0,t._closeCode=o,e.length===0?t._closeMessage=kn:(t._closeMessage=Buffer.allocUnsafeSlow(e.length),t._closeMessage.set(e)),t._socket[Se]!==void 0&&(t._socket.removeListener("data",Bi),process.nextTick(Aa,t._socket),o===1005?t.close():t.close(o,e))}function lh(){let o=this[Se];o.isPaused||o._socket.resume()}function ch(o){let e=this[Se];e._socket[Se]!==void 0&&(e._socket.removeListener("data",Bi),process.nextTick(Aa,e._socket),e.close(o[Kc])),e._errorEmitted||(e._errorEmitted=!0,e.emit("error",o))}function wa(){this[Se].emitClose()}function hh(o,e){this[Se].emit("message",o,e)}function uh(o){let e=this[Se];e._autoPong&&e.readyState===re.OPEN&&(e._maxPendingAutoPongs>0&&e._pendingAutoPongs>=e._maxPendingAutoPongs?e.terminate():(e._pendingAutoPongs++,e.pong(o,!this._isServer,e._autoPongComplete))),e.emit("ping",o)}function fh(o){o._pendingAutoPongs--}function dh(o){this[Se].emit("pong",o)}function Aa(o){o.resume()}function ph(o){let e=this[Se];e.readyState!==re.CLOSED&&(e.readyState===re.OPEN&&(e._readyState=re.CLOSING,Ca(e)),this._socket.end(),e._errorEmitted||(e._errorEmitted=!0,e.emit("error",o)))}function Ca(o){o._closeTimer=setTimeout(o._socket.destroy.bind(o._socket),o._closeTimeout)}function Ra(){let o=this[Se];if(this.removeListener("close",Ra),this.removeListener("data",Bi),this.removeListener("end",Ia),o._readyState=re.CLOSING,!this._readableState.endEmitted&&!o._closeFrameReceived&&!o._receiver._writableState.errorEmitted&&this._readableState.length!==0){let e=this.read(this._readableState.length);o._receiver.write(e)}o._receiver.end(),this[Se]=void 0,clearTimeout(o._closeTimer),o._receiver._writableState.finished||o._receiver._writableState.errorEmitted?o.emitClose():(o._receiver.on("error",wa),o._receiver.on("finish",wa))}function Bi(o){this[Se]._receiver.write(o)||this.pause()}function Ia(){let o=this[Se];o._readyState=re.CLOSING,o._receiver.end(),this.end()}function Pa(){let o=this[Se];this.removeListener("error",Pa),this.on("error",jc),o&&(o._readyState=re.CLOSING,this.destroy())}});var Fa=Be((Wp,Na)=>{"use strict";var Gp=zi(),{Duplex:mh}=require("stream");function Da(o){o.emit("close")}function gh(){!this.destroyed&&this._writableState.finished&&this.destroy()}function Ua(o){this.removeListener("error",Ua),this.destroy(),this.listenerCount("error")===0&&this.emit("error",o)}function _h(o,e){let t=!0,n=new mh({...e,autoDestroy:!1,emitClose:!1,objectMode:!1,writableObjectMode:!1});return o.on("message",function(s,r){let a=!r&&n._readableState.objectMode?s.toString():s;n.push(a)||o.pause()}),o.once("error",function(s){n.destroyed||(t=!1,n.destroy(s))}),o.once("close",function(){n.destroyed||n.push(null)}),n._destroy=function(i,s){if(o.readyState===o.CLOSED){s(i),process.nextTick(Da,n);return}let r=!1;o.once("error",function(c){r=!0,s(c)}),o.once("close",function(){r||s(i),process.nextTick(Da,n)}),t&&o.terminate()},n._final=function(i){if(o.readyState===o.CONNECTING){o.once("open",function(){n._final(i)});return}o._socket!==null&&(o._socket._writableState.finished?(i(),n._readableState.endEmitted&&n.destroy()):(o._socket.once("finish",function(){i()}),o.close()))},n._read=function(){o.isPaused&&o.resume()},n._write=function(i,s,r){if(o.readyState===o.CONNECTING){o.once("open",function(){n._write(i,s,r)});return}o.send(i,r)},n.on("end",gh),n.on("error",Ua),n}Na.exports=_h});var pr=Be((Xp,Oa)=>{"use strict";var{tokenChars:xh}=cn();function yh(o){let e=new Set,t=-1,n=-1,i=0;for(i;i<o.length;i++){let r=o.charCodeAt(i);if(n===-1&&xh[r]===1)t===-1&&(t=i);else if(i!==0&&(r===32||r===9))n===-1&&t!==-1&&(n=i);else if(r===44){if(t===-1)throw new SyntaxError(`Unexpected character at index ${i}`);n===-1&&(n=i);let a=o.slice(t,n);if(e.has(a))throw new SyntaxError(`The "${a}" subprotocol is duplicated`);e.add(a),t=n=-1}else throw new SyntaxError(`Unexpected character at index ${i}`)}if(t===-1||n!==-1)throw new SyntaxError("Unexpected end of input");let s=o.slice(t,i);if(e.has(s))throw new SyntaxError(`The "${s}" subprotocol is duplicated`);return e.add(s),e}Oa.exports={parse:yh}});var Wa=Be((Yp,Ga)=>{"use strict";var vh=require("events"),ki=require("http"),{Duplex:qp}=require("stream"),{createHash:Sh}=require("crypto"),Ba=Fi(),Wt=ln(),Mh=pr(),bh=zi(),{CLOSE_TIMEOUT:wh,GUID:Th,kWebSocket:Eh}=ht(),Ah=/^[+/0-9A-Za-z]{22}==$/,za=0,ka=1,Ha=2,mr=class extends vh{constructor(e,t){if(super(),e={allowSynchronousEvents:!0,autoPong:!0,maxBufferedChunks:256*1024,maxFragments:16*1024,maxPayload:100*1024*1024,maxPendingAutoPongs:60,skipUTF8Validation:!1,perMessageDeflate:!1,handleProtocols:null,clientTracking:!0,closeTimeout:wh,verifyClient:null,noServer:!1,backlog:null,server:null,host:null,path:null,port:null,WebSocket:bh,...e},e.port==null&&!e.server&&!e.noServer||e.port!=null&&(e.server||e.noServer)||e.server&&e.noServer)throw new TypeError('One and only one of the "port", "server", or "noServer" options must be specified');if(e.port!=null?(this._server=ki.createServer((n,i)=>{let s=ki.STATUS_CODES[426];i.writeHead(426,{Connection:"Upgrade","Content-Length":s.length,"Content-Type":"text/plain",Upgrade:"websocket"}),i.end(s)}),this._server.listen(e.port,e.host,e.backlog,t)):e.server&&(this._server=e.server),this._server){let n=this.emit.bind(this,"connection");this._removeListeners=Ch(this._server,{listening:this.emit.bind(this,"listening"),error:this.emit.bind(this,"error"),upgrade:(i,s,r)=>{this.handleUpgrade(i,s,r,n)}})}e.perMessageDeflate===!0&&(e.perMessageDeflate={}),e.clientTracking&&(this.clients=new Set,this._shouldEmitClose=!1),this.options=e,this._state=za}address(){if(this.options.noServer)throw new Error('The server is operating in "noServer" mode');return this._server?this._server.address():null}close(e){if(this._state===Ha){e&&this.once("close",()=>{e(new Error("The server is not running"))}),process.nextTick(Gn,this);return}if(e&&this.once("close",e),this._state!==ka)if(this._state=ka,this.options.noServer||this.options.server)this._server&&(this._removeListeners(),this._removeListeners=this._server=null),this.clients?this.clients.size?this._shouldEmitClose=!0:process.nextTick(Gn,this):process.nextTick(Gn,this);else{let t=this._server;this._removeListeners(),this._removeListeners=this._server=null,t.close(()=>{Gn(this)})}}shouldHandle(e){if(this.options.path){let t=e.url.indexOf("?");if((t!==-1?e.url.slice(0,t):e.url)!==this.options.path)return!1}return!0}handleUpgrade(e,t,n,i){t.on("error",Va);let s=e.headers["sec-websocket-key"],r=e.headers.upgrade,a=e.headers["sec-websocket-version"];if(e.method!=="GET"){Xt(this,e,t,405,"Invalid HTTP method",{Allow:"GET"});return}if(r===void 0||r.toLowerCase()!=="websocket"){Xt(this,e,t,400,"Invalid Upgrade header");return}if(s===void 0||!Ah.test(s)){Xt(this,e,t,400,"Missing or invalid Sec-WebSocket-Key header");return}if(a!=="13"&&a!=="8"){Xt(this,e,t,400,"Missing or invalid Sec-WebSocket-Version header",{"Sec-WebSocket-Version":"13, 8"});return}if(!this.shouldHandle(e)){Wn(t,400);return}let c=e.headers["sec-websocket-protocol"],l=new Set;if(c!==void 0)try{l=Mh.parse(c)}catch{Xt(this,e,t,400,"Invalid Sec-WebSocket-Protocol header");return}let h=e.headers["sec-websocket-extensions"],u={};if(this.options.perMessageDeflate&&h!==void 0){let f=new Wt({...this.options.perMessageDeflate,isServer:!0,maxPayload:this.options.maxPayload});try{let p=Ba.parse(h);p[Wt.extensionName]&&(f.accept(p[Wt.extensionName]),u[Wt.extensionName]=f)}catch{Xt(this,e,t,400,"Invalid or unacceptable Sec-WebSocket-Extensions header");return}}if(this.options.verifyClient){let f={origin:e.headers[`${a==="8"?"sec-websocket-origin":"origin"}`],secure:!!(e.socket.authorized||e.socket.encrypted),req:e};if(this.options.verifyClient.length===2){this.options.verifyClient(f,(p,m,d,g)=>{if(!p)return Wn(t,m||401,d,g);this.completeUpgrade(u,s,l,e,t,n,i)});return}if(!this.options.verifyClient(f))return Wn(t,401)}this.completeUpgrade(u,s,l,e,t,n,i)}completeUpgrade(e,t,n,i,s,r,a){if(!s.readable||!s.writable)return s.destroy();if(s[Eh])throw new Error("server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration");if(this._state>za)return Wn(s,503);let l=["HTTP/1.1 101 Switching Protocols","Upgrade: websocket","Connection: Upgrade",`Sec-WebSocket-Accept: ${Sh("sha1").update(t+Th).digest("base64")}`],h=new this.options.WebSocket(null,void 0,this.options);if(n.size){let u=this.options.handleProtocols?this.options.handleProtocols(n,i):n.values().next().value;u&&(l.push(`Sec-WebSocket-Protocol: ${u}`),h._protocol=u)}if(e[Wt.extensionName]){let u=e[Wt.extensionName].params,f=Ba.format({[Wt.extensionName]:[u]});l.push(`Sec-WebSocket-Extensions: ${f}`),h._extensions=e}this.emit("headers",l,i),s.write(l.concat(`\r
`).join(`\r
`)),s.removeListener("error",Va),h.setSocket(s,r,{allowSynchronousEvents:this.options.allowSynchronousEvents,maxBufferedChunks:this.options.maxBufferedChunks,maxFragments:this.options.maxFragments,maxPayload:this.options.maxPayload,skipUTF8Validation:this.options.skipUTF8Validation}),this.clients&&(this.clients.add(h),h.on("close",()=>{this.clients.delete(h),this._shouldEmitClose&&!this.clients.size&&process.nextTick(Gn,this)})),a(h,i)}};Ga.exports=mr;function Ch(o,e){for(let t of Object.keys(e))o.on(t,e[t]);return function(){for(let n of Object.keys(e))o.removeListener(n,e[n])}}function Gn(o){o._state=Ha,o.emit("close")}function Va(){this.destroy()}function Wn(o,e,t,n){t=t||ki.STATUS_CODES[e],n={Connection:"close","Content-Type":"text/html","Content-Length":Buffer.byteLength(t),...n},o.once("finish",o.destroy),o.end(`HTTP/1.1 ${e} ${ki.STATUS_CODES[e]}\r
`+Object.keys(n).map(i=>`${i}: ${n[i]}`).join(`\r
`)+`\r
\r
`+t)}function Xt(o,e,t,n,i,s){if(o.listenerCount("wsClientError")){let r=new Error(i);Error.captureStackTrace(r,Xt),o.emit("wsClientError",r,t,e)}else Wn(t,n,i,s)}});var Gl=require("node:http"),Wl=require("node:https"),Xl=require("node:os"),Gs=require("node:fs"),ql=require("node:path"),ko=require("node:crypto");var Rh=wt(Fa(),1),Ih=wt(Fi(),1),Ph=wt(ln(),1),Lh=wt(or(),1),Dh=wt(cr(),1),Uh=wt(pr(),1),Nh=wt(zi(),1),gr=wt(Wa(),1);var fs=0,Ns=1,Mi=2;var ei=1,ao=2;var Hr=100;var Gr=204,Wr=205;var lo=0,co=1,ho=2,ti=3,uo=4,fo=5,po=6,mo=7,go=0;var _o=300;var ni=1e3,Qn=1001,Xr=1002,qr=1003;var gl=1006;var _l=1008;var xo=1009;var yo=1015;var xl=1023;var yl=1028;var ii=2300,ds=2301,hs=2302,Yr=2400,$r=2401,Zr=2402;var vo=0;var So="",Fe="srgb",Jr="srgb-linear",Kr="linear",us="srgb";var Jt=7680;var jr=519;var Qr=35044,Mo=35048;var Ut=2e3,ps=2001;var Kt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _r=Math.PI/180,eo=180/Math.PI;function bi(){let o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[o&255]+Te[o>>8&255]+Te[o>>16&255]+Te[o>>24&255]+"-"+Te[e&255]+Te[e>>8&255]+"-"+Te[e>>16&15|64]+Te[e>>24&255]+"-"+Te[t&63|128]+Te[t>>8&255]+"-"+Te[t>>16&255]+Te[t>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function Z(o,e,t){return Math.max(e,Math.min(t,o))}function Fh(o,e){return(o%e+e)%e}function xr(o,e,t){return(1-t)*o+t*e}function Xn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ne(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}var ee=class o{constructor(e=0,t=0){o.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Z(this.x,e.x,t.x),this.y=Z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Z(this.x,e,t),this.y=Z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=s[r+0],p=s[r+1],m=s[r+2],d=s[r+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=m,e[t+3]=d;return}if(u!==d||c!==f||l!==p||h!==m){let g=1-a,_=c*f+l*p+h*m+u*d,S=_>=0?1:-1,v=1-_*_;if(v>Number.EPSILON){let b=Math.sqrt(v),T=Math.atan2(b,_*S);g=Math.sin(g*T)/b,a=Math.sin(a*T)/b}let y=a*S;if(c=c*g+f*y,l=l*g+p*y,h=h*g+m*y,u=u*g+d*y,g===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[r],f=s[r+1],p=s[r+2],m=s[r+3];return e[t]=a*m+h*u+c*p-l*f,e[t+1]=c*m+h*f+l*u-a*p,e[t+2]=l*m+h*p+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),f=c(n/2),p=c(i/2),m=c(s/2);switch(r){case"XYZ":this._x=f*h*u+l*p*m,this._y=l*p*u-f*h*m,this._z=l*h*m+f*p*u,this._w=l*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+l*p*m,this._y=l*p*u-f*h*m,this._z=l*h*m-f*p*u,this._w=l*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-l*p*m,this._y=l*p*u+f*h*m,this._z=l*h*m+f*p*u,this._w=l*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-l*p*m,this._y=l*p*u+f*h*m,this._z=l*h*m-f*p*u,this._w=l*h*u+f*p*m;break;case"YZX":this._x=f*h*u+l*p*m,this._y=l*p*u+f*h*m,this._z=l*h*m-f*p*u,this._w=l*h*u-f*p*m;break;case"XZY":this._x=f*h*u-l*p*m,this._y=l*p*u-f*h*m,this._z=l*h*m+f*p*u,this._w=l*h*u+f*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(r-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(s+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(s-l)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(r-i)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,r=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*a+i*l-s*c,this._y=i*h+r*c+s*a-n*l,this._z=s*h+r*l+n*c-i*a,this._w=r*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*r+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class o{constructor(e=0,t=0,n=0){o.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xa.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*i-a*n),h=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+c*l+r*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Z(this.x,e.x,t.x),this.y=Z(this.y,e.y,t.y),this.z=Z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Z(this.x,e,t),this.y=Z(this.y,e,t),this.z=Z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,r=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*r-n*c,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yr.copy(this).projectOnVector(e),this.sub(yr)}reflect(e){return this.sub(yr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yr=new w,Xa=new et,W=class o{constructor(e,t,n,i,s,r,a,c,l){o.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,a,c,l)}set(e,t,n,i,s,r,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],m=n[8],d=i[0],g=i[3],_=i[6],S=i[1],v=i[4],y=i[7],b=i[2],T=i[5],A=i[8];return s[0]=r*d+a*S+c*b,s[3]=r*g+a*v+c*T,s[6]=r*_+a*y+c*A,s[1]=l*d+h*S+u*b,s[4]=l*g+h*v+u*T,s[7]=l*_+h*y+u*A,s[2]=f*d+p*S+m*b,s[5]=f*g+p*v+m*T,s[8]=f*_+p*y+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*s*h+n*a*c+i*s*l-i*r*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*r-a*l,f=a*c-h*s,p=l*s-r*c,m=t*u+n*f+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/m;return e[0]=u*d,e[1]=(i*l-h*n)*d,e[2]=(a*n-i*r)*d,e[3]=f*d,e[4]=(h*t-i*c)*d,e[5]=(i*s-a*t)*d,e[6]=p*d,e[7]=(n*c-l*t)*d,e[8]=(r*t-n*s)*d,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*a)+r+e,-i*l,i*c,-i*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vr.makeScale(e,t)),this}rotate(e){return this.premultiply(vr.makeRotation(-e)),this}translate(e,t){return this.premultiply(vr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vr=new W;function vl(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function to(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}var qa={};function no(o){o in qa||(qa[o]=!0,console.warn(o))}var Ya=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$a=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Oh(){let o={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===us&&(i.r=vt(i.r),i.g=vt(i.g),i.b=vt(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===us&&(i.r=En(i.r),i.g=En(i.g),i.b=En(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===So?Kr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return no("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return no("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[Jr]:{primaries:e,whitePoint:n,transfer:Kr,toXYZ:Ya,fromXYZ:$a,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:e,whitePoint:n,transfer:us,toXYZ:Ya,fromXYZ:$a,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),o}var Xe=Oh();function vt(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function En(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var mn,ms=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mn===void 0&&(mn=to("canvas")),mn.width=e.width,mn.height=e.height;let i=mn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=mn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=to("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=vt(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vt(t[n]/255)*255):t[n]=vt(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bh=0,gs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Sr(i[r].image)):s.push(Sr(i[r]))}else s=Sr(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Sr(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?ms.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zh=0,Mr=new w,it=class o extends Kt{constructor(e=o.DEFAULT_IMAGE,t=o.DEFAULT_MAPPING,n=Qn,i=Qn,s=gl,r=_l,a=xl,c=xo,l=o.DEFAULT_ANISOTROPY,h=So){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=bi(),this.name="",this.source=new gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mr).x}get height(){return this.source.getSize(Mr).y}get depth(){return this.source.getSize(Mr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_o)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ni:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case Xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ni:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case Xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};it.DEFAULT_IMAGE=null;it.DEFAULT_MAPPING=_o;it.DEFAULT_ANISOTROPY=1;var jt=class o{constructor(e=0,t=0,n=0,i=1){o.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],m=c[9],d=c[2],g=c[6],_=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-d)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+d)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(p+1)/2,b=(_+1)/2,T=(h+f)/4,A=(u+d)/4,x=(m+g)/4;return v>y&&v>b?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=T/n,s=A/n):y>b?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=T/i,s=x/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=A/s,i=x/s),this.set(n,i,s,t),this}let S=Math.sqrt((g-m)*(g-m)+(u-d)*(u-d)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(u-d)/S,this.z=(f-h)/S,this.w=Math.acos((l+p+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Z(this.x,e.x,t.x),this.y=Z(this.y,e.y,t.y),this.z=Z(this.z,e.z,t.z),this.w=Z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Z(this.x,e,t),this.y=Z(this.y,e,t),this.z=Z(this.z,e,t),this.w=Z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var st=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ke.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ke.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ke.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Ke):Ke.fromBufferAttribute(s,r),Ke.applyMatrix4(e.matrixWorld),this.expandByPoint(Ke);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vi.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vi.copy(n.boundingBox)),Vi.applyMatrix4(e.matrixWorld),this.union(Vi)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ke),Ke.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qn),Hi.subVectors(this.max,qn),gn.subVectors(e.a,qn),_n.subVectors(e.b,qn),xn.subVectors(e.c,qn),At.subVectors(_n,gn),Ct.subVectors(xn,_n),qt.subVectors(gn,xn);let t=[0,-At.z,At.y,0,-Ct.z,Ct.y,0,-qt.z,qt.y,At.z,0,-At.x,Ct.z,0,-Ct.x,qt.z,0,-qt.x,-At.y,At.x,0,-Ct.y,Ct.x,0,-qt.y,qt.x,0];return!br(t,gn,_n,xn,Hi)||(t=[1,0,0,0,1,0,0,0,1],!br(t,gn,_n,xn,Hi))?!1:(Gi.crossVectors(At,Ct),t=[Gi.x,Gi.y,Gi.z],br(t,gn,_n,xn,Hi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ke).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ke).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pt=[new w,new w,new w,new w,new w,new w,new w,new w],Ke=new w,Vi=new st,gn=new w,_n=new w,xn=new w,At=new w,Ct=new w,qt=new w,qn=new w,Hi=new w,Gi=new w,Yt=new w;function br(o,e,t,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){Yt.fromArray(o,s);let a=i.x*Math.abs(Yt.x)+i.y*Math.abs(Yt.y)+i.z*Math.abs(Yt.z),c=e.dot(Yt),l=t.dot(Yt),h=n.dot(Yt);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var kh=new st,Yn=new w,wr=new w,rt=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kh.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yn.subVectors(e,this.center);let t=Yn.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Yn,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yn.copy(e.center).add(wr)),this.expandByPoint(Yn.copy(e.center).sub(wr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mt=new w,Tr=new w,Wi=new w,Rt=new w,Er=new w,Xi=new w,Ar=new w,An=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mt.copy(this.origin).addScaledVector(this.direction,t),mt.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Tr.copy(e).add(t).multiplyScalar(.5),Wi.copy(t).sub(e).normalize(),Rt.copy(this.origin).sub(Tr);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Wi),a=Rt.dot(this.direction),c=-Rt.dot(Wi),l=Rt.lengthSq(),h=Math.abs(1-r*r),u,f,p,m;if(h>0)if(u=r*c-a,f=r*a-c,m=s*h,u>=0)if(f>=-m)if(f<=m){let d=1/h;u*=d,f*=d,p=u*(u+r*f+2*a)+f*(r*u+f+2*c)+l}else f=s,u=Math.max(0,-(r*f+a)),p=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(r*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-r*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(u=Math.max(0,-(r*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+f*(f+2*c)+l);else f=r>0?-s:s,u=Math.max(0,-(r*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Tr).addScaledVector(Wi,f),p}intersectSphere(e,t){mt.subVectors(e.center,this.origin);let n=mt.dot(this.direction),i=mt.dot(mt)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,r,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,mt)!==null}intersectTriangle(e,t,n,i,s){Er.subVectors(t,e),Xi.subVectors(n,e),Ar.crossVectors(Er,Xi);let r=this.direction.dot(Ar),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Rt.subVectors(this.origin,e);let c=a*this.direction.dot(Xi.crossVectors(Rt,Xi));if(c<0)return null;let l=a*this.direction.dot(Er.cross(Rt));if(l<0||c+l>r)return null;let h=-a*Rt.dot(Ar);return h<0?null:this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class o{constructor(e,t,n,i,s,r,a,c,l,h,u,f,p,m,d,g){o.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,a,c,l,h,u,f,p,m,d,g)}set(e,t,n,i,s,r,a,c,l,h,u,f,p,m,d,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=r,_[9]=a,_[13]=c,_[2]=l,_[6]=h,_[10]=u,_[14]=f,_[3]=p,_[7]=m,_[11]=d,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/yn.setFromMatrixColumn(e,0).length(),s=1/yn.setFromMatrixColumn(e,1).length(),r=1/yn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=r*h,p=r*u,m=a*h,d=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=f-d*l,t[9]=-a*c,t[2]=d-f*l,t[6]=m+p*l,t[10]=r*c}else if(e.order==="YXZ"){let f=c*h,p=c*u,m=l*h,d=l*u;t[0]=f+d*a,t[4]=m*a-p,t[8]=r*l,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=p*a-m,t[6]=d+f*a,t[10]=r*c}else if(e.order==="ZXY"){let f=c*h,p=c*u,m=l*h,d=l*u;t[0]=f-d*a,t[4]=-r*u,t[8]=m+p*a,t[1]=p+m*a,t[5]=r*h,t[9]=d-f*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){let f=r*h,p=r*u,m=a*h,d=a*u;t[0]=c*h,t[4]=m*l-p,t[8]=f*l+d,t[1]=c*u,t[5]=d*l+f,t[9]=p*l-m,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){let f=r*c,p=r*l,m=a*c,d=a*l;t[0]=c*h,t[4]=d-f*u,t[8]=m*u+p,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+m,t[10]=f-d*u}else if(e.order==="XZY"){let f=r*c,p=r*l,m=a*c,d=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+d,t[5]=r*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=a*h,t[10]=d*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vh,e,Hh)}lookAt(e,t,n){let i=this.elements;return ze.subVectors(e,t),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),It.crossVectors(n,ze),It.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),It.crossVectors(n,ze)),It.normalize(),qi.crossVectors(ze,It),i[0]=It.x,i[4]=qi.x,i[8]=ze.x,i[1]=It.y,i[5]=qi.y,i[9]=ze.y,i[2]=It.z,i[6]=qi.z,i[10]=ze.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],m=n[2],d=n[6],g=n[10],_=n[14],S=n[3],v=n[7],y=n[11],b=n[15],T=i[0],A=i[4],x=i[8],M=i[12],E=i[1],C=i[5],O=i[9],D=i[13],U=i[2],H=i[6],k=i[10],se=i[14],ce=i[3],q=i[7],J=i[11],Q=i[15];return s[0]=r*T+a*E+c*U+l*ce,s[4]=r*A+a*C+c*H+l*q,s[8]=r*x+a*O+c*k+l*J,s[12]=r*M+a*D+c*se+l*Q,s[1]=h*T+u*E+f*U+p*ce,s[5]=h*A+u*C+f*H+p*q,s[9]=h*x+u*O+f*k+p*J,s[13]=h*M+u*D+f*se+p*Q,s[2]=m*T+d*E+g*U+_*ce,s[6]=m*A+d*C+g*H+_*q,s[10]=m*x+d*O+g*k+_*J,s[14]=m*M+d*D+g*se+_*Q,s[3]=S*T+v*E+y*U+b*ce,s[7]=S*A+v*C+y*H+b*q,s[11]=S*x+v*O+y*k+b*J,s[15]=S*M+v*D+y*se+b*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],m=e[3],d=e[7],g=e[11],_=e[15];return m*(+s*c*u-i*l*u-s*a*f+n*l*f+i*a*p-n*c*p)+d*(+t*c*p-t*l*f+s*r*f-i*r*p+i*l*h-s*c*h)+g*(+t*l*u-t*a*p-s*r*u+n*r*p+s*a*h-n*l*h)+_*(-i*a*h-t*c*u+t*a*f+i*r*u-n*r*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],m=e[12],d=e[13],g=e[14],_=e[15],S=u*g*l-d*f*l+d*c*p-a*g*p-u*c*_+a*f*_,v=m*f*l-h*g*l-m*c*p+r*g*p+h*c*_-r*f*_,y=h*d*l-m*u*l+m*a*p-r*d*p-h*a*_+r*u*_,b=m*u*c-h*d*c-m*a*f+r*d*f+h*a*g-r*u*g,T=t*S+n*v+i*y+s*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=S*A,e[1]=(d*f*s-u*g*s-d*i*p+n*g*p+u*i*_-n*f*_)*A,e[2]=(a*g*s-d*c*s+d*i*l-n*g*l-a*i*_+n*c*_)*A,e[3]=(u*c*s-a*f*s-u*i*l+n*f*l+a*i*p-n*c*p)*A,e[4]=v*A,e[5]=(h*g*s-m*f*s+m*i*p-t*g*p-h*i*_+t*f*_)*A,e[6]=(m*c*s-r*g*s-m*i*l+t*g*l+r*i*_-t*c*_)*A,e[7]=(r*f*s-h*c*s+h*i*l-t*f*l-r*i*p+t*c*p)*A,e[8]=y*A,e[9]=(m*u*s-h*d*s-m*n*p+t*d*p+h*n*_-t*u*_)*A,e[10]=(r*d*s-m*a*s+m*n*l-t*d*l-r*n*_+t*a*_)*A,e[11]=(h*a*s-r*u*s-h*n*l+t*u*l+r*n*p-t*a*p)*A,e[12]=b*A,e[13]=(h*d*i-m*u*i+m*n*f-t*d*f-h*n*g+t*u*g)*A,e[14]=(m*a*i-r*d*i-m*n*c+t*d*c+r*n*g-t*a*g)*A,e[15]=(r*u*i-h*a*i+h*n*c-t*u*c-r*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,a=e.y,c=e.z,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*r,0,l*c-i*a,h*c+i*r,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,r=t._y,a=t._z,c=t._w,l=s+s,h=r+r,u=a+a,f=s*l,p=s*h,m=s*u,d=r*h,g=r*u,_=a*u,S=c*l,v=c*h,y=c*u,b=n.x,T=n.y,A=n.z;return i[0]=(1-(d+_))*b,i[1]=(p+y)*b,i[2]=(m-v)*b,i[3]=0,i[4]=(p-y)*T,i[5]=(1-(f+_))*T,i[6]=(g+S)*T,i[7]=0,i[8]=(m+v)*A,i[9]=(g-S)*A,i[10]=(1-(f+d))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=yn.set(i[0],i[1],i[2]).length(),r=yn.set(i[4],i[5],i[6]).length(),a=yn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],je.copy(this);let l=1/s,h=1/r,u=1/a;return je.elements[0]*=l,je.elements[1]*=l,je.elements[2]*=l,je.elements[4]*=h,je.elements[5]*=h,je.elements[6]*=h,je.elements[8]*=u,je.elements[9]*=u,je.elements[10]*=u,t.setFromRotationMatrix(je),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=Ut,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),m,d;if(c)m=s/(r-s),d=r*s/(r-s);else if(a===Ut)m=-(r+s)/(r-s),d=-2*r*s/(r-s);else if(a===ps)m=-r/(r-s),d=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=d,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=Ut,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i),m,d;if(c)m=1/(r-s),d=r/(r-s);else if(a===Ut)m=-2/(r-s),d=-(r+s)/(r-s);else if(a===ps)m=-1/(r-s),d=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=d,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yn=new w,je=new ue,Vh=new w(0,0,0),Hh=new w(1,1,1),It=new w,qi=new w,ze=new w,Za=new ue,Ja=new et,Ie=class o{constructor(e=0,t=0,n=0,i=o.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Z(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Z(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Z(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Z(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Za.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Za,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ja.setFromEuler(this),this.setFromQuaternion(Ja,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ie.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gh=0,Ka=new w,vn=new et,gt=new ue,Yi=new w,$n=new w,Wh=new w,Xh=new et,ja=new w(1,0,0),Qa=new w(0,1,0),el=new w(0,0,1),tl={type:"added"},qh={type:"removed"},Sn={type:"childadded",child:null},Cr={type:"childremoved",child:null},fe=class o extends Kt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let e=new w,t=new Ie,n=new et,i=new w(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new W}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=o.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=o.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vn.setFromAxisAngle(e,t),this.quaternion.multiply(vn),this}rotateOnWorldAxis(e,t){return vn.setFromAxisAngle(e,t),this.quaternion.premultiply(vn),this}rotateX(e){return this.rotateOnAxis(ja,e)}rotateY(e){return this.rotateOnAxis(Qa,e)}rotateZ(e){return this.rotateOnAxis(el,e)}translateOnAxis(e,t){return Ka.copy(e).applyQuaternion(this.quaternion),this.position.add(Ka.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ja,e)}translateY(e){return this.translateOnAxis(Qa,e)}translateZ(e){return this.translateOnAxis(el,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yi.copy(e):Yi.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gt.lookAt($n,Yi,this.up):gt.lookAt(Yi,$n,this.up),this.quaternion.setFromRotationMatrix(gt),i&&(gt.extractRotation(i.matrixWorld),vn.setFromRotationMatrix(gt),this.quaternion.premultiply(vn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tl),Sn.child=e,this.dispatchEvent(Sn),Sn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qh),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gt.multiply(e.parent.matrixWorld)),e.applyMatrix4(gt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tl),Sn.child=e,this.dispatchEvent(Sn),Sn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($n,e,Wh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($n,Xh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){let a=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),u=r(e.shapes),f=r(e.skeletons),p=r(e.animations),m=r(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};fe.DEFAULT_UP=new w(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qe=new w,_t=new w,Rr=new w,xt=new w,Mn=new w,bn=new w,nl=new w,Ir=new w,Pr=new w,Lr=new w,Dr=new jt,Ur=new jt,Nr=new jt,Dt=class o{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Qe.subVectors(e,t),i.cross(Qe);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Qe.subVectors(i,t),_t.subVectors(n,t),Rr.subVectors(e,t);let r=Qe.dot(Qe),a=Qe.dot(_t),c=Qe.dot(Rr),l=_t.dot(_t),h=_t.dot(Rr),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,m=(r*h-a*c)*f;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,xt)===null?!1:xt.x>=0&&xt.y>=0&&xt.x+xt.y<=1}static getInterpolation(e,t,n,i,s,r,a,c){return this.getBarycoord(e,t,n,i,xt)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,xt.x),c.addScaledVector(r,xt.y),c.addScaledVector(a,xt.z),c)}static getInterpolatedAttribute(e,t,n,i,s,r){return Dr.setScalar(0),Ur.setScalar(0),Nr.setScalar(0),Dr.fromBufferAttribute(e,t),Ur.fromBufferAttribute(e,n),Nr.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Dr,s.x),r.addScaledVector(Ur,s.y),r.addScaledVector(Nr,s.z),r}static isFrontFacing(e,t,n,i){return Qe.subVectors(n,t),_t.subVectors(e,t),Qe.cross(_t).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qe.subVectors(this.c,this.b),_t.subVectors(this.a,this.b),Qe.cross(_t).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return o.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return o.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return o.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return o.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return o.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Mn.subVectors(i,n),bn.subVectors(s,n),Ir.subVectors(e,n);let c=Mn.dot(Ir),l=bn.dot(Ir);if(c<=0&&l<=0)return t.copy(n);Pr.subVectors(e,i);let h=Mn.dot(Pr),u=bn.dot(Pr);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return r=c/(c-h),t.copy(n).addScaledVector(Mn,r);Lr.subVectors(e,s);let p=Mn.dot(Lr),m=bn.dot(Lr);if(m>=0&&p<=m)return t.copy(s);let d=p*l-c*m;if(d<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(bn,a);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return nl.subVectors(s,i),a=(u-h)/(u-h+(p-m)),t.copy(i).addScaledVector(nl,a);let _=1/(g+d+f);return r=d*_,a=f*_,t.copy(n).addScaledVector(Mn,r).addScaledVector(bn,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pt={h:0,s:0,l:0},$i={h:0,s:0,l:0};function Fr(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Xe.workingColorSpace){if(e=Fh(e,1),t=Z(t,0,1),n=Z(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Fr(r,s,e+1/3),this.g=Fr(r,s,e),this.b=Fr(r,s,e-1/3)}return Xe.colorSpaceToWorking(this,i),this}setStyle(e,t=Fe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fe){let n=Sl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vt(e.r),this.g=vt(e.g),this.b=vt(e.b),this}copyLinearToSRGB(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fe){return Xe.workingToColorSpace(Ee.copy(this),e),Math.round(Z(Ee.r*255,0,255))*65536+Math.round(Z(Ee.g*255,0,255))*256+Math.round(Z(Ee.b*255,0,255))}getHexString(e=Fe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Ee.copy(this),t);let n=Ee.r,i=Ee.g,s=Ee.b,r=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+r)/2;if(a===r)c=0,l=0;else{let u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Ee.copy(this),t),e.r=Ee.r,e.g=Ee.g,e.b=Ee.b,e}getStyle(e=Fe){Xe.workingToColorSpace(Ee.copy(this),e);let t=Ee.r,n=Ee.g,i=Ee.b;return e!==Fe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Pt),this.setHSL(Pt.h+e,Pt.s+t,Pt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pt),e.getHSL($i);let n=xr(Pt.h,$i.h,t),i=xr(Pt.s,$i.s,t),s=xr(Pt.l,$i.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ee=new X;X.NAMES=Sl;var Yh=0,St=class extends Kt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=ei,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gr,this.blendDst=Wr,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=ti,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jt,this.stencilZFail=Jt,this.stencilZPass=Jt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ei&&(n.blending=this.blending),this.side!==fs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gr&&(n.blendSrc=this.blendSrc),this.blendDst!==Wr&&(n.blendDst=this.blendDst),this.blendEquation!==Hr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ti&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jt&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Jt&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Jt&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let a in s){let c=s[a];delete c.metadata,r.push(c)}return r}if(t){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ye=class extends St{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new X(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ie,this.combine=go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pe=new w,Zi=new ee,$h=0,qe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$h++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qr,this.updateRanges=[],this.gpuType=yo,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zi.fromBufferAttribute(this,t),Zi.applyMatrix3(e),this.setXY(t,Zi.x,Zi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pe.fromBufferAttribute(this,t),pe.applyMatrix3(e),this.setXYZ(t,pe.x,pe.y,pe.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pe.fromBufferAttribute(this,t),pe.applyMatrix4(e),this.setXYZ(t,pe.x,pe.y,pe.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pe.fromBufferAttribute(this,t),pe.applyNormalMatrix(e),this.setXYZ(t,pe.x,pe.y,pe.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pe.fromBufferAttribute(this,t),pe.transformDirection(e),this.setXYZ(t,pe.x,pe.y,pe.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ne(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ne(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ne(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ne(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ne(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ne(t,this.array),n=Ne(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ne(t,this.array),n=Ne(n,this.array),i=Ne(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ne(t,this.array),n=Ne(n,this.array),i=Ne(i,this.array),s=Ne(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qr&&(e.usage=this.usage),e}};var xs=class extends qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ys=class extends qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ne=class extends qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zh=0,We=new ue,Or=new fe,wn=new w,ke=new st,Zn=new st,Me=new w,be=class o extends Kt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vl(e)?ys:xs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new W().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return We.makeRotationFromQuaternion(e),this.applyMatrix4(We),this}rotateX(e){return We.makeRotationX(e),this.applyMatrix4(We),this}rotateY(e){return We.makeRotationY(e),this.applyMatrix4(We),this}rotateZ(e){return We.makeRotationZ(e),this.applyMatrix4(We),this}translate(e,t,n){return We.makeTranslation(e,t,n),this.applyMatrix4(We),this}scale(e,t,n){return We.makeScale(e,t,n),this.applyMatrix4(We),this}lookAt(e){return Or.lookAt(e),Or.updateMatrix(),this.applyMatrix4(Or.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wn).negate(),this.translate(wn.x,wn.y,wn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new st);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];ke.setFromBufferAttribute(s),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,ke.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){let n=this.boundingSphere.center;if(ke.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];Zn.setFromBufferAttribute(a),this.morphTargetsRelative?(Me.addVectors(ke.min,Zn.min),ke.expandByPoint(Me),Me.addVectors(ke.max,Zn.max),ke.expandByPoint(Me)):(ke.expandByPoint(Zn.min),ke.expandByPoint(Zn.max))}ke.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Me.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Me));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Me.fromBufferAttribute(a,l),c&&(wn.fromBufferAttribute(e,l),Me.add(wn)),i=Math.max(i,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],c=[];for(let x=0;x<n.count;x++)a[x]=new w,c[x]=new w;let l=new w,h=new w,u=new w,f=new ee,p=new ee,m=new ee,d=new w,g=new w;function _(x,M,E){l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,E),f.fromBufferAttribute(s,x),p.fromBufferAttribute(s,M),m.fromBufferAttribute(s,E),h.sub(l),u.sub(l),p.sub(f),m.sub(f);let C=1/(p.x*m.y-m.x*p.y);isFinite(C)&&(d.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(C),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(C),a[x].add(d),a[M].add(d),a[E].add(d),c[x].add(g),c[M].add(g),c[E].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let x=0,M=S.length;x<M;++x){let E=S[x],C=E.start,O=E.count;for(let D=C,U=C+O;D<U;D+=3)_(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new w,y=new w,b=new w,T=new w;function A(x){b.fromBufferAttribute(i,x),T.copy(b);let M=a[x];v.copy(M),v.sub(b.multiplyScalar(b.dot(M))).normalize(),y.crossVectors(T,M);let C=y.dot(c[x])<0?-1:1;r.setXYZW(x,v.x,v.y,v.z,C)}for(let x=0,M=S.length;x<M;++x){let E=S[x],C=E.start,O=E.count;for(let D=C,U=C+O;D<U;D+=3)A(e.getX(D+0)),A(e.getX(D+1)),A(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new w,s=new w,r=new w,a=new w,c=new w,l=new w,h=new w,u=new w;if(e)for(let f=0,p=e.count;f<p;f+=3){let m=e.getX(f+0),d=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,g),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,d),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(d,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Me.fromBufferAttribute(e,t),Me.normalize(),e.setXYZ(t,Me.x,Me.y,Me.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,m=0;for(let d=0,g=c.length;d<g;d++){a.isInterleavedBufferAttribute?p=c[d]*a.data.stride+a.offset:p=c[d]*h;for(let _=0;_<h;_++)f[m++]=l[p++]}return new qe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new o,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},il=new ue,$t=new An,Ji=new rt,sl=new w,Ki=new w,ji=new w,Qi=new w,Br=new w,es=new w,rl=new w,ts=new w,le=class extends fe{constructor(e=new be,t=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){es.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Br.fromBufferAttribute(u,e),r?es.addScaledVector(Br,h):es.addScaledVector(Br.sub(t),h))}t.add(es)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ji.copy(n.boundingSphere),Ji.applyMatrix4(s),$t.copy(e.ray).recast(e.near),!(Ji.containsPoint($t.origin)===!1&&($t.intersectSphere(Ji,sl)===null||$t.origin.distanceToSquared(sl)>(e.far-e.near)**2))&&(il.copy(s).invert(),$t.copy(e.ray).applyMatrix4(il),!(n.boundingBox!==null&&$t.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$t)))}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,d=f.length;m<d;m++){let g=f[m],_=r[g.materialIndex],S=Math.max(g.start,p.start),v=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=S,b=v;y<b;y+=3){let T=a.getX(y),A=a.getX(y+1),x=a.getX(y+2);i=ns(this,_,e,n,l,h,u,T,A,x),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,p.start),d=Math.min(a.count,p.start+p.count);for(let g=m,_=d;g<_;g+=3){let S=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);i=ns(this,r,e,n,l,h,u,S,v,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,d=f.length;m<d;m++){let g=f[m],_=r[g.materialIndex],S=Math.max(g.start,p.start),v=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let y=S,b=v;y<b;y+=3){let T=y,A=y+1,x=y+2;i=ns(this,_,e,n,l,h,u,T,A,x),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,p.start),d=Math.min(c.count,p.start+p.count);for(let g=m,_=d;g<_;g+=3){let S=g,v=g+1,y=g+2;i=ns(this,r,e,n,l,h,u,S,v,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Jh(o,e,t,n,i,s,r,a){let c;if(e.side===Ns?c=n.intersectTriangle(r,s,i,!0,a):c=n.intersectTriangle(i,s,r,e.side===fs,a),c===null)return null;ts.copy(a),ts.applyMatrix4(o.matrixWorld);let l=t.ray.origin.distanceTo(ts);return l<t.near||l>t.far?null:{distance:l,point:ts.clone(),object:o}}function ns(o,e,t,n,i,s,r,a,c,l){o.getVertexPosition(a,Ki),o.getVertexPosition(c,ji),o.getVertexPosition(l,Qi);let h=Jh(o,e,t,n,Ki,ji,Qi,rl);if(h){let u=new w;Dt.getBarycoord(rl,Ki,ji,Qi,u),i&&(h.uv=Dt.getInterpolatedAttribute(i,a,c,l,u,new ee)),s&&(h.uv1=Dt.getInterpolatedAttribute(s,a,c,l,u,new ee)),r&&(h.normal=Dt.getInterpolatedAttribute(r,a,c,l,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new w,materialIndex:0};Dt.getNormal(Ki,ji,Qi,f.normal),h.face=f,h.barycoord=u}return h}var tt=class o extends be{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let c=[],l=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function m(d,g,_,S,v,y,b,T,A,x,M){let E=y/A,C=b/x,O=y/2,D=b/2,U=T/2,H=A+1,k=x+1,se=0,ce=0,q=new w;for(let J=0;J<k;J++){let Q=J*C-D;for(let N=0;N<H;N++){let R=N*E-O;q[d]=R*S,q[g]=Q*v,q[_]=U,l.push(q.x,q.y,q.z),q[d]=0,q[g]=0,q[_]=T>0?1:-1,h.push(q.x,q.y,q.z),u.push(N/A),u.push(1-J/x),se+=1}}for(let J=0;J<x;J++)for(let Q=0;Q<A;Q++){let N=f+Q+H*J,R=f+Q+H*(J+1),B=f+(Q+1)+H*(J+1),K=f+(Q+1)+H*J;c.push(N,R,K),c.push(R,B,K),ce+=6}a.addGroup(p,ce,M),p+=ce,f+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bo(o){let e={};for(let t in o){e[t]={};for(let n in o[t]){let i=o[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Le(o){let e={};for(let t=0;t<o.length;t++){let n=bo(o[t]);for(let i in n)e[i]=n[i]}return e}function Kh(o){let e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}var jh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends St{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jh,this.fragmentShader=Qh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bo(e.uniforms),this.uniformsGroups=Kh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ri=class extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Ut,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Lt=new w,ol=new ee,al=new ee,oi=class extends ri{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Lt.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Lt.x,Lt.y).multiplyScalar(-e/Lt.z),Lt.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Lt.x,Lt.y).multiplyScalar(-e/Lt.z)}getViewSize(e,t){return this.getViewBounds(e,ol,al),t.subVectors(al,ol)}setViewOffset(e,t,n,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_r*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/c,t-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var me=class extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ai=class o{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new X(e),this.density=t}clone(){return new o(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var li=class extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ie,this.environmentIntensity=1,this.environmentRotation=new Ie,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var vs=class extends it{constructor(e=null,t=1,n=1,i,s,r,a,c,l=qr,h=qr,u,f){super(null,r,a,c,l,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class extends qe{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tn=new ue,ll=new ue,is=[],cl=new st,eu=new ue,Jn=new le,Kn=new rt,Qt=class extends le{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,eu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new st),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tn),cl.copy(e.boundingBox).applyMatrix4(Tn),this.boundingBox.union(cl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tn),Kn.copy(e.boundingSphere).applyMatrix4(Tn),this.boundingSphere.union(Kn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Jn.geometry=this.geometry,Jn.material=this.material,Jn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kn.copy(this.boundingSphere),Kn.applyMatrix4(n),e.ray.intersectsSphere(Kn)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Tn),ll.multiplyMatrices(n,Tn),Jn.matrixWorld=ll,Jn.raycast(e,is);for(let r=0,a=is.length;r<a;r++){let c=is[r];c.instanceId=s,c.object=this,t.push(c)}is.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(i*this.count),i,this.count,yl,yo));let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,c=i*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zr=new w,tu=new w,nu=new W,yt=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=zr.subVectors(n,t).cross(tu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(zr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nu.getNormalMatrix(e),i=this.coplanarPoint(zr).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zt=new rt,iu=new ee(.5,.5),ss=new w,Ss=class{constructor(e=new yt,t=new yt,n=new yt,i=new yt,s=new yt,r=new yt){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ut,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],p=s[7],m=s[8],d=s[9],g=s[10],_=s[11],S=s[12],v=s[13],y=s[14],b=s[15];if(i[0].setComponents(l-r,p-h,_-m,b-S).normalize(),i[1].setComponents(l+r,p+h,_+m,b+S).normalize(),i[2].setComponents(l+a,p+u,_+d,b+v).normalize(),i[3].setComponents(l-a,p-u,_-d,b-v).normalize(),n)i[4].setComponents(c,f,g,y).normalize(),i[5].setComponents(l-c,p-f,_-g,b-y).normalize();else if(i[4].setComponents(l-c,p-f,_-g,b-y).normalize(),t===Ut)i[5].setComponents(l+c,p+f,_+g,b+y).normalize();else if(t===ps)i[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zt.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zt.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zt)}intersectsSprite(e){Zt.center.set(0,0,0);let t=iu.distanceTo(e.center);return Zt.radius=.7071067811865476+t,Zt.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zt)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ss.x=i.normal.x>0?e.max.x:e.min.x,ss.y=i.normal.y>0?e.max.y:e.min.y,ss.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ss)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ms=class extends St{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new X(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bs=new w,ws=new w,hl=new ue,jn=new An,rs=new rt,kr=new w,ul=new w,hi=class extends fe{constructor(e=new be,t=new Ms){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)bs.fromBufferAttribute(t,i-1),ws.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=bs.distanceTo(ws);e.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rs.copy(n.boundingSphere),rs.applyMatrix4(i),rs.radius+=s,e.ray.intersectsSphere(rs)===!1)return;hl.copy(i).invert(),jn.copy(e.ray).applyMatrix4(hl);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let d=p,g=m-1;d<g;d+=l){let _=h.getX(d),S=h.getX(d+1),v=os(this,e,jn,c,_,S,d);v&&t.push(v)}if(this.isLineLoop){let d=h.getX(m-1),g=h.getX(p),_=os(this,e,jn,c,d,g,m-1);_&&t.push(_)}}else{let p=Math.max(0,r.start),m=Math.min(f.count,r.start+r.count);for(let d=p,g=m-1;d<g;d+=l){let _=os(this,e,jn,c,d,d+1,d);_&&t.push(_)}if(this.isLineLoop){let d=os(this,e,jn,c,m-1,p,m-1);d&&t.push(d)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function os(o,e,t,n,i,s,r){let a=o.geometry.attributes.position;if(bs.fromBufferAttribute(a,i),ws.fromBufferAttribute(a,s),t.distanceSqToSegment(bs,ws,kr,ul)>n)return;kr.applyMatrix4(o.matrixWorld);let l=e.ray.origin.distanceTo(kr);if(!(l<e.near||l>e.far))return{distance:l,point:ul.clone().applyMatrix4(o.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:o}}var Cn=class extends St{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new X(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fl=new ue,io=new An,as=new rt,ls=new w,ui=class extends fe{constructor(e=new be,t=new Cn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere),as.applyMatrix4(i),as.radius+=s,e.ray.intersectsSphere(as)===!1)return;fl.copy(i).invert(),io.copy(e.ray).applyMatrix4(fl);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let m=f,d=p;m<d;m++){let g=l.getX(m);ls.fromBufferAttribute(u,g),dl(ls,g,c,i,e,t,this)}}else{let f=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let m=f,d=p;m<d;m++)ls.fromBufferAttribute(u,m),dl(ls,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function dl(o,e,t,n,i,s,r){let a=io.distanceSqToPoint(o);if(a<t){let c=new w;io.closestPointToPoint(o,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var fi=class extends it{constructor(e,t,n,i,s,r,a,c,l){super(e,t,n,i,s,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class o extends be{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],c=[],l=new w,h=new ee;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[f]/e+1)/2,h.y=(r[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mt=class o extends be{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],p=[],m=0,d=[],g=n/2,_=0;S(),r===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(p,2));function S(){let y=new w,b=new w,T=0,A=(t-e)/n;for(let x=0;x<=s;x++){let M=[],E=x/s,C=E*(t-e)+e;for(let O=0;O<=i;O++){let D=O/i,U=D*c+a,H=Math.sin(U),k=Math.cos(U);b.x=C*H,b.y=-E*n+g,b.z=C*k,u.push(b.x,b.y,b.z),y.set(H,A,k).normalize(),f.push(y.x,y.y,y.z),p.push(D,1-E),M.push(m++)}d.push(M)}for(let x=0;x<i;x++)for(let M=0;M<s;M++){let E=d[M][x],C=d[M+1][x],O=d[M+1][x+1],D=d[M][x+1];(e>0||M!==0)&&(h.push(E,C,D),T+=3),(t>0||M!==s-1)&&(h.push(C,O,D),T+=3)}l.addGroup(_,T,0),_+=T}function v(y){let b=m,T=new ee,A=new w,x=0,M=y===!0?e:t,E=y===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,g*E,0),f.push(0,E,0),p.push(.5,.5),m++;let C=m;for(let O=0;O<=i;O++){let U=O/i*c+a,H=Math.cos(U),k=Math.sin(U);A.x=M*k,A.y=g*E,A.z=M*H,u.push(A.x,A.y,A.z),f.push(0,E,0),T.x=H*.5+.5,T.y=k*.5*E+.5,p.push(T.x,T.y),m++}for(let O=0;O<i;O++){let D=b+O,U=C+O;y===!0?h.push(U,U+1,D):h.push(U+1,U,D),x+=3}l.addGroup(_,x,y===!0?1:2),_+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pi=class o extends be{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];a(i),l(n),h(),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(s.slice(),3)),this.setAttribute("uv",new ne(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let v=new w,y=new w,b=new w;for(let T=0;T<t.length;T+=3)p(t[T+0],v),p(t[T+1],y),p(t[T+2],b),c(v,y,b,S)}function c(S,v,y,b){let T=b+1,A=[];for(let x=0;x<=T;x++){A[x]=[];let M=S.clone().lerp(y,x/T),E=v.clone().lerp(y,x/T),C=T-x;for(let O=0;O<=C;O++)O===0&&x===T?A[x][O]=M:A[x][O]=M.clone().lerp(E,O/C)}for(let x=0;x<T;x++)for(let M=0;M<2*(T-x)-1;M++){let E=Math.floor(M/2);M%2===0?(f(A[x][E+1]),f(A[x+1][E]),f(A[x][E])):(f(A[x][E+1]),f(A[x+1][E+1]),f(A[x+1][E]))}}function l(S){let v=new w;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(S),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function h(){let S=new w;for(let v=0;v<s.length;v+=3){S.x=s[v+0],S.y=s[v+1],S.z=s[v+2];let y=g(S)/2/Math.PI+.5,b=_(S)/Math.PI+.5;r.push(y,1-b)}m(),u()}function u(){for(let S=0;S<r.length;S+=6){let v=r[S+0],y=r[S+2],b=r[S+4],T=Math.max(v,y,b),A=Math.min(v,y,b);T>.9&&A<.1&&(v<.2&&(r[S+0]+=1),y<.2&&(r[S+2]+=1),b<.2&&(r[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function p(S,v){let y=S*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function m(){let S=new w,v=new w,y=new w,b=new w,T=new ee,A=new ee,x=new ee;for(let M=0,E=0;M<s.length;M+=9,E+=6){S.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),y.set(s[M+6],s[M+7],s[M+8]),T.set(r[E+0],r[E+1]),A.set(r[E+2],r[E+3]),x.set(r[E+4],r[E+5]),b.copy(S).add(v).add(y).divideScalar(3);let C=g(b);d(T,E+0,S,C),d(A,E+2,v,C),d(x,E+4,y,C)}}function d(S,v,y,b){b<0&&S.x===1&&(r[v]=S.x-1),y.x===0&&y.z===0&&(r[v]=b/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function _(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.vertices,e.indices,e.radius,e.details)}},mi=class o extends pi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new o(e.radius,e.detail)}};var gi=class o extends pi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new o(e.radius,e.detail)}};var Nt=class o extends be{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,p=[],m=[],d=[],g=[];for(let _=0;_<h;_++){let S=_*f-r;for(let v=0;v<l;v++){let y=v*u-s;m.push(y,-S,0),d.push(0,0,1),g.push(v/a),g.push(1-_/c)}}for(let _=0;_<c;_++)for(let S=0;S<a;S++){let v=S+l*_,y=S+l*(_+1),b=S+1+l*(_+1),T=S+1+l*_;p.push(v,y,T),p.push(y,b,T)}this.setIndex(p),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.width,e.height,e.widthSegments,e.heightSegments)}};var en=class o extends be{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+a,Math.PI),l=0,h=[],u=new w,f=new w,p=[],m=[],d=[],g=[];for(let _=0;_<=n;_++){let S=[],v=_/n,y=0;_===0&&r===0?y=.5/t:_===n&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let T=b/t;u.x=-e*Math.cos(i+T*s)*Math.sin(r+v*a),u.y=e*Math.cos(r+v*a),u.z=e*Math.sin(i+T*s)*Math.sin(r+v*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),d.push(f.x,f.y,f.z),g.push(T+y,1-v),S.push(l++)}h.push(S)}for(let _=0;_<n;_++)for(let S=0;S<t;S++){let v=h[_][S+1],y=h[_][S],b=h[_+1][S],T=h[_+1][S+1];(_!==0||r>0)&&p.push(v,y,T),(_!==n-1||c<Math.PI)&&p.push(y,b,T)}this.setIndex(p),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pe=class extends St{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new X(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ie,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var _i=class extends St{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new X(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ie,this.combine=go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function cs(o,e){return!o||o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function su(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}var tn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ts=class extends tn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yr,endingEnd:Yr}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],c=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case $r:s=e,a=2*t-n;break;case Zr:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $r:r=e,c=2*n-t;break;case Zr:r=1,c=n+i[1]-i[0];break;default:r=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),d=m*m,g=d*m,_=-f*g+2*f*d-f*m,S=(1+f)*g+(-1.5-2*f)*d+(-.5+f)*m+1,v=(-1-p)*g+(1.5+p)*d+.5*m,y=p*g-p*d;for(let b=0;b!==a;++b)s[b]=_*r[h+b]+S*r[l+b]+v*r[c+b]+y*r[u+b];return s}},Es=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)s[f]=r[l+f]*u+r[c+f]*h;return s}},As=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ve=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new As(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Es(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ts(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ii:t=this.InterpolantFactoryMethodDiscrete;break;case ds:t=this.InterpolantFactoryMethodLinear;break;case hs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ii;case this.InterpolantFactoryMethodLinear:return ds;case this.InterpolantFactoryMethodSmooth:return hs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),e=!1;break}r=c}if(i!==void 0&&su(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===hs,s=e.length-1,r=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let m=0;m!==n;++m){let d=t[u+m];if(d!==t[f+m]||d!==t[p+m]){c=!0;break}}}if(c){if(a!==r){e[r]=e[a];let u=a*n,f=r*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[a+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ve.prototype.ValueTypeName="";Ve.prototype.TimeBufferType=Float32Array;Ve.prototype.ValueBufferType=Float32Array;Ve.prototype.DefaultInterpolation=ds;var Ft=class extends Ve{constructor(e,t,n){super(e,t,n)}};Ft.prototype.ValueTypeName="bool";Ft.prototype.ValueBufferType=Array;Ft.prototype.DefaultInterpolation=ii;Ft.prototype.InterpolantFactoryMethodLinear=void 0;Ft.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends Ve{constructor(e,t,n,i){super(e,t,n,i)}};Cs.prototype.ValueTypeName="color";var Rs=class extends Ve{constructor(e,t,n,i){super(e,t,n,i)}};Rs.prototype.ValueTypeName="number";var Is=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)et.slerpFlat(s,0,r,l-a,r,l,c);return s}},xi=class extends Ve{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Is(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ot=class extends Ve{constructor(e,t,n){super(e,t,n)}};Ot.prototype.ValueTypeName="string";Ot.prototype.ValueBufferType=Array;Ot.prototype.DefaultInterpolation=ii;Ot.prototype.InterpolantFactoryMethodLinear=void 0;Ot.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends Ve{constructor(e,t,n,i){super(e,t,n,i)}};Ps.prototype.ValueTypeName="vector";var Ls=class{constructor(e,t,n){let i=this,s=!1,r=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ml=new Ls,Ds=class{constructor(e){this.manager=e!==void 0?e:Ml,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi=class extends fe{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new X(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},vi=class extends yi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new X(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vr=new ue,pl=new w,ml=new w,so=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=xo,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;pl.setFromMatrixPosition(e.matrixWorld),t.position.copy(pl),ml.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ml),t.updateMatrixWorld(),Vr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vr,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Us=class extends ri{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ro=class extends so{constructor(){super(new Us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Si=class extends yi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new ro}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var wo="\\[\\]\\.:\\/",ru=new RegExp("["+wo+"]","g"),To="[^"+wo+"]",ou="[^"+wo.replace("\\.","")+"]",au=/((?:WC+[\/:])*)/.source.replace("WC",To),lu=/(WCOD+)?/.source.replace("WCOD",ou),cu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",To),hu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",To),uu=new RegExp("^"+au+lu+cu+hu+"$"),fu=["material","materials","bones","map"],oo=class{constructor(e,t,n){let i=n||oe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},oe=class o{constructor(e,t,n){this.path=t,this.parsedPath=n||o.parseTrackName(t),this.node=o.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new o.Composite(e,t,n):new o(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ru,"")}static parseTrackName(e){let t=uu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);fu.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=o.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=oo;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zp=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var du=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,mu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_u=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Su=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Mu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Eu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Au=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Cu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Du=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Fu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ou=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Bu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,zu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ku=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,qu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$u=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ju=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ku=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ju=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ef=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,of=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,af=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ff=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,df=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,pf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,bf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ef=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Af=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,If=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ff=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Of=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$f=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Kf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,jf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Qf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ed=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,td=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nd=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,id=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,od=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ad=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ld=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,fd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pd=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vd=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Sd=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Md=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Td=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ed=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ad=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Cd=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rd=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Id=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pd=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ld=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dd=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ud=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Nd=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fd=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Od=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Bd=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zd=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kd=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vd=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Hd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Y={alphahash_fragment:du,alphahash_pars_fragment:pu,alphamap_fragment:mu,alphamap_pars_fragment:gu,alphatest_fragment:_u,alphatest_pars_fragment:xu,aomap_fragment:yu,aomap_pars_fragment:vu,batching_pars_vertex:Su,batching_vertex:Mu,begin_vertex:bu,beginnormal_vertex:wu,bsdfs:Tu,iridescence_fragment:Eu,bumpmap_pars_fragment:Au,clipping_planes_fragment:Cu,clipping_planes_pars_fragment:Ru,clipping_planes_pars_vertex:Iu,clipping_planes_vertex:Pu,color_fragment:Lu,color_pars_fragment:Du,color_pars_vertex:Uu,color_vertex:Nu,common:Fu,cube_uv_reflection_fragment:Ou,defaultnormal_vertex:Bu,displacementmap_pars_vertex:zu,displacementmap_vertex:ku,emissivemap_fragment:Vu,emissivemap_pars_fragment:Hu,colorspace_fragment:Gu,colorspace_pars_fragment:Wu,envmap_fragment:Xu,envmap_common_pars_fragment:qu,envmap_pars_fragment:Yu,envmap_pars_vertex:$u,envmap_physical_pars_fragment:of,envmap_vertex:Zu,fog_vertex:Ju,fog_pars_vertex:Ku,fog_fragment:ju,fog_pars_fragment:Qu,gradientmap_pars_fragment:ef,lightmap_pars_fragment:tf,lights_lambert_fragment:nf,lights_lambert_pars_fragment:sf,lights_pars_begin:rf,lights_toon_fragment:af,lights_toon_pars_fragment:lf,lights_phong_fragment:cf,lights_phong_pars_fragment:hf,lights_physical_fragment:uf,lights_physical_pars_fragment:ff,lights_fragment_begin:df,lights_fragment_maps:pf,lights_fragment_end:mf,logdepthbuf_fragment:gf,logdepthbuf_pars_fragment:_f,logdepthbuf_pars_vertex:xf,logdepthbuf_vertex:yf,map_fragment:vf,map_pars_fragment:Sf,map_particle_fragment:Mf,map_particle_pars_fragment:bf,metalnessmap_fragment:wf,metalnessmap_pars_fragment:Tf,morphinstance_vertex:Ef,morphcolor_vertex:Af,morphnormal_vertex:Cf,morphtarget_pars_vertex:Rf,morphtarget_vertex:If,normal_fragment_begin:Pf,normal_fragment_maps:Lf,normal_pars_fragment:Df,normal_pars_vertex:Uf,normal_vertex:Nf,normalmap_pars_fragment:Ff,clearcoat_normal_fragment_begin:Of,clearcoat_normal_fragment_maps:Bf,clearcoat_pars_fragment:zf,iridescence_pars_fragment:kf,opaque_fragment:Vf,packing:Hf,premultiplied_alpha_fragment:Gf,project_vertex:Wf,dithering_fragment:Xf,dithering_pars_fragment:qf,roughnessmap_fragment:Yf,roughnessmap_pars_fragment:$f,shadowmap_pars_fragment:Zf,shadowmap_pars_vertex:Jf,shadowmap_vertex:Kf,shadowmask_pars_fragment:jf,skinbase_vertex:Qf,skinning_pars_vertex:ed,skinning_vertex:td,skinnormal_vertex:nd,specularmap_fragment:id,specularmap_pars_fragment:sd,tonemapping_fragment:rd,tonemapping_pars_fragment:od,transmission_fragment:ad,transmission_pars_fragment:ld,uv_pars_fragment:cd,uv_pars_vertex:hd,uv_vertex:ud,worldpos_vertex:fd,background_vert:dd,background_frag:pd,backgroundCube_vert:md,backgroundCube_frag:gd,cube_vert:_d,cube_frag:xd,depth_vert:yd,depth_frag:vd,distanceRGBA_vert:Sd,distanceRGBA_frag:Md,equirect_vert:bd,equirect_frag:wd,linedashed_vert:Td,linedashed_frag:Ed,meshbasic_vert:Ad,meshbasic_frag:Cd,meshlambert_vert:Rd,meshlambert_frag:Id,meshmatcap_vert:Pd,meshmatcap_frag:Ld,meshnormal_vert:Dd,meshnormal_frag:Ud,meshphong_vert:Nd,meshphong_frag:Fd,meshphysical_vert:Od,meshphysical_frag:Bd,meshtoon_vert:zd,meshtoon_frag:kd,points_vert:Vd,points_frag:Hd,shadow_vert:Gd,shadow_frag:Wd,sprite_vert:Xd,sprite_frag:qd},L={common:{diffuse:{value:new X(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new X(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new X(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},bl={basic:{uniforms:Le([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:Le([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new X(0)}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:Le([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:Le([L.common,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.roughnessmap,L.metalnessmap,L.fog,L.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:Le([L.common,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.gradientmap,L.fog,L.lights,{emissive:{value:new X(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:Le([L.common,L.bumpmap,L.normalmap,L.displacementmap,L.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:Le([L.points,L.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:Le([L.common,L.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:Le([L.common,L.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:Le([L.common,L.bumpmap,L.normalmap,L.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:Le([L.sprite,L.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distanceRGBA:{uniforms:Le([L.common,L.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distanceRGBA_vert,fragmentShader:Y.distanceRGBA_frag},shadow:{uniforms:Le([L.lights,L.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};bl.physical={uniforms:Le([bl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var nn=(1+Math.sqrt(5))/2,Rn=1/nn,Cy=[new w(-nn,Rn,0),new w(nn,Rn,0),new w(-Rn,0,nn),new w(Rn,0,nn),new w(0,nn,-Rn),new w(0,nn,Rn),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];var Ry=new Float32Array(16),Iy=new Float32Array(9),Py=new Float32Array(4);var Ly={[lo]:co,[ho]:po,[uo]:mo,[ti]:fo,[co]:lo,[po]:ho,[mo]:uo,[fo]:ti};var{sin:P,cos:F,PI:I,abs:z,min:ie,max:Ae,sqrt:Uy,atan2:ye,hypot:de}=Math,we=2*I,$=(o,e,t)=>Ae(e,ie(t,o)),G=(o=0,e=0,t=0)=>new w(o,e,t);function Bt(o){return()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296}var bt=[["\u0422-72\u0411",1,1450,64,340,3.8,8687733,3.65,6.65,6,5.25,0],["Leopard 2A6",1,1530,68,365,4.3,7767670,3.73,7.4,7,5.8,1],["M1A2 Abrams",2,1840,57,390,4.7,11968894,3.75,7.6,7,5.1,2],["\u0422-90\u041C",1,1610,60,370,4.25,7766880,3.68,6.9,6,5.35,3],["\u0418\u0421-3",2,1980,42,480,5.8,6584422,3.37,6.9,6,4.85,4],["Tiger II",2,2160,38,435,5.15,10326904,3.78,7.45,9,5.6,5],["\u0422-34-85",1,1210,59,255,2.7,7573869,3.1,6.05,5,4.1,6],["M41 Bulldog",0,980,78,185,1.9,7440258,3.25,5.8,5,4.4,7],["AMX-13",0,820,85,155,1.5,10721912,2.7,4.95,5,4.1,8],["\u0411\u0422-7",0,760,91,120,1.1,8229480,2.45,5.35,4,2.55,9],["M109",3,1040,54,570,6.6,10263420,3.2,6.6,7,5.8,10],["2\u04213 \u0410\u043A\u0430\u0446\u0438\u044F",3,1100,58,530,6.1,7374188,3.25,6.8,6,5.25,11],["Challenger 2",2,1920,56,400,4.65,10984318,3.72,7.6,7,5.9,12],["Leclerc",1,1480,72,350,4.15,8292979,3.66,7.3,6,5.6,13],["\u0422-80\u0411\u0412",1,1520,70,355,4.2,7307362,3.55,6.9,6,5.4,14],["M4 Sherman",1,1220,52,250,2.9,8357728,3.1,6,6,3.6,15],["M18 Hellcat",0,800,88,200,2.1,7832927,2.9,5.7,5,4.5,16],["\u0411\u0420\u042D\u041C-1",5,1320,55,13,.112,7174751,3.6,7.1,6,1.5,17],["\u041C\u0438-24",4,840,190,14,.17,7109468,5,10.6,0,4.2,18],["AH-64D Apache",4,760,175,15,.19,6187090,4.9,10.2,0,4,19],["UH-1H Huey",4,640,145,11,.145,6713690,4.4,9.4,0,3,20]].map(([o,e,t,n,i,s,r,a,c,l,h,u])=>({name:o,type:e,hp:t,speed:n,dmg:i,reload:s,paint:r,w:a,l:c,n:l,gun:h,id:u,...e===4?{heli:!0}:{},...e===5?{mgOnly:!0,crates:14}:{}})),ot=[{key:"sandbags",name:"\u041C\u0435\u0448\u043A\u0438 \u0441 \u043F\u0435\u0441\u043A\u043E\u043C",cost:2,hp:400,w:4.6,d:1.7,h:1.55,desc:"\u0411\u0430\u0440\u0440\u0438\u043A\u0430\u0434\u0430 \u043E\u0442 \u043E\u0433\u043D\u044F \u0438 \u0442\u0435\u0445\u043D\u0438\u043A\u0438"},{key:"hedgehog",name:"\u041F\u0440\u043E\u0442\u0438\u0432\u043E\u0442\u0430\u043D\u043A\u043E\u0432\u044B\u0439 \u0451\u0436",cost:2,hp:300,r:1.45,h:1.6,desc:"\u0421\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u0440\u0435\u0433\u0440\u0430\u0434\u0430 \u0434\u043B\u044F \u0442\u0430\u043D\u043A\u043E\u0432"},{key:"mg",name:"\u041F\u0443\u043B\u0435\u043C\u0451\u0442\u043D\u0430\u044F \u0442\u043E\u0447\u043A\u0430",cost:3,hp:240,r:1.4,h:1.9,desc:"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u043C\u0435\u043B\u043A\u0438\u0439 \u0443\u0440\u043E\u043D",gun:{dmg:7,interval:.15,range:115,speed:320,gravity:6,turn:2.6,spread:.022,muzzle:1.5}},{key:"at",name:"\u041F\u0440\u043E\u0442\u0438\u0432\u043E\u0442\u0430\u043D\u043A\u043E\u0432\u0430\u044F \u043F\u0443\u0448\u043A\u0430",cost:4,hp:300,r:1.5,h:2,desc:"\u041F\u0440\u044F\u043C\u043E\u0439 \u043E\u0433\u043E\u043D\u044C, 150 \u0435\u0434. \u0437\u0430 2,3 \u0441",gun:{dmg:150,interval:2.3,range:190,speed:170,gravity:30,turn:1.15,spread:.01,muzzle:2.5,blast:.85,splash:3.2}},{key:"aa",name:"\u0417\u0435\u043D\u0438\u0442\u043D\u0430\u044F \u043F\u0443\u0448\u043A\u0430",cost:4,hp:280,r:1.5,h:2.2,desc:"\u041F\u0440\u043E\u0442\u0438\u0432 \u0432\u0435\u0440\u0442\u043E\u043B\u0451\u0442\u043E\u0432 \u0438 \u0442\u0430\u043D\u043A\u043E\u0432",gun:{dmg:26,interval:.4,range:185,speed:260,gravity:8,turn:2.2,spread:.014,muzzle:2.3,preferAir:!0,blast:.45}},{key:"mortar",name:"\u041C\u0438\u043D\u043E\u043C\u0451\u0442",cost:4,hp:220,r:1.4,h:1.8,desc:"\u041D\u0430\u0432\u0435\u0441\u043D\u043E\u0439 \u043E\u0433\u043E\u043D\u044C, \u043E\u0441\u043A\u043E\u043B\u043A\u0438 7,5 \u043C",gun:{dmg:120,interval:3.6,range:230,minRange:28,gravity:42,turn:.9,arc:!0,muzzle:1.7,blast:1.8,splash:7.5}}],In=[2722303,15681596],wl=new Pe({vertexColors:!0,roughness:.82,metalness:.16,flatShading:!0}),Ao=new Map;function Fs(o,e){if(!Ao.has(o)){let t=e();Ao.set(o,t.index?t.toNonIndexed():t)}return Ao.get(o)}var ge=(o,e)=>new X(o).multiplyScalar(e),ae=class{constructor(){this.p=[],this.c=[]}tri(e,t,n,i){this.p.push(...e,...t,...n);let s=new X(i);for(let r=0;r<3;r++)this.c.push(s.r,s.g,s.b)}add(e,t,n,i,s,r,a,c,l=0,h=0,u=0){let f=new X(t),p=e.attributes.position,m=new et().setFromEuler(new Ie(l,h,u,"YXZ")),d=G();for(let g=0;g<p.count;g++)d.fromBufferAttribute(p,g),d.set(d.x*r,d.y*a,d.z*c).applyQuaternion(m),this.p.push(n+d.x,i+d.y,s+d.z),this.c.push(f.r,f.g,f.b)}box(...e){this.add(Fs("box",()=>new tt),...e)}cyl(e,t,n,i,s,r,a=12,c=0,l=0,h=1,u=0){this.add(Fs(a+":"+h,()=>new Mt(h,1,1,a)),e,t,n,i,s,r,s,c,u,l)}rock(...e){this.add(Fs("rock",()=>new mi),...e)}plate(e,t,n,i,s,r,a=.78,c=0,l=.16){let h=(p,m,d)=>[[-.5+l,.5],[.5-l,.5],[.5,.5-l],[.5,-.5+l],[.5-l,-.5],[-.5+l,-.5],[-.5,-.5],[-.5,.5-l]].map(([g,_])=>[g*i*p,m,d+_*r*p]),u=h(1,t,n),f=h(a,t+s,n+c);for(let p=0;p<8;p++){let m=(p+1)%8;this.tri(u[p],u[m],f[p],e),this.tri(f[p],u[m],f[m],e),this.tri(f[p],f[m],[0,t+s,n+c],e),this.tri(u[m],u[p],[0,t,n],e)}}mesh(e=!0,t=wl){let n=new be;n.setAttribute("position",new ne(this.p,3)),n.setAttribute("color",new ne(this.c,3)),n.computeVertexNormals();let i=new le(n,t);return i.castShadow=e,i.receiveShadow=!0,i}};function Yd(o,e,t,n,i,s){for(let r=0;r<10;r++){let a=r*I/5,c=(r+1)*I/5,l=r%2?i*.42:i,h=(r+1)%2?i*.42:i;o.tri([e,t,n],[e+P(a)*l,t,n+F(a)*l],[e+P(c)*h,t,n+F(c)*h],s)}}var Co=new Map;function Tl(o,e,t=!0){if(o.type===4)return Zd(o,e,t);if(o.type===5)return Jd(o,e,t);let{id:n,w:i,l:s,n:r,gun:a,type:c,paint:l}=o,h=[n,e,t].join();if(Co.has(h))return Co.get(h).clone();let u=new ae,f=new ae,p=new ae,m=Bt(52+n),d=In[e],g=2107436,_=1317664,S=4739415,v=ge(l,.62),y=ge(l,1.25),b=n<4||n===12||n===13,T=c===3,A=c===0,x=b?1.52:T?1.89:A?1.31:1.55,M=i*[.8,.89,.92,.89,.85,.77,.71,.72,.69,.58,.96,.89,.88,.86,.8,.74,.66][n],E=M*[1,1.35,1.39,1.18,1.1,1.36,1.27,1.32,1.3,1.04,1.2,1.12,1.36,1.26,1.15,1.16,1.1][n],C=[.79,.94,.87,.82,.92,1.18,1.1,1,.95,.9,1.42,1.29,1.12,.98,.86,.88,.8][n],O=[.19,.19,.19,.19,.19,.19,.79,.19,-.91,.19,-1.24,-1.24,.18,.16,.12,.08,.05][n],D=ie(.5,(s-1.6)/(r-1)*.49),U=i*.185;u.plate(v,.27,0,i*.69,.87,s*.96,1.05,0,.06),u.plate(l,.9,0,i*.96,x-.9,s,.88,-.16,.06),u.box(v,0,x-.035,0,i*.79,.09,s*.82);for(let N of[-1,1]){let R=N*(i/2-U/2);u.box(_,R,.62,0,U*.84,.78,s-1);for(let B of[-1,1])u.box(g,R,.555+B*.49,0,U,.125,s-1),u.cyl(_,R,.56,B*(s/2-.5),.55,U,14,0,I/2),u.cyl(S,R+N*U*.46,.56,B*(s/2-.5),.345,U*.12,12,0,I/2);for(let B=0;B<r;B++){let K=(B/(r-1)-.5)*(s-1.65);if(u.cyl(_,R+N*.058,D+.095,K,D,U*.92,t?16:9,0,I/2),u.cyl(v,R+N*U*.55,D+.095,K,D*.8,.105,t?14:8,0,I/2),t){u.cyl(l,R+N*U*.62,D+.095,K,D*.48,.094,12,0,I/2),u.cyl(g,R+N*U*.7,D+.095,K,.092,.055,10,0,I/2);for(let he=0;he<8;he++)u.cyl(S,R+N*U*.656,D+.095+D*.62*P(he*I/4),K+D*.62*F(he*I/4),.031,.066,5,0,I/2)}}if(t)for(let B of[-1,1]){for(let K=-(s-1)/2;K<(s-1)/2;K+=.185)u.box(S,R,.56+B*.505,K,U+.055,.118,.123);for(let K=0;K<10;K++){let he=I*(K+.5)/10;u.box(S,R,.56+.52*F(he),B*(s/2-.5+.52*P(he)),U+.06,.117,.123,B*he),u.box(g,R,.56+.58*F(he),B*(s/2-.5+.58*P(he)),U*.72,.055,.091,B*he)}}if(u.box(v,R,1.16,0,U+.12,.102,s*.98),b||n===5||n===14)for(let B=0;B<7;B++){let K=(B-3)*s*.13;if(u.box(g,N*i*.5,.975,K,.093,.51,s*.129),u.box(B===4?d:ge(l,.68+m()*.42),N*i*.516,1.065,K,.14,.49,s*.124,0,0,N*.14),t)for(let he of[-1,1])u.box(S,N*i*.541,1.21,K+he*s*.045,.04,.055,.073)}if(u.box(l,R,1.26,-s*.26,U,.23,s*.38),u.box(d,R,1.29,s*.32,U,.26,.28),u.box(v,R,1.22,s*.455,U,.17,.45,.28),u.box(g,R,1.34,s*.404,.39,.2,.17),u.box(16773055,R,1.35,s*.418,.292,.11,.08),u.box(11677473,R,1.29,-s*.46,.26,.13,.09),!b&&n!==9&&n!==15&&n!==16&&u.cyl(v,R,1.42,-s*.26,.214,s*.32,12,I/2),t){for(let B=0;B<10;B++)u.box(g,N*i*.172,x+.023,-s*.39+B*.09,i*.244,.046,.054);for(let B=0;B<4;B++)u.box(ge(l,.78+m()*.5),N*(.22+B*.31),x-.16,s*.408,.289,.14,.69,.29);u.box(v,N*.76,.81,s*.48,.22,.21,.23)}}if(n===14)for(let N=0;N<5;N++)for(let R=0;R<2;R++)u.box(ge(l,.7),(N-2)*i*.17,x-.24-R*.28,s*.315-R*.03,i*.15,.25,.15,-.5);if((n===15||n===16)&&Yd(u,0,x+.016,s*.24,n===15?.52:.46,15855330),u.cyl(g,0,x,O,M*.435,.23,18),[0,4,9,14,15].includes(n)){if(f.cyl(l,0,C*.24,0,M*.5,C*.43,16,0,0,.93),f.cyl(l,0,C*.62,0,M*.467,C*.47,16,0,0,.66),f.cyl(y,0,C*.9,0,M*.314,C*.12,16,0,0,.86),n===14){for(let N=0;N<7;N++){let R=(N-3)*.33,B=P(R)*M*.45,K=F(R)*E*.4;f.box(ge(l,.72),B,C*.4,K,.34,.26,.18,0,R)}for(let N=0;N<5;N++){let R=(N-2)*.42,B=P(R)*M*.33,K=F(R)*E*.31;f.box(ge(l,.8),B,C*.74,K,.34,.2,.2,0,R,-.35)}}}else f.plate(v,.02,0,M*.92,C*.34,E*.94,1.08,-.03),f.plate(l,C*.36,-.03,M,C*.64,E,n===10?.95:n===1?.79:.83,-.1,n===2?.22:.135);for(let N of[-1,1]){if(b){for(let R=0;R<5;R++){let B=N*(.25+R*.276),K=P(B)*M*.473,he=F(B)*E*.46;(n===1||n===2)&&(he=E*(.476-R*.061),K=N*M*(.128+R*.082),B=N*.64),f.box(ge(l,.82+.42*m()),K,.51,he,M*.136,.45,n===1?.49:.31,-.27,B),t&&f.box(v,K,.29,he,.343,.17,.28,.46,B)}if(f.box(v,N*M*.49,.48,-E*.207,.32,.54,E*.45),t)for(let R=0;R<4;R++)f.box(ge(l,.75+m()*.55),N*M*.52,.51,-E*(.06+R*.1),.341,.49,E*.091)}else f.box(v,N*M*.445,C*.49,-E*.157,.19,.41,E*.46);if(f.box(d,N*M*.46,C*.55,-E*.218,b?.477:.27,C*.594,.295),f.box(15527905,N*M*.46,C*.55,-E*.31,b?.48:.272,C*.594,.061),t)for(let R=0;R<4;R++)f.cyl(g,N*M*.486,.63,.1+R*.109,.062,.28,7,.39,-N*.85);f.cyl(v,N*M*.192,C+.04,-.2,M*.141,.145,12),(N<0||!t)&&f.cyl(l,N*M*.192,C+.145,-.2,M*.133,.091,12),f.box(g,N*M*.19,C+.21,.007,.32,.122,.14),f.box(6331054,N*M*.19,C+.217,.085,.24,.064,.03)}if(t){f.cyl(S,M*.29,C+.09,-E*.29,.071,.29),f.cyl(g,M*.29,C+.91,-E*.29,.017,1.58,5,-.095),f.box(v,0,C*.55,-E*.465,M*.693,C*.55,.39);for(let N=0;N<6;N++)f.box(S,(N-2.5)*M*.122,C*.55,-E*.47,.056,C*.583,.427);if(n!==9&&(f.cyl(S,-M*.2,C+.327,-.237,.054,.4),f.box(g,-M*.2,C+.563,-.16,.174,.21,.66),f.box(v,-M*.2-.16,C+.55,-.17,.23,.26,.29),f.cyl(g,-M*.2,C+.6,.53,.04,.93,8,I/2)),n===12)for(let N of[-1,1])f.box(v,N*M*.51,C*.46,-E*.17,.22,C*.42,E*.34),f.box(ge(l,.82),N*M*.53,C*.46,-E*.17,.2,C*.34,E*.28);n===13&&(f.box(v,0,C*.5,-E*.52,M*.74,C*.46,.34),f.box(d,0,C*.5,-E*.55,M*.3,C*.4,.06))}let k=A?.087:T?.169:.128;p.box(v,0,0,E*.394,.64,C*.65,.62);function se(N,R,B,K){p.cyl(K,0,0,N,B,R,t?16:9,I/2)}se(a*.5,a,k,l),se(E*.51,.92,k*1.52,v),se(a*.673,.48,k*1.26,v),se(a-.51,.155,k*1.025,d),se(a-.69,.071,k*1.024,15724509),se(a-.13,.31,k*1.29,v),(T||n===5||n===4||n===8||n===16)&&(p.box(v,0,0,a-.142,k*3.1,k*2.9,.55),p.box(g,0,0,a-.145,k*3.14,k*1.67,.27)),se(a+.038,.19,k*1.14,S),se(a+.138,.016,k*.87,527630);let ce=new me,q=u.mesh(),J=f.mesh(),Q=p.mesh();if(ce.add(q,J),J.add(Q),J.position.set(0,x+.05,O),Q.position.y=C*.547,t){let N=new ae;N.cyl(l,0,0,M*.133,M*.133,.091,12);let R=N.mesh();R.position.set(M*.192,C+.145,-.2-M*.133),J.add(R)}return Co.set(h,ce),ce.clone()}var $d=new Pe({color:11109711,roughness:.88}),Ny=new Pe({color:8018996,roughness:.9});function Zd(o,e,t=!0){let{id:n,w:i,l:s,paint:r}=o,a=In[e],c=Bt(83+n),l=2041644,h=2572623,u=4937052,f=ge(r,.6),p=ge(r,1.22),m=1712164,d=new ae,g=new ae,_=new ae,S=new me,v=s,y=1.55,b=s*.3,T=n===20?4:n===19?4.3:4.4,A=n===20?2:n===19?4:5;if(d.box(r,0,y,s*.06,i*.42,1.3,s*.38),d.box(f,0,y-.68,s*.06,i*.34,.3,s*.34),n===20){d.box(r,0,y+.1,s*.27,i*.36,1.1,s*.15),d.box(r,0,y+.02,s*.36,i*.27,.95,.1),d.box(h,0,y+.3,s*.345,i*.3,.56,.12,-.25),d.box(h,0,y+.04,s*.35,i*.32,.46,.14,-.15),d.box(r,0,y+.9,s*.04,i*.34,.42,s*.2);for(let R of[-1,1])d.box(h,R*(i*.21+.02),y+.3,s*.12,.05,.5,.9)}else if(n===18){d.box(r,0,y+.05,s*.25,i*.36,1,s*.16),d.box(h,0,y+.26,s*.31,i*.27,.52,.42,-.4),d.box(h,0,y+.62,s*.21,i*.27,.5,.42,-.3),d.box(f,0,y+.82,s*.02,i*.38,.5,s*.22);for(let R of[-1,1])d.cyl(l,R*i*.21,y+.78,s*.06,.16,.3,10,0,I/2)}else{d.box(r,0,y+.02,s*.22,i*.34,1.05,s*.2),d.box(h,0,y+.3,s*.29,i*.25,.52,.6,-.35),d.box(h,0,y+.62,s*.16,i*.24,.46,.5,-.25),d.box(l,0,y-.42,s*.34,i*.22,.5,.55);for(let R of[-1,1])d.box(f,R*i*.3,y+.72,s*.02,i*.2,.5,s*.34)}d.box(r,0,y+.3,-s*.19,i*.2,.52,s*.17),d.box(r,0,y+.34,-s*.31,i*.14,.42,b+.15),d.box(f,0,y+.35,-s*.4,i*.1,.34,s*.12),d.box(f,0,y+.36,-s*.42,i*.34,.06,s*.06),d.box(a,0,y+.98,-s*.41,.16,1.45,s*.09,-.32),d.box(a,0,y+.4,-s*.36,i*.15,.16,s*.09);for(let R of[-1,1])d.cyl(l,R*i*.17,y+.62,-s*.08,.13,.55,8,I/2);if(n!==20)for(let R of[-1,1]){d.box(r,R*i*.31,y+.1,s*.08,i*.28,.13,s*.12);for(let B=0;B<2;B++){let K=R*i*(.33+B*.15),he=s*(.03+B*.04);if(d.box(l,K,y-.04,he,.1,.26,.5),n===18||B===0)d.cyl(5069382,K,y-.26,he,.2,1.45,10,I/2);else for(let $s=-1;$s<=1;$s++)d.box(l,K+$s*.1,y-.24,he,.09,.2,.75)}}if(n===20)for(let R of[-1,1]){d.cyl(u,R*i*.24,.12,s*.05,.075,s*.46,8,I/2);for(let B of[-.14,.2])d.cyl(u,R*i*.2,.42,s*B,.05,.62,6,0,R*.28)}else{for(let R of[-1,1])d.cyl(l,R*i*.23,.34,s*.02,.33,.22,12,0,I/2),d.cyl(u,R*i*.26,.34,s*.02,.16,.24,10,0,I/2);n===19?(d.cyl(l,0,.2,-s*.4,.2,.14,10,0,I/2),d.cyl(u,0,.45,-s*.38,.05,.5,6)):d.cyl(l,0,.34,s*.3,.28,.2,10,0,I/2)}for(let R of[-1,1])d.box(a,R*i*.215,y+.05,s*.06,.03,.24,s*.3);d.cyl(l,0,y+1.02,0,.19,.38,10),d.cyl(u,0,y+1.22,0,.28,.1,12);let x=new ae;for(let R=0;R<A;R++){let B=R*we/A;x.box(m,P(B)*T*.5,0,F(B)*T*.5,.32,.05,T,0,B),x.box(a,P(B)*T*.93,0,F(B)*T*.93,.325,.055,T*.13,0,B)}x.cyl(l,0,0,0,.24,.16,10);let M=x.mesh();M.position.set(0,y+1.28,0);let E=new ae,C=n===18?.95:n===19?.9:.8,O=n===20?2:3;for(let R=0;R<O;R++){let B=R*we/O;E.box(m,0,F(B)*C*.5,P(B)*C*.5,.05,C,.2,B)}E.cyl(l,0,0,0,.1,.18,8,0,I/2);let D=E.mesh();D.position.set(-i*.1,y+.98,-s*.43),n===19&&(d.cyl(f,0,y+1.52,0,.34,.28,14),d.cyl(u,0,y+1.7,0,.16,.08,10));let U=new me,H=new me,k=0,se=y-.5,ce=s*.33;if(n===20&&(k=i*.34,se=y+.02,ce=s*.02),n===18){g.cyl(l,0,-.05,0,.2,.3,10);for(let R=0;R<4;R++){let B=R*I/2;_.cyl(l,P(B)*.055,0,.72,.042,1.45,6,I/2),_.cyl(u,P(B)*.055,0,1.42,.05,.14,6,I/2)}_.box(f,0,0,.02,.34,.3,.5),_.cyl(u,0,-.16,-.1,.14,.2,8,0,I/2)}else n===19?(g.cyl(l,0,-.05,0,.18,.26,10),_.box(f,0,0,.05,.3,.28,.5),_.cyl(l,0,0,.85,.055,1.6,8,I/2),_.cyl(u,0,0,1.62,.075,.18,8,I/2)):(g.box(u,0,0,0,.16,.24,.24),g.box(l,0,.14,-.1,.1,.34,.1),_.box(f,0,0,.1,.22,.24,.5),_.cyl(l,0,0,.7,.045,1.25,8,I/2),_.cyl(u,0,0,1.3,.06,.14,8,I/2),_.box(u,.16,-.04,.05,.18,.26,.3));let q=g.mesh(),J=_.mesh();J.position.y=0,U.add(J),U.position.set(k,se,ce);let Q=d.mesh();S.add(Q,U,M,D);let N=new le(new di(T*1.02,44),new Ye({color:12044500,transparent:!0,opacity:.16,side:Mi,depthWrite:!1}));return N.rotation.x=-I/2,N.position.set(0,y+1.3,0),S.add(N),S.userData={rotor:M,tailRotor:D,turret:U,gun:H},S}function Jd(o,e,t=!0){let{w:n,l:i,n:s,paint:r}=o,a=In[e],c=Bt(117),l=2107436,h=1317664,u=4739415,f=ge(r,.62),p=ge(r,1.25),m=5858154,d=new ae,g=new ae,_=new ae,S=new me,v=1.5,y=ie(.5,(i-1.6)/(s-1)*.49),b=n*.19;d.plate(f,.27,0,n*.69,.87,i*.96,1.05,0,.06),d.plate(r,.9,0,n*.96,v-.9,i,.88,-.16,.06),d.box(f,0,v-.035,0,n*.79,.09,i*.82);for(let D of[-1,1]){let U=D*(n/2-b/2);d.box(h,U,.62,0,b*.84,.78,i-1);for(let H of[-1,1])d.box(l,U,.555+H*.49,0,b,.125,i-1),d.cyl(h,U,.56,H*(i/2-.5),.55,b,14,0,I/2),d.cyl(u,U+D*b*.46,.56,H*(i/2-.5),.345,b*.12,12,0,I/2);for(let H=0;H<s;H++){let k=(H/(s-1)-.5)*(i-1.65);d.cyl(h,U+D*.058,y+.095,k,y,b*.92,14,0,I/2),d.cyl(f,U+D*b*.55,y+.095,k,y*.8,.105,12,0,I/2),d.cyl(r,U+D*b*.62,y+.095,k,y*.48,.094,10,0,I/2),d.cyl(l,U+D*b*.7,y+.095,k,.092,.055,8,0,I/2)}for(let H of[-1,1])d.box(u,U,.56+H*.505,0,b+.055,.118,i-1);d.box(f,U,1.16,0,b+.12,.102,i*.98);for(let H=0;H<7;H++){let k=(H-3)*i*.13;d.box(l,D*n*.5,.975,k,.093,.51,i*.129),d.box(H===4?a:ge(r,.7+c()*.4),D*n*.516,1.065,k,.14,.49,i*.124,0,0,D*.14)}for(let H=0;H<4;H++)d.box(ge(r,.78+c()*.5),D*(.22+H*.31),v-.16,i*.4,.289,.14,.66,.29);d.box(a,D*n*.49,1.32,i*.28,b+.05,.24,.3)}d.box(m,0,.66,i*.5+.95,n*1.06,1.05,.16,.42,0,0),d.box(p,0,1.13,i*.5+.75,n*1.02,.16,.2,.42,0,0),d.box(l,0,.24,i*.5+1.12,n*1.02,.18,.1,.42,0,0);for(let D of[-1,1])d.box(u,D*n*.33,.74,i*.5+.3,.16,.18,1.2,.1);d.box(m,0,v+.12,-i*.27,.56,.36,.72),d.box(a,0,v+.33,-i*.27,.5,.12,.5),d.box(m,0,v+.82,-i*.32,.2,2.3,.22,-.5,0,0),d.box(l,0,v+.8,-i*.31,.26,.5,.26,-.5,0,0),d.box(u,0,v+.42,-i*.2,.14,1.15,.14,-.3,0,0),d.box(l,0,v+.95,-i*.32-.95,.045,1.55,.045),d.box(m,0,v+.14,-i*.32-.95,.22,.2,.22),g.cyl(r,0,.08,0,.84,.2,14,0,0,.9),g.box(f,0,.26,0,1.1,.38,1),g.box(m,0,.46,.48,.9,.46,.08,-.15),g.cyl(u,0,.34,-.42,.2,.12,10);let T=new ae;T.cyl(l,0,0,.75,.05,1.5,8,I/2),T.cyl(f,0,0,.32,.078,.62,8,I/2),T.box(u,.2,-.04,-.12,.22,.26,.4);let A=d.mesh(),x=new me,M=T.mesh();M.position.set(0,.5,.15),x.add(M);let E=new ae;E.box(f,0,0,0,.46,.07,.46),E.box(a,0,.035,0,.2,.02,.2);let C=E.mesh();C.position.set(.26,.5,-.24),x.add(C),x.position.set(0,v+.05,.5),S.add(A,x);let O=[];for(let[D,U,H]of[[-.72,.3,-.42],[.72,.3,-.42],[0,.3,-1.08],[0,.3,.02]]){let k=new le(Fs("box",()=>new tt),$d);k.scale.set(.84,.56,.9),k.position.set(D,v+U,H),k.castShadow=k.receiveShadow=!0,S.add(k),O.push(k)}return S.userData={turret:x,gun:M,cargo:O},S}function Ro(o,e,t=!1){let n=In[e],i=p=>t?16777215:p,s=t?new Pe({color:6750088,transparent:!0,opacity:.55,depthWrite:!1,roughness:.9}):wl,r=new ae,a=new me,c=[12232572,11048299,12759433,10259042];if(o==="sandbags"){for(let p=0;p<3;p++){let m=.3+p*.44,d=p%2?.18:-.18;for(let g=0;g<4;g++){let _=(g-1.5)*1.15+(p%2?.14:-.14);r.box(i(c[(g+p)%4]),_,m,d*.9,.98,.43,1.08,0,g%2?.07:-.07,0),r.box(i(c[(g+p+1)%4]),_,m,-d*.9,.98,.43,.95,0,g%2?-.07:.07,0)}}for(let p of[-1,1])r.box(i(7297596),p*2.22,.76,0,.15,1.52,.15);return r.box(i(9074256),0,1.44,0,1.2,.16,1.1,0,.2),a.add(r.mesh(!t,s)),a}if(o==="hedgehog"){for(let p=0;p<3;p++)r.box(i(5989997),0,.82,0,.25,2.75,.25,.61,p*we/3,0);r.box(i(3094590),0,.82,0,.58,.58,.58,.35,.4,.3);for(let p=0;p<3;p++){let m=p*we/3;r.box(i(3818570),P(m)*.62,1.42,F(m)*.62,.12,.22,.32,.61,m,0)}return a.add(r.mesh(!t,s)),a}let l=new ae,h=new ae;if(o==="mg"){for(let d of[-1,1]){for(let g=0;g<2;g++)r.box(i(c[g%2?0:2]),d*(.45+g*.55),.28,.86,.56,.42,.5,0,d*.05,0);for(let g=0;g<2;g++)r.box(i(c[g%2?1:3]),d*(.45+g*.55),.28,-.86,.56,.42,.5,0,d*.05,0);r.box(i(c[1]),d*.95,.68,0,.5,.42,1.68,0,0,0)}for(let d=0;d<2;d++)r.box(i(c[d%2?0:2]),0,.28,.86,.9,.42,.5,0,0,0);r.cyl(i(3094590),0,.72,0,.15,1.25,8),l.box(i(4739415),0,.1,0,.46,.3,.52),l.box(i(5858154),0,.26,.44,.95,.6,.08,-.18,0,0),l.box(i(n),0,.3,.485,.3,.18,.03,-.18,0,0),l.box(i(4015949),.36,.02,-.05,.28,.32,.44),h.cyl(i(2041644),0,0,.75,.075,1.5,8,I/2),h.cyl(i(4937052),0,0,.5,.115,.66,8,I/2),h.cyl(i(5858154),0,0,1.46,.1,.14,8,I/2);let p=new me,m=h.mesh(!t,s);return m.position.y=.08,p.add(m,l.mesh(!1,s)),p.position.set(0,1.38,0),a.add(r.mesh(!t,s),p),a.userData={turret:p,gun:m,gunLen:1.5},a}if(o==="at"){for(let d of[-1,1]){r.box(i(4739415),d*.32,.26,-1.05,.2,.2,2,.12,d*.14,0),r.box(i(3094590),d*.5,.14,-2,.34,.16,.4),r.cyl(i(1317664),d*.82,.48,0,.47,.22,14,0,I/2),r.cyl(i(4739415),d*.94,.48,0,.24,.12,10,0,I/2);for(let g=0;g<2;g++)r.box(i(c[g]),d*1.12,.24,.35+g*.52,.7,.44,.5,0,d*.1,0)}r.box(i(4015949),0,.42,0,.8,.34,.8),l.box(i(5858154),0,.52,.34,1.5,.92,.09,-.2,0,0),l.box(i(n),0,.58,.385,.5,.22,.04,-.2,0,0),l.box(i(4739415),0,.3,-.15,.62,.3,.6),h.cyl(i(4015949),0,0,1.3,.1,2.5,10,I/2),h.cyl(i(5858154),0,0,.55,.14,.8,10,I/2),h.box(i(3094590),0,0,2.42,.36,.26,.42),h.box(i(4739415),0,.16,.5,.26,.18,.7);let p=new me,m=h.mesh(!t,s);return m.position.y=.5,p.add(m,l.mesh(!1,s)),p.position.set(0,.78,0),a.add(r.mesh(!t,s),p),a.userData={turret:p,gun:m,gunLen:2.5},a}if(o==="aa"){for(let d=0;d<4;d++){let g=d*we/4+I/4;r.box(i(4739415),P(g)*.78,.16,F(g)*.78,.22,.16,1.75,0,g,0),r.cyl(i(3094590),P(g)*1.55,.1,F(g)*1.55,.26,.16,10)}r.cyl(i(5858154),0,.42,0,.5,.72,12),l.box(i(5858154),0,.52,.34,1.35,.86,.09,-.25,0,0),l.box(i(n),0,.6,.42,.55,.22,.04,-.25,0,0),l.box(i(3094590),0,.02,-.5,.6,.28,.5),l.cyl(i(4739415),.62,.1,.05,.22,.22,10,0,I/2);for(let d of[-1,1])h.cyl(i(2041644),d*.17,0,1.15,.07,2.3,8,I/2),h.cyl(i(5858154),d*.17,0,2.26,.1,.2,8,I/2),h.cyl(i(4937052),d*.42,0,.05,.23,.2,10,0,I/2);h.box(i(3094590),0,0,.12,.62,.36,.8);let p=new me,m=h.mesh(!t,s);return m.position.y=.34,p.add(m,l.mesh(!1,s)),p.position.set(0,.78,0),a.add(r.mesh(!t,s),p),a.userData={turret:p,gun:m,gunLen:2.3},a}r.cyl(i(5858154),0,.08,0,.72,.16,16);for(let p of[-1,1])r.box(i(4739415),p*.42,.52,.55,.1,1.05,.1,.35,0,p*.34);r.box(i(7297596),1.05,.26,.12,.72,.5,.55,0,.2,0),r.box(i(n),1.05,.5,.12,.74,.06,.57,0,.2,0),l.cyl(i(4739415),0,.24,0,.27,.42,12),h.cyl(i(2041644),0,0,.85,.11,1.7,10,I/2),h.cyl(i(4937052),0,0,.08,.18,.3,10,I/2),h.cyl(i(5858154),0,0,1.66,.135,.16,10,I/2);let u=new me,f=h.mesh(!t,s);return f.position.y=.3,u.add(f,l.mesh(!1,s)),u.position.set(0,.35,0),a.add(r.mesh(!t,s),u),a.userData={turret:u,gun:f,gunLen:1.7},a}function Io(o){return o.children[0].material}function El(o){let e=new Map,t=a=>Math.floor(a/32),n=(a,c)=>a*128+c,i=[];for(let a of o){let c=(a.w||a.r)+3,l=(a.d||a.r)+3;for(let h=t(a.x-c);h<=t(a.x+c);h++)for(let u=t(a.z-l);u<=t(a.z+l);u++){let f=n(h,u);e.has(f)||e.set(f,[]),e.get(f).push(a)}}function s(a,c,l=-1/0,h=0){for(let u of e.get(n(t(a),t(c)))||i){if(l>u.y)continue;let f=Math.abs(u.x-a),p=Math.abs(u.z-c);if(u.w?f<u.w+h&&p<u.d+h:f*f+p*p<(u.r+h)**2)return u}}function r(a,c){let l=Math.ceil(Math.hypot(c.x-a.x,c.z-a.z)/3);for(let h=1;h<l;h++){let u=h/l;if(s(a.x+(c.x-a.x)*u,a.z+(c.z-a.z)*u,1.9+a.y+(c.y-a.y)*u))return!1}return!0}return{at:s,visible:r}}function Po(o,e){let s=(l,h)=>Math.round(l/8)+64+129*(Math.round(h/8)+64),r=l=>({x:(l%129-64)*8,z:(Math.floor(l/129)-64)*8}),a=Uint8Array.from({length:16641},(l,h)=>{let{x:u,z:f}=r(h);return e(u,f,-1/0,3)?1:0}),c=o.map(l=>{let h=[s(l.x,l.z)],u=new Int32Array(16641).fill(-1);u[h[0]]=h[0];for(let f=0;f<h.length;f++){let p=h[f];for(let m of[1,-1,129,-129]){let d=p+m;d<0||d>=16641||u[d]!==-1||a[d]||Math.abs(p%129-d%129)>1||(u[d]=p,h.push(d))}}return u});return(l,h)=>{let u=c[l.goal],f=l.p.x,p=l.p.z;if(Math.hypot(f-h.x,p-h.z)<24)return h;let m=s(Math.max(-512,Math.min(512,f)),Math.max(-512,Math.min(512,p)));if(u[m]<0){let g=1/0,_=-1;for(let S=-2;S<=2;S++)for(let v=-2;v<=2;v++){let y=m+S+v*129;u[y]>=0&&S*S+v*v<g&&(g=S*S+v*v,_=y)}if(_<0)return h;m=_}let d=r(m);for(let g=0;g<7;g++){let _=r(u[m]),S=!0;for(let v=1;v<=14;v++)if(e(f+(_.x-f)*v/14,p+(_.z-p)*v/14,-1/0,2.2)){S=!1;break}if(!S||u[m]===m)break;m=u[m],d=_}return d}}var Os=[{name:"\u0413\u043E\u0440\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0432\u0430\u043B",sites:[[-255,-44],[0,0],[255,44]]},{name:"\u0413\u043E\u0440\u043E\u0434",sites:[[-288,-96],[0,0],[288,96]]},{name:"\u0417\u0438\u043C\u043D\u0438\u0439 \u043B\u0435\u0441",sites:[[-261,64],[0,0],[261,-64]]}],_e=520,V=Cl;function Cl(o,e){return 3.8*P(o*.034+e*.012)*F(.032*e)+2.4*P(.058*e+.4)*F(.037*o)+1.4*F(.081*o+.025*e)+.61*P(e*.096-o*.047)+6*(1-F(o*.037))*P(e*.018)**2}var wi=(o,e)=>z(e-38*P(.016*o));function Kd(o,e){let t=$((wi(o,e)-18)/48,0,1);return t*t*(3-2*t)*(5.3+3.1*P(o*.025)*F(e*.032)+2.9*P(e*.046+o*.013)+1.8*F(.043*o+.023*e))}function Do(o,e){return ie(z(o-18*P(e*.02)),z(z(o)-265-20*P(e*.021)),z(e-196*P(o*.007)))}function Rl(o,e,t){if(!t.length)return;let n=new Qt(e.geometry,e.material,t.length),i=new fe;t.forEach(([s,r,a,c,l],h)=>{i.position.set(s,r,a),i.rotation.y=l,i.scale.setScalar(c),i.updateMatrix(),n.setMatrixAt(h,i.matrix)}),n.castShadow=n.receiveShadow=!0,o.add(n)}function jd(o,e,t,n,i){for(let s=0;s<6;s++){let r=new ae,a=[];if(!n)Il(r,0,0,0,1,t);else{r.cyl(5324600,0,.26,0,.032,.52,6);for(let c=0;c<4;c++){let l=.313+c*.158,h=.213-c*.029,u=t()*we;r.cyl(s%2?2114634:3233368,0,l,0,h,.378,7,0,0,0,u),r.cyl(s%2?15398655:12966888,0,l+.045,0,h*.94,.345,7,0,0,0,u)}}for(let c=0;c<(n?1220:455);c++){let l=t()*1120-560,h=t()*1120-560;ie(z(l),z(z(l)-256))<13||Os[n?2:0].sites.some(([u,f])=>de(u-l,f-h)<26)||z(h)>310&&z(h)<385&&z(l)<170||n&&(wi(l,h)<29||Do(l,h)<11||P(l*.061+h*.01)+F(h*.047)<-.83)||!n&&z(h)<12||i.some(u=>z(l-u.x)<(u.w||u.r)+3&&z(h-u.z)<(u.d||u.r)+3)||a.push([l,V(l,h)-.35,h,(n?6:4)+t()*(n?12:9),t()*we])}Rl(s===5?e:o,r.mesh(),a)}}function Qd(o,e){let n=new Float32Array(5700);for(let r=0;r<n.length;r++)n[r]=e()*60-30;let i=new be;i.setAttribute("position",new qe(n,3));let s=new ui(i,new Cn({color:16777215,size:.088,transparent:!0,opacity:.83,depthWrite:!1}));return s.frustumCulled=!1,o.add(s),(r,a,c)=>{let l=[0,680,1300,1900][c];i.setDrawRange(0,l);for(let h=0;h<3*l;h+=3){let u=i.attributes.position.array;u[h]+=a*.66,u[h+1]-=a*(2+h%5*.38);for(let f=0;f<3;f++){let p=f===0?r.x:f===1?r.y:r.z,m=u[h+f]-p;(m>30||m<-30)&&(u[h+f]-=60*Math.round(m/60))}}i.attributes.position.needsUpdate=!0}}function ep(o,e,t){for(let n of[-1,1])for(let i=0;i<9;i++){let s=n*(78+i%3*49),r=-280+Math.floor(i/3)*259+n*64+i%3*24;if(wi(s,r)<32)continue;let a=V(s,r);o.box(7951428,s,a+1,r,14,7,10);for(let c of[-1,1]){o.box(4543586,s+c*3.75,a+5.33,r,8.48,.57,11.5,0,0,-c*.327),o.box(15005439,s+c*3.75,a+5.73,r,8.48,.4,11.5,0,0,-c*.327);for(let l of[-1,1])o.box(15130057,s+l*4,a+2.42,r+c*5.04,2.52,2.05,.2),o.box(4681856,s+l*4,a+2.42,r+c*5.16,2.04,1.64,.1);o.box(4471096,s,a+1.6,r+c*5.1,1.81,3.2,.18)}o.box(9328704,s+4,a+6,r-2,1.5,4,1.56),e.push({x:s,z:r,w:7,d:5,y:a+6.6})}}function tp(o,e,t){let n=Bs((i,s)=>{let r=["#b07c63","#d0b69d","#799293","#d5cbc0","#9e6852","#aaaea8"][o];i.fillStyle=r,i.fillRect(0,0,s,s);for(let c=0;c<5500;c++)i.fillStyle=t()>.5?"#ffffff0d":"#0000000c",i.fillRect(t()*s,t()*s,18,4);let a=s/e;for(let c=0;c<e;c++){let l=c*a,h=c===e-1;i.fillStyle=h?"#565f64":"#0002",i.fillRect(0,l,s,h?a:3);for(let u=0;u<7;u++){let f=u*73+11,p=h?60:49,m=l+a*.17,d=a*.61;i.fillStyle="#192837",i.fillRect(f-3,m-3,p+6,d+8),i.fillStyle=t()>.93?"#f0d39a":t()>.5?"#456277":"#344960",i.fillRect(f,m,p,d),i.fillStyle="#cde0ed26",i.fillRect(f,m,p,d*.45),i.fillStyle="#243341",i.fillRect(f+p*.49,m,3,d),i.fillStyle="#dfd8cc",i.fillRect(f-4,m+d+2,p+8,4)}}},512);return n.anisotropy=4,new Pe({map:n,roughness:.89})}function np(o,e,t,n,i){let s=Array.from({length:6},()=>[]),r=[4,5,8,7,3,10],a=new ae,c=[12799034,3499383,12943927,4347500];for(let l=-5;l<5;l++)for(let h=-5;h<5;h++){let u=l*96+48,f=h*96+48;e.box(11775393,u,.045,f,74,.12,74);for(let p of[-1,1]){e.box(15195856,u+p*36.7,.135,f,.6,.11,74),e.box(15195856,u,.135,f+p*36.7,74,.11,.6);let m=u+p*35,d=f+p*32;if(e.cyl(4278864,m,3.35,d,.12,6.7,6),e.box(3161413,m+p*1.6,6.66,d,3.49,.18,.3),e.box(16772028,m+p*3,6.5,d,1.22,.19,.64),(l+h)%2===0){e.box(2437178,m+p*3,5.42,d,.74,2,.56);for(let g=0;g<3;g++)e.box([13582895,9792306,2983010][g],m+p*3,6-g*.58,d,.44,.43,.63)}}for(let p of[-1,1])for(let m of[-1,1]){let d=u+p*18,g=f+m*18;if(Os[1].sites.some(([v,y])=>de(d-v,g-y)<46)){e.box(12040365,d,.11,g,32,.16,32);for(let v of[-1,1]){let y=d-12*p,b=g+v*11;e.box(8618875,y,.63,b,3.8,1.05,3.8),a.cyl(5455921,y,2.4,b,.32,4.6,6),a.rock(6914138,y,5.9,b,3,3.8,3,0,m)}continue}if(i()<.16){e.box(7833944,d,.11,g,30,.19,30);for(let v=0;v<6;v++){let y=d+i()*26-13,b=g+i()*26-13;a.cyl(6966838,y,2,b,.29,4,6),a.rock(v%2?8885838:5403461,y,5,b,2.4,2.9,2.7,0,i()*3)}continue}let _=Math.floor(i()*6),S=r[_]*3.7;if(s[_].push([d,S/2,g,1,0]),e.box(4345433,d,S+.19,g,28.7,.59,28.7),e.box(9145479,d,S+.52,g,27,.15,27),e.box(7436154,d+4,S+1.67,g-4,9,2.48,7),e.box(5068380,d-8,S+1.2,g+5,4.2,1.6,4),_===5){e.box(4874347,d,S+3,g,18,6,18),e.box(10923439,d,S+6.3,g,19,.6,19);for(let v=0;v<5;v++)e.cyl(v%2?16315372:13325895,d,S+7.5+v*2,g,.36-v*.045,2.1,6)}e.box(c[_%4],d,3.65,g+m*14,28.2,.57,2.64),e.box(c[_%4],d+p*14,3.65,g,2.64,.57,28.2),n.push({x:d,z:g,y:S+(_===5?6.6:.55),w:14,d:14})}}t.add(a.mesh()),s.forEach((l,h)=>Rl(o,new le(new tt(28,r[h]*3.7,28),tp(h,r[h],i)),l));for(let l=-5;l<=5;l++){let h=96*l;for(let u=-5;u<5;u++){let f=96*u;for(let p=0;p<8;p++){let m=19+p*8.3;e.box(15854550,h,.018,f+m,.25,.03,4.6),e.box(15854550,f+m,.018,h,4.6,.03,.25)}for(let p=-5;p<=5;p++)e.box(14539981,h+p*1.7,.02,f+13,.86,.032,3.6),e.box(14539981,f+13,.02,h+p*1.7,3.6,.032,.86);for(let p of[-1,1])e.box(13684420,h+p*9.95,.013,f+48,.19,.02,69),e.box(13684420,f+48,.013,h+p*9.95,69,.02,.19)}}}function Bs(o,e=512){if(typeof document>"u")return new it;let t=document.createElement("canvas");t.width=t.height=e,o(t.getContext("2d"),e);let n=new fi(t);return n.colorSpace=Fe,n.wrapS=n.wrapT=ni,n}var Lo=Bs((o,e)=>{let t=Bt(183);o.fillStyle="#eee",o.fillRect(0,0,e,e);for(let n=0;n<65e3;n++)o.fillStyle="rgba(48,55,66,"+t()*.23+")",o.fillRect(t()*e,t()*e,t()*3+.6,t()*6+.6)});function ip(o,e){let t=Bt(175),n=o?72:e===1?10:320,i=o?240:1152,s=new Nt(i,i,n,n);s.rotateX(-I/2);let r=s.attributes.position,a=[],c=o?(u,f)=>ie(-.24,-.4+.42*V(u,f)-2*P(u*.083)*F(f*.07)):V;for(let u=0;u<r.count;u++){let f=r.getX(u),p=r.getZ(u),m=c(f,p);r.setY(u,m);let d=P(f*.111+p*.041)+F(p*.16)+P(f*.041-p*.071),g=ie(z(f-10*P(p*.035)),z(p-8*P(f*.031)),z(f*.79-p*.55+96)),_=new X(3765833).lerp(new X(10074451),.44+d*.123);if(!o&&g<6&&_.lerp(new X(11638896),$((6-g)/3,0,.91)),e===1&&_.setHex(6909555),e===2){let S=Do(f,p),v=wi(f,p);_.setHex(15791871).lerp(new X(10403542),$((8-S)*.076,0,.62)),_.lerp(new X(8633303),$((20-v)/5,0,.92))}_.multiplyScalar(e===2?.95+t()*.07:.86+t()*.21),a.push(_.r,_.g,_.b)}s.setAttribute("color",new ne(a,3)),s.computeVertexNormals();let l=Lo.clone();l.repeat.set(i/8,i/8);let h=new le(s,new Pe({map:l,vertexColors:!0,flatShading:!0}));return h.receiveShadow=!0,h}function sp(o,e){let t=Bt(724),n=new ae,i=e?107:1020;for(let r=0;r<3;r++){let a=i*(1.34-r*.24),c=116,l=[];for(let h=0;h<c;h++){let u=h*we/c,f=(.22+.084*P(8*u+r*7)+.043*P(17*u)+.102*t())*(1-r*.295),p=[];for(let m=0;m<6;m++){let d=a*(.73+m*.054+t()*.065),g=u+.025*t();p.push([d*P(g),(m===0?-.14:f*m/5)*(e?.42:1)*a,d*F(g)])}l.push(p)}for(let h=0;h<c;h++)for(let u=0;u<5;u++){let m=function(d,g,_){let S=r===0&&(d[1]+g[1]+_[1])/3>a*(.237+t()*.066)*(e?.42:1);n.tri(d,g,_,ge(S?16251903:[8623779,5600899,3563356][r],.74+t()*.42))},f=l[h],p=l[(h+1)%c];m(f[u],p[u+1],p[u]),m(f[u],f[u+1],p[u+1])}}let s=n.mesh(!1,new _i({vertexColors:!0,side:Mi,flatShading:!0}));o.add(s)}function Il(o,e,t,n,i,s){o.cyl(5587761,e,t+i*.24,n,i*.041,i*.55,6);let r=s()>.5?2971975:3761473;for(let a=0;a<3;a++)o.cyl(ge(r,.8+a*.203+s()*.24),e,t+i*(.39+a*.196),n,i*(.235-a*.041),i*.495,7,0,0,0,s()*5)}function Al(o,e,t,n){for(let i of[-1,1])for(let s of[-1,1])o.box(4540743,e+i*1.51,t+4,n+s*1.51,.25,8,.25),o.box(5527380,e+i*1.51,t+4,n,.15,8.42,.16,.38*s);o.box(6908765,e,t+8,n,4.7,.45,4.7),o.box(5397073,e,t+8.9,n,3.8,1.37,3.8),o.box(2307393,e,t+10,n,3.6,.9,3.6);for(let i of[-1,0,1])for(let s of[-1,1])o.box(5397073,e+i*1.79,t+10,n+s*1.8,.14,1,.14),o.box(5397073,e+s*1.8,t+10,n+i*1.79,.14,1,.14);o.box(4279632,e,t+10.6,n,4.36,.33,4.36),o.cyl(5002066,e+1,t+12.2,n,.046,4,6),o.box(14241334,e+1.79,t+13.6,n,1.6,.81,.05)}function Pl(o,e=-1){V=e===1?()=>0:e===2?Kd:Cl;let t=null,n=new li,i=Bt(94),s=[],r=new me;n.background=new X(11983341),n.fog=new ai(12639469,o?.0091:.00232);let a=new le(new en(1300,48,32),new si({side:Ns,depthWrite:!1,vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;
 float hash(vec2 p){return fract(sin(dot(mod(p,500.),vec2(127.1,311.7)))*43758.54);}
 float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
 void main(){vec3 v=normalize(dir);float h=max(.001,v.y);vec2 p=v.xz/(h+.06)*2.1;
 float f=noise(p)*.54+noise(p*2.4)*.26+noise(p*5.)*.13+noise(p*10.)*.07;
 vec3 c=mix(vec3(.78,.89,.93),vec3(.081,.35,.69),smoothstep(.0,.39,pow(h,.74)));
 c=mix(c,vec3(1.,.989,.94),smoothstep(.48,.74,f)*smoothstep(.0,.16,h)*.94);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));a.renderOrder=-2,n.add(a);let c=new Si(16772040,2.52);c.castShadow=!0,c.shadow.bias=-3e-4,c.shadow.normalBias=.027;let l=o?10:60;Object.assign(c.shadow.camera,{left:-l,right:l,top:l,bottom:-l,near:.5,far:245}),c.shadow.mapSize.set(2048,2048),n.add(c,c.target,new vi(15004159,14143924,1.56),ip(o,e),r),sp(n,o),e===2&&(c.color.setHex(14215935),c.intensity=2.06,n.fog.color.setHex(13821425),a.material.fragmentShader=a.material.fragmentShader.replace("vec3(.081,.35,.69)","vec3(.15,.32,.54)"),t=Qd(n,i));let h=new ae,u=new ae;if(o){let m=new le(new Mt(8,8.2,.7,80),new Pe({map:Lo,color:11052443}));m.position.y=-.35,m.receiveShadow=!0,n.add(m);for(let d=0;d<72;d++){let g=d*I/36;for(let[_,S]of[[5.46,.06],[5.73,.19],[7.56,.075]])_===5.73&&d%6===0||h.box(15065806,_*P(g),.002,_*F(g),_*.087,.007,S,0,g);d%6===0&&h.box(5921365,3.95*P(g),.001,3.95*F(g),.019,.005,7.88,0,g)}for(let d=0;d<280;d++){let g=we*i(),_=10+i()*67;if(F(g)>0&&z(P(g)*_)<9)continue;let S=3+i()*6;F(g)<0&&z(P(g))<.55&&(S*=.48),Il(h,_*P(g),-2,_*F(g),S,i)}for(let d=0;d<58;d++){let g=we*i(),_=9+i()*12;F(g)>0&&z(P(g)*_)<9||h.rock(8225137,_*P(g),-.91,_*F(g),1+i()*2,i()*2,1+i(),0,g)}Al(h,12,-2,-26);for(let d=-1;d<5;d++){h.box(d%2?6512461:4870985,9+d*1.7,.26,-9,0+1.59,1.47,1.41);for(let g of[-1,1])h.box(3554361,9+d*1.7+g*.55,.26,-9,.09,1.52,1.45)}}else if(e===1)np(n,h,r,s,i);else{e===2&&ep(h,s,i);for(let m=0;m<290;m++){let d=i()*1030-515,g=i()*990-495,_=2+i()*5;if(z(d)<14||z(g)<17||z(z(d)-255)<16||z(g)>300&&z(g)<403&&z(d)<170||e===2&&(wi(d,g)<28||Do(d,g)<16||s.some(v=>z(v.x-d)<13&&z(v.z-g)<11)))continue;let S=V(d,g);h.rock(ge(e===2?10663107:9013371,.7+i()*.5),d,S,g,_*1.16,_*.92,_,0,i()*3,.14),s.push({x:d,z:g,r:_*.91,y:S+_*.78})}for(let m of[-1,1]){for(let d of[-1,1]){let g=118*m,_=d*118,S=V(g,_);for(let v=-1;v<=1;v++){let y=g+v*6,b=V(y,_);h.box(10063484,y,b+.8,_,6,4.8,3.6),h.box(6841953,y,b+3.28,_,6.1,.38,3.87),s.push({x:y,z:_,r:3.26,y:b+3.4})}Al(h,m*184,V(m*184,d*431),d*431),s.push({x:m*184,z:d*431,r:2.1,y:V(m*184,d*431)+10})}for(let d=0;d<6;d++)h.box(6712678,m*(22+d*6),V(m*(22+d*6),m*480),m*480,5.9,5,4)}if(jd(n,r,i,e===2,s),e!==2)for(let m=0;m<22e3;m++){let d=i()*1040-520,g=i()*1040-520,_=V(d,g);u.tri([d-.25,_-.14,g],[d+.25,_-.14,g],[d+.15,_+i()*.47,g+.05],i()>.5?8427588:5535026)}u.p.length&&r.add(u.mesh(!1))}n.add(h.mesh());function f(m,d){c.target.position.copy(m),c.position.copy(m).add(o?G(-6,10,5):G(-48,86,40)),a.position.copy(d.position)}function p(){n.traverse(m=>{m.geometry?.dispose(),m.isInstancedMesh&&m.dispose(),m.material?.map&&m.material.map!==Lo&&m.material.map.dispose(),m.material&&(!m.material.vertexColors||m.material.map||m.material.isMeshLambertMaterial)&&m.material.dispose()}),c.shadow.dispose()}return{id:e,scene:n,follow:f,blocks:s,sun:c,extra:r,sky:a,snow:t,dispose:p}}var Ce=205/_e,De=o=>globalThis.document?.querySelector(o),te=Math.random,$e=["#50b8ff","#ff635c"],Ll=["\u0421\u0438\u043D\u0438\u0435","\u041A\u0440\u0430\u0441\u043D\u044B\u0435"],Ti=(o,e,t)=>o+$(ye(P(e-o),F(e-o)),-t,t),j=(o,e)=>de(o.x-e.x,o.z-e.z),rp=(o,e)=>G(V(o-1,e)-V(o+1,e),2,V(o,e-1)-V(o,e+1)).normalize(),op=["\u0411\u0430\u0440\u0441","\u0411\u0435\u0440\u043A\u0443\u0442","\u0423\u0440\u0430\u043B","\u0422\u0443\u043C\u0430\u043D","\u0420\u0438\u0444","\u0424\u0438\u043B\u0438\u043D","\u0412\u0435\u043F\u0440\u044C","\u0412\u043E\u0441\u0442\u043E\u043A","\u0428\u0442\u043E\u0440\u043C","\u0422\u0430\u0439\u0433\u0430","\u0413\u0440\u043E\u043C","\u0418\u043D\u0435\u0439","\u042F\u0441\u0442\u0440\u0435\u0431","\u041E\u043D\u0438\u043A\u0441","\u0421\u043A\u0438\u0444","\u041A\u0435\u0434\u0440","\u0412\u0435\u0442\u0435\u0440","\u0410\u043B\u0442\u0430\u0439","\u041B\u0438\u0441","\u0413\u0440\u0430\u043D\u0438\u0442","\u041E\u043C\u0443\u0442","\u0420\u044B\u0441\u044C"],Dl=bt.filter(o=>o.type<4),ap=22,Ul=7.2;var lp=[{name:"\u041B\u0435\u0433\u043A\u043E",dmg:.5,reload:1.5,turret:1.1,spread:2,lead:.3,range:150,decide:[.8,1.4],focus:1,repair:!1,hp:.9,playerHp:1.5,playerDmg:1.1},{name:"\u0421\u0440\u0435\u0434\u043D\u0435",dmg:.75,reload:1.25,turret:1.6,spread:1.3,lead:.7,range:210,decide:[.5,.9],focus:2,repair:!1,hp:1,playerHp:1.25,playerDmg:1},{name:"\u0421\u043B\u043E\u0436\u043D\u043E",dmg:.95,reload:1.1,turret:2.2,spread:1,lead:1,range:260,decide:[.25,.5],focus:1/0,repair:!0,hp:1.1,playerHp:1,playerDmg:1}];function cp(o){let e=Math.round(Number(o?.difficulty));return Number.isFinite(e)?$(e,0,2):1}var hp=.75,up=1.25,Nl={front:"\u0432 \u043B\u043E\u0431",side:"\u0432 \u0431\u043E\u0440\u0442",rear:"\u0432 \u043A\u043E\u0440\u043C\u0443"},fp={front:"\u0441\u043F\u0435\u0440\u0435\u0434\u0438",rear:"\u0441\u0437\u0430\u0434\u0438",left:"\u0441\u043B\u0435\u0432\u0430",right:"\u0441\u043F\u0440\u0430\u0432\u0430"};function dp(o,e){if(o.spec?.type===4)return null;let t=F(ye(e.x-o.p.x,e.z-o.p.z)-o.yaw);return t>.35?"front":t<-.61?"rear":"side"}function Fl(o,e){let t=ye(e.x-o.p.x,e.z-o.p.z),n=F(t-o.yaw),i=P(t-o.yaw);return n>.35?"front":n<-.61?"rear":i>0?"left":"right"}var pp=new tt(1,1,1),mp=[11109711,9925439,11570519,9399356].map(o=>new Pe({color:o,roughness:.88})),gp=[[-1.08,.4,0],[0,.4,0],[1.08,.4,0],[-.54,1.2,0],[.54,1.2,0],[0,2,0]];function Uo(o){o.traverse(e=>{e.geometry&&e.geometry.dispose()})}var sn,Oe,Pn,Ai,Ln;function _p(){try{Oe||(Oe=new AudioContext,Pn=Oe.createGain(),Pn.connect(Oe.destination),Ai=Oe.createOscillator(),Ai.type="triangle",Ln=Oe.createGain(),Ln.gain.value=0,Ai.connect(Ln).connect(Pn),Ai.start()),Oe.resume()}catch{}}function zs(o=1,e=!1){if(!Oe||o<=.01)return;let t=Oe.currentTime,n=e?.13:.87,i=Oe.createBuffer(1,Math.floor(Oe.sampleRate*n),Oe.sampleRate),s=i.getChannelData(0),r=0;for(let c=0;c<s.length;c++){let l=c/Oe.sampleRate;r=r*.89+.11*(te()*2-1),s[c]=(r*2.7+.48*P(6.28*(e?92:46)*l+6*(1-Math.exp(-45*l))))*Math.exp(-5*l/n)*o}let a=Oe.createBufferSource();a.buffer=i,a.connect(Pn),a.start()}var xp=Bs((o,e)=>{let t=o.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"#000c"),t.addColorStop(.64,"#0007"),t.addColorStop(1,"#0000"),o.fillStyle=t,o.fillRect(0,0,e,e)},64),Ze=new Qt(new Nt(.61,1.14),new Ye({color:2432278,transparent:!0,opacity:.27,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),1200);Ze.frustumCulled=!1;Ze.instanceMatrix.setUsage(Mo);var Ei=new fe;function yp(o){if(!o.trail||o.p.distanceTo(o.trail)>4){o.trail=o.p.clone();return}if(!(o.p.distanceTo(o.trail)<1.02)){o.trail.copy(o.p);for(let e of[-1,1]){let t=e*o.spec.w*.414,n=o.p.x+F(o.yaw)*t,i=o.p.z-P(o.yaw)*t;Ei.position.set(n,V(n,i)+.086,i),Ei.quaternion.copy(o.mesh.quaternion),Ei.rotateX(-I/2),Ei.updateMatrix(),Ze.setMatrixAt(Ze.cursor,Ei.matrix),Ze.cursor=(Ze.cursor+1)%1200,Ze.count=ie(1200,Ze.count+1)}Ze.instanceMatrix.needsUpdate=!0}}var vp=new Nt(1,1),Sp=new Ye({map:xp,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Mp=new gi(1,0),No=new en(.19,6,5),Fo=new Ye({color:16770750}),bp=new tt(4.2,2.4,.13),wp=new Mt(.13,.16,9,7),Tp=new Pe({color:4409170});function Ep(o,e,t){let n=V(o,e),i=new le(wp,Tp),s=new le(bp,new Ye);i.position.set(o,n+4.5,e),s.position.set(o+2.17,n+7.7,e);let r=[];for(let c=0;c<=100;c++){let l=we*c/100,h=o+19*P(l),u=e+19*F(l);r.push(G(h,V(h,u)+.27,u))}let a=new hi(new be().setFromPoints(r),s.material);return{x:o,y:n,z:e,name:t,flag:s,ring:a,pole:i,owner:-1,value:0,contested:!1}}var ks=class{get diff(){return lp[cp(this.cfg)]}constructor(e,t,n,i=null){this.net=i,this.server=!!i?.server,this.pings=[null,null],this.nextStructure=0,this.renderer=e,this.cfg=t,this.finish=n,sn?.id!==t.map&&(sn?.dispose(),sn=Pl(!1,t.map),sn.spatial=El(sn.blocks)),this.env=sn,this.scene=sn.scene,this.mapInfo=Os[t.map],this.group=new me,this.scene.add(this.group),Ze.cursor=Ze.count=0,this.group.add(Ze),this.cam=new oi(54,1,.18,800),this.server||(this.hud=De("#overlay").getContext("2d"),this.map=De("#map").getContext("2d")),this.keys={},this.yaw=t.side?0:I,this.pitch=.275,this.zoom=22,this.free=!1,this.pointer=this.server?{x:0,y:0}:{x:innerWidth/2,y:innerHeight*.46},this.units=[],this.shots=[],this.fx=[],this.texts=[],this.scores=[0,0],this.time=0,this.noticeTime=0,this.hit=0,this.shake=0,this.tint=0,this.hurt=null,this.zones=this.mapInfo.sites.map(([r,a],c)=>Ep(r,a,"ABC"[c])),this.structures=[],this.crates=[],this.build={open:!1,sel:-1,valid:!1,ghost:null,html:"",reason:""},this.pred=null,this.route=Po(this.zones,(r,a,c,l)=>this.solidAt(r,a,c,l));for(let r of this.zones)this.group.add(r.pole,r.flag,r.ring);this.initCrates(),this.bindBuildMenu();let s=0;for(let r=0;r<t.bots;r++)for(let a of i?[0,1]:[t.side,1-t.side]){let c=i?.roster[this.units.length],l=c?!!c.id:this.units.length===0,h=c?bt[c.index]:l?bt[t.index]:Dl[Math.floor(te()*Dl.length)],u=Tl(h,a,l),f=u.children[1],p=f.children[0],m=new le(vp,Sp);h.type===4?(m.rotation.set(-I/2,0,0),m.scale.set(h.w*1.75,h.l*1.28,1),this.group.add(m)):(m.rotation.x=-I/2,m.position.y=.17,m.scale.set(h.w*1.41,h.l*1.31,1),u.add(m));let d={human:l,spec:h,team:a,j:r,uid:c?.id||0,captures:0,assists:0,built:0,slot:this.units.length,name:l?c?.name||"\u0412\u044B":op[s++],mesh:u,turret:f,gun:p,shadow:m,p:u.position,kills:0,deaths:0,damage:0,goal:r%3,decision:0};this.units.push(d),this.group.add(u),this.spawn(d)}this.me=i&&this.units.find(r=>r.uid===i.id)||this.units[0],this.ammo=0,this.mg=!!this.me.spec.mgOnly,this.high=this.me.spec.type===3,this.scope=!1,this.hatch=!1,this.me.spec.type===4&&(this.zoom=28),!this.server&&(this.paintMap(),_p(),this.notice("\u0421\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u044C: "+this.diff.name+"  \xB7  "+this.mapInfo.name+"  \xB7  \u0417\u0430\u0445\u0432\u0430\u0442\u0438\u0442\u0435 A, B \u0438 C  \xB7  M \u2014 \u043A\u0430\u0440\u0442\u0430",6))}initCrates(){let e=[[-11,368],[11,368],[-11,-368],[11,-368],[0,185],[0,-185]],t=[];e.forEach(([n,i],s)=>{let r=null;for(let f=0;f<=44&&!r;f+=4)for(let p=0;p<(f?8:1);p++){let m=p*we/8,d=n+P(m)*f,g=i+F(m)*f;if(!(z(d)>_e-28||z(g)>_e-28)&&!this.env.spatial.at(d,g,-1/0,4.2)&&!this.zones.some(_=>de(_.x-d,_.z-g)<23)&&!t.some(_=>de(_.x-d,_.z-g)<7)){r=[d,g];break}}r||(r=[n,i]);let[a,c]=r,l=V(a,c),h=new me;h.position.set(a,l,c),h.rotation.y=s%2?.3:-.25;let u=gp.map(([f,p,m],d)=>{let g=new le(pp,mp[(s+d)%4]);return g.position.set(f,p,m),g.rotation.y=d%2?.14:-.11,g.castShadow=g.receiveShadow=!0,h.add(g),g});this.group.add(h),t.push({x:a,z:c,y:l,count:6,max:6,meshes:u,group:h})}),this.crates=t,this.syncCrates()}syncCrates(){for(let e of this.crates)e.meshes.forEach((t,n)=>t.visible=n<e.count)}boxSources(e,t,n=ap){let i=[],s=this.me;for(let r of this.crates)if(r.count>0){let a=de(r.x-e,r.z-t);a<=n&&i.push({d:a,x:r.x,z:r.z,count:r.count,stack:r})}if(s&&s.spec.type===5&&s.hp>0&&s.crates>0){let r=de(s.p.x-e,s.p.z-t);r<=n&&i.push({d:r,x:s.p.x,z:s.p.z,count:s.crates,eng:s})}return i.sort((r,a)=>r.d-a.d)}nearBoxes(e,t){return this.boxSources(e,t).reduce((n,i)=>n+i.count,0)}spendBoxes(e,t,n){let i=this.boxSources(e,t);if(i.reduce((r,a)=>r+a.count,0)<n)return!1;let s=n;for(let r of i){let a=ie(s,r.count);if(s-=a,r.stack?r.stack.count-=a:r.eng.crates-=a,!s)break}return this.syncCrates(),!0}bindBuildMenu(){let e=De("#buildMenu");e&&(e.onpointerdown=t=>t.stopPropagation(),e.onpointerup=t=>t.stopPropagation(),e.onclick=t=>{let n=t.target.closest("[data-build]");n&&this.selectBuild(+n.dataset.build)})}openBuild(){let e=this.me;if(!(!e||e.hp<=0)){if(e.spec.type===4){this.notice("\u0421 \u0432\u0435\u0440\u0442\u043E\u043B\u0451\u0442\u0430 \u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F");return}this.build.open=!0,this.build.sel=-1,this.build.html="",this.updateBuild(0)}}toggleBuild(){this.build.open?this.build.sel>=0?this.deselectBuild():this.closeBuild():this.openBuild()}selectBuild(e){if(e<0||e>=ot.length||!this.build.open)return;this.deselectBuild(),this.build.sel=e,this.build.html="";let t=Ro(ot[e].key,this.me.team,!0);t.traverse(n=>{n.castShadow=!1,n.receiveShadow=!1}),this.group.add(t),this.build.ghost=t}deselectBuild(){let e=this.build.ghost;if(e){this.group.remove(e),Uo(e);let t=Io(e);t?.dispose(),this.build.ghost=null}this.build.sel=-1,this.build.html=""}closeBuild(){this.deselectBuild(),this.build.open=!1,this.build.html="";let e=De("#buildMenu");e&&(e.hidden=!0,e.innerHTML="")}cancelBuild(){return this.build.open?(this.build.sel>=0?this.deselectBuild():this.closeBuild(),!0):!1}ghostSpot(){let e=this.me,t=ot[this.build.sel],n=e.p.x+P(e.yaw)*Ul,i=e.p.z+F(e.yaw)*Ul;return{x:n,z:i,y:V(n,i),yaw:e.yaw,def:t}}checkSpot(e,t,n,i){if(z(e)>_e-10||z(t)>_e-10)return"\u0413\u0440\u0430\u043D\u0438\u0446\u0430 \u043A\u0430\u0440\u0442\u044B";let s=[[0,0]];if(i.w)for(let a of[-1,1])s.push([P(n+I/2)*i.w*.42*a,F(n+I/2)*i.w*.42*a]);for(let[a,c]of s)if(this.env.spatial.at(e+a,t+c,-1/0,(i.w?i.d/2:i.r)+.5))return"\u041C\u0435\u0441\u0442\u043E \u0437\u0430\u043D\u044F\u0442\u043E";let r=i.w?de(i.w,i.d)/2:i.r;for(let a of this.structures)if(a.hp>0){let c=a.def.w?de(a.def.w,a.def.d)/2:a.def.r;if(de(a.p.x-e,a.p.z-t)<r+c+.7)return"\u041C\u0435\u0441\u0442\u043E \u0437\u0430\u043D\u044F\u0442\u043E"}for(let a of this.crates)if(de(a.x-e,a.z-t)<r+2.2)return"\u0420\u044F\u0434\u043E\u043C \u043A\u043E\u0440\u043E\u0431\u043A\u0438";for(let a of this.units)if(a.hp>0){if(a.spec.type===4&&a.p.y-V(a.p.x,a.p.z)>5)continue;if(de(a.p.x-e,a.p.z-t)<r+3.4)return"\u041C\u0435\u0441\u0442\u043E \u0437\u0430\u043D\u044F\u0442\u043E"}return this.nearBoxes(e,t)<i.cost?"\u041D\u0435\u0442 \u043A\u043E\u0440\u043E\u0431\u043E\u043A \u0440\u044F\u0434\u043E\u043C":""}updateBuild(e){let t=this.build,n=this.me;if(!t.open)return;if(!n||n.hp<=0||n.spec.type===4){this.closeBuild();return}let i=n.p.x,s=n.p.z;if(t.sel>=0&&t.ghost){let c=this.ghostSpot(),l=c.def,h=this.checkSpot(c.x,c.z,c.yaw,l);t.valid=!h,t.reason=h,i=c.x,s=c.z,t.ghost.position.set(c.x,c.y+.02,c.z),t.ghost.rotation.y=c.yaw,Io(t.ghost).color.setHex(t.valid?6094730:16733e3)}let a='<div class="bh"><span>\u041F\u041E\u0421\u0422\u0420\u041E\u0419\u041A\u0418</span><b>\u041A\u043E\u0440\u043E\u0431\u043E\u043A \u0440\u044F\u0434\u043E\u043C: '+this.nearBoxes(i,s)+'</b></div><div class="bi">'+ot.map((c,l)=>'<button data-build="'+l+'" class="'+(t.sel===l?"on":"")+'"><kbd>'+(l+1)+"</kbd><b>"+c.name+"</b><span>"+c.cost+" \u043A\u043E\u0440. \xB7 HP "+c.hp+"</span></button>").join("")+'</div><div class="bf">'+(t.sel>=0?"<span>"+ot[t.sel].desc+(t.valid?"":" \xB7 "+t.reason)+"</span><span>\u041B\u041A\u041C \u2014 \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u0442\u044C \xB7 E/\u041F\u041A\u041C \u2014 \u043E\u0442\u043C\u0435\u043D\u0430</span>":"<span>1\u20136 \u0438\u043B\u0438 \u043A\u043B\u0438\u043A \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C</span><span>E \u2014 \u0437\u0430\u043A\u0440\u044B\u0442\u044C</span>")+"</div>";if(a!==t.html){t.html=a;let c=De("#buildMenu");c.innerHTML=a,c.hidden=!1}}tryBuild(){let e=this.build,t=this.me;if(!e.open||e.sel<0||!t||t.hp<=0)return;let n=this.ghostSpot(),i=n.def,s=this.checkSpot(n.x,n.z,n.yaw,i);if(s){this.notice(s),e.html="";return}if(!this.spendBoxes(n.x,n.z,i.cost)){this.notice("\u041D\u0435\u0442 \u043A\u043E\u0440\u043E\u0431\u043E\u043A \u0440\u044F\u0434\u043E\u043C"),e.html="";return}this.addStructure(i,n.x,n.y,n.z,n.yaw,t.team),t.built++,this.notice("\u041F\u043E\u0441\u0442\u0440\u043E\u0435\u043D\u043E: "+i.name),e.html=""}addStructure(e,t,n,i,s,r){let a=Ro(e.key,r,!1);a.position.set(t,n+.02,i),a.rotation.y=s,this.group.add(a);let c={serial:++this.nextStructure,def:e,kind:e.key,team:r,x:t,z:i,y:n,yaw:s,hp:e.hp,maxHp:e.hp,p:G(t,n,i),speed:0,kills:0,deaths:0,damage:0,human:!1,mesh:a,aim:s,think:0,cool:0,target:null};e.gun&&(c.owner={team:r,human:!1,p:c.p,spec:{type:1,name:e.name},name:e.name,kills:0,deaths:0,damage:0},c.turret=a.userData.turret,c.gun=a.userData.gun,c.gunLen=a.userData.gunLen||1.5,c.turret.rotation.y=0),this.structures.push(c),this.rebuildRoutes();for(let l=0;l<5;l++)this.puff(G(t+(te()-.5)*2,n+.3+te()*.5,i+(te()-.5)*2),this.cfg.map===2?15070719:12824711,.9,.5,G(te()-.5,.6+te(),te()-.5));return c}structureAt(e,t,n=-1/0,i=0){for(let s of this.structures){if(s.hp<=0||n>s.p.y+s.def.h)continue;let r=e-s.x,a=t-s.z,c=s.def;if(c.w){let l=F(s.yaw),h=P(s.yaw),u=l*r-h*a,f=h*r+l*a;if(z(u)<c.w/2+i&&z(f)<c.d/2+i)return s}else if(r*r+a*a<(c.r+i)**2)return s}}solidAt(e,t,n=-1/0,i=0){return this.env.spatial.at(e,t,n,i)||this.structureAt(e,t,n,i)}rebuildRoutes(){this.net&&!this.server||(this.route=Po(this.zones,(e,t,n,i)=>this.solidAt(e,t,n,i)))}destroyStructure(e){let t=this.structures.indexOf(e);t<0||(this.structures.splice(t,1),e.hp=0,this.explode(G(e.x,e.y+(e.def.h||1.5)*.55,e.z),e.def.gun?1.7:1.4),e.mesh&&(this.group.remove(e.mesh),Uo(e.mesh)),this.rebuildRoutes(),this.me&&j(this.me.p,e.p)<60&&this.notice("\u041F\u043E\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0443\u043D\u0438\u0447\u0442\u043E\u0436\u0435\u043D\u0430"))}spawn(e){let t=[0,-96,96,-7,-288,288,7,-192,192,-5,-295][e.j],n=(e.team?-1:1)*(360+Math.floor(e.j/3)*10+te()*3);this.cfg.map!==1&&(t=[0,-101,101,-22,-227,227,22,-168,168,-43,-276][e.j]);for(let r=0;r<16&&!this.clear(e,t,n);r++)n+=(e.team?-1:1)*3;let i=e.spec.type===4,s=this.diff;e.p.set(t,V(t,n)+(i?.05:.04),n),e.yaw=e.aim=e.team?0:I,e.maxHp=Math.round(e.spec.hp*(e.human?s.playerHp:s.hp)),e.hp=e.maxHp,e.speed=0,e.timer=0,e.machine=0,e.respawn=0,e.protect=6,e.repair=0,e.reset=0,e.stuck=0,e.drive=0,e.back=0,e.mesh.visible=!0,e.sinceHit=0,e.repaired=!1,e.contributors=new Map,e.crates=e.spec.crates||0,e.vy=0,e.tilt=0,e.roll=0,e.rotorAngle=0,e.shadow&&(e.shadow.visible=!0),i&&(e.mesh.quaternion.setFromEuler(new Ie(0,e.yaw,0,"YXZ")),e.shadow&&(e.shadow.position.set(t,V(t,n)+.14,n),e.shadow.rotation.set(-I/2,0,-e.yaw))),e.routeTime=0,e.goal=[1,0,2][e.j%3],e.decision=0,e.target=null,e.bias=(te()-.5)*16}upkeep(e,t){e.human?(e.sinceHit+=t,e.hp>0&&e.sinceHit>=6&&e.hp<e.maxHp*.6&&(e.hp=ie(e.maxHp*.6,e.hp+e.maxHp*.025*t))):this.diff.repair&&!e.repaired&&e.hp>0&&e.hp<e.maxHp*.35&&(e.hp=ie(e.maxHp,e.hp+Math.round(e.maxHp*.4)),e.repaired=!0,this.puff(e.p.clone().add(G(0,2.2,0)),9430696,1.5,.6,G(0,1.2,0),!0))}dispose(){this.clearKeys(),this.scene.remove(this.group);for(let e of this.zones)e.flag.material.dispose(),e.ring.geometry.dispose();for(let e of this.fx)e.obj.material.dispose();for(let e of this.structures)e.mesh&&Uo(e.mesh);this.structures=[]}resize(){this.W=this.hud.canvas.width=innerWidth,this.H=this.hud.canvas.height=innerHeight,this.cam.aspect=this.W/this.H,this.pointer.x=$(this.pointer.x,0,this.W),this.pointer.y=$(this.pointer.y,0,this.H),this.env.extra.visible=this.cfg.quality>=2;let e=[512,1024,2048,3072][this.cfg.quality],t=this.env.sun.shadow;t.mapSize.x!==e&&(t.mapSize.set(e,e),t.map?.dispose(),t.map=null),this.scene.fog.density=1.38/this.cfg.range}clearKeys(){this.keys={},this.firing=!1,this.queued=0,this.drag=!1,!this.server&&(De("#map").classList.remove("large"),De("#scores").hidden=!0,this.build&&this.closeBuild(),Ln&&(Ln.gain.value=0))}notice(e,t=2){if(this.server){this.event("note",this.actor||0,e,t);return}De("#notice").textContent=e,this.noticeTime=t}groundY(e,t){return V(e,t)}key(e,t){let n=e.code;if(this.keys[n]=t,n==="KeyM"){De("#map").classList.toggle("large",t);return}if(n==="Tab"){e.preventDefault(),De("#scores").hidden=!t;return}if(n==="KeyE"){t&&!e.repeat&&this.toggleBuild();return}if(!t||e.repeat)return;let i=this.me,s=i.spec;if(n==="KeyR"){this.mark();return}if(n==="KeyQ"&&(this.scope=!this.scope,this.scope?(this.pitch=.065,this.free=!0):(this.pitch=.32,this.free=!1,this.yaw=i.yaw)),n==="KeyF"&&(this.yaw=i.yaw,this.free=!1,this.scope=!1,this.pitch=.275,this.zoom=s.type===4?28:22),(n==="KeyG"||n==="KeyT")&&!s.mgOnly&&s.type!==4&&(this.mg=!1,this.high=n==="KeyT",this.notice(this.high?"\u041D\u0430\u0432\u0435\u0441\u043D\u043E\u0439 \u043E\u0433\u043E\u043D\u044C":"\u041D\u0430\u0441\u0442\u0438\u043B\u044C\u043D\u044B\u0439 \u043E\u0433\u043E\u043D\u044C")),n==="KeyB"&&!s.mgOnly&&s.type!==4&&(this.mg=!this.mg,this.notice(this.mg?"\u041F\u0443\u043B\u0435\u043C\u0451\u0442":"\u0413\u043B\u0430\u0432\u043D\u043E\u0435 \u043E\u0440\u0443\u0434\u0438\u0435")),n==="KeyP"&&s.type!==4&&(this.hatch=!this.hatch,i.turret.children[1]&&(i.turret.children[1].rotation.x=this.hatch?-1.24:0),this.notice(this.hatch?"\u041B\u044E\u043A \u043E\u0442\u043A\u0440\u044B\u0442 \xB7 \u0440\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u043D\u044B\u0439 \u043E\u0431\u0437\u043E\u0440":"\u041B\u044E\u043A \u0437\u0430\u043A\u0440\u044B\u0442")),/^Digit[1-6]$/.test(n)){let r=+n.slice(-1)-1;if(this.build.open){r<ot.length&&this.selectBuild(r);return}r<3&&!s.mgOnly&&s.type!==4&&(this.ammo=r,this.mg=!1,this.notice(["\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u044B\u0439 \u0441\u043D\u0430\u0440\u044F\u0434","\u0411\u044B\u0441\u0442\u0440\u0430\u044F \u043F\u0435\u0440\u0435\u0437\u0430\u0440\u044F\u0434\u043A\u0430 \xB7 \u0443\u0440\u043E\u043D \u221230%","\u0414\u0430\u043B\u044C\u043D\u043E\u0431\u043E\u0439\u043D\u044B\u0439 \u0441\u043D\u0430\u0440\u044F\u0434 \xB7 \u0443\u0440\u043E\u043D \u221215%"][this.ammo]))}if(n==="KeyC"&&i.hp>0&&(i.repair>0?this.notice("\u0420\u0435\u043C\u043E\u043D\u0442 \u0447\u0435\u0440\u0435\u0437 "+Math.ceil(i.repair)+" \u0441"):i.hp<i.maxHp?(i.hp=ie(i.maxHp,i.hp+Math.round(.45*i.maxHp)),i.repair=22,this.notice("\u0420\u0435\u043C\u043E\u043D\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D")):this.notice("\u0411\u0440\u043E\u043D\u044F \u0446\u0435\u043B\u0430")),n==="KeyX"&&i.hp>0&&s.type!==4){if(i.reset>0){this.notice("\u041C\u0430\u043D\u0451\u0432\u0440 \u0447\u0435\u0440\u0435\u0437 "+Math.ceil(i.reset)+" \u0441");return}for(let r=0;r<16;r++){let a=i.yaw+I+r*.64,c=i.p.x+P(a)*8,l=i.p.z+F(a)*8;if(this.clear(i,c,l)){i.p.set(c,V(c,l),l),i.speed=0,i.reset=12,this.notice("\u041C\u0430\u0448\u0438\u043D\u0430 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0430");break}}}}mouse(e){if(e.type==="wheel"){this.scope=!1,this.zoom=$(this.zoom*Math.exp(e.deltaY*.00128),8,110),this.pitch=$(.17+this.zoom*.009,.22,1.3);return}if(!(e.type==="pointerdown"&&(e.target.closest?.("button")||e.target.closest?.("#buildMenu")))){if(this.build.open&&this.build.sel>=0){if(e.type==="pointerdown"&&e.button===0){this.tryBuild();return}if(e.type==="pointerdown"&&e.button===2){this.cancelBuild();return}}e.button===2&&e.type!=="pointermove"&&(this.drag=e.type==="pointerdown",this.drag&&(this.free=!0,e.target.setPointerCapture?.(e.pointerId))),e.button===0&&e.type!=="pointermove"&&(this.firing=e.type==="pointerdown",this.firing&&(this.queued=.14)),this.drag?(this.yaw-=e.movementX*45e-6*this.cfg.sens,this.pitch=$(this.pitch+e.movementY*33e-6*this.cfg.sens,-.14,1.47),this.pointer={x:this.W/2,y:this.H/2}):(this.pointer.x=e.clientX,this.pointer.y=e.clientY)}}clear(e,t,n){if(z(t)>_e||z(n)>_e||this.solidAt(t,n,-1/0,2))return!1;for(let i of this.units)if(i!==e&&i.hp>0&&(t-i.p.x)**2+(n-i.p.z)**2<4.4**2)return!1;return!0}drive(e,t){if(e.spec.type===4)return this.driveHeli(e,t);let n=e.yaw,i=this.keys,s=e.spec,r=0,a=0;if(e.human)r=+(i.KeyW||i.ArrowUp||0)-(i.KeyS||i.ArrowDown||0),a=+(i.KeyA||i.ArrowLeft||0)-(i.KeyD||i.ArrowRight||0);else{if(e.decision-=t,e.back-=t,e.decision<=0){let _=this.diff;e.decision=_.decide[0]+te()*(_.decide[1]-_.decide[0]);let S=[];for(let T of this.units)if(T.team!==e.team&&T.hp>0){let A=j(T.p,e.p);A<_.range&&this.env.spatial.visible(e.p,T.p)&&S.push([A,T])}for(let T of this.structures)if(T.team!==e.team&&T.hp>0){let A=j(T.p,e.p);A<_.range&&this.env.spatial.visible(e.p,T.p)&&S.push([A,T])}S.sort((T,A)=>T[0]-A[0]);let v=null;for(let T of S)if(!(T[1].human&&_.focus!==1/0&&this.units.filter(A=>A!==e&&!A.human&&A.hp>0&&A.target===T[1]).length>=_.focus)){v=T[1];break}!v&&S.length&&(v=S[0][1]),e.target=v;let y=this.pings[e.team];y&&y.until>this.time&&e.j%3===1?e.goal=y.zone:this.priority>=0&&e.j%3===2&&this.zones[this.priority].owner!==e.team&&(e.goal=this.priority);let b=this.zones[e.goal];if(!(y&&y.until>this.time&&e.j%3===1)&&b.owner===e.team&&!b.contested&&this.zones.some(T=>T.owner!==e.team)){let T=1e9;for(let A=0;A<3;A++){let x=this.zones[A],M=j(e.p,x)+te()*110;x.owner!==e.team&&M<T&&(T=M,e.goal=A)}}}let u=this.zones[e.goal];e.routeTime-=t,(e.routeTime<=0||e.lastGoal!==u)&&(e.mark=this.route(e,u),e.routeTime=.19,e.lastGoal=u);let f=e.mark,p=f.x-e.p.x,m=f.z-e.p.z;f===u&&(p+=e.bias,m+=P(e.j*7)*9);let d=ye(p,m),g=ye(P(d-e.yaw),F(d-e.yaw));a=$(g*3,-1,1),r=f===u&&de(p,m)<5?0:$(F(g)*1.3,.03,1),de(p,m)<20&&z(g)>.37&&(r*=.42),e.back>0&&(r=-.8,a=e.escape),e.stuck>1&&(e.back=1.2,e.escape=te()<.5?1:-1,e.stuck=0)}e.yaw+=a*t*(.84+s.speed*.011)*(r<0?-1:1),e.human&&!this.free&&(this.yaw+=e.yaw-n);let c=s.speed/3.6*r*(r<0?.59:1);e.speed+=$(c-e.speed,-t*13,t*(r===0?16:9));let l=e.p.x+P(e.yaw)*e.speed*t,h=e.p.z+F(e.yaw)*e.speed*t;this.clear(e,l,h)?(e.p.set(l,V(l,h)+.04,h),e.stuck=0):(e.speed=0,e.stuck+=t),e.mesh.quaternion.setFromUnitVectors(G(0,1,0),rp(l,h)),e.mesh.rotateY(e.yaw),this.cfg.quality>0&&(e.human||j(e.p,this.me.p)<90)&&yp(e),z(e.speed)>5&&te()<t*6&&j(e.p,this.me.p)<90&&this.cfg.quality>0&&this.puff(e.p.clone().add(G(-P(e.yaw)*3,.45,-F(e.yaw)*3)),this.cfg.map===2?15070719:12824711,1.2,.72,G(0,1,0))}driveHeli(e,t){let n=this.keys,i=e.spec,s=e.yaw,r=0,a=0,c=0;e.human&&(r=(n.KeyW||n.ArrowUp?1:0)-(n.KeyS||n.ArrowDown?1:0),a=(n.KeyA||n.ArrowLeft?1:0)-(n.KeyD||n.ArrowRight?1:0),c=(n.Space?1:0)-(n.ShiftLeft||n.ShiftRight?1:0)),e.yaw+=a*1.35*t,e.human&&!this.free&&(this.yaw+=e.yaw-s);let l=i.speed/3.6,h=r*l*(r<0?.55:1);e.speed+=$(h-e.speed,-t*26,t*16);let u=c*9;e.vy+=$(u-e.vy,-t*15,t*15);let f=$(e.p.x+P(e.yaw)*e.speed*t,-_e+12,_e-12),p=$(e.p.z+F(e.yaw)*e.speed*t,-_e+12,_e-12),m=V(f,p),d=e.p.y+e.vy*t;d>m+115&&(d=m+115,e.vy=0),this.solidAt(f,p,d+1.2,1.2)&&(f=e.p.x,p=e.p.z,m=V(f,p),e.speed*=.25);let g=m+.05;d<g&&(d=g,e.vy=0),e.p.set(f,d,p);let _=r>0?.16:r<0?-.12:0;e.tilt+=(_-e.tilt)*ie(1,t*4.5),e.roll+=(a*.24-e.roll)*ie(1,t*4.5),e.mesh.quaternion.setFromEuler(new Ie(e.tilt,e.yaw,e.roll,"YXZ")),e.rotorAngle=(e.rotorAngle||0)+t*42;let S=e.mesh.userData;S.rotor&&(S.rotor.rotation.y=e.rotorAngle),S.tailRotor&&(S.tailRotor.rotation.x=e.rotorAngle*1.6),e.shadow&&(e.shadow.position.set(e.p.x,V(e.p.x,e.p.z)+.14,e.p.z),e.shadow.rotation.set(-I/2,0,-e.yaw)),z(e.speed)>4&&d-g<3&&te()<t*8&&j(e.p,this.me.p)<90&&this.cfg.quality>0&&this.puff(G(e.p.x-P(e.yaw)*2,g+.3,e.p.z-F(e.yaw)*2),this.cfg.map===2?15070719:12824711,1.1,.6,G(-P(e.yaw)*2,1.2,-F(e.yaw)*2))}camera(){let e=this.me,t=this.cam,n=this.yaw,i=this.pitch,s=this.scope?1.6:this.zoom,r=e.p.clone();r.y+=this.scope?3.5:1.75+ie(s*.058,4);let a=G(P(n)*F(i),-P(i),F(n)*F(i));t.position.copy(r).addScaledVector(a,-s),t.position.y=Ae(t.position.y,V(t.position.x,t.position.z)+1.4);for(let c=1;c<=s;c++){let l=r.clone().addScaledVector(a,-c);if(this.env.spatial.at(l.x,l.z,l.y,1)){t.position.copy(r).addScaledVector(a,-Ae(.5,c-1.6));break}}!this.scope&&t.position.distanceTo(r)<6&&(t.position.y+=4),t.position.y+=(te()-.5)*this.shake,t.lookAt(this.scope?r.addScaledVector(a,24):r),t.fov=this.scope?21:this.hatch?68:54,t.far=this.cfg.range,t.updateProjectionMatrix(),t.updateMatrixWorld(),this.env.follow(e.p,t),this.env.sky.scale.setScalar(t.far/1400)}screen(e){let t=e.clone().project(this.cam);return t.z>1||t.z<-1?null:{x:(t.x+1)*this.W*.5,y:(1-t.y)*this.H*.5}}aimPoint(){let e=this.pointer,t=this.cam,n=this.me,i=n.spec.type===4,s=G(e.x/this.W*2-1,1-e.y/this.H*2,.5).unproject(t).sub(t.position).normalize(),r=1e6,a=null;for(let h of[...this.units,...this.structures])if(h.team!==n.team&&h.hp>0){let u=h.spec?.type===4,f=!!h.def,p=u?1.7:f?1.1:1.28,m=u?3.7:f?2.1:2.8,d=h.p.clone().add(G(0,p,0)),g=d.clone().sub(t.position).dot(s);if(g<0||g>this.cfg.range)continue;let _=t.position.clone().addScaledVector(s,g).distanceTo(d);_<m+g*.012&&_<r&&this.env.spatial.visible(t.position,d)&&(a=d,r=_)}let c=i?280:this.mg?145:this.ammo===2?440:320;if(a&&j(a,n.p)<c)return a;let l=t.position.clone();for(let h=0;h<650&&(l.addScaledVector(s,1.3),!(l.y<=V(l.x,l.z)||j(l,n.p)>c));h+=1.3);return j(n.p,l)<5&&l.copy(n.p).add(G(6*P(this.yaw),0,6*F(this.yaw))),l.y=V(l.x,l.z)+.08,l}weapon(e,t){if(e.spec.type===4)return this.weaponHeli(e,t);let n=e.human,i=e.spec,s=n&&(this.mg||i.mgOnly),r=!s&&(n?this.high:i.type===3),a=n?this.aimPoint():e.target?.p.clone();if(!a||!n&&e.target.hp<=0){e.aim=Ti(e.aim,e.yaw,t),e.turret.rotation.y=e.aim-e.yaw;return}if(!n){let b=j(e.p,a),T=e.target.spec?.type===4,A=e.target.speed,x=b/(r?90:152)*(T?1:.7)*this.diff.lead;a.x+=A*P(e.target.yaw)*x,a.z+=A*F(e.target.yaw)*x,a.y=T?e.target.p.y+1.6:V(a.x,a.z)+1.15}let c=ye(a.x-e.p.x,a.z-e.p.z);e.aim=Ti(e.aim,c,t*(n?3.7:this.diff.turret));let l=a.clone().sub(e.p).applyQuaternion(e.mesh.quaternion.clone().invert());e.turret.rotation.y=ye(l.x-e.turret.position.x,l.z-e.turret.position.z)+e.aim-c;let h=e.turret.localToWorld(G(0,e.gun.position.y,0)),u=ye(a.x-h.x,a.z-h.z)+e.aim-c,f=Ae(4,j(h,a)),p=s?f/320:r?.52+f/84:f/(n&&this.ammo===2?217:151),m=s?0:r?43:32,d=G(P(u)*f/p,(a.y-h.y)/p+m*p*.5,F(u)*f/p),g=d.clone().applyQuaternion(e.mesh.quaternion.clone().invert());if(e.gun.rotation.x=$(-ye(g.y,de(g.x,g.z)),-1.23,.32),e.gun.position.z=-Ae(0,e.timer-(e.cycle||0)+.24)*1.5,n&&(this.pred={start:h,v:d.clone(),gravity:m,dur:p,d:f},this.ready=z(P(c-e.aim))<.055&&F(c-e.aim)>0),this.net&&!this.server||(s?e.machine:e.timer)>0||n&&!(this.firing||this.keys.Space||this.queued>0)||n&&this.build.open&&this.build.sel>=0||!n&&(F(c-e.aim)<.995||e.protect>0))return;n&&(this.queued=0);let _=this.diff;if(!n){let b=(.021+te()*.026)*_.spread;d.x+=(te()-.5)*b*f/p,d.z+=(te()-.5)*b*f/p}let S=s?i.mgOnly?i.dmg:13:i.dmg*(n?[1,.7,.85][this.ammo]:_.dmg);n&&(S*=_.playerDmg),s?e.machine=i.mgOnly?i.reload:.112:e.timer=e.cycle=i.reload*(n?[1,.63,1.05][this.ammo]:_.reload);let v=new le(No,Fo);this.group.add(v),s&&v.scale.setScalar(.54);let y=ie(f*.45,i.gun)/d.length();v.position.copy(h).addScaledVector(d,y),v.position.y-=m*y*y*.5,d.y-=m*y,this.launch({obj:v,v:d,gravity:m,u:e,mg:s,dmg:S,age:0,limit:s?.48:6,noBoom:s}),n&&(this.shake=s?.07:.54),this.puff(v.position,16755797,s?.46:1.6,.17,G(),!0),zs((s?.23:.77)/(1+j(this.me.p,e.p)*.048),s)}weaponHeli(e,t){let n=e.human,i=e.spec,s=n?this.aimPoint():e.target?.p.clone();if(!s||!n&&e.target.hp<=0){e.aim=Ti(e.aim,e.yaw,t),e.turret.rotation.y=e.aim-e.yaw;return}let r=ye(s.x-e.p.x,s.z-e.p.z);e.aim=Ti(e.aim,r,t*(n?4.2:this.diff.turret));let a=s.clone().sub(e.p).applyQuaternion(e.mesh.quaternion.clone().invert());e.turret.rotation.y=ye(a.x-e.turret.position.x,a.z-e.turret.position.z)+e.aim-r;let c=e.turret.localToWorld(G(0,e.gun.position.y,0)),l=ye(s.x-c.x,s.z-c.z)+e.aim-r,h=Ae(4,j(c,s)),u=13,f=h/260,p=G(P(l)*h/f,(s.y-c.y)/f+u*f*.5,F(l)*h/f),m=p.clone().applyQuaternion(e.mesh.quaternion.clone().invert());if(e.gun.rotation.x=$(-ye(m.y,de(m.x,m.z)),-1.23,.32),n&&(this.pred={start:c,v:p.clone(),gravity:u,dur:f,d:h},this.ready=z(P(r-e.aim))<.07&&F(r-e.aim)>0),this.net&&!this.server||e.machine>0||n&&!(this.firing||this.queued>0))return;n&&(this.queued=0),e.machine=i.reload*(n?1:this.diff.reload);let d=new le(No,Fo);this.group.add(d),d.scale.setScalar(.62);let g=ie(h*.45,i.gun)/p.length();d.position.copy(c).addScaledVector(p,g),d.position.y-=u*g*g*.5,p.y-=u*g,this.launch({obj:d,v:p,gravity:u,u:e,mg:!1,heli:!0,dmg:i.dmg*(n?this.diff.playerDmg:this.diff.dmg),age:0,limit:1.2,noBoom:!0,splash:0}),n&&(this.shake=.09),this.puff(d.position,16755797,.52,.15,G(),!0),zs(.2/(1+j(this.me.p,e.p)*.048),!0)}stepStructures(e){for(let t of[...this.structures]){if(t.hp<=0||!t.def.gun)continue;let n=t.def.gun,i=t.def;t.cool=Ae(0,t.cool-e),t.think-=e;let s=t.target;if(t.think<=0||!s||s.hp<=0||j(t.p,s.p)>n.range||n.minRange&&j(t.p,s.p)<n.minRange){t.think=.28+te()*.22,t.target=null;let T=1e9;for(let A of this.units)if(A.hp>0&&A.team!==t.team){let x=j(A.p,t.p);if(x>n.range||x<(n.minRange||0)||!n.arc&&!this.env.spatial.visible(t.p,A.p))continue;let M=x-(A.spec.type===4&&n.preferAir?n.range*.7:0);M<T&&(T=M,t.target=A)}s=t.target}if(!s)continue;let r=s.spec.type===4,a=r?1.7:1.25,c=s.p.x,l=s.p.z,h=r?s.p.y+a:V(s.p.x,s.p.z)+a,u=ye(c-t.x,l-t.z);t.aim=Ti(t.aim,u,e*n.turn),t.turret.rotation.y=t.aim-t.yaw;let f=ye(P(u-t.aim),F(u-t.aim));if(z(f)>.075||t.cool>0)continue;let p=Ae(4,de(c-t.x,l-t.z)),m=P(s.yaw)*s.speed,d=F(s.yaw)*s.speed;t.mesh.updateMatrixWorld(!0);let g=t.gun.localToWorld(G(0,0,t.gunLen)),_;if(n.arc){let T=n.gravity,A=$(.55+p/72,1,3.8),x=c+m*A,M=l+d*A,E=V(x,M)+.3;_=G((x-g.x)/A,(E-g.y)/A+T*A*.5,(M-g.z)/A)}else{let T=p/n.speed,A=n.preferAir?1:.7,x=c+m*T*A,M=l+d*T*A,E=r?h:V(x,M)+a;_=G((x-g.x)/T,(E-g.y)/T+n.gravity*T*.5,(M-g.z)/T);let C=n.spread;C&&(_.x+=(te()-.5)*C*p/T,_.z+=(te()-.5)*C*p/T,_.y+=(te()-.5)*C*.5*p/T)}let S=$(ye(_.y,de(_.x,_.z)),-.12,1.3);t.gun.rotation.x=-S;let v=!!(n.splash&&n.splash>1),y=new le(No,Fo);y.scale.setScalar(v?1:.56),this.group.add(y);let b=ie(p*.45,t.gunLen)/_.length();y.position.copy(g).addScaledVector(_,b),n.arc&&(y.position.y-=n.gravity*b*b*.5),_.y-=n.gravity*b,this.launch({obj:y,v:_,gravity:n.gravity,u:t.owner,mg:!1,dmg:n.dmg,age:0,limit:v?7:.9,noBoom:!(n.blast>0),blast:n.blast??1,splash:n.splash??0}),t.cool=n.interval*(.96+te()*.08),this.puff(g,16755797,v?1.1:.5,.15,G(),!0),zs((v?.55:.2)/(1+j(this.me.p,t.p)*.05))}}launch(e){this.shots.push(e)}impact(e,t,n,i){let{u:s,dmg:r,mg:a}=t;t.noBoom||this.explode(e,t.blast??1);let c=t.splash??(a?0:s.spec.type===3?12:6.4);for(let l of this.units){if(l.hp<=0||l.team===s.team||l.protect>0)continue;let h=j(l.p,e);if(l!==n&&(h>=c||z(l.p.y-e.y)>5))continue;let u=l===n?dp(l,s.p):null,f=l===n?u==="front"?hp:u==="rear"?up:1:.64*(1-h/c),p=ie(l.hp,Math.round(r*f));if(!(p<1)&&(l.hp-=p,l.sinceHit=0,s.damage+=p,s.spec&&s.slot!=null&&l.contributors?.set(s,this.time),this.server&&this.event("hit",s.uid||0,l.uid||0,p,u,Fl(l,s.p),ye(s.p.x-l.p.x,s.p.z-l.p.z),l.p.toArray()),l.human&&!this.server&&(this.tint=.45,this.shake=.51,this.hurt={t:1.8,dir:Fl(l,s.p),zone:u,loss:p,angle:ye(s.p.x-l.p.x,s.p.z-l.p.z)}),s.human&&!this.server&&(this.hit=.34,this.texts.push({p:l.p.clone().add(G(0,l.spec.type===4?3.6:4,0)),t:1.25,txt:"\u2212"+p+(u?" \xB7 "+Nl[u]:"")})),l.hp<=0)){for(let[m,d]of l.contributors||[])m!==s&&this.time-d<12&&(m.assists++,this.server&&m.uid&&this.event("note",m.uid,"\u041F\u043E\u043C\u043E\u0449\u044C \u0432 \u0443\u043D\u0438\u0447\u0442\u043E\u0436\u0435\u043D\u0438\u0438",2),m===this.me&&!this.server&&this.notice("\u041F\u043E\u043C\u043E\u0449\u044C \u0432 \u0443\u043D\u0438\u0447\u0442\u043E\u0436\u0435\u043D\u0438\u0438"));s.kills++,l.deaths++,l.respawn=3,l.mesh.visible=!1,l.shadow&&(l.shadow.visible=!1),this.scores[s.team]+=5,this.explode(l.p.clone().add(G(0,l.spec.type===4?1.8:1.62,0)),l.spec.type===4?3:2.6),this.server&&this.event("kill",s.uid||0,l.uid||0,l.spec.name,s.name),s.human&&!this.server&&this.notice("\u0423\u043D\u0438\u0447\u0442\u043E\u0436\u0435\u043D  \xB7  "+l.spec.name+"   +5"),l.human&&!this.server&&this.notice("\u0412\u0430\u0441 \u0443\u043D\u0438\u0447\u0442\u043E\u0436\u0438\u043B "+s.name+"  \xB7  "+s.spec.name,3)}}for(let l of[...this.structures]){if(l.hp<=0||l.team===s.team)continue;let h=j(l.p,e);if(l!==i&&(h>=c||z(l.p.y-e.y)>6))continue;let u=l===i?1:.64*(1-h/c),f=ie(l.hp,Math.round(r*u));f<1||(l.hp-=f,l.hp<=0&&this.destroyStructure(l))}}fireStep(e){for(let t=this.shots.length-1;t>=0;t--){let n=this.shots[t],i=n.obj.position;n.age+=e;let s=null,r=null,a=!1,c=Math.ceil(n.v.length()*e/1.26),l=e/c;for(let h=0;h<c;h++){if(i.addScaledVector(n.v,l),i.y-=n.gravity*l*l*.5,n.v.y-=n.gravity*l,i.y<=V(i.x,i.z)||this.env.spatial.at(i.x,i.z,i.y)){a=!0;break}let u=this.structureAt(i.x,i.z,i.y);if(u){r=u,a=!0;break}for(let f of this.units)if(f.hp>0&&f.team!==n.u.team){let p=f.spec.type===4,m=f.p.y+(p?1.7:1.28),d=p?3.1:2.78,g=p?2.05:1.76;if(z(i.y-m)<g&&j(f.p,i)<d){s=f,a=!0;break}}if(a)break}(a||n.age>n.limit||z(i.x)>_e+10||z(i.z)>_e+10)&&(a&&this.impact(i,n,s,r),this.group.remove(n.obj),this.shots.splice(t,1))}}puff(e,t,n,i,s,r=!1){if(this.fx.length>186||j(e,this.me.p)>this.cfg.range)return;let a=new le(Mp,new Ye({color:t,transparent:!0,depthWrite:!1,blending:r?ao:ei}));a.position.copy(e),a.scale.setScalar(n*.3),this.group.add(a),this.fx.push({obj:a,v:s,r:n,life:i,t:i})}explode(e,t){let n=j(this.me.p,e);if(!(n>this.cfg.range)){zs(ie(.9,t*.83/(1+n*.041))),this.puff(e,16760166,t*2,.24,G(0,1,0),!0);for(let i=0;i<3+this.cfg.quality*3;i++){let s=i%3===0;this.puff(e,s?16737047:i%2?3751490:7829615,(.59+te())*t,s?.48:1.13+te(),G(te()-.5,.2+te(),te()-.5).multiplyScalar(3.2*t),s)}}}updateFX(e){for(let t=this.fx.length-1;t>=0;t--){let n=this.fx[t];if(n.t-=e,n.t<=0){this.group.remove(n.obj),n.obj.material.dispose(),this.fx.splice(t,1);continue}n.obj.position.addScaledVector(n.v,e),n.obj.material.opacity=.86*n.t/n.life,n.obj.scale.setScalar(n.r*(1.39-n.t/n.life))}this.shake=Ae(0,this.shake-e*1.95),this.tint-=e,this.hit-=e,this.hurt&&(this.hurt.t-=e)<=0&&(this.hurt=null),this.noticeTime-=e,this.noticeTime<=0&&(De("#notice").textContent="")}get priority(){return this.cfg.priority?[1,0,2][Math.floor(this.time/75)%3]:-1}mark(){let e=this.me;if(e.hp<=0||e.lastMark!=null&&this.time-e.lastMark<4)return;let t=this.aimPoint(),n=this.zones.reduce((i,s)=>j(i,t)<j(s,t)?i:s);e.lastMark=this.time,this.pings[e.team]={x:t.x,z:t.z,zone:this.zones.indexOf(n),until:this.time+12},this.notice("\u0421\u0431\u043E\u0440 \u0443 \u0442\u043E\u0447\u043A\u0438 "+n.name+" \xB7 \u043C\u0435\u0442\u043A\u0430 \u043D\u0430 12 \u0441")}capture(e){for(let t of this.zones){let n=[0,0];for(let s of this.units)s.hp>0&&j(s.p,t)<19&&(s.spec.type!==4||s.p.y-V(s.p.x,s.p.z)<=6)&&n[s.team]++;t.contested=n[0]&&n[1];let i=t.owner;if(!t.contested){let s=(n[1]?1:n[0]?-1:0)*ie(2,Math.sqrt(n[1]+n[0]));t.value=$(t.value+s*e*.2,-1,1),z(t.value)>=1?t.owner=t.value>0?1:0:(t.owner===0&&t.value>=0||t.owner===1&&t.value<=0)&&(t.owner=-1)}if(t.owner>=0&&(this.scores[t.owner]+=e*(t===this.zones[this.priority]?2:1),i!==t.owner)){for(let s of this.units)s.hp>0&&s.team===t.owner&&j(s.p,t)<19&&s.p.y-V(s.p.x,s.p.z)<=6&&s.captures++;this.notice(Ll[t.owner]+" \u0437\u0430\u0445\u0432\u0430\u0442\u0438\u043B\u0438 \u0442\u043E\u0447\u043A\u0443 "+t.name)}t.flag.material.color.setHex(In[t.owner]||15987434)}}audio(){Pn&&(Pn.gain.value=this.cfg.sound?this.cfg.volume*.01:0,Ai.frequency.value=43+z(this.me.speed)*2.65,Ln.gain.value=this.me.hp>0?.063+z(this.me.speed)*.006:0)}frame(e){this.time+=e,this.queued-=e,Ae(z(this.me.p.x),z(this.me.p.z))>_e-9&&this.noticeTime<=0&&this.notice("\u0413\u0440\u0430\u043D\u0438\u0446\u0430 \u043A\u0430\u0440\u0442\u044B",1.2),this.audio();for(let t of this.units){if(t.hp<=0){t.respawn-=e,t.respawn<=0&&(this.spawn(t),t.human&&(this.key({code:"KeyF"},!0),this.notice("\u0412 \u0441\u0442\u0440\u043E\u044E \xB7 \u0437\u0430\u0449\u0438\u0442\u0430 6 \u0441")));continue}for(let n of["timer","machine","repair","protect","reset"])t[n]=Ae(0,t[n]-e);this.upkeep(t,e),this.drive(t,e)}this.camera();for(let t of this.units)t.hp>0&&(t.mesh.visible=!(t.human&&this.scope),this.weapon(t,e));if(this.stepStructures(e),this.updateBuild(e),this.me.spec.type===5&&this.me.mesh.userData.cargo){let t=this.me.mesh.userData.cargo,n=Math.ceil(this.me.crates/this.me.spec.crates*t.length);t.forEach((i,s)=>i.visible=s<n)}this.fireStep(e),this.updateFX(e),this.capture(e),this.env.snow?.(this.cam.position,e,this.cfg.quality),this.renderer.render(this.scene,this.cam),this.draw(e),(Ae(...this.scores)>=500||this.time>=480)&&this.finish()}result(){let e=this.scores.map(Math.floor);return e[0]===e[1]?"\u041D\u0438\u0447\u044C\u044F":e[this.cfg.side]>e[1-this.cfg.side]?"\u041F\u043E\u0431\u0435\u0434\u0430":"\u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435"}summary(){let e=this.me;return[["\u0421\u0438\u043D\u0438\u0435 / \u041A\u0440\u0430\u0441\u043D\u044B\u0435",this.scores.map(Math.floor).join(" / ")],["\u0422\u0435\u0445\u043D\u0438\u043A\u0430",e.spec.name],["\u0421\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u044C \u0418\u0418",this.diff.name],["\u0423\u043D\u0438\u0447\u0442\u043E\u0436\u0435\u043D\u043E",e.kills],["\u041F\u043E\u043C\u043E\u0449\u044C \u0432 \u0443\u043D\u0438\u0447\u0442\u043E\u0436\u0435\u043D\u0438\u0438",e.assists],["\u0417\u0430\u0445\u0432\u0430\u0447\u0435\u043D\u043E \u0442\u043E\u0447\u0435\u043A",e.captures],["\u041F\u043E\u0441\u0442\u0440\u043E\u0435\u043D\u043E",e.built],["\u041F\u043E\u0442\u0435\u0440\u0438",e.deaths],["\u041D\u0430\u043D\u0435\u0441\u0435\u043D\u043E \u0443\u0440\u043E\u043D\u0430",Math.round(e.damage)]].map(([t,n])=>'<div class="summary">'+t+"<b>"+n+"</b></div>").join("")}paintMap(){let e=document.createElement("canvas");e.width=e.height=420;let t=e.getContext("2d");for(let n=0;n<420;n+=3)for(let i=0;i<420;i+=3){let s=V((n-210)/Ce,(i-210)/Ce);t.fillStyle=this.cfg.map===2?"hsl(204 25% "+(36+s*2)+"%)":this.cfg.map===1?"#575e65":"hsl(146 16% "+(24+s*.92)+"%)",t.fillRect(n,i,3,3)}t.fillStyle="#cee8ee28";for(let n=1;n<6;n++)t.fillRect(70*n,0,2,420),t.fillRect(0,70*n,420,2);for(let n of this.env.blocks){let i=Ae(1.7,(n.w||n.r)*Ce),s=Ae(1.7,(n.d||n.r)*Ce);t.fillStyle=this.cfg.map===1?"#272f36":"#172725",t.fillRect(210+n.x*Ce-i,210+n.z*Ce-s,2*i,2*s)}this.base=e}minimap(){let e=this.map,t=this.me;e.drawImage(this.base,0,0),e.textAlign="center",e.font="bold 23px Arial";for(let i of this.zones){let s=210+i.x*Ce,r=210+i.z*Ce;e.fillStyle=$e[i.owner]||"#fff",e.fillRect(s-16,r-16,32,32),e.fillStyle="#0a1a1e",e.fillText(i.name,s,r+8)}for(let i of this.crates)if(i.count>0){let s=210+i.x*Ce,r=210+i.z*Ce;e.fillStyle="#ffd166",e.strokeStyle="#3b2a0a",e.lineWidth=2,e.fillRect(s-5,r-5,10,10),e.strokeRect(s-5,r-5,10,10)}for(let i of this.structures){let s=210+i.p.x*Ce,r=210+i.p.z*Ce;e.fillStyle=$e[i.team],e.strokeStyle="#071315",e.lineWidth=2,e.beginPath(),e.arc(s,r,i.def.gun?6:5,0,we),e.fill(),e.stroke()}let n=this.pings[t.team];if(n?.until>this.time){let i=210+n.x*Ce,s=210+n.z*Ce;e.lineWidth=4,e.strokeStyle="#ff9140",e.beginPath(),e.arc(i,s,16+4*P(this.time*5),0,we),e.stroke()}for(let i of[...this.units.filter(s=>s!==t),t])i.hp<=0||i.team!==t.team&&j(t.p,i.p)>ie(230,this.cfg.range)||(e.save(),e.translate(210+i.p.x*Ce,210+i.p.z*Ce),e.rotate(-i.yaw),i===t&&(e.save(),e.rotate(i.yaw-this.yaw),e.fillStyle="#fff3",e.beginPath(),e.moveTo(0,0),e.lineTo(-72,96),e.lineTo(72,96),e.fill(),e.restore(),e.scale(1.48,1.48)),e.fillStyle=i===t?"white":$e[i.team],e.strokeStyle="#071315",e.lineWidth=2,e.beginPath(),e.moveTo(0,11),e.lineTo(-7,-8),e.lineTo(7,-8),e.closePath(),e.fill(),e.stroke(),e.restore())}draw(e){let t=this.hud,n=this.W,i=this.H,s=this.me,r=s.spec,a=n/2,c=i/2,l=r.type===4;t.clearRect(0,0,n,i);let h=(x,M,E,C,O)=>{t.fillStyle=O,t.fillRect(x,M,E,C)},u=(x,M,E,C=15,O="#fff")=>{t.font="bold "+C+"px Bahnschrift, Arial",t.fillStyle=O,t.textAlign="center",t.shadowColor="#081621",t.shadowBlur=4,t.fillText(x,M,E),t.shadowBlur=0},f=(x,M,E,C=2)=>{!x||!M||(t.strokeStyle=E,t.lineWidth=C,t.beginPath(),t.moveTo(x.x,x.y),t.lineTo(M.x,M.y),t.stroke())},p=(x,M,E,C,O=2)=>{t.strokeStyle=C,t.lineWidth=O,t.beginPath(),t.arc(x,M,E,0,we),t.stroke()};if(this.tint>0){let x=t.createRadialGradient(a,c,i*.35,a,c,n*.57);x.addColorStop(0,"#ff432000"),x.addColorStop(1,"rgba(250,40,20,"+this.tint+")"),h(0,0,n,i,x)}for(let x of this.zones){let M=this.screen(G(x.x,x.y+12,x.z)),E=j(s.p,x);!M||E>this.cfg.range||M.y<85||(h(M.x-14,M.y-15,28,28,"#0d1b27d9"),u(x.name,M.x,M.y+6,19,$e[x.owner]),u(Math.round(E)+" \u043C",M.x,M.y+30,13))}for(let x of this.units)if(x!==s&&x.hp>0){let M=j(s.p,x.p),E=this.screen(x.p.clone().add(G(0,(x.spec.type===4?4.6:4.35)+M*.019,0)));if(!E||M>ie(this.cfg.range,240)||E.y<65||!this.env.spatial.visible(this.cam.position,x.p))continue;let C=$e[x.team],O=$(100-M*.42,22,72);h(E.x-O/2-1,E.y-1,O+2,6,"#0d1729dd"),h(E.x-O/2,E.y,O*$(x.hp/x.maxHp,0,1),4,C),(x.human||M<100||de(E.x-this.pointer.x,E.y-this.pointer.y)<60)&&u(x.human?x.name+" \xB7 "+x.spec.name:x.spec.name,E.x,E.y-6,13,C)}for(let x of this.structures){let M=j(s.p,x.p);if(M>ie(this.cfg.range,170))continue;let E=this.screen(G(x.p.x,x.p.y+x.def.h+1.15,x.p.z));if(!E||E.y<65)continue;let C=$(84-M*.36,26,56);h(E.x-C/2-1,E.y-1,C+2,6,"#0d1729dd"),h(E.x-C/2,E.y,C*$(x.hp/x.maxHp,0,1),4,$e[x.team])}for(let x of this.shots){let M=x.obj.position;f(this.screen(M),this.screen(M.clone().addScaledVector(x.v,-.043)),x.mg?"#fffbd9":"#ffb35a",x.mg?1.5:x.heli?2.2:3)}if(s.hp>0&&this.pred){let{v:x,gravity:M,start:E,dur:C,d:O}=this.pred,D,U,H=this.ready?"#e7f7ff":"#ff835f";for(let q=0;q<=65;q++){let J=C*q/65,Q=E.clone().addScaledVector(x,J);if(Q.y-=M*J*J*.5,D=this.screen(Q),q>2&&this.cfg.arc&&!this.mg&&!l&&q%3!==0&&f(U,D,this.high?"#ff5a47ee":"#f2ffffa8",2),Q.y<V(Q.x,Q.z)||this.env.spatial.at(Q.x,Q.z,Q.y))break;U=D}D&&p(D.x,D.y,5,H);let{x:k,y:se}=this.pointer;if(this.scope){p(a,c,i*.446,"#0006",3);for(let q=-5;q<=5;q++)q&&(h(a+32*q,c-5,1,10,"#000c"),h(a-5,c+32*q,10,1,"#000c"))}let ce=this.mg||l?s.machine:s.timer;for(let q=0;q<4;q++){let J=q*I/2+(this.hit>0?.785:0),Q=N=>({x:k+F(J)*N,y:se+P(J)*N});f(Q(8),Q(21),"#111b25b3",4),f(Q(8),Q(21),this.hit>0?"#ff694b":H)}ce>0&&!this.mg&&!l&&(t.strokeStyle="#ff8842",t.lineWidth=3,t.beginPath(),t.arc(k,se,26,-I/2,we*(1-ce/s.cycle)-I/2),t.stroke()),u(Math.round(O)+" \u043C",k,se+43,14),s.timer>0&&!this.mg&&!l&&u(s.timer.toFixed(1)+" \u0441",k,se-33,15,"#ffb180")}else s.hp<=0&&u("\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u0432 \u0431\u043E\u0439 \u0447\u0435\u0440\u0435\u0437 "+Math.ceil(s.respawn),a,c,27);if(s.hp>0&&s.protect>0&&u("\u0417\u0430\u0449\u0438\u0442\u0430 "+Math.ceil(s.protect)+" \u0441",a,c-70,18,"#8fe3ff"),s.hp>0&&this.hurt&&this.hurt.t>0){let x=this.hurt,M=x.angle-this.yaw,E=$(x.t/1.8,0,1),C=-P(M),O=-F(M),D=104,U=142;t.globalAlpha=E,t.strokeStyle="#ff6a4a",t.lineWidth=5,t.beginPath(),t.moveTo(a+C*D,c+O*D),t.lineTo(a+C*U,c+O*U),t.stroke();let H=a+C*(U+16),k=c+O*(U+16),se=a+C*(U-2),ce=c+O*(U-2),q=-O,J=C;t.fillStyle="#ff6a4a",t.beginPath(),t.moveTo(H,k),t.lineTo(se+q*10,ce+J*10),t.lineTo(se-q*10,ce-J*10),t.closePath(),t.fill(),t.globalAlpha=1,u("\u2212"+x.loss+(x.zone?" \xB7 "+Nl[x.zone]:"")+" \xB7 \u043E\u0433\u043E\u043D\u044C "+fp[x.dir],a,c+150,20,"#ffb08f")}this.texts=this.texts.filter(x=>(x.t-=e)>0);for(let x of this.texts){let M=this.screen(x.p);M&&u(x.txt,M.x,M.y-42*(1.25-x.t),21,"#ffb585")}h(a-212,15,424,49,"#0b1725dc");for(let x of[0,1]){let M=x?1:-1;u(Math.floor(this.scores[x]),a+M*181,48,24,$e[x]),h(a+M*46,35,M*104,7,"#fff3"),h(a+M*46,35,M*104*ie(1,this.scores[x]/500),7,$e[x])}let m=Math.ceil(480-this.time);u(Math.floor(m/60)+":"+String(m%60).padStart(2,"0"),a,46,19);let d=this.pings[s.team];if(d?.until>this.time){let x=this.screen(G(d.x,V(d.x,d.z)+5,d.z));x&&u("\u25C6 "+Math.round(j(d,s.p))+" \u043C",x.x,x.y,18,"#ff9944")}this.priority>=0&&u("\xD72  "+this.zones[this.priority].name+"  \xB7  "+Math.ceil(75-this.time%75)+" \u0441",a+132,92,16,"#ffac62"),this.zones.forEach((x,M)=>{let E=a+(M-1)*43;h(E-17,69,34,32,M===this.priority?"#9c4815ee":"#0b1725d8"),u(x.name,E,92,18,$e[x.owner]),h(E-17,99,34*z(x.value),3,$e[x.value>0?1:0]),j(s.p,x)<19&&u(x.contested?"\u0422\u043E\u0447\u043A\u0430 \u043E\u0441\u043F\u0430\u0440\u0438\u0432\u0430\u0435\u0442\u0441\u044F":x.owner===s.team?"\u0422\u043E\u0447\u043A\u0430 \u043F\u043E\u0434 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u0435\u043C":"\u0417\u0430\u0445\u0432\u0430\u0442 "+x.name,a,132,18)});let g=l?`<span>\u0412\u044B\u0441\u043E\u0442\u0430 ${Math.round(Ae(0,s.p.y-V(s.p.x,s.p.z)))} \u043C</span>`:r.type===5?`<span>\u041A\u043E\u0440\u043E\u0431\u043A\u0438: ${s.crates}</span>`:"",_=s.maxHp*.6,S=s.hp>0&&s.hp<_&&s.sinceHit>=6,v=s.hp>0&&s.hp<_&&!S?Math.ceil(6-s.sinceHit):0,y=S?`<div class="status"><span class="regen">\u0420\u0435\u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u044F +${Math.round(s.maxHp*.025)}/\u0441 \u0434\u043E ${Math.round(_)}</span></div>`:v?`<div class="status"><span>\u0420\u0435\u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u044F \u0447\u0435\u0440\u0435\u0437 ${v} \u0441</span></div>`:"",b=`<div><strong style="color:${$e[s.team]}">${r.name}</strong><b>${Math.ceil(s.hp)} / ${s.maxHp}</b></div><div class="hp"><div class="bar"><i style="background:${s.hp>s.maxHp*.32?"#81d996":"#ff704a"};width:${$(100*s.hp/s.maxHp,0,100)}%"></i></div><u style="left:60%"></u></div>${y}<div><span>${Math.round(z(s.speed)*3.6)} \u043A\u043C/\u0447</span>${g}<span><kbd>C</kbd> ${s.repair>0?Math.ceil(s.repair)+" c":"\u0420\u0435\u043C\u043E\u043D\u0442"}</span></div>`;b!==this.lastHealth&&(De("#health").innerHTML=b,this.lastHealth=b);let T=(x,M,E)=>'<span class="'+(E?"active":"")+'"><kbd>'+x+"</kbd>"+M+"</span>",A;if(l?A=T("\u041B\u041A\u041C","\u041E\u0433\u043E\u043D\u044C",this.firing)+T("\u041F\u0440\u043E\u0431\u0435\u043B","\u0412\u0432\u0435\u0440\u0445",!!this.keys.Space)+T("Shift","\u0412\u043D\u0438\u0437",!!(this.keys.ShiftLeft||this.keys.ShiftRight)):r.mgOnly?A=T("\u041B\u041A\u041C","\u041F\u0443\u043B\u0435\u043C\u0451\u0442",this.firing||this.keys.Space)+T("E","\u0421\u0442\u0440\u043E\u0438\u0442\u044C",this.build.open):A=T("G","\u041F\u0443\u0448\u043A\u0430",!this.high&&!this.mg)+T("T","\u041D\u0430\u0432\u0435\u0441",this.high&&!this.mg)+T("B","\u041F\u0443\u043B\u0435\u043C\u0451\u0442",this.mg)+T(this.ammo+1,["\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442","\u0411\u044B\u0441\u0442\u0440\u044B\u0439","\u0414\u0430\u043B\u044C\u043D\u0438\u0439"][this.ammo],!1)+T("E","\u0421\u0442\u0440\u043E\u0438\u0442\u044C",this.build.open),this.lastTools!==A&&(De("#weapons").innerHTML=A,this.lastTools=A),this.minimap(),!De("#scores").hidden){let x=M=>'<table><tr style="color:'+$e[M]+'"><th>'+Ll[M]+"</th><th>\u041C\u0430\u0448\u0438\u043D\u0430</th><th>\u0424\u0440\u0430\u0433\u0438</th><th>\u0423\u0440\u043E\u043D</th></tr>"+this.units.filter(E=>E.team===M).sort((E,C)=>C.damage-E.damage).map(E=>'<tr style="color:'+(E.human?"#ffa367":"white")+'"><td>'+E.name.replace(/[&<>]/g,"")+"</td><td>"+E.spec.name+"</td><td>"+E.kills+"</td><td>"+Math.round(E.damage)+"</td></tr>").join("")+"</table>";De("#scores").innerHTML="<div><h2>"+this.mapInfo.name+" \xB7 \u0417\u0430\u0445\u0432\u0430\u0442</h2><section>"+x(0)+x(1)+"</section></div>"}}};var ve=o=>Math.round(o*100)/100,Ci=o=>o.toArray().map(ve),Ol=bt.filter(o=>o.type<4);function zl(o,e){let t=[0,1].map(n=>o.filter(i=>i.team===n));return Array.from({length:e*2},(n,i)=>t[i%2][i>>1]||{id:0,index:Ol[Math.floor(Math.random()*Ol.length)].id})}var Bl=["KeyW","KeyS","KeyA","KeyD","Space","ShiftLeft"],Vs=class extends ks{constructor(e,t){super(null,{...e,quality:0,side:0,range:1200},null,{server:!0,roster:t,id:t.find(n=>n.id).id}),this.events=[],this.serial=0,this.users=new Map(this.units.filter(n=>n.uid).map(n=>[n.uid,n])),this.free=!0}puff(){}event(...e){this.events.length<240&&this.events.push(e)}launch(e){e.serial=++this.serial,super.launch(e),this.event("fire",e.u.uid||0,Ci(e.obj.position),!!e.noBoom)}explode(e,t){this.event("boom",Ci(e),t)}aimPoint(){return this.target.clone()}input(e,t){let n=this.users.get(e);if(!n||!Array.isArray(t)||t.length!==11||!t.every(Number.isFinite))return;let[i,s,r,a,c,l,h,u,f,p,m]=t,d=$(s,-_e-10,_e+10),g=$(a,-_e-10,_e+10),_=n.spec.type===4?280:l||n.spec.mgOnly?145:u===2?440:320,S=Math.min(1,_/Math.max(.001,Math.hypot(d-n.p.x,g-n.p.z)));d=n.p.x+(d-n.p.x)*S,g=n.p.z+(g-n.p.z)*S;let v=V(d,g);n.control={at:this.time,mask:i&63,target:G(d,$(r,v-.5,v+119),g),fire:!!c,mg:!!l,high:!!h,ammo:$(u|0,0,2)},n.hatch=!!p,m&&(n.tap=this.time+.12),f&&Number.isInteger(f)&&f>=1&&f<=9&&this.time>=(n.nextAction||0)&&(n.action=f,n.nextAction=this.time+.09)}control(e){this.me=e,this.actor=e.uid;let t=e.control;(!t||this.time-t.at>.45)&&(t={mask:0,ammo:0}),this.keys={};for(let n=0;n<Bl.length;n++)t.mask&1<<n&&(this.keys[Bl[n]]=!0);this.target=t.target||e.p.clone().add(G(Math.sin(e.yaw)*24,0,Math.cos(e.yaw)*24)),this.ammo=t.ammo,this.high=!!t.high,this.mg=!!t.mg||!!e.spec.mgOnly,this.firing=!!t.fire,this.queued=e.tap>this.time?.12:0}step(e){this.time+=e;for(let t of this.units)if(!t.retired){if(t.hp<=0){t.respawn-=e,t.respawn<=0&&(this.spawn(t),t.uid&&this.event("note",t.uid,"\u0412 \u0441\u0442\u0440\u043E\u044E \xB7 \u0437\u0430\u0449\u0438\u0442\u0430 6 \u0441",2)),t.action=0;continue}for(let n of["timer","machine","repair","protect","reset"])t[n]=Math.max(0,t[n]-e);if(this.upkeep(t,e),t.human&&(this.control(t),t.action)){let n=t.action;t.action=0,n<=3?this.key({code:["","KeyC","KeyX","KeyR"][n]},!0):t.spec.type!==4&&ot[n-4]&&this.structures.length<80&&(this.build.open=!0,this.build.sel=n-4,this.tryBuild(),this.build.open=!1,this.build.sel=-1)}this.drive(t,e)}this.actor=0;for(let t of this.units)t.hp>0&&(t.human&&this.control(t),this.weapon(t,e),t.human&&this.queued===0&&(t.tap=0));return this.actor=0,this.stepStructures(e),this.fireStep(e),this.capture(e),Math.max(...this.scores)>=500||this.time>=480}snapshot(){return{type:"state",time:ve(this.time),scores:this.scores.map(ve),units:this.units.map(t=>[...Ci(t.p),ve(t.yaw),ve(t.aim),ve(t.turret.rotation.y),ve(t.gun.rotation.x),ve(t.speed),ve(t.hp),t.maxHp,ve(t.timer),ve(t.machine),ve(t.cycle||0),ve(t.repair),ve(t.protect),ve(t.respawn),t.crates,ve(t.sinceHit),t.kills,t.deaths,Math.round(t.damage),t.captures,t.assists,ve(t.tilt),ve(t.roll),+!!t.hatch,!!t.retired,t.built]),zones:this.zones.map(t=>[t.owner,ve(t.value),!!t.contested]),shots:this.shots.map(t=>[t.serial,...Ci(t.obj.position),...Ci(t.v),!!t.mg,!!t.heli]),structures:this.structures.map(t=>[t.serial,ot.indexOf(t.def),t.x,t.y,t.z,t.yaw,t.team,t.hp,t.turret?.rotation.y||0,t.gun?.rotation.x||0]),crates:this.crates.map(t=>t.count),events:this.events.splice(0)}}};var qs=!!process.parentPort,rn=qs?{}:process.env,Yl=rn.AP_CODE||(0,ko.randomBytes)(8).toString("hex"),kl=(0,Gs.readFileSync)((0,ql.join)(__dirname,qs?"index.html":"ArmoredPatrol.html"));function Vl(o,e){if(o.method!=="GET"||o.url.split("?")[0]!=="/"){e.writeHead(404),e.end();return}e.writeHead(200,{"Content-Type":"text/html; charset=utf-8","Content-Length":kl.length,"Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","X-Frame-Options":"DENY"}),e.end(kl)}var $l=rn.AP_CERT&&rn.AP_KEY,Ws=$l?(0,Wl.createServer)({cert:(0,Gs.readFileSync)(rn.AP_CERT),key:(0,Gs.readFileSync)(rn.AP_KEY)},Vl):(0,Gl.createServer)(Vl),Bo=new gr.default({server:Ws,path:"/play",maxPayload:2048,perMessageDeflate:!1}),Hl=0,lt,at,Re,Xs,ct=!1,zo=0,Hs=0,Zl=0,xe=new Map,zt=(o,e)=>Number.isInteger(o)&&o>=0&&o<e,kt=(o,e)=>{o?.readyState===1&&o.bufferedAmount<25e4&&o.send(typeof e=="string"?e:JSON.stringify(e))};function Ys(o){let e=JSON.stringify(o);for(let t of xe.values())kt(t.sock,e)}function Jl(o){return{id:o.id,name:o.name,team:o.team,index:o.index,online:!!o.sock}}function Ri(){Ys({type:"lobby",host:lt,options:at,players:Array.from(xe.values(),Jl)})}function Kl(){Re?.dispose(),Re=null,ct=!1,Xs=null;for(let[o,e]of xe)e.sock||xe.delete(o);xe.has(lt)||(lt=xe.keys().next().value),xe.size&&Ri()}function Oo(o){if(xe.delete(o.id),o.id===lt&&(lt=Array.from(xe.values()).find(t=>t.sock)?.id),!xe.size){Kl();return}if(!Re){Ri();return}let e=Re.users.get(o.id);e&&(e.hp=0,e.retired=!0,e.respawn=0,Re.users.delete(o.id),Ys({type:"left",id:o.id}))}function Ap(){let o=zl(Array.from(xe.values(),Jl),at.bots);Re=new Vs(at,o),Xs={type:"begin",options:at,roster:o},zo=performance.now(),Hs=0,Zl=0,ct=!1,Ys(Xs),jl()}function jl(){let o=Re.snapshot();for(let e of xe.values())e.sock&&kt(e.sock,{...o,ping:Re.pings[e.team],events:o.events.filter(t=>t[0]!=="note"||!t[1]||t[1]===e.id)})}function Cp(){if(!Re||ct)return;let o=performance.now();for(Hs+=Math.min(.2,(o-zo)/1e3),zo=o;Hs>=1/40;)if(Hs-=1/40,ct=Re.step(1/40),(++Zl%2===0||ct)&&jl(),ct){Ys({type:"end"});break}}setInterval(Cp,10);Bo.on("connection",(o,e)=>{if(Bo.clients.size>42)return o.close(1013);let t=null,n=100,i=Date.now();o.alive=!0,o.on("pong",()=>o.alive=!0);let s=a=>{kt(o,{type:"error",text:a}),o.close(1008)},r=setTimeout(()=>{t||o.close()},8e3);o.on("error",()=>o.terminate()),o.on("message",(a,c)=>{if(c||o.readyState!==1)return;let l=Date.now();if(n=Math.min(100,n+(l-i)*.07)-1,i=l,n<0)return o.close(1008);let h;try{h=JSON.parse(a.toString())}catch{return o.close(1008)}if(!(!h||typeof h!="object")){if(!t){if(h.type!=="join"||h.code!==Yl)return s("\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043A\u043E\u0434 \u043A\u043E\u043C\u043D\u0430\u0442\u044B");if(h.version!==1)return s("\u0412\u0435\u0440\u0441\u0438\u0438 \u0438\u0433\u0440\u044B \u0440\u0430\u0437\u043B\u0438\u0447\u0430\u044E\u0442\u0441\u044F. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.");let u=h.token&&Array.from(xe.values()).find(m=>m.token===h.token&&!m.sock);if(u&&Re&&!ct){t=u,t.sock=o,lt||(lt=t.id),kt(o,{type:"welcome",id:t.id,token:t.token}),kt(o,Xs);return}if(h.token)return s("\u0421\u0435\u0430\u043D\u0441 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D. \u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435\u0441\u044C \u0441\u043D\u043E\u0432\u0430.");if(Re)return s("\u0411\u043E\u0439 \u0443\u0436\u0435 \u0438\u0434\u0451\u0442. \u0414\u043E\u0436\u0434\u0438\u0442\u0435\u0441\u044C \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0440\u0430\u0443\u043D\u0434\u0430.");if(!zt(h.index,bt.length)||!zt(h.team,2)||typeof h.name!="string")return s("\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0438\u043C\u044F \u0438 \u0442\u0435\u0445\u043D\u0438\u043A\u0443");let f=h.name.replace(/[^\p{L}\p{N} _.-]/gu,"").trim().slice(0,18);if(!f)return s("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u043E\u0437\u044B\u0432\u043D\u043E\u0439 \u0431\u0443\u043A\u0432\u0430\u043C\u0438 \u0438\u043B\u0438 \u0446\u0438\u0444\u0440\u0430\u043C\u0438");if(!xe.size){let m=h.options||{};at={map:zt(m.map,3)?m.map:0,bots:zt(m.bots,12)&&m.bots>=3?m.bots:8,difficulty:zt(m.difficulty,3)?m.difficulty:1,priority:m.priority!==!1}}if(xe.size>=2*at.bots)return s("\u041D\u0435\u0442 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0445 \u043C\u0435\u0441\u0442");Array.from(xe.values()).some(m=>m.name===f)&&(f+="-"+(Hl+1));let p=h.team;Array.from(xe.values()).filter(m=>m.team===p).length>=at.bots&&(p=1-p),t={name:f,index:h.index,id:++Hl,team:p,token:(0,ko.randomBytes)(16).toString("hex"),sock:o},xe.set(t.id,t),lt??=t.id,kt(o,{type:"welcome",id:t.id,token:t.token}),Ri();return}if(h.type==="ping")return kt(o,{type:"pong",at:h.at});if(h.type==="leave"){Oo(t),t=null,o.close();return}if(Re){h.type==="input"&&!ct&&Re.input(t.id,h.values),h.type==="return"&&ct&&Kl();return}h.type==="switch"&&zt(h.team,2)&&zt(h.index,bt.length)&&(Array.from(xe.values()).filter(u=>u.id!==t.id&&u.team===h.team).length<at.bots?t.team=h.team:kt(o,{type:"warning",text:"\u0412 \u043A\u043E\u043C\u0430\u043D\u0434\u0435 \u043D\u0435\u0442 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0445 \u043C\u0435\u0441\u0442"}),t.index=h.index,Ri()),h.type==="map"&&t.id===lt&&zt(h.map,3)&&(at.map=h.map,at.priority=!!h.priority,Ri()),h.type==="start"&&t.id===lt&&Ap()}}),o.on("close",()=>{if(clearTimeout(r),!t||t.sock!==o)return;if(t.sock=null,!Re||ct)return Oo(t);let a=Re.users.get(t.id);a&&(a.control=null,a.tap=0,a.action=0);let c=t;setTimeout(()=>{!c.sock&&xe.has(c.id)&&Oo(c)},16e3).unref()})});setInterval(()=>{for(let o of Bo.clients){if(!o.alive){o.terminate();continue}o.alive=!1,o.ping()}},1e4).unref();Ws.on("error",o=>{let e=o.code==="EADDRINUSE"?"\u041F\u043E\u0440\u0442 \u0437\u0430\u043D\u044F\u0442. \u0417\u0430\u043A\u0440\u043E\u0439\u0442\u0435 \u0434\u0440\u0443\u0433\u043E\u0439 \u0441\u0435\u0440\u0432\u0435\u0440 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0440\u0443\u0433\u043E\u0439 \u043F\u043E\u0440\u0442.":o.message;qs?process.parentPort.postMessage({error:e}):console.error(e),process.exitCode=1,setTimeout(()=>process.exit(1),100)});Ws.listen(Number(rn.PORT??8787),rn.HOST||"0.0.0.0",()=>{let o=Ws.address().port,e=Object.values((0,Xl.networkInterfaces)()).flat().filter(n=>!n.internal&&n.family==="IPv4").map(n=>n.address);e.sort((n,i)=>Number(i.startsWith("192.168."))-Number(n.startsWith("192.168.")));let t=[...e,"127.0.0.1"].map(n=>($l?"https":"http")+"://"+n+":"+o+"/#"+encodeURIComponent(Yl));qs?process.parentPort.postMessage({links:t}):console.log("Armored Patrol \xB7 "+o+`
`+t.join(`
`))});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

/*
Copyright (c) 2011 Einar Otto Stangvik <einaros@gmail.com>
Copyright (c) 2013 Arnout Kazemier and contributors
Copyright (c) 2016 Luigi Pinca and contributors

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
