import {trusted,convert} from './scene.js'
const $=id=>document.getElementById(id)
const context=window.parent.hrScope||{"id":"tour1","revision":"18-5","edition":"public"}
const scope={houseId:context.id,revision:context.revision,objectId:'deskChair',source:'derived',accessScope:context.edition}
const key=window.parent.hrKeys?.session||['hr.solo',context.edition,context.id,context.revision,'state'].join('.')
const B=!!$('about'), variant=B?'b':'a'
const api=()=>B?window.hrB:window.hrA
const pose=()=>B?{x:tour.pos.x,z:-tour.pos.d,yaw:tour.pos.yaw,pitch:tour.pos.pitch}:hrA.pose()
let fit=null
window.hrConvert=(from,p,vector=false)=>fit&&convert(fit,from,p,vector)
// Report the horizontal screen-up or view direction in the common B frame.
window.hrBearing=()=>{
 if(!api())return
 if(B){
   const {mode,pos,atlas}=tour
   return {mode,yaw:mode==='doll'?-atlas.controls.angle:pos.yaw}
 }
 if(!fit)return
 const {mode,yaw}=api().orientation()
 return {mode,yaw:yaw-fit.angle}
}
window.hrTurn=(yaw,pitch=0)=>{
 if(!api()||![yaw,pitch].every(Number.isFinite)||(!B&&!fit))return false
 if(B)return api().aim(yaw,pitch)
 const p=pose()
 p.yaw=yaw+fit.angle;p.pitch=Math.max(-1.46,Math.min(1.46,pitch))
 return api().camera(p)
}
window.hrHandoff=(other,from)=>{
 if(!fit||!api()||!other||from===variant)return false
 const dest=convert(fit,from,other.pose())
 const [x,z,turn=0]=other.chair(),[a,b]=api().chair()
 const v=convert(fit,from,{x,z},true)
 const local=B?api():other
 const keep=local.chair()[2]||local.objects().some(o=>o.id==='deskChair'&&o.hidden)
 const moved=!turn&&!keep&&Math.hypot(a-v.x,b-v.z)>.007
 const shift=!moved||api().move(v.x,v.z)
 return {camera:api().camera(dest),shift,kept:!!keep}
}
function show(msg){
 const box=$('hrStatus')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'hrStatus',role:'status'}))
 box.hidden=false;box.textContent=msg
 clearTimeout(show.timer);show.timer=setTimeout(()=>box.hidden=true,4500)
}
const tr=(cn,en)=>document.documentElement.lang.startsWith('en')?en:cn
function switchView(){
 if(parent!==window&&parent.hrSeamless){
   $('hrMenu')?.close()
   parent.postMessage({kind:'hrSwitch',next:B?'a':'b'},location.origin)
   return
 }
 const next=B?'a':'b'
 if(fit&&api()){
  const [x,z,turn=0]=api().chair()
  const state={...scope,variant,status:'simulated',verifiedAt:new Date().toISOString(),pose:pose(),x,z,turn,edited:api().edited()}
  try{sessionStorage.setItem(key,JSON.stringify(state))}catch{location.href='../'+next+'/?fresh';return}
 }
 location.href='../'+next+'/?switch'
}
function resume(){
 let state
 try{state=JSON.parse(sessionStorage.getItem(key));sessionStorage.removeItem(key)}catch{}
 const fallback=()=>show(tr('未能安全对齐，已保留此视图的独立位置。','Alignment unavailable. Using this view’s own position.'))
 if(!fit||!state||state.variant===(B?'b':'a')||!Object.entries(scope).every(([k,v])=>state[k]===v)||Date.now()-Date.parse(state.verifiedAt)>90000)return fallback()
 try{
  const p=convert(fit,state.variant,state.pose)
  const v=convert(fit,state.variant,state,true)
  if(!api().camera(p))return fallback()
  if(state.turn)return show(tr('镜头已切换。椅子旋转仅在漫游中保留。','Chair rotation stays in Tour only.'))
  const moved=Math.hypot(v.x,v.z)>.002, [dx,dz,turn]=api().chair()
  if(B&&(turn||api().objects().some(o=>o.id==='deskChair'&&o.hidden)))return show(tr('镜头已对齐。保留漫游中的旋转与隐藏状态。','View matched. Tour retains rotation and visibility.'))
  if((!B||Math.hypot(dx-v.x,dz-v.z)>.007)&&(moved||Math.hypot(dx,dz)>.002||turn)&&!api().move(v.x,v.z))return show(tr('已对齐镜头，椅子目标位置受阻，保留此端布置。','Camera aligned. Chair move blocked.'))
  if(B&&tour.editor.enabled&&!tour.editor.count)$('edit').click()
  if(state.edited>Number(moved))show(tr('已同步镜头和书桌椅。其他家具仅保留在各自视图。','Other furniture stays in each view.'))
  else show(moved?tr('已带入书桌椅 · 模拟布置','Desk chair synced · simulated layout'):tr('已切换到相近视角','Matched viewpoint'))
 }catch{fallback()}
}
function focus(target){
 if(B)tour.go('study')
 else hrA.go()
 const p=pose()
 const [x,z]=target==='window'||!api().target?fit.window[variant]:api().target()
 p.yaw=Math.atan2(x-p.x,p.z-z);p.pitch=target==='window'?-.035:-.40
 api().camera(p)
 if(target!=='window'){
  if($('notice'))$('notice').hidden=true
  const ok=target==='reset'?api().move(0,0):api().move(0,-.25)
  if(B&&tour.editor.enabled&&!tour.editor.count)$('edit').click()
  show(ok?(target==='reset'?tr('书桌椅已复位','Chair restored'):tr('书桌椅拉出约 25 厘米 · 模拟布置','Chair pulled out · simulated')):tr('空间不足，已保留原位','No space, position kept'))
 }
}
export function controls(t){
 $('hrSwitch').onclick=switchView
 $('hrShared').innerHTML=fit&&api()?`<details><summary>${t('同一间卧室 · 跨视图试摆','Bedroom · shared layout')}</summary>
 <small>${t('两种视图可带入相近镜头和书桌椅平移。其他家具、旋转各自保留。实景显示原貌。','Approximate camera and chair translation carry over. Other edits stay in each view. Real mode shows the original.')}</small>
 <div class="r"><button data-focus="pull">${t('拉出椅子','Pull chair')}</button><button data-focus="reset">${t('椅子复位','Restore')}</button></div></details>`:`<small>${t('视图独立打开，未同步位置。','Independent views.')}</small>`
 for(const b of $('hrShared').querySelectorAll('button'))b.onclick=()=>{$('hrMenu').close();focus(b.dataset.focus)}
}
async function start(){
 try{
  const data={"angle":-0.00010054301744169844,"scale":1.008923357130582,"offset":[0.7012339366256739,6.39303173378682],"rms":0.010686050705107055,"check":0.07518811734055711}
  if(trusted(data))fit=data
 }catch{}
 if(location.search==='?switch'||location.search==='?fresh'){
  history.replaceState(null,'',location.pathname)
  for(let i=0;i<300&&!api();i++)await new Promise(r=>setTimeout(r,100))
  if(api())resume()
 }
}
start()
