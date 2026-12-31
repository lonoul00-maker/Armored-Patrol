import {Battle} from './battle.js'
import {tanks,buildings,vec,clamp} from './models.js'
import {height,field} from './world.js'

const round=x=>Math.round(x*100)/100
const pos=p=>p.toArray().map(round)
const bots=tanks.filter(t=>t.type<4)
export function roster(players,count){
 let groups=[0,1].map(side=>players.filter(p=>p.team===side))
 return Array.from({length:count*2},(_,i)=>groups[i%2][i>>1]||{id:0,index:bots[Math.floor(Math.random()*bots.length)].id})
}
export const keys=['KeyW','KeyS','KeyA','KeyD','Space','ShiftLeft']
export class Match extends Battle{
 constructor(options,list){
 super(null,{...options,quality:0,side:0,range:1200},null,{server:true,roster:list,id:list.find(p=>p.id).id})
 this.events=[];this.serial=0
 this.users=new Map(this.units.filter(u=>u.uid).map(u=>[u.uid,u]))
 this.free=true
 }
 puff(){}
 event(...data){if(this.events.length<240)this.events.push(data)}
 launch(shot){
 shot.serial=++this.serial
 super.launch(shot)
 this.event('fire',shot.u.uid||0,pos(shot.obj.position),!!shot.noBoom)
 }
 explode(p,k){this.event('boom',pos(p),k)}
 aimPoint(){return this.target.clone()}
 input(id,input){
 const u=this.users.get(id)
 if(!u||!Array.isArray(input)||input.length!==11||!input.every(Number.isFinite))return
 const [mask,x,y,z,fire,mg,high,ammo,action,hatch,tap]=input
 let ax=clamp(x,-field-10,field+10),az=clamp(z,-field-10,field+10)
 const range=u.spec.type===4?280:mg||u.spec.mgOnly?145:ammo===2?440:320
 const f=Math.min(1,range/Math.max(.001,Math.hypot(ax-u.p.x,az-u.p.z)))
 ax=u.p.x+(ax-u.p.x)*f;az=u.p.z+(az-u.p.z)*f
 const floor=height(ax,az)
 u.control={at:this.time,mask:mask&63,target:vec(ax,clamp(y,floor-.5,floor+119),az),fire:!!fire,mg:!!mg,high:!!high,ammo:clamp(ammo|0,0,2)}
 u.hatch=!!hatch
 if(tap)u.tap=this.time+.12
 if(action&&Number.isInteger(action)&&action>=1&&action<=9&&this.time>=(u.nextAction||0)){
 u.action=action;u.nextAction=this.time+.09
 }
 }
 control(u){
 this.me=u;this.actor=u.uid
 let c=u.control
 if(!c||this.time-c.at>.45)c={mask:0,ammo:0}
 this.keys={}
 for(let i=0;i<keys.length;i++)if(c.mask&(1<<i))this.keys[keys[i]]=true
 this.target=c.target||u.p.clone().add(vec(Math.sin(u.yaw)*24,0,Math.cos(u.yaw)*24))
 this.ammo=c.ammo;this.high=!!c.high;this.mg=!!c.mg||!!u.spec.mgOnly;this.firing=!!c.fire;this.queued=u.tap>this.time?.12:0
 }
 step(dt){
 this.time+=dt
 for(let u of this.units){
 if(u.retired)continue
 if(u.hp<=0){
 u.respawn-=dt
 if(u.respawn<=0){this.spawn(u);if(u.uid)this.event('note',u.uid,'В строю · защита 6 с',2)}
 u.action=0;continue
 }
 for(let k of ['timer','machine','repair','protect','reset'])u[k]=Math.max(0,u[k]-dt)
 this.upkeep(u,dt)
 if(u.human){
 this.control(u)
 if(u.action){
 const n=u.action;u.action=0
 if(n<=3)this.key({code:['','KeyC','KeyX','KeyR'][n]},true)
 else if(u.spec.type!==4&&buildings[n-4]&&this.structures.length<80){
 this.build.open=true;this.build.sel=n-4;this.tryBuild()
 this.build.open=false;this.build.sel=-1
 }
 }
 }
 this.drive(u,dt)
 }
 this.actor=0
 for(let u of this.units)if(u.hp>0){
 if(u.human)this.control(u)
 this.weapon(u,dt)
 if(u.human&&this.queued===0)u.tap=0
 }
 this.actor=0
 this.stepStructures(dt);this.fireStep(dt);this.capture(dt)
 return Math.max(...this.scores)>=500||this.time>=480
 }
 snapshot(){
 const state={
 type:'state',time:round(this.time),scores:this.scores.map(round),
 units:this.units.map(u=>[...pos(u.p),round(u.yaw),round(u.aim),round(u.turret.rotation.y),round(u.gun.rotation.x),round(u.speed),round(u.hp),u.maxHp,round(u.timer),round(u.machine),round(u.cycle||0),round(u.repair),round(u.protect),round(u.respawn),u.crates,round(u.sinceHit),u.kills,u.deaths,Math.round(u.damage),u.captures,u.assists,round(u.tilt),round(u.roll),+!!u.hatch,!!u.retired,u.built]),
 zones:this.zones.map(p=>[p.owner,round(p.value),!!p.contested]),
 shots:this.shots.map(s=>[s.serial,...pos(s.obj.position),...pos(s.v),!!s.mg,!!s.heli]),
 structures:this.structures.map(s=>[s.serial,buildings.indexOf(s.def),s.x,s.y,s.z,s.yaw,s.team,s.hp,s.turret?.rotation.y||0,s.gun?.rotation.x||0]),
 crates:this.crates.map(c=>c.count),events:this.events.splice(0)
 }
 return state
 }
}
