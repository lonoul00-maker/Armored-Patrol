const {spawn}=require('node:child_process'),assert=require('node:assert/strict')
const WebSocket=require('ws')
const server=spawn(process.execPath,['dist/ArmoredPatrolServer.cjs'],{env:{...process.env,PORT:'0',HOST:'127.0.0.1'},stdio:['ignore','pipe','pipe']})
server.stderr.on('data',d=>console.log(d.toString().slice(-1100)))
let timer=setTimeout(()=>{server.kill();throw Error('timeout')},18000)
server.stdout.once('data',async data=>{
try{
 const addr=new URL(data.toString().trim().split('\n').at(-1))
 const url='ws://'+addr.host+'/play'
 function peer(index,team,name,token){
 const sock=new WebSocket(url),events=[]
 sock.on('open',()=>sock.send(JSON.stringify({version:1,type:'join',index,team,name,token,code:addr.hash.slice(1),options:{bots:3,map:1,priority:true}})))
 sock.on('message',d=>{let m=JSON.parse(d);events.push(m);if(m.type==='welcome')sock.token=m.token})
 sock.find=async (type,pred=()=>true)=>{
 for(let i=0;i<160;i++){let m=events.find(v=>v.type===type&&pred(v));if(m)return m;await new Promise(r=>setTimeout(r,40))}
 throw Error('Missing '+type+' '+JSON.stringify(events.at(-1)).slice(0,200))}
 sock.cmd=(type,values)=>sock.send(JSON.stringify({type,values}))
 return sock
 }
 const a=peer(17,0,'Engineer')
 await a.find('lobby')
 const b=peer(18,1,'Pilot')
 await a.find('lobby',m=>m.players.length===2)
 b.cmd('start')
 a.cmd('start')
 const first=await a.find('state')
 assert.equal(first.units.length,6)
 await b.find('state')
 a.cmd('input',[0,0,0,0,0,0,0,0,6,0,0])
 b.cmd('input',[17,0,0,-200,1,0,0,0,3,0,1])
 const placed=await b.find('state',s=>s.structures.length===1)
 assert.equal(placed.structures[0][1],2)
 const moving=await a.find('state',s=>s.units[1][1]>.22&&s.shots.length>0)
 const also=await b.find('state',s=>s.time===moving.time)
 assert.deepEqual(moving.units,also.units);assert.deepEqual(moving.zones,also.zones)
 assert(also.ping);assert(!moving.ping)
 const token=b.token;b.terminate()
 await new Promise(r=>setTimeout(r,200))
 const again=peer(18,1,'Pilot',token)
 let resumed=await again.find('state')
 assert(resumed.time>moving.time);assert.equal(resumed.structures.length,1)
 console.log('PASS room, shared shots, helicopter, engineering, team ping, reconnect')
 a.close();again.close()
}finally{clearTimeout(timer);server.kill()}
})
