import * as T from 'three'
import {tanks,types,tank,vec,clamp,sin,cos,PI,max,min} from './models.js'
import {world,maps} from './world.js'
import {Battle,difficultyNames,difficultyIndex} from './battle.js'
import {LiveBattle} from './live.js'
import {Network} from './network.js'
import {rankIcon,finishRound,record} from './career.js'
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)]
const cfg={map:0,quality:2,range:540,volume:44,sound:true,sens:100,bots:8,fps:false,side:0,index:0,arc:true,difficulty:1,priority:true}
try{Object.assign(cfg,JSON.parse(localStorage.armoredPatrol1||localStorage.ironRidge1))}catch{}
cfg.difficulty=difficultyIndex(cfg)
function save(){try{localStorage.armoredPatrol1=JSON.stringify(cfg)}catch{}}
const renderer=new T.WebGLRenderer({canvas:$('#view'),antialias:true,alpha:true,powerPreference:'high-performance'})
renderer.shadowMap.type=T.PCFSoftShadowMap
const menu=world(true),camera=new T.PerspectiveCamera(36,1,.1,1800)
let battle=null,paused=false,model,rot=-.85,drag=null,thumbs=[],shown=0,mode='',anim=0
function releaseBattle(){
 battle?.dispose();battle=null;$('#garage').hidden=false;$('#hud').hidden=true
}
const network=new Network(cfg,{
 room:()=>{releaseBattle();dialog('room')},
 start:options=>{
 releaseBattle()
 battle=new LiveBattle(renderer,options,network)
 $('#garage').hidden=true;$('#hud').hidden=false;size();dialog('')
 },
 battle:()=>battle,
 end:()=>dialog('end'),
 exit:()=>act('garage'),
 error:()=>{releaseBattle();dialog('network')}
})
const icons={
 hp:'M12 2 3 6v6q0 6 9 10 9-4 9-10V6z M12 6v11',
 dmg:'M4 20 2 14l8-8 9-3 2 2-3 9-8 8zM10 6l8 8M4 12l8 8',
 speed:'M3 18A10 10 0 1 1 21 18M12 15l5-6M11 16h2M4 12h2M12 5v2',
 reload:'M20 10a8 8 0 1 0-2 8M20 4v6h-6M12 8v5l-3 2',
 flag:'M5 22V3m0 1C11 0 13 8 21 4v11c-8 4-10-4-16 0',
 sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',
 mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m-6 0 6-6',
 full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 settings:'M9 5l1-3h4l1 3 2 1 3-.4 2 3.5-2 2v2l2 2-2 3.5-3-.5-2 1-1 3h-4l-1-3-2-1-3 .5-2-3.5 2-2v-2l-2-2 2-3.5L7 6zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2.3q-2 1-2 3M12 17v.3',
 mouse:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0zM12 6v4',
 0:'M3 12l9-7 9 7-9 7z',1:'M3 13l9-7 9 7-9 7zM3 8l9-7 9 7',
 2:'M3 16l9-6 9 6-9 6zM3 11l9-6 9 6M3 6l9-5 9 5',3:'M4 8l8-6 8 6v9l-8 5-8-5zM12 6v12M8 12h8',
 4:'M2 4h20M12 4v3M6 12c0-3 2-5 5-5h4c3 0 4 2 5 4l4-2v3l-4 2H6zM7 18h9M9 15v3M14 15v3',
 5:'M3 17h2l1-5h8l2 4h4v4h-2M5 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0M14 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0M13 12l5-8 3 2-1 4',
 box:'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8'
}
function svg(key){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="'+(key==='flag'?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[key]+'"/></svg>'}
function soundIcon(){$('[data-act=sound]').innerHTML=svg(cfg.sound?'sound':'mute')}
for(let el of $$('nav button'))el.innerHTML=svg(el.dataset.act)
soundIcon()
for(let el of $$('.teams button'))el.innerHTML=svg('flag')+el.innerHTML
$('#rotateHint').innerHTML=svg('mouse')+'Перетащите, чтобы повернуть машину'
const N=tanks.length
$('footer .caption b').textContent=N
rankIcon()
function mapPicker(){
 const art=[
 '<path d="M1 22 10 5l5 8 4-6 10 15H1Z"/><path d="m6 13 4 2 3-4m3 6 4-2 2 1"/>',
 '<path d="M2 23V9h8V2h10v11h7v10H2ZM10 9v14m10-10v10M6 13v2m0 3v1m8-13h2m-2 5h2m-2 5h2m7 1v2"/>',
 '<path d="M10 1 4 11h3l-5 8h16l-5-8h3L10 1ZM10 19v5m7-12 5-7 4 8h-2l4 7h-9m3 0v4"/>'
 ]
 $('#maps').innerHTML=maps.map((m,i)=>`<button data-map="${i}" aria-pressed="${cfg.map===i}" title="${m.name} · 1040 × 1040 м"><svg viewBox="0 0 30 26" stroke-width="1.8" stroke-linejoin="round" fill="none" stroke="currentColor">${art[i]}</svg>${m.name}</button>`).join('')
}
mapPicker()
function previews(){
 let s=new T.Scene(),c=new T.OrthographicCamera(-5.65,5.65,2.95,-2.95,.1,100),light=new T.DirectionalLight(0xffefd6,3)
 light.position.set(-4,8,2);s.add(light,new T.HemisphereLight(0xffffff,0xeeeeff,1.9))
 c.position.set(13,5.7,7.8);c.lookAt(0,1.5,.55)
 renderer.setSize(400,208,false)
 for(let a of tanks){let obj=tank(a,0);s.add(obj);renderer.render(s,c);thumbs.push(renderer.domElement.toDataURL());s.remove(obj)}
}
function size(){
 renderer.setPixelRatio(min(devicePixelRatio,1.5)*[.64,.86,1,1.15][cfg.quality])
 renderer.setSize(innerWidth,innerHeight,false)
 renderer.shadowMap.enabled=cfg.quality>0
 camera.aspect=innerWidth/innerHeight
 camera.fov=2*Math.atan(max(.32,.54/camera.aspect))*180/PI
 camera.updateProjectionMatrix();camera.setViewOffset(innerWidth,innerHeight,-innerWidth*.14,innerHeight*.05,innerWidth,innerHeight)
 battle?.resize()
}
function cardCount(){return matchMedia('(max-aspect-ratio:1.43)').matches?4:6}
function pageCount(n){return Math.ceil(N/n)}
function cards(){
 const n=cardCount(),pages=pageCount(n)
 shown=clamp(shown,0,max(0,(pages-1)*n))
 const end=min(shown+n,N)
 $('#cards').innerHTML=tanks.slice(shown,end).map(a=>`<button data-index="${a.id}" class="${a.id===cfg.index?'selected':''}"><img draggable="false" src="${thumbs[a.id]}">${svg(a.type)}<span>${a.name}</span></button>`).join('')
 $('#counter').textContent=String(shown+1).padStart(2,'0')+' – '+String(end).padStart(2,'0')+' / '+N
}
function choose(index){
 cfg.index=(index+N)%N;let a=tanks[cfg.index]
 if(model)menu.scene.remove(model)
 model=tank(a,cfg.side);model.userData.distance=a.type===4?20.5+max(0,a.l-9.4)*1.3:14.85+max(0,a.l-6.7)*1.25;menu.scene.add(model)
 $('#class').innerHTML=svg(a.type)+types[a.type];$('h1').textContent=a.name
 $('h1').style.fontSize='calc(var(--unit) * '+min(5.1,39/a.name.length)+')'
 const stat=(icon,name,value,u,f)=>`<div class="stat">${svg(icon)}${name}<b>${value} <span>${u}</span></b></div><div class="bar"><i style="width:${clamp(f,0,1)*100}%"></i></div>`
 const rapid=a.type===4||a.mgOnly,dps=Math.round(a.dmg/a.reload)
 let specs=stat('hp','Прочность',a.hp,'ед.',a.hp/2160)
  +stat('dmg',rapid?'Урон в секунду':'Урон',rapid?dps:a.dmg,rapid?'ед./с':'ед.',rapid?dps/110:a.dmg/570)
  +stat('speed','Скорость',a.speed,'км/ч',a.speed/(a.type===4?200:91))
  +stat('reload',rapid?'Темп очереди':'Перезарядка',a.reload.toFixed(rapid?2:1).replace('.',','),'с',rapid?1-a.reload/2:1-a.reload/8)
 if(a.crates)specs+=stat('box','Запас коробок',a.crates,'шт.',a.crates/14)
 $('#specs').innerHTML=specs
 $$('.teams button').forEach((el,i)=>el.classList.toggle('on',i===cfg.side))
 const n=cardCount()
 if(cfg.index<shown||cfg.index>=shown+n)shown=Math.floor(cfg.index/n)*n
 cards();save()
}
function page(dir){const n=cardCount(),pages=pageCount(n);shown=((Math.floor(shown/n)+dir+pages)%pages)*n;cards()}
$('#prev').onclick=()=>page(-1)
$('#next').onclick=()=>page(1)
$('#cards').onwheel=e=>{if(Math.abs(e.deltaY)>5)$(e.deltaY>0?'#next':'#prev').click()}
$('#spin').onpointerdown=e=>{drag=e.clientX;$('#spin').setPointerCapture(e.pointerId)}
$('#spin').onpointermove=e=>{if(drag!==null){rot+=(e.clientX-drag)*.009;drag=e.clientX}}
$('#spin').onlostpointercapture=()=>drag=null
const btn=(a,s,hot=false)=>`<button data-act="${a}" class="${hot?'primary':''}">${s}</button>`
function dialog(name){
 paused=!!name;mode=name;$('#dialog').hidden=!name
 document.body.classList.toggle('playing',!!battle&&!paused)
 battle?.clearKeys()
 if(!name)return
 let content='',title=''
 if(name==='career'){title='Послужной список';content=record()+btn('close','В ангар',true)}else if(name==='network'||name==='room'){
 title=name==='network'?'Сетевая игра':'Комната'
 content=name==='network'?network.page():network.lobby()
 }else if(name==='settings'){
 title='Настройки'
 let slider=(label,k,lo,hi,step,u)=>`<label>${label}<input type="range" data-k="${k}" min="${lo}" max="${hi}" step="${step}" value="${cfg[k]}"><output data-u="${u}">${cfg[k]} ${u}</output></label>`
 let select=(label,k,opts)=>`<label>${label}<select data-k="${k}">${opts.map((a,i)=>'<option value="'+i+'" '+(cfg[k]===i?'selected':'')+'>'+a+'</option>').join('')}</select></label>`
 let check=(label,k)=>`<label>${label}<input type="checkbox" data-k="${k}" ${cfg[k]?'checked':''}></label>`
 content=select('Графика','quality',['Низкая','Средняя','Высокая','Ультра'])+(network.active?'':select('Сложность ИИ','difficulty',difficultyNames))+(!battle?check('Менять точку с двойными очками','priority'):'')+slider('Дальность прорисовки','range',120,1200,20,'м')+slider('Громкость','volume',0,100,1,'%')+check('Звук','sound')+slider('Вращение камеры','sens',30,200,5,'%')+check('Показывать траекторию','arc')+check('Счётчик FPS','fps')+(!battle?slider('Машин в команде','bots',3,11,1,''):'')+btn('close','Готово',true)
 }else if(name==='help'){
 title='Управление'
 content='<p>Удерживайте точки A, B и C. В режиме «Приоритет» одна точка приносит двойные очки и меняется каждые 75 секунд. Нажмите R, чтобы позвать союзников к прицелу. Обычная точка даёт 1 очко в секунду, уничтожение врага даёт ещё 5. Побеждает команда, набравшая 500 очков или ведущая через 8 минут.</p>'+
 [['Движение и поворот корпуса','W A S D'],['Наведение и огонь','Мышь · ЛКМ'],['Вращать камеру','Зажать ПКМ'],['Масштаб и вид сверху','Колесо'],['Прицел / обычный вид','Q'],['Сброс камеры','F'],['Настильный / навесной огонь','G / T'],['Пулемёт / пушка','B'],['Обычный / быстрый / дальний','1 / 2 / 3'],['Ремонт (+45%, 22 с) / выйти из застревания','C / X'],['Открыть или закрыть люк','P'],['Вертолёт: вперёд/назад · вверх/вниз','W / S · Пробел / Shift'],['Вертолёт: поворот','A / D'],['Постройки: меню · выбор · построить','E · 1–6 · ЛКМ'],['Отмена постройки','E или ПКМ'],['Метка для команды','R'],['Развернуть карту','Зажать M'],['Таблица боя / пауза','Tab / Esc']].map(([a,b])=>'<div class="help">'+a+'<kbd>'+b+'</kbd></div>').join('')+'<p>Сложность ИИ выбирается в настройках ангара рядом с графикой: «Легко», «Средне» или «Сложно». На «Легко» боты стреляют реже и слабее, видят ближе и не атакуют вас все сразу; на «Сложно» они точнее, дальше видят, чинятся при повреждении и бьют сильнее.</p>'+'<p>Броня: прямое попадание в лоб наносит меньше урона, в борт — обычный, в корму — больше (у вертолётов зон нет). После 6 секунд без урона прочность восстанавливается до 60%; ремонт C добавляет 45% и перезаряжается 22 секунды; после возрождения через 3 секунды действует защита 6 секунд.</p>'+'<p>Строить можно только с наземной машины рядом с ящиками с припасами или с инженерной машиной БРЭМ-1: у неё свой запас коробок. Вертолёт строить не может.</p>'+btn('close','Понятно',true)
 }else if(name==='pause'){
 title=network.active?'Бой продолжается':'Пауза';content='<p>Сложность ИИ: <b>'+difficultyNames[difficultyIndex(battle.cfg)]+'</b></p>'+btn('resume','Продолжить',true)+btn('settings','Настройки')+btn('help','Управление')+btn('full','Полный экран')+btn('garage',network.links?'Закрыть комнату для всех':network.active?'Выйти из боя':'Завершить бой')
 }else if(name==='end'){
 title=battle.result();content=finishRound(battle)+battle.summary()+(network.active?btn('return','Вернуться в комнату',true):btn('play','Новый бой',true))+btn('garage','В ангар')
 }
 $('article').innerHTML='<h2>'+title+(name==='end'?'':'<button class="close" data-act="close">×</button>')+'</h2>'+content
 $('article').scrollTop=0
 if(name==='network'||name==='room')network.bind()
}
$('article').oninput=e=>{
 let el=e.target,k=el.dataset.k;if(!k)return
 cfg[k]=el.type==='checkbox'?el.checked:Number(el.value)
 if(el.type==='range')el.nextElementSibling.textContent=el.value+' '+el.nextElementSibling.dataset.u
 if(battle?.net)battle.cfg[k]=cfg[k]
 if(k==='quality'||k==='range')size()
 soundIcon();save()
}
function act(a){
 switch(a){
 case 'play':battle?.dispose();battle=new Battle(renderer,cfg,()=>dialog('end'));$('#garage').hidden=true;$('#hud').hidden=false;size();dialog('');break
 case 'garage':network.close();releaseBattle();dialog('');size();break
 case 'return':network.send({type:'return'});break
 case 'close':if(mode==='room'||mode==='network')network.close();dialog(!battle||mode==='pause'?'':'pause');break
 case 'resume':dialog('');break
 case 'sound':cfg.sound=!cfg.sound;soundIcon();save();break
 case 'full':(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});break
 default:dialog(a)
 }}
document.addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el)return
 if(el.dataset.map!==undefined){cfg.map=+el.dataset.map;mapPicker();save()}
 if(el.dataset.index!==undefined)choose(+el.dataset.index)
 if(el.dataset.side!==undefined){cfg.side=Number(el.dataset.side);choose(cfg.index)}
 if(el.dataset.act)act(el.dataset.act)
})
window.addEventListener('keydown',e=>{
 if(e.code==='Escape'&&!e.repeat&&mode!=='end'){if(battle&&!paused&&battle.cancelBuild())return;if(paused)act('close');else if(battle)dialog('pause');return}
 if(paused)return
 if(!battle){
 if(e.code==='ArrowRight'||e.code==='ArrowLeft')choose(cfg.index+(e.code==='ArrowRight'?1:-1))
 }else battle.key(e,true)
})
window.addEventListener('keyup',e=>{if(battle&&!paused)battle.key(e,false)})
window.onblur=()=>{if(battle&&!paused)dialog('pause')}
window.oncontextmenu=e=>e.preventDefault()
window.addEventListener('resize',()=>{size();cards()})
for(let name of ['pointermove','pointerdown','pointerup','wheel'])window.addEventListener(name,e=>{if(battle&&!paused)battle.mouse(e)})
let last=performance.now(),frames=0,stamp=last
function frame(t){
 let dt=clamp((t-last)/1000,.001,.1);last=t
 if(!battle){
 model.rotation.y=rot
 if(model.userData.rotor)model.userData.rotor.rotation.y+=dt*10
 if(model.userData.tailRotor)model.userData.tailRotor.rotation.x+=dt*16
 camera.position.set(0,3.43,model.userData.distance||14.8);camera.lookAt(0,1.28,0)
 menu.follow(vec(),camera);renderer.render(menu.scene,camera)
 }else if(!paused||network.phase==='playing')battle.frame(dt)
 frames++
 if(t>stamp+500){$('#fps').textContent=cfg.fps?Math.round(frames*1000/(t-stamp))+' FPS':'';stamp=t;frames=0}
 requestAnimationFrame(frame)
}
previews();choose(cfg.index);size();frame(performance.now())
if(/^https?:$/.test(location.protocol)&&location.hash.length>1)dialog('network')
