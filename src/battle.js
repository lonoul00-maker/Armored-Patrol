import * as T from 'three'
import {tanks,buildings,structure,ghostMaterial,tank,teamColors,vec,clamp,sin,cos,abs,min,max,PI,atan2,hypot,sqrt,tau} from './models.js'
import {obstacles,routes} from './navigation.js'
import {world,maps,height,field,texture} from './world.js'
const mapScale=205/field
const $=q=>globalThis.document?.querySelector(q),rand=Math.random
const sides=['#50b8ff','#ff635c'],teams=['Синие','Красные']
const turn=(v,to,d)=>v+clamp(atan2(sin(to-v),cos(to-v)),-d,d)
const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const norm=(x,z)=>vec(height(x-1,z)-height(x+1,z),2,height(x,z-1)-height(x,z+1)).normalize()
const names=['Барс','Беркут','Урал','Туман','Риф','Филин','Вепрь','Восток','Шторм','Тайга','Гром','Иней','Ястреб','Оникс','Скиф','Кедр','Ветер','Алтай','Лис','Гранит','Омут','Рысь']
const botPool=tanks.filter(a=>a.type<4)
const BUILD_RADIUS=22,BUILD_AHEAD=7.2
export const difficultyNames=['Легко','Средне','Сложно']
export const difficulties=[
 {name:'Легко',dmg:.5,reload:1.5,turret:1.1,spread:2,lead:.3,range:150,decide:[.8,1.4],focus:1,repair:false,hp:.9,playerHp:1.5,playerDmg:1.1},
 {name:'Средне',dmg:.75,reload:1.25,turret:1.6,spread:1.3,lead:.7,range:210,decide:[.5,.9],focus:2,repair:false,hp:1,playerHp:1.25,playerDmg:1},
 {name:'Сложно',dmg:.95,reload:1.1,turret:2.2,spread:1,lead:1,range:260,decide:[.25,.5],focus:Infinity,repair:true,hp:1.1,playerHp:1,playerDmg:1}
]
export function difficultyIndex(cfg){let i=Math.round(Number(cfg?.difficulty));return Number.isFinite(i)?clamp(i,0,2):1}
const ARMOR_FRONT=.75,ARMOR_REAR=1.25
export const zoneText={front:'в лоб',side:'в борт',rear:'в корму'}
const dirText={front:'спереди',rear:'сзади',left:'слева',right:'справа'}
function armorZone(v,shooter){
 if(v.spec?.type===4)return null
 let c=cos(atan2(shooter.x-v.p.x,shooter.z-v.p.z)-v.yaw)
 return c>.35?'front':c<-.61?'rear':'side'
}
function hitDir(v,shooter){
 let a=atan2(shooter.x-v.p.x,shooter.z-v.p.z),c=cos(a-v.yaw),s=sin(a-v.yaw)
 return c>.35?'front':c<-.61?'rear':s>0?'left':'right'
}
const crateGeo=new T.BoxGeometry(1,1,1),crateMats=[0xa9854f,0x97733f,0xb08d57,0x8f6c3c].map(c=>new T.MeshStandardMaterial({color:c,roughness:.88}))
const crateLayout=[[-1.08,.4,0],[0,.4,0],[1.08,.4,0],[-.54,1.2,0],[.54,1.2,0],[0,2.0,0]]
function disposeObj(o){o.traverse(c=>{if(c.geometry)c.geometry.dispose()})}
let arena,ctx,master,engine,hum
function startSound(){
 try{
 if(!ctx){
 ctx=new AudioContext();master=ctx.createGain();master.connect(ctx.destination)
 engine=ctx.createOscillator();engine.type='triangle';hum=ctx.createGain();hum.gain.value=0;engine.connect(hum).connect(master);engine.start()
 }
 ctx.resume()
 }catch{}
}
export function bang(k=1,mg=false){
 if(!ctx||k<=.01)return
 let now=ctx.currentTime,d=mg?.13:.87
 let buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*d),ctx.sampleRate),a=buffer.getChannelData(0),last=0
 for(let i=0;i<a.length;i++){let t=i/ctx.sampleRate
 last=last*.89+.11*(rand()*2-1)
 a[i]=(last*2.7+.48*sin(6.28*(mg?92:46)*t+6*(1-Math.exp(-45*t))))*Math.exp(-5*t/d)*k}
 let noise=ctx.createBufferSource();noise.buffer=buffer;noise.connect(master);noise.start()
}
const shade=texture((c,n)=>{let g=c.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);g.addColorStop(0,'#000c');g.addColorStop(.64,'#0007');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,0,n,n)},64)
const treadMesh=new T.InstancedMesh(new T.PlaneGeometry(.61,1.14),new T.MeshBasicMaterial({color:0x251d16,transparent:true,opacity:.27,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}),1200)
treadMesh.frustumCulled=false
treadMesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
const stamp=new T.Object3D()
export function treads(u){
 if(!u.trail||u.p.distanceTo(u.trail)>4){u.trail=u.p.clone();return}
 if(u.p.distanceTo(u.trail)<1.02)return
 u.trail.copy(u.p)
 for(let s of [-1,1]){
 let off=s*u.spec.w*.414,x=u.p.x+cos(u.yaw)*off,z=u.p.z-sin(u.yaw)*off
 stamp.position.set(x,height(x,z)+.086,z)
 stamp.quaternion.copy(u.mesh.quaternion);stamp.rotateX(-PI/2);stamp.updateMatrix()
 treadMesh.setMatrixAt(treadMesh.cursor,stamp.matrix)
 treadMesh.cursor=(treadMesh.cursor+1)%1200
 treadMesh.count=min(1200,treadMesh.count+1)
 }
 treadMesh.instanceMatrix.needsUpdate=true
}
const plane=new T.PlaneGeometry(1,1),shadowMat=new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})
const ball=new T.IcosahedronGeometry(1,0),tracer=new T.SphereGeometry(.19,6,5),shellMat=new T.MeshBasicMaterial({color:0xffe6be})
const flagGeometry=new T.BoxGeometry(4.2,2.4,.13),poleGeometry=new T.CylinderGeometry(.13,.16,9,7),poleMat=new T.MeshStandardMaterial({color:0x434752})
function point(x,z,name){
 let y=height(x,z),pole=new T.Mesh(poleGeometry,poleMat),flag=new T.Mesh(flagGeometry,new T.MeshBasicMaterial())
 pole.position.set(x,y+4.5,z);flag.position.set(x+2.17,y+7.7,z)
 let line=[]
 for(let i=0;i<=100;i++){let a=tau*i/100,u=x+19*sin(a),v=z+19*cos(a);line.push(vec(u,height(u,v)+.27,v))}
 let ring=new T.Line(new T.BufferGeometry().setFromPoints(line),flag.material)
 return {x,y,z,name,flag,ring,pole,owner:-1,value:0,contested:false}
}
export class Battle{
 get diff(){return difficulties[difficultyIndex(this.cfg)]}
 constructor(renderer,cfg,finish,net=null){
 this.net=net;this.server=!!net?.server;this.pings=[null,null];this.nextStructure=0
 this.renderer=renderer;this.cfg=cfg;this.finish=finish
 if(arena?.id!==cfg.map){
 arena?.dispose()
 arena=world(false,cfg.map)
 arena.spatial=obstacles(arena.blocks)
 }
 this.env=arena;this.scene=arena.scene;this.mapInfo=maps[cfg.map]
 this.group=new T.Group();this.scene.add(this.group);treadMesh.cursor=treadMesh.count=0;this.group.add(treadMesh)
 this.cam=new T.PerspectiveCamera(54,1,.18,800)
 if(!this.server){this.hud=$('#overlay').getContext('2d');this.map=$('#map').getContext('2d')}
 this.keys={};this.yaw=cfg.side?0:PI;this.pitch=.275;this.zoom=22;this.free=false
 this.pointer=this.server?{x:0,y:0}:{x:innerWidth/2,y:innerHeight*.46}
 this.units=[];this.shots=[];this.fx=[];this.texts=[];this.scores=[0,0];this.time=0;this.noticeTime=0;this.hit=0;this.shake=0;this.tint=0;this.hurt=null
 this.zones=this.mapInfo.sites.map(([x,z],i)=>point(x,z,'ABC'[i]))
 this.structures=[];this.crates=[];this.build={open:false,sel:-1,valid:false,ghost:null,html:'',reason:''};this.pred=null
 this.route=routes(this.zones,(x,z,y,pad)=>this.solidAt(x,z,y,pad))
 for(let p of this.zones)this.group.add(p.pole,p.flag,p.ring)
 this.initCrates();this.bindBuildMenu()
 let index=0
 for(let j=0;j<cfg.bots;j++)for(let team of (net?[0,1]:[cfg.side,1-cfg.side])){
 let slot=net?.roster[this.units.length]
 let human=slot?!!slot.id:this.units.length===0,spec=slot?tanks[slot.index]:human?tanks[cfg.index]:botPool[Math.floor(rand()*botPool.length)]
 let mesh=tank(spec,team,human),turret=mesh.children[1],gun=turret.children[0]
 let shadow=new T.Mesh(plane,shadowMat)
 if(spec.type===4){shadow.rotation.set(-PI/2,0,0);shadow.scale.set(spec.w*1.75,spec.l*1.28,1);this.group.add(shadow)}
 else{shadow.rotation.x=-PI/2;shadow.position.y=.17;shadow.scale.set(spec.w*1.41,spec.l*1.31,1);mesh.add(shadow)}
 let u={human,spec,team,j,uid:slot?.id||0,captures:0,assists:0,built:0,slot:this.units.length,name:human?(slot?.name||'Вы'):names[index++],mesh,turret,gun,shadow,p:mesh.position,kills:0,deaths:0,damage:0,goal:j%3,decision:0}
 this.units.push(u);this.group.add(mesh);this.spawn(u)
 }
 this.me=(net&&this.units.find(u=>u.uid===net.id))||this.units[0];this.ammo=0;this.mg=!!this.me.spec.mgOnly;this.high=this.me.spec.type===3;this.scope=false;this.hatch=false
 if(this.me.spec.type===4)this.zoom=28
 if(this.server)return
 this.paintMap();startSound()
 this.notice('Сложность: '+this.diff.name+'  ·  '+this.mapInfo.name+'  ·  Захватите A, B и C  ·  M — карта',6)
 }
 initCrates(){
 const desired=[[-11,368],[11,368],[-11,-368],[11,-368],[0,185],[0,-185]],list=[]
 desired.forEach(([sx,sz],i)=>{
  let spot=null
  for(let d=0;d<=44&&!spot;d+=4)for(let k=0;k<(d?8:1);k++){
   let a=k*tau/8,cx=sx+sin(a)*d,cz=sz+cos(a)*d
   if(abs(cx)>field-28||abs(cz)>field-28)continue
   if(this.env.spatial.at(cx,cz,-Infinity,4.2))continue
   if(this.zones.some(p=>hypot(p.x-cx,p.z-cz)<23))continue
   if(list.some(c=>hypot(c.x-cx,c.z-cz)<7))continue
   spot=[cx,cz];break
  }
  if(!spot)spot=[sx,sz]
  let [x,z]=spot,y=height(x,z),g=new T.Group()
  g.position.set(x,y,z);g.rotation.y=i%2?.3:-.25
  let meshes=crateLayout.map(([bx,by,bz],j)=>{
   let m=new T.Mesh(crateGeo,crateMats[(i+j)%4]);m.position.set(bx,by,bz);m.rotation.y=j%2?.14:-.11;m.castShadow=m.receiveShadow=true;g.add(m);return m})
  this.group.add(g);list.push({x,z,y,count:6,max:6,meshes,group:g})
 })
 this.crates=list;this.syncCrates()
 }
 syncCrates(){for(let c of this.crates)c.meshes.forEach((m,i)=>m.visible=i<c.count)}
 boxSources(x,z,radius=BUILD_RADIUS){
 let list=[],m=this.me
 for(let c of this.crates)if(c.count>0){let d=hypot(c.x-x,c.z-z);if(d<=radius)list.push({d,x:c.x,z:c.z,count:c.count,stack:c})}
 if(m&&m.spec.type===5&&m.hp>0&&m.crates>0){let d=hypot(m.p.x-x,m.p.z-z);if(d<=radius)list.push({d,x:m.p.x,z:m.p.z,count:m.crates,eng:m})}
 return list.sort((a,b)=>a.d-b.d)
 }
 nearBoxes(x,z){return this.boxSources(x,z).reduce((n,s)=>n+s.count,0)}
 spendBoxes(x,z,cost){
 let list=this.boxSources(x,z);if(list.reduce((n,s)=>n+s.count,0)<cost)return false
 let left=cost
 for(let s of list){
  let take=min(left,s.count);left-=take
  if(s.stack)s.stack.count-=take;else s.eng.crates-=take
  if(!left)break
 }
 this.syncCrates();return true
 }
 bindBuildMenu(){
 const el=$('#buildMenu');if(!el)return
 el.onpointerdown=e=>e.stopPropagation()
 el.onpointerup=e=>e.stopPropagation()
 el.onclick=e=>{let b=e.target.closest('[data-build]');if(b)this.selectBuild(+b.dataset.build)}
 }
 openBuild(){
 let m=this.me
 if(!m||m.hp<=0)return
 if(m.spec.type===4){this.notice('С вертолёта строить нельзя');return}
 this.build.open=true;this.build.sel=-1;this.build.html='';this.updateBuild(0)
 }
 toggleBuild(){
 if(!this.build.open)this.openBuild()
 else if(this.build.sel>=0)this.deselectBuild()
 else this.closeBuild()
 }
 selectBuild(i){
 if(i<0||i>=buildings.length||!this.build.open)return
 this.deselectBuild();this.build.sel=i;this.build.html=''
 let g=structure(buildings[i].key,this.me.team,true);g.traverse(o=>{o.castShadow=false;o.receiveShadow=false});this.group.add(g);this.build.ghost=g
 }
 deselectBuild(){
 let g=this.build.ghost
 if(g){this.group.remove(g);disposeObj(g);let m=ghostMaterial(g);if(m!==undefined&&m!==null)m.dispose();this.build.ghost=null}
 this.build.sel=-1;this.build.html=''
 }
 closeBuild(){
 this.deselectBuild();this.build.open=false;this.build.html='';let el=$('#buildMenu');if(el){el.hidden=true;el.innerHTML=''}
 }
 cancelBuild(){
 if(!this.build.open)return false
 if(this.build.sel>=0)this.deselectBuild();else this.closeBuild()
 return true
 }
 ghostSpot(){
 let m=this.me,def=buildings[this.build.sel]
 let x=m.p.x+sin(m.yaw)*BUILD_AHEAD,z=m.p.z+cos(m.yaw)*BUILD_AHEAD
 return {x,z,y:height(x,z),yaw:m.yaw,def}
 }
 checkSpot(x,z,yaw,def){
 if(abs(x)>field-10||abs(z)>field-10)return 'Граница карты'
 let pts=[[0,0]]
 if(def.w)for(let k of [-1,1])pts.push([sin(yaw+PI/2)*def.w*.42*k,cos(yaw+PI/2)*def.w*.42*k])
 for(let [ox,oz] of pts)if(this.env.spatial.at(x+ox,z+oz,-Infinity,(def.w?def.d/2:def.r)+.5))return 'Место занято'
 let rr=def.w?hypot(def.w,def.d)/2:def.r
 for(let s of this.structures)if(s.hp>0){let sr=s.def.w?hypot(s.def.w,s.def.d)/2:s.def.r;if(hypot(s.p.x-x,s.p.z-z)<rr+sr+.7)return 'Место занято'}
 for(let c of this.crates)if(hypot(c.x-x,c.z-z)<rr+2.2)return 'Рядом коробки'
 for(let u of this.units)if(u.hp>0){
  if(u.spec.type===4&&u.p.y-height(u.p.x,u.p.z)>5)continue
  if(hypot(u.p.x-x,u.p.z-z)<rr+3.4)return 'Место занято'
 }
 if(this.nearBoxes(x,z)<def.cost)return 'Нет коробок рядом'
 return ''
 }
 updateBuild(dt){
 let b=this.build,m=this.me
 if(!b.open)return
 if(!m||m.hp<=0||m.spec.type===4){this.closeBuild();return}
 let nearX=m.p.x,nearZ=m.p.z
 if(b.sel>=0&&b.ghost){
  let sp=this.ghostSpot(),def=sp.def
  let reason=this.checkSpot(sp.x,sp.z,sp.yaw,def)
  b.valid=!reason;b.reason=reason;nearX=sp.x;nearZ=sp.z
  b.ghost.position.set(sp.x,sp.y+.02,sp.z);b.ghost.rotation.y=sp.yaw
  ghostMaterial(b.ghost).color.setHex(b.valid?0x5cff8a:0xff5348)
 }
 let near=this.nearBoxes(nearX,nearZ)
 let html='<div class="bh"><span>ПОСТРОЙКИ</span><b>Коробок рядом: '+near+'</b></div><div class="bi">'+
  buildings.map((d,i)=>'<button data-build="'+i+'" class="'+(b.sel===i?'on':'')+'"><kbd>'+(i+1)+'</kbd><b>'+d.name+'</b><span>'+d.cost+' кор. · HP '+d.hp+'</span></button>').join('')+
  '</div><div class="bf">'+(b.sel>=0?'<span>'+buildings[b.sel].desc+(b.valid?'':' · '+b.reason)+'</span><span>ЛКМ — построить · E/ПКМ — отмена</span>':'<span>1–6 или клик — выбрать</span><span>E — закрыть</span>')+'</div>'
 if(html!==b.html){b.html=html;let el=$('#buildMenu');el.innerHTML=html;el.hidden=false}
 }
 tryBuild(){
 let b=this.build,m=this.me
 if(!b.open||b.sel<0||!m||m.hp<=0)return
 let sp=this.ghostSpot(),def=sp.def
 let reason=this.checkSpot(sp.x,sp.z,sp.yaw,def)
 if(reason){this.notice(reason);b.html='';return}
 if(!this.spendBoxes(sp.x,sp.z,def.cost)){this.notice('Нет коробок рядом');b.html='';return}
 this.addStructure(def,sp.x,sp.y,sp.z,sp.yaw,m.team)
 m.built++;this.notice('Построено: '+def.name);b.html=''
 }
 addStructure(def,x,y,z,yaw,team){
 let mesh=structure(def.key,team,false);mesh.position.set(x,y+.02,z);mesh.rotation.y=yaw;this.group.add(mesh)
 let s={serial:++this.nextStructure,def,kind:def.key,team,x,z,y,yaw,hp:def.hp,maxHp:def.hp,p:vec(x,y,z),speed:0,kills:0,deaths:0,damage:0,human:false,mesh,aim:yaw,think:0,cool:0,target:null}
 if(def.gun){
  s.owner={team,human:false,p:s.p,spec:{type:1,name:def.name},name:def.name,kills:0,deaths:0,damage:0}
  s.turret=mesh.userData.turret;s.gun=mesh.userData.gun;s.gunLen=mesh.userData.gunLen||1.5
  s.turret.rotation.y=0
 }
 this.structures.push(s);this.rebuildRoutes()
 for(let j=0;j<5;j++)this.puff(vec(x+(rand()-.5)*2,y+.3+rand()*.5,z+(rand()-.5)*2),this.cfg.map===2?0xe5f5ff:0xc3b087,.9,.5,vec(rand()-.5,.6+rand(),rand()-.5))
 return s
 }
 structureAt(x,z,y=-Infinity,pad=0){
 for(let s of this.structures){
  if(s.hp<=0||y>s.p.y+s.def.h)continue
  let dx=x-s.x,dz=z-s.z,def=s.def
  if(def.w){let c=cos(s.yaw),sn=sin(s.yaw),lx=c*dx-sn*dz,lz=sn*dx+c*dz;if(abs(lx)<def.w/2+pad&&abs(lz)<def.d/2+pad)return s}
  else if(dx*dx+dz*dz<(def.r+pad)**2)return s
 }
 }
 solidAt(x,z,y=-Infinity,pad=0){return this.env.spatial.at(x,z,y,pad)||this.structureAt(x,z,y,pad)}
 rebuildRoutes(){if(this.net&&!this.server)return;this.route=routes(this.zones,(x,z,y,pad)=>this.solidAt(x,z,y,pad))}
 destroyStructure(s){
 let i=this.structures.indexOf(s);if(i<0)return
 this.structures.splice(i,1);s.hp=0
 this.explode(vec(s.x,s.y+(s.def.h||1.5)*.55,s.z),s.def.gun?1.7:1.4)
 if(s.mesh){this.group.remove(s.mesh);disposeObj(s.mesh)}
 this.rebuildRoutes()
 if(this.me&&dist(this.me.p,s.p)<60)this.notice('Постройка уничтожена')
 }
 spawn(u){
 let x=[0,-96,96,-7,-288,288,7,-192,192,-5,-295][u.j],z=(u.team?-1:1)*(360+Math.floor(u.j/3)*10+rand()*3)
 if(this.cfg.map!==1)x=[0,-101,101,-22,-227,227,22,-168,168,-43,-276][u.j]
 for(let i=0;i<16&&!this.clear(u,x,z);i++)z+=(u.team?-1:1)*3
 let heli=u.spec.type===4,diff=this.diff
 u.p.set(x,height(x,z)+(heli?.05:.04),z);u.yaw=u.aim=u.team?0:PI
 u.maxHp=Math.round(u.spec.hp*(u.human?diff.playerHp:diff.hp))
 u.hp=u.maxHp;u.speed=0;u.timer=0;u.machine=0;u.respawn=0;u.protect=6;u.repair=0;u.reset=0;u.stuck=0;u.drive=0;u.back=0;u.mesh.visible=true
 u.sinceHit=0;u.repaired=false;u.contributors=new Map()
 u.crates=u.spec.crates||0;u.vy=0;u.tilt=0;u.roll=0;u.rotorAngle=0
 if(u.shadow)u.shadow.visible=true
 if(heli){u.mesh.quaternion.setFromEuler(new T.Euler(0,u.yaw,0,'YXZ'));if(u.shadow){u.shadow.position.set(x,height(x,z)+.14,z);u.shadow.rotation.set(-PI/2,0,-u.yaw)}}
 u.routeTime=0;u.goal=[1,0,2][u.j%3];u.decision=0;u.target=null;u.bias=(rand()-.5)*16
 }
 upkeep(u,dt){
  if(u.human){
   u.sinceHit+=dt
   if(u.hp>0&&u.sinceHit>=6&&u.hp<u.maxHp*.6)u.hp=min(u.maxHp*.6,u.hp+u.maxHp*.025*dt)
  }else if(this.diff.repair&&!u.repaired&&u.hp>0&&u.hp<u.maxHp*.35){
   u.hp=min(u.maxHp,u.hp+Math.round(u.maxHp*.4));u.repaired=true
   this.puff(u.p.clone().add(vec(0,2.2,0)),0x8fe6a8,1.5,.6,vec(0,1.2,0),true)
  }
 }
 dispose(){
 this.clearKeys();this.scene.remove(this.group)
 for(let z of this.zones){z.flag.material.dispose();z.ring.geometry.dispose()}
 for(let f of this.fx)f.obj.material.dispose()
 for(let s of this.structures)if(s.mesh)disposeObj(s.mesh)
 this.structures=[]
 }
 resize(){
 this.W=this.hud.canvas.width=innerWidth;this.H=this.hud.canvas.height=innerHeight
 this.cam.aspect=this.W/this.H;this.pointer.x=clamp(this.pointer.x,0,this.W);this.pointer.y=clamp(this.pointer.y,0,this.H)
 this.env.extra.visible=this.cfg.quality>=2
 const res=[512,1024,2048,3072][this.cfg.quality],sh=this.env.sun.shadow
 if(sh.mapSize.x!==res){sh.mapSize.set(res,res);sh.map?.dispose();sh.map=null}
 this.scene.fog.density=1.38/this.cfg.range
 }
 clearKeys(){
 this.keys={};this.firing=false;this.queued=0;this.drag=false;if(this.server)return;$('#map').classList.remove('large');$('#scores').hidden=true
 if(this.build)this.closeBuild()
 if(hum)hum.gain.value=0
 }
 notice(str,sec=2){if(this.server){this.event('note',this.actor||0,str,sec);return}$('#notice').textContent=str;this.noticeTime=sec}
 groundY(x,z){return height(x,z)}
 key(e,on){
 const k=e.code;this.keys[k]=on
 if(k==='KeyM'){$('#map').classList.toggle('large',on);return}
 if(k==='Tab'){e.preventDefault();$('#scores').hidden=!on;return}
 if(k==='KeyE'){if(on&&!e.repeat)this.toggleBuild();return}
 if(!on||e.repeat)return
 let m=this.me,s=m.spec
 if(k==='KeyR'){this.mark();return}
 if(k==='KeyQ'){this.scope=!this.scope;if(this.scope){this.pitch=.065;this.free=true}else{this.pitch=.32;this.free=false;this.yaw=m.yaw}}
 if(k==='KeyF'){this.yaw=m.yaw;this.free=false;this.scope=false;this.pitch=.275;this.zoom=s.type===4?28:22}
 if((k==='KeyG'||k==='KeyT')&&!s.mgOnly&&s.type!==4){this.mg=false;this.high=k==='KeyT';this.notice(this.high?'Навесной огонь':'Настильный огонь')}
 if(k==='KeyB'&&!s.mgOnly&&s.type!==4){this.mg=!this.mg;this.notice(this.mg?'Пулемёт':'Главное орудие')}
 if(k==='KeyP'&&s.type!==4){this.hatch=!this.hatch;if(m.turret.children[1])m.turret.children[1].rotation.x=this.hatch?-1.24:0;this.notice(this.hatch?'Люк открыт · расширенный обзор':'Люк закрыт')}
 if(/^Digit[1-6]$/.test(k)){
  let n=+k.slice(-1)-1
  if(this.build.open){if(n<buildings.length)this.selectBuild(n);return}
  if(n<3&&!s.mgOnly&&s.type!==4){this.ammo=n;this.mg=false;this.notice(['Стандартный снаряд','Быстрая перезарядка · урон −30%','Дальнобойный снаряд · урон −15%'][this.ammo])}
 }
 if(k==='KeyC'&&m.hp>0){
 if(m.repair>0)this.notice('Ремонт через '+Math.ceil(m.repair)+' с')
 else if(m.hp<m.maxHp){m.hp=min(m.maxHp,m.hp+Math.round(.45*m.maxHp));m.repair=22;this.notice('Ремонт выполнен')}
 else this.notice('Броня цела')}
 if(k==='KeyX'&&m.hp>0&&s.type!==4){
 if(m.reset>0){this.notice('Манёвр через '+Math.ceil(m.reset)+' с');return}
 for(let i=0;i<16;i++){
 let a=m.yaw+PI+i*.64,x=m.p.x+sin(a)*8,z=m.p.z+cos(a)*8
 if(this.clear(m,x,z)){m.p.set(x,height(x,z),z);m.speed=0;m.reset=12;this.notice('Машина перемещена');break}}
 }}
 mouse(e){
 if(e.type==='wheel'){this.scope=false;this.zoom=clamp(this.zoom*Math.exp(e.deltaY*.00128),8,110);this.pitch=clamp(.17+this.zoom*.009,.22,1.3);return}
 if(e.type==='pointerdown'&&(e.target.closest?.('button')||e.target.closest?.('#buildMenu')))return
 if(this.build.open&&this.build.sel>=0){
  if(e.type==='pointerdown'&&e.button===0){this.tryBuild();return}
  if(e.type==='pointerdown'&&e.button===2){this.cancelBuild();return}
 }
 if(e.button===2&&e.type!=='pointermove'){this.drag=e.type==='pointerdown';if(this.drag){this.free=true;e.target.setPointerCapture?.(e.pointerId)}}
 if(e.button===0&&e.type!=='pointermove'){this.firing=e.type==='pointerdown';if(this.firing)this.queued=.14}
 if(this.drag){
 this.yaw-=e.movementX*.000045*this.cfg.sens;this.pitch=clamp(this.pitch+e.movementY*.000033*this.cfg.sens,-.14,1.47)
 this.pointer={x:this.W/2,y:this.H/2}
 }else{this.pointer.x=e.clientX;this.pointer.y=e.clientY}
 }
 clear(u,x,z){
 if(abs(x)>field||abs(z)>field)return false
 if(this.solidAt(x,z,-Infinity,2))return false
 for(let v of this.units)if(v!==u&&v.hp>0&&(x-v.p.x)**2+(z-v.p.z)**2<4.4**2)return false
 return true
 }
 drive(u,dt){
 if(u.spec.type===4)return this.driveHeli(u,dt)
 let prev=u.yaw,k=this.keys,s=u.spec,acc=0,steer=0
 if(u.human){
 acc=+(k.KeyW||k.ArrowUp||0)-(k.KeyS||k.ArrowDown||0)
 steer=+(k.KeyA||k.ArrowLeft||0)-(k.KeyD||k.ArrowRight||0)
 }else{
 u.decision-=dt;u.back-=dt
 if(u.decision<=0){
 let df=this.diff
 u.decision=df.decide[0]+rand()*(df.decide[1]-df.decide[0])
 let cands=[]
 for(let v of this.units)if(v.team!==u.team&&v.hp>0){
  let d=dist(v.p,u.p)
  if(d<df.range&&this.env.spatial.visible(u.p,v.p))cands.push([d,v])}
 for(let st of this.structures)if(st.team!==u.team&&st.hp>0){
  let d=dist(st.p,u.p)
  if(d<df.range&&this.env.spatial.visible(u.p,st.p))cands.push([d,st])}
 cands.sort((a,b)=>a[0]-b[0])
 let pick=null
 for(let c of cands){
  if(c[1].human&&df.focus!==Infinity&&this.units.filter(v=>v!==u&&!v.human&&v.hp>0&&v.target===c[1]).length>=df.focus)continue
  pick=c[1];break
 }
 if(!pick&&cands.length)pick=cands[0][1]
 u.target=pick
 let ping=this.pings[u.team]
 if(ping&&ping.until>this.time&&u.j%3===1)u.goal=ping.zone
 else if(this.priority>=0&&u.j%3===2&&this.zones[this.priority].owner!==u.team)u.goal=this.priority
 let goal=this.zones[u.goal]
 if(!(ping&&ping.until>this.time&&u.j%3===1)&&goal.owner===u.team&&!goal.contested&&this.zones.some(p=>p.owner!==u.team)){
 let score=1e9
 for(let i=0;i<3;i++){let p=this.zones[i],d=dist(u.p,p)+rand()*110;if(p.owner!==u.team&&d<score){score=d;u.goal=i}}
 }}
 let goal=this.zones[u.goal]
 u.routeTime-=dt
 if(u.routeTime<=0||u.lastGoal!==goal){
 u.mark=this.route(u,goal);u.routeTime=.19;u.lastGoal=goal
 }
 let p=u.mark,dx=p.x-u.p.x,dz=p.z-u.p.z
 if(p===goal){dx+=u.bias;dz+=sin(u.j*7)*9}
 let angle=atan2(dx,dz)
 let diff=atan2(sin(angle-u.yaw),cos(angle-u.yaw))
 steer=clamp(diff*3,-1,1);acc=p===goal&&hypot(dx,dz)<5?0:clamp(cos(diff)*1.3,.03,1)
 if(hypot(dx,dz)<20&&abs(diff)>.37)acc*=.42
 if(u.back>0){acc=-.8;steer=u.escape}
 if(u.stuck>1){u.back=1.2;u.escape=rand()<.5?1:-1;u.stuck=0}
 }
 u.yaw+=steer*dt*(.84+s.speed*.011)*(acc<0?-1:1)
 if(u.human&&!this.free)this.yaw+=u.yaw-prev
 let target=s.speed/3.6*acc*(acc<0?.59:1)
 u.speed+=clamp(target-u.speed,-dt*13,dt*(acc===0?16:9))
 let x=u.p.x+sin(u.yaw)*u.speed*dt,z=u.p.z+cos(u.yaw)*u.speed*dt
 if(this.clear(u,x,z)){
 u.p.set(x,height(x,z)+.04,z);u.stuck=0
 }else{u.speed=0;u.stuck+=dt}
 u.mesh.quaternion.setFromUnitVectors(vec(0,1,0),norm(x,z));u.mesh.rotateY(u.yaw)
 if(this.cfg.quality>0&&(u.human||dist(u.p,this.me.p)<90))treads(u)
 if(abs(u.speed)>5&&rand()<dt*6&&dist(u.p,this.me.p)<90&&this.cfg.quality>0)
 this.puff(u.p.clone().add(vec(-sin(u.yaw)*3,.45,-cos(u.yaw)*3)),this.cfg.map===2?0xe5f5ff:0xc3b087,1.2,.72,vec(0,1,0))
 }
 driveHeli(u,dt){
 let k=this.keys,s=u.spec,prev=u.yaw,fwd=0,turnIn=0,climb=0
 if(u.human){
 fwd=(k.KeyW||k.ArrowUp?1:0)-(k.KeyS||k.ArrowDown?1:0)
 turnIn=(k.KeyA||k.ArrowLeft?1:0)-(k.KeyD||k.ArrowRight?1:0)
 climb=(k.Space?1:0)-((k.ShiftLeft||k.ShiftRight)?1:0)
 }
 u.yaw+=turnIn*1.35*dt
 if(u.human&&!this.free)this.yaw+=u.yaw-prev
 let maxF=s.speed/3.6,target=fwd*maxF*(fwd<0?.55:1)
 u.speed+=clamp(target-u.speed,-dt*26,dt*16)
 let vTarget=climb*9
 u.vy+=clamp(vTarget-u.vy,-dt*15,dt*15)
 let nx=clamp(u.p.x+sin(u.yaw)*u.speed*dt,-field+12,field-12),nz=clamp(u.p.z+cos(u.yaw)*u.speed*dt,-field+12,field-12)
 let ng=height(nx,nz),ny=u.p.y+u.vy*dt
 if(ny>ng+115){ny=ng+115;u.vy=0}
 if(this.solidAt(nx,nz,ny+1.2,1.2)){nx=u.p.x;nz=u.p.z;ng=height(nx,nz);u.speed*=.25}
 let floor=ng+.05
 if(ny<floor){ny=floor;u.vy=0}
 u.p.set(nx,ny,nz)
 let tp=fwd>0?.16:fwd<0?-.12:0
 u.tilt+=(tp-u.tilt)*min(1,dt*4.5)
 u.roll+=(turnIn*.24-u.roll)*min(1,dt*4.5)
 u.mesh.quaternion.setFromEuler(new T.Euler(u.tilt,u.yaw,u.roll,'YXZ'))
 u.rotorAngle=(u.rotorAngle||0)+dt*42
 let ud=u.mesh.userData
 if(ud.rotor)ud.rotor.rotation.y=u.rotorAngle
 if(ud.tailRotor)ud.tailRotor.rotation.x=u.rotorAngle*1.6
 if(u.shadow){u.shadow.position.set(u.p.x,height(u.p.x,u.p.z)+.14,u.p.z);u.shadow.rotation.set(-PI/2,0,-u.yaw)}
 if(abs(u.speed)>4&&ny-floor<3&&rand()<dt*8&&dist(u.p,this.me.p)<90&&this.cfg.quality>0)
 this.puff(vec(u.p.x-sin(u.yaw)*2,floor+.3,u.p.z-cos(u.yaw)*2),this.cfg.map===2?0xe5f5ff:0xc3b087,1.1,.6,vec(-sin(u.yaw)*2,1.2,-cos(u.yaw)*2))
 }
 camera(){
 let m=this.me,c=this.cam,a=this.yaw,p=this.pitch,r=this.scope?1.6:this.zoom
 let o=m.p.clone();o.y+=this.scope?3.5:1.75+min(r*.058,4)
 let dir=vec(sin(a)*cos(p),-sin(p),cos(a)*cos(p))
 c.position.copy(o).addScaledVector(dir,-r)
 c.position.y=max(c.position.y,height(c.position.x,c.position.z)+1.4)
 for(let i=1;i<=r;i++){
 let q=o.clone().addScaledVector(dir,-i)
 if(this.env.spatial.at(q.x,q.z,q.y,1)){
 c.position.copy(o).addScaledVector(dir,-max(.5,i-1.6));break
 }
 }
 if(!this.scope&&c.position.distanceTo(o)<6)c.position.y+=4
 c.position.y+=(rand()-.5)*this.shake
 c.lookAt(this.scope?o.addScaledVector(dir,24):o)
 c.fov=this.scope?21:this.hatch?68:54;c.far=this.cfg.range;c.updateProjectionMatrix();c.updateMatrixWorld()
 this.env.follow(m.p,c)
 this.env.sky.scale.setScalar(c.far/1400)
 }
 screen(v){
 let q=v.clone().project(this.cam)
 if(q.z>1||q.z< -1)return null
 return {x:(q.x+1)*this.W*.5,y:(1-q.y)*this.H*.5}
 }
 aimPoint(){
 let p=this.pointer,c=this.cam,m=this.me,heli=m.spec.type===4
 let ray=vec(p.x/this.W*2-1,1-p.y/this.H*2,.5).unproject(c).sub(c.position).normalize()
 let best=1e6,target=null
 for(let v of [...this.units,...this.structures])if(v.team!==m.team&&v.hp>0){
 let air=v.spec?.type===4,struct=!!v.def,cy=air?1.7:struct?1.1:1.28,rad=air?3.7:struct?2.1:2.8
 let center=v.p.clone().add(vec(0,cy,0)),d=center.clone().sub(c.position).dot(ray)
 if(d<0||d>this.cfg.range)continue
 let off=c.position.clone().addScaledVector(ray,d).distanceTo(center)
 if(off<rad+d*.012&&off<best&&this.env.spatial.visible(c.position,center)){target=center;best=off}}
 let range=heli?280:this.mg?145:this.ammo===2?440:320
 if(target&&dist(target,m.p)<range)return target
 let q=c.position.clone()
 for(let t=0;t<650;t+=1.3){
 q.addScaledVector(ray,1.3)
 if(q.y<=height(q.x,q.z)||dist(q,m.p)>range)break
 }
 if(dist(m.p,q)<5)q.copy(m.p).add(vec(6*sin(this.yaw),0,6*cos(this.yaw)))
 q.y=height(q.x,q.z)+.08
 return q
 }
 weapon(u,dt){
 if(u.spec.type===4)return this.weaponHeli(u,dt)
 let h=u.human,s=u.spec,mg=h&&(this.mg||s.mgOnly),high=!mg&&(h?this.high:s.type===3),target=h?this.aimPoint():u.target?.p.clone()
 if(!target||(!h&&u.target.hp<=0)){u.aim=turn(u.aim,u.yaw,dt);u.turret.rotation.y=u.aim-u.yaw;return}
 if(!h){
 let d=dist(u.p,target),air=u.target.spec?.type===4,speed=u.target.speed,lead=d/(high?90:152)*(air?1:.7)*this.diff.lead
 target.x+=speed*sin(u.target.yaw)*lead;target.z+=speed*cos(u.target.yaw)*lead
 target.y=air?u.target.p.y+1.6:height(target.x,target.z)+1.15
 }
 let a=atan2(target.x-u.p.x,target.z-u.p.z)
 u.aim=turn(u.aim,a,dt*(h?3.7:this.diff.turret))
 const local=target.clone().sub(u.p).applyQuaternion(u.mesh.quaternion.clone().invert())
 u.turret.rotation.y=atan2(local.x-u.turret.position.x,local.z-u.turret.position.z)+u.aim-a
 let start=u.turret.localToWorld(vec(0,u.gun.position.y,0))
 let bearing=atan2(target.x-start.x,target.z-start.z)+u.aim-a
 let d=max(4,dist(start,target)),dur=mg?d/320:high?.52+d/84:d/(h&&this.ammo===2?217:151)
 let gravity=mg?0:high?43:32
 const v=vec(sin(bearing)*d/dur,(target.y-start.y)/dur+gravity*dur*.5,cos(bearing)*d/dur)
 let vLocal=v.clone().applyQuaternion(u.mesh.quaternion.clone().invert())
 u.gun.rotation.x=clamp(-atan2(vLocal.y,hypot(vLocal.x,vLocal.z)),-1.23,.32)
 u.gun.position.z=-max(0,u.timer-(u.cycle||0)+.24)*1.5
 if(h){this.pred={start,v:v.clone(),gravity,dur,d};this.ready=abs(sin(a-u.aim))<.055&&cos(a-u.aim)>0}
 if(this.net&&!this.server)return
 if((mg?u.machine:u.timer)>0||h&&!(this.firing||this.keys.Space||this.queued>0)||h&&this.build.open&&this.build.sel>=0||!h&&(cos(a-u.aim)<.995||u.protect>0))return
 if(h)this.queued=0
 let df=this.diff
 if(!h){let spread=(.021+rand()*.026)*df.spread;v.x+=(rand()-.5)*spread*d/dur;v.z+=(rand()-.5)*spread*d/dur}
 let dmg=mg?(s.mgOnly?s.dmg:13):s.dmg*(h?[1,.7,.85][this.ammo]:df.dmg)
 if(h)dmg*=df.playerDmg
 if(mg)u.machine=s.mgOnly?s.reload:.112
 else u.timer=u.cycle=s.reload*(h?[1,.63,1.05][this.ammo]:df.reload)
 let obj=new T.Mesh(tracer,shellMat);this.group.add(obj)
 if(mg)obj.scale.setScalar(.54)
 let muzzleTime=min(d*.45,s.gun)/v.length()
 obj.position.copy(start).addScaledVector(v,muzzleTime)
 obj.position.y-=gravity*muzzleTime*muzzleTime*.5
 v.y-=gravity*muzzleTime
 this.launch({obj,v,gravity,u,mg,dmg,age:0,limit:mg?.48:6,noBoom:mg})
 if(h)this.shake=mg?.07:.54
 this.puff(obj.position,0xffac55,mg?.46:1.6,.17,vec(),true)
 bang((mg?.23:.77)/(1+dist(this.me.p,u.p)*.048),mg)
 }
 weaponHeli(u,dt){
 let h=u.human,s=u.spec,target=h?this.aimPoint():u.target?.p.clone()
 if(!target||(!h&&u.target.hp<=0)){u.aim=turn(u.aim,u.yaw,dt);u.turret.rotation.y=u.aim-u.yaw;return}
 let a=atan2(target.x-u.p.x,target.z-u.p.z)
 u.aim=turn(u.aim,a,dt*(h?4.2:this.diff.turret))
 const local=target.clone().sub(u.p).applyQuaternion(u.mesh.quaternion.clone().invert())
 u.turret.rotation.y=atan2(local.x-u.turret.position.x,local.z-u.turret.position.z)+u.aim-a
 let start=u.turret.localToWorld(vec(0,u.gun.position.y,0))
 let bearing=atan2(target.x-start.x,target.z-start.z)+u.aim-a
 let d=max(4,dist(start,target)),gravity=13,dur=d/260
 const v=vec(sin(bearing)*d/dur,(target.y-start.y)/dur+gravity*dur*.5,cos(bearing)*d/dur)
 let vLocal=v.clone().applyQuaternion(u.mesh.quaternion.clone().invert())
 u.gun.rotation.x=clamp(-atan2(vLocal.y,hypot(vLocal.x,vLocal.z)),-1.23,.32)
 if(h){this.pred={start,v:v.clone(),gravity,dur,d};this.ready=abs(sin(a-u.aim))<.07&&cos(a-u.aim)>0}
 if(this.net&&!this.server)return
 if(u.machine>0||h&&!(this.firing||this.queued>0))return
 if(h)this.queued=0
 u.machine=s.reload*(h?1:this.diff.reload)
 let obj=new T.Mesh(tracer,shellMat);this.group.add(obj);obj.scale.setScalar(.62)
 let muzzleTime=min(d*.45,s.gun)/v.length()
 obj.position.copy(start).addScaledVector(v,muzzleTime)
 obj.position.y-=gravity*muzzleTime*muzzleTime*.5
 v.y-=gravity*muzzleTime
 this.launch({obj,v,gravity,u,mg:false,heli:true,dmg:s.dmg*(h?this.diff.playerDmg:this.diff.dmg),age:0,limit:1.2,noBoom:true,splash:0})
 if(h)this.shake=.09
 this.puff(obj.position,0xffac55,.52,.15,vec(),true)
 bang(.2/(1+dist(this.me.p,u.p)*.048),true)
 }
 stepStructures(dt){
 for(let s of [...this.structures]){
  if(s.hp<=0||!s.def.gun)continue
  let gun=s.def.gun,def=s.def
  s.cool=max(0,s.cool-dt);s.think-=dt
  let t=s.target
  if(s.think<=0||!t||t.hp<=0||dist(s.p,t.p)>gun.range||(gun.minRange&&dist(s.p,t.p)<gun.minRange)){
   s.think=.28+rand()*.22;s.target=null;let best=1e9
   for(let v of this.units)if(v.hp>0&&v.team!==s.team){
    let d=dist(v.p,s.p)
    if(d>gun.range||d<(gun.minRange||0))continue
    if(!gun.arc&&!this.env.spatial.visible(s.p,v.p))continue
    let score=d-(v.spec.type===4&&gun.preferAir?gun.range*.7:0)
    if(score<best){best=score;s.target=v}
   }
   t=s.target
  }
  if(!t)continue
  let air=t.spec.type===4,off=air?1.7:1.25
  let tx=t.p.x,tz=t.p.z,ty=air?t.p.y+off:height(t.p.x,t.p.z)+off
  let ang=atan2(tx-s.x,tz-s.z)
  s.aim=turn(s.aim,ang,dt*gun.turn)
  s.turret.rotation.y=s.aim-s.yaw
  let diff=atan2(sin(ang-s.aim),cos(ang-s.aim))
  if(abs(diff)>.075||s.cool>0)continue
  let d=max(4,hypot(tx-s.x,tz-s.z)),tvx=sin(t.yaw)*t.speed,tvz=cos(t.yaw)*t.speed
  s.mesh.updateMatrixWorld(true)
  let start=s.gun.localToWorld(vec(0,0,s.gunLen))
  let v
  if(gun.arc){
   let g=gun.gravity,flight=clamp(.55+d/72,1,3.8)
   let px=tx+tvx*flight,pz=tz+tvz*flight,py=height(px,pz)+.3
   v=vec((px-start.x)/flight,(py-start.y)/flight+g*flight*.5,(pz-start.z)/flight)
  }else{
   let dur=d/gun.speed,lead=gun.preferAir?1:.7
   let px=tx+tvx*dur*lead,pz=tz+tvz*dur*lead,py=air?ty:height(px,pz)+off
   v=vec((px-start.x)/dur,(py-start.y)/dur+gun.gravity*dur*.5,(pz-start.z)/dur)
   let sp=gun.spread
   if(sp){v.x+=(rand()-.5)*sp*d/dur;v.z+=(rand()-.5)*sp*d/dur;v.y+=(rand()-.5)*sp*.5*d/dur}
  }
  let pitch=clamp(atan2(v.y,hypot(v.x,v.z)),-.12,1.3)
  s.gun.rotation.x=-pitch
  let heavy=!!(gun.splash&&gun.splash>1)
  let obj=new T.Mesh(tracer,shellMat);obj.scale.setScalar(heavy?1:.56);this.group.add(obj)
  let muzz=min(d*.45,s.gunLen)/v.length()
  obj.position.copy(start).addScaledVector(v,muzz)
  if(gun.arc)obj.position.y-=gun.gravity*muzz*muzz*.5
  v.y-=gun.gravity*muzz
  this.launch({obj,v,gravity:gun.gravity,u:s.owner,mg:false,dmg:gun.dmg,age:0,limit:heavy?7:.9,
   noBoom:!(gun.blast>0),blast:gun.blast??1,splash:gun.splash??0})
  s.cool=gun.interval*(.96+rand()*.08)
  this.puff(start,0xffac55,heavy?1.1:.5,.15,vec(),true)
  bang((heavy?.55:.2)/(1+dist(this.me.p,s.p)*.05))
 }
 }
 launch(shot){this.shots.push(shot)}
 impact(p,shot,direct,directS){
 let {u,dmg,mg}=shot
 if(!shot.noBoom)this.explode(p,shot.blast??1)
 let radius=shot.splash??(mg?0:u.spec.type===3?12:6.4)
 for(let v of this.units){
 if(v.hp<=0||v.team===u.team||v.protect>0)continue
 let d=dist(v.p,p)
 if(v!==direct&&(d>=radius||abs(v.p.y-p.y)>5))continue
 let zone=v===direct?armorZone(v,u.p):null
 let factor=v===direct?(zone==='front'?ARMOR_FRONT:zone==='rear'?ARMOR_REAR:1):.64*(1-d/radius)
 let loss=min(v.hp,Math.round(dmg*factor))
 if(loss<1)continue
 v.hp-=loss;v.sinceHit=0;u.damage+=loss
 if(u.spec&&u.slot!=null)v.contributors?.set(u,this.time)
 if(this.server)this.event('hit',u.uid||0,v.uid||0,loss,zone,hitDir(v,u.p),atan2(u.p.x-v.p.x,u.p.z-v.p.z),v.p.toArray())
 if(v.human&&!this.server){
  this.tint=.45;this.shake=.51
  this.hurt={t:1.8,dir:hitDir(v,u.p),zone,loss,angle:atan2(u.p.x-v.p.x,u.p.z-v.p.z)}
 }
 if(u.human&&!this.server){
  this.hit=.34
  this.texts.push({p:v.p.clone().add(vec(0,v.spec.type===4?3.6:4,0)),t:1.25,txt:'−'+loss+(zone?' · '+zoneText[zone]:'')})
 }
 if(v.hp<=0){
 for(let [ally,t] of v.contributors||[])if(ally!==u&&this.time-t<12){ally.assists++;if(this.server&&ally.uid)this.event('note',ally.uid,'Помощь в уничтожении',2);if(ally===this.me&&!this.server)this.notice('Помощь в уничтожении')}
 u.kills++;v.deaths++;v.respawn=3;v.mesh.visible=false;if(v.shadow)v.shadow.visible=false;this.scores[u.team]+=5
 this.explode(v.p.clone().add(vec(0,v.spec.type===4?1.8:1.62,0)),v.spec.type===4?3:2.6)
 if(this.server)this.event('kill',u.uid||0,v.uid||0,v.spec.name,u.name)
 if(u.human&&!this.server)this.notice('Уничтожен  ·  '+v.spec.name+'   +5')
 if(v.human&&!this.server)this.notice('Вас уничтожил '+u.name+'  ·  '+u.spec.name,3)
 }}
 for(let s of [...this.structures]){
 if(s.hp<=0||s.team===u.team)continue
 let d=dist(s.p,p)
 if(s!==directS&&(d>=radius||abs(s.p.y-p.y)>6))continue
 let factor=s===directS?1:.64*(1-d/radius)
 let loss=min(s.hp,Math.round(dmg*factor))
 if(loss<1)continue
 s.hp-=loss
 if(s.hp<=0)this.destroyStructure(s)
 }
 }
 fireStep(dt){
 for(let i=this.shots.length-1;i>=0;i--){
 let s=this.shots[i],p=s.obj.position;s.age+=dt
 let hit=null,hitS=null,end=false,steps=Math.ceil(s.v.length()*dt/1.26),step=dt/steps
 for(let j=0;j<steps;j++){
 p.addScaledVector(s.v,step);p.y-=s.gravity*step*step*.5;s.v.y-=s.gravity*step
 if(p.y<=height(p.x,p.z)||this.env.spatial.at(p.x,p.z,p.y)){end=true;break}
 let st=this.structureAt(p.x,p.z,p.y)
 if(st){hitS=st;end=true;break}
 for(let v of this.units)if(v.hp>0&&v.team!==s.u.team){
 let air=v.spec.type===4,cy=v.p.y+(air?1.7:1.28),vr=air?3.1:2.78,vy=air?2.05:1.76
 if(abs(p.y-cy)<vy&&dist(v.p,p)<vr){hit=v;end=true;break}}
 if(end)break
 }
 if(end||s.age>s.limit||abs(p.x)>field+10||abs(p.z)>field+10){
 if(end)this.impact(p,s,hit,hitS)
 this.group.remove(s.obj);this.shots.splice(i,1)
 }}
 }
 puff(p,c,r,life,v,glow=false){
 if(this.fx.length>186||dist(p,this.me.p)>this.cfg.range)return
 let obj=new T.Mesh(ball,new T.MeshBasicMaterial({color:c,transparent:true,depthWrite:false,blending:glow?T.AdditiveBlending:T.NormalBlending}))
 obj.position.copy(p);obj.scale.setScalar(r*.3);this.group.add(obj)
 this.fx.push({obj,v,r,life,t:life})
 }
 explode(p,k){
 let d=dist(this.me.p,p)
 if(d>this.cfg.range)return
 bang(min(.9,k*.83/(1+d*.041)))
 this.puff(p,0xffbd66,k*2,.24,vec(0,1,0),true)
 for(let j=0;j<3+this.cfg.quality*3;j++){
 let fire=j%3===0
 this.puff(p,fire?0xff6317:j%2?0x393e42:0x77786f,(.59+rand())*k,fire?.48:1.13+rand(),vec(rand()-.5,.2+rand(),rand()-.5).multiplyScalar(3.2*k),fire)
 }}
 updateFX(dt){
 for(let i=this.fx.length-1;i>=0;i--){
 let f=this.fx[i];f.t-=dt
 if(f.t<=0){this.group.remove(f.obj);f.obj.material.dispose();this.fx.splice(i,1);continue}
 f.obj.position.addScaledVector(f.v,dt);f.obj.material.opacity=.86*f.t/f.life;f.obj.scale.setScalar(f.r*(1.39-f.t/f.life))
 }
 this.shake=max(0,this.shake-dt*1.95);this.tint-=dt;this.hit-=dt
 if(this.hurt&&(this.hurt.t-=dt)<=0)this.hurt=null
 this.noticeTime-=dt;if(this.noticeTime<=0)$('#notice').textContent=''
 }
 get priority(){return this.cfg.priority?[1,0,2][Math.floor(this.time/75)%3]:-1}
 mark(){
 let m=this.me
 if(m.hp<=0)return
 if(m.lastMark!=null&&this.time-m.lastMark<4)return
 let q=this.aimPoint(),nearest=this.zones.reduce((a,b)=>dist(a,q)<dist(b,q)?a:b)
 m.lastMark=this.time
 this.pings[m.team]={x:q.x,z:q.z,zone:this.zones.indexOf(nearest),until:this.time+12}
 this.notice('Сбор у точки '+nearest.name+' · метка на 12 с')
 }
 capture(dt){
 for(let p of this.zones){
 let count=[0,0]
 for(let u of this.units)if(u.hp>0&&dist(u.p,p)<19&&(u.spec.type!==4||u.p.y-height(u.p.x,u.p.z)<=6))count[u.team]++
 p.contested=count[0]&&count[1]
 let old=p.owner
 if(!p.contested){
 let delta=(count[1]?1:count[0]?-1:0)*min(2,Math.sqrt(count[1]+count[0]))
 p.value=clamp(p.value+delta*dt*.2,-1,1)
 if(abs(p.value)>=1)p.owner=p.value>0?1:0
 else if((p.owner===0&&p.value>=0)||(p.owner===1&&p.value<=0))p.owner=-1
 }
 if(p.owner>=0){
 this.scores[p.owner]+=dt*(p===this.zones[this.priority]?2:1)
 if(old!==p.owner){
 for(let u of this.units)if(u.hp>0&&u.team===p.owner&&dist(u.p,p)<19&&u.p.y-height(u.p.x,u.p.z)<=6)u.captures++
 this.notice(teams[p.owner]+' захватили точку '+p.name)
 }
 }
 p.flag.material.color.setHex(teamColors[p.owner]||0xf3f2ea)
 }}
 audio(){
 if(master){
 master.gain.value=this.cfg.sound?this.cfg.volume*.01:0
 engine.frequency.value=43+abs(this.me.speed)*2.65
 hum.gain.value=this.me.hp>0?.063+abs(this.me.speed)*.006:0
 }
 }
 frame(dt){
 this.time+=dt;this.queued-=dt
 if(max(abs(this.me.p.x),abs(this.me.p.z))>field-9&&this.noticeTime<=0)this.notice('Граница карты',1.2)
 this.audio()
 for(let u of this.units){
 if(u.hp<=0){u.respawn-=dt;if(u.respawn<=0){this.spawn(u);if(u.human){this.key({code:'KeyF'},true);this.notice('В строю · защита 6 с')}}continue}
 for(let k of ['timer','machine','repair','protect','reset'])u[k]=max(0,u[k]-dt)
 this.upkeep(u,dt)
 this.drive(u,dt)
 }
 this.camera()
 for(let u of this.units)if(u.hp>0){
 u.mesh.visible=!(u.human&&this.scope)
 this.weapon(u,dt)
 }
 this.stepStructures(dt);this.updateBuild(dt)
 if(this.me.spec.type===5&&this.me.mesh.userData.cargo){let cargo=this.me.mesh.userData.cargo,n=Math.ceil(this.me.crates/this.me.spec.crates*cargo.length);cargo.forEach((m,i)=>m.visible=i<n)}
 this.fireStep(dt);this.updateFX(dt);this.capture(dt)
 this.env.snow?.(this.cam.position,dt,this.cfg.quality)
 this.renderer.render(this.scene,this.cam);this.draw(dt)
 if(max(...this.scores)>=500||this.time>=480)this.finish()
 }
 result(){
 let a=this.scores.map(Math.floor)
 return a[0]===a[1]?'Ничья':a[this.cfg.side]>a[1-this.cfg.side]?'Победа':'Поражение'
 }
 summary(){
 let m=this.me
 return [['Синие / Красные',this.scores.map(Math.floor).join(' / ')],['Техника',m.spec.name],['Сложность ИИ',this.diff.name],['Уничтожено',m.kills],['Помощь в уничтожении',m.assists],['Захвачено точек',m.captures],['Построено',m.built],['Потери',m.deaths],['Нанесено урона',Math.round(m.damage)]].map(([k,v])=>'<div class="summary">'+k+'<b>'+v+'</b></div>').join('')
 }
 paintMap(){
 let c=document.createElement('canvas');c.width=c.height=420
 let g=c.getContext('2d')
 for(let x=0;x<420;x+=3)for(let y=0;y<420;y+=3){
 let h=height((x-210)/mapScale,(y-210)/mapScale)
 g.fillStyle=this.cfg.map===2?'hsl(204 25% '+(36+h*2)+'%)':this.cfg.map===1?'#575e65':'hsl(146 16% '+(24+h*.92)+'%)';g.fillRect(x,y,3,3)}
 g.fillStyle='#cee8ee28'
 for(let j=1;j<6;j++){g.fillRect(70*j,0,2,420);g.fillRect(0,70*j,420,2)}
 for(let b of this.env.blocks){
 let w=max(1.7,(b.w||b.r)*mapScale),d=max(1.7,(b.d||b.r)*mapScale)
 g.fillStyle=this.cfg.map===1?'#272f36':'#172725'
 g.fillRect(210+b.x*mapScale-w,210+b.z*mapScale-d,2*w,2*d)
 }
 this.base=c
 }
 minimap(){
 let g=this.map,m=this.me
 g.drawImage(this.base,0,0)
 g.textAlign='center';g.font='bold 23px Arial'
 for(let p of this.zones){
 let x=210+p.x*mapScale,z=210+p.z*mapScale
 g.fillStyle=sides[p.owner]||'#fff';g.fillRect(x-16,z-16,32,32);g.fillStyle='#0a1a1e';g.fillText(p.name,x,z+8)}
 for(let c of this.crates)if(c.count>0){let x=210+c.x*mapScale,z=210+c.z*mapScale;g.fillStyle='#ffd166';g.strokeStyle='#3b2a0a';g.lineWidth=2;g.fillRect(x-5,z-5,10,10);g.strokeRect(x-5,z-5,10,10)}
 for(let s of this.structures){let x=210+s.p.x*mapScale,z=210+s.p.z*mapScale;g.fillStyle=sides[s.team];g.strokeStyle='#071315';g.lineWidth=2;g.beginPath();g.arc(x,z,s.def.gun?6:5,0,tau);g.fill();g.stroke()}
 let ping=this.pings[m.team]
 if(ping?.until>this.time){
 let x=210+ping.x*mapScale,y=210+ping.z*mapScale
 g.lineWidth=4;g.strokeStyle='#ff9140';g.beginPath();g.arc(x,y,16+4*sin(this.time*5),0,tau);g.stroke()
 }
 for(let u of [...this.units.filter(u=>u!==m),m]){
 if(u.hp<=0||u.team!==m.team&&dist(m.p,u.p)>min(230,this.cfg.range))continue
 g.save();g.translate(210+u.p.x*mapScale,210+u.p.z*mapScale);g.rotate(-u.yaw)
 if(u===m){
 g.save();g.rotate(u.yaw-this.yaw);g.fillStyle='#fff3';g.beginPath();g.moveTo(0,0);g.lineTo(-72,96);g.lineTo(72,96);g.fill();g.restore();g.scale(1.48,1.48)}
 g.fillStyle=u===m?'white':sides[u.team];g.strokeStyle='#071315';g.lineWidth=2
 g.beginPath();g.moveTo(0,11);g.lineTo(-7,-8);g.lineTo(7,-8);g.closePath();g.fill();g.stroke();g.restore()
 }}
 draw(dt){
 let g=this.hud,w=this.W,h=this.H,m=this.me,s=m.spec,cx=w/2,cy=h/2,heli=s.type===4
 g.clearRect(0,0,w,h)
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const label=(txt,x,y,size=15,color='#fff')=>{
 g.font='bold '+size+'px Bahnschrift, Arial';g.fillStyle=color;g.textAlign='center'
 g.shadowColor='#081621';g.shadowBlur=4;g.fillText(txt,x,y);g.shadowBlur=0}
 const line=(a,b,c,width=2)=>{
 if(!a||!b)return
 g.strokeStyle=c;g.lineWidth=width;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}
 const dot=(x,y,r,c,width=2)=>{g.strokeStyle=c;g.lineWidth=width;g.beginPath();g.arc(x,y,r,0,tau);g.stroke()}
 if(this.tint>0){
 let grad=g.createRadialGradient(cx,cy,h*.35,cx,cy,w*.57)
 grad.addColorStop(0,'#ff432000');grad.addColorStop(1,'rgba(250,40,20,'+this.tint+')')
 rect(0,0,w,h,grad)}
 for(let p of this.zones){
 let q=this.screen(vec(p.x,p.y+12,p.z)),d=dist(m.p,p)
 if(!q||d>this.cfg.range||q.y<85)continue
 rect(q.x-14,q.y-15,28,28,'#0d1b27d9')
 label(p.name,q.x,q.y+6,19,sides[p.owner])
 label(Math.round(d)+' м',q.x,q.y+30,13)
 }
 for(let v of this.units)if(v!==m&&v.hp>0){
 let d=dist(m.p,v.p),q=this.screen(v.p.clone().add(vec(0,(v.spec.type===4?4.6:4.35)+d*.019,0)))
 if(!q||d>min(this.cfg.range,240)||q.y<65||!this.env.spatial.visible(this.cam.position,v.p))continue
 let color=sides[v.team],width=clamp(100-d*.42,22,72)
 rect(q.x-width/2-1,q.y-1,width+2,6,'#0d1729dd')
 rect(q.x-width/2,q.y,width*clamp(v.hp/v.maxHp,0,1),4,color)
 if(v.human||d<100||hypot(q.x-this.pointer.x,q.y-this.pointer.y)<60)label(v.human?v.name+' · '+v.spec.name:v.spec.name,q.x,q.y-6,13,color)
 }
 for(let st of this.structures){
 let d=dist(m.p,st.p)
 if(d>min(this.cfg.range,170))continue
 let q=this.screen(vec(st.p.x,st.p.y+st.def.h+1.15,st.p.z))
 if(!q||q.y<65)continue
 let width=clamp(84-d*.36,26,56)
 rect(q.x-width/2-1,q.y-1,width+2,6,'#0d1729dd')
 rect(q.x-width/2,q.y,width*clamp(st.hp/st.maxHp,0,1),4,sides[st.team])
 }
 for(let s of this.shots){
 let p=s.obj.position
 line(this.screen(p),this.screen(p.clone().addScaledVector(s.v,-.043)),s.mg?'#fffbd9':'#ffb35a',s.mg?1.5:s.heli?2.2:3)}
 if(m.hp>0&&this.pred){
 let {v,gravity,start,dur,d}=this.pred
 let q,prev,col=this.ready?'#e7f7ff':'#ff835f'
 for(let i=0;i<=65;i++){
 let t=dur*i/65,p=start.clone().addScaledVector(v,t);p.y-=gravity*t*t*.5
 q=this.screen(p)
 if(i>2&&this.cfg.arc&&!this.mg&&!heli&&i%3!==0)line(prev,q,this.high?'#ff5a47ee':'#f2ffffa8',2)
 if(p.y<height(p.x,p.z)||this.env.spatial.at(p.x,p.z,p.y))break
 prev=q}
 if(q)dot(q.x,q.y,5,col)
 let {x,y}=this.pointer
 if(this.scope){
 dot(cx,cy,h*.446,'#0006',3);for(let j=-5;j<=5;j++)if(j){rect(cx+32*j,cy-5,1,10,'#000c');rect(cx-5,cy+32*j,10,1,'#000c')}}
 let reload=this.mg||heli?m.machine:m.timer
 for(let j=0;j<4;j++){let a=j*PI/2+(this.hit>0?.785:0),p=r=>({x:x+cos(a)*r,y:y+sin(a)*r})
 line(p(8),p(21),'#111b25b3',4);line(p(8),p(21),this.hit>0?'#ff694b':col)}
 if(reload>0&&!this.mg&&!heli){g.strokeStyle='#ff8842';g.lineWidth=3;g.beginPath();g.arc(x,y,26,-PI/2,tau*(1-reload/m.cycle)-PI/2);g.stroke()}
 label(Math.round(d)+' м',x,y+43,14)
 if(m.timer>0&&!this.mg&&!heli)label(m.timer.toFixed(1)+' с',x,y-33,15,'#ffb180')
 }else if(m.hp<=0){label('Возвращение в бой через '+Math.ceil(m.respawn),cx,cy,27)}
 if(m.hp>0&&m.protect>0)label('Защита '+Math.ceil(m.protect)+' с',cx,cy-70,18,'#8fe3ff')
 if(m.hp>0&&this.hurt&&this.hurt.t>0){
  let h=this.hurt,a=h.angle-this.yaw,al=clamp(h.t/1.8,0,1),dx=-sin(a),dy=-cos(a),r0=104,r1=142
  g.globalAlpha=al;g.strokeStyle='#ff6a4a';g.lineWidth=5;g.beginPath();g.moveTo(cx+dx*r0,cy+dy*r0);g.lineTo(cx+dx*r1,cy+dy*r1);g.stroke()
  let tx=cx+dx*(r1+16),ty=cy+dy*(r1+16),bx=cx+dx*(r1-2),by=cy+dy*(r1-2),nx=-dy,ny=dx
  g.fillStyle='#ff6a4a';g.beginPath();g.moveTo(tx,ty);g.lineTo(bx+nx*10,by+ny*10);g.lineTo(bx-nx*10,by-ny*10);g.closePath();g.fill();g.globalAlpha=1
  label('−'+h.loss+(h.zone?' · '+zoneText[h.zone]:'')+' · огонь '+dirText[h.dir],cx,cy+150,20,'#ffb08f')
 }
 this.texts=this.texts.filter(t=>(t.t-=dt)>0)
 for(let t of this.texts){let q=this.screen(t.p);if(q)label(t.txt,q.x,q.y-42*(1.25-t.t),21,'#ffb585')}
 rect(cx-212,15,424,49,'#0b1725dc')
 for(let j of [0,1]){
 let sign=j?1:-1
 label(Math.floor(this.scores[j]),cx+sign*181,48,24,sides[j])
 rect(cx+sign*46,35,sign*104,7,'#fff3');rect(cx+sign*46,35,sign*104*min(1,this.scores[j]/500),7,sides[j])}
 let left=Math.ceil(480-this.time)
 label(Math.floor(left/60)+':'+String(left%60).padStart(2,'0'),cx,46,19)
 const ping=this.pings[m.team]
 if(ping?.until>this.time){
 const q=this.screen(vec(ping.x,height(ping.x,ping.z)+5,ping.z))
 if(q)label('◆ '+Math.round(dist(ping,m.p))+' м',q.x,q.y,18,'#ff9944')
 }
 if(this.priority>=0)label('×2  '+this.zones[this.priority].name+'  ·  '+Math.ceil(75-this.time%75)+' с',cx+132,92,16,'#ffac62')
 this.zones.forEach((p,i)=>{
 let x=cx+(i-1)*43;rect(x-17,69,34,32,i===this.priority?'#9c4815ee':'#0b1725d8')
 label(p.name,x,92,18,sides[p.owner])
 rect(x-17,99,34*abs(p.value),3,sides[p.value>0?1:0])
 if(dist(m.p,p)<19)label(p.contested?'Точка оспаривается':p.owner===m.team?'Точка под контролем':'Захват '+p.name,cx,132,18)
 })
 let extra=heli?`<span>Высота ${Math.round(max(0,m.p.y-height(m.p.x,m.p.z)))} м</span>`:s.type===5?`<span>Коробки: ${m.crates}</span>`:''
 let cap=m.maxHp*.6,regen=m.hp>0&&m.hp<cap&&m.sinceHit>=6,wait=m.hp>0&&m.hp<cap&&!regen?Math.ceil(6-m.sinceHit):0
 let status=regen?`<div class="status"><span class="regen">Регенерация +${Math.round(m.maxHp*.025)}/с до ${Math.round(cap)}</span></div>`:wait?`<div class="status"><span>Регенерация через ${wait} с</span></div>`:''
 let html=`<div><strong style="color:${sides[m.team]}">${s.name}</strong><b>${Math.ceil(m.hp)} / ${m.maxHp}</b></div><div class="hp"><div class="bar"><i style="background:${m.hp>m.maxHp*.32?'#81d996':'#ff704a'};width:${clamp(100*m.hp/m.maxHp,0,100)}%"></i></div><u style="left:60%"></u></div>${status}<div><span>${Math.round(abs(m.speed)*3.6)} км/ч</span>${extra}<span><kbd>C</kbd> ${m.repair>0?Math.ceil(m.repair)+' c':'Ремонт'}</span></div>`
 if(html!==this.lastHealth){$('#health').innerHTML=html;this.lastHealth=html}
 let key=(k,t,active)=>'<span class="'+(active?'active':'')+'"><kbd>'+k+'</kbd>'+t+'</span>'
 let tools
 if(heli)tools=key('ЛКМ','Огонь',this.firing)+key('Пробел','Вверх',!!this.keys.Space)+key('Shift','Вниз',!!(this.keys.ShiftLeft||this.keys.ShiftRight))
 else if(s.mgOnly)tools=key('ЛКМ','Пулемёт',this.firing||this.keys.Space)+key('E','Строить',this.build.open)
 else tools=key('G','Пушка',!this.high&&!this.mg)+key('T','Навес',this.high&&!this.mg)+key('B','Пулемёт',this.mg)+key(this.ammo+1,['Стандарт','Быстрый','Дальний'][this.ammo],false)+key('E','Строить',this.build.open)
 if(this.lastTools!==tools){$('#weapons').innerHTML=tools;this.lastTools=tools}
 this.minimap()
 if(!$('#scores').hidden){
 let table=i=>'<table><tr style="color:'+sides[i]+'"><th>'+teams[i]+'</th><th>Машина</th><th>Фраги</th><th>Урон</th></tr>'+this.units.filter(u=>u.team===i).sort((a,b)=>b.damage-a.damage).map(u=>'<tr style="color:'+(u.human?'#ffa367':'white')+'"><td>'+u.name.replace(/[&<>]/g,'')+'</td><td>'+u.spec.name+'</td><td>'+u.kills+'</td><td>'+Math.round(u.damage)+'</td></tr>').join('')+'</table>'
 $('#scores').innerHTML='<div><h2>'+this.mapInfo.name+' · Захват</h2><section>'+table(0)+table(1)+'</section></div>'
 }
 }
}
