import * as T from 'three'
import {Battle,bang,treads,zoneText} from './battle.js'
import {buildings,teamColors,vec,clamp,sin,cos,PI} from './models.js'
import {height} from './world.js'

const tracer=new T.SphereGeometry(.19,6,5),shell=new T.MeshBasicMaterial({color:0xffe6be})
const axis=vec(0,1,0)
const controls=['KeyW','KeyS','KeyA','KeyD','Space','ShiftLeft']
const turn=(to,from)=>Math.atan2(sin(to-from),cos(to-from))
export class LiveBattle extends Battle{
 constructor(renderer,cfg,net){
 super(renderer,cfg,()=>{},net)
 this.nextSend=0;this.pending=[];this.buffers=[];this.readyState=false
 this.notice('Сетевая игра · '+this.mapInfo.name+' · R — метка для команды',5)
 }
 key(e,on){
 const action={KeyC:1,KeyX:2,KeyR:3}[e.code]
 if(action){if(on&&!e.repeat)this.action(action);return}
 super.key(e,on)
 }
 action(n){
 if(this.me.hp>0&&this.pending.length<3){this.pending.push(n);this.nextSend=0}
 }
 tryBuild(){if(this.build.sel>=0)this.action(this.build.sel+4)}
 clearKeys(){
 super.clearKeys()
 if(this.pending){this.pending.length=0;this.transmit()}
 }
 transmit(){
 let k=this.keys
 let mask=controls.reduce((v,key,i)=>v|(k[key]?1<<i:0),0)
 if(k.ArrowUp)mask|=1
 if(k.ArrowDown)mask|=2
 if(k.ArrowLeft)mask|=4
 if(k.ArrowRight)mask|=8
 if(k.ShiftRight)mask|=32
 let q=this.readyState?this.aimPoint():this.me.p
 let block=this.build.open&&this.build.sel>=0
 if(block&&this.me.spec.type!==4)mask&=~16
 this.net.send({type:'input',values:[mask,...q.toArray().map(n=>Math.round(n*100)/100),+!!(this.firing&&!block),+!!this.mg,+!!this.high,this.ammo,this.pending.shift()||0,+!!this.hatch,+(this.queued>0&&!block)]})
 this.queued=0
 }
 event([type,a,b,c,d,e,f,g]){
 const id=this.net.id
 if(type==='fire'){
 let p=vec(...b),distance=p.distanceTo(this.me.p)
 if(a===id)this.shake=c?.08:.5
 bang((c?.21:.73)/(1+distance*.048),c)
 this.puff(p,0xffac55,c?.5:1.55,.18,vec(),true)
 }
 if(type==='boom')this.explode(vec(...a),b)
 if(type==='note'&&(!a||id===a))this.notice(b,c)
 if(type==='kill'){
 if(a===id)this.notice('Уничтожен · '+c+'  +5')
 if(b===id)this.notice('Вас уничтожил '+d,3)
 }
 if(type==='hit'){
 if(a===id){
 this.hit=.34;this.texts.push({p:vec(...g).add(vec(0,4,0)),t:1.25,txt:'−'+Math.round(c)+(d?' · '+zoneText[d]:'')})
 }
 if(b===id){this.shake=.51;this.tint=.45;this.hurt={t:1.8,dir:e,zone:d,loss:Math.round(c),angle:f}}
 }
 }
 receive(s){
 this.time=s.time;this.scores=s.scores;this.pings[this.me.team]=s.ping
 let now=performance.now()
 this.buffers.push({s,now})
 if(this.buffers.length>5)this.buffers.shift()
 this.zones.forEach((p,i)=>{
 ;[p.owner,p.value,p.contested]=s.zones[i]
 p.flag.material.color.setHex(teamColors[p.owner]||0xf3f2ea)
 })
 this.crates.forEach((c,i)=>c.count=s.crates[i]);this.syncCrates()
 for(let item of [...this.structures])if(!s.structures.some(row=>row[0]===item.serial)){
 this.structures.splice(this.structures.indexOf(item),1)
 this.group.remove(item.mesh);item.mesh.traverse(o=>o.geometry?.dispose())
 }
 for(let [serial,index,x,y,z,yaw,team,hp,angle,tilt] of s.structures){
 let item=this.structures.find(v=>v.serial===serial)
 if(!item){item=this.addStructure(buildings[index],x,y,z,yaw,team);item.serial=serial}
 item.hp=hp
 if(item.turret){item.turret.rotation.y=angle;item.gun.rotation.x=tilt}
 }
 this.units.forEach((u,i)=>{
 let r=s.units[i],dead=u.hp<=0
 ;[u.speed,u.hp,u.maxHp,u.timer,u.machine,u.cycle,u.repair,u.protect,u.respawn,u.crates,u.sinceHit,u.kills,u.deaths,u.damage,u.captures,u.assists]=r.slice(7,23)
 u.built=Number(r[27])||0
 if(u===this.me&&dead&&u.hp>0){super.key({code:'KeyF'},true);this.yaw=r[3]}
 if(!this.readyState||dead&&u.hp>0){u.p.set(...r.slice(0,3));u.yaw=r[3]}
 if(u!==this.me&&u.spec.type!==4&&u.turret.children[1])u.turret.children[1].rotation.x=r[25]?-1.24:0
 u.mesh.visible=u.hp>0;u.shadow.visible=u.hp>0
 if(u.mesh.userData.cargo){
 let cargo=u.mesh.userData.cargo,n=Math.ceil(u.crates/u.spec.crates*cargo.length)
 cargo.forEach((part,i)=>part.visible=i<n)
 }
 })
 for(let shot of this.shots)if(!s.shots.some(v=>v[0]===shot.serial))this.group.remove(shot.obj)
 this.shots=s.shots.map(([serial,x,y,z,a,b,c,mg,heli])=>{
 let shot=this.shots.find(item=>item.serial===serial)
 if(!shot){
 shot={serial,obj:new T.Mesh(tracer,shell),v:vec(),mg,heli}
 shot.obj.scale.setScalar(mg||heli?.56:1);this.group.add(shot.obj)
 }
 shot.obj.position.set(x,y,z);shot.v.set(a,b,c);return shot
 })
 for(let ev of s.events)this.event(ev)
 this.readyState=true
 }
 animate(dt){
 const end=this.buffers.at(-1),start=this.buffers.at(-2)||end
 const t=clamp((performance.now()-end.now)/Math.max(28,end.now-start.now),0,1)
 this.units.forEach((u,i)=>{
 if(u.hp<=0)return
 let r=end.s.units[i],a=start.s.units[i],local=u===this.me
 if(a[8]<=0||Math.abs(r[0]-a[0])+Math.abs(r[2]-a[2])>6)a=r
 let yaw=a[3]+turn(r[3],a[3])*t
 if(local&&!this.free)this.yaw+=turn(yaw,u.yaw)
 u.yaw=yaw
 u.p.set(a[0]+(r[0]-a[0])*t,a[1]+(r[1]-a[1])*t,a[2]+(r[2]-a[2])*t)
 if(u.spec.type===4){
 u.mesh.rotation.set(r[23],yaw,r[24],'YXZ')
 let ud=u.mesh.userData
 if(ud.rotor)ud.rotor.rotation.y+=dt*42
 if(ud.tailRotor)ud.tailRotor.rotation.x+=dt*67
 u.shadow.position.set(u.p.x,height(u.p.x,u.p.z)+.14,u.p.z);u.shadow.rotation.set(-PI/2,0,-yaw)
 }else{
 let {x,z}=u.p
 u.mesh.quaternion.setFromUnitVectors(axis,vec(height(x-1,z)-height(x+1,z),2,height(x,z-1)-height(x,z+1)).normalize());u.mesh.rotateY(yaw)
 if(this.cfg.quality>0&&(local||this.me.p.distanceTo(u.p)<90))treads(u)
 }
 u.mesh.visible=!(local&&this.scope)
 u.aim=r[4]
 if(!local){
 u.turret.rotation.y=a[5]+turn(r[5],a[5])*t;u.gun.rotation.x=r[6]
 }
 })
 for(let s of this.shots)s.obj.position.addScaledVector(s.v,Math.min(dt,.05))
 }
 frame(dt){
 if(!this.readyState)return
 this.audio();this.animate(dt);this.camera()
 this.nextSend-=dt
 if(this.nextSend<=0||this.queued>0){this.transmit();this.nextSend=.032}
 if(this.me.hp>0)this.weapon(this.me,dt)
 this.updateBuild(dt);this.updateFX(dt)
 this.env.snow?.(this.cam.position,dt,this.cfg.quality)
 this.renderer.render(this.scene,this.cam);this.draw(dt)
 }
}
