const medals=[
 ['Дебют','Выиграть первый бой',r=>r.wins,1],
 ['Знаменосец','Участвовать в захвате 5 точек',r=>r.captures,5],
 ['Плечом к плечу','Помочь уничтожить 8 машин',r=>r.assists,8],
 ['Фортификатор','Возвести 10 построек',r=>r.built,10],
 ['Гроза брони','Уничтожить 25 машин',r=>r.kills,25],
 ['Небесный патруль','Победить на вертолёте',r=>r.air,1],
 ['На всех фронтах','Победить на каждой карте',r=>new Set(r.maps).size,3],
 ['Экипаж','Победить в сетевом бою с другим игроком',r=>r.online,1]
]
const ranks=['Новобранец','Рядовой','Ефрейтор','Сержант','Старшина','Лейтенант','Капитан','Майор','Полковник']
const totals={xp:0,rounds:0,wins:0,kills:0,built:0,assists:0,captures:0,air:0,online:0,maps:[]}
try{
 let saved=JSON.parse(localStorage.apCareer1)
 for(let key in totals)if(Number.isSafeInteger(saved?.[key])&&key!=='maps')totals[key]=saved[key]
 if(Array.isArray(saved?.maps))totals.maps=saved.maps.filter(i=>[0,1,2].includes(i))
}catch{}
function level(){return Math.min(ranks.length-1,Math.floor(Math.sqrt(totals.xp/150)))}
export function rankIcon(){
 const el=document.querySelector('[data-act=career]')
 el.innerHTML='<svg viewBox="0 0 28 30" width="25" height="27" fill="none" stroke="#ffac61" stroke-width="2"><path d="M4 3h7l4 7m9-7h-7l-4 7M4 3l6 10m14-10-6 10"/><circle cx="14" cy="19" r="8"/><path fill="#ffac61" d="m14 15 1 3 3 .2-2.4 1.8.8 3-2.4-1.6-2.5 1.6.9-3-2.4-1.8 3-.2z"/></svg><span>'+ranks[level()]+'</span>'
}
export function finishRound(b){
 if(b.report)return b.report
 const won=b.result()==='Победа',me=b.me,old=level()
 const before=medals.map(([, ,read])=>read(totals))
 const xp=35+(won?65:0)+me.captures*30+me.assists*12+me.kills*20+me.built*8+Math.floor(me.damage/120)
 totals.xp+=xp;totals.rounds++
 for(let k of ['kills','assists','captures','built'])totals[k]+=me[k]
 if(won){
 totals.wins++
 if(me.spec.type===4)totals.air++
 if(b.net?.roster.filter(p=>p.id).length>1)totals.online++
 if(!totals.maps.includes(b.cfg.map))totals.maps.push(b.cfg.map)
 }
 const badges=medals.filter(([, ,read,n],i)=>before[i]<n&&read(totals)>=n).map(([name])=>name)
 if(level()>old)badges.unshift('Новое звание · '+ranks[level()])
 try{localStorage.apCareer1=JSON.stringify(totals)}catch{}
 rankIcon()
 b.report='<div class="reward"><strong>+'+xp+' опыта</strong><span>'+ranks[level()]+'</span></div>'+badges.map(s=>'<div class="ribbon">★ '+s+'</div>').join('')
 return b.report
}
export function record(){
 const n=level(),goal=150*(n+1)**2,floor=150*n*n
 return '<div class="reward"><strong>'+ranks[n]+'</strong>'+totals.xp+' опыта</div>'+
 (n<ranks.length-1?'<div class="bar"><i style="width:'+100*(totals.xp-floor)/(goal-floor)+'%"></i></div><small>До звания «'+ranks[n+1]+'» ещё '+(goal-totals.xp)+' опыта</small>':'')+
 '<p>Завершено боёв '+totals.rounds+' · Побед '+totals.wins+'</p>'+
 medals.map(([name,task,read,n])=>{
 let v=Math.min(n,read(totals))
 return '<div class="medal '+(v===n?'earned':'')+'"><b>★</b><div>'+name+'<small>'+task+'</small></div><span>'+v+' / '+n+'</span></div>'
 }).join('')+'<p>Прогресс сохраняется на этом устройстве. Звания и медали не меняют характеристики техники.</p>'
}
