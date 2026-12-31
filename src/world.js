import * as T from 'three'
import {Batch,random,tint,sin,cos,PI,tau,abs,min,max,vec,hypot,clamp} from './models.js'

export const maps=[
 {name:'Горный перевал',sites:[[-255,-44],[0,0],[255,44]]},
 {name:'Город',sites:[[-288,-96],[0,0],[288,96]]},
 {name:'Зимний лес',sites:[[-261,64],[0,0],[261,-64]]}
]
export const field=520
export let height=mountainHeight
function mountainHeight(x,z){
 return 3.8*sin(x*.034+z*.012)*cos(.032*z)+2.4*sin(.058*z+.4)*cos(.037*x)+1.4*cos(.081*x+.025*z)+.61*sin(z*.096-x*.047)+6*(1-cos(x*.037))*sin(z*.018)**2
}
const river=(x,z)=>abs(z-38*sin(.016*x))
function winterHeight(x,z){
 let k=clamp((river(x,z)-18)/48,0,1)
 return k*k*(3-2*k)*(5.3+3.1*sin(x*.025)*cos(z*.032)+2.9*sin(z*.046+x*.013)+1.8*cos(.043*x+.023*z))
}
function winterTrails(x,z){
 return min(abs(x-18*sin(z*.02)),abs(abs(x)-265-20*sin(z*.021)),abs(z-196*sin(x*.007)))
}
// Compact instanced batches keep thousands of trees and facades inexpensive.
function instances(parent,base,points){
 if(!points.length)return
 let obj=new T.InstancedMesh(base.geometry,base.material,points.length),tmp=new T.Object3D()
 points.forEach(([x,y,z,s,a],i)=>{
 tmp.position.set(x,y,z);tmp.rotation.y=a;tmp.scale.setScalar(s);tmp.updateMatrix()
 obj.setMatrixAt(i,tmp.matrix)
 })
 obj.castShadow=obj.receiveShadow=true;parent.add(obj)
}
function forest(scene,extra,r,winter,blocks){
 for(let group=0;group<6;group++){
 let b=new Batch(),list=[]
 if(!winter)pine(b,0,0,0,1,r)
 else{
 b.cyl(0x513f38,0,.26,0,.032,.52,6)
 for(let j=0;j<4;j++){
 let y=.313+j*.158,rad=.213-j*.029,a=r()*tau
 b.cyl(group%2?0x20444a:0x315658,0,y,0,rad,.378,7,0,0,0,a)
 b.cyl(group%2?0xeaf6ff:0xc5dbe8,0,y+.045,0,rad*.94,.345,7,0,0,0,a)
 }}
 for(let i=0;i<(winter?1220:455);i++){
 let x=r()*1120-560,z=r()*1120-560
 if(min(abs(x),abs(abs(x)-256))<13||maps[winter?2:0].sites.some(([a,b])=>hypot(a-x,b-z)<26))continue
 if(abs(z)>310&&abs(z)<385&&abs(x)<170)continue
 if(winter&&(river(x,z)<29||winterTrails(x,z)<11||sin(x*.061+z*.01)+cos(z*.047)<-.83))continue
 if(!winter&&abs(z)<12)continue
 if(blocks.some(b=>abs(x-b.x)<(b.w||b.r)+3&&abs(z-b.z)<(b.d||b.r)+3))continue
 list.push([x,height(x,z)-.35,z,(winter?6:4)+r()*(winter?12:9),r()*tau])
 }
 instances(group===5?extra:scene,b.mesh(),list)
 }
}
function snowfall(scene,r){
 const N=1900,arr=new Float32Array(3*N)
 for(let i=0;i<arr.length;i++)arr[i]=r()*60-30
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(arr,3))
 let snow=new T.Points(geo,new T.PointsMaterial({color:0xffffff,size:.088,transparent:true,opacity:.83,depthWrite:false}))
 snow.frustumCulled=false;scene.add(snow)
 return (cam,t,q)=>{
 let count=[0,680,1300,N][q]
 geo.setDrawRange(0,count)
 for(let i=0;i<3*count;i+=3){
 let v=geo.attributes.position.array
 v[i]+=t*.66;v[i+1]-=t*(2+i%5*.38)
 for(let j=0;j<3;j++){
 let center=j===0?cam.x:j===1?cam.y:cam.z,delta=v[i+j]-center
 if(delta>30||delta< -30)v[i+j]-=60*Math.round(delta/60)
 }}
 geo.attributes.position.needsUpdate=true
 }
}
function cottages(b,blocks,r){
 for(let side of [-1,1])for(let i=0;i<9;i++){
 let x=side*(78+(i%3)*49),z=-280+Math.floor(i/3)*259+side*64+(i%3)*24
 if(river(x,z)<32)continue
 let y=height(x,z)
 b.box(0x795444,x,y+1,z,14,7,10)
 for(let s of [-1,1]){
 b.box(0x455462,x+s*3.75,y+5.33,z,8.48,.57,11.5,0,0,-s*.327)
 b.box(0xe4f6ff,x+s*3.75,y+5.73,z,8.48,.4,11.5,0,0,-s*.327)
 for(let k of [-1,1]){
 b.box(0xe6ddc9,x+k*4,y+2.42,z+s*5.04,2.52,2.05,.2)
 b.box(0x477080,x+k*4,y+2.42,z+s*5.16,2.04,1.64,.1)}
 b.box(0x443938,x,y+1.6,z+s*5.1,1.81,3.2,.18)}
 b.box(0x8e5840,x+4,y+6,z-2,1.5,4,1.56)
 blocks.push({x,z,w:7,d:5,y:y+6.6})
 }
}
function facade(i,floors,r){
 let map=texture((c,n)=>{
 let brick=['#b07c63','#d0b69d','#799293','#d5cbc0','#9e6852','#aaaea8'][i]
 c.fillStyle=brick;c.fillRect(0,0,n,n)
 for(let j=0;j<5500;j++){c.fillStyle=r()>.5?'#ffffff0d':'#0000000c';c.fillRect(r()*n,r()*n,18,4)}
 let h=n/floors
 for(let row=0;row<floors;row++){
 let y=row*h,base=row===floors-1
 c.fillStyle=base?'#565f64':'#0002';c.fillRect(0,y,n,base?h:3)
 for(let j=0;j<7;j++){
 let x=j*73+11,W=base?60:49,Y=y+h*.17,H=h*.61
 c.fillStyle='#192837';c.fillRect(x-3,Y-3,W+6,H+8)
 c.fillStyle=r()>.93?'#f0d39a':r()>.5?'#456277':'#344960';c.fillRect(x,Y,W,H)
 c.fillStyle='#cde0ed26';c.fillRect(x,Y,W,H*.45)
 c.fillStyle='#243341';c.fillRect(x+W*.49,Y,3,H)
 c.fillStyle='#dfd8cc';c.fillRect(x-4,Y+H+2,W+8,4)
 }
 }
 },512)
 map.anisotropy=4
 return new T.MeshStandardMaterial({map,roughness:.89})
}
function city(scene,b,extra,blocks,r){
 const buildings=Array.from({length:6},()=>[]),floors=[4,5,8,7,3,10],park=new Batch()
 let colors=[0xc34c3a,0x356577,0xc58237,0x42566c]
 // Raised pavements around each block leave a wide grid of two-way streets.
 for(let i=-5;i<5;i++)for(let j=-5;j<5;j++){
 let cx=i*96+48,cz=j*96+48
 b.box(0xb3ada1,cx,.045,cz,74,.12,74)
 for(let s of [-1,1]){
 b.box(0xe7ded0,cx+s*36.7,.135,cz,.6,.11,74)
 b.box(0xe7ded0,cx,.135,cz+s*36.7,74,.11,.6)
 let x=cx+s*35,z=cz+s*32
 b.cyl(0x414a50,x,3.35,z,.12,6.7,6)
 b.box(0x303d45,x+s*1.6,6.66,z,3.49,.18,.3)
 b.box(0xffebbc,x+s*3,6.5,z,1.22,.19,.64)
 if((i+j)%2===0){
 b.box(0x25303a,x+s*3,5.42,z,.74,2,.56)
 for(let k=0;k<3;k++)b.box([0xcf422f,0x956b32,0x2d8462][k],x+s*3,6-k*.58,z,.44,.43,.63)
 }
 }
 for(let a of [-1,1])for(let v of [-1,1]){
 let x=cx+a*18,z=cz+v*18
 if(maps[1].sites.some(([u,v])=>hypot(x-u,z-v)<46)){
 b.box(0xb7b8ad,x,.11,z,32,.16,32)
 for(let s of [-1,1]){
 let tx=x-12*a,tz=z+s*11
 b.box(0x83837b,tx,.63,tz,3.8,1.05,3.8)
 park.cyl(0x534031,tx,2.4,tz,.32,4.6,6)
 park.rock(0x69805a,tx,5.9,tz,3,3.8,3,0,v)}
 continue
 }
 if(r()<.16){
 b.box(0x778958,x,.11,z,30,.19,30)
 for(let k=0;k<6;k++){
 let xx=x+r()*26-13,zz=z+r()*26-13
 park.cyl(0x6a4e36,xx,2,zz,.29,4,6)
 park.rock(k%2?0x87964e:0x527345,xx,5,zz,2.4,2.9,2.7,0,r()*3)}
 continue}
 let type=Math.floor(r()*6),h=floors[type]*3.7
 buildings[type].push([x,h/2,z,1,0])
 b.box(0x424e59,x,h+.19,z,28.7,.59,28.7)
 b.box(0x8b8c87,x,h+.52,z,27,.15,27)
 b.box(0x71777a,x+4,h+1.67,z-4,9,2.48,7)
 b.box(0x4d565c,x-8,h+1.2,z+5,4.2,1.6,4)
 if(type===5){
 b.box(0x4a606b,x,h+3,z,18,6,18)
 b.box(0xa6adaf,x,h+6.3,z,19,.6,19)
 for(let j=0;j<5;j++)b.cyl(j%2?0xf8f3ec:0xcb5647,x,h+7.5+j*2,z,.36-j*.045,2.1,6)
 }
 b.box(colors[type%4],x,3.65,z+v*14,28.2,.57,2.64)
 b.box(colors[type%4],x+a*14,3.65,z,2.64,.57,28.2)
 blocks.push({x,z,y:h+(type===5?6.6:.55),w:14,d:14})
 }}
 extra.add(park.mesh())
 buildings.forEach((items,i)=>instances(scene,new T.Mesh(new T.BoxGeometry(28,floors[i]*3.7,28),facade(i,floors[i],r)),items))
 for(let i=-5;i<=5;i++){
 let x=96*i
 for(let j=-5;j<5;j++){
 let z=96*j
 for(let k=0;k<8;k++){
 let off=19+k*8.3
 b.box(0xf1ebd6,x,.018,z+off,.25,.03,4.6)
 b.box(0xf1ebd6,z+off,.018,x,4.6,.03,.25)
 }
 for(let k=-5;k<=5;k++){
 b.box(0xdddccd,x+k*1.7,.02,z+13,.86,.032,3.6)
 b.box(0xdddccd,z+13,.02,x+k*1.7,3.6,.032,.86)
 }
 for(let s of [-1,1]){
 b.box(0xd0cec4,x+s*9.95,.013,z+48,.19,.02,69)
 b.box(0xd0cec4,z+48,.013,x+s*9.95,69,.02,.19)}
 }}
}

export function texture(draw,n=512){
 if(typeof document==="undefined")return new T.Texture()
 let c=document.createElement('canvas');c.width=c.height=n;draw(c.getContext('2d'),n)
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;return t
}
const grain=texture((c,n)=>{
 let r=random(183)
 c.fillStyle='#eee';c.fillRect(0,0,n,n)
 for(let i=0;i<65000;i++){
 c.fillStyle='rgba(48,55,66,'+r()*.23+')'
 c.fillRect(r()*n,r()*n,r()*3+.6,r()*6+.6)}
})
function landscape(menu,id){
 let r=random(175),N=menu?72:id===1?10:320,L=menu?240:1152,p=new T.PlaneGeometry(L,L,N,N)
 p.rotateX(-PI/2);let pos=p.attributes.position,colors=[]
 const ground=menu?(x,z)=>min(-.24,-.4+.42*height(x,z)-2*sin(x*.083)*cos(z*.07)):height
 for(let i=0;i<pos.count;i++){
 let x=pos.getX(i),z=pos.getZ(i),h=ground(x,z)
 pos.setY(i,h)
 let k=sin(x*.111+z*.041)+cos(z*.16)+sin(x*.041-z*.071)
 let path=min(abs(x-10*sin(z*.035)),abs(z-8*sin(x*.031)),abs(x*.79-z*.55+96))
 let c=new T.Color(0x397649).lerp(new T.Color(0x99b953),.44+k*.123)
 if(!menu&&path<6)c.lerp(new T.Color(0xb19870),clamp((6-path)/3,0,.91))
 if(id===1)c.setHex(0x696e73)
 if(id===2){
 let road=winterTrails(x,z),ice=river(x,z)
 c.setHex(0xf0f6ff).lerp(new T.Color(0x9ebed6),clamp((8-road)*.076,0,.62))
 c.lerp(new T.Color(0x83bbd7),clamp((20-ice)/5,0,.92))
 }
 c.multiplyScalar(id===2?.95+r()*.07:.86+r()*.21);colors.push(c.r,c.g,c.b)
 }
 p.setAttribute('color',new T.Float32BufferAttribute(colors,3));p.computeVertexNormals()
 let map=grain.clone();map.repeat.set(L/8,L/8)
 let m=new T.Mesh(p,new T.MeshStandardMaterial({map,vertexColors:true,flatShading:true}));m.receiveShadow=true;return m
}
function mountains(scene,menu){
 let r=random(724),b=new Batch(),dist=menu?107:1020
 for(let layer=0;layer<3;layer++){
 let size=dist*(1.34-layer*.24),N=116,rows=[]
 for(let i=0;i<N;i++){
 let a=i*tau/N,h=(.22+.084*sin(8*a+layer*7)+.043*sin(17*a)+.102*r())*(1-layer*.295)
 let pts=[]
 for(let j=0;j<6;j++){
 let rr=size*(.73+j*.054+r()*.065),phi=a+.025*r()
 pts.push([rr*sin(phi),(j===0?-.14:h*j/5)*(menu?.42:1)*size,rr*cos(phi)])}
 rows.push(pts)}
 for(let i=0;i<N;i++)for(let j=0;j<5;j++){
 let p=rows[i],q=rows[(i+1)%N]
 function face(a,d,e){
 let snow=layer===0&&(a[1]+d[1]+e[1])/3>size*(.237+r()*.066)*(menu?.42:1)
 b.tri(a,d,e,tint(snow?0xf7fbff:[0x8396a3,0x557683,0x365f5c][layer],.74+r()*.42))}
 face(p[j],q[j+1],q[j]);face(p[j],p[j+1],q[j+1])
 }}
 let mesh=b.mesh(false,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true}));scene.add(mesh)
}
function pine(b,x,y,z,s,r){
 b.cyl(0x554331,x,y+s*.24,z,s*.041,s*.55,6)
 let c=r()>.5?0x2d5947:0x396541
 for(let j=0;j<3;j++)
 b.cyl(tint(c,.8+j*.203+r()*.24),x,y+s*(.39+j*.196),z,s*(.235-j*.041),s*.495,7,0,0,0,r()*5)
}
function tower(b,x,y,z){
 for(let i of [-1,1])for(let j of [-1,1]){
 b.box(0x454947,x+i*1.51,y+4,z+j*1.51,.25,8,.25)
 b.box(0x545754,x+i*1.51,y+4,z,.15,8.42,.16,.38*j)}
 b.box(0x696b5d,x,y+8,z,4.7,.45,4.7)
 b.box(0x525a51,x,y+8.9,z,3.8,1.37,3.8)
 b.box(0x233541,x,y+10,z,3.6,.9,3.6)
 for(let i of [-1,0,1])for(let j of [-1,1]){
 b.box(0x525a51,x+i*1.79,y+10,z+j*1.8,.14,1,.14)
 b.box(0x525a51,x+j*1.8,y+10,z+i*1.79,.14,1,.14)}
 b.box(0x414d50,x,y+10.6,z,4.36,.33,4.36)
 b.cyl(0x4c5352,x+1,y+12.2,z,.046,4,6)
 b.box(0xd94e36,x+1.79,y+13.6,z,1.6,.81,.05)
}
export function world(menu,id=-1){
 height=id===1?()=>0:id===2?winterHeight:mountainHeight
 let snow=null
 let scene=new T.Scene(),r=random(94),blocks=[],extra=new T.Group()
 scene.background=new T.Color(0xb6d9ed)
 scene.fog=new T.FogExp2(0xc0dced,menu?.0091:.00232)
 const sky=new T.Mesh(new T.SphereGeometry(1300,48,32),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir;
 float hash(vec2 p){return fract(sin(dot(mod(p,500.),vec2(127.1,311.7)))*43758.54);}
 float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
 void main(){vec3 v=normalize(dir);float h=max(.001,v.y);vec2 p=v.xz/(h+.06)*2.1;
 float f=noise(p)*.54+noise(p*2.4)*.26+noise(p*5.)*.13+noise(p*10.)*.07;
 vec3 c=mix(vec3(.78,.89,.93),vec3(.081,.35,.69),smoothstep(.0,.39,pow(h,.74)));
 c=mix(c,vec3(1.,.989,.94),smoothstep(.48,.74,f)*smoothstep(.0,.16,h)*.94);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}))
 sky.renderOrder=-2;scene.add(sky)
 let sun=new T.DirectionalLight(0xffebc8,2.52)
 sun.castShadow=true;sun.shadow.bias=-.0003;sun.shadow.normalBias=.027
 let range=menu?10:60
 Object.assign(sun.shadow.camera,{left:-range,right:range,top:range,bottom:-range,near:.5,far:245})
 sun.shadow.mapSize.set(2048,2048)
 scene.add(sun,sun.target,new T.HemisphereLight(0xe4f1ff,0xd7d1b4,1.56),landscape(menu,id),extra)
 mountains(scene,menu)
 if(id===2){
 sun.color.setHex(0xd8eaff);sun.intensity=2.06;scene.fog.color.setHex(0xd2e5f1)
 sky.material.fragmentShader=sky.material.fragmentShader.replace('vec3(.081,.35,.69)','vec3(.15,.32,.54)')
 snow=snowfall(scene,r)
 }
 let b=new Batch(),fine=new Batch()
 if(menu){
 // Presentation pad
 let pad=new T.Mesh(new T.CylinderGeometry(8,8.2,.7,80),new T.MeshStandardMaterial({map:grain,color:0xa8a59b}))
 pad.position.y=-.35;pad.receiveShadow=true;scene.add(pad)
 for(let j=0;j<72;j++){
 let a=j*PI/36
 for(let [rad,width] of [[5.46,.06],[5.73,.19],[7.56,.075]]){
 if(rad===5.73&&j%6===0)continue
 b.box(0xe5e2ce,rad*sin(a),.002,rad*cos(a),rad*.087,.007,width,0,a)}
 if(j%6===0)b.box(0x5a5a55,3.95*sin(a),.001,3.95*cos(a),.019,.005,7.88,0,a)
 }
 for(let i=0;i<280;i++){
 let a=tau*r(),d=10+r()*67
 if(cos(a)>0&&abs(sin(a)*d)<9)continue;let h=3+r()*6;if(cos(a)<0&&abs(sin(a))<.55)h*=.48;pine(b,d*sin(a),-2,d*cos(a),h,r)}
 for(let i=0;i<58;i++){
 let a=tau*r(),d=9+r()*12
 if(cos(a)>0&&abs(sin(a)*d)<9)continue;b.rock(0x7d8171,d*sin(a),-.91,d*cos(a),1+r()*2,r()*2,1+r(),0,a)}
 tower(b,12,-2,-26)
 for(let i=-1;i<5;i++){
 b.box(i%2?0x635f4d:0x4a5349,9+i*1.7,.26,-9,.0+1.59,1.47,1.41)
 for(let j of [-1,1])b.box(0x363c39,9+i*1.7+j*.55,.26,-9,.09,1.52,1.45)}
 }else if(id===1){
 city(scene,b,extra,blocks,r)
 }else{
 if(id===2)cottages(b,blocks,r)
 for(let i=0;i<290;i++){
 let x=r()*1030-515,z=r()*990-495,rad=2+r()*5
 if(abs(x)<14||abs(z)<17||abs(abs(x)-255)<16||abs(z)>300&&abs(z)<403&&abs(x)<170)continue
 if(id===2&&(river(x,z)<28||winterTrails(x,z)<16||blocks.some(p=>abs(p.x-x)<13&&abs(p.z-z)<11)))continue
 let y=height(x,z)
 b.rock(tint(id===2?0xa2b4c3:0x89887b,.7+r()*.5),x,y,z,rad*1.16,rad*.92,rad,0,r()*3,.14)
 blocks.push({x,z,r:rad*.91,y:y+rad*.78})}
 for(let s of [-1,1]){
 for(let v of [-1,1]){
 let x=118*s,z=v*118,y=height(x,z)
 for(let k=-1;k<=1;k++){
 let xx=x+k*6,yy=height(xx,z)
 b.box(0x998e7c,xx,yy+.8,z,6,4.8,3.6)
 b.box(0x686661,xx,yy+3.28,z,6.1,.38,3.87)
 blocks.push({x:xx,z,r:3.26,y:yy+3.4})}
 tower(b,s*184,height(s*184,v*431),v*431)
 blocks.push({x:s*184,z:v*431,r:2.1,y:height(s*184,v*431)+10})
 }
 for(let i=0;i<6;i++)b.box(0x666d66,s*(22+i*6),height(s*(22+i*6),s*480),s*480,5.9,5,4)
 }
 forest(scene,extra,r,id===2,blocks)
 if(id!==2)for(let i=0;i<22000;i++){
 let x=r()*1040-520,z=r()*1040-520,y=height(x,z)
 fine.tri([x-.25,y-.14,z],[x+.25,y-.14,z],[x+.15,y+r()*.47,z+.05],r()>.5?0x809844:0x547532)}
 if(fine.p.length)extra.add(fine.mesh(false))
 }
 scene.add(b.mesh())
 function follow(pos,camera){
 sun.target.position.copy(pos);sun.position.copy(pos).add(menu?vec(-6,10,5):vec(-48,86,40))
 sky.position.copy(camera.position)
 }
 function dispose(){
 scene.traverse(obj=>{
 obj.geometry?.dispose()
 if(obj.isInstancedMesh)obj.dispose()
 if(obj.material?.map&&obj.material.map!==grain)obj.material.map.dispose()
 if(obj.material&&(!obj.material.vertexColors||obj.material.map||obj.material.isMeshLambertMaterial))obj.material.dispose()
 })
 sun.shadow.dispose()
 }
 return {id,scene,follow,blocks,sun,extra,sky,snow,dispose}
}
