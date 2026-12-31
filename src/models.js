import * as T from 'three'
export const {sin,cos,PI,abs,min,max,sqrt,atan2,hypot}=Math, tau=2*PI
export const clamp=(n,l,h)=>max(l,min(h,n))
export const vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
export function random(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
export const types=['Лёгкий танк','Средний танк','Тяжёлый танк','САУ','Вертолёт','Инженерная машина']
export const tanks=[
// name, class, armor, speed, damage, reload, paint, width,length,wheels,barrel, turret style
['Т-72Б',1,1450,64,340,3.8,0x849075,3.65,6.65,6,5.25,0],
['Leopard 2A6',1,1530,68,365,4.3,0x768676,3.73,7.4,7,5.8,1],
['M1A2 Abrams',2,1840,57,390,4.7,0xb6a17e,3.75,7.6,7,5.1,2],
['Т-90М',1,1610,60,370,4.25,0x768360,3.68,6.9,6,5.35,3],
['ИС-3',2,1980,42,480,5.8,0x647866,3.37,6.9,6,4.85,4],
['Tiger II',2,2160,38,435,5.15,0x9d9378,3.78,7.45,9,5.6,5],
['Т-34-85',1,1210,59,255,2.7,0x73916d,3.1,6.05,5,4.1,6],
['M41 Bulldog',0,980,78,185,1.9,0x718782,3.25,5.8,5,4.4,7],
['AMX-13',0,820,85,155,1.5,0xa39a78,2.7,4.95,5,4.1,8],
['БТ-7',0,760,91,120,1.1,0x7d9268,2.45,5.35,4,2.55,9],
['M109',3,1040,54,570,6.6,0x9c9b7c,3.2,6.6,7,5.8,10],
['2С3 Акация',3,1100,58,530,6.1,0x70856c,3.25,6.8,6,5.25,11],
['Challenger 2',2,1920,56,400,4.65,0xa79b7e,3.72,7.6,7,5.9,12],
['Leclerc',1,1480,72,350,4.15,0x7e8a73,3.66,7.3,6,5.6,13],
['Т-80БВ',1,1520,70,355,4.2,0x6f8062,3.55,6.9,6,5.4,14],
['M4 Sherman',1,1220,52,250,2.9,0x7f8760,3.1,6.0,6,3.6,15],
['M18 Hellcat',0,800,88,200,2.1,0x77855f,2.9,5.7,5,4.5,16],
['БРЭМ-1',5,1320,55,13,0.112,0x6d7a5f,3.6,7.1,6,1.5,17],
['Ми-24',4,840,190,14,0.17,0x6c7b5c,5.0,10.6,0,4.2,18],
['AH-64D Apache',4,760,175,15,0.19,0x5e6852,4.9,10.2,0,4.0,19],
['UH-1H Huey',4,640,145,11,0.145,0x66715a,4.4,9.4,0,3.0,20]
].map(([name,type,hp,speed,dmg,reload,paint,w,l,n,gun,id])=>({name,type,hp,speed,dmg,reload,paint,w,l,n,gun,id,
 ...(type===4?{heli:true}:{}),...(type===5?{mgOnly:true,crates:14}:{})}))
export const buildings=[
 {key:'sandbags',name:'Мешки с песком',cost:2,hp:400,w:4.6,d:1.7,h:1.55,desc:'Баррикада от огня и техники'},
 {key:'hedgehog',name:'Противотанковый ёж',cost:2,hp:300,r:1.45,h:1.6,desc:'Стальная преграда для танков'},
 {key:'mg',name:'Пулемётная точка',cost:3,hp:240,r:1.4,h:1.9,desc:'Быстрый мелкий урон',gun:{dmg:7,interval:.15,range:115,speed:320,gravity:6,turn:2.6,spread:.022,muzzle:1.5}},
 {key:'at',name:'Противотанковая пушка',cost:4,hp:300,r:1.5,h:2.0,desc:'Прямой огонь, 150 ед. за 2,3 с',gun:{dmg:150,interval:2.3,range:190,speed:170,gravity:30,turn:1.15,spread:.01,muzzle:2.5,blast:.85,splash:3.2}},
 {key:'aa',name:'Зенитная пушка',cost:4,hp:280,r:1.5,h:2.2,desc:'Против вертолётов и танков',gun:{dmg:26,interval:.4,range:185,speed:260,gravity:8,turn:2.2,spread:.014,muzzle:2.3,preferAir:true,blast:.45}},
 {key:'mortar',name:'Миномёт',cost:4,hp:220,r:1.4,h:1.8,desc:'Навесной огонь, осколки 7,5 м',gun:{dmg:120,interval:3.6,range:230,minRange:28,gravity:42,turn:.9,arc:true,muzzle:1.7,blast:1.8,splash:7.5}}
]
export const teamColors=[0x2989ff,0xef483c]
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.82,metalness:.16,flatShading:true})
const geo=new Map()
function source(key,make){
 if(!geo.has(key)){let g=make(); geo.set(key,g.index?g.toNonIndexed():g)}
 return geo.get(key)
}
export const tint=(c,k)=>new T.Color(c).multiplyScalar(k)
export class Batch {
 constructor(){this.p=[];this.c=[]}
 tri(a,b,c,color){this.p.push(...a,...b,...c);let v=new T.Color(color); for(let j=0;j<3;j++)this.c.push(v.r,v.g,v.b)}
 add(g,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
 let col=new T.Color(c),p=g.attributes.position,q=new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),v=vec()
 for(let i=0;i<p.count;i++){
 v.fromBufferAttribute(p,i);v.set(v.x*w,v.y*h,v.z*d).applyQuaternion(q)
 this.p.push(x+v.x,y+v.y,z+v.z);this.c.push(col.r,col.g,col.b)
 }}
 box(...a){this.add(source('box',()=>new T.BoxGeometry()),...a)}
 cyl(c,x,y,z,r,h,n=12,rx=0,rz=0,top=1,ry=0){
 this.add(source(n+':'+top,()=>new T.CylinderGeometry(top,1,1,n)),c,x,y,z,r,h,r,rx,ry,rz)}
 rock(...a){this.add(source('rock',()=>new T.DodecahedronGeometry()),...a)}
 // Sloped armor with clipped corners and offset roof
 plate(c,y,z,w,h,d,k=.78,shift=0,cut=.16){
 let ring=(r,yy,zz)=>[[-.5+cut,.5],[.5-cut,.5],[.5,.5-cut],[.5,-.5+cut],[.5-cut,-.5],[-.5+cut,-.5],[-.5,-.5],[-.5,.5-cut]].map(([x,s])=>[x*w*r,yy,zz+s*d*r])
 let a=ring(1,y,z),b=ring(k,y+h,z+shift)
 for(let i=0;i<8;i++){let j=(i+1)%8
 this.tri(a[i],a[j],b[i],c);this.tri(b[i],a[j],b[j],c);this.tri(b[i],b[j],[0,y+h,z+shift],c);this.tri(a[j],a[i],[0,y,z],c)}
 }
 mesh(shadow=true,material=mat){
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(this.p,3))
 g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.computeVertexNormals()
 let m=new T.Mesh(g,material);m.castShadow=shadow;m.receiveShadow=true;return m
 }}
function star(b,x,y,z,r,c){
 for(let i=0;i<10;i++){
  let a=i*PI/5,a2=(i+1)*PI/5,rr=i%2?r*.42:r,r2=(i+1)%2?r*.42:r
  b.tri([x,y,z],[x+sin(a)*rr,y,z+cos(a)*rr],[x+sin(a2)*r2,y,z+cos(a2)*r2],c)
 }
}
const cache=new Map()
export function tank(spec,team,detail=true){
 if(spec.type===4)return helicopter(spec,team,detail)
 if(spec.type===5)return engineer(spec,team,detail)
 const {id,w,l,n,gun,type,paint}=spec,key=[id,team,detail].join()
 if(cache.has(key))return cache.get(key).clone()
 const b=new Batch(),t=new Batch(),g=new Batch(),r=random(52+id),accent=teamColors[team]
 const dark=0x20282c,rubber=0x141b20,metal=0x485157,edge=tint(paint,.62),light=tint(paint,1.25)
 let modern=id<4||id===12||id===13,art=type===3,small=type===0,H=modern?1.52:art?1.89:small?1.31:1.55
 let tw=w*([.8,.89,.92,.89,.85,.77,.71,.72,.69,.58,.96,.89,.88,.86,.8,.74,.66][id]),tl=tw*[1,1.35,1.39,1.18,1.1,1.36,1.27,1.32,1.3,1.04,1.2,1.12,1.36,1.26,1.15,1.16,1.1][id]
 let th=[.79,.94,.87,.82,.92,1.18,1.1,1,.95,.9,1.42,1.29,1.12,.98,.86,.88,.8][id],tz=[.19,.19,.19,.19,.19,.19,.79,.19,-.91,.19,-1.24,-1.24,.18,.16,.12,.08,.05][id]
 let rad=min(.5,(l-1.6)/(n-1)*.49),track=w*.185
 b.plate(edge,.27,0,w*.69,.87,l*.96,1.05,0,.06)
 b.plate(paint,.9,0,w*.96,H-.9,l,.88,-.16,.06)
 b.box(edge,0,H-.035,0,w*.79,.09,l*.82)
 for(let s of [-1,1]){
 let x=s*(w/2-track/2)
 b.box(rubber,x,.62,0,track*.84,.78,l-1)
 for(let v of [-1,1]){
 b.box(dark,x,.555+v*.49,0,track,.125,l-1)
 b.cyl(rubber,x,.56,v*(l/2-.5),.55,track,14,0,PI/2)
 b.cyl(metal,x+s*track*.46,.56,v*(l/2-.5),.345,track*.12,12,0,PI/2)
 }
 for(let i=0;i<n;i++){
 let z=(i/(n-1)-.5)*(l-1.65)
 b.cyl(rubber,x+s*.058,rad+.095,z,rad,track*.92,detail?16:9,0,PI/2)
 b.cyl(edge,x+s*track*.55,rad+.095,z,rad*.8,.105,detail?14:8,0,PI/2)
 if(detail){
 b.cyl(paint,x+s*track*.62,rad+.095,z,rad*.48,.094,12,0,PI/2)
 b.cyl(dark,x+s*track*.70,rad+.095,z,.092,.055,10,0,PI/2)
 for(let j=0;j<8;j++)b.cyl(metal,x+s*track*.656,rad+.095+rad*.62*sin(j*PI/4),z+rad*.62*cos(j*PI/4),.031,.066,5,0,PI/2)
 }}
 if(detail)for(let v of [-1,1]){
 for(let z=-(l-1)/2;z<(l-1)/2;z+=.185)b.box(metal,x,.56+v*.505,z,track+.055,.118,.123)
 for(let j=0;j<10;j++){let a=PI*(j+.5)/10
 b.box(metal,x,.56+.52*cos(a),v*(l/2-.5+.52*sin(a)),track+.06,.117,.123,v*a)
 b.box(dark,x,.56+.58*cos(a),v*(l/2-.5+.58*sin(a)),track*.72,.055,.091,v*a)}
 }
 b.box(edge,x,1.16,0,track+.12,.102,l*.98)
 if(modern||id===5||id===14)for(let j=0;j<7;j++){
 let z=(j-3)*l*.13
 b.box(dark,s*w*.5,.975,z,.093,.51,l*.129)
 b.box(j===4?accent:tint(paint,.68+r()*.42),s*w*.516,1.065,z,.14,.49,l*.124,0,0,s*.14)
 if(detail)for(let v of [-1,1])b.box(metal,s*w*.541,1.21,z+v*l*.045,.04,.055,.073)}
 b.box(paint,x,1.26,-l*.26,track,.23,l*.38)
 b.box(accent,x,1.29,l*.32,track,.26,.28)
 b.box(edge,x,1.22,l*.455,track,.17,.45,.28)
 b.box(dark,x,1.34,l*.404,.39,.2,.17)
 b.box(0xffefbf,x,1.35,l*.418,.292,.11,.08)
 b.box(0xb22f21,x,1.29,-l*.46,.26,.13,.09)
 if(!modern&&id!==9&&id!==15&&id!==16)b.cyl(edge,x,1.42,-l*.26,.214,l*.32,12,PI/2)
 if(detail){
 for(let j=0;j<10;j++)b.box(dark,s*w*.172,H+.023,-l*.39+j*.09,w*.244,.046,.054)
 for(let j=0;j<4;j++)b.box(tint(paint,.78+r()*.5),s*(.22+j*.31),H-.16,l*.408,.289,.14,.69,.29)
 b.box(edge,s*.76,.81,l*.48,.22,.21,.23)
 }}
 if(id===14)for(let j=0;j<5;j++)for(let k=0;k<2;k++)b.box(tint(paint,.7), (j-2)*w*.17,H-.24-k*.28,l*.315-k*.03,w*.15,.25,.15,-.5)
 if(id===15||id===16)star(b,0,H+.016,l*.24,id===15?.52:.46,0xf1eee2)
 b.cyl(dark,0,H,tz,tw*.435,.23,18)
 let round=[0,4,9,14,15].includes(id)
 if(round){
 t.cyl(paint,0,th*.24,0,tw*.5,th*.43,16,0,0,.93)
 t.cyl(paint,0,th*.62,0,tw*.467,th*.47,16,0,0,.66)
 t.cyl(light,0,th*.9,0,tw*.314,th*.12,16,0,0,.86)
 if(id===14){
 for(let j=0;j<7;j++){let a=(j-3)*.33,x=sin(a)*tw*.45,z=cos(a)*tl*.4;t.box(tint(paint,.72),x,th*.4,z,.34,.26,.18,0,a)}
 for(let j=0;j<5;j++){let a=(j-2)*.42,x=sin(a)*tw*.33,z=cos(a)*tl*.31;t.box(tint(paint,.8),x,th*.74,z,.34,.2,.2,0,a,-.35)}
 }
 }else{
 t.plate(edge,.02,0,tw*.92,th*.34,tl*.94,1.08,-.03)
 t.plate(paint,th*.36,-.03,tw,th*.64,tl,id===10?.95:id===1?.79:.83,-.1,id===2?.22:.135)
 }
 for(let s of [-1,1]){
 if(modern){
 for(let j=0;j<5;j++){
 let a=s*(.25+j*.276),x=sin(a)*tw*.473,z=cos(a)*tl*.46
 if(id===1||id===2){z=tl*(.476-j*.061);x=s*tw*(.128+j*.082);a=s*.64}
 t.box(tint(paint,.82+.42*r()),x,.51,z,tw*.136,.45,id===1?.49:.31,-.27,a)
 if(detail)t.box(edge,x,.29,z,.343,.17,.28,.46,a)}
 t.box(edge,s*tw*.49,.48,-tl*.207,.32,.54,tl*.45)
 if(detail)for(let j=0;j<4;j++)t.box(tint(paint,.75+r()*.55),s*tw*.52,.51,-tl*(.06+j*.1),.341,.49,tl*.091)
 }else t.box(edge,s*tw*.445,th*.49,-tl*.157,.19,.41,tl*.46)
 t.box(accent,s*tw*.46,th*.55,-tl*.218,modern?.477:.27,th*.594,.295)
 t.box(0xecefe1,s*tw*.46,th*.55,-tl*.31,modern?.48:.272,th*.594,.061)
 if(detail)for(let j=0;j<4;j++)t.cyl(dark,s*tw*.486,.63,.1+j*.109,.062,.28,7,.39,-s*.85)
 t.cyl(edge,s*tw*.192,th+.04,-.2,tw*.141,.145,12)
 if(s<0||!detail)t.cyl(paint,s*tw*.192,th+.145,-.2,tw*.133,.091,12)
 t.box(dark,s*tw*.19,th+.21,.007,.32,.122,.14)
 t.box(0x609aae,s*tw*.19,th+.217,.085,.24,.064,.03)
 }
 if(detail){
 t.cyl(metal,tw*.29,th+.09,-tl*.29,.071,.29)
 t.cyl(dark,tw*.29,th+.91,-tl*.29,.017,1.58,5,-.095)
 t.box(edge,0,th*.55,-tl*.465,tw*.693,th*.55,.39)
 for(let j=0;j<6;j++)t.box(metal,(j-2.5)*tw*.122,th*.55,-tl*.47,.056,th*.583,.427)
 if(id!==9){
 t.cyl(metal,-tw*.2,th+.327,-.237,.054,.4)
 t.box(dark,-tw*.2,th+.563,-.16,.174,.21,.66)
 t.box(edge,-tw*.2-.16,th+.55,-.17,.23,.26,.29)
 t.cyl(dark,-tw*.2,th+.6,.53,.04,.93,8,PI/2)}
 if(id===12)for(let s of [-1,1]){
 t.box(edge,s*tw*.51,th*.46,-tl*.17,.22,th*.42,tl*.34)
 t.box(tint(paint,.82),s*tw*.53,th*.46,-tl*.17,.2,th*.34,tl*.28)}
 if(id===13){
 t.box(edge,0,th*.5,-tl*.52,tw*.74,th*.46,.34)
 t.box(accent,0,th*.5,-tl*.55,tw*.3,th*.4,.06)}
 }
 const R=small?.087:art?.169:.128
 g.box(edge,0,0,tl*.394,.64,th*.65,.62)
 function tube(z,len,r,c){g.cyl(c,0,0,z,r,len,detail?16:9,PI/2)}
 tube(gun*.5,gun,R,paint);tube(tl*.51,.92,R*1.52,edge)
 tube(gun*.673,.48,R*1.26,edge)
 tube(gun-.51,.155,R*1.025,accent);tube(gun-.69,.071,R*1.024,0xefefdd)
 tube(gun-.13,.31,R*1.29,edge)
 if(art||id===5||id===4||id===8||id===16){g.box(edge,0,0,gun-.142,R*3.1,R*2.9,.55);g.box(dark,0,0,gun-.145,R*3.14,R*1.67,.27)}
 tube(gun+.038,.19,R*1.14,metal);tube(gun+.138,.016,R*.87,0x080d0e)
 const root=new T.Group(),body=b.mesh(),turret=t.mesh(),barrel=g.mesh()
 root.add(body,turret);turret.add(barrel);turret.position.set(0,H+.05,tz);barrel.position.y=th*.547
 if(detail){
 let cover=new Batch();cover.cyl(paint,0,0,tw*.133,tw*.133,.091,12)
 let lid=cover.mesh();lid.position.set(tw*.192,th+.145,-.2-tw*.133);turret.add(lid)
 }
 cache.set(key,root);return root.clone()
}
const crateMat=new T.MeshStandardMaterial({color:0xa9854f,roughness:.88})
const crateDark=new T.MeshStandardMaterial({color:0x7a5c34,roughness:.9})
function helicopter(spec,team,detail=true){
 const {id,w,l,paint}=spec,accent=teamColors[team],r=random(83+id)
 const dark=0x1f272c,glass=0x27414f,metal=0x4b555c,edge=tint(paint,.6),light=tint(paint,1.22),blade=0x1a2024
 const b=new Batch(),t=new Batch(),g=new Batch(),root=new T.Group()
 const fl=l, cy=1.55, tailR=l*.3
 const rotorR=id===20?4.0:id===19?4.3:4.4,nb=id===20?2:id===19?4:5
 // fuselage
 b.box(paint,0,cy,l*.06,w*.42,1.3,l*.38)
 b.box(edge,0,cy-.68,l*.06,w*.34,.3,l*.34)
 if(id===20){
  b.box(paint,0,cy+.1,l*.27,w*.36,1.1,l*.15)
  b.box(paint,0,cy+.02,l*.36,w*.27,.95,.1)
  b.box(glass,0,cy+.3,l*.345,w*.3,.56,.12,-.25)
  b.box(glass,0,cy+.04,l*.35,w*.32,.46,.14,-.15)
  b.box(paint,0,cy+.9,l*.04,w*.34,.42,l*.2)
  for(let s of [-1,1])b.box(glass,s*(w*.21+.02),cy+.3,l*.12,.05,.5,.9)
 }else if(id===18){
  b.box(paint,0,cy+.05,l*.25,w*.36,1.0,l*.16)
  b.box(glass,0,cy+.26,l*.31,w*.27,.52,.42,-.4)
  b.box(glass,0,cy+.62,l*.21,w*.27,.5,.42,-.3)
  b.box(edge,0,cy+.82,l*.02,w*.38,.5,l*.22)
  for(let s of [-1,1])b.cyl(dark,s*w*.21,cy+.78,l*.06,.16,.3,10,0,PI/2)
 }else{
  b.box(paint,0,cy+.02,l*.22,w*.34,1.05,l*.2)
  b.box(glass,0,cy+.3,l*.29,w*.25,.52,.6,-.35)
  b.box(glass,0,cy+.62,l*.16,w*.24,.46,.5,-.25)
  b.box(dark,0,cy-.42,l*.34,w*.22,.5,.55)
  for(let s of [-1,1])b.box(edge,s*w*.3,cy+.72,l*.02,w*.2,.5,l*.34)
 }
 // tail boom
 b.box(paint,0,cy+.3,-l*.19,w*.2,.52,l*.17)
 b.box(paint,0,cy+.34,-l*.31,w*.14,.42,tailR+.15)
 b.box(edge,0,cy+.35,-l*.4,w*.1,.34,l*.12)
 b.box(edge,0,cy+.36,-l*.42,w*.34,.06,l*.06)
 b.box(accent,0,cy+.98,-l*.41,.16,1.45,l*.09,-.32)
 b.box(accent,0,cy+.4,-l*.36,w*.15,.16,l*.09)
 // engine exhausts
 for(let s of [-1,1])b.cyl(dark,s*w*.17,cy+.62,-l*.08,.13,.55,8,PI/2)
 // wings / pylons
 if(id!==20){
  for(let s of [-1,1]){
   b.box(paint,s*w*.31,cy+.1,l*.08,w*.28,.13,l*.12)
   for(let k=0;k<2;k++){
    let px=s*w*(.33+k*.15),pz=l*(.03+k*.04)
    b.box(dark,px,cy-.04,pz,.1,.26,.5)
    if(id===18||k===0)b.cyl(0x4d5a46,px,cy-.26,pz,.2,1.45,10,PI/2)
    else for(let j=-1;j<=1;j++)b.box(dark,px+j*.1,cy-.24,pz,.09,.2,.75)
   }
  }
 }
 // landing gear
 if(id===20){
  for(let s of [-1,1]){
   b.cyl(metal,s*w*.24,.12,l*.05,.075,l*.46,8,PI/2)
   for(let z of [-.14,.2])b.cyl(metal,s*w*.2,.42,l*z,.05,.62,6,0,s*.28)
  }
 }else{
  for(let s of [-1,1]){b.cyl(dark,s*w*.23,.34,l*.02,.33,.22,12,0,PI/2);b.cyl(metal,s*w*.26,.34,l*.02,.16,.24,10,0,PI/2)}
  if(id===19){b.cyl(dark,0,.2,-l*.4,.2,.14,10,0,PI/2);b.cyl(metal,0,.45,-l*.38,.05,.5,6)}
  else b.cyl(dark,0,.34,l*.3,.28,.2,10,0,PI/2)
 }
 // team stripe
 for(let s of [-1,1])b.box(accent,s*w*.215,cy+.05,l*.06,.03,.24,l*.3)
 // rotor mast + hub
 b.cyl(dark,0,cy+1.02,0,.19,.38,10)
 b.cyl(metal,0,cy+1.22,0,.28,.1,12)
 const rotor=new Batch()
 for(let i=0;i<nb;i++){
  let a=i*tau/nb
  rotor.box(blade,sin(a)*rotorR*.5,0,cos(a)*rotorR*.5,.32,.05,rotorR,0,a)
  rotor.box(accent,sin(a)*rotorR*.93,0,cos(a)*rotorR*.93,.325,.055,rotorR*.13,0,a)
 }
 rotor.cyl(dark,0,0,0,.24,.16,10)
 const rotorMesh=rotor.mesh();rotorMesh.position.set(0,cy+1.28,0)
 // tail rotor
 const tailRotor=new Batch(),trR=id===18?.95:id===19?.9:.8,tn=id===20?2:3
 for(let i=0;i<tn;i++){
  let a=i*tau/tn
  tailRotor.box(blade,0,cos(a)*trR*.5,sin(a)*trR*.5,.05,trR,.2,a)
 }
 tailRotor.cyl(dark,0,0,0,.1,.18,8,0,PI/2)
 const tailMesh=tailRotor.mesh();tailMesh.position.set(-w*.1,cy+.98,-l*.43)
 // radar dome for Apache Longbow
 if(id===19){b.cyl(edge,0,cy+1.52,0,.34,.28,14);b.cyl(metal,0,cy+1.7,0,.16,.08,10)}
 // chin / door gun turret
 const turret=new T.Group(),gun=new T.Group()
 let tx=0,ty=cy-.5,tz=l*.33
 if(id===20){tx=w*.34;ty=cy+.02;tz=l*.02}
 if(id===18){
  t.cyl(dark,0,-.05,0,.2,.3,10)
  for(let k=0;k<4;k++){let a=k*PI/2;g.cyl(dark,sin(a)*.055,0,.72,.042,1.45,6,PI/2);g.cyl(metal,sin(a)*.055,0,1.42,.05,.14,6,PI/2)}
  g.box(edge,0,0,.02,.34,.3,.5);g.cyl(metal,.0,-.16,-.1,.14,.2,8,0,PI/2)
 }else if(id===19){
  t.cyl(dark,0,-.05,0,.18,.26,10)
  g.box(edge,0,0,.05,.3,.28,.5);g.cyl(dark,0,0,.85,.055,1.6,8,PI/2);g.cyl(metal,0,0,1.62,.075,.18,8,PI/2)
 }else{
  t.box(metal,0,0,0,.16,.24,.24);t.box(dark,0,.14,-.1,.1,.34,.1)
  g.box(edge,0,0,.1,.22,.24,.5);g.cyl(dark,0,0,.7,.045,1.25,8,PI/2);g.cyl(metal,0,0,1.3,.06,.14,8,PI/2)
  g.box(metal,.16,-.04,.05,.18,.26,.3)
 }
 const turretMesh=t.mesh(),gunMesh=g.mesh()
 gunMesh.position.y=0
 turret.add(gunMesh);turret.position.set(tx,ty,tz)
 const body=b.mesh()
 root.add(body,turret,rotorMesh,tailMesh)
 const disc=new T.Mesh(new T.CircleGeometry(rotorR*1.02,44),new T.MeshBasicMaterial({color:0xb7c8d4,transparent:true,opacity:.16,side:T.DoubleSide,depthWrite:false}))
 disc.rotation.x=-PI/2;disc.position.set(0,cy+1.3,0);root.add(disc)
 root.userData={rotor:rotorMesh,tailRotor:tailMesh,turret,gun}
 return root
}
function engineer(spec,team,detail=true){
 const {w,l,n,paint}=spec,accent=teamColors[team],r=random(117)
 const dark=0x20282c,rubber=0x141b20,metal=0x485157,edge=tint(paint,.62),light=tint(paint,1.25),steel=0x59636a
 const b=new Batch(),t=new Batch(),g=new Batch(),root=new T.Group()
 const H=1.5,rad=min(.5,(l-1.6)/(n-1)*.49),track=w*.19
 b.plate(edge,.27,0,w*.69,.87,l*.96,1.05,0,.06)
 b.plate(paint,.9,0,w*.96,H-.9,l,.88,-.16,.06)
 b.box(edge,0,H-.035,0,w*.79,.09,l*.82)
 for(let s of [-1,1]){
  let x=s*(w/2-track/2)
  b.box(rubber,x,.62,0,track*.84,.78,l-1)
  for(let v of [-1,1]){
   b.box(dark,x,.555+v*.49,0,track,.125,l-1)
   b.cyl(rubber,x,.56,v*(l/2-.5),.55,track,14,0,PI/2)
   b.cyl(metal,x+s*track*.46,.56,v*(l/2-.5),.345,track*.12,12,0,PI/2)
  }
  for(let i=0;i<n;i++){
   let z=(i/(n-1)-.5)*(l-1.65)
   b.cyl(rubber,x+s*.058,rad+.095,z,rad,track*.92,14,0,PI/2)
   b.cyl(edge,x+s*track*.55,rad+.095,z,rad*.8,.105,12,0,PI/2)
   b.cyl(paint,x+s*track*.62,rad+.095,z,rad*.48,.094,10,0,PI/2)
   b.cyl(dark,x+s*track*.70,rad+.095,z,.092,.055,8,0,PI/2)
  }
  for(let v of [-1,1])b.box(metal,x,.56+v*.505,0,track+.055,.118,l-1)
  b.box(edge,x,1.16,0,track+.12,.102,l*.98)
  for(let j=0;j<7;j++){
   let z=(j-3)*l*.13
   b.box(dark,s*w*.5,.975,z,.093,.51,l*.129)
   b.box(j===4?accent:tint(paint,.7+r()*.4),s*w*.516,1.065,z,.14,.49,l*.124,0,0,s*.14)
  }
  for(let j=0;j<4;j++)b.box(tint(paint,.78+r()*.5),s*(.22+j*.31),H-.16,l*.4,.289,.14,.66,.29)
  b.box(accent,s*w*.49,1.32,l*.28,track+.05,.24,.3)
 }
 // front dozer blade
 b.box(steel,0,.66,l*.5+.95,w*1.06,1.05,.16,.42,0,0)
 b.box(light,0,1.13,l*.5+.75,w*1.02,.16,.2,.42,0,0)
 b.box(dark,0,.24,l*.5+1.12,w*1.02,.18,.1,.42,0,0)
 for(let s of [-1,1])b.box(metal,s*w*.33,.74,l*.5+.3,.16,.18,1.2,.1)
 // rear crane
 b.box(steel,0,H+.12,-l*.27,.56,.36,.72)
 b.box(accent,0,H+.33,-l*.27,.5,.12,.5)
 b.box(steel,0,H+.82,-l*.32,.2,2.3,.22,-.5,0,0)
 b.box(dark,0,H+.8,-l*.31,.26,.5,.26,-.5,0,0)
 b.box(metal,0,H+.42,-l*.2,.14,1.15,.14,-.3,0,0)
 b.box(dark,0,H+.95,-l*.32-.95,.045,1.55,.045)
 b.box(steel,0,H+.14,-l*.32-.95,.22,.2,.22)
 // small turret
 t.cyl(paint,0,.08,0,.84,.2,14,0,0,.9)
 t.box(edge,0,.26,0,1.1,.38,1.0)
 t.box(steel,0,.46,.48,.9,.46,.08,-.15)
 t.cyl(metal,0,.34,-.42,.2,.12,10)
 const gb=new Batch()
 gb.cyl(dark,0,0,.75,.05,1.5,8,PI/2)
 gb.cyl(edge,0,0,.32,.078,.62,8,PI/2)
 gb.box(metal,.2,-.04,-.12,.22,.26,.4)
 const body=b.mesh(),turret=new T.Group(),gunMesh=gb.mesh()
 gunMesh.position.set(0,.5,.15);turret.add(gunMesh)
 const lidB=new Batch();lidB.box(edge,0,0,0,.46,.07,.46);lidB.box(accent,0,.035,0,.2,.02,.2)
 const lid=lidB.mesh();lid.position.set(.26,.5,-.24);turret.add(lid)
 turret.position.set(0,H+.05,.5)
 root.add(body,turret)
 const cargo=[]
 for(let [cx,cy,cz] of [[-.72,.3,-.42],[.72,.3,-.42],[0,.3,-1.08],[0,.3,.02]]){
  const box=new T.Mesh(source('box',()=>new T.BoxGeometry()),crateMat)
  box.scale.set(.84,.56,.9);box.position.set(cx,H+cy,cz);box.castShadow=box.receiveShadow=true
  root.add(box);cargo.push(box)
 }
 root.userData={turret,gun:gunMesh,cargo}
 return root
}
export function structure(kind,team,ghost=false){
 const accent=teamColors[team]
 const c=v=>ghost?0xffffff:v
 const material=ghost?new T.MeshStandardMaterial({color:0x66ff88,transparent:true,opacity:.55,depthWrite:false,roughness:.9}):mat
 const b=new Batch(),root=new T.Group()
 const sand=[0xbaa77c,0xa8956b,0xc2b189,0x9c8a62]
 if(kind==='sandbags'){
  for(let layer=0;layer<3;layer++){
   let y=.3+layer*.44,off=layer%2?.18:-.18
   for(let i=0;i<4;i++){
    let x=(i-1.5)*1.15+(layer%2?.14:-.14)
    b.box(c(sand[(i+layer)%4]),x,y,off*.9,.98,.43,1.08,0,i%2?.07:-.07,0)
    b.box(c(sand[(i+layer+1)%4]),x,y,-off*.9,.98,.43,.95,0,i%2?-.07:.07,0)
   }
  }
  for(let s of [-1,1])b.box(c(0x6f5a3c),s*2.22,.76,0,.15,1.52,.15)
  b.box(c(0x8a7650),0,1.44,0,1.2,.16,1.1,0,.2)
  root.add(b.mesh(!ghost,material))
  return root
 }
 if(kind==='hedgehog'){
  for(let k=0;k<3;k++)b.box(c(0x5b666d),0,.82,0,.25,2.75,.25,.61,k*tau/3,0)
  b.box(c(0x2f383e),0,.82,0,.58,.58,.58,.35,.4,.3)
  for(let k=0;k<3;k++){
   let a=k*tau/3
   b.box(c(0x3a444a),sin(a)*.62,1.42,cos(a)*.62,.12,.22,.32,.61,a,0)
  }
  root.add(b.mesh(!ghost,material))
  return root
 }
 const t=new Batch(),gb=new Batch()
 if(kind==='mg'){
  for(let s of [-1,1]){
   for(let k=0;k<2;k++)b.box(c(sand[k%2?0:2]),s*(.45+k*.55),.28,.86,.56,.42,.5,0,s*.05,0)
   for(let k=0;k<2;k++)b.box(c(sand[k%2?1:3]),s*(.45+k*.55),.28,-.86,.56,.42,.5,0,s*.05,0)
   b.box(c(sand[1]),s*.95,.68,0,.5,.42,1.68,0,0,0)
  }
  for(let k=0;k<2;k++)b.box(c(sand[k%2?0:2]),0,.28,.86,.9,.42,.5,0,0,0)
  b.cyl(c(0x2f383e),0,.72,0,.15,1.25,8)
  t.box(c(0x485157),0,.1,0,.46,.3,.52)
  t.box(c(0x59636a),0,.26,.44,.95,.6,.08,-.18,0,0)
  t.box(c(accent),0,.3,.485,.3,.18,.03,-.18,0,0)
  t.box(c(0x3d474d),.36,.02,-.05,.28,.32,.44)
  gb.cyl(c(0x1f272c),0,0,.75,.075,1.5,8,PI/2)
  gb.cyl(c(0x4b555c),0,0,.5,.115,.66,8,PI/2)
  gb.cyl(c(0x59636a),0,0,1.46,.1,.14,8,PI/2)
  const turret=new T.Group(),gun=gb.mesh(!ghost,material)
  gun.position.y=.08;turret.add(gun,t.mesh(false,material));turret.position.set(0,1.38,0)
  root.add(b.mesh(!ghost,material),turret);root.userData={turret,gun,gunLen:1.5}
  return root
 }
 if(kind==='at'){
  for(let s of [-1,1]){
   b.box(c(0x485157),s*.32,.26,-1.05,.2,.2,2.0,.12,s*.14,0)
   b.box(c(0x2f383e),s*.5,.14,-2.0,.34,.16,.4)
   b.cyl(c(0x141b20),s*.82,.48,0,.47,.22,14,0,PI/2)
   b.cyl(c(0x485157),s*.94,.48,0,.24,.12,10,0,PI/2)
   for(let k=0;k<2;k++)b.box(c(sand[k]),s*1.12,.24,.35+k*.52,.7,.44,.5,0,s*.1,0)
  }
  b.box(c(0x3d474d),0,.42,0,.8,.34,.8)
  t.box(c(0x59636a),0,.52,.34,1.5,.92,.09,-.2,0,0)
  t.box(c(accent),0,.58,.385,.5,.22,.04,-.2,0,0)
  t.box(c(0x485157),0,.3,-.15,.62,.3,.6)
  gb.cyl(c(0x3d474d),0,0,1.3,.1,2.5,10,PI/2)
  gb.cyl(c(0x59636a),0,0,.55,.14,.8,10,PI/2)
  gb.box(c(0x2f383e),0,0,2.42,.36,.26,.42)
  gb.box(c(0x485157),0,.16,.5,.26,.18,.7)
  const turret=new T.Group(),gun=gb.mesh(!ghost,material)
  gun.position.y=.5;turret.add(gun,t.mesh(false,material));turret.position.set(0,.78,0)
  root.add(b.mesh(!ghost,material),turret);root.userData={turret,gun,gunLen:2.5}
  return root
 }
 if(kind==='aa'){
  for(let k=0;k<4;k++){
   let a=k*tau/4+PI/4
   b.box(c(0x485157),sin(a)*.78,.16,cos(a)*.78,.22,.16,1.75,0,a,0)
   b.cyl(c(0x2f383e),sin(a)*1.55,.1,cos(a)*1.55,.26,.16,10)
  }
  b.cyl(c(0x59636a),0,.42,0,.5,.72,12)
  t.box(c(0x59636a),0,.52,.34,1.35,.86,.09,-.25,0,0)
  t.box(c(accent),0,.6,.42,.55,.22,.04,-.25,0,0)
  t.box(c(0x2f383e),0,.02,-.5,.6,.28,.5)
  t.cyl(c(0x485157),.62,.1,.05,.22,.22,10,0,PI/2)
  for(let s of [-1,1]){
   gb.cyl(c(0x1f272c),s*.17,0,1.15,.07,2.3,8,PI/2)
   gb.cyl(c(0x59636a),s*.17,0,2.26,.1,.2,8,PI/2)
   gb.cyl(c(0x4b555c),s*.42,0,.05,.23,.2,10,0,PI/2)
  }
  gb.box(c(0x2f383e),0,0,.12,.62,.36,.8)
  const turret=new T.Group(),gun=gb.mesh(!ghost,material)
  gun.position.y=.34;turret.add(gun,t.mesh(false,material));turret.position.set(0,.78,0)
  root.add(b.mesh(!ghost,material),turret);root.userData={turret,gun,gunLen:2.3}
  return root
 }
 b.cyl(c(0x59636a),0,.08,0,.72,.16,16)
 for(let s of [-1,1])b.box(c(0x485157),s*.42,.52,.55,.1,1.05,.1,.35,0,s*.34)
 b.box(c(0x6f5a3c),1.05,.26,.12,.72,.5,.55,0,.2,0)
 b.box(c(accent),1.05,.5,.12,.74,.06,.57,0,.2,0)
 t.cyl(c(0x485157),0,.24,0,.27,.42,12)
 gb.cyl(c(0x1f272c),0,0,.85,.11,1.7,10,PI/2)
 gb.cyl(c(0x4b555c),0,0,.08,.18,.3,10,PI/2)
 gb.cyl(c(0x59636a),0,0,1.66,.135,.16,10,PI/2)
 const turret=new T.Group(),gun=gb.mesh(!ghost,material)
 gun.position.y=.3;turret.add(gun,t.mesh(false,material));turret.position.set(0,.35,0)
 root.add(b.mesh(!ghost,material),turret);root.userData={turret,gun,gunLen:1.7}
 return root
}
export function ghostMaterial(root){return root.children[0].material}
