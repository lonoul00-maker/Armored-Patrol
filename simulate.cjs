const {chromium}=require("playwright-core"),fs=require("fs"),assert=require('node:assert')
const {execFileSync}=require("child_process")
execFileSync("node_modules/@esbuild/win32-x64/esbuild.exe",["src/main.js","--bundle","--outfile=work/dev.js"])
let app=fs.readFileSync('work/dev.js','utf8').replace('battle = new Battle(', 'battle = window.testBattle = new Battle(')
let html=fs.readFileSync('src/index.html','utf8').replace('/*STYLE*/',()=>fs.readFileSync('src/style.css','utf8')).replace('/*JS*/',()=>app)
;(async()=>{
let browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
let page=await browser.newPage({viewport:{width:1366,height:768}})
page.on('pageerror',err=>console.log(err))
await page.setContent(html)
for(let map of [1,2,0]){
await page.click('[data-map="'+map+'"]')
await page.click('[data-act=play]')
const trace=await page.evaluate(()=>{
 let b=window.testBattle
 let render=b.renderer.render.bind(b.renderer),draw=b.draw.bind(b)
 b.renderer.render=()=>{};b.draw=()=>{};b.cfg.sound=false
 b.keys.KeyW=true;b.firing=true
 let items=[]
 for(let i=0;i<10000;i++){
 b.frame(.05)
 if(i===405)b.keys.KeyW=false
 if([55,220,500,1300,3000,5000].includes(i)){
 items.push([i,b.scores.slice(),b.units.map(u=>[Math.round(u.p.x),Math.round(u.p.z),u.hp,u.kills])])}
 if(i===500){render(b.scene,b.cam);draw(.05);window.pic=b.renderer.domElement.toDataURL()}
 if(b.time>=480||Math.max(...b.scores)>=500)break
 }
 return {items,time:b.time,result:b.result(),scores:b.scores,damage:b.units.reduce((n,u)=>n+u.damage,0),kills:b.units.reduce((n,u)=>n+u.kills,0)}
})
console.log('Map',map,trace.result,trace.kills,trace.scores,'positions at 25s',JSON.stringify(trace.items[2]?.[2]))
fs.writeFileSync('work/combat.png',Buffer.from((await page.evaluate(()=>window.pic)).split(',')[1],'base64'))
assert(trace.kills>0&&trace.damage>0&&Math.max(...trace.scores)>0)
await page.screenshot({path:'work/end.png'})
await page.click('article [data-act=play]',{timeout:3000})
assert(await page.locator('#hud').isVisible())
await page.keyboard.press('Escape');await page.click('[data-act=garage]')
}
}finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
