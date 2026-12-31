import {tanks} from './models.js'
import {maps} from './world.js'
const $=q=>document.querySelector(q)
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))
function address(str){
 let u=new URL(/^\w+:\/\//.test(str)?str:'http://'+str)
 if(!['http:','https:','ws:','wss:'].includes(u.protocol)||!u.hostname||u.username||u.password||u.pathname!=='/'||u.search)throw Error('Нужна полная ссылка комнаты')
 if(!u.hash)throw Error('Добавьте код комнаты после #')
 u.protocol=['wss:','https:'].includes(u.protocol)?'wss:':'ws:'
 let code=decodeURIComponent(u.hash.slice(1));u.hash='';u.pathname='/play'
 return {url:u.href,code}
}
export class Network{
 constructor(cfg,callbacks){
 this.cfg=cfg;this.ui=callbacks;this.phase='offline';this.invite=''
 try{this.name=localStorage.apName}catch{}
 this.name||='Танкист '+(100+Math.floor(Math.random()*900))
 if(location.protocol.startsWith('http'))this.invite=location.origin+'/'+location.hash
 }
 get active(){return this.phase!=='offline'}
 get connected(){return this.sock?.readyState===WebSocket.OPEN}
 send(data){if(this.connected&&this.sock.bufferedAmount<48000)this.sock.send(JSON.stringify(data))}
 status(text){
 this.message=text
 let el=$('#netStatus');if(el)el.textContent=text
 }
 page(){
 let local=!!window.lan,linked=this.invite&&this.invite.includes('#')
 let mode=this.cfg.priority?'Приоритет ×2':'Захват'
 return `<div class="net">
 <label>Позывной<input id="nickname" maxlength="18" value="${esc(this.name)}" autocomplete="off"></label>
 <div class="netInfo"><b>${esc(tanks[this.cfg.index].name)}</b><span>${this.cfg.side?'Красные':'Синие'} · ${maps[this.cfg.map].name}</span></div>
 ${local?`<button id="hostLan" class="primary">Создать комнату в локальной сети</button>
 <small>${this.cfg.bots} на ${this.cfg.bots} · ${mode} · Свободные места займут боты</small>
 <div class="divider">или присоединитесь</div>`:''}
 <label class="address">Ссылка комнаты<input id="invite" type="text" placeholder="http://192.168.1.10:8787/#код" value="${esc(linked?this.invite:'')}" spellcheck="false" autocomplete="off"></label>
 <button id="joinRoom" class="${local?'':'primary'}">Подключиться</button>
 <small>Подходит для локальной сети и интернета. Вставьте всю ссылку вместе с кодом.${local?'':' Создать комнату можно в EXE или на отдельном сервере.'}</small>
 <p id="netStatus">${esc(this.message||'')}</p></div>`
 }
 lobby(){
 const {players,host,options}=this.room,me=players.find(p=>p.id===this.id)
 let side=i=>`<div class="squad s${i}"><strong>${i?'Красные':'Синие'}</strong>${players.filter(p=>p.team===i).map(p=>`<div>${p.id===host?'★ ':''}${esc(p.name)}${p.id===this.id?' (вы)':''}<small>${esc(tanks[p.index]?.name)}</small></div>`).join('')}</div>`
 return `<div class="net">
 <div class="netInfo"><b>${maps[options.map].name}</b><span>${options.priority?'Приоритет ×2':'Захват'} · ${options.bots} на ${options.bots}</span></div>
 ${host===this.id?'<div class="inline"><select id="roomMap" aria-label="Карта">'+maps.map((v,i)=>'<option value="'+i+'" '+(i===options.map?'selected':'')+'>'+v.name+'</option>').join('')+'</select><select id="roomMode" aria-label="Режим"><option value="1">Приоритет ×2</option><option value="0" '+(!options.priority?'selected':'')+'>Захват</option></select></div>':''}
 <div class="address">Пригласить друзей<div class="inline"><input id="share" readonly value="${esc(this.share||this.invite)}"><button id="copyLink">Копировать</button></div></div>
 ${this.links?.length>2?'<label>Адрес сети<select id="iface">'+this.links.slice(0,-1).map(l=>'<option '+(l===this.share?'selected':'')+'>'+esc(l)+'</option>').join('')+'</select></label>':''}
 <div class="squads">${side(0)}${side(1)}</div>
 <label>Команда<select id="switchTeam"><option value="0">Синие</option><option value="1" ${me.team?'selected':''}>Красные</option></select></label>
 <label>Техника<select id="switchVehicle">${tanks.map(t=>'<option value="'+t.id+'" '+(t.id===me.index?'selected':'')+'>'+esc(t.name)+'</option>').join('')}</select></label>
 <small>${players.length} из ${options.bots*2} · Остальные места займут боты. Можно играть вместе против ИИ или друг против друга.</small>
 <p id="netStatus"></p>${this.id===host?'<button class="primary" id="startRoom">Начать бой</button>':'<p>Ждём старта от командира комнаты…</p>'}
 <button id="leaveRoom">${this.links?'Закрыть комнату':'Покинуть комнату'}</button></div>`
 }
 bind(){
 if($('#joinRoom')){
 $('#joinRoom').onclick=()=>this.connect(false)
 $('#hostLan')?.addEventListener('click',()=>this.connect(true))
 $('#invite').onkeydown=e=>{if(e.key==='Enter')this.connect(false)}
 }else if($('#leaveRoom')){
 $('#share').onclick=e=>e.target.select()
 $('#copyLink').onclick=async()=>{
 const input=$('#share')
 try{await navigator.clipboard.writeText(input.value);this.status('Ссылка скопирована')}
 catch{input.select();this.status('Нажмите Ctrl+C для копирования')}
 }
 if($('#iface'))$('#iface').onchange=e=>{$('#share').value=this.share=e.target.value}
 $('#switchTeam').onchange=$('#switchVehicle').onchange=()=>this.send({type:'switch',team:+$('#switchTeam').value,index:+$('#switchVehicle').value})
 if($('#roomMap'))$('#roomMap').onchange=$('#roomMode').onchange=()=>this.send({type:'map',map:+$('#roomMap').value,priority:!!+$('#roomMode').value})
 $('#startRoom')?.addEventListener('click',()=>this.send({type:'start'}))
 $('#leaveRoom').onclick=()=>this.ui.exit()
 }
 }
 async connect(local){
 if(this.active)return
 this.name=$('#nickname').value.trim()
 if(!this.name)return this.status('Укажите позывной')
 try{localStorage.apName=this.name}catch{}
 this.phase='joining';this.status('Подключение…')
 try{
 if(local){
 let info=await window.lan.create()
 if(this.phase!=='joining'){window.lan.stop();return}
 if(info.error)throw Error(info.error)
 this.links=info.links;this.share=info.links[0];this.invite=info.links.at(-1)
 }else this.invite=$('#invite').value.trim()
 this.endpoint=address(this.invite)
 this.open(false)
 }catch(err){this.fail(err.message)}
 }
 open(retry){
 let sock=this.sock=new WebSocket(this.endpoint.url)
 const deadline=setTimeout(()=>{if(sock.readyState===0)sock.close()},7500)
 sock.onopen=()=>{
 clearTimeout(deadline)
 const {side,index,map,bots,difficulty,priority}=this.cfg
 this.send({type:'join',version:1,name:this.name,token:retry?this.token:null,team:side,index,options:{map,bots,difficulty,priority},code:this.endpoint.code})
 }
 sock.onmessage=e=>{
 if(this.sock!==sock)return
 let m=JSON.parse(e.data)
 switch(m.type){
 case 'welcome':
 this.id=m.id;this.token=m.token;this.attempt=0
 clearInterval(this.interval)
 this.interval=setInterval(()=>this.send({type:'ping',at:Date.now()}),2000)
 break
 case 'pong':if(this.phase==='playing')$('#latency').textContent='СЕТЬ  ·  '+Math.max(0,Date.now()-m.at)+' мс';break
 case 'lobby':this.phase='room';this.room=m;this.ui.room();break
 case 'warning':this.status(m.text);break
 case 'error':this.fail(m.text);break
 case 'begin':
 this.phase='playing';this.roster=m.roster;$('#latency').textContent='СЕТЬ'
 this.ui.start({...this.cfg,...m.options,side:m.roster.find(p=>p.id===this.id).team})
 break
 case 'state':this.ui.battle()?.receive(m);break
 case 'left':this.ui.battle()?.notice('Игрок покинул матч');break
 case 'end':this.phase='ended';this.ui.end();break
 }
 }
 sock.onclose=()=>{
 clearTimeout(deadline)
 if(this.sock!==sock)return
 if(this.phase==='playing'&&this.attempt++<5){
 $('#latency').textContent='Восстанавливаем соединение…'
 this.ui.battle()?.clearKeys()
 this.reconnect=setTimeout(()=>this.open(true),1300);return
 }
 this.fail('Нет соединения. Проверьте ссылку и доступность сервера.')
 }
 }
 fail(text){
 this.close();this.message=text;this.ui.error()
 }
 close(){
 clearTimeout(this.reconnect);clearInterval(this.interval)
 this.send({type:'leave'})
 this.sock?.close();this.sock=null
 if(this.links){window.lan?.stop();this.invite=''}
 this.share=null;this.links=null;this.phase='offline';this.room=null;this.message=''
 $('#latency').textContent=''
 }
}
