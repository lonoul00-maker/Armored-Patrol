const {chromium,_electron}=require('playwright-core')
const {spawn}=require('child_process'),path=require('path'),assert=require('node:assert/strict')
const tls=process.argv.includes('tls')
const desktop=process.argv.includes('desktop')
;(async()=>{
let server,app,browser,link,host,guest,errors=[]
try{
 if(!desktop){
 server=spawn(process.execPath,['dist/ArmoredPatrolServer.cjs'],{env:{...process.env,...(tls?{AP_CERT:'work/test-network.crt',AP_KEY:'work/test-network.key'}:{}),PORT:'0',HOST:'127.0.0.1'},stdio:['ignore','pipe','pipe']})
 server.stderr.on('data',d=>console.log(d.toString().slice(-1100)))
 link=await new Promise(r=>server.stdout.once('data',v=>r(v.toString().trim().split('\n').at(-1))))
 }
 browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding']})
 if(desktop){
 app=await _electron.launch({executablePath:path.resolve('work/patrol/ArmoredPatrol.exe'),args:['--user-data-dir='+path.resolve('work/testprofile')]})
 host=await app.firstWindow()
 }else{
 host=await browser.newPage({ignoreHTTPSErrors:tls,viewport:{width:1366,height:768}})
 await host.goto(require('url').pathToFileURL(path.resolve('dist/ArmoredPatrol.html')).href)
 }
 guest=await browser.newPage({ignoreHTTPSErrors:tls,viewport:{width:1280,height:720}})
 for(let p of [host,guest]){
 p.setDefaultTimeout(15000)
 p.on('pageerror',e=>{errors.push(e.message);console.log('ERROR',e.message)})
 p.on('console',e=>{if(e.type()==='error')console.log(e.text().slice(-200))})
 }
 if(tls)assert(link.startsWith('https://'))
 const shot=(page,name)=>page.screenshot({path:'work/'+(desktop?'win':'web')+name+'.png'})
 await host.click('[data-act=network]');await host.fill('#nickname','Броня');await shot(host,'connect')
 if(desktop){await host.click('#hostLan');await host.waitForSelector('#share');link=await host.inputValue('#share');console.log('LAN link generated');}
 else{await host.fill('#invite',link);await host.click('#joinRoom')}
 await host.waitForSelector('#startRoom')
 await host.selectOption('#switchVehicle','17')
 await guest.goto(link);await guest.fill('#nickname','Ястреб');await guest.click('#joinRoom')
 await guest.selectOption('#switchTeam','1')
 await guest.waitForSelector('.s1:has-text("Ястреб")')
 await guest.selectOption('#switchVehicle','18')
 await host.waitForSelector('.s1:has-text("Ми-24")')
 await shot(host,'lobby')
 await host.click('#startRoom')
 await host.waitForSelector('#health:has-text("БРЭМ")')
 await guest.waitForSelector('#health:has-text("Ми-24")')
 await host.keyboard.press('Escape')
 await host.keyboard.press('Escape').catch(()=>{})
 if(await host.locator('#dialog').isVisible())await host.click('[data-act=resume]')
 await host.keyboard.press('e');await host.keyboard.press('3')
 await host.mouse.click(520,319)
 await guest.keyboard.down('Space');await guest.keyboard.down('w')
 await guest.mouse.move(640,245);await guest.mouse.down()
 await guest.waitForTimeout(1700)
 await guest.mouse.up();await guest.keyboard.up('Space');await guest.keyboard.up('w')
 await guest.keyboard.press('r')
 await shot(guest,'live')
 await shot(host,'fort')
 console.log('connected',await host.locator('#health').textContent(),await guest.locator('#health').textContent())
 await guest.keyboard.down('Tab')
 await guest.waitForSelector('#scores:has-text("Броня")')
 await guest.keyboard.up('Tab')
 assert(!(await guest.locator('#health').innerText()).includes('Высота 0 м'))
 assert((await host.locator('#health').innerText()).includes('11'))
 assert.equal(errors.length,0)
 console.log('PASS shared roster, engineering, helicopter, scoreboard')
}finally{
 for(let p of [host,guest])if(p)console.log(await p.locator('#error,#netStatus').allTextContents().catch(()=>[]))
 await browser?.close();await app?.close();server?.kill()
}
})().catch(err=>{console.error(err.message.slice(-500));process.exitCode=1})
