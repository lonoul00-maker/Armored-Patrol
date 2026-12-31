import {createServer as http} from 'node:http'
import {createServer as https} from 'node:https'
import {networkInterfaces} from 'node:os'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {randomBytes} from 'node:crypto'
import {WebSocketServer} from 'ws'
import {Match,roster} from './match.js'
import {tanks} from './models.js'

const embedded=!!process.parentPort
const env=embedded?{}:process.env
const code=env.AP_CODE||randomBytes(8).toString('hex')
const html=readFileSync(join(__dirname,embedded?'index.html':'ArmoredPatrol.html'))
function serve(req,res){
 if(req.method!=='GET'||req.url.split('?')[0]!=='/'){res.writeHead(404);res.end();return}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Length':html.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'})
 res.end(html)
}
const tls=env.AP_CERT&&env.AP_KEY
const server=tls?https({cert:readFileSync(env.AP_CERT),key:readFileSync(env.AP_KEY)},serve):http(serve)
const ws=new WebSocketServer({server,path:'/play',maxPayload:2048,perMessageDeflate:false})
let serial=0,host,options,match,start,over=false,last=0,acc=0,frame=0
const peers=new Map()
const valid=(n,max)=>Number.isInteger(n)&&n>=0&&n<max
const send=(sock,msg)=>{if(sock?.readyState===1&&sock.bufferedAmount<250000)sock.send(typeof msg==='string'?msg:JSON.stringify(msg))}
function all(msg){let data=JSON.stringify(msg);for(let p of peers.values())send(p.sock,data)}
function publicPlayer(p){return {id:p.id,name:p.name,team:p.team,index:p.index,online:!!p.sock}}
function lobby(){
 all({type:'lobby',host,options,players:Array.from(peers.values(),publicPlayer)})
}
function end(){
 match?.dispose();match=null;over=false;start=null
 for(let [id,p] of peers)if(!p.sock)peers.delete(id)
 if(!peers.has(host))host=peers.keys().next().value
 if(peers.size)lobby()
}
function remove(p){
 peers.delete(p.id)
 if(p.id===host)host=Array.from(peers.values()).find(v=>v.sock)?.id
 if(!peers.size){end();return}
 if(!match){lobby();return}
 const u=match.users.get(p.id)
 if(u){
 u.hp=0;u.retired=true;u.respawn=0
 match.users.delete(p.id)
 all({type:'left',id:p.id})
 }
}
function begin(){
 let list=roster(Array.from(peers.values(),publicPlayer),options.bots)
 match=new Match(options,list)
 start={type:'begin',options,roster:list}
 last=performance.now();acc=0;frame=0;over=false
 all(start)
 broadcast()
}
function broadcast(){
 const packet=match.snapshot()
 for(let p of peers.values())if(p.sock)send(p.sock,{...packet,ping:match.pings[p.team],events:packet.events.filter(e=>e[0]!=='note'||!e[1]||e[1]===p.id)})
}
function tick(){
 if(!match||over)return
 let now=performance.now();acc+=Math.min(.2,(now-last)/1000);last=now
 while(acc>=1/40){
 acc-=1/40
 over=match.step(1/40)
 if(++frame%2===0||over)broadcast()
 if(over){all({type:'end'});break}
 }
}
setInterval(tick,10)
ws.on('connection',(sock,req)=>{
 if(ws.clients.size>42)return sock.close(1013)
 let p=null,budget=100,last=Date.now()
 sock.alive=true
 sock.on('pong',()=>sock.alive=true)
 const refuse=text=>{send(sock,{type:'error',text});sock.close(1008)}
 const deadline=setTimeout(()=>{if(!p)sock.close()},8000)
 sock.on('error',()=>sock.terminate())
 sock.on('message',(data,binary)=>{
 if(binary||sock.readyState!==1)return
 const now=Date.now();budget=Math.min(100,budget+(now-last)*.07)-1;last=now
 if(budget<0)return sock.close(1008)
 let m
 try{m=JSON.parse(data.toString())}catch{return sock.close(1008)}
 if(!m||typeof m!=='object')return
 if(!p){
 if(m.type!=='join'||m.code!==code)return refuse('Неверный код комнаты')
 if(m.version!==1)return refuse('Версии игры различаются. Откройте ссылку комнаты в браузере.')
 const old=m.token&&Array.from(peers.values()).find(v=>v.token===m.token&&!v.sock)
 if(old&&match&&!over){
 p=old;p.sock=sock
 if(!host)host=p.id
 send(sock,{type:'welcome',id:p.id,token:p.token});send(sock,start)
 return
 }
 if(m.token)return refuse('Сеанс завершён. Подключитесь снова.')
 if(match)return refuse('Бой уже идёт. Дождитесь следующего раунда.')
 if(!valid(m.index,tanks.length)||!valid(m.team,2)||typeof m.name!=='string')return refuse('Проверьте имя и технику')
 let name=m.name.replace(/[^\p{L}\p{N} _.-]/gu,'').trim().slice(0,18)
 if(!name)return refuse('Введите позывной буквами или цифрами')
 if(!peers.size){
 let opts=m.options||{}
 options={map:valid(opts.map,3)?opts.map:0,bots:valid(opts.bots,12)&&opts.bots>=3?opts.bots:8,difficulty:valid(opts.difficulty,3)?opts.difficulty:1,priority:opts.priority!==false}
 }
 if(peers.size>=2*options.bots)return refuse('Нет свободных мест')
 if(Array.from(peers.values()).some(v=>v.name===name))name+='-'+(serial+1)
 let team=m.team
 if(Array.from(peers.values()).filter(v=>v.team===team).length>=options.bots)team=1-team
 p={name,index:m.index,id:++serial,team,token:randomBytes(16).toString('hex'),sock}
 peers.set(p.id,p);host??=p.id
 send(sock,{type:'welcome',id:p.id,token:p.token});lobby();return
 }
 if(m.type==='ping')return send(sock,{type:'pong',at:m.at})
 if(m.type==='leave'){remove(p);p=null;sock.close();return}
 if(match){
 if(m.type==='input'&&!over)match.input(p.id,m.values)
 if(m.type==='return'&&over)end()
 return
 }
 if(m.type==='switch'&&valid(m.team,2)&&valid(m.index,tanks.length)){
 if(Array.from(peers.values()).filter(v=>v.id!==p.id&&v.team===m.team).length<options.bots)p.team=m.team
 else send(sock,{type:'warning',text:'В команде нет свободных мест'})
 p.index=m.index;lobby()
 }
 if(m.type==='map'&&p.id===host&&valid(m.map,3)){options.map=m.map;options.priority=!!m.priority;lobby()}
 if(m.type==='start'&&p.id===host)begin()
 })
 sock.on('close',()=>{
 clearTimeout(deadline)
 if(!p||p.sock!==sock)return
 p.sock=null
 if(!match||over)return remove(p)
 let u=match.users.get(p.id);if(u){u.control=null;u.tap=0;u.action=0}
 const lost=p
 setTimeout(()=>{if(!lost.sock&&peers.has(lost.id))remove(lost)},16000).unref()
 })
})
setInterval(()=>{for(let sock of ws.clients){
 if(!sock.alive){sock.terminate();continue}
 sock.alive=false;sock.ping()
}},10000).unref()
server.on('error',error=>{
 const text=error.code==='EADDRINUSE'?'Порт занят. Закройте другой сервер или выберите другой порт.':error.message
 if(embedded)process.parentPort.postMessage({error:text})
 else console.error(text)
 process.exitCode=1;setTimeout(()=>process.exit(1),100)
})
server.listen(Number(env.PORT??8787),env.HOST||'0.0.0.0',()=>{
 const port=server.address().port
 let addrs=Object.values(networkInterfaces()).flat().filter(a=>!a.internal&&a.family==='IPv4').map(a=>a.address)
 addrs.sort((a,b)=>Number(b.startsWith('192.168.'))-Number(a.startsWith('192.168.')))
 const links=[...addrs,'127.0.0.1'].map(ip=>(tls?'https':'http')+'://'+ip+':'+port+'/#'+encodeURIComponent(code))
 if(embedded)process.parentPort.postMessage({links})
 else console.log('Armored Patrol · '+port+'\n'+links.join('\n'))
})
