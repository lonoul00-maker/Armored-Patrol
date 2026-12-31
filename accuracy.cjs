const {chromium}=require("playwright-core"),fs=require("fs"),assert=require('node:assert')
const {execFileSync}=require("child_process")
execFileSync("node_modules/@esbuild/win32-x64/esbuild.exe",["src/main.js","--bundle","--outfile=work/dev.js"])
let app=fs.readFileSync('work/dev.js','utf8').replace('battle = new Battle(', 'battle = window.testBattle = new Battle(')
let html=fs.readFileSync('src/index.html','utf8').replace('/*STYLE*/',()=>fs.readFileSync('src/style.css','utf8')).replace('/*JS*/',()=>app)
;(async()=>{
let browser=await chromium.launch({channel:'chrome'})
try{
let page=await browser.newPage({viewport:{width:1280,height:720}})
page.on('pageerror',err=>console.log(err))
await page.setContent(html)
await page.click('[data-act=settings]')
await page.selectOption('[data-k=quality]','0')
for(let [k,v] of [['range',120],['bots',11]])await page.locator('[data-k='+k+']').evaluate((el,val)=>{el.value=val;el.dispatchEvent(new Event('input',{bubbles:true}))},v)
await page.click('article .primary')
await page.click('[data-side="1"]')
await page.click('[data-act=play]')
await page.waitForTimeout(300)
const trace=await page.evaluate(()=>{
 let b=window.testBattle
 let out={n:b.units.length,range:b.cam.far,q:b.cfg.quality,tests:[]}
 b.cfg.sound=false
 const u=b.me,v=b.units[1];b.units=[u,v];b.cfg.range=800;b.resize()
 b.camera();b.pointer.y=240
 for(let d of [15,45,95,160,230])for(let high of [false,true]){
 v.p.x=u.p.x;v.p.z=u.p.z+d;v.hp=2000;v.protect=0;v.speed=0
 v.human=true;b.drive(v,.016);v.human=false
 u.timer=0;b.high=high;b.firing=true
 let target=v.p.clone();target.y+=1.28
 b.pointer=b.screen(target)
 b.weapon(u,.03)
 for(let i=0;i<200;i++)b.fireStep(.025)
 out.tests.push([d,high,v.hp,Math.round(b.pred.d)])
 }
 return out
})
console.log(trace)
assert(trace.q===0&&trace.range===120&&trace.n===22)
assert(trace.tests.filter(a=>a[1]&&a[2]<2000).length>=4)
const pick=async idx=>{
 for(let i=0;i<10&&!await page.locator('[data-index="'+idx+'"]').count();i++)await page.click('#next')
 await page.click('[data-index="'+idx+'"]')
}
const garage=async()=>{await page.keyboard.press('Escape');await page.click('article [data-act=garage]');await page.waitForTimeout(120)}
const play=async()=>{await page.click('[data-act=play]');await page.waitForTimeout(200)}
const g0=await page.evaluate(()=>({total:document.querySelector('footer .caption b').textContent,counter:document.querySelector('#counter').textContent}))
assert.equal(g0.total,'21');assert.ok(g0.counter.endsWith('/ 21'))
await garage()
await page.click('[data-act=settings]')
for(let [k,v] of [['range',800],['bots',2]])await page.locator('[data-k='+k+']').evaluate((el,val)=>{el.value=val;el.dispatchEvent(new Event('input',{bubbles:true}))},v)
await page.click('article .primary')
await page.click('[data-map="1"]')
await pick(12);assert.equal(await page.locator('#class').textContent(),'Тяжёлый танк');assert.ok((await page.locator('#specs').textContent()).includes('1920'))
await pick(16);assert.equal(await page.locator('#class').textContent(),'Лёгкий танк')
await pick(17);assert.equal(await page.locator('#class').textContent(),'Инженерная машина');assert.ok((await page.locator('#specs').textContent()).includes('14'))
await play()
const eng=await page.evaluate(()=>{
 const b=window.testBattle,me=b.me,enemy=b.units[1];b.cfg.sound=false
 const out={stacks:b.crates.length,perStack:b.crates.map(c=>c.max).join(),maxHp:me.maxHp,hp0:me.hp}
 b.units=[me];b.openBuild();out.open=b.build.open
 me.p.x=0;me.p.z=0;me.yaw=0;b.drive(me,.016)
 b.selectBuild(2);b.updateBuild(0);b.draw(.016)
 out.health0=document.querySelector('#health').textContent
 out.near0=b.nearBoxes(me.p.x+Math.sin(me.yaw)*7.2,me.p.z+Math.cos(me.yaw)*7.2)
 out.valid0=b.build.valid;out.crates0=me.crates;out.ghostColor=b.build.ghost.children[0].material.color.getHexString()
 b.tryBuild();out.structs=b.structures.length;out.crates1=me.crates;out.kind=b.structures[0]&&b.structures[0].kind
 b.updateBuild(0);out.validDup=b.build.valid;out.reasonDup=b.build.reason
 const s=b.structures[0]
 enemy.team=1-me.team;enemy.hp=2000;enemy.protect=0;enemy.speed=0;enemy.timer=0
 enemy.p.set(me.p.x,b.groundY(me.p.x,me.p.z+45),me.p.z+45);enemy.yaw=0;enemy.mesh.visible=true
 b.units=[me,enemy]
 out.hpStart=enemy.hp
 for(let i=0;i<100;i++){b.stepStructures(.05);b.fireStep(.05)}
 out.hpAfter=enemy.hp
 enemy.decision=0;enemy.routeTime=0;enemy.goal=0
 b.drive(enemy,.016);out.botTargetStruct=enemy.target===s
 b.impact(s.p.clone().setY(s.p.y+1),{u:enemy,dmg:999,mg:false,noBoom:false},null,s)
 out.structsAfter=b.structures.length
 out.guns={}
 for(let gi of [3,4,5]){
  me.crates=20;b.selectBuild(gi);b.updateBuild(0);b.tryBuild()
  const st=b.structures[0]
  if(!st){out.guns[gi]={built:false};continue}
  enemy.team=1-me.team;enemy.hp=2000;enemy.protect=0;enemy.speed=0;enemy.timer=0
  enemy.p.set(me.p.x,b.groundY(me.p.x,me.p.z+67),me.p.z+67);enemy.yaw=0;b.units=[me,enemy]
  const steps=st.kind==='mortar'?260:st.kind==='at'?180:120
  for(let i=0;i<steps;i++){b.stepStructures(.05);b.fireStep(.05)}
  out.guns[st.kind]={built:true,hp:enemy.hp}
  b.impact(st.p.clone().setY(st.p.y+1),{u:enemy,dmg:9999,mg:false,noBoom:false},null,st)
  out.guns[st.kind].cleared=b.structures.length===0
 }
 me.crates=0;b.selectBuild(0);b.updateBuild(0);out.validNoBox=b.build.valid;out.reasonNoBox=b.build.reason
 b.tryBuild();out.structsNoBox=b.structures.length
 b.closeBuild();out.openAfterClose=b.build.open
 return out
})
console.log('ENGINEER',eng)
assert.equal(eng.stacks,6);assert.equal(eng.perStack,'6,6,6,6,6,6')
assert.equal(eng.maxHp,1650);assert.equal(eng.hp0,1650)
assert.equal(eng.open,true);assert.equal(eng.valid0,true);assert.equal(eng.near0,14);assert.equal(eng.ghostColor,'5cff8a')
assert.ok(eng.health0.includes('Коробки: 14'))
assert.equal(eng.structs,1);assert.equal(eng.kind,'mg');assert.equal(eng.crates1,11)
assert.equal(eng.validDup,false);assert.equal(eng.reasonDup,'Место занято')
assert.ok(eng.hpAfter<eng.hpStart,'MG turret must damage enemy')
assert.equal(eng.botTargetStruct,true)
assert.equal(eng.structsAfter,0)
assert.ok(eng.guns.at&&eng.guns.at.hp<2000&&eng.guns.at.cleared,'AT gun '+JSON.stringify(eng.guns))
assert.ok(eng.guns.aa&&eng.guns.aa.hp<2000&&eng.guns.aa.cleared,'AA gun '+JSON.stringify(eng.guns))
assert.ok(eng.guns.mortar&&eng.guns.mortar.hp<2000&&eng.guns.mortar.cleared,'Mortar '+JSON.stringify(eng.guns))
assert.equal(eng.validNoBox,false);assert.equal(eng.reasonNoBox,'Нет коробок рядом');assert.equal(eng.structsNoBox,0)
assert.equal(eng.openAfterClose,false)
await garage()
await pick(0);await play()
const tank=await page.evaluate(()=>{
 const b=window.testBattle,me=b.me;b.cfg.sound=false;b.units=[me]
 const stack=b.crates.slice().sort((a,c)=>Math.hypot(a.x-me.p.x,a.z-me.p.z)-Math.hypot(c.x-me.p.x,c.z-me.p.z))[0]
 const before=stack.count
 me.p.x=stack.x;me.p.z=stack.z-14;me.yaw=0;b.drive(me,.016)
 b.openBuild();b.selectBuild(0);b.updateBuild(0)
 const valid=b.build.valid,reason=b.build.reason,near=b.nearBoxes(me.p.x,me.p.z+7.2)
 b.tryBuild();const sb=b.structures[0],after=stack.count,structs=b.structures.length,kind=sb&&sb.kind
 b.closeBuild()
 // tank is blocked by its own barricade
 const z0=me.p.z;b.keys={KeyW:true}
 for(let i=0;i<80;i++)b.drive(me,.05)
 b.keys={}
 const blockedZ=me.p.z
 // far from crates
 me.p.x=0;me.p.z=0;me.yaw=0;b.drive(me,.016)
 b.openBuild();b.selectBuild(0);b.updateBuild(0)
 const farValid=b.build.valid,farReason=b.build.reason
 b.tryBuild();b.closeBuild()
 return {valid,reason,near,before,after,structs,kind,z0,blockedZ,sbZ:sb&&sb.z,farValid,farReason,structsFar:b.structures.length}
})
console.log('TANK',tank)
assert.equal(tank.valid,true);assert.equal(tank.structs,1);assert.equal(tank.kind,'sandbags')
assert.equal(tank.before-tank.after,2);assert.ok(tank.near>=6)
assert.ok(tank.blockedZ>tank.z0+1&&tank.blockedZ<tank.sbZ-2.5,'barricade must block tank')
assert.equal(tank.farValid,false);assert.equal(tank.farReason,'Нет коробок рядом');assert.equal(tank.structsFar,1)
await garage()
await pick(18);assert.equal(await page.locator('#class').textContent(),'Вертолёт')
await play()
const heli=await page.evaluate(()=>{
 const b=window.testBattle,me=b.me,enemy=b.units[1];b.cfg.sound=false
 b.units=[me];b.keys={}
 const out={spec:me.spec.name,maxHp:me.maxHp}
 const y0=me.p.y
 b.openBuild();out.buildOpen=b.build.open;out.notice=document.querySelector('#notice').textContent
 b.keys.Space=true
 for(let i=0;i<30;i++)b.drive(me,.05)
 out.altUp=Math.round((me.p.y-y0)*10)/10;out.rotor=Math.round(me.rotorAngle)
 b.keys.Space=false;b.keys.KeyW=true
 const x0=me.p.x,z0=me.p.z
 for(let i=0;i<40;i++)b.drive(me,.05)
 out.moved=Math.round(Math.hypot(me.p.x-x0,me.p.z-z0)*10)/10;out.tilt=Math.round(me.tilt*100)/100
 b.keys.KeyW=false
 for(let i=0;i<40;i++)b.drive(me,.05)
 const yH=me.p.y
 for(let i=0;i<40;i++)b.drive(me,.05)
 out.hoverDrift=Math.round(Math.abs(me.p.y-yH)*100)/100
 enemy.team=1-me.team;enemy.hp=2000;enemy.protect=0;enemy.speed=0;enemy.timer=0
 const ex=me.p.x+Math.sin(me.yaw)*35,ez=me.p.z+Math.cos(me.yaw)*35
 enemy.p.set(ex,b.groundY(ex,ez),ez);enemy.yaw=me.yaw+Math.PI;enemy.mesh.visible=true
 b.units=[me,enemy]
 me.p.y=b.groundY(me.p.x,me.p.z)+12;me.vy=0;me.speed=0;me.protect=0
 b.firing=true;me.machine=0
 b.camera();b.pointer=b.screen(enemy.p.clone().setY(enemy.p.y+1.28))
 for(let i=0;i<80;i++){b.drive(me,.05);me.machine=Math.max(0,me.machine-.05);b.camera();b.pointer=b.screen(enemy.p.clone().setY(enemy.p.y+1.28));b.weapon(me,.05);b.fireStep(.05)}
 out.hpAfterFire=enemy.hp
 b.firing=false;b.keys.Space=true;me.machine=0;const hpS=enemy.hp
 for(let i=0;i<20;i++){b.drive(me,.05);me.machine=Math.max(0,me.machine-.05);b.weapon(me,.05);b.fireStep(.05)}
 out.spaceNoFire=enemy.hp===hpS;b.keys.Space=false
 // helicopters have no directional armor zones
 me.hp=me.maxHp;me.protect=0;me.p.set(0,b.groundY(0,0)+10,0);me.vy=0;me.speed=0;me.yaw=0
 enemy.team=1-me.team;enemy.p.set(0,b.groundY(0,30),30)
 b.impact(me.p.clone(),{u:enemy,dmg:100,mg:false,noBoom:true},me,null);const heliFront=me.maxHp-me.hp
 me.hp=me.maxHp;me.protect=0;enemy.p.set(0,b.groundY(0,-30),-30)
 b.impact(me.p.clone(),{u:enemy,dmg:100,mg:false,noBoom:true},me,null);const heliRear=me.maxHp-me.hp
 out.heliArmor=[heliFront,heliRear]
 // tank shoots back at hovering heli
 me.p.y=b.groundY(me.p.x,me.p.z)+22;me.vy=0;me.speed=0;me.hp=me.maxHp;out.heliHpBefore=me.hp;me.protect=0
 enemy.team=1-me.team;enemy.hp=2000;enemy.protect=0;enemy.timer=0;enemy.speed=0;enemy.aim=0
 enemy.p.set(me.p.x,b.groundY(me.p.x,me.p.z+45),me.p.z+45);enemy.yaw=Math.PI;enemy.target=me;enemy.mesh.visible=true
 b.units=[me,enemy]
 for(let i=0;i<220;i++){enemy.timer=Math.max(0,enemy.timer-.05);b.weapon(enemy,.05);b.fireStep(.05)}
 out.heliHpAfterTank=me.hp
 // AA gun shoots down at heli
 me.hp=me.maxHp;out.aaHpBefore=me.hp;me.protect=0;me.p.set(0,b.groundY(0,0)+25,0);me.vy=0;me.speed=0
 const def={key:'aa',name:'Зенитная пушка',cost:4,hp:280,r:1.5,h:2.2,gun:{dmg:26,interval:.4,range:185,speed:260,gravity:8,turn:2.2,spread:.014,muzzle:2.3,preferAir:true,blast:.45}}
 const aa=b.addStructure(def,0,b.groundY(0,30),30,0,1-me.team)
 b.units=[me]
 for(let i=0;i<200;i++){b.stepStructures(.05);b.fireStep(.05)}
 out.aaHp=me.hp;out.aaTarget=aa.target===me
 b.impact(aa.p.clone().setY(aa.p.y+1),{u:me,dmg:9999,mg:false,noBoom:false},null,aa)
 // capture altitude
 b.units=[me];const zone=b.zones[1];me.p.set(0,b.groundY(0,0)+30,0);me.vy=0;me.speed=0
 for(let i=0;i<40;i++)b.capture(.05)
 out.capHigh=zone.value
 me.p.set(0,b.groundY(0,0)+1,0)
 for(let i=0;i<40;i++)b.capture(.05)
 out.capLow=zone.value
 b.draw(.016);out.health=document.querySelector('#health').textContent
 // death & respawn
 me.protect=0
 b.impact(me.p.clone().setY(me.p.y+1),{u:enemy,dmg:9999,mg:false,noBoom:true},me,null)
 out.dead=me.hp<=0&&!me.mesh.visible&&!me.shadow.visible&&me.respawn>0
 out.respawn=me.respawn
 b.renderer.render=()=>{};b.draw=()=>{}
 for(let i=0;i<110;i++)b.frame(.05)
 out.respawned=me.hp===me.maxHp&&me.mesh.visible&&me.protect>0
 out.protectAfter=me.protect
 return out
})
console.log('HELI',heli)
assert.equal(heli.spec,'Ми-24');assert.equal(heli.maxHp,1050);assert.equal(heli.buildOpen,false);assert.ok(heli.notice.includes('вертолёт'))
assert.deepEqual(heli.heliArmor,[100,100])
assert.ok(heli.altUp>3,'takeoff');assert.ok(heli.rotor>10)
assert.ok(heli.moved>10,'moved');assert.ok(heli.tilt>0.05)
assert.ok(heli.hoverDrift<0.2,'hover drift')
assert.ok(heli.hpAfterFire<2000,'heli fire')
assert.equal(heli.spaceNoFire,true)
assert.ok(heli.heliHpAfterTank<heli.heliHpBefore,'tank must hit heli: '+heli.heliHpAfterTank)
assert.ok(heli.aaTarget===true&&heli.aaHp<heli.aaHpBefore,'AA must hit heli: '+heli.aaHp)
assert.equal(heli.capHigh,0);assert.ok(Math.abs(heli.capLow)>0.05,'low capture')
assert.ok(heli.health.includes('Высота'))
assert.equal(heli.dead,true);assert.equal(heli.respawn,3);assert.equal(heli.respawned,true)
assert.ok(heli.protectAfter>0&&heli.protectAfter<=6)
await garage()
await page.click('[data-act=settings]')
const diffOpts=await page.locator('[data-k=difficulty] option').allTextContents()
assert.deepEqual(diffOpts,['Легко','Средне','Сложно'])
assert.equal(await page.locator('[data-k=difficulty]').inputValue(),'1')
for(let v of ['0','2','1']){
 await page.selectOption('[data-k=difficulty]',v)
 const saved=await page.evaluate(()=>{try{return JSON.parse(localStorage.armoredPatrol1||'{}').difficulty}catch(e){return null}})
 if(saved!==null)assert.equal(saved,Number(v))
}
for(let [k,v] of [['range',800],['bots',3]])await page.locator('[data-k='+k+']').evaluate((el,val)=>{el.value=val;el.dispatchEvent(new Event('input',{bubbles:true}))},v)
await page.click('article .primary')
await page.click('[data-map="1"]')
await pick(0)
await play()
const start=await page.evaluate(()=>{const b=window.testBattle;return {notice:document.querySelector('#notice').textContent,diff:b.diff.name,summary:b.summary(),units:b.units.length}})
console.log('START',start)
assert.ok(start.notice.includes('Сложность: Средне'),'start notice '+start.notice)
assert.equal(start.diff,'Средне')
assert.ok(start.summary.includes('Сложность ИИ')&&start.summary.includes('Средне'))
assert.equal(start.units,6)
await page.keyboard.press('Escape')
const pause0=await page.locator('article').textContent()
assert.ok(pause0.includes('Сложность ИИ')&&pause0.includes('Средне'),'pause '+pause0)
await page.click('article [data-act=settings]')
await page.selectOption('[data-k=difficulty]','2')
await page.click('article .primary')
const pause2=await page.locator('article').textContent()
assert.ok(pause2.includes('Сложность ИИ')&&pause2.includes('Сложно'),'pause hard '+pause2)
await page.click('article [data-act=resume]')
const checks=await page.evaluate(()=>{
 const b=window.testBattle,me=b.me;b.cfg.sound=false
 const out={}
 b.cfg.difficulty=1
 const all=b.units.slice()
 const bots=all.filter(u=>!u.human&&u.team!==me.team)
 const ally=all.find(u=>!u.human&&u.team===me.team)
 out.counts={total:all.length,bots:bots.length,ally:!!ally}
 for(let s of [...b.structures])b.destroyStructure(s)
 b.cfg.difficulty=2;out.summaryHard=b.summary()
 b.cfg.difficulty=1;out.summaryNormal=b.summary()
 out.table={}
 for(let d of [0,1,2]){b.cfg.difficulty=d;const q=b.diff;out.table[d]={name:q.name,dmg:q.dmg,reload:q.reload,turret:q.turret,spread:q.spread,lead:q.lead,range:q.range,decide:q.decide.slice(),focus:q.focus===Infinity?'inf':q.focus,repair:q.repair,hp:q.hp,playerHp:q.playerHp,playerDmg:q.playerDmg}}
 out.hp={}
 b.units=[me]
 for(let d of [0,1,2]){b.cfg.difficulty=d;b.spawn(me);out.hp[d]={name:b.diff.name,hp:me.hp,maxHp:me.maxHp}}
 b.cfg.difficulty=0;b.spawn(me);b.draw(.016);out.hudEasy=document.querySelector('#health').textContent
 b.cfg.difficulty=1;b.spawn(me);b.draw(.016);out.hudNormal=document.querySelector('#health').textContent
 b.cfg.difficulty=2;b.spawn(me);b.draw(.016);out.hudHard=document.querySelector('#health').textContent
 b.cfg.difficulty=1;b.spawn(me)
 const en=bots[0],en2=bots[1]
 en.team=1-me.team;en2.team=1-me.team;en.yaw=0;en2.yaw=0
 en.p.set(0,b.groundY(0,0),0);en2.p.set(2,b.groundY(2,0),0)
 b.units=[me,en,en2]
 const hit=(dx,dz,dmg=100)=>{me.p.set(dx,b.groundY(dx,dz),dz);en.hp=1000;en.maxHp=1000;en.protect=0;b.texts=[];b.impact(en.p.clone(),{u:me,dmg,mg:false,noBoom:true},en,null);return {loss:1000-en.hp,text:b.texts[0]&&b.texts[0].txt}}
 out.armor={front:hit(0,30),side:hit(30,0),rear:hit(0,-30)}
 en.hp=1000;en.maxHp=1000;en.protect=0;en2.hp=1000;en2.maxHp=1000;en2.protect=0;en2.p.set(2,b.groundY(2,0),0)
 me.p.set(0,b.groundY(0,-30),-30);b.texts=[]
 b.impact(en.p.clone(),{u:me,dmg:100,mg:false,noBoom:true},en,null)
 out.splash={direct:1000-en.hp,splash:1000-en2.hp,texts:b.texts.map(t=>t.txt)}
 b.units=[me,en]
 const shoot=(dx,dz,dmg=100)=>{en.p.set(dx,b.groundY(dx,dz),dz);me.hp=me.maxHp;me.protect=0;b.hurt=null;b.impact(me.p.clone(),{u:en,dmg,mg:false,noBoom:true},me,null);return {loss:me.maxHp-me.hp,hurt:b.hurt&&{dir:b.hurt.dir,zone:b.hurt.zone,loss:b.hurt.loss}}}
 me.p.set(0,b.groundY(0,0),0);me.yaw=0
 out.hurt={front:shoot(0,30),left:shoot(30,0),right:shoot(-30,0),rear:shoot(0,-30)}
 b.draw(.016)
 b.cfg.difficulty=1;b.units=[me];b.spawn(me)
 me.hp=me.maxHp*.3;me.sinceHit=0
 for(let i=0;i<110;i++)b.upkeep(me,.05)
 out.regenWait={hp:me.hp,max:me.maxHp,since:me.sinceHit}
 for(let i=0;i<10;i++)b.upkeep(me,.05)
 const r0=me.hp
 for(let i=0;i<40;i++)b.upkeep(me,.05)
 out.regenGain=me.hp-r0
 me.hp=me.maxHp*.58;me.sinceHit=10
 for(let i=0;i<200;i++)b.upkeep(me,.05)
 out.regenCap=me.hp
 me.hp=me.maxHp*.3;me.sinceHit=10;b.draw(.016);out.hudRegen=document.querySelector('#health').textContent
 me.sinceHit=0;b.draw(.016);out.hudWait=document.querySelector('#health').textContent
 me.sinceHit=10;me.hp=me.maxHp*.5;me.protect=0;b.units=[me,en];en.p.set(0,0,30);en.team=1-me.team
 b.impact(me.p.clone(),{u:en,dmg:10,mg:false,noBoom:true},me,null);out.sinceAfterHit=me.sinceHit
 b.cfg.difficulty=1;b.units=[me];b.spawn(me);me.hp=100;me.repair=0;b.keys={}
 b.key({code:'KeyC',repeat:false},true)
 out.repair1={hp:me.hp,max:me.maxHp,repair:me.repair,notice:document.querySelector('#notice').textContent}
 b.key({code:'KeyC',repeat:false},true)
 out.repair2={hp:me.hp,notice:document.querySelector('#notice').textContent}
 me.repair=0;me.hp=me.maxHp-10;b.key({code:'KeyC',repeat:false},true);out.repairCap=me.hp
 b.keys={}
 b.cfg.difficulty=1;b.spawn(me);b.units=[me];out.spawnProtect=me.protect
 en.team=1-me.team;en.hp=100;en.protect=0;me.protect=0
 b.impact(me.p.clone(),{u:en,dmg:99999,mg:false,noBoom:true},me,null)
 out.dead={hp:me.hp,respawn:me.respawn,visible:me.mesh.visible}
 const rr=b.renderer.render,dr=b.draw;b.renderer.render=()=>{};b.draw=()=>{}
 for(let i=0;i<59;i++)b.frame(.05)
 out.stillDead=me.hp<=0
 let extra=0;while(me.hp<=0&&extra<4){b.frame(.05);extra++}
 out.extraFrames=extra
 out.respawned={hp:me.hp,max:me.maxHp,protect:me.protect,visible:me.mesh.visible,notice:document.querySelector('#notice').textContent}
 b.renderer.render=rr;b.draw=dr
 const [b1,b2,b3]=bots
 out.bot={}
 for(let d of [0,1,2]){
  b.cfg.difficulty=d
  b.units=[me,b1];b.spawn(me);b.spawn(b1)
  me.p.set(0,0,0);me.yaw=0;me.hp=me.maxHp;me.protect=0
  b1.p.set(0,0,30);b1.yaw=Math.PI;b1.protect=0;b1.timer=0;b1.machine=0;b1.target=me;b1.aim=Math.PI
  b.shots=[];b.weapon(b1,.016)
  const shot=b.shots[b.shots.length-1]
  const rec={dmg:shot&&shot.dmg,cycle:b1.cycle,specDmg:b1.spec.dmg,specReload:b1.spec.reload,maxHp:b1.maxHp,specHp:b1.spec.hp}
  me.hp=me.maxHp;me.protect=0;b.impact(me.p.clone(),{u:b1,dmg:shot.dmg,mg:false,noBoom:true},me,null)
  rec.loss=me.maxHp-me.hp
  for(const s of b.shots)b.group.remove(s.obj);b.shots=[]
  b.units=[me,b1];b.spawn(me);b.spawn(b1)
  me.p.set(0,0,-30);me.yaw=0;b1.p.set(0,0,0);b1.yaw=0;b1.target=me;b1.aim=0;b1.timer=5;b1.protect=0
  b.weapon(b1,1);rec.turn=Math.abs(b1.aim)
  b.units=[me,b1];b.spawn(me);b.spawn(b1)
  me.p.set(0,0,0);me.yaw=0;me.hp=me.maxHp;me.protect=0
  const rng=[[0,140,160],[1,200,220],[2,250,270]][d]
  b1.p.set(0,0,rng[1]);b1.yaw=0;b1.decision=0;b1.target=null;b.drive(b1,.016)
  rec.inRange=b1.target===me;rec.decide=b1.decision
  b1.p.set(0,0,rng[2]);b1.decision=0;b1.target=null;b.drive(b1,.016)
  rec.outRange=b1.target===me
  out.bot[d]=rec
 }
 out.repair={}
 for(let d of [0,1,2]){
  b.cfg.difficulty=d;b.spawn(b1);b1.hp=Math.round(b1.maxHp*.3);b1.repaired=false;b.upkeep(b1,.05)
  out.repair[d]={hp:b1.hp,max:b1.maxHp,repaired:b1.repaired}
 }
 b.cfg.difficulty=2;b.spawn(b1);b1.hp=Math.round(b1.maxHp*.3);b1.repaired=false;b.upkeep(b1,.05);const h1=b1.hp;b.upkeep(b1,.05)
 out.repairOnce=b1.hp===h1&&b1.repaired===true
 b.spawn(b1);out.repairReset=b1.repaired===false&&b1.hp===b1.maxHp
 out.focus={}
 for(let d of [0,1,2]){
  b.cfg.difficulty=d
  b.units=[me,b1,b2,b3,ally];b.spawn(me);b.spawn(b1);b.spawn(b2);b.spawn(b3);b.spawn(ally)
  me.p.set(0,0,0);me.yaw=0;me.hp=me.maxHp;me.protect=0
  ally.p.set(0,0,75);ally.yaw=0;ally.hp=ally.maxHp;ally.protect=0
  b1.p.set(0,0,30);b2.p.set(8,0,29);b3.p.set(-8,0,29)
  for(let u of [b1,b2,b3]){u.yaw=0;u.hp=u.maxHp;u.protect=0;u.target=null;u.decision=0}
  b.drive(b1,.016);b.drive(b2,.016);b.drive(b3,.016)
  out.focus[d]={me:[b1,b2,b3].filter(u=>u.target===me).length,ally:[b1,b2,b3].filter(u=>u.target===ally).length}
 }
 b.cfg.difficulty=0;b.units=[me,b1,b2];b.spawn(me);b.spawn(b1);b.spawn(b2)
 me.p.set(0,0,0);me.yaw=0;me.hp=me.maxHp;me.protect=0
 const st=b.addStructure({key:'sandbags',name:'Мешки с песком',cost:2,hp:400,w:4.6,d:1.7,h:1.55},0,b.groundY(0,35),35,0,me.team)
 b1.p.set(0,0,-30);b2.p.set(6,0,-30)
 for(let u of [b1,b2]){u.yaw=0;u.hp=u.maxHp;u.protect=0;u.target=null;u.decision=0}
 b.drive(b1,.016);b.drive(b2,.016)
 out.focusStruct={me:[b1,b2].filter(u=>u.target===me).length,struct:[b1,b2].filter(u=>u.target===st).length}
 b.destroyStructure(st)
 out.playerDmg={}
 b.units=[me,b1];b.cfg.range=800
 for(let d of [0,1,2]){
  b.cfg.difficulty=d;b.spawn(me);b.spawn(b1)
  me.p.set(0,0,0);me.yaw=0;me.hp=me.maxHp;me.protect=0;me.timer=0;me.machine=0;me.aim=0
  b1.p.set(0,0,30);b1.yaw=Math.PI;b1.hp=1000;b1.protect=0;b1.team=1-me.team
  b.camera();const target=b1.p.clone();target.y+=1.28;b.pointer=b.screen(target)
  b.high=false;b.mg=false;b.ammo=0;b.firing=true;b.shots=[]
  b.weapon(me,.016)
  const shot=b.shots[b.shots.length-1]
  out.playerDmg[d]=shot?shot.dmg:null
  for(const s of b.shots)b.group.remove(s.obj);b.shots=[]
 }
 b.firing=false;b.cfg.difficulty=1
 return out
})
console.log('CHECKS',JSON.stringify(checks))
assert.deepEqual(checks.counts,{total:6,bots:3,ally:true})
assert.ok(checks.summaryNormal.includes('Сложность ИИ')&&checks.summaryNormal.includes('Средне'))
assert.ok(checks.summaryHard.includes('Сложность ИИ')&&checks.summaryHard.includes('Сложно'))
const T=checks.table
assert.deepEqual([T[0].name,T[1].name,T[2].name],['Легко','Средне','Сложно'])
const expect=[
 {dmg:.5,reload:1.5,turret:1.1,spread:2,lead:.3,range:150,decide:[.8,1.4],focus:1,repair:false,hp:.9,playerHp:1.5,playerDmg:1.1},
 {dmg:.75,reload:1.25,turret:1.6,spread:1.3,lead:.7,range:210,decide:[.5,.9],focus:2,repair:false,hp:1,playerHp:1.25,playerDmg:1},
 {dmg:.95,reload:1.1,turret:2.2,spread:1,lead:1,range:260,decide:[.25,.5],focus:'inf',repair:true,hp:1.1,playerHp:1,playerDmg:1}
]
for(let d=0;d<3;d++)for(let k of Object.keys(expect[d]))assert.deepEqual(T[d][k],expect[d][k],'table '+d+' '+k)
assert.equal(checks.hp[0].maxHp,2175);assert.equal(checks.hp[1].maxHp,1813);assert.equal(checks.hp[2].maxHp,1450)
assert.equal(checks.hp[0].hp,2175);assert.equal(checks.hp[1].hp,1813);assert.equal(checks.hp[2].hp,1450)
assert.ok(checks.hudEasy.includes('2175 / 2175'),checks.hudEasy)
assert.ok(checks.hudNormal.includes('1813 / 1813'),checks.hudNormal)
assert.ok(checks.hudHard.includes('1450 / 1450'),checks.hudHard)
assert.deepEqual(checks.armor.front,{loss:75,text:'−75 · в лоб'})
assert.deepEqual(checks.armor.side,{loss:100,text:'−100 · в борт'})
assert.deepEqual(checks.armor.rear,{loss:125,text:'−125 · в корму'})
assert.equal(checks.splash.direct,125);assert.equal(checks.splash.splash,44)
assert.deepEqual(checks.splash.texts,['−125 · в корму','−44'])
assert.deepEqual(checks.hurt.front,{loss:75,hurt:{dir:'front',zone:'front',loss:75}})
assert.deepEqual(checks.hurt.left,{loss:100,hurt:{dir:'left',zone:'side',loss:100}})
assert.deepEqual(checks.hurt.right,{loss:100,hurt:{dir:'right',zone:'side',loss:100}})
assert.deepEqual(checks.hurt.rear,{loss:125,hurt:{dir:'rear',zone:'rear',loss:125}})
assert.ok(Math.abs(checks.regenWait.hp-checks.regenWait.max*.3)<1e-6)
assert.ok(checks.regenWait.since<6)
assert.ok(checks.regenGain>checks.regenWait.max*.048&&checks.regenGain<checks.regenWait.max*.052,'regen gain '+checks.regenGain)
assert.ok(Math.abs(checks.regenCap-checks.regenWait.max*.6)<1e-6,'regen cap '+checks.regenCap)
assert.ok(checks.hudRegen.includes('Регенерация +')&&checks.hudRegen.includes('до 1088'),checks.hudRegen)
assert.ok(checks.hudWait.includes('Регенерация через 6 с'),checks.hudWait)
assert.equal(checks.sinceAfterHit,0)
assert.equal(checks.repair1.hp,100+Math.round(.45*1813));assert.equal(checks.repair1.repair,22);assert.equal(checks.repair1.notice,'Ремонт выполнен')
assert.equal(checks.repair2.hp,checks.repair1.hp);assert.equal(checks.repair2.notice,'Ремонт через 22 с')
assert.equal(checks.repairCap,1813)
assert.equal(checks.spawnProtect,6);assert.equal(checks.dead.respawn,3);assert.equal(checks.stillDead,true)
assert.ok(checks.extraFrames>=1&&checks.extraFrames<=2,'respawn frames '+checks.extraFrames)
assert.equal(checks.respawned.hp,1813);assert.equal(checks.respawned.max,1813);assert.ok(checks.respawned.protect>5.9&&checks.respawned.protect<=6)
assert.equal(checks.respawned.visible,true);assert.ok(checks.respawned.notice.includes('защита 6 с'))
for(let d=0;d<3;d++){
 const q=checks.bot[d],e=expect[d]
 assert.ok(Math.abs(q.dmg-q.specDmg*e.dmg)<1e-6,'bot dmg '+d+' '+q.dmg)
 assert.ok(Math.abs(q.cycle-q.specReload*e.reload)<1e-6,'bot reload '+d+' '+q.cycle)
 assert.equal(q.maxHp,Math.round(q.specHp*e.hp),'bot hp '+d)
 assert.ok(Math.abs(q.turn-e.turret)<1e-6,'turret '+d+' '+q.turn)
 assert.ok(q.decide>=e.decide[0]-1e-9&&q.decide<=e.decide[1]+1e-9,'decide '+d+' '+q.decide)
 assert.equal(q.inRange,true,'inRange '+d);assert.equal(q.outRange,false,'outRange '+d)
}
assert.ok(checks.bot[0].loss<checks.bot[1].loss&&checks.bot[1].loss<checks.bot[2].loss,'bot loss ordering '+[0,1,2].map(d=>checks.bot[d].loss))
assert.ok(checks.bot[0].dmg<checks.bot[1].dmg&&checks.bot[1].dmg<checks.bot[2].dmg)
assert.equal(checks.repair[0].hp,Math.round(checks.repair[0].max*.3));assert.equal(checks.repair[0].repaired,false)
assert.equal(checks.repair[1].hp,Math.round(checks.repair[1].max*.3));assert.equal(checks.repair[1].repaired,false)
assert.ok(checks.repair[2].hp>checks.repair[2].max*.65&&checks.repair[2].repaired===true,'hard repair '+JSON.stringify(checks.repair[2]))
assert.equal(checks.repairOnce,true);assert.equal(checks.repairReset,true)
assert.deepEqual(checks.focus[0],{me:1,ally:2})
assert.deepEqual(checks.focus[1],{me:2,ally:1})
assert.deepEqual(checks.focus[2],{me:3,ally:0})
assert.deepEqual(checks.focusStruct,{me:1,struct:1})
assert.ok(Math.abs(checks.playerDmg[0]-340*1.1)<1e-6,'easy player dmg '+checks.playerDmg[0])
assert.equal(checks.playerDmg[1],340);assert.equal(checks.playerDmg[2],340)
console.log('DIFFICULTY & SURVIVABILITY CHECKS PASSED')
console.log('ALL CHECKS PASSED')
}finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
