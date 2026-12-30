const games=[
['SCP Warfare Tycoon','Base building','Big Bruh Games',4109781891,'11581747218','7.8M',[0],'Players build a secret facility, protect their income and raid rival bases. Every purchase shifts the balance between expanding the base and defending it.','I led production, designed game systems and created assets for the original title.'],
['Zombie War Tycoon','Survival','Game It Simple',8427171981,'124305168603529','8.97M',[1,2,0],'Players turn a small outpost into a fortified base, unlocking vehicles and weapons to fight zombies and other players.','I led production and worked on game design and assets. I coordinated feature assignments and tracked progress toward launch. I also coordinated planning and delivery of a sponsored update with Medal.tv.'],
['SCP Defense Tycoon','Base defense','Big Bruh Games',5910231212,'17275755958','9.65M',[0,1,2,3],'The sequel adds another threat inside the base. Players have to contain dangerous creatures while protecting their facilities from rival teams.','I led production and contributed to asset creation and game design on the sequel.','SCP Warfare Tycoon 2'],
['SCP: Devolved Classic','Roleplay','Independent',1569785058,'4720397302','13.67M',[0,3,1,2],'A multiplayer roleplaying game that turns a containment facility into a space for improvised comedy. The game earned more than 150,000 favorites.','I built the original game independently, handling programming, art and design. I continued maintaining it and releasing updates for several years.'],
['Build a Legendary Army','Idle defense','Game It Simple',10771983917,'107217226470210','22K',[1,0,2],'Players recruit fantasy units, upgrade their army and defend a kingdom against waves of invaders. The army keeps fighting while its owner is offline.','I worked on unit design, game balance and the look of the kingdom.','Build a Kingdom Army'],
['Slopstrike FPS','First-person shooter','Game It Simple',10012548254,'116553357467889','62K',[0,1],'A fast-paced multiplayer shooter with team battles, free-for-all matches and an arsenal of unlockable weapons.','I worked on the progression system, weapon rewards and pricing for cosmetic items.','Aura Shot'],
['Meme Defense Tycoon','Base defense','Big Bruh Games',8381244809,'131326656878417','1.35M',[0,3,1,2],'Players build up their income and unlock an arsenal to defend their base against waves of internet memes.',''],
['Huss Corners','Party game','Game It Simple',10769909769,'90829302811118','13K',[0,1],'A multiplayer take on Four Corners. Players scramble to choose a corner before the round resolves.',''],
['The SCP Games','Survival challenges','Devolved Games',3170421357,'8265450187','23K',[0],'A series of survival challenges in an SCP facility, with rounds ranging from Red Light, Green Light to team battles.',''],
['Rate the Ugliest Avatar','Social voting','Devolved Games',3273813529,'8594367345','105K',[0,1,2],'A reverse fashion contest where players bring their most outrageous avatars and vote on each other’s creations.','','Rate the Ugliest Character']
]
const $=s=>document.querySelector(s),img=(g,n=0)=>'t'+g[3]+'_'+g[6][n]+'.png'
function press(el){for(const b of el.parentElement.children)if(b.tagName==='BUTTON')b.setAttribute('aria-pressed',b===el)}
let current=0
function show(i){
const g=games[i],dlg=$('dialog')
$('#title').textContent=g[0]
$('#type').textContent=g[1]+' · '+g[5]+' visits'
$('#role').textContent=g[2]+(g[9]?' · Also known as '+g[9]:'')
$('#description').textContent=g[7]
$('#contribution').textContent=g[8]
$('#play').href='https://www.roblox.com/games/'+g[4]
$('#cover').src=img(g);$('#cover').alt=g[0]+' game artwork'
$('#thumbs').replaceChildren()
if(g[6].length>1)g[6].forEach((_,j)=>{
const b=document.createElement('button');b.innerHTML='<img alt="Show image '+(j+1)+'" src="'+img(g,j)+'">'
b.setAttribute('aria-pressed',j===0);b.onclick=()=>{$('#cover').src=img(g,j);press(b)};$('#thumbs').append(b)})
dlg.showModal();sync();dlg.scrollTop=0
}
$('.close').onclick=()=>$('dialog').close()
$('dialog').onclick=e=>{if(e.target===$('dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}}
$('#feature').onclick=()=>show(current)

const picks=[1,3,2,0],stories=[
'I led production on the original tycoon and designed systems for building, defending and raiding facilities.',
'I led production on this survival game and worked with Medal.tv on a sponsored update.',
'I led production on the sequel and helped design how players contain threats inside their bases.',
'I built this roleplaying game solo, from the first lines of code to the art, and maintained it for several years.'
]

const section=$('#games'),toggle=$('#toggle'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
let paused=reduce.matches,hover=false,inView=true,keyboard=false,progress,shine
function sync(){
 const stop=paused||hover||keyboard||!inView||document.hidden||$('dialog').open
 if(progress && progress.playState!=='finished')stop?progress.pause():progress.play()
 toggle.innerHTML=paused?'<svg viewBox="0 0 20 20"><path d="M5 2L18 10 5 18Z"/></svg>':'<svg viewBox="0 0 20 20"><path d="M4 3h4v14H4zM12 3h4v14h-4z"/></svg>'
 toggle.title=paused?'Play slideshow':'Pause slideshow'
 toggle.setAttribute('aria-label',toggle.title)
 $('.info [aria-live]').setAttribute('aria-live',stop?'polite':'off')
}
const ease='cubic-bezier(.22,.75,.22,1)'
let tweens=[]
function transition(from,to,direction){
 const outgoing=$('#art .on'),incoming=$('#art').children[picks.indexOf(to)]
 const wasVisible=outgoing && getComputedStyle(outgoing).transform
 tweens.forEach(a=>a.cancel())
 tweens=[]
 outgoing?.classList.remove('on')
 incoming.classList.add('on')
 if(!outgoing||reduce.matches)return
 const dx=direction*6
 tweens.push(outgoing.animate([
  {opacity:1,transform:wasVisible},
  {opacity:0,transform:'translateX('+(-dx)+'%) scale(1.13)'}
 ],{duration:650,easing:ease}))
 tweens.push(incoming.animate([
  {opacity:0,transform:'translateX('+dx+'%) scale(1.13)'},
  {opacity:1,transform:'translateX(0) scale(1.035)',offset:.72},
  {opacity:1,transform:'translateX(0) scale(1)'}
 ],{duration:840,easing:ease}))
 const active=$('#rail').children[picks.indexOf(to)]
 const previous=$('#rail').children[picks.indexOf(from)]
 const rail=active.parentElement
 rail.style.position='relative'
 section.style.position='relative'
 const delta=previous.offsetLeft-active.offsetLeft
 if(delta && active.offsetTop===previous.offsetTop){
  const marker=document.createElement('span')
  marker.setAttribute('aria-hidden','true')
  marker.style.cssText='position:absolute;inset:0;pointer-events:none;border-radius:8px;border:1px solid #ebcc8b'

  Object.assign(marker.style,{left:active.offsetLeft+'px',top:active.offsetTop+'px',width:active.offsetWidth+'px',height:active.offsetHeight+'px'})
  marker.style.top=rail.offsetTop+active.offsetTop+'px';marker.style.left=rail.offsetLeft+active.offsetLeft+'px';section.append(marker)
  const glide=marker.animate([{transform:'translateX('+delta+'px)'},{transform:'translateX(0)'}],{duration:450,easing:ease})
  glide.onfinish=glide.oncancel=()=>marker.remove()
  tweens.push(glide)
 }
}
function restart(direction){
 if(progress){progress.onfinish=null;progress.cancel()}
 const meter=$('#rail [aria-pressed=true] i')
 progress=meter.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:6000,fill:'both'})
 progress.onfinish=()=>move(1)
 sync()
 if(reduce.matches)return
 shine?.cancel()
 shine=$('#shine').animate([{transform:'translateX(-100%)'},{transform:'translateX(100%)'}],{duration:1650,easing:'ease-out'})
 for(const el of [$('#studio'),$('#name'),$('#brief'),$('.info .actions')]){
 el.getAnimations().forEach(a=>a.cancel())
 el.animate([{opacity:.1,transform:'translateX('+direction*18+'px)'},{opacity:1,transform:'translateY(0)'}],{duration:470,easing:ease,delay:el.id==='studio'?0:el.id==='name'?45:95,fill:'backwards'})
 }
}
toggle.onclick=()=>{paused=!paused;if(!paused){hover=false;keyboard=false}sync()}
section.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=true;sync()}}
section.onpointerleave=()=>{hover=false;sync()}
section.onfocusin=e=>{keyboard=e.target.matches(':focus-visible')&&e.target!==toggle;sync()}
section.onfocusout=()=>{keyboard=false;sync()}
document.addEventListener('visibilitychange',sync)
$('dialog').addEventListener('close',sync)
reduce.onchange=()=>{paused=reduce.matches;sync()}
new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;sync()},{threshold:0}).observe(section)
$('#prev').onclick=()=>move(-1)
$('#next').onclick=()=>move(1)
function choose(i,direction=Math.sign(picks.indexOf(i)-picks.indexOf(current))){
 if(i===current && $('#art .on'))return
 transition(current,i,direction)
 current=i
 const g=games[i]
 $('#studio').textContent=g[2]+'  /  '+g[5]+' visits'
 $('#name').textContent=g[0]
 $('#brief').textContent=stories[i]
 $('#launch').href='https://www.roblox.com/games/'+g[4]
 press($('#rail').children[picks.indexOf(i)])
 restart(direction)
}
games.slice(4).forEach((g,i)=>{
 const b=document.createElement('button')
 b.innerHTML='<img alt="" src="'+img(g)+'" loading="lazy"><span>'+g[0]+'<small>'+g[5]+' visits</small></span>'
 {b.onclick=()=>show(i+4);$('#grid').append(b)}
})
picks.forEach(i=>{
 const g=games[i],b=document.createElement('button'),a=new Image()
 a.alt='';a.src=img(g);$('#art').append(a)
 b.innerHTML='<img alt="" src="'+img(g)+'"><span>'+g[0]+'<small>'+g[5]+' visits</small></span>'
 b.insertAdjacentHTML('beforeend','<i aria-hidden="true"></i>');b.onclick=()=>choose(i);$('#rail').append(b)
})
choose(1)
function move(d,focus){const k=(picks.indexOf(current)+d+4)%4;choose(picks[k],d);if(focus)$('#rail').children[k].focus()}
$('#rail').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1,true)}}
let start
$('.stage').ontouchstart=e=>start=e.touches[0]
$('.stage').ontouchend=e=>{if(!start)return;const t=e.changedTouches[0],dx=start.clientX-t.clientX;if(Math.abs(dx)>Math.max(44,Math.abs(start.clientY-t.clientY)))move(Math.sign(dx));start=null}
$('#sponsor').onclick=()=>show(1)
$('#more').onclick=()=>{$('#grid').hidden=!$('#grid').hidden;$('#more').setAttribute('aria-expanded',!$('#grid').hidden)}
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText('miggs.aldanese@gmail.com');$('#copy').textContent='Copied!'}catch{const r=document.createRange();r.selectNodeContents($('#contact .actions a'));getSelection().removeAllRanges();getSelection().addRange(r);$('#copy').textContent='Email selected'}setTimeout(()=>$('#copy').textContent='Copy email',2200)}



if(!reduce.matches){
 const numbers=[...document.querySelectorAll('.stats dd')].map(el=>[el,parseInt(el.textContent),el.textContent.replace(/^\d+/,'')])
 const begin=performance.now()
 function count(now){const t=Math.min(1,Math.max(0,(now-begin)/850));numbers.forEach(([el,v,s])=>el.textContent=Math.round(v*(1-(1-t)**3))+s);if(t<1)requestAnimationFrame(count)}
 requestAnimationFrame(count)
}



const phaseList = document.querySelector('.phases')
const phases = [...phaseList.querySelectorAll('[role=tab]')]
function selectPhase(index) {
 if(phases[index].getAttribute('aria-selected')==='true')return
 phases.forEach((tab,n)=>{
  tab.tabIndex=n===index?0:-1
  tab.setAttribute('aria-selected',n===index)
  document.getElementById(tab.getAttribute('aria-controls')).hidden=n!==index
 })
 phaseList.style.setProperty('--progress',index*20+'%')
}
phases.forEach((tab,index)=>{
 tab.addEventListener('click',()=>selectPhase(index))
 tab.addEventListener('pointerenter',event=>{
  if(event.pointerType==='mouse' && !phaseList.contains(document.activeElement))selectPhase(index)
 })
 tab.addEventListener('keydown',event=>{
  const next={ArrowRight:(index+1)%5,ArrowLeft:(index+4)%5,Home:0,End:4}[event.key]
  if(typeof next!=='number')return
  event.preventDefault()
  selectPhase(next)
  phases[next].focus()
 })
})
