const {spawn}=require('node:child_process'),assert=require('node:assert/strict'),WS=require('ws')
const server=spawn(process.execPath,['dist/ArmoredPatrolServer.cjs'],{env:{...process.env,PORT:'0',HOST:'127.0.0.1'},stdio:['ignore','pipe','inherit']})
const timer=setTimeout(()=>{server.kill();throw Error('timeout')},17000)
server.stdout.once('data',async data=>{
 const url=new URL(data.toString().trim().split('\n').at(-1)),peers=[]
 function join(i){
 return new Promise((resolve,reject)=>{
 const sock=new WS('ws://'+url.host+'/play')
 peers.push(sock)
 sock.on('open',()=>sock.send(JSON.stringify({version:1,type:'join',index:i%21,team:i%2,name:'Player'+i,code:url.hash.slice(1),options:{bots:11,map:2}})))
 sock.on('message',data=>{
 let m=JSON.parse(data)
 if(m.type==='error')reject(Error(m.text))
 if(m.type==='lobby')resolve(m)
 if(m.type==='state'&&m.time>1&&m.units.length===22)sock.ready=true
 })
 })
 }
 try{
 let lobby
 for(let i=0;i<22;i++)lobby=await join(i)
 assert.equal(lobby.players.length,22)
 await assert.rejects(join(22),/Нет свободных/)
 peers[0].send(JSON.stringify({type:'start'}))
 await new Promise(r=>setTimeout(r,3700))
 assert.equal(peers.filter(p=>p.ready).length,22)
 console.log('PASS 22 clients, 21 vehicle types, room limit, shared state')
 }finally{clearTimeout(timer);for(let s of peers)s.close();server.kill()}
})
