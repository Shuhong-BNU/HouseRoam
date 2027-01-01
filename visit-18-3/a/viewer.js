import {controls} from './bridge.js?v=40b42a27ca27'
import {brand} from './brand.js'
const $=id=>document.getElementById(id)
const B=!!$('about'), help=$(B?'info':'guide'), open=document.createElement('button')
const menu=document.createElement('dialog')
menu.id='hrMenu'
menu.setAttribute('aria-label',brand.title)
document.body.append(menu)
open.id='hrOpen'
function language(){
 open.textContent=en()?'Menu':brand.zh
 open.setAttribute('aria-label',en()?'Tour menu':'屋里见菜单')
}

help.before(open)
help.hidden=true
document.title=brand.title
new MutationObserver(()=>{if(document.title!==brand.title)document.title=brand.title}).observe(document.querySelector('title'),{childList:true})
const en=()=>document.documentElement.lang.startsWith('en')||/^(中|中文|ZH)$/i.test($('lang').textContent.trim())
const t=(cn,eng)=>en()?eng:cn
language()
new MutationObserver(language).observe($('lang'),{childList:true,subtree:true,characterData:true})
new MutationObserver(language).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
let draft='',score=0,keep=0,omit=0
const feature=(id,title)=>{const choices=[t('漫游','Tour'),t('视频对照','Video'),t('试摆','Layout'),t('高清实景','HD view'),t('新手引导','Guide'),t('都没有','None')];return `<select id="${id}" aria-label="${title}"><option value="">${title}</option>${choices.map(v=>'<option>'+v+'</option>').join('')}</select>`}
open.onclick=()=>{
 if(!$(B?'places':'roomPanel').hidden)$(B?'where':'roomBtn').click()
 if(!$('film').hidden)$('closeFilm').click()
 menu.innerHTML=`<div class="r"><b>${brand.title}</b><button id="hrClose" aria-label="${t('关闭','Close')}">×</button></div>
 <small>${t('实拍重建','Public tour')}　/　${B?t('漫游 · 实拍投影','Tour · projected footage'):t('高清实景 · 可分层加载','Real view · progressive HD')}</small>
 <div class="r"><button class="primary" id="hrSwitch">${B?t('切换高清实景','HD view'):t('返回漫游','Walkthrough')}</button><a target="_top" href="../../">${t('房源','Homes')}</a></div>
 <div class="r"><button id="hrHelp">${t('操作帮助','Help')}</button>${B?'<button id="hrAgain">'+brand.guide[+en()]+'</button>':''}</div>
 <div id="hrShared"></div>
 <details><summary>${t('看房信息','Tour information')}</summary>
 <p>${t('手机走拍重建。房间尺寸、窗外背景与家具位置为近似值，请结合视频核对。布置使用模拟几何，切回实景可看原貌。','Reconstructed from phone footage. Check approximate dimensions, views and furniture against video. Layout edits use simulated geometry. Real mode shows the original.')}</p></details>
 <details id="hrFeedback"><summary>${t('试用反馈','Feedback')}</summary>
 <small>${t('只导出到本机，不自动发送。请勿填写姓名、地址或口令。','Saved only on this device. Omit names, addresses and passwords.')}</small>
 <select aria-label="${t('使用感受','Experience')}" id="hrScore"><option value="">${t('能自己找到卧室吗？','Could you find the bedroom?')}</option><option>${t('顺利找到','Yes')}</option><option>${t('需要帮助','Needed help')}</option><option>${t('没找到','No')}</option></select>
 ${feature('hrKeep',t('最想保留什么？','Most useful feature?'))}
 ${feature('hrOmit',t('哪项免费也不用？','Which would you skip even if free?'))}
 <textarea rows="3"  id="hrText" maxlength="1000" aria-label="${t('建议','Comments')}" placeholder="${t('在哪里卡住了？','Where did you get stuck?')}"></textarea><button id="hrSave">${t('导出反馈 TXT','Save feedback TXT')}</button></details>
 <button id="hrExit">${t('返回房源首页','End preview')}</button>`
 $('hrText').value=draft;$('hrScore').selectedIndex=score;$('hrKeep').selectedIndex=keep;$('hrOmit').selectedIndex=omit
 $('hrClose').onclick=()=>menu.close()
 $('hrHelp').onclick=()=>{menu.close();help.click()}
 if(B)$('hrAgain').onclick=()=>{menu.close();$('rtReplay').click()}
 controls(t)
 $('hrSave').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([brand.title,'\n',B?'B':'A','\n',...['hrScore','hrKeep','hrOmit'].map(id=>$(id).getAttribute('aria-label')+'　'+($(id).value||'—')+'\n'),$('hrText').value],{type:'text/plain;charset=utf-8'}))
  a.download=brand.name+'-feedback.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }
 $('hrExit').onclick=()=>{menu.close();if(parent===window)location.replace('../../');else parent.postMessage('backToTour',location.origin)}
 menu.showModal()
}
menu.onclose=()=>{draft=$('hrText').value;score=$('hrScore').selectedIndex;keep=$('hrKeep').selectedIndex;omit=$('hrOmit').selectedIndex}
for(const ev of ['keydown','keyup','pointerdown','pointerup','click'])menu.addEventListener(ev,e=>e.stopPropagation())
