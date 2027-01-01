import{a as Nt,b as Wt,c as Tt,d as Ot,e as de,f as Xt}from"./chunk-HWPZ2KPC.js";import{a as re}from"./chunk-RBWVERHM.js";import{j as se}from"./chunk-44FQERMC.js";import{b as oe}from"./chunk-CXFRSLGE.js";import"./chunk-E4P75IXK.js";var ce=`*{box-sizing:border-box}
main{position:relative;width:100%;height:100%;height:100dvh;margin:0;overflow:hidden}
main{--ink:#163e35;--muted:#506961;--strong:#175749;--action:white;--glass:#fffef8f2;--faint:#153e350f;--stroke:#122c2c17;--warn:#a04424;--accent:#86401b;
  font:14px/1.4 -apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei',sans-serif;color:var(--ink);background:#e9e8dc;
  --safe: max(14px,env(safe-area-inset-top));--foot: max(16px,env(safe-area-inset-bottom));--gap:20px;--radius:20px;--shadow:0 3px 16px #14352714,0 1px 4px #1435270c}
main.dark{--ink:#ebf5e8;--muted:#bad1cb;--strong:#98dfcb;--action:#12352f;--glass:#18312ff2;--faint:#e1fdea12;--stroke:#ffffff22;--warn:#ffbf8e;--accent:#ffcdac;--shadow:0 4px 20px #00101544}
canvas,#places{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
#places{pointer-events:none}
button{appearance:none;border:0;background:none;padding:0 14px;min-width:36px;min-height:36px;cursor:pointer;white-space:nowrap;
  font:inherit;font-weight:560;color:inherit;touch-action:manipulation;line-height:1.2}
button:disabled{opacity:.48;cursor:default}
button:focus-visible{outline:3px solid #e19251;outline-offset:2px}
button:active:not(:disabled){opacity:.75}
button svg,.compass svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linejoin:round;stroke-linecap:round}
.glass{background:var(--glass);border:1px solid var(--stroke);box-shadow:var(--shadow);border-radius:var(--radius);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);color:var(--ink)}
.bar{position:absolute;top:var(--safe);left:var(--gap);right:var(--gap);display:flex;align-items:center;justify-content:space-between;pointer-events:none}
.bar>*{pointer-events:auto}
.segmented,.right,.icon,.meta,.inline,.title,#nextrow{display:flex;align-items:center}
.right{gap:8px}
.segmented{padding:4px;gap:1px}
.segmented button{flex:1;border-radius:15px}
button[aria-pressed=true]:not(.point):not([data-toggle]){background:var(--strong);color:var(--action)}
.icon{justify-content:center;gap:6px;padding:0 12px;height:46px;min-width:46px;border-radius:50px}
.zoom{position:absolute;right:var(--gap);top:calc(var(--safe) + 64px);display:grid;justify-items:center;gap:12px}
.zoom button,.compass{display:grid;place-items:center;padding:0;width:44px;height:44px;font-size:21px}
.compass{height:55px;align-content:center;gap:1px}
.compass b{font-size:11px}
.zoom .glass:not(.icon):not(.compass){border-radius:17px}
#minus{border-top:1px solid var(--stroke)}
#settings{position:absolute;right:var(--gap);top:calc(var(--safe) + 55px);width:216px;padding:16px 18px 10px;z-index:5;max-height:calc(100dvh - 96px);overflow:auto}
#settings button{display:flex;align-items:center;justify-content:space-between;text-align:left;width:100%;height:42px;border-bottom:1px solid var(--stroke);padding:0;font-weight:450}
#settings button[aria-pressed="true"]::after{content:'✓';color:var(--strong);font-weight:700}
#settings button:last-child{border:0;color:var(--strong)}
#card{width:348px;position:absolute;bottom:var(--foot);left:var(--gap);padding:15px 18px 17px;max-height:calc(100dvh - 102px);overflow:auto}
.meta{color:var(--muted);gap:9px;font-size:13px;line-height:1.2}
.meta strong{font-size:15px;color:var(--ink)}
#method{margin-left:auto;padding:0;min-height:28px;font-size:13px;text-align:right}
#time{border-radius:16px;background:var(--faint);margin-top:9px}
#time button{border-radius:13px;font-weight:620}
#time button::before,#legend i{content:'';display:inline-block;background:var(--dot);width:8px;height:8px;border-radius:50%;margin-right:6px;box-shadow:0 0 0 1px #ffffff80}
#time button[aria-pressed=true]{background:var(--glass)!important;color:var(--ink)!important;box-shadow:0 2px 4px #22332b12}
.inline{margin:6px 0 13px;gap:5px}
.inline button{flex:1;color:var(--muted);padding:0;min-height:32px;border-radius:11px;font-size:13px}
.inline button[aria-pressed=true]{background:var(--faint)!important;color:var(--strong)!important}
#where{padding-top:14px;border-top:1px solid var(--stroke)}
.title,#nextrow{justify-content:space-between;gap:8px}
h1,h2,p{margin:0}
h1{font:650 20px/1.35 -apple-system,'PingFang SC',sans-serif;letter-spacing:-.3px}
h2{font-size:16px}
#result{font-size:14px;font-weight:600;color:var(--strong);text-align:right;white-space:nowrap}
#result.warning{color:var(--warn)}
#detail{font-size:14px;color:var(--muted);margin:8px 0;line-height:1.65}
#hint{font-size:12px;color:var(--muted)}
#next{border-radius:13px;background:var(--faint);font-size:13px;color:var(--strong);padding:0 10px}
#legend{position:absolute;right:var(--gap);bottom:calc(var(--foot) + 18px);font-size:12px;padding:8px 13px;display:flex;align-items:center;gap:10px;white-space:nowrap;pointer-events:none}
#legend i{margin-right:4px}
#credit{position:absolute;bottom:4px;right:var(--gap);font:10px/1.25 -apple-system,sans-serif;color:var(--ink);background:var(--glass);padding:2px 5px;border-radius:4px;pointer-events:none}
.point{pointer-events:auto;position:absolute;padding:0 10px;display:flex;gap:5px;align-items:center;justify-content:center;border-radius:18px;
  min-width:0;min-height:32px;font-size:12px;font-weight:620;background:var(--glass);box-shadow:0 2px 8px #16372a1a;border:1px solid var(--stroke)}
.point.active{background:var(--strong);color:var(--action);border-color:#fff8}
.point.closed{color:var(--warn)}
#explain{width:min(510px,calc(100vw - 28px));padding:22px 24px;max-height:83dvh;overflow:auto}
dialog::backdrop{background:#0a242a54}
#explain h2{margin-top:18px}
#explain p{color:var(--muted);line-height:1.65;margin-top:9px;font-size:14px;overflow-wrap:anywhere}
#close{border-radius:50%;background:var(--faint);font-size:20px;padding:0}
@media(max-width:720px) and (min-height:501px){
 main{--gap:10px;--safe:max(9px,env(safe-area-inset-top));--foot:max(9px,env(safe-area-inset-bottom))}
 #scenes button{padding:0 11px}
 #layers span,#legend{display:none}
 .right{gap:5px}
 .icon{padding:0;width:43px;min-width:43px;height:43px}
 #card{width:auto;right:var(--gap);padding:10px 14px 12px;max-height:45dvh}
 #time{margin-top:4px}
 #time button{padding:0 5px;min-height:32px}
 #where{padding-top:9px}
 .inline{margin:3px 0 7px}
 #detail{font-size:13px;line-height:1.55;margin:5px 0}
 h1{font-size:18px}
 .meta strong{font-size:14px}
 .zoom{gap:8px;top:calc(var(--safe) + 56px)}
 .zoom button,.compass{width:39px;height:39px;min-width:39px}
 .compass{height:50px}
 #credit{bottom:calc(var(--foot) + var(--cardh,250px) + 5px)}
}
@media(max-width:380px){
 #scenes button{padding:0 7px}
 #time button{font-size:13px}
 #result{font-size:12px}
}
@media(max-height:500px){
 main{--gap:9px;--safe:max(8px,env(safe-area-inset-top));--foot:max(8px,env(safe-area-inset-bottom))}
 #card{width:275px;padding:8px 12px 10px;max-height:calc(100dvh - 72px)}
 #legend{display:none}
 #time{margin-top:3px}
 #time button{min-height:30px;font-size:12px;padding:0 4px}
 #scenes button{padding:0 10px}
 .meta{font-size:12px}.meta strong{font-size:13px}
 .inline{margin:3px 0 6px}
 .inline button,#next{font-size:12px;min-height:29px}
 #where{padding-top:7px}
 h1{font-size:16px}
 #detail{font-size:13px;line-height:1.5;margin:5px 0}
 #result,#hint{font-size:12px}
 .zoom{gap:8px;top:calc(var(--safe) + 52px)}
 .zoom button,.compass{width:38px;height:38px;min-width:38px}
 .compass{height:48px}
}

[hidden]{display:none!important}
#back{padding:0 16px 0 10px}
#back svg{width:18px}
#scenes{max-width:calc(100% - 278px);overflow-x:auto;scrollbar-width:none}
#far[aria-expanded=true]{background:var(--faint)}
#targets{width:306px;position:absolute;top:calc(var(--safe) + 55px);left:50%;transform:translateX(-50%);padding:16px 18px;z-index:5;max-height:calc(100dvh - 84px);overflow:auto}
#targets p{color:var(--muted);font-size:12px;line-height:1.6;margin-top:10px}
#farList{margin-top:9px}
#farList button{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:14px;border-bottom:1px solid var(--stroke);width:100%;padding:0 4px;height:43px;border-radius:8px}
#farList small{font-size:12px;font-weight:460}
#credit{pointer-events:auto;font-size:11px;display:flex;align-items:center;gap:4px;max-width:94%;line-height:1.5}
#credit a{color:inherit;text-decoration:none}
#cite{padding:0;min-height:20px;font-size:11px}
#face{position:absolute;bottom:calc(var(--foot) + 64px);right:var(--gap);background:var(--strong);color:var(--action);box-shadow:var(--shadow);max-width:226px;font-size:13px;min-height:39px;height:39px;padding:0 16px}
#face::before{content:'↗';font-size:17px;line-height:1.2}
#start{padding:0 4px;min-height:30px;font-size:14px;color:var(--ink);font-weight:680}
#origins{border:1px solid var(--stroke);border-radius:16px;display:flex;gap:3px;justify-content:space-between;margin:4px 0;padding:3px}
#origins button{font-size:13px;padding:0;flex:1;border-radius:12px}
#compare{display:flex;padding:5px 7px;border-radius:9px;font-size:12px;min-height:30px;margin-bottom:4px;width:100%;background:var(--faint);justify-content:space-around;align-items:center;gap:4px}
#compare span{opacity:.77}
#compare b{color:var(--strong)}
#card{padding-top:21px;overscroll-behavior:contain}
#fold{position:absolute;left:0;right:0;top:0;min-height:20px;width:100%;border-radius:13px}
#fold::after{content:"";display:block;width:38px;height:4px;background:currentColor;opacity:.24;border-radius:4px;margin:auto}
#card.collapsed{padding-top:19px;padding-bottom:11px}
#card.collapsed>:not(#where,#fold),#card.collapsed #where>:not(.title){display:none}
#card.collapsed #where{border:0;padding:0}
#where .title h1{min-width:0;line-height:1.26}
#result{font-size:13px}
#explain{border:1px solid var(--stroke)}
#hint{line-height:1.5}
#explain a{color:var(--strong)}
#legend{bottom:calc(var(--foot) + 20px)}
#blockrow #block[aria-pressed=true]{color:var(--warn)!important}
@media(max-width:820px){
 #back span,#layers span{display:none}
 #back{padding:0 7px}
 #scenes{max-width:calc(100% - 156px)}
 #scenes button{padding:0 10px}
}
@media(max-width:720px) and (min-height:501px){
 #scenes button{padding:0 7px;font-size:13px}
 #scenes{max-width:calc(100% - 132px);padding:3px}
 #scenes button{min-width:35px}
 #card{padding-top:17px;max-height:46dvh}
 .right .icon,#back{height:39px;width:39px;min-width:39px}
 #face{bottom:calc(var(--foot) + var(--cardh) + 34px);height:35px;min-height:35px}
 #credit{font-size:10px}
 #start{min-height:28px}
 .meta{gap:5px;font-size:12px}
 #targets{width:min(calc(100% - 74px),306px);left:var(--gap);transform:none}
}
@media(max-height:500px) {
 #card{padding-top:15px;max-height:calc(100dvh - 71px)}
 #start{font-size:13px}
 #face{bottom:calc(var(--foot) + 27px)}
 .zoom{gap:6px}
 #legend{display:none}
}
@media(max-width:575px) and (max-height:500px){#card{width:min(56vw,269px)}#face{font-size:11px;padding:0 10px}}
@media(max-width:370px) {#scenes button{padding:0 4px;font-size:12px;min-width:30px} #legend{display:none}#compare{font-size:11px}}
#face{width:auto;min-width:81px}
@media(max-width:720px) and (min-height:501px) {
 #face{padding:0 11px;font-size:12px;gap:3px}
 #card{max-height:46dvh}
 #targets{width:min(calc(100% - 22px),306px)}
}
@media(max-width:380px),(max-height:720px) and (min-height:501px) and (max-width:720px){
 #card{padding:14px 10px 8px;max-height:46dvh}
 #time button{min-height:28px}
 #where{padding-top:5px}
 h1{font-size:16px}
 #detail{font-size:12px;line-height:1.45}
 #next,#compare,.inline button,#start,.meta button{min-height:26px}
 .meta,.meta button,#hint{font-size:11px}
 #time{margin-top:2px}
 .inline{margin:3px 0}
 .zoom{top:calc(var(--safe) + 50px);gap:5px}
 .zoom button,.zoom .compass{height:34px;min-height:34px;width:35px;min-width:35px}
 .zoom .compass{height:43px}
 #scenes{max-width:calc(100% - 121px)}
 .right .icon,#back{width:35px;min-width:35px;padding:0}
}
@media(max-height:631px) and (min-height:501px){
 #face{right:calc(var(--gap) + 42px);padding:0 8px;max-height:31px}
}
@media(max-height:345px){
 #face{right:calc(var(--gap) + 58px)}
}
`;var jt=[5,10,15],qt=(M,u=0,y=1)=>Math.max(u,Math.min(y,M));function Te(M,u,y,k){let B=qt((k-M)/y),R=1-qt((k-u)/y);return!Number.isFinite(M)&&!Number.isFinite(u)?[]:B>=R?[[0,1]]:[...B>0?[[0,B]]:[],...R<1?[[R,1]]:[]]}function Zt(M,{night:u=!1,through:y="any",starting:k="lobby",block:B=-1}={}){let{edges:R,vertices:s,gates:C}=M,E=C.filter(x=>(y==="any"||y===x.id)&&!(u&&x.nightClosed)),i=s.map(()=>[]),T=s.map(()=>1/0),it=s.map(()=>-1),G=s.map(()=>null),K=new Set;R.forEach(([x,n,b],w)=>{if(w!==B){if(!(Number.isFinite(b)&&b>0&&x!==n&&i[x]&&i[n]))throw Error("Invalid edge");i[x].push([n,b]),i[n].push([x,b])}});for(let x of E){let n=(k==="gate"?0:x.detour)+x.clearance;T[x.seed]>n&&(T[x.seed]=n,G[x.seed]=x.id)}for(;K.size<s.length;){let x=-1,n=1/0;for(let b=0;b<s.length;b++)!K.has(b)&&T[b]<n&&(x=b,n=T[b]);if(x<0)break;K.add(x);for(let[b,w]of i[x])n+w<T[b]&&(T[b]=n+w,it[b]=x,G[b]=G[x])}function Y(x){let n=[];if(!Number.isInteger(x)||!Number.isFinite(T[x]))return n;for(let b=x;b>=0;b=it[b])n.push(b);return n.reverse()}function Et(x){return R.flatMap(([n,b,w],Q)=>Q===B?[]:Te(T[n],T[b],w,x*72).map(([N,H])=>({a:n,b,lo:N,hi:H,m:w*(H-N)})))}function lt(x,n){let b=n*72,w=E.map(Z=>({id:Z.id,lower:k==="gate"?Math.hypot(x.p[0]-Z.p[0],x.p[1]-Z.p[1]):x.via?.[Z.id]??1/0})).sort((Z,bt)=>Z.lower-bt.lower),[Q]=w,N=Q?.lower??1/0,H=x.kind==="corner"?Y(x.sample):[],v=H.length?T[x.sample]:1/0,_=H.length?v<=b?"candidate":"long":N>b?"over":"gap",dt=H.length?G[x.sample]:Q?.id||null,pt=E.find(Z=>Z.id===dt);return{kind:_,lower:N,length:v,comparisons:w,trace:H,gate:dt,roadOnly:H.length?v-(k==="gate"?0:pt.detour)-pt.clearance:null,verified:!1}}return{active:E,distance:T,pathTo:Y,intervals:Et,describe:lt}}function le(M,u){let y;return M.edges.forEach(([k,B,R],s)=>{let C=M.vertices[k],E=M.vertices[B],i=E[0]-C[0],T=E[1]-C[1],it=qt(((u[0]-C[0])*i+(u[1]-C[1])*T)/(i*i+T*T)),G=[C[0]+it*i,C[1]+it*T],K=Math.hypot(G[0]-u[0],G[1]-u[1]);(!y||K<y.gap)&&(y={i:s,t:it,gap:K,p:G})}),y}function pe(M,{i:u,t:y,p:k}){let[B,R,s]=M.edges[u];if(y<.001||y>.999)return{data:M,sample:y<.5?B:R};let C=M.vertices.length;return{sample:C,data:{...M,vertices:[...M.vertices,k],edges:M.edges.flatMap((E,i)=>u===i?[[B,C,s*y],[C,R,s*(1-y)]]:[E])}}}function he(M,u=M.from){let y=M.points;return{vertices:y,edges:M.lines.map(([k,B])=>[k,B,Math.hypot(y[k][0]-y[B][0],y[k][1]-y[B][1])]),gates:[{seed:u,id:"street",detour:0,clearance:0}]}}function je(M,u,y){let k=document.createElement("dialog");k.id="town",k.setAttribute("aria-label","街区与步行范围");let B=document.createElement("div");k.append(B),document.body.append(k);let R=B.attachShadow({mode:"open"});R.innerHTML="<style>"+ce+`</style><main id="map" aria-label="楼栋门附近的步行路线，正北向上">
<canvas id="ground" tabindex="0" aria-label="地图，可拖动、双指缩放，键盘使用方向键和加减号"></canvas>
<div id="places"></div>
<div class="bar">
  <button id="back" class="glass icon" aria-label="返回"><svg viewBox="0 0 24 24"><path d="m14 5-7 7 7 7"/></svg><span>回到实景</span></button>
  <nav class="glass segmented" id="scenes" aria-label="地点">
    <button data-scene="home">楼下</button><button data-scene="bus">公交</button>
    <button data-scene="market">渔港</button><button data-scene="coast">海岸</button>
    <button id="far" aria-expanded="false">地标</button>
  </nav>
  <div class="right">
    <button class="glass icon" id="night" aria-label="夜间" title="切换昼夜">
      <svg viewBox="0 0 24 24"><path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/></svg>
    </button>
    <button class="glass icon" id="layers" aria-label="图层" aria-expanded="false">
      <svg viewBox="0 0 24 24"><path d="m2 8 10-5 10 5-10 5Z M2 12l10 5 10-5 M2 16l10 5 10-5"/></svg><span>图层</span>
    </button>
  </div>
</div>
<div class="zoom">
  <div class="compass glass" aria-label="北朝上"><b>北</b><svg viewBox="0 0 24 24"><path d="M12 0 4 21l8-4 8 4Z" fill="currentColor" stroke="none"/></svg></div>
  <div class="glass">
    <button id="plus" aria-label="放大">＋</button><button id="minus" aria-label="缩小">−</button>
  </div>
  <button class="glass icon" id="fit" aria-label="查看全程" title="查看全程">
    <svg viewBox="0 0 24 24"><path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"/><circle cx="12" cy="12" r="3"/></svg>
  </button>
</div>
<section id="targets" class="glass" hidden><h2>从屋顶认方向</h2><div id="farList"></div><p>按屋顶的估计位置量直线，远处建筑可能被遮挡。</p></section>
<section id="settings" class="glass" hidden>
  <h2>地图图层</h2>
  <button data-toggle="buildings">楼群</button>
  <button data-toggle="land">绿地与用地</button>
  <button data-toggle="places">附近去处</button>
  <button data-toggle="range">步行等时圈</button>
  <button data-toggle="sky">看向与日照</button>
  <button data-toggle="strict">只看已接通路线</button>
  <button id="branch">到街上试走一段</button>
  <button id="legacy" hidden>核对本人路线</button>
  <button id="info">怎样估算 · 来源</button>
</section>
<aside class="glass" id="card">
  <div class="meta"><button id="start" aria-expanded="false">楼栋门出发⌄</button><span id="period"></span><button id="method" aria-label="估算方法">说明</button></div>
  <div id="origins" hidden><button data-origin="lobby">楼栋门</button><button data-origin="flat">家门</button><button data-origin="gate">小区门</button></div>
  <div id="time" class="segmented">
    <button data-time="5">5 分钟</button><button data-time="10">10 分钟</button><button data-time="15">15 分钟</button>
  </div>
  <div id="gates" class="inline">
    <button data-gate="any">两门比较</button><button data-gate="primary">经主门</button><button data-gate="other">经备用门</button>
  </div>
  <div class="inline" id="blockrow" hidden><button id="switch">互换两端</button><button id="block">模拟断路</button><button id="quit">回楼下</button></div>
  <div aria-live="polite" id="where">
    <div class="title"><h1 id="name"></h1><strong id="result"></strong></div>
    <p id="detail"></p>
    <button id="compare" hidden></button>
    <div id="nextrow"><span id="hint"></span><button id="next"></button></div>
  </div>
  <button id="fold" title="收起或展开" aria-label="收起详情"></button>
</aside>
<button class="glass icon" id="face" hidden>回去看这个方向</button>
<div id="legend" class="glass"></div>
<div id="credit"><a href="https://www.openstreetmap.org/copyright" rel="noreferrer" target="_blank">© OpenStreetMap</a> · <button id="cite">EAB · 数据</button></div>
<dialog id="explain" class="glass">
  <div class="title"><h1>步行范围怎么看</h1><button id="close" aria-label="关闭">×</button></div>
  <p>从楼栋门起算，按 1.2 米／秒步行，不含电梯、下楼、等待和过街。5、10、15 分钟的路程预算分别是 360、720、1,080 米。</p>
  <h2>哪些地方仍未接通</h2>
  <p>楼栋门与两处小区门都有标记。院内缺少连续步道，门外仍需走到最近路轴。按夜间关闭备用门试算，具体时刻未知。主门按开放假设。</p>
  <p>直线穿楼时，院内用候选楼体外围加 0.7 米试绕。实际通道和净宽未核，门与街道之间留白。</p>
  <h2>彩线是同侧街道估算</h2>
  <p>假设院内、门口及同侧路边能走。按路轴长度估算，路口只接同一街角，缺过街证据便停。彩线宽度与图上位置都不代表人行道。彩线长度合计含多个方向，不能当作单次步行距离。</p>
  <p>公交站台、市场点和海岸均无已核实入口。经门直线的两段之和只用于排除超时，不作为到达时间或路线。切换“只看已接通路线”可查实证。</p>
  <p>点街段可看估时，点空白可比较经门直距。点「到街上试走一段」可在独立支路选点，支路与家之间仍缺路。朝向扇面表示当前视线，金点是太阳方位。这里的日夜开关只切换地图和门禁假设，不修改家里的时钟。</p>
  <h2>数据与署名</h2>
  <p id="source"></p>
  <p>© OpenStreetMap contributors · ODbL 1.0 · www.openstreetmap.org/copyright<br>East Asian Buildings · Qian Shi et al. 2023 · CC BY 4.0 · doi.org/10.5281/zenodo.8174931 · creativecommons.org/licenses/by/4.0/ · 已裁剪、简化、平移。本图用于方位参考，不提供实地导航。</p>
</dialog>
</main>`;let s=t=>R.getElementById(t),C=t=>[...R.querySelectorAll(t)],E=s("ground"),i=E.getContext("2d",{alpha:!1}),T=u.pois,it=u.gates.find(t=>t.id==="primary"),G=u.gates.find(t=>t.id==="other"),K={id:"home",name:"楼栋门",p:[0,0],kind:"home"},Y=T.find(t=>t.kind==="corner"&&t.name==="北侧街角"),Et={home:Y.id,bus:"bus0",market:"market",coast:"coast"},lt=Xt(u,"birds"),x=[K,...u.gates.map(t=>({...t,kind:"gate",name:t.id==="primary"?"主门":"备用门"})),...T,{...lt,kind:"sector",p:Tt(lt.bearing,8100)}],n={selected:Y.id,time:5,night:!1,through:"any",starting:"lobby",buildings:!0,land:!0,places:!0,range:!0,strict:!1,sky:!0,branch:!1,shut:!1,flip:!1},b=x,w=u,Q,N,H=-1,v={},_=[0,0],dt,pt=!1,Z,bt,vt,g={x:0,y:0,z:1},F,A,kt,ht,ft,It=0,$=!0,q,wt=new Map,gt=[],J=()=>N||b.find(t=>t.id===n.selected)||Y,Yt=t=>t==="primary"?"主门":"备用门",tt=Nt,Vt=t=>(t/72).toFixed(1)+" 分",at=(t,e)=>t.setAttribute("aria-pressed",String(e)),yt=t=>Xt(u,t.id),Gt=t=>{let e=yt(t);if(e)return e;if(!t.p||t.kind==="home")return null;let a=Math.hypot(t.p[0]-u.roof[0],t.p[1]-u.roof[1]);return a<2?null:{...t,label:t.name,bearing:Wt(t.p,u.roof),metres:Math.round(a),short:t.kind==="bus"?t.id==="bus0"?"近侧公交":t.id==="bus1"?"对侧公交":"公交站":t.name.replace("墩头","").slice(0,5)}},Ht=()=>v.from==="roof"||v.from==="room",Kt=t=>t.sector?t.bearing:Ht()&&yt(t)?yt(t).bearing:Wt(t.p,_),fe=t=>t.sector?"西北至北":Math.round(Kt(t))%360+"°",zt=t=>["landmark","sector"].includes(t.kind),ge=t=>t?{land:"#213a39",neighborhood:"#29403f",shops:"#413e38",business:"#383f42",garden:"#214e42",grove:"#204c40",school:"#454840",pitch:"#355a4a",park:"#1c5149",works:"#3e4440",mud:"#49544f",water:"#134653",sea:"#114754",coast:"#4c868a",tide:"#205765",ink:"#d7efde",muted:"#9fb5aa",case:"#1b3435",main:"#5e7065",street:"#536863",road:"#495f5c",rail:"#71837c",roof:"#415753",shadow:"#102a2b",tower:"#85b6a7",edge:"#142f2f",active:"#9be3cb",bus:"#a4cafe",gap:"#f5ad86",info:"#1d3735",stroke:"#b5d1c3",bands:["#6ddab9","#85bfff","#feb66a"]}:{land:"#e9e9de",neighborhood:"#e5e0d5",shops:"#ebdfc8",business:"#e0ded6",garden:"#d7e6cd",grove:"#c8ddc1",school:"#ede0cf",pitch:"#b1d7be",park:"#c1dfc7",works:"#e5dac8",mud:"#cbd9d0",water:"#a8d6dd",sea:"#a2d1d8",coast:"#72acb2",tide:"#abd7dc",ink:"#23493f",muted:"#63756a",case:"#d0cfc1",main:"#fff6d7",street:"#fffffa",road:"#fffffa",rail:"#989d96",roof:"#d0cdc0",shadow:"#b3b5a9",tower:"#5f9f91",edge:"#b1b5a6",active:"#175a4d",bus:"#305e90",gap:"#b94726",info:"#fffef7",stroke:"#425f56",bands:["#00876c","#3e7cbc","#ba6a1d"]};function ot(t){return[F/2+(t[0]-g.x)*g.z,A/2-(t[1]-g.y)*g.z]}function Qt(t,e){return[g.x+(t-F/2)/g.z,g.y-(e-A/2)/g.z]}function Mt(t,e,a){return[t[0]*(1-a)+e[0]*a,t[1]*(1-a)+e[1]*a]}function Lt(){return F<=720&&A>500}function st(){!It&&k.open&&(It=requestAnimationFrame(()=>{It=0,k.open&&ve()}))}function ut(){let t=J(),e=t.p,a=s("card").getBoundingClientRect(),r=Lt(),d=r?19:a.right+21,o=F-(r?55:86),l=r?89:Math.min(A*.24,108),m=r?a.top-69:A-53,f=[e,_];if(n.branch)f.length=0,f.push(...w.vertices);else{if(f.push(K.p,it.p,G.p),["bus0","bus1","home",Y.id,"other","primary"].includes(t.id)&&f.push(T[0].p,T[1].p),["corner","home","gate"].includes(t.kind)&&n.range&&!n.strict)for(let{a:L,b:h,lo:W,hi:U}of ht.intervals(n.time)){let O=w.vertices[L],nt=w.vertices[h];f.push(Mt(O,nt,W),Mt(O,nt,U))}t.sector&&f.push(...t.sector.map(L=>Tt(L,9500)))}let c=f.map(L=>L[0]),p=f.map(L=>L[1]),S=Math.min(...c),P=Math.max(...c),z=Math.min(...p),D=Math.max(...p);g.z=Math.max(.013,Math.min(2.8,Math.max(o-d,90)/(P-S+92),Math.max(m-l,125)/(D-z+90))),g.x=(S+P)/2-((d+o)/2-F/2)/g.z,g.y=(z+D)/2+((l+m)/2-A/2)/g.z,$=!0,st()}function Ut(){k.open&&(F=E.clientWidth,A=E.clientHeight,kt=Math.min(2,window.devicePixelRatio||1),!(!F||!A)&&(E.width=Math.round(F*kt),E.height=Math.round(A*kt),At(),$?ut():st()))}function At(){s("map").style.setProperty("--cardh",s("card").getBoundingClientRect().height+"px")}function ue(){if(w=n.branch?Q:u,N?.streetHit){let e=pe(w,N.streetHit);w=e.data,N.sample=e.sample}let t=n.branch?{}:n;if(H=-1,n.branch){let e=Zt(Q).pathTo(b[1].sample),a=Math.floor(e.length/2),r=e[a-1],d=e[a];H=w.edges.findIndex(([o,l])=>o===r&&l===d||o===d&&l===r),H<0&&(H=w.edges.findIndex(([o,l])=>[o,l].includes(r)&&[o,l].includes(Q.vertices.length)))}ht=Zt(w,{...t,block:n.shut?H:-1})}function ct(t=!1){Rt(),(t||$)&&ut()}function Rt(){q=ge(n.night),s("map").classList.toggle("dark",n.night),ue();let t=J(),e=n.branch,a=["home","gate","sector","origin"].includes(t.kind)?null:ht.describe(t,n.time),r=n.time*72,d=yt(t),o=zt(t),l=!o&&!n.strict;at(s("night"),n.night),s("night").title=n.night?"切回日间":"切到夜间",s("night").setAttribute("aria-label",s("night").title),s("period").textContent=e?"独立路网":n.night?"夜间 · 仅主门":n.starting==="flat"?"下楼时间另计":"日间 · 1.2 米/秒",s("source").textContent="OSM 区域数据截至 "+u.dated+"。近处楼形来自卫星提取，可能偏移或缺失。站台按相对方向命名，线路和班次未核。远处只显示部分道路和地物。",s("start").textContent=e?"支路出发":{lobby:"楼栋门出发",flat:"家门出发",gate:"小区门出发"}[n.starting]+"⌄",s("start").disabled=e,s("branch").textContent=e?"回楼栋门":"到街上试走一段",s("blockrow").hidden=!e,s("block").textContent=n.shut?"恢复通行":"模拟断路",at(s("block"),n.shut),s("time").hidden=!l,s("gates").hidden=e||!l,(o||e)&&(s("origins").hidden=!0),C("[data-origin]").forEach(h=>at(h,h.dataset.origin===n.starting)),C("[data-time]").forEach((h,W)=>{at(h,+h.dataset.time===n.time&&n.range),h.style.setProperty("--dot",q.bands[W])}),C("[data-toggle]").forEach(h=>at(h,n[h.dataset.toggle])),C("[data-scene]").forEach(h=>at(h,!e&&(Et[h.dataset.scene]===t.id||h.dataset.scene==="bus"&&t.kind==="bus"))),C("[data-far]").forEach(h=>at(h,h.dataset.far===t.id)),C("[data-gate]").forEach(h=>{at(h,h.dataset.gate===n.through),h.disabled=n.night&&h.dataset.gate==="other",h.dataset.gate==="other"&&(h.textContent=n.night?"备用门已关":n.starting==="gate"?"从备用门":"经备用门"),h.dataset.gate==="primary"&&(h.textContent=n.starting==="gate"?"从主门":"经主门"),h.dataset.gate==="any"&&(h.textContent=n.night?"自动":"两门比较")});let m=n.range&&!n.strict?jt.filter(h=>h<=n.time).map((h,W)=>'<span><i style="background:'+q.bands[W]+'"></i>'+h+" 分</span>").join(""):"";s("legend").innerHTML=o?"朝向参照 · 不代表可见":n.strict?"楼栋门尚未接入步行网":n.range?(e?"独立支路":"同侧估算")+m:"步行范围已收起";let f,c,p,S="bus0",P="看看公交",z=!0;ft=null;let D=s("compare");D.hidden=!0;let L=s("face");if(L.hidden=!v.turn||v.canFace===!1||t.sector||Ht()&&!Gt(t)||Math.hypot(t.p[0]-_[0],t.p[1]-_[1])<2,L.textContent={room:"屋里看",world:"街上看",roof:"屋顶看"}[v.from]+" "+fe(t),e)S="home",P="回楼下",t.kind==="origin"?(f="独立起点",c="这里没有连回小区。点支路上的任意位置，只计算图中相连的路段。",p="不推算从家到这里的时间"):Number.isFinite(a?.length)?(ft=a,f="约 "+Vt(a.length),z=a.length>r,c="只算支路上的 "+tt(a.length)+"。点路段可改变终点，试试中间断路后能否绕行。",p="从支路计时 · 未核现场通行"):(f="路段中断",c="两点间缺少相连街段，不能计算到达时间。",p="独立支路 · 未接入小区");else if(o)f=Ot(d),z=!1,c=de(d),p=d.sector?"方位带 · 无精确点位":"屋顶直距约 "+Nt(d.metres)+" · 路线未核",S="coast",P="看海岸";else if(t.kind==="home")f="楼下起点",c="从楼下开始计时，电梯与下楼时间另计。院内步道待核，门与街道之间留白。",p=n.night?"备用门夜间关闭":"点主门或备用门可比较";else if(t.kind==="gate")f=n.night&&t.nightClosed?"夜间关闭":"院内待核",c="楼栋门到这里直线约 "+tt(t.direct)+"。"+(t.obstacles?"直线穿过候选楼形，试绕约 "+tt(t.detour)+"。":"院内通道未核。")+"门外距最近路轴约 "+tt(t.clearance)+"。",p=n.night&&t.nightClosed?"具体开关时刻未知":"门外接驳待核",S=Y.id,P="看街角";else if(n.strict)f="路线未接通",c="楼栋门没有已核实的接出步道，不能给出全程用时。"+(t.kind==="bus"?"站台也未接入步行图。":"门外同侧人行条件仍待核实。"),p="仅显示有连续证据的路段",S="estimate",P="按假设试算";else if(t.kind==="corner")if(ft=a,Number.isFinite(a.length)){let h=u.gates.find(W=>W.id===a.gate);f="估算 "+Vt(a.length),z=a.length>r,c="假设"+Yt(h.id)+"可通，"+(n.starting==="gate"?"":"院内约 "+Math.round(h.detour)+" 米，")+"门到路轴约 "+Math.round(h.clearance)+" 米，同侧街段约 "+Math.round(a.roadOnly)+" 米。",p="约 "+tt(a.length)+" · "+(z?"超出预算":"接驳待核")}else f="街段不通",c="缺少同侧连续街段，未推算时间。",p="入口需核实";else{f=a.kind==="over"?n.time+" 分钟不够":"路线待核";let h=Yt(a.gate),W=Math.round(a.lower),U=t.id==="bus0"?"街角到站台缺支路过街证据。":t.id==="bus1"?"直连穿过两条主路车道轴，未见过街点。":t.kind==="coast"?"海岸入口未核。":t.kind==="market"?"地图标注为市场，未核实入口和营业情况。":t.kind==="bus"?"站台未接入步行路网。":t.kind==="probe"?"选点可能在楼内或水面，不能作步行建议。":"未核实步行入口。";c=(n.starting==="gate"?"从"+h+"直线":"经"+h+"两段直线")+"约 "+W+" 米，"+(a.kind==="over"?"已超 "+r+" 米预算。":"到达时间未知。")+U,p="楼下直距 "+tt(t.direct)+" · "+Math.round(t.bearing)%360+"°",(t.id==="bus0"||t.id==="bus1")&&(S=Y.id,P="看街角",ft=ht.describe(Y,n.time)),t.kind==="coast"&&(c="楼下到最近岸线约 "+tt(t.direct)+"，屋顶量距约 "+tt(d.metres)+"。"+U,S="market",P="看看渔港"),D.hidden=!1,D.replaceChildren();for(let O of u.gates){let nt=n.night&&O.nightClosed,Pt=n.starting==="gate"?Math.hypot(t.p[0]-O.p[0],t.p[1]-O.p[1]):t.via[O.id],j=document.createElement(O.id===a.gate?"b":"span");j.textContent=Yt(O.id)+(nt?" · 关":" ≥ "+(Math.floor(Pt/72*10)/10).toFixed(1)+" 分"),D.append(j)}D.title="按直距折算的时间下限，未含绕行和等待"}n.starting==="flat"&&!e&&!o&&(p="另加下楼与等候 · "+p),s("name").textContent=t.name,s("result").textContent=f,s("result").classList.toggle("warning",z),s("detail").textContent=c,s("hint").textContent=p,s("next").textContent=P,s("next").dataset.next=S,At(),st()}function et(t){for(let[e,a]of[["settings","layers"],["targets","far"],["origins","start"]])s(e).hidden=!(e===t&&s(e).hidden),s(a).setAttribute("aria-expanded",String(!s(e).hidden));At(),st()}function _t(t=!1){s("card").classList.toggle("collapsed",t),s("card").scrollTop=0,s("fold").setAttribute("aria-label",t?"展开详情":"收起详情"),At()}function V(t,e=!1,a=!1){if(!b.some(d=>d.id===t)&&n.branch&&Ct(),!b.some(d=>d.id===t)&&!N)return;n.selected=t,N?.id!==t&&(N=null),et(),_t();let r=Gt(J());if(a||(r&&y.select(r),bt=y.selected()?.id),Rt(),e)ut();else{$=!1;let[d,o]=ot(J().p);(d<16||o<75||d>F-16||o>A-32||Lt()&&o>s("card").getBoundingClientRect().top-35)&&ut()}}function Ct(){b=x,n.branch=n.shut=!1,N=null}function $t(){n.branch=n.range=!0,n.strict=!1,n.shut=!1;let t=u.branch,e=n.flip?t.to:t.from,a=n.flip?t.from:t.to;b=[{id:"origin",kind:"origin",name:"支路起点",p:t.points[e]},{id:"finish",sample:a,kind:"corner",name:"支路终点",p:t.points[a]}],Q=he(t,e),V("finish",!0)}function me(t,e){let a=Qt(t,e),r=n.branch?Q:u,d=le(r,a);if((n.range||n.branch)&&d&&d.gap*g.z<13&&d.gap<27)N={id:"probe",p:d.p,streetHit:d,kind:"corner",name:"选中街段"};else{if(n.branch)return;{let o=Object.fromEntries(u.gates.map(l=>[l.id,l.direct+Math.hypot(a[0]-l.p[0],a[1]-l.p[1])]));N={id:"probe",p:a,via:o,kind:"probe",name:"地图选点",bearing:Wt(a),direct:Math.hypot(...a)}}}V("probe")}function rt(t,e=!1,a=new Path2D){if(t.length){a.moveTo(...t[0]);for(let r=1;r<t.length;r++)a.lineTo(...t[r]);e&&a.closePath()}return a}function te(t,e){let a={},r={},d=new Path2D,o=new Path2D;for(let l of e?t.shore:[t.shore])rt(l,!0,d);for(let l of e?t.shoreline:[t.shoreline])rt(l,!1,o);for(let[l,m]of t.ground)rt(m,!0,a[l]??=new Path2D);for(let[l,m]of t.roads)rt(m,!1,r[l]??=new Path2D);return{areas:a,streets:r,coast:o,ocean:d,names:t.names}}let xe=te(u,!1),be=te(u.far,!0),ee=()=>Math.max(Math.abs(g.x)+F/2/g.z,Math.abs(g.y)+A/2/g.z)>3200?be:xe,Ft=new Map;for(let t=0;t<u.buildings.length;t++){let e=u.buildings[t],a=Math.floor(e[0][0]/320),r=Math.floor(e[0][1]/320),d=a+"/"+r;Ft.has(d)||Ft.set(d,{cx:a*320+160,cy:r*320+160,path:new Path2D}),rt(e,!0,Ft.get(d).path)}let ne=rt(u.buildings[u.home],!0);function I(t,e,a,r=[]){t&&(i.strokeStyle=e,i.lineWidth=a/g.z,i.setLineDash(r.map(d=>d/g.z)),i.stroke(t),i.setLineDash([]))}function mt(t,e){t&&(i.fillStyle=e,i.fill(t))}function ve(){let t=g.z,e=q;g.x=Math.max(-10800,Math.min(10800,g.x)),g.y=Math.max(-10800,Math.min(10800,g.y));let{areas:a,streets:r,coast:d,ocean:o}=ee(),l=t<.18;if(i.setTransform(kt,0,0,kt,0,0),i.fillStyle=e.land,i.fillRect(0,0,F,A),i.save(),i.translate(F/2,A/2),i.scale(t,-t),i.translate(-g.x,-g.y),i.lineJoin="round",i.lineCap="round",n.land)for(let c of["neighborhood","business","works","school","shops","garden","grove","pitch","park","mud"])mt(a[c],e[c]);if(i.fillStyle=e.sea,i.fill(o,"evenodd"),i.save(),i.clip(o,"evenodd"),I(d,e.tide,l?14:44),i.restore(),I(d,e.coast,1),mt(a.water,e.water),I(r.river,e.water,Math.max(2,14*t)),I(r.stream,e.water,Math.max(1,3*t)),I(r.canal,e.water,3),n.buildings&&t>.055){let c=[...Ft.values()].filter(p=>Math.abs(p.cx-g.x)<F/2/t+260&&Math.abs(p.cy-g.y)<A/2/t+260);if(t>.25){i.save(),i.translate(1.2/t,-1.8/t);for(let p of c)mt(p.path,e.shadow);i.restore()}for(let p of c)mt(p.path,e.roof),t>.6&&I(p.path,e.edge,.5);t>.25&&(mt(ne,e.tower),I(ne,e.active,1.1))}let m=c=>Math.max(l?Math.max(.55,c*.19):1.5,Math.min(24,c*t)),f=[["service",m(3.5)],["lane",m(4.8)],["street",m(7)],["avenue",m(10)],["main",m(8.5)]];for(let[c,p]of f)I(r[c],e.case,p+(l?.59:1.5));for(let[c,p]of f)I(r[c],c==="main"?e.main:c==="avenue"?e.street:e.road,p);if(I(r.rail,e.rail,l?1.25:3),I(r.rail,e.land,l?.65:1.5,[4,5]),I(r.wall,e.gap,1.3,[4,3]),t>.18&&(I(r.track,e.muted,1,[4,5]),I(r.path,e.muted,1.3,[3,3])),J().sector){let c=new Path2D,p=lt.sector[0],S=lt.sector[1]+360,P=(z,D)=>{let[L,h]=Tt(D,z);c.lineTo(L,h)};for(let z=p;z<=S;z++)P(9300,z);for(let z=S;z>=p;z--)P(6e3,z);c.closePath(),mt(c,e.active+"28"),I(c,e.active,1.4,[6,4])}if(n.branch){let c=new Path2D;for(let[p,S]of w.edges)c.moveTo(...w.vertices[p]),c.lineTo(...w.vertices[S]);I(c,e.muted,3)}if(n.range&&!n.strict&&!zt(J()))for(let c of[...jt].reverse().filter(p=>p<=n.time)){let p=new Path2D;for(let{a:S,b:P,lo:z,hi:D}of ht.intervals(c)){let L=w.vertices[S],h=w.vertices[P];p.moveTo(...Mt(L,h,z)),p.lineTo(...Mt(L,h,D))}I(p,e.info,8),I(p,e.bands[jt.indexOf(c)],5.8)}if(!n.strict&&ft?.trace.length){let c=rt(ft.trace.map(p=>w.vertices[p]));n.range?(I(c,e.active,4.2,[3,6]),I(c,e.info,2.1,[3,6])):(I(c,e.info,9),I(c,e.active,6))}if(n.branch&&n.shut&&H>=0){let[c,p]=w.edges[H];I(rt([w.vertices[c],w.vertices[p]]),e.gap,5,[4,5])}i.restore(),i.lineJoin="round",i.lineCap="round";for(let c of u.gates){if(n.strict||!ht.active.includes(c)||g.z<.35)continue;let[p,S]=ot(c.out);i.beginPath(),i.arc(p,S,4.1,0,Math.PI*2),i.fillStyle=e.info,i.fill(),i.lineWidth=2,i.strokeStyle=e.gap,i.stroke()}gt=[...C(".bar>*,.zoom,#card,#legend,#credit,#face,#settings,#targets")].filter(c=>c.offsetWidth).map(c=>{let p=c.getBoundingClientRect();return[p.left,p.top,p.right,p.bottom]}),Me(),ke(),ye(),ze()}function ke(){let[t,e]=ot(_),a=J(),r=q,[d,o]=ot(a.p),l=(m,f)=>{let[c,p]=Tt(m,f);return[t+c,e-p]};if(!n.branch&&n.sky&&Math.hypot(d-t,o-e)>105&&!a.sector&&!n.strict&&(zt(a)||a.kind==="coast")&&(i.save(),i.beginPath(),i.moveTo(t,e),i.lineTo(d,o),i.setLineDash([5,6]),i.strokeStyle=r.ink+"99",i.lineWidth=1.45,i.stroke(),i.restore()),!(!n.sky||n.branch||t<0||t>F||e<0||e>A)){if(Number.isFinite(v.heading)){let m=v.heading*Math.PI/180-Math.PI/2,f=i.createRadialGradient(t,e,3,t,e,75);f.addColorStop(0,r.active+"a2"),f.addColorStop(1,r.active+"00"),i.beginPath(),i.moveTo(t,e),i.arc(t,e,75,m-.58,m+.58),i.fillStyle=f,i.fill(),i.beginPath(),i.moveTo(...l(v.heading-16,14)),i.lineTo(...l(v.heading,22)),i.lineTo(...l(v.heading+16,14)),i.closePath(),i.fillStyle=r.active,i.fill()}if(dt?.altitude>0){let[m,f]=l(dt.azimuth,45);i.beginPath(),i.moveTo(t,e),i.lineTo(m,f),i.strokeStyle="#c88831",i.lineWidth=1.6,i.stroke(),Dt(m,f,6,"#e3a337"),gt.push([m-6,f-6,m+6,f+6])}Math.hypot(..._)*g.z>7&&Dt(t,e,5,"#4b7ca8")}}function we(t){return gt.some(e=>t[0]<e[2]+3&&t[2]+3>e[0]&&t[1]<e[3]+3&&t[3]+3>e[1])}function ie(t){return t[0]>4&&t[2]<F-4&&t[1]>4&&t[3]<A-4&&!we(t)}function ae(t,e,a,r,d=12,o=550){i.font=o+" "+d+'px -apple-system,"PingFang SC",sans-serif',i.textAlign="center",i.textBaseline="middle",i.strokeStyle=q.land,i.lineWidth=3.2,i.strokeText(a,t,e),i.fillStyle=r,i.fillText(a,t,e)}function Dt(t,e,a,r,d=q.info){i.beginPath(),i.arc(t,e,a,0,Math.PI*2),i.fillStyle=r,i.fill(),i.lineWidth=2,i.strokeStyle=d,i.stroke()}function ye(){let t=q,e=g.z,a=J(),r=n.branch?[a,...b]:[a,K,b.find(o=>o.id==="other"),b.find(o=>o.id==="primary"),Y,T[0],T[1],...b],d=new Set;for(let o of new Set(r)){let[l,m]=ot(o.p);if(l<0||l>F||m<0||m>A)continue;let f=a.id===o.id,c=f||o.kind==="home"||o.kind==="gate";if(!c&&!n.places||!f&&o.kind==="sector"||!f&&e<.1&&!zt(o)&&o.kind!=="coast"&&!c&&o.kind!=="market"||!f&&o.kind==="gate"&&e<.28||!f&&o.kind==="corner"&&e<.37||!f&&o.kind==="bus"&&e<.25||!f&&o.kind==="bus"&&e<.46&&J().kind!=="bus"&&!["bus0","bus1"].includes(o.id))continue;let p=n.night&&o.id==="other",S=p?t.gap:o.kind==="bus"?t.bus:o.kind==="corner"?t.active:o.kind==="gate"?t.gap:t.ink,P=!n.strict&&o.id===Y.id&&["bus0","bus1"].includes(a.id),z=o.sector?"四必湾一带":o.kind==="landmark"?yt(o).short:P?"过街待核":o.kind==="gate"?p?"备用门 · 关":o.name:o.kind==="bus"&&o.id==="bus0"?"东侧站台":o.kind==="bus"&&o.id==="bus1"?"西侧站台":o.name;i.font='620 12px -apple-system,"PingFang SC",sans-serif';let D=Math.ceil(i.measureText(z).width)+24,L=32,h=o.id==="bus1"||o.id==="other"||o.id==="primary"||o.name==="西侧街角"?-1:1,W=null;for(let[U,O]of[[h,0],[h,-28],[h,28],[-h,0],[-h,28],[-h,-28],[h,-50],[h,50]]){let nt=U===1?l+12:l-D-12,Pt=m+O-L/2,j=[nt,Pt,nt+D,Pt+L];if(ie(j)){W=j;break}}if(W){gt.push(W),d.add(o.id);let[U,O,nt,Pt]=W;i.beginPath(),i.moveTo(l,m),i.lineTo(U>l?U+6:nt-6,O+L/2),i.strokeStyle=S,i.lineWidth=1.1,i.stroke();let j=wt.get(o.id);j||(j=document.createElement("button"),j.dataset.place=o.id,j.addEventListener("click",()=>V(o.id)),s("places").append(j),wt.set(o.id,j)),j.className="point"+(f?" active":"")+(p||P?" closed":""),j.textContent=z,j.setAttribute("aria-label",o.name),j.setAttribute("aria-pressed",String(f)),j.style.cssText="left:"+U+"px;top:"+O+"px;width:"+D+"px;height:"+L+"px"}f&&!o.sector&&(i.fillStyle=S+"33",i.beginPath(),i.arc(l,m,13,0,Math.PI*2),i.fill()),o.sector||Dt(l,m,f?6.7:o.kind==="home"?6:P?6.3:4.6,P?t.gap:S),P&&(i.fillStyle=t.info,i.fillRect(l-3.5,m-1,7,2)),o.kind==="home"&&Dt(l,m,1.8,t.info)}for(let[o,l]of wt)d.has(o)||(l.remove(),wt.delete(o))}function ze(){let t=q,e=new Set,a=[...ee().names].sort((r,d)=>d[2].length-r[2].length);for(let[r,d,o]of a)if(!(e.has(d)||!["main","avenue","street"].includes(r)))for(let l=1;l<o.length;l++){let m=ot(o[l-1]),f=ot(o[l]);if(Math.hypot(f[0]-m[0],f[1]-m[1])<d.length*15+18)continue;let c=Math.atan2(f[1]-m[1],f[0]-m[0]);Math.cos(c)<0&&(c+=Math.PI);let[p,S]=Mt(m,f,.5),P=p+Math.sin(c)*15,z=S-Math.cos(c)*15,D=d.length*7.8,L=Math.abs(Math.cos(c))*D+7,h=Math.abs(Math.sin(c))*D+7,W=[P-L,z-h,P+L,z+h];if(ie(W)){i.save(),i.translate(P,z),i.rotate(c),ae(0,0,d,t.muted,12),i.restore(),e.add(d),gt.push(W);break}}}function Me(){let t=g.z,e=[10,20,50,100,200,500,1e3,2e3,5e3].filter(m=>m*t<=105),a=e.at(-1)||10,r=s("card").getBoundingClientRect(),d=Lt()?18:r.right+18,o=Lt()?r.top-17:A-28,l=a*t;d+l>F-10||(gt.push([d-4,o-23,d+l+4,o+5]),i.beginPath(),i.moveTo(d,o-4),i.lineTo(d,o),i.lineTo(d+l,o),i.lineTo(d+l,o-4),i.lineWidth=4,i.strokeStyle=q.info,i.stroke(),i.strokeStyle=q.ink,i.lineWidth=1.5,i.stroke(),ae(d+l*.5,o-13,tt(a),q.ink,11))}function xt(t,e=F/2,a=A/2){let r=Qt(e,a);g.z=Math.min(6,Math.max(.013,g.z*t)),g.x=r[0]-(e-F/2)/g.z,g.y=r[1]+(a-A/2)/g.z,$=!1,st()}let X=new Map,Bt=0;E.onpointerdown=t=>{X.size||(Bt=0),E.setPointerCapture(t.pointerId),X.set(t.pointerId,[t.clientX,t.clientY]),X.size>1&&(Bt=99),et()},E.onpointermove=t=>{if(!X.has(t.pointerId))return;let[e,a]=X.get(t.pointerId),r=t.clientX-e,d=t.clientY-a;if(Bt+=Math.hypot(r,d),X.size===1)g.x-=r/g.z,g.y+=d/g.z,$=!1,st();else if(X.size===2){let[o,l]=[...X].find(([m])=>m!==t.pointerId)[1];xt(Math.hypot(t.clientX-o,t.clientY-l)/Math.max(1,Math.hypot(e-o,a-l)),o,l)}X.set(t.pointerId,[t.clientX,t.clientY])},E.onpointerup=t=>{if(X.delete(t.pointerId),Bt<6&&!X.size){let e=b.filter(a=>(wt.has(a.id)||a.id===n.selected)&&(n.places||a.kind==="home"||a.kind==="gate"||a.id===n.selected)).map(a=>{let[r,d]=ot(a.p);return[Math.hypot(r-t.clientX,d-t.clientY),a]}).sort((a,r)=>a[0]-r[0]);e.length&&e[0][0]<15?V(e[0][1].id):me(t.clientX,t.clientY)}},E.onpointercancel=t=>X.delete(t.pointerId),E.addEventListener("wheel",t=>{t.preventDefault(),xt(Math.exp(-Math.max(-250,Math.min(250,t.deltaY))*.002),t.clientX,t.clientY)},{passive:!1}),E.onkeydown=t=>{let e=65/g.z;if(t.key==="ArrowLeft")g.x-=e;else if(t.key==="ArrowRight")g.x+=e;else if(t.key==="ArrowUp")g.y+=e;else if(t.key==="ArrowDown")g.y-=e;else if(t.key==="+"||t.key==="=")xt(1.35);else if(t.key==="-")xt(1/1.35);else return;t.preventDefault(),$=!1,st()};function St(t=!1,e=!1){if(!k.open)return;let a=v.resume,r=t&&v.turn,d=Kt(J()),o=e&&v.ledger;X.clear(),et(),vt?.disconnect(),k.close(),v={},a?.(),r&&r(d),o&&o()}s("fit").onclick=ut,s("plus").onclick=()=>xt(1.35),s("minus").onclick=()=>xt(1/1.35),s("night").onclick=()=>{n.night=!n.night,pt=!0,n.night&&n.through==="other"&&(n.through="any"),ct()},s("back").onclick=()=>St(),s("face").onclick=()=>St(!0),s("fold").onclick=()=>{_t(!s("card").classList.contains("collapsed")),$?ut():st()},s("layers").onclick=()=>et("settings"),s("far").onclick=()=>et("targets"),s("start").onclick=()=>et("origins"),s("legacy").onclick=()=>St(!1,!0),s("branch").onclick=()=>{n.branch?(Ct(),V(Y.id,!0)):$t()},s("quit").onclick=()=>{Ct(),V(Y.id,!0)},s("switch").onclick=()=>{n.flip=!n.flip,$t()},s("block").onclick=()=>{n.shut=!n.shut,ct()};for(let t of u.landmarks){let e=document.createElement("button"),a=document.createElement("small");e.dataset.far=t.id,e.textContent=t.sector?"四必湾一带":t.name,a.textContent=Ot(t)+(t.metres?" · "+Nt(t.metres):""),e.append(a),e.onclick=()=>V(t.id,!0),s("farList").append(e)}C("[data-scene]").forEach(t=>t.onclick=()=>V(Et[t.dataset.scene],!0)),C("[data-time]").forEach(t=>t.onclick=()=>{n.time=+t.dataset.time,n.range=!0,ct()}),C("[data-gate]").forEach(t=>t.onclick=()=>{n.through=t.dataset.gate,ct()}),C("[data-origin]").forEach(t=>t.onclick=()=>{n.starting=t.dataset.origin,et(),zt(J())?V(Y.id,!0):ct()}),C("[data-toggle]").forEach(t=>t.onclick=()=>{let e=t.dataset.toggle;if(n[e]=!n[e],e==="strict"&&n.branch){Ct(),V(Y.id,!0);return}e==="range"&&n[e]&&(n.strict=!1),ct()}),s("next").onclick=()=>{let t=s("next").dataset.next;t==="estimate"?(n.strict=!1,ct()):V(t,!0)},s("method").onclick=s("info").onclick=s("cite").onclick=s("compare").onclick=()=>{et(),s("explain").showModal()},s("close").onclick=()=>s("explain").close(),k.addEventListener("keydown",t=>{t.stopPropagation()}),k.addEventListener("cancel",t=>{t.preventDefault(),["settings","targets","origins"].some(e=>!s(e).hidden)?et():St()});function Ce(t){if(k.open)return;v=t,_=v.eye||(Ht()?u.roof:[0,0]);let e=v.solar||M.model.previewSolar||M.model.solar;dt=oe({...se(M),date:e.date,hour:e.hour});let a=e.date+" "+e.hour;(Z!==a||!pt)&&(n.night=v.day===void 0?dt.altitude<=0:!v.day,n.night&&n.through==="other"&&(n.through="any"),pt=!1),Z=a,s("back").querySelector("span").textContent={world:"回到楼下",roof:"回到屋顶",room:"回到屋里"}[v.from]||"返回",s("legacy").hidden=!v.ledger;let r=y.selected(),o=(v.hint&&T.find(l=>Math.hypot(l.p[0]-v.hint[0],l.p[1]-v.hint[1])<4))?.id||v.id||((v.from==="roof"||v.from==="room")&&r?.id!==bt?r?.id:null);o&&x.some(l=>l.id===o)&&(Ct(),N=null,n.selected=o,bt=o,$=!0),k.showModal(),Rt(),Ut(),vt||(vt=re(Ut)),vt.observe(E)}return{show:Ce,active:()=>k.open,destroy(){St(),vt?.disconnect(),cancelAnimationFrame(It),k.remove()}}}export{je as district};
