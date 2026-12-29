/* HouseRoam B: optional camera-aware guide. No network or telemetry. */
(()=>{
 const get=id=>document.getElementById(id)
 const view=get('view'),room=get('where'),help=get('about')
 if(!view||!room||!help||get('rtGuide')||document.querySelector('[data-no-guide]'))return
 const memo='houseroam.guide.v1'
 let seen=false
 try{seen=localStorage.getItem(memo)==='1'}catch{}
 let step=seen||new URLSearchParams(location.search).has('control')?-1:0,origin=null
 const holder=document.createElement('aside')
 holder.id='rtGuide';holder.hidden=true
 holder.innerHTML='<div aria-live="polite"><small></small><strong></strong><span></span></div><div><button type="button" class="skip"></button><button type="button" class="next"></button></div>'
 document.body.append(holder)
 const el=s=>holder.querySelector(s), replay=document.createElement('button')
 replay.type='button';replay.id='rtReplay'
 help.append(replay)
 const zh=[['先看看四周','用手指或鼠标拖动画面。'],['往前走一小步','推左下摇杆，或用 WASD、点击地面。'],['试试找卧室','点左上角房间名，选择一间卧室。']]
 const en=[['Look around','Drag the scene with a finger or mouse.'],['Take a step','Move with the stick, WASD or a tap on the floor.'],['Find a bedroom','Choose a bedroom from the top-left list.']]
 const draw=()=>{
  const isEn=document.documentElement.lang.toLowerCase().startsWith('en')||/^(中|中文|ZH)$/i.test(get('lang')?.textContent.trim()||'')
  replay.textContent=isEn?'Replay guide':'重看新手引导'
  const load=get('loading')
  const blocked=!window.tour||(load&&!load.hidden&&!load.classList.contains('done'))||help.open||document.body.dataset.mode!=='walk'||['film','restore','choices','places','editBar'].some(k=>get(k)&&!get(k).hidden&&get(k).getClientRects().length)||document.querySelector('dialog[open]')
  holder.hidden=step<0||!!blocked
  if(blocked)origin=null
  if(holder.hidden)return
  let [a,b]=(isEn?en:zh)[step]
  el('small').textContent=(isEn?'GUIDE  ':'快速入门  ')+(step+1)+' / 3'
  el('strong').textContent=a;el('span').textContent=b
  el('.skip').textContent=isEn?'Skip':'跳过';el('.next').textContent=step===2?(isEn?'Done':'知道了'):(isEn?'Next':'下一步')
 }
 const end=()=>{step=-1;origin=null;try{localStorage.setItem(memo,'1')}catch{}draw()}
 const next=()=>{origin=null;if(step===2)end();else if(step>=0){step++;draw()}}
 el('.skip').onclick=end;el('.next').onclick=next
 replay.onclick=()=>{step=0;origin=null;if(help.open)help.close();draw()}
 for(let ev of ['click','pointerdown','pointerup','keydown','keyup','touchstart','touchend'])holder.addEventListener(ev,e=>e.stopPropagation())

 // Confirm motion from the actual camera. Opening the room list never completes a task.
 setInterval(()=>{
  const tour=window.tour
  if(step<0||holder.hidden||!tour)return
  const p=tour.pos
  if(!origin){origin={...p};return}
  if(step===0&&Math.hypot(p.yaw-origin.yaw,p.pitch-origin.pitch)>.10)next()
  else if(step===1&&Math.hypot(p.x-origin.x,p.d-origin.d)>.16)next()
  else if(step===2&&['study','master'].includes(tour.room))end()
 },150)
 const observer=new MutationObserver(draw)
 for(let node of [get('loading'),document.documentElement,document.body,room,help,get('hrMenu'),...['choices','film','editBar','places','restore'].map(get)])if(node)observer.observe(node,{attributes:true,attributeFilter:['class','open','hidden','aria-expanded','data-mode','lang']})
 const watch=draw
 new MutationObserver(watch).observe(document.body,{childList:true});if(get('lang'))new MutationObserver(draw).observe(get('lang'),{childList:true,characterData:true,subtree:true});watch();window.addEventListener('load',watch,{once:true})
 document.addEventListener('click',()=>queueMicrotask(watch),true)
})()
