var O0=Object.defineProperty;var dh=(n,t)=>()=>(n&&(t=n(n=0)),t);var B0=(n,t)=>{for(var e in t)O0(n,e,{get:t[e],enumerable:!0})};function z0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function k0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ar(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wd(){let n=Ar("canvas");return n.style.display="block",n}function _u(...n){let t="THREE."+n.shift();Er?Er("log",t,...n):console.log(t,...n)}function Xd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xt(...n){n=Xd(n);let t="THREE."+n.shift();if(Er)Er("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Zt(...n){n=Xd(n);let t="THREE."+n.shift();if(Er)Er("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Po(...n){let t=n.join(" ");t in Uf||(Uf[t]=!0,Xt(...n))}function qd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function js(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function vu(n,t){return(n%t+t)%t}function V0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function G0(n,t,e){return n!==t?(e-n)/(t-n):0}function Lo(n,t,e){return(1-e)*n+e*t}function H0(n,t,e,i){return Lo(n,t,1-Math.exp(-e*i))}function W0(n,t=1){return t-Math.abs(vu(n,t*2)-t)}function X0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function q0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Y0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Z0(n,t){return n+Math.random()*(t-n)}function J0(n){return n*(.5-Math.random())}function K0(n){n!==void 0&&(Ff=n);let t=Ff+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $0(n){return n*Io}function j0(n){return n*Cr}function Q0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function tm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function em(n,t,e,i,s){let r=Math.cos,o=Math.sin,l=r(e/2),c=o(e/2),a=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(l*h,c*u,c*f,l*a);break;case"YZY":n.set(c*f,l*h,c*u,l*a);break;case"ZXZ":n.set(c*u,c*f,l*h,l*a);break;case"XZX":n.set(l*h,c*m,c*d,l*a);break;case"YXY":n.set(c*d,l*h,c*m,l*a);break;case"ZYZ":n.set(c*m,c*d,l*h,l*a);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zd(n,t){if(t.constructor===Float32Array)return n;let e=bu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Jd(n,t){if(t.constructor===Float32Array)return n;let e=bu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function nm(){let n={enabled:!0,workingColorSpace:Fo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fo]:{primaries:t,whitePoint:i,transfer:Oo,toXYZ:Bf,fromXYZ:zf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:i,transfer:be,toXYZ:Bf,fromXYZ:zf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function gh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?El.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}function vh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function Eh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Bs.fromArray(n,r);let l=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),c=t.dot(Bs),a=e.dot(Bs),h=i.dot(Bs);if(Math.max(-Math.max(c,a,h),Math.min(c,a,h))>l)return!1}return!0}function _m(n,t,e,i,s,r,o,l){let c;if(t.side===on?c=i.intersectTriangle(o,r,s,!0,l):c=i.intersectTriangle(s,r,o,t.side===si,l),c===null)return null;ol.copy(l),ol.applyMatrix4(n.matrixWorld);let a=e.ray.origin.distanceTo(ol);return a<e.near||a>e.far?null:{distance:a,point:ol.clone(),object:n}}function al(n,t,e,i,s,r,o,l,c,a){n.getVertexPosition(l,nl),n.getVertexPosition(c,il),n.getVertexPosition(a,sl);let h=_m(n,t,e,i,nl,il,sl,Kf);if(h){let u=new N;xs.getBarycoord(Kf,nl,il,sl,u),s&&(h.uv=xs.getInterpolatedAttribute(s,l,c,a,u,new mt)),r&&(h.uv1=xs.getInterpolatedAttribute(r,l,c,a,u,new mt)),o&&(h.normal=xs.getInterpolatedAttribute(o,l,c,a,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:c,c:a,normal:new N,materialIndex:0};xs.getNormal(nl,il,sl,f.normal),h.face=f,h.barycoord=u}return h}function Mu(){let n=0,t=0,e=0,i=0;function s(r,o,l,c){n=r,t=l,e=-3*r+3*o-2*l-c,i=2*r-2*o+l+c}return{initCatmullRom:function(r,o,l,c,a){s(o,l,a*(l-r),a*(c-o))},initNonuniformCatmullRom:function(r,o,l,c,a,h,u){let f=(o-r)/a-(l-r)/(a+h)+(l-o)/h,d=(l-o)/h-(c-o)/(h+u)+(c-l)/u;f*=h,d*=h,s(o,l,f,d)},calc:function(r){let o=r*r,l=o*r;return n+t*r+e*o+i*l}}}function nd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,l=n*n,c=n*l;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*l+r*n+e}function bm(n,t){let e=1-n;return e*e*t}function Mm(n,t){return 2*(1-n)*n*t}function Sm(n,t){return n*n*t}function Do(n,t,e,i){return bm(n,t)+Mm(n,e)+Sm(n,i)}function wm(n,t){let e=1-n;return e*e*e*t}function Tm(n,t){let e=1-n;return 3*e*e*n*t}function Am(n,t){return 3*(1-n)*n*n*t}function Em(n,t){return n*n*n*t}function No(n,t,e,i,s){return wm(n,t)+Tm(n,e)+Am(n,i)+Em(n,s)}function Cm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=$d(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,c,a;if(i&&(r=Dm(n,t,r,e)),n.length>80*e){l=n[0],c=n[1];let h=l,u=c;for(let f=e;f<s;f+=e){let d=n[f],m=n[f+1];d<l&&(l=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}a=Math.max(h-l,u-c),a=a!==0?32767/a:0}return Qo(r,o,e,l,c,a,0),o}function $d(n,t,e,i,s){let r;if(s===Wm(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=id(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=id(o/i|0,n[o],n[o+1],r);return r&&Nr(r,r.next)&&(ea(r),r=r.next),r}function Xs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Nr(e,e.next)||Le(e.prev,e,e.next)===0)){if(ea(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Qo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Bm(n,i,s,r);let l=n;for(;n.prev!==n.next;){let c=n.prev,a=n.next;if(r?Pm(n,i,s,r):Rm(n)){t.push(c.i,n.i,a.i),ea(n),n=a.next,l=a.next;continue}if(n=a,n===l){o?o===1?(n=Im(Xs(n),t),Qo(n,t,e,i,s,r,2)):o===2&&Lm(n,t,e,i,s,r):Qo(Xs(n),t,e,i,s,r,1);break}}}function Rm(n){let t=n.prev,e=n,i=n.next;if(Le(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,l=t.y,c=e.y,a=i.y,h=Math.min(s,r,o),u=Math.min(l,c,a),f=Math.max(s,r,o),d=Math.max(l,c,a),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ro(s,l,r,c,o,a,m.x,m.y)&&Le(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Pm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Le(s,r,o)>=0)return!1;let l=s.x,c=r.x,a=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(l,c,a),m=Math.min(h,u,f),_=Math.max(l,c,a),p=Math.max(h,u,f),g=kh(d,m,t,e,i),b=kh(_,p,t,e,i),w=n.prevZ,v=n.nextZ;for(;w&&w.z>=g&&v&&v.z<=b;){if(w.x>=d&&w.x<=_&&w.y>=m&&w.y<=p&&w!==s&&w!==o&&Ro(l,h,c,u,a,f,w.x,w.y)&&Le(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=d&&v.x<=_&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Ro(l,h,c,u,a,f,v.x,v.y)&&Le(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=g;){if(w.x>=d&&w.x<=_&&w.y>=m&&w.y<=p&&w!==s&&w!==o&&Ro(l,h,c,u,a,f,w.x,w.y)&&Le(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Ro(l,h,c,u,a,f,v.x,v.y)&&Le(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Im(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Nr(i,s)&&Qd(i,e,e.next,s)&&ta(i,s)&&ta(s,i)&&(t.push(i.i,e.i,s.i),ea(e),ea(e.next),e=n=s),e=e.next}while(e!==n);return Xs(e)}function Lm(n,t,e,i,s,r){let o=n;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&Vm(o,l)){let c=tp(o,l);o=Xs(o,o.next),c=Xs(c,c.next),Qo(o,t,e,i,s,r,0),Qo(c,t,e,i,s,r,0);return}l=l.next}o=o.next}while(o!==n)}function Dm(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*i,c=r<o-1?t[r+1]*i:n.length,a=$d(n,l,c,i,!1);a===a.next&&(a.steiner=!0),s.push(km(a))}s.sort(Nm);for(let r=0;r<s.length;r++)e=Um(s[r],e);return e}function Nm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Um(n,t){let e=Fm(n,t);if(!e)return t;let i=tp(e,n);return Xs(i,i.next),Xs(e,e.next)}function Fm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Nr(n,e))return e;do{if(Nr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,c=o.x,a=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&jd(s<a?i:r,s,c,a,s<a?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);ta(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Om(o,e)))&&(o=e,h=u)}e=e.next}while(e!==l);return o}function Om(n,t){return Le(n.prev,n,t.prev)<0&&Le(t.next,n,n.next)<0}function Bm(n,t,e,i){let s=n;do s.z===0&&(s.z=kh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,zm(s)}function zm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,l=0;for(let a=0;a<e&&(l++,o=o.nextZ,!!o);a++);let c=e;for(;l>0||c>0&&o;)l!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,l--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function kh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function km(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function jd(n,t,e,i,s,r,o,l){return(s-o)*(t-l)>=(n-o)*(r-l)&&(n-o)*(i-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(i-l)}function Ro(n,t,e,i,s,r,o,l){return!(n===o&&t===l)&&jd(n,t,e,i,s,r,o,l)}function Vm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Gm(n,t)&&(ta(n,t)&&ta(t,n)&&Hm(n,t)&&(Le(n.prev,n,t.prev)||Le(n,t.prev,t))||Nr(n,t)&&Le(n.prev,n,n.next)>0&&Le(t.prev,t,t.next)>0)}function Le(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Nr(n,t){return n.x===t.x&&n.y===t.y}function Qd(n,t,e,i){let s=ul(Le(n,t,e)),r=ul(Le(n,t,i)),o=ul(Le(e,i,n)),l=ul(Le(e,i,t));return!!(s!==r&&o!==l||s===0&&hl(n,e,t)||r===0&&hl(n,i,t)||o===0&&hl(e,n,i)||l===0&&hl(e,t,i))}function hl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ul(n){return n>0?1:n<0?-1:0}function Gm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Qd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ta(n,t){return Le(n.prev,n,n.next)<0?Le(n,t,n.next)>=0&&Le(n,n.prev,t)>=0:Le(n,t,n.prev)<0||Le(n,n.next,t)<0}function Hm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function tp(n,t){let e=Vh(n.i,n.x,n.y),i=Vh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function id(n,t,e,i){let s=Vh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ea(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}function sd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function rd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function qm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(od(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(od(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function xn(n){let t={};for(let e=0;e<n.length;e++){let i=Qs(n[e]);for(let s in i)t[s]=i[s]}return t}function od(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ym(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Su(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}function yr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function fl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function np(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Km(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function $m(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let l=np(r,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let c=Km(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}function ad(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function ld(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function cd(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function dd(n,t){return n.distance-t.distance}function Wh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,l=r.length;o<l;o++)Wh(r[o],t,e,!0)}}function Au(n,t,e,i){let s=o1(i);switch(e){case uu:return n*t;case Vr:return n*t/s.components*s.byteLength;case ac:return n*t/s.components*s.byteLength;case Ms:return n*t*2/s.components*s.byteLength;case lc:return n*t*2/s.components*s.byteLength;case fu:return n*t*3/s.components*s.byteLength;case mi:return n*t*4/s.components*s.byteLength;case Gr:return n*t*4/s.components*s.byteLength;case ca:case ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ua:case fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hc:case fc:return Math.max(n,16)*Math.max(t,8)/4;case cc:case uc:return Math.max(n,8)*Math.max(t,8)/2;case dc:case pc:case gc:case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mc:case da:case _c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Dc:case Nc:case Uc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Fc:case Oc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case pa:case Bc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o1(n){switch(n){case En:case au:return{byteLength:1,components:1};case kr:case lu:case Jn:return{byteLength:2,components:1};case rc:case oc:return{byteLength:2,components:4};case an:case sc:case ri:return{byteLength:4,components:1};case cu:case hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var $l,pd,qh,md,aa,gd,Or,si,on,An,Js,Br,Yh,Zh,Jh,jl,is,xd,_d,vd,yd,bd,Ql,Md,Sd,Kh,$h,wd,tc,Td,Ad,Ed,Cd,Rd,Pd,Id,_l,vl,yl,Tr,bl,Ml,Sl,wl,jh,Ld,Dd,Ri,Qh,tu,eu,nu,iu,su,ru,ou,Ks,zr,ec,nc,Gs,jn,Tl,Qe,Nd,la,Ue,ic,Zn,En,au,lu,kr,sc,an,ri,Jn,rc,oc,$s,cu,hu,uu,fu,mi,$i,ss,Vr,ac,Ms,lc,Gr,ca,ha,ua,fa,cc,hc,uc,fc,dc,pc,mc,gc,xc,da,_c,vc,yc,bc,Mc,Sc,wc,Tc,Ac,Ec,Cc,Rc,Pc,Ic,Lc,Dc,Nc,Uc,Fc,Oc,pa,Bc,Uo,Al,ml,Fh,Oh,Bh,zh,Ud,du,Fd,gi,sn,Fo,Oo,be,gl,Od,Bd,zd,kd,pu,Vd,Gd,mu,gu,Hd,xu,ma,Qn,Bo,Uf,Er,Yd,Ai,pn,Ff,Io,Cr,zc,Eu,mt,Ei,Cu,N,ph,Of,Ru,qt,mh,Bf,zf,he,cr,El,im,Rr,sm,xh,gn,Pu,de,Cl,Ge,zo,Rl,Kl,jt,hr,hi,rm,om,fs,qa,Hn,kf,Vf,Ci,Pr,am,Gf,ur,Xi,Ya,So,lm,cm,Hf,Wf,Xf,qf,hm,fr,_h,ei,ti,um,Ir,Kd,ds,Za,ue,mn,ji,ui,qi,yh,Yi,dr,pr,Yf,bh,Mh,Sh,wh,Th,Ah,xs,Tn,Zi,fi,Ja,mr,gr,xr,ps,ms,Os,wo,Ka,$a,Bs,Ve,ja,fm,Dn,ko,Vo,Qt,dm,To,Ch,_s,pm,$n,Rh,_r,Wn,Ao,je,Te,Ph,mm,gm,wn,xm,Hs,Ji,Ih,Qa,tl,Go,Nn,Zf,zs,el,Jf,nl,il,sl,Lh,rl,Kf,ol,Ae,Qi,Ws,vr,$f,ll,jf,vm,Eo,Co,Ho,ks,ym,cl,di,Qf,Pl,Wo,Xo,Xn,qo,Yo,ni,ts,qn,Lr,Il,td,ed,Dh,Nh,Uh,Dr,Zo,Ll,Jo,Dl,Ko,$o,jo,Nl,Ul,pi,Un,Gh,Vs,ii,Xm,qs,Fn,Ys,es,na,ep,Zm,Jm,tn,Fl,Ol,Bl,vs,zl,kl,Vl,Gl,Yn,ys,Hl,Wl,Xl,ia,bs,ql,xl,Yl,ip,Ur,br,Zl,sa,dl,pl,Ti,ra,gs,hd,ud,rn,ns,oa,Mr,Sr,Fr,Jl,wu,jm,Tu,Qm,t1,e1,n1,i1,s1,r1,Hh,Ce,dv,fd,Zs,Iu,Xh,Lu=dh(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */$l="187",pd=0,qh=1,md=2,aa=1,gd=2,Or=3,si=0,on=1,An=2,Js=0,Br=1,Yh=2,Zh=3,Jh=4,jl=5,is=100,xd=101,_d=102,vd=103,yd=104,bd=200,Ql=201,Md=202,Sd=203,Kh=204,$h=205,wd=206,tc=207,Td=208,Ad=209,Ed=210,Cd=211,Rd=212,Pd=213,Id=214,_l=0,vl=1,yl=2,Tr=3,bl=4,Ml=5,Sl=6,wl=7,jh=0,Ld=1,Dd=2,Ri=0,Qh=1,tu=2,eu=3,nu=4,iu=5,su=6,ru=7,ou=300,Ks=301,zr=302,ec=303,nc=304,Gs=1e3,jn=1001,Tl=1002,Qe=1003,Nd=1004,la=1005,Ue=1006,ic=1007,Zn=1008,En=1009,au=1010,lu=1011,kr=1012,sc=1013,an=1014,ri=1015,Jn=1016,rc=1017,oc=1018,$s=1020,cu=35902,hu=35899,uu=1021,fu=1022,mi=1023,$i=1026,ss=1027,Vr=1028,ac=1029,Ms=1030,lc=1031,Gr=1033,ca=33776,ha=33777,ua=33778,fa=33779,cc=35840,hc=35841,uc=35842,fc=35843,dc=36196,pc=37492,mc=37496,gc=37488,xc=37489,da=37490,_c=37491,vc=37808,yc=37809,bc=37810,Mc=37811,Sc=37812,wc=37813,Tc=37814,Ac=37815,Ec=37816,Cc=37817,Rc=37818,Pc=37819,Ic=37820,Lc=37821,Dc=36492,Nc=36494,Uc=36495,Fc=36283,Oc=36284,pa=36285,Bc=36286,Uo=2300,Al=2301,ml=2302,Fh=2303,Oh=2400,Bh=2401,zh=2402,Ud=3200,du=0,Fd=1,gi="",sn="srgb",Fo="srgb-linear",Oo="linear",be="srgb",gl=7680,Od=519,Bd=512,zd=513,kd=514,pu=515,Vd=516,Gd=517,mu=518,gu=519,Hd=35044,xu=35048,ma="300 es",Qn=2e3,Bo=2001;Uf={},Er=null;Yd={[_l]:_l,[yl]:Sl,[bl]:bl,[Tr]:Ml,[vl]:vl,[Sl]:yl,[wl]:wl,[Ml]:Tr},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ff=1234567,Io=Math.PI/180,Cr=180/Math.PI;zc={DEG2RAD:Io,RAD2DEG:Cr,generateUUID:js,clamp:oe,euclideanModulo:vu,mapLinear:V0,inverseLerp:G0,lerp:Lo,damp:H0,pingpong:W0,smoothstep:X0,smootherstep:q0,randInt:Y0,randFloat:Z0,randFloatSpread:J0,seededRandom:K0,degToRad:$0,radToDeg:j0,isPowerOfTwo:Q0,ceilPowerOfTwo:tm,floorPowerOfTwo:yu,setQuaternionFromProperEuler:em,normalize:Jd,denormalize:Zd},Eu=class Eu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Eu.prototype.isVector2=!0;mt=Eu,Ei=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,l){let c=i[s+0],a=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(u!==_||c!==f||a!==d||h!==m){let p=c*f+a*d+h*m+u*_;p<0&&(f=-f,d=-d,m=-m,_=-_,p=-p);let g=1-l;if(p<.9995){let b=Math.acos(p),w=Math.sin(b);g=Math.sin(g*b)/w,l=Math.sin(l*b)/w,c=c*g+f*l,a=a*g+d*l,h=h*g+m*l,u=u*g+_*l}else{c=c*g+f*l,a=a*g+d*l,h=h*g+m*l,u=u*g+_*l;let b=1/Math.sqrt(c*c+a*a+h*h+u*u);c*=b,a*=b,h*=b,u*=b}}t[e]=c,t[e+1]=a,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let l=i[s],c=i[s+1],a=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=l*m+h*u+c*d-a*f,t[e+1]=c*m+h*f+a*u-l*d,t[e+2]=a*m+h*d+l*f-c*u,t[e+3]=h*m-l*u-c*f-a*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,c=Math.sin,a=l(i/2),h=l(s/2),u=l(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+a*d*m,this._y=a*d*u-f*h*m,this._z=a*h*m+f*d*u,this._w=a*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+a*d*m,this._y=a*d*u-f*h*m,this._z=a*h*m-f*d*u,this._w=a*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-a*d*m,this._y=a*d*u+f*h*m,this._z=a*h*m+f*d*u,this._w=a*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-a*d*m,this._y=a*d*u+f*h*m,this._z=a*h*m-f*d*u,this._w=a*h*u+f*d*m;break;case"YZX":this._x=f*h*u+a*d*m,this._y=a*d*u+f*h*m,this._z=a*h*m-f*d*u,this._w=a*h*u-f*d*m;break;case"XZY":this._x=f*h*u-a*d*m,this._y=a*d*u-f*h*m,this._z=a*h*m+f*d*u,this._w=a*h*u+f*d*m;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],l=e[5],c=e[9],a=e[2],h=e[6],u=e[10],f=i+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-a)*d,this._z=(o-s)*d}else if(i>l&&i>u){let d=2*Math.sqrt(1+i-l-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+a)/d}else if(l>u){let d=2*Math.sqrt(1+l-i-u);this._w=(r-a)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-l);this._w=(o-s)/d,this._x=(r+a)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,l=e._x,c=e._y,a=e._z,h=e._w;return this._x=i*h+o*l+s*a-r*c,this._y=s*h+o*c+r*l-i*a,this._z=r*h+o*a+i*c-s*l,this._w=o*h-i*l-s*c-r*a,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let c=1-e;if(l<.9995){let a=Math.acos(l),h=Math.sin(a);c=Math.sin(c*a)/h,e=Math.sin(e*a)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Cu=class Cu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Of.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Of.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,l=t.z,c=t.w,a=2*(o*s-l*i),h=2*(l*e-r*s),u=2*(r*i-o*e);return this.x=e+c*a+o*u-l*h,this.y=i+c*h+l*a-r*u,this.z=s+c*u+r*h-o*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*o-i*c,this.z=i*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ph.copy(this).projectOnVector(t),this.sub(ph)}reflect(t){return this.sub(ph.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cu.prototype.isVector3=!0;N=Cu,ph=new N,Of=new Ei,Ru=class Ru{constructor(t,e,i,s,r,o,l,c,a){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,l,c,a)}set(t,e,i,s,r,o,l,c,a){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],l=i[3],c=i[6],a=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],_=s[0],p=s[3],g=s[6],b=s[1],w=s[4],v=s[7],S=s[2],y=s[5],x=s[8];return r[0]=o*_+l*b+c*S,r[3]=o*p+l*w+c*y,r[6]=o*g+l*v+c*x,r[1]=a*_+h*b+u*S,r[4]=a*p+h*w+u*y,r[7]=a*g+h*v+u*x,r[2]=f*_+d*b+m*S,r[5]=f*p+d*w+m*y,r[8]=f*g+d*v+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],h=t[8];return e*o*h-e*l*a-i*r*h+i*l*c+s*r*a-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],h=t[8],u=h*o-l*a,f=l*c-h*r,d=a*r-o*c,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*a-h*i)*_,t[2]=(l*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-l*e)*_,t[6]=d*_,t[7]=(i*c-a*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,l){let c=Math.cos(r),a=Math.sin(r);return this.set(i*c,i*a,-i*(c*o+a*l)+o+t,-s*a,s*c,-s*(-a*o+c*l)+l+e,0,0,1),this}scale(t,e){return Po("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mh.makeScale(t,e)),this}rotate(t){return Po("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mh.makeRotation(-t)),this}translate(t,e){return Po("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ru.prototype.isMatrix3=!0;qt=Ru,mh=new qt,Bf=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zf=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he=nm();El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{cr===void 0&&(cr=Ar("canvas")),cr.width=t.width,cr.height=t.height;let s=cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=cr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},im=0,Rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(gh(s[o].image)):r.push(gh(s[o]))}else r=gh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};sm=0,xh=new N,gn=class n extends Ai{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=jn,s=jn,r=Ue,o=Zn,l=mi,c=En,a=n.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=js(),this.name="",this.source=new Rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=a,this.format=l,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xh).x}get height(){return this.source.getSize(xh).y}get depth(){return this.source.getSize(xh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case Tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case Tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=ou;gn.DEFAULT_ANISOTROPY=1;Pu=class Pu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,a=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],_=c[2],p=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+p)<.1&&Math.abs(a+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(a+1)/2,v=(d+1)/2,S=(g+1)/2,y=(h+f)/4,x=(u+_)/4,M=(m+p)/4;return w>v&&w>S?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=y/i,r=x/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=y/s,r=M/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=M/r),this.set(i,s,r,e),this}let b=Math.sqrt((p-m)*(p-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-m)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((a+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pu.prototype.isVector4=!0;de=Pu,Cl=class extends Ai{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends Cl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},zo=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Rl=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Kl=class Kl{constructor(t,e,i,s,r,o,l,c,a,h,u,f,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,l,c,a,h,u,f,d,m,_,p)}set(t,e,i,s,r,o,l,c,a,h,u,f,d,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=c,g[2]=a,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/hr.setFromMatrixColumn(t,0).length(),r=1/hr.setFromMatrixColumn(t,1).length(),o=1/hr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),a=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=l*h,_=l*u;e[0]=c*h,e[4]=-c*u,e[8]=a,e[1]=d+m*a,e[5]=f-_*a,e[9]=-l*c,e[2]=_-f*a,e[6]=m+d*a,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=a*h,_=a*u;e[0]=f+_*l,e[4]=m*l-d,e[8]=o*a,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=d*l-m,e[6]=_+f*l,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=a*h,_=a*u;e[0]=f-_*l,e[4]=-o*u,e[8]=m+d*l,e[1]=d+m*l,e[5]=o*h,e[9]=_-f*l,e[2]=-o*a,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=l*h,_=l*u;e[0]=c*h,e[4]=m*a-d,e[8]=f*a+_,e[1]=c*u,e[5]=_*a+f,e[9]=d*a-m,e[2]=-a,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*a,m=l*c,_=l*a;e[0]=c*h,e[4]=_-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-a*h,e[6]=d*u+m,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*c,d=o*a,m=l*c,_=l*a;e[0]=c*h,e[4]=-u,e[8]=a*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=l*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rm,t,om)}lookAt(t,e,i){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),fs.crossVectors(i,Hn),fs.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),fs.crossVectors(i,Hn)),fs.normalize(),qa.crossVectors(Hn,fs),s[0]=fs.x,s[4]=qa.x,s[8]=Hn.x,s[1]=fs.y,s[5]=qa.y,s[9]=Hn.y,s[2]=fs.z,s[6]=qa.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],l=i[4],c=i[8],a=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],_=i[6],p=i[10],g=i[14],b=i[3],w=i[7],v=i[11],S=i[15],y=s[0],x=s[4],M=s[8],T=s[12],E=s[1],R=s[5],D=s[9],V=s[13],P=s[2],L=s[6],z=s[10],U=s[14],G=s[3],W=s[7],Y=s[11],Q=s[15];return r[0]=o*y+l*E+c*P+a*G,r[4]=o*x+l*R+c*L+a*W,r[8]=o*M+l*D+c*z+a*Y,r[12]=o*T+l*V+c*U+a*Q,r[1]=h*y+u*E+f*P+d*G,r[5]=h*x+u*R+f*L+d*W,r[9]=h*M+u*D+f*z+d*Y,r[13]=h*T+u*V+f*U+d*Q,r[2]=m*y+_*E+p*P+g*G,r[6]=m*x+_*R+p*L+g*W,r[10]=m*M+_*D+p*z+g*Y,r[14]=m*T+_*V+p*U+g*Q,r[3]=b*y+w*E+v*P+S*G,r[7]=b*x+w*R+v*L+S*W,r[11]=b*M+w*D+v*z+S*Y,r[15]=b*T+w*V+v*U+S*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],l=t[5],c=t[9],a=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],_=t[7],p=t[11],g=t[15],b=c*d-a*f,w=l*d-a*u,v=l*f-c*u,S=o*d-a*h,y=o*f-c*h,x=o*u-l*h;return e*(_*b-p*w+g*v)-i*(m*b-p*S+g*y)+s*(m*w-_*S+g*x)-r*(m*v-_*y+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],a=t[6],h=t[10];return e*(o*h-l*a)-i*(r*h-l*c)+s*(r*a-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],_=t[13],p=t[14],g=t[15],b=e*l-i*o,w=e*c-s*o,v=e*a-r*o,S=i*c-s*l,y=i*a-r*l,x=s*a-r*c,M=h*_-u*m,T=h*p-f*m,E=h*g-d*m,R=u*p-f*_,D=u*g-d*_,V=f*g-d*p,P=b*V-w*D+v*R+S*E-y*T+x*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return t[0]=(l*V-c*D+a*R)*L,t[1]=(s*D-i*V-r*R)*L,t[2]=(_*x-p*y+g*S)*L,t[3]=(f*y-u*x-d*S)*L,t[4]=(c*E-o*V-a*T)*L,t[5]=(e*V-s*E+r*T)*L,t[6]=(p*v-m*x-g*w)*L,t[7]=(h*x-f*v+d*w)*L,t[8]=(o*D-l*E+a*M)*L,t[9]=(i*E-e*D-r*M)*L,t[10]=(m*y-_*v+g*b)*L,t[11]=(u*v-h*y-d*b)*L,t[12]=(l*T-o*R-c*M)*L,t[13]=(e*R-i*T+s*M)*L,t[14]=(_*w-m*S-p*b)*L,t[15]=(h*S-u*w+f*b)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,l=t.y,c=t.z,a=r*o,h=r*l;return this.set(a*o+i,a*l-s*c,a*c+s*l,0,a*l+s*c,h*l+i,h*c-s*o,0,a*c-s*l,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,l=e._z,c=e._w,a=r+r,h=o+o,u=l+l,f=r*a,d=r*h,m=r*u,_=o*h,p=o*u,g=l*u,b=c*a,w=c*h,v=c*u,S=i.x,y=i.y,x=i.z;return s[0]=(1-(_+g))*S,s[1]=(d+v)*S,s[2]=(m-w)*S,s[3]=0,s[4]=(d-v)*y,s[5]=(1-(f+g))*y,s[6]=(p+b)*y,s[7]=0,s[8]=(m+w)*x,s[9]=(p-b)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=hr.set(s[0],s[1],s[2]).length(),l=hr.set(s[4],s[5],s[6]).length(),c=hr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hi.copy(this);let a=1/o,h=1/l,u=1/c;return hi.elements[0]*=a,hi.elements[1]*=a,hi.elements[2]*=a,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,e.setFromRotationMatrix(hi),i.x=o,i.y=l,i.z=c,this}makePerspective(t,e,i,s,r,o,l=Qn,c=!1){let a=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(l===Qn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===Bo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=h,a[4]=0,a[8]=f,a[12]=0,a[1]=0,a[5]=u,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=m,a[14]=_,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,i,s,r,o,l=Qn,c=!1){let a=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,_;if(c)m=1/(o-r),_=o/(o-r);else if(l===Qn)m=-2/(o-r),_=-(o+r)/(o-r);else if(l===Bo)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=h,a[4]=0,a[8]=0,a[12]=f,a[1]=0,a[5]=u,a[9]=0,a[13]=d,a[2]=0,a[6]=0,a[10]=m,a[14]=_,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Kl.prototype.isMatrix4=!0;jt=Kl,hr=new N,hi=new jt,rm=new N(0,0,0),om=new N(1,1,1),fs=new N,qa=new N,Hn=new N,kf=new jt,Vf=new Ei,Ci=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],c=s[1],a=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,a),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,a)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,a),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,a),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return kf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vf.setFromEuler(this),this.setFromQuaternion(Vf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";Pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},am=0,Gf=new N,ur=new Ei,Xi=new jt,Ya=new N,So=new N,lm=new N,cm=new Ei,Hf=new N(1,0,0),Wf=new N(0,1,0),Xf=new N(0,0,1),qf={type:"added"},hm={type:"removed"},fr={type:"childadded",child:null},_h={type:"childremoved",child:null},ei=class n extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Ci,i=new Ei,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new qt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(Hf,t)}rotateY(t){return this.rotateOnAxis(Wf,t)}rotateZ(t){return this.rotateOnAxis(Xf,t)}translateOnAxis(t,e){return Gf.copy(t).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hf,t)}translateY(t){return this.translateOnAxis(Wf,t)}translateZ(t){return this.translateOnAxis(Xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ya.copy(t):Ya.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(So,Ya,this.up):Xi.lookAt(Ya,So,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Xi),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qf),fr.child=t,this.dispatchEvent(fr),fr.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hm),_h.child=t,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qf),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,t,lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let a=0,h=c.length;a<h;a++){let u=c[a];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,a=this.material.length;c<a;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),a=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),a.length>0&&(i.textures=a),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(l){let c=[];for(let a in l){let h=l[a];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ei.DEFAULT_UP=new N(0,1,0);ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ti=class extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},um={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,l=this._targetRay,c=this._grip,a=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(a&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),g=this._getHandJoint(a,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=a.joints["index-finger-tip"],u=a.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;a.inputState.pinching&&f>d+m?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!a.inputState.pinching&&f<=d-m&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(um)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),a!==null&&(a.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ti;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Za={h:0,s:0,l:0};ue=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=vu(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=vh(o,r,t+1/3),this.g=vh(o,r,t),this.b=vh(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function i(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let i=Kd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return he.workingToColorSpace(mn.copy(this),t),Math.round(oe(mn.r*255,0,255))*65536+Math.round(oe(mn.g*255,0,255))*256+Math.round(oe(mn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(mn.copy(this),e);let i=mn.r,s=mn.g,r=mn.b,o=Math.max(i,s,r),l=Math.min(i,s,r),c,a,h=(l+o)/2;if(l===o)c=0,a=0;else{let u=o-l;switch(a=h<=.5?u/(o+l):u/(2-o-l),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=a,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=sn){he.workingToColorSpace(mn.copy(this),t);let e=mn.r,i=mn.g,s=mn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(Za);let i=Lo(ds.h,Za.h,e),s=Lo(ds.s,Za.s,e),r=Lo(ds.l,Za.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new ue;ue.NAMES=Kd;ji=class extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new N,qi=new N,yh=new N,Yi=new N,dr=new N,pr=new N,Yf=new N,bh=new N,Mh=new N,Sh=new N,wh=new de,Th=new de,Ah=new de,xs=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ui.subVectors(s,e),qi.subVectors(i,e),yh.subVectors(t,e);let o=ui.dot(ui),l=ui.dot(qi),c=ui.dot(yh),a=qi.dot(qi),h=qi.dot(yh),u=o*a-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(a*c-l*h)*f,m=(o*h-l*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,i,s,r,o,l,c){return this.getBarycoord(t,e,i,s,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yi.x),c.addScaledVector(o,Yi.y),c.addScaledVector(l,Yi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return wh.setScalar(0),Th.setScalar(0),Ah.setScalar(0),wh.fromBufferAttribute(t,e),Th.fromBufferAttribute(t,i),Ah.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wh,r.x),o.addScaledVector(Th,r.y),o.addScaledVector(Ah,r.z),o}static isFrontFacing(t,e,i,s){return ui.subVectors(i,e),qi.subVectors(t,e),ui.cross(qi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),ui.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,l;dr.subVectors(s,i),pr.subVectors(r,i),bh.subVectors(t,i);let c=dr.dot(bh),a=pr.dot(bh);if(c<=0&&a<=0)return e.copy(i);Mh.subVectors(t,s);let h=dr.dot(Mh),u=pr.dot(Mh);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*a;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(i).addScaledVector(dr,o);Sh.subVectors(t,r);let d=dr.dot(Sh),m=pr.dot(Sh);if(m>=0&&d<=m)return e.copy(r);let _=d*a-c*m;if(_<=0&&a>=0&&m<=0)return l=a/(a-m),e.copy(i).addScaledVector(pr,l);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Yf.subVectors(r,s),l=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Yf,l);let g=1/(p+_+f);return o=_*g,l=f*g,e.copy(i).addScaledVector(dr,o).addScaledVector(pr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ja.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ja.copy(i.boundingBox)),Ja.applyMatrix4(t.matrixWorld),this.union(Ja)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wo),Ka.subVectors(this.max,wo),mr.subVectors(t.a,wo),gr.subVectors(t.b,wo),xr.subVectors(t.c,wo),ps.subVectors(gr,mr),ms.subVectors(xr,gr),Os.subVectors(mr,xr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Os.z,Os.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Os.z,0,-Os.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Os.y,Os.x,0];return!Eh(e,mr,gr,xr,Ka)||(e=[1,0,0,0,1,0,0,0,1],!Eh(e,mr,gr,xr,Ka))?!1:($a.crossVectors(ps,ms),e=[$a.x,$a.y,$a.z],Eh(e,mr,gr,xr,Ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zi=[new N,new N,new N,new N,new N,new N,new N,new N],fi=new N,Ja=new Tn,mr=new N,gr=new N,xr=new N,ps=new N,ms=new N,Os=new N,wo=new N,Ka=new N,$a=new N,Bs=new N;Ve=new N,ja=new mt,fm=0,Dn=class extends Ai{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hd,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=t!==void 0?bu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ja.fromBufferAttribute(this,e),ja.applyMatrix3(t),this.setXY(e,ja.x,ja.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jd(t,this.array)}},ko=class extends Dn{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Vo=class extends Dn{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Qt=class extends Dn{constructor(t,e,i){super(new Float32Array(t),e,i)}},dm=new Tn,To=new N,Ch=new N,_s=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):dm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;To.subVectors(t,this.center);let e=To.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(To,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ch.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(To.copy(t.center).add(Ch)),this.expandByPoint(To.copy(t.center).sub(Ch))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pm=0,$n=new jt,Rh=new ei,_r=new N,Wn=new Tn,Ao=new Tn,je=new N,Te=class n extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(z0(t)?Vo:ko)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,i){return $n.makeTranslation(t,e,i),this.applyMatrix4($n),this}scale(t,e,i){return $n.makeScale(t,e,i),this.applyMatrix4($n),this}lookAt(t){return Rh.lookAt(t),Rh.updateMatrix(),this.applyMatrix4(Rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Ao.setFromBufferAttribute(l),this.morphTargetsRelative?(je.addVectors(Wn.min,Ao.min),Wn.expandByPoint(je),je.addVectors(Wn.max,Ao.max),Wn.expandByPoint(je)):(Wn.expandByPoint(Ao.min),Wn.expandByPoint(Ao.max))}Wn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],c=this.morphTargetsRelative;for(let a=0,h=l.count;a<h;a++)je.fromBufferAttribute(l,a),c&&(_r.fromBufferAttribute(t,a),je.add(_r)),s=Math.max(s,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Dn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let l=[],c=[],a=new Uint8Array(i.count);for(let T=0;T<i.count;T++)l[T]=new N,c[T]=new N;let h=new N,u=new N,f=new N,d=new mt,m=new mt,_=new mt,p=new N,g=new N;function b(T,E,R){a[T]=a[E]=a[R]=1,h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,R),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,R),u.sub(h),f.sub(h),m.sub(d),_.sub(d);let D=1/(m.x*_.y-_.x*m.y);isFinite(D)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(D),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(D),l[T].add(p),l[E].add(p),l[R].add(p),c[T].add(g),c[E].add(g),c[R].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,E=w.length;T<E;++T){let R=w[T],D=R.start,V=R.count;for(let P=D,L=D+V;P<L;P+=3)b(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new N,S=new N,y=new N,x=new N;function M(T){y.fromBufferAttribute(s,T),x.copy(y);let E=l[T];v.copy(E),v.sub(y.multiplyScalar(y.dot(E))).normalize(),S.crossVectors(x,E);let D=S.dot(c[T])<0?-1:1;o.setXYZW(T,v.x,v.y,v.z,D)}for(let T=0,E=i.count;T<E;++T)a[T]&&M(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Dn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,l=new N,c=new N,a=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),a.fromBufferAttribute(i,p),l.add(h),c.add(h),a.add(h),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,a.x,a.y,a.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(l,c){let a=l.array,h=l.itemSize,u=l.normalized,f=new a.constructor(c.length*h),d=0,m=0;for(let _=0,p=c.length;_<p;_++){l.isInterleavedBufferAttribute?d=c[_]*l.data.stride+l.offset:d=c[_]*h;for(let g=0;g<h;g++)f[m++]=a[d++]}return new Dn(f,h,u)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let c=s[l],a=t(c,i);e.setAttribute(l,a)}let r=this.morphAttributes;for(let l in r){let c=[],a=r[l];for(let h=0,u=a.length;h<u;h++){let f=a[h],d=t(f,i);c.push(d)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let a=o[l];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let a in c)c[a]!==void 0&&(t[a]=c[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let a=i[c];t.data.attributes[c]=a.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let a=this.morphAttributes[c],h=[];for(let u=0,f=a.length;u<f;u++){let d=a[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let a in s){let h=s[a];this.setAttribute(a,h.clone(e))}let r=t.morphAttributes;for(let a in r){let h=[],u=r[a];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[a]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let a=0,h=o.length;a<h;a++){let u=o[a];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ph=new N,mm=new N,gm=new qt,wn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ph.subVectors(i,e).cross(mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ph),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gm.getNormalMatrix(t),s=this.coplanarPoint(Ph).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xm=0,Hs=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=js(),this.name="",this.type="Material",this.blending=Br,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kh,this.blendDst=$h,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new wn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new mt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ji=new N,Ih=new N,Qa=new N,tl=new N,Go=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ih.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),tl.copy(this.origin).sub(Ih);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qa),l=tl.dot(this.direction),c=-tl.dot(Qa),a=tl.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-l,f=o*l-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*l)+f*(o*u+f+2*c)+a}else f=r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*c)+a;else f=-r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*c)+a;else f<=-m?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+a):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+a):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+a);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*c)+a;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ih).addScaledVector(Qa,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ji.subVectors(t.center,this.origin);let i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,l,c,a=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return a>=0?(i=(t.min.x-f.x)*a,s=(t.max.x-f.x)*a):(i=(t.max.x-f.x)*a,s=(t.min.x-f.x)*a),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||l>s)||((l>i||i!==i)&&(i=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,l=this.direction,c=l.x,a=l.y,h=l.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,_=e.y-o.y,p=e.z-o.z,g=i.x-o.x,b=i.y-o.y,w=i.z-o.z,v=Math.abs(c),S=Math.abs(a),y=Math.abs(h),x,M,T,E,R,D,V,P,L,z,U,G;if(v>=S&&v>=y?(T=c,D=u,L=m,G=g,c>=0?(x=a,M=h,E=f,R=d,V=_,P=p,z=b,U=w):(x=h,M=a,E=d,R=f,V=p,P=_,z=w,U=b)):S>=y?(T=a,D=f,L=_,G=b,a>=0?(x=h,M=c,E=d,R=u,V=p,P=m,z=w,U=g):(x=c,M=h,E=u,R=d,V=m,P=p,z=g,U=w)):(T=h,D=d,L=p,G=w,h>=0?(x=c,M=a,E=u,R=f,V=m,P=_,z=g,U=b):(x=a,M=c,E=f,R=u,V=_,P=m,z=b,U=g)),T===0)return null;let W=x/T,Y=M/T,Q=1/T,ct=E-W*D,It=R-Y*D,et=V-W*L,yt=P-Y*L,wt=z-W*G,Lt=U-Y*G,gt=wt*yt-Lt*et,Nt=ct*Lt-It*wt,ae=et*It-yt*ct;if(s){if(gt<0||Nt<0||ae<0)return null}else if((gt<0||Nt<0||ae<0)&&(gt>0||Nt>0||ae>0))return null;let kt=gt+Nt+ae;if(kt===0)return null;let Jt=Q*(gt*D+Nt*L+ae*G);return(kt>0?Jt<0:Jt>0)?null:this.at(Jt/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nn=class extends Hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zf=new jt,zs=new Go,el=new _s,Jf=new N,nl=new N,il=new N,sl=new N,Lh=new N,rl=new N,Kf=new N,ol=new N,Ae=class extends ei{constructor(t=new Te,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){rl.set(0,0,0);for(let c=0,a=r.length;c<a;c++){let h=l[c],u=r[c];h!==0&&(Lh.fromBufferAttribute(u,t),o?rl.addScaledVector(Lh,h):rl.addScaledVector(Lh.sub(e),h))}e.add(rl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(el.containsPoint(zs.origin)===!1&&(zs.intersectSphere(el,Jf)===null||zs.origin.distanceToSquared(Jf)>(t.far-t.near)**2))&&(Zf.copy(r).invert(),zs.copy(t.ray).applyMatrix4(Zf),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,a=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],b=Math.max(p.start,d.start),w=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=b,S=w;v<S;v+=3){let y=l.getX(v),x=l.getX(v+1),M=l.getX(v+2);s=al(this,g,t,i,a,h,u,y,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let b=l.getX(p),w=l.getX(p+1),v=l.getX(p+2);s=al(this,o,t,i,a,h,u,b,w,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],b=Math.max(p.start,d.start),w=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let v=b,S=w;v<S;v+=3){let y=v,x=v+1,M=v+2;s=al(this,g,t,i,a,h,u,y,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let b=p,w=p+1,v=p+2;s=al(this,o,t,i,a,h,u,b,w,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};Qi=class extends gn{constructor(t=null,e=1,i=1,s,r,o,l,c,a=Qe,h=Qe,u,f){super(null,o,l,c,a,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ws=class extends Dn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vr=new jt,$f=new jt,ll=[],jf=new Tn,vm=new jt,Eo=new Ae,Co=new _s,Ho=class extends Ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ws(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),jf.copy(t.boundingBox).applyMatrix4(vr),this.boundingBox.union(jf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),Co.copy(t.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(Co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let l=0;l<i.length;l++)i[l]=s[o+l]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(i),t.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),$f.multiplyMatrices(i,vr),Eo.matrixWorld=$f,Eo.raycast(t,ll);for(let o=0,l=ll.length;o<l;o++){let c=ll[o];c.instanceId=r,c.object=this,e.push(c)}ll.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(s*this.count),s,this.count,Vr,ri));let r=this.morphTexture.source.data.data,o=0;for(let a=0;a<i.length;a++)o+=i[a];let l=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=l,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ks=new _s,ym=new mt(.5,.5),cl=new N,di=class{constructor(t=new wn,e=new wn,i=new wn,s=new wn,r=new wn,o=new wn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qn,i=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],c=r[2],a=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],_=r[9],p=r[10],g=r[11],b=r[12],w=r[13],v=r[14],S=r[15];if(s[0].setComponents(a-o,d-h,g-m,S-b).normalize(),s[1].setComponents(a+o,d+h,g+m,S+b).normalize(),s[2].setComponents(a+l,d+u,g+_,S+w).normalize(),s[3].setComponents(a-l,d-u,g-_,S-w).normalize(),i)s[4].setComponents(c,f,p,v).normalize(),s[5].setComponents(a-c,d-f,g-p,S-v).normalize();else if(s[4].setComponents(a-c,d-f,g-p,S-v).normalize(),e===Qn)s[5].setComponents(a+c,d+f,g+p,S+v).normalize();else if(e===Bo)s[5].setComponents(c,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=ym.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(cl.x=s.normal.x>0?t.max.x:t.min.x,cl.y=s.normal.y>0?t.max.y:t.min.y,cl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qf=new jt,Pl=class n{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new di),i[s].setFromProjectionMatrix(Qf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new di),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}},Wo=class extends gn{constructor(t=[],e=Ks,i,s,r,o,l,c,a,h){super(t,e,i,s,r,o,l,c,a,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xo=class extends gn{constructor(t,e,i,s,r,o,l,c,a){super(t,e,i,s,r,o,l,c,a),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class extends gn{constructor(t,e,i=an,s,r,o,l=Qe,c=Qe,a,h=$i,u=1){if(h!==$i&&h!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,l,c,h,i,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qo=class extends Xn{constructor(t,e=an,i=Ks,s,r,o=Qe,l=Qe,c,a=$i){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,l,c,a),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Yo=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ni=class n extends Te{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],a=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function m(_,p,g,b,w,v,S,y,x,M,T){let E=v/x,R=S/M,D=v/2,V=S/2,P=y/2,L=x+1,z=M+1,U=0,G=0,W=new N;for(let Y=0;Y<z;Y++){let Q=Y*R-V;for(let ct=0;ct<L;ct++){let It=ct*E-D;W[_]=It*b,W[p]=Q*w,W[g]=P,a.push(W.x,W.y,W.z),W[_]=0,W[p]=0,W[g]=y>0?1:-1,h.push(W.x,W.y,W.z),u.push(ct/x),u.push(1-Y/M),U+=1}}for(let Y=0;Y<M;Y++)for(let Q=0;Q<x;Q++){let ct=f+Q+L*Y,It=f+Q+L*(Y+1),et=f+(Q+1)+L*(Y+1),yt=f+(Q+1)+L*Y;c.push(ct,It,yt),c.push(It,et,yt),G+=6}l.addGroup(d,G,T),d+=G,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ts=class n extends Te{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:c};let a=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,_=[],p=i/2,g=0;b(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function b(){let v=new N,S=new N,y=0,x=(e-t)/i;for(let M=0;M<=r;M++){let T=[],E=M/r,R=E*(e-t)+t;for(let D=0;D<=s;D++){let V=D/s,P=V*c+l,L=Math.sin(P),z=Math.cos(P);S.x=R*L,S.y=-E*i+p,S.z=R*z,u.push(S.x,S.y,S.z),v.set(L,x,z).normalize(),f.push(v.x,v.y,v.z),d.push(V,1-E),T.push(m++)}_.push(T)}for(let M=0;M<s;M++)for(let T=0;T<r;T++){let E=_[T][M],R=_[T+1][M],D=_[T+1][M+1],V=_[T][M+1];(t>0||T!==0)&&(h.push(E,R,V),y+=3),(e>0||T!==r-1)&&(h.push(R,D,V),y+=3)}a.addGroup(g,y,0),g+=y}function w(v){let S=m,y=new mt,x=new N,M=0,T=v===!0?t:e,E=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,p*E,0),f.push(0,E,0),d.push(.5,.5),m++;let R=m;for(let D=0;D<=s;D++){let P=D/s*c+l,L=Math.cos(P),z=Math.sin(P);x.x=T*z,x.y=p*E,x.z=T*L,u.push(x.x,x.y,x.z),f.push(0,E,0),y.x=L*.5+.5,y.y=z*.5*E+.5,d.push(y.x,y.y),m++}for(let D=0;D<s;D++){let V=S+D,P=R+D;v===!0?h.push(P,P+1,V):h.push(P+1,P,V),M+=3}a.addGroup(g,M,v===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let l=0,c=r-1,a;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),a=i[s]-o,a<0)l=s+1;else if(a>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),c=e||(o.isVector2?new mt:new N);return c.copy(l).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,s=[],r=[],o=[],l=new N,c=new jt;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let a=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=a&&(a=h,i.set(1,0,0)),u<=a&&(a=u,i.set(0,1,0)),f<=a&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(l,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends qn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new mt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(l),a=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=a-this.aY;c=f*h-d*u+this.aX,a=f*u+d*h+this.aY}return i.set(c,a)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Il=class extends Lr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};td=new N,ed=new N,Dh=new Mu,Nh=new Mu,Uh=new Mu,Dr=class extends qn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),c=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let a,h;this.closed||l>0?a=s[(l-1)%r]:(ed.subVectors(s[0],s[1]).add(s[0]),a=ed);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(td.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=td),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(a.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Dh.initNonuniformCatmullRom(a.x,u.x,f.x,h.x,m,_,p),Nh.initNonuniformCatmullRom(a.y,u.y,f.y,h.y,m,_,p),Uh.initNonuniformCatmullRom(a.z,u.z,f.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(Dh.initCatmullRom(a.x,u.x,f.x,h.x,this.tension),Nh.initCatmullRom(a.y,u.y,f.y,h.y,this.tension),Uh.initCatmullRom(a.z,u.z,f.z,h.z,this.tension));return i.set(Dh.calc(c),Nh.calc(c),Uh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Zo=class extends qn{constructor(t=new mt,e=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return i.set(No(t,s.x,r.x,o.x,l.x),No(t,s.y,r.y,o.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ll=class extends qn{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return i.set(No(t,s.x,r.x,o.x,l.x),No(t,s.y,r.y,o.y,l.y),No(t,s.z,r.z,o.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jo=class extends qn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dl=class extends qn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends qn{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Do(t,s.x,r.x,o.x),Do(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends qn{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Do(t,s.x,r.x,o.x),Do(t,s.y,r.y,o.y),Do(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,c=s[o===0?o:o-1],a=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(nd(l,c.x,a.x,h.x,u.x),nd(l,c.y,a.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},Nl=Object.freeze({__proto__:null,ArcCurve:Il,CatmullRomCurve3:Dr,CubicBezierCurve:Zo,CubicBezierCurve3:Ll,EllipseCurve:Lr,LineCurve:Jo,LineCurve3:Dl,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:$o,SplineCurve:jo}),Ul=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,l=this.curves[r],c=l.getLength(),a=c===0?0:1-o/c;return l.getPointAt(a,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(l);for(let a=0;a<c.length;a++){let h=c[a];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Nl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},pi=class extends Ul{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Jo(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ko(this.currentPoint.clone(),new mt(t,e),new mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let l=new Zo(this.currentPoint.clone(),new mt(t,e),new mt(i,s),new mt(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new jo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,l,c){let a=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+a,e+h,i,s,r,o,l,c),this}absellipse(t,e,i,s,r,o,l,c){let a=new Lr(t,e,i,s,r,o,l,c);if(this.curves.length>0){let u=a.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(a);let h=a.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Un=class extends pi{constructor(t){super(t),this.uuid=js(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new pi().fromJSON(s))}return this}};Gh=class{static triangulate(t,e,i=2){return Cm(t,e,i)}},Vs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];sd(t),rd(i,t);let o=t.length;e.forEach(sd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,rd(i,e[c]);let l=Gh.triangulate(i,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}};ii=class n extends Te{constructor(t=new Un([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let l=0,c=t.length;l<c;l++){let a=t[l];o(a)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(l){let c=[],a=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Xm,w,v=!1,S,y,x,M;if(g){w=g.getSpacedPoints(h),v=!0,f=!1;let X=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,X),y=new N,x=new N,M=new N}f||(p=0,d=0,m=0,_=0);let T=l.extractPoints(a),E=T.shape,R=T.holes;if(!Vs.isClockWise(E)){E=E.reverse();for(let X=0,q=R.length;X<q;X++){let F=R[X];Vs.isClockWise(F)&&(R[X]=F.reverse())}}function V(X){let F=10000000000000001e-36,H=X[0];for(let J=1;J<=X.length;J++){let xt=J%X.length,$=X[xt],lt=$.x-H.x,ht=$.y-H.y,Bt=lt*lt+ht*ht,B=Math.max(Math.abs($.x),Math.abs($.y),Math.abs(H.x),Math.abs(H.y)),me=F*B*B;if(Bt<=me){X.splice(xt,1),J--;continue}H=$}}V(E),R.forEach(V);let P=R.length,L=E;for(let X=0;X<P;X++){let q=R[X];E=E.concat(q)}function z(X,q,F){return q||Zt("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(q,F)}let U=E.length;function G(X,q,F){let H,J,xt,$=X.x-q.x,lt=X.y-q.y,ht=F.x-X.x,Bt=F.y-X.y,B=$*$+lt*lt,me=$*Bt-lt*ht;if(Math.abs(me)>Number.EPSILON){let Kt=Math.sqrt(B),ye=Math.sqrt(ht*ht+Bt*Bt),bt=q.x-lt/Kt,Pe=q.y+$/Kt,Gt=F.x-Bt/ye,Wt=F.y+ht/ye,I=((Gt-bt)*Bt-(Wt-Pe)*ht)/($*Bt-lt*ht);H=bt+$*I-X.x,J=Pe+lt*I-X.y;let A=H*H+J*J;if(A<=2)return new mt(H,J);xt=Math.sqrt(A/2)}else{let Kt=!1;$>Number.EPSILON?ht>Number.EPSILON&&(Kt=!0):$<-Number.EPSILON?ht<-Number.EPSILON&&(Kt=!0):Math.sign(lt)===Math.sign(Bt)&&(Kt=!0),Kt?(H=-lt,J=$,xt=Math.sqrt(B)):(H=$,J=lt,xt=Math.sqrt(B/2))}return new mt(H/xt,J/xt)}let W=[];for(let X=0,q=L.length,F=q-1,H=X+1;X<q;X++,F++,H++)F===q&&(F=0),H===q&&(H=0),W[X]=G(L[X],L[F],L[H]);let Y=[],Q,ct=W.concat();for(let X=0,q=P;X<q;X++){let F=R[X];Q=[];for(let H=0,J=F.length,xt=J-1,$=H+1;H<J;H++,xt++,$++)xt===J&&(xt=0),$===J&&($=0),Q[H]=G(F[H],F[xt],F[$]);Y.push(Q),ct=ct.concat(Q)}let It;if(p===0)It=Vs.triangulateShape(L,R);else{let X=[],q=[];for(let F=0;F<p;F++){let H=F/p,J=d*Math.cos(H*Math.PI/2),xt=m*Math.sin(H*Math.PI/2)+_;for(let $=0,lt=L.length;$<lt;$++){let ht=z(L[$],W[$],xt);Nt(ht.x,ht.y,-J),H===0&&X.push(ht)}for(let $=0,lt=P;$<lt;$++){let ht=R[$];Q=Y[$];let Bt=[];for(let B=0,me=ht.length;B<me;B++){let Kt=z(ht[B],Q[B],xt);Nt(Kt.x,Kt.y,-J),H===0&&Bt.push(Kt)}H===0&&q.push(Bt)}}It=Vs.triangulateShape(X,q)}let et=It.length,yt=m+_;for(let X=0;X<U;X++){let q=f?z(E[X],ct[X],yt):E[X];v?(x.copy(S.normals[0]).multiplyScalar(q.x),y.copy(S.binormals[0]).multiplyScalar(q.y),M.copy(w[0]).add(x).add(y),Nt(M.x,M.y,M.z)):Nt(q.x,q.y,0)}for(let X=1;X<=h;X++)for(let q=0;q<U;q++){let F=f?z(E[q],ct[q],yt):E[q];v?(x.copy(S.normals[X]).multiplyScalar(F.x),y.copy(S.binormals[X]).multiplyScalar(F.y),M.copy(w[X]).add(x).add(y),Nt(M.x,M.y,M.z)):Nt(F.x,F.y,u/h*X)}for(let X=p-1;X>=0;X--){let q=X/p,F=d*Math.cos(q*Math.PI/2),H=m*Math.sin(q*Math.PI/2)+_;for(let J=0,xt=L.length;J<xt;J++){let $=z(L[J],W[J],H);Nt($.x,$.y,u+F)}for(let J=0,xt=R.length;J<xt;J++){let $=R[J];Q=Y[J];for(let lt=0,ht=$.length;lt<ht;lt++){let Bt=z($[lt],Q[lt],H);v?Nt(Bt.x,Bt.y+w[h-1].y,w[h-1].x+F):Nt(Bt.x,Bt.y,u+F)}}}wt(),Lt();function wt(){let X=s.length/3;if(f){let q=0,F=U*q;for(let H=0;H<et;H++){let J=It[H];ae(J[2]+F,J[1]+F,J[0]+F)}q=h+p*2,F=U*q;for(let H=0;H<et;H++){let J=It[H];ae(J[0]+F,J[1]+F,J[2]+F)}}else{for(let q=0;q<et;q++){let F=It[q];ae(F[2],F[1],F[0])}for(let q=0;q<et;q++){let F=It[q];ae(F[0]+U*h,F[1]+U*h,F[2]+U*h)}}i.addGroup(X,s.length/3-X,0)}function Lt(){let X=s.length/3,q=0;gt(L,q),q+=L.length;for(let F=0,H=R.length;F<H;F++){let J=R[F];gt(J,q),q+=J.length}i.addGroup(X,s.length/3-X,1)}function gt(X,q){let F=X.length;for(;--F>=0;){let H=F,J=F-1;J<0&&(J=X.length-1);for(let xt=0,$=h+p*2;xt<$;xt++){let lt=U*xt,ht=U*(xt+1),Bt=q+H+lt,B=q+J+lt,me=q+J+ht,Kt=q+H+ht;kt(Bt,B,me,Kt)}}}function Nt(X,q,F){c.push(X),c.push(q),c.push(F)}function ae(X,q,F){Jt(X),Jt(q),Jt(F);let H=s.length/3,J=b.generateTopUV(i,s,H-3,H-2,H-1);Et(J[0]),Et(J[1]),Et(J[2])}function kt(X,q,F,H){Jt(X),Jt(q),Jt(H),Jt(q),Jt(F),Jt(H);let J=s.length/3,xt=b.generateSideWallUV(i,s,J-6,J-3,J-2,J-1);Et(xt[0]),Et(xt[1]),Et(xt[3]),Et(xt[1]),Et(xt[2]),Et(xt[3])}function Jt(X){s.push(c[X*3+0]),s.push(c[X*3+1]),s.push(c[X*3+2])}function Et(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return qm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];i.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nl[s.type]().fromJSON(s)),new n(i,t.options)}},Xm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],l=t[i*3],c=t[i*3+1],a=t[s*3],h=t[s*3+1];return[new mt(r,o),new mt(l,c),new mt(a,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],l=t[e*3+1],c=t[e*3+2],a=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],_=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(l-h)<Math.abs(o-a)?[new mt(o,1-c),new mt(a,1-u),new mt(f,1-m),new mt(_,1-g)]:[new mt(l,1-c),new mt(h,1-u),new mt(d,1-m),new mt(p,1-g)]}};qs=class n extends Te{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],o=[],l=[],c=[],a=[],h=1/e,u=new N,f=new mt,d=new N,m=new N,_=new N,p=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:p=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,d.x=g*1,d.y=-p,d.z=g*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:p=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(m)}for(let b=0;b<=e;b++){let w=i+b*h*s,v=Math.sin(w),S=Math.cos(w);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*v,u.y=t[y].y,u.z=t[y].x*S,o.push(u.x,u.y,u.z),f.x=b/e,f.y=y/(t.length-1),l.push(f.x,f.y);let x=c[3*y+0]*v,M=c[3*y+1],T=c[3*y+0]*S;a.push(x,M,T)}}for(let b=0;b<e;b++)for(let w=0;w<t.length-1;w++){let v=w+b*t.length,S=v,y=v+t.length,x=v+t.length+1,M=v+1;r.push(S,y,M),r.push(x,M,y)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2)),this.setAttribute("normal",new Qt(a,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Fn=class n extends Te{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(i),c=Math.floor(s),a=l+1,h=c+1,u=t/l,f=e/c,d=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let b=g*f-o;for(let w=0;w<a;w++){let v=w*u-r;m.push(v,-b,0),_.push(0,0,1),p.push(w/l),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let b=0;b<l;b++){let w=b+a*g,v=b+a*(g+1),S=b+1+a*(g+1),y=b+1+a*g;d.push(w,v,y),d.push(v,S,y)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ys=class n extends Te{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+l,Math.PI),a=0,h=[],u=new N,f=new N,d=[],m=[],_=[],p=[];for(let g=0;g<=i;g++){let b=[],w=g/i,v=o+w*l,S=t*Math.cos(v),y=Math.sqrt(t*t-S*S),x=0;g===0&&o===0?x=.5/e:g===i&&c===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let T=M/e,E=s+T*r;u.x=-y*Math.cos(E),u.y=S,u.z=y*Math.sin(E),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(T+x,1-w),b.push(a++)}h.push(b)}for(let g=0;g<i;g++)for(let b=0;b<e;b++){let w=h[g][b+1],v=h[g][b],S=h[g+1][b],y=h[g+1][b+1];(g!==0||o>0)&&d.push(w,v,y),(g!==i-1||c<Math.PI)&&d.push(v,S,y)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},es=class n extends Te{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},i=Math.floor(i),s=Math.floor(s);let c=[],a=[],h=[],u=[],f=new N,d=new N,m=new N;for(let _=0;_<=i;_++){let p=o+_/i*l;for(let g=0;g<=s;g++){let b=g/s*r;d.x=(t+e*Math.cos(p))*Math.cos(b),d.y=(t+e*Math.cos(p))*Math.sin(b),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),f.x=t*Math.cos(b),f.y=t*Math.sin(b),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,b=(s+1)*(_-1)+p-1,w=(s+1)*(_-1)+p,v=(s+1)*_+p;c.push(g,b,v),c.push(b,w,v)}this.setIndex(c),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},na=class n extends Te{constructor(t=new $o(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new N,c=new N,a=new mt,h=new N,u=[],f=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function _(){for(let w=0;w<e;w++)p(w);p(r===!1?e:0),b(),g()}function p(w){h=t.getPointAt(w/e,h);let v=o.normals[w],S=o.binormals[w];for(let y=0;y<=s;y++){let x=y/s*Math.PI*2,M=Math.sin(x),T=-Math.cos(x);c.x=T*v.x+M*S.x,c.y=T*v.y+M*S.y,c.z=T*v.z+M*S.z,c.normalize(),f.push(c.x,c.y,c.z),l.x=h.x+i*c.x,l.y=h.y+i*c.y,l.z=h.z+i*c.z,u.push(l.x,l.y,l.z)}}function g(){for(let w=1;w<=e;w++)for(let v=1;v<=s;v++){let S=(s+1)*(w-1)+(v-1),y=(s+1)*w+(v-1),x=(s+1)*w+v,M=(s+1)*(w-1)+v;m.push(S,y,M),m.push(y,x,M)}}function b(){for(let w=0;w<=e;w++)for(let v=0;v<=s;v++)a.x=w/e,a.y=v/s,d.push(a.x,a.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Nl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};ep={clone:Qs,merge:xn},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=Ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new de().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fl=class extends tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ol=class extends Hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bl=class extends Hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};vs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let l=i+o>>>1;t<e[l]?o=l:i=l+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends vs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],c=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Bh:r=t,l=2*e-i;break;case zh:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Bh:o=t,c=2*i-e;break;case zh:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let a=(i-e)*.5,h=this.valueSize;this._weightPrev=a/(e-l),this._weightNext=a/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),_=m*m,p=_*m,g=-f*p+2*f*_-f*m,b=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*m+1,w=(-1-d)*p+(1.5+d)*_+.5*m,v=d*p-d*_;for(let S=0;S!==l;++S)r[S]=g*o[h+S]+b*o[a+S]+w*o[c+S]+v*o[u+S];return r}},kl=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=o[a+f]*u+o[c+f]*h;return r}},Vl=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gl=class extends vs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),_=1-m;for(let p=0;p!==l;++p)r[p]=o[a+p]*_+o[c+p]*m;return r}let f=l*2,d=t-1;for(let m=0;m!==l;++m){let _=o[a+m],p=o[c+m],g=d*f+m*2,b=u[g],w=u[g+1],v=t*f+m*2,S=h[v],y=h[v+1],x=$m(i,e,b,S,s);r[m]=np(x,_,w,y,p)}return r}};Yn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yr(e,this.TimeBufferType),this.values=yr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:yr(t.times,Array),values:yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),fl(t.settings)&&(i.settings={inTangents:yr(t.settings.inTangents,Array),outTangents:yr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Gl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Uo:e=this.InterpolantFactoryMethodDiscrete;break;case Al:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break;case Fh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return Fh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;fl(this.settings)&&(ad(this.settings.inTangents,t),ad(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;fl(this.settings)&&(ld(this.settings.inTangents,t),ld(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){Zt("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){Zt("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(s!==void 0&&k0(s))for(let l=0,c=s.length;l!==c;++l){let a=s[l];if(isNaN(a)){Zt("KeyframeTrack: Value is not a valid number.",this,l,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,o=1;for(let l=1;l<r;++l){let c=!1,a=t[l],h=t[l+1];if(a!==h&&(l!==1||a!==t[0]))if(s)c=!0;else{let u=l*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let _=e[u+m];if(_!==e[f+m]||_!==e[d+m]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let u=l*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let l=r*i,c=o*i,a=0;a!==i;++a)e[c+a]=e[l+a];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Al;ys=class extends Yn{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Uo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;Hl=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};Hl.prototype.ValueTypeName="color";Wl=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};Wl.prototype.ValueTypeName="number";Xl=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(i-e)/(s-e),a=t*l;for(let h=a+l;a!==h;a+=4)Ei.slerpFlat(r,0,o,a-l,o,a,c);return r}},ia=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;bs=class extends Yn{constructor(t,e,i){super(t,e,i)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Uo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;ql=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};ql.prototype.ValueTypeName="vector";xl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(cd(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!cd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};Yl=class{constructor(t,e,i){let s=this,r=!1,o=0,l=0,c,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return a.push(h,u),this},this.removeHandler=function(h){let u=a.indexOf(h);return u!==-1&&a.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=a.length;u<f;u+=2){let d=a[u],m=a[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ip=new Yl,Ur=class{constructor(t){this.manager=t!==void 0?t:ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ur.DEFAULT_MATERIAL_NAME="__DEFAULT";br=new WeakMap,Zl=class extends Ur{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=xl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=br.get(o);u===void 0&&(u=[],br.set(o,u)),u.push({onLoad:e,onError:s})}return o}let l=Ar("img");function c(){h(),e&&e(this);let u=br.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}br.delete(this),r.manager.itemEnd(t)}function a(u){h(),s&&s(u),xl.remove(`image:${t}`);let f=br.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}br.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",c,!1),l.removeEventListener("error",a,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",a,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),xl.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}},sa=class extends Ur{constructor(t){super(t)}load(t,e,i,s){let r=new gn,o=new Zl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},dl=new N,pl=new Ei,Ti=new N,ra=class extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(dl,pl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(dl,pl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gs=new N,hd=new mt,ud=new mt,rn=class extends ra{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,hd,ud),e.subVectors(ud,hd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Io*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,a=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/a,s*=o.width/c,i*=o.height/a}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ns=class extends ra{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,o=r+a*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},oa=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Mr=-90,Sr=1,Fr=class extends ei{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Mr,Sr,t,e);s.layers=this.layers,this.add(s);let r=new rn(Mr,Sr,t,e);r.layers=this.layers,this.add(r);let o=new rn(Mr,Sr,t,e);o.layers=this.layers,this.add(o);let l=new rn(Mr,Sr,t,e);l.layers=this.layers,this.add(l);let c=new rn(Mr,Sr,t,e);c.layers=this.layers,this.add(c);let a=new rn(Mr,Sr,t,e);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,l,c]=e;for(let a of e)this.remove(a);if(t===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let a of e)this.add(a),a.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,c,a,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Jl=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},wu="\\[\\]\\.:\\/",jm=new RegExp("["+wu+"]","g"),Tu="[^"+wu+"]",Qm="[^"+wu.replace("\\.","")+"]",t1=/((?:WC+[\/:])*)/.source.replace("WC",Tu),e1=/(WCOD+)?/.source.replace("WCOD",Qm),n1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),i1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),s1=new RegExp("^"+t1+e1+n1+i1+"$"),r1=["material","materials","bones","map"],Hh=class{constructor(t,e,i){let s=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jm,"")}static parseTrackName(t){let e=s1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);r1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let c=i(l.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let a=e.objectIndex;switch(i){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===a){a=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(a!==void 0){if(t[a]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let o=t[s];if(o===void 0){let a=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+a+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Hh;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];dv=new Float32Array(1),fd=new jt,Zs=class{constructor(t,e,i=0,s=1/0){this.ray=new Go(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fd),this}intersectObject(t,e=!0,i=[]){return Wh(t,this,i,e),i.sort(dd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Wh(t[s],this,i,e);return i.sort(dd),i}};Iu=class Iu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Iu.prototype.isMatrix2=!0;Xh=Iu;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$l}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$l)});function Tp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function a1(n){let t=new WeakMap;function e(l,c){let a=l.array,h=l.usage,u=a.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,a,h),l.onUploadCallback();let d;if(a instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)d=n.HALF_FLOAT;else if(a instanceof Uint16Array)l.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(a instanceof Int16Array)d=n.SHORT;else if(a instanceof Uint32Array)d=n.UNSIGNED_INT;else if(a instanceof Int32Array)d=n.INT;else if(a instanceof Int8Array)d=n.BYTE;else if(a instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:f,type:d,bytesPerElement:a.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,a){let h=c.array,u=c.updateRanges;if(n.bindBuffer(a,l),u.length===0)n.bufferSubData(a,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let _=u[d];n.bufferSubData(a,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let a=t.get(l);if(a===void 0)t.set(l,e(l,c));else if(a.version<l.version){if(a.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(a.buffer,l,c),a.version=l.version}}return{get:s,remove:r,update:o}}function Gx(n,t,e,i,s,r){let o=new ue(0),l=s===!0?0:1,c,a,h=null,u=0,f=null;function d(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let v=b.backgroundBlurriness>0;w=t.get(w,v)}return w}function m(b){let w=!1,v=d(b);v===null?p(o,l):v&&v.isColor&&(p(v,1),w=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(b,w){let v=d(w);v&&v.isCubeTexture?(a===void 0&&(a=new Ae(new ni(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Qs(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(S,y,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(a)),a.material.uniforms.envMap.value=v,a.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(Ap),a.material.toneMapped=he.getTransfer(v.colorSpace)!==be,(h!==v||u!==v.version||f!==n.toneMapping)&&(a.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),a.layers.enableAll(),b.unshift(a,a.geometry,a.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ae(new Fn(2,2),new tn({name:"BackgroundMaterial",uniforms:Qs(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=he.getTransfer(v.colorSpace)!==be,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,w){b.getRGB(kc,Su(n)),e.buffers.color.setClear(kc.r,kc.g,kc.b,w,r)}function g(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,w=1){o.set(b),l=w,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:m,addToRenderList:_,dispose:g}}function Hx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function l(R,D,V,P,L){let z=!1,U=u(R,P,V,D);r!==U&&(r=U,a(r.object)),z=d(R,P,V,L),z&&m(R,P,V,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(R,D,V,P),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return n.createVertexArray()}function a(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,D,V,P){let L=P.wireframe===!0,z=i[D.id];z===void 0&&(z={},i[D.id]=z);let U=R.isInstancedMesh===!0?R.id:0,G=z[U];G===void 0&&(G={},z[U]=G);let W=G[V.id];W===void 0&&(W={},G[V.id]=W);let Y=W[L];return Y===void 0&&(Y=f(c()),W[L]=Y),Y}function f(R){let D=[],V=[],P=[];for(let L=0;L<e;L++)D[L]=0,V[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:P,object:R,attributes:{},index:null}}function d(R,D,V,P){let L=r.attributes,z=D.attributes,U=0,G=V.getAttributes();for(let W in G)if(G[W].location>=0){let Q=L[W],ct=z[W];if(ct===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(ct=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(ct=R.instanceColor)),Q===void 0||Q.attribute!==ct||ct&&Q.data!==ct.data)return!0;U++}return r.attributesNum!==U||r.index!==P}function m(R,D,V,P){let L={},z=D.attributes,U=0,G=V.getAttributes();for(let W in G)if(G[W].location>=0){let Q=z[W];Q===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor));let ct={};ct.attribute=Q,Q&&Q.data&&(ct.data=Q.data),L[W]=ct,U++}r.attributes=L,r.attributesNum=U,r.index=P}function _(){let R=r.newAttributes;for(let D=0,V=R.length;D<V;D++)R[D]=0}function p(R){g(R,0)}function g(R,D){let V=r.newAttributes,P=r.enabledAttributes,L=r.attributeDivisors;V[R]=1,P[R]===0&&(n.enableVertexAttribArray(R),P[R]=1),L[R]!==D&&(n.vertexAttribDivisor(R,D),L[R]=D)}function b(){let R=r.newAttributes,D=r.enabledAttributes;for(let V=0,P=D.length;V<P;V++)D[V]!==R[V]&&(n.disableVertexAttribArray(V),D[V]=0)}function w(R,D,V,P,L,z,U){U===!0?n.vertexAttribIPointer(R,D,V,L,z):n.vertexAttribPointer(R,D,V,P,L,z)}function v(R,D,V,P){_();let L=P.attributes,z=V.getAttributes(),U=D.defaultAttributeValues;for(let G in z){let W=z[G];if(W.location>=0){let Y=L[G];if(Y===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),Y!==void 0){let Q=Y.normalized,ct=Y.itemSize,It=t.get(Y);if(It===void 0)continue;let et=It.buffer,yt=It.type,wt=It.bytesPerElement,Lt=yt===n.INT||yt===n.UNSIGNED_INT||Y.gpuType===sc;if(Y.isInterleavedBufferAttribute){let gt=Y.data,Nt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,ae=Y.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let kt=0;kt<W.locationSize;kt++)g(W.location+kt,gt.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let kt=0;kt<W.locationSize;kt++)p(W.location+kt);n.bindBuffer(n.ARRAY_BUFFER,et);for(let kt=0;kt<W.locationSize;kt++)w(W.location+kt,ct/W.locationSize,yt,Q,Nt*wt,(ae+ct/W.locationSize*kt)*wt,Lt)}else{if(Y.isInstancedBufferAttribute){for(let gt=0;gt<W.locationSize;gt++)g(W.location+gt,Y.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let gt=0;gt<W.locationSize;gt++)p(W.location+gt);n.bindBuffer(n.ARRAY_BUFFER,et);for(let gt=0;gt<W.locationSize;gt++)w(W.location+gt,ct/W.locationSize,yt,Q,ct*wt,ct/W.locationSize*gt*wt,Lt)}}else if(U!==void 0){let Q=U[G];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(W.location,Q);break;case 3:n.vertexAttrib3fv(W.location,Q);break;case 4:n.vertexAttrib4fv(W.location,Q);break;default:n.vertexAttrib1fv(W.location,Q)}}}}b()}function S(){T();for(let R in i){let D=i[R];for(let V in D){let P=D[V];for(let L in P){let z=P[L];for(let U in z)h(z[U].object),delete z[U];delete P[L]}}delete i[R]}}function y(R){if(i[R.id]===void 0)return;let D=i[R.id];for(let V in D){let P=D[V];for(let L in P){let z=P[L];for(let U in z)h(z[U].object),delete z[U];delete P[L]}}delete i[R.id]}function x(R){for(let D in i){let V=i[D];for(let P in V){let L=V[P];if(L[R.id]===void 0)continue;let z=L[R.id];for(let U in z)h(z[U].object),delete z[U];delete L[R.id]}}}function M(R){for(let D in i){let V=i[D],P=R.isInstancedMesh===!0?R.id:0,L=V[P];if(L!==void 0){for(let z in L){let U=L[z];for(let G in U)h(U[G].object),delete U[G];delete L[z]}delete V[P],Object.keys(V).length===0&&delete i[D]}}}function T(){E(),o=!0,r!==s&&(r=s,a(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:T,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function Wx(n,t,e){let i;function s(c){i=c}function r(c,a){n.drawArrays(i,c,a),e.update(a,i,1)}function o(c,a,h){h!==0&&(n.drawArraysInstanced(i,c,a,h),e.update(a,i,h))}function l(c,a,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,a,0,h);let f=0;for(let d=0;d<h;d++)f+=a[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Xx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==mi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let M=x===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==En&&x!==ri&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",h=c(a);h!==a&&(Xt("WebGLRenderer:",a,"not supported, using",h,"instead."),a=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:a,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:v,maxSamples:S,samples:y}}function qx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new wn,l=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):a();else{let b=r?0:i,w=b*4,v=g.clippingState||null;c.value=v,v=h(m,f,w,d);for(let S=0;S!==w;++S)v[S]=e[S];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function a(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,m!==!0||p===null){let g=d+_*4,b=f.matrixWorldInverse;l.getNormalMatrix(b),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,v=d;w!==_;++w,v+=4)o.copy(u[w]).applyMatrix4(b,l),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function rp(n,t,e){return new _a(n,{minFilter:Zn,generateMipmaps:t,type:Jn,colorSpace:Fo,depthBuffer:e})}function va(n,t,e){return new tn({name:n,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:on,blending:Js,depthTest:!1,depthWrite:!1})}function jx(){return va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ep}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Qx(){return va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function t2(){return va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function op(){return va("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ap(){return va("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function e2(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ec||d===nc)if(t.has(f)){let m=t.get(f).texture;return l(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new _a(m.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",a),l(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===ec||d===nc,_=d===Ks||d===zr;if(m||_){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Gc(n)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let b=f.image;return m&&b&&b.height>0||_&&b&&c(b)?(i===null&&(i=new Gc(n)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function l(f,d){return d===ec?f.mapping=Ks:d===nc&&(f.mapping=zr),f}function c(f){let d=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&d++;return d===m}function a(f){let d=f.target;d.removeEventListener("dispose",a);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function n2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Po("WebGLRenderer: "+i+" extension not supported."),s}}}function i2(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function l(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",l),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)t.update(_[p],n.ARRAY_BUFFER)}function u(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let b=_!==null?_.array.length:p.array.length/3-1,w=p.count>=65535?Vo:ko,v=new w(Math.ceil(b/3)*6,1),S=v.array;if(_!==null){let x=_.array;g=_.version;for(let M=0,T=0;M<b;M+=3){let E=x[M+0],R=x[M+1],D=x[M+2];S[T++]=E,S[T++]=R,S[T++]=R,S[T++]=D,S[T++]=D,S[T++]=E}}else{g=p.version;for(let x=0,M=0;x<b;x+=3){let T=x+0,E=x+1,R=x+2;S[M++]=T,S[M++]=E,S[M++]=E,S[M++]=R,S[M++]=R,S[M++]=T}}v.version=g;let y=r.get(m);y&&t.remove(y),r.set(m,v)}function f(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&c(_)}}return{get:a,update:h,getWireframeAttribute:f,dispose:d}}function s2(n,t,e){let i;function s(u){i=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function a(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let _=0;for(let p=0;p<d;p++)_+=f[p];e.update(_,i,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=a,this.renderMultiDraw=h}function r2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function o2(n,t,e){let i=new WeakMap,s=new de;function r(o,l,c){let a=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(l);if(f===void 0||f.count!==u){let T=function(){x.dispose(),i.delete(l),l.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),_===!0&&(w=3);let v=l.attributes.position.count*w,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let y=new Float32Array(v*S*4*u),x=new zo(y,v,S,u);x.type=ri,x.needsUpdate=!0;let M=w*4;for(let E=0;E<u;E++){let R=p[E],D=g[E],V=b[E],P=v*S*4*E;for(let L=0;L<R.count;L++){let z=L*M;d===!0&&(s.fromBufferAttribute(R,L),y[P+z+0]=s.x,y[P+z+1]=s.y,y[P+z+2]=s.z,y[P+z+3]=0),m===!0&&(s.fromBufferAttribute(D,L),y[P+z+4]=s.x,y[P+z+5]=s.y,y[P+z+6]=s.z,y[P+z+7]=0),_===!0&&(s.fromBufferAttribute(V,L),y[P+z+8]=s.x,y[P+z+9]=s.y,y[P+z+10]=s.z,y[P+z+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new mt(v,S)},i.set(l,f),l.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<a.length;_++)d+=a[_];let m=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",a)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function a2(n,t,e,i,s){let r=new WeakMap;function o(a){let h=s.render.frame,u=a.geometry,f=t.get(a,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),a.isInstancedMesh&&(a.hasEventListener("dispose",c)===!1&&a.addEventListener("dispose",c),r.get(a)!==h&&(e.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,n.ARRAY_BUFFER),r.set(a,h))),a.isSkinnedMesh){let d=a.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function l(){r=new WeakMap}function c(a){let h=a.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}function c2(n,t,e,i,s,r){let o=new Ge(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,a=null,h=new Te;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let u=new Fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ae(h,u),d=new ns(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,b=null,w=[],v=!1;this.setSize=function(S,y){o.setSize(S,y),l!==null&&l.setSize(S,y),c!==null&&c.setSize(S,y);for(let x=0;x<w.length;x++){let M=w[x];M.setSize&&M.setSize(S,y)}},this.setEffects=function(S){w=S,v=w.length>0&&w[0].isRenderPass===!0;let y=o.width,x=o.height;w.length>0&&l===null&&(l=new Ge(y,x,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),c=new Ge(y,x,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&w.some(T=>T.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&a===null&&(a=new Xn(y,x),r===!0&&(a.format=ss,a.type=$s)),o.dispose(),o.depthTexture=M?a:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let T=0;T<w.length;T++){let E=w[T];E.setSize&&E.setSize(y,x),M&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(a)}},this.begin=function(S,y){if(p||S.toneMapping===Ri&&w.length===0)return!1;if(b=y,y!==null){let x=y.width,M=y.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return v===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Ri,!0},this.hasRenderPass=function(){return v},this.end=function(S,y){S.toneMapping=g,p=!0;let x=o,M=l;for(let T=0;T<w.length;T++){let E=w[T];E.enabled!==!1&&(E.render(S,M,x,y),E.needsSwap!==!1&&(x=M,M=M===l?c:l))}if(m!==S.outputColorSpace||_!==S.toneMapping){m=S.outputColorSpace,_=S.toneMapping,u.defines={},he.getTransfer(m)===be&&(u.defines.SRGB_TRANSFER="");let T=l2[_];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(b),S.render(f,d),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function Wr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=lp[s];if(r===void 0&&(r=new Float32Array(s),lp[s]=r),t!==0){i.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,n[o].toArray(r,l)}return r}function Xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Wc(n,t){let e=cp[t];e===void 0&&(e=new Int32Array(t),cp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function h2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function u2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function f2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function d2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function p2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;fp.set(i),n.uniformMatrix2fv(this.addr,!1,fp),qe(e,i)}}function m2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;up.set(i),n.uniformMatrix3fv(this.addr,!1,up),qe(e,i)}}function g2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;hp.set(i),n.uniformMatrix4fv(this.addr,!1,hp),qe(e,i)}}function x2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function _2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function v2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function y2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function b2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function M2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function S2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function w2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function Xc(n){return n.version===0&&(n.compareFunction=gu,n.needsUpdate=!0),n}function T2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Xc(Pp):r=Rp,e.setTexture2D(t||r,s)}function A2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Dp,s)}function E2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Xc(Ip):r=Np,e.setTextureCube(t||r,s)}function C2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Lp,s)}function R2(n){switch(n){case 5126:return h2;case 35664:return u2;case 35665:return f2;case 35666:return d2;case 35674:return p2;case 35675:return m2;case 35676:return g2;case 5124:case 35670:return x2;case 35667:case 35671:return _2;case 35668:case 35672:return v2;case 35669:case 35673:return y2;case 5125:return b2;case 36294:return M2;case 36295:return S2;case 36296:return w2;case 35678:case 36198:case 36298:case 36306:case 35682:return T2;case 35679:case 36299:case 36307:return A2;case 35680:case 36300:case 36308:case 36293:return E2;case 36289:case 36303:case 36311:case 36292:return C2}}function P2(n,t){n.uniform1fv(this.addr,t)}function I2(n,t){let e=Wr(t,this.size,2);n.uniform2fv(this.addr,e)}function L2(n,t){let e=Wr(t,this.size,3);n.uniform3fv(this.addr,e)}function D2(n,t){let e=Wr(t,this.size,4);n.uniform4fv(this.addr,e)}function N2(n,t){let e=Wr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function U2(n,t){let e=Wr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function F2(n,t){let e=Wr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function O2(n,t){n.uniform1iv(this.addr,t)}function B2(n,t){n.uniform2iv(this.addr,t)}function z2(n,t){n.uniform3iv(this.addr,t)}function k2(n,t){n.uniform4iv(this.addr,t)}function V2(n,t){n.uniform1uiv(this.addr,t)}function G2(n,t){n.uniform2uiv(this.addr,t)}function H2(n,t){n.uniform3uiv(this.addr,t)}function W2(n,t){n.uniform4uiv(this.addr,t)}function X2(n,t,e){let i=this.cache,s=t.length,r=Wc(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Xc(Pp):o=Rp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function q2(n,t,e){let i=this.cache,s=t.length,r=Wc(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Dp,r[o])}function Y2(n,t,e){let i=this.cache,s=t.length,r=Wc(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Xc(Ip):o=Np;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function Z2(n,t,e){let i=this.cache,s=t.length,r=Wc(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lp,r[o])}function J2(n){switch(n){case 5126:return P2;case 35664:return I2;case 35665:return L2;case 35666:return D2;case 35674:return N2;case 35675:return U2;case 35676:return F2;case 5124:case 35670:return O2;case 35667:case 35671:return B2;case 35668:case 35672:return z2;case 35669:case 35673:return k2;case 5125:return V2;case 36294:return G2;case 36295:return H2;case 36296:return W2;case 35678:case 36198:case 36298:case 36306:case 35682:return X2;case 35679:case 36299:case 36307:return q2;case 35680:case 36300:case 36308:case 36293:return Y2;case 36289:case 36303:case 36311:case 36292:return Z2}}function dp(n,t){n.seq.push(t),n.map[t.id]=t}function K2(n,t,e){let i=n.name,s=i.length;for(Du.lastIndex=0;;){let r=Du.exec(i),o=Du.lastIndex,l=r[1],c=r[2]==="]",a=r[3];if(c&&(l=l|0),a===void 0||a==="["&&o+2===s){dp(e,a===void 0?new Uu(l,n,t):new Fu(l,n,t));break}else{let u=e.map[l];u===void 0&&(u=new Ou(l),dp(e,u)),e=u}}}function pp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function Q2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return i.join(`
`)}function t_(n){he._getMatrix(mp,he.workingColorSpace,n);let t=`mat3( ${mp.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case Oo:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function gp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Q2(n.getShaderSource(t),l)}else return r}function e_(n,t){let e=t_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function i_(n,t){let e=n_[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function s_(){he.getLuminanceCoefficients(Vc);let n=Vc.x.toFixed(4),t=Vc.y.toFixed(4),e=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function o_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function a_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:l}}return e}function xa(n){return n!==""}function xp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _p(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Bu(n){return n.replace(l_,c_)}function c_(n,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bu(e)}function vp(n){return n.replace(h_,u_)}function u_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function d_(n){return f_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function m_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":p_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function x_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":g_[n.combine]||"ENVMAP_BLENDING_NONE"}function __(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,c=d_(e),a=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=m_(e),u=x_(e),f=r_(e),d=o_(r),m=s.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(xa).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(xa).join(`
`),p.length>0&&(p+=`
`)):(_=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),p=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?re.tonemapping_pars_fragment:"",e.toneMapping!==Ri?i_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,e_("linearToOutputTexel",e.outputColorSpace),s_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),o=Bu(o),o=xp(o,e),o=_p(o,e),l=Bu(l),l=xp(l,e),l=_p(l,e),o=vp(o),l=vp(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===ma?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ma?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=g+_+o,w=g+p+l,v=pp(s,s.VERTEX_SHADER,b),S=pp(s,s.FRAGMENT_SHADER,w);s.attachShader(m,v),s.attachShader(m,S),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(E){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(v)||"",V=s.getShaderInfoLog(S)||"",P=R.trim(),L=D.trim(),z=V.trim(),U=!0,G=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,v,S);else{let W=gp(s,v,"vertex"),Y=gp(s,S,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+W+`
`+Y)}else P!==""?Xt("WebGLProgram: Program Info Log:",P):(L===""||z==="")&&(G=!1);G&&(E.diagnostics={runnable:U,programLog:P,vertexShader:{log:L,prefix:_},fragmentShader:{log:z,prefix:p}})}s.deleteShader(v),s.deleteShader(S),x=new Hr(s,m),M=a_(s,m)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(m,$2)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=S,this}function y_(n){return n===Ms||n===da||n===pa}function b_(n,t,e,i,s,r){let o=new Pr,l=new zu,c=new Set,a=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,M,T,E,R,D){let V=E.fog,P=R.geometry,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=t.get(x.envMap||L,z),G=f[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Xt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Y=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Q=Y!==void 0?Y.length:0,ct=0;P.morphAttributes.position!==void 0&&(ct=1),P.morphAttributes.normal!==void 0&&(ct=2),P.morphAttributes.color!==void 0&&(ct=3);let It,et,yt,wt;if(G){let Ct=Ii[G];It=Ct.vertexShader,et=Ct.fragmentShader}else{It=x.vertexShader,et=x.fragmentShader;let Ct=l.getVertexShaderStage(x),Me=l.getFragmentShaderStage(x);l.update(x,Ct,Me),yt=Ct.id,wt=Me.id}let Lt=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),Nt=R.isInstancedMesh===!0,ae=R.isBatchedMesh===!0,kt=!!x.map,Jt=!!x.matcap,Et=!!U,X=Et&&U.isPMREMTexture===!0,q=!!x.aoMap,F=!!x.lightMap,H=!!x.bumpMap&&x.wireframe===!1,J=!!x.normalMap,xt=!!x.displacementMap,$=!!x.emissiveMap,lt=!!x.metalnessMap,ht=!!x.roughnessMap,Bt=x.anisotropy>0,B=x.clearcoat>0,me=x.diffuseRoughness>0,Kt=x.dispersion>0,ye=x.retroreflectivity>0,bt=x.iridescence>0,Pe=x.sheen>0,Gt=x.transmission>0,Wt=Bt&&!!x.anisotropyMap,I=B&&!!x.clearcoatMap,A=B&&!!x.clearcoatNormalMap,Z=B&&!!x.clearcoatRoughnessMap,ut=me&&!!x.diffuseRoughnessMap,at=bt&&!!x.iridescenceMap,dt=bt&&!!x.iridescenceThicknessMap,_t=Pe&&!!x.sheenColorMap,it=Pe&&!!x.sheenRoughnessMap,rt=!!x.specularMap,Mt=!!x.specularColorMap,O=!!x.specularIntensityMap,ot=Gt&&!!x.transmissionMap,nt=Gt&&!!x.thicknessMap,St=!!x.gradientMap,pt=!!x.alphaMap,vt=x.alphaTest>0,Vt=!!x.alphaHash,se=!!x.extensions,ft=Ri;x.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(ft=n.toneMapping);let Ht=X?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ie={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:It,fragmentShader:et,defines:x.defines,customVertexShaderID:yt,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:ae,batchingColor:ae&&R._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&R.instanceColor!==null,instancingMorph:Nt&&R.morphTexture!==null,outputColorSpace:Lt===null?n.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:kt,matcap:Jt,envMap:Et,envMapMode:Et&&U.mapping,envMapPMREM:X,envMapMaxLod:X?Ht.length-1:null,envMapSize:X?Ht[0].width:null,aoMap:q,lightMap:F,bumpMap:H,normalMap:J,displacementMap:xt,emissiveMap:$,normalMapObjectSpace:J&&x.normalMapType===Fd,normalMapTangentSpace:J&&x.normalMapType===du,packedNormalMap:J&&x.normalMapType===du&&y_(x.normalMap.format),metalnessMap:lt,roughnessMap:ht,anisotropy:Bt,anisotropyMap:Wt,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:Z,diffuseRoughness:me,diffuseRoughnessMap:ut,dispersion:Kt,retroreflection:ye,iridescence:bt,iridescenceMap:at,iridescenceThicknessMap:dt,sheen:Pe,sheenColorMap:_t,sheenRoughnessMap:it,specularMap:rt,specularColorMap:Mt,specularIntensityMap:O,transmission:Gt,transmissionMap:ot,thicknessMap:nt,gradientMap:St,opaque:x.transparent===!1&&x.blending===Br&&x.alphaToCoverage===!1,alphaMap:pt,alphaTest:vt,alphaHash:Vt,combine:x.combine,mapUv:kt&&d(x.map.channel),aoMapUv:q&&d(x.aoMap.channel),lightMapUv:F&&d(x.lightMap.channel),bumpMapUv:H&&d(x.bumpMap.channel),normalMapUv:J&&d(x.normalMap.channel),displacementMapUv:xt&&d(x.displacementMap.channel),emissiveMapUv:$&&d(x.emissiveMap.channel),metalnessMapUv:lt&&d(x.metalnessMap.channel),roughnessMapUv:ht&&d(x.roughnessMap.channel),anisotropyMapUv:Wt&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:at&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(x.sheenRoughnessMap.channel),specularMapUv:rt&&d(x.specularMap.channel),specularColorMapUv:Mt&&d(x.specularColorMap.channel),specularIntensityMapUv:O&&d(x.specularIntensityMap.channel),transmissionMapUv:ot&&d(x.transmissionMap.channel),thicknessMapUv:nt&&d(x.thicknessMap.channel),alphaMapUv:pt&&d(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(J||Bt),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!P.attributes.uv&&(kt||pt),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&J===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ct,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:kt&&x.map.isVideoTexture===!0&&he.getTransfer(x.map.colorSpace)===be,decodeVideoTextureEmissive:$&&x.emissiveMap.isVideoTexture===!0&&he.getTransfer(x.emissiveMap.colorSpace)===be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===An,flipSided:x.side===on,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:se&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&x.extensions.multiDraw===!0||ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ie.vertexUv1s=c.has(1),ie.vertexUv2s=c.has(2),ie.vertexUv3s=c.has(3),c.clear(),ie}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let T in x.defines)M.push(T),M.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(p(M,x),g(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function b(x){let M=f[x.type],T;if(M){let E=Ii[M];T=ep.clone(E.uniforms)}else T=x.uniforms;return T}function w(x,M){let T=h.get(M);return T!==void 0?++T.usedTimes:(T=new __(n,M,x,s),a.push(T),h.set(M,T)),T}function v(x){if(--x.usedTimes===0){let M=a.indexOf(x);a[M]=a[a.length-1],a.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){l.remove(x)}function y(){l.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:b,acquireProgram:w,releaseProgram:v,releaseShaderCache:S,programs:a,dispose:y}}function M_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,c){n.get(o)[l]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function S_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function bp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Mp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,m,_,p,g){let b=n[t];return b===void 0?(b={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:g},n[t]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=m,b.materialVariant=o(f),b.groupOrder=_,b.renderOrder=f.renderOrder,b.z=p,b.group=g),t++,b}function c(f,d,m,_,p,g,b){b.reversedDepth===!0&&(p=-p);let w=l(f,d,m,_,p,g);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):e.push(w)}function a(f,d,m,_,p,g){let b=l(f,d,m,_,p,g);m.transmission>0?i.unshift(b):m.transparent===!0?s.unshift(b):e.unshift(b)}function h(f,d){e.length>1&&e.sort(f||S_),i.length>1&&i.sort(d||bp),s.length>1&&s.sort(d||bp)}function u(){for(let f=t,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:a,finish:u,sort:h}}function w_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Mp,n.set(i,[o])):s>=r.length?(o=new Mp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function T_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new ue};break;case"SpotLight":e={position:new N,direction:new N,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function A_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function C_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function R_(n){let t=new T_,e=A_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)i.probe.push(new N);let s=new N,r=new jt,o=new jt;function l(a){let h=0,u=0,f=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let d=0,m=0,_=0,p=0,g=0,b=0,w=0,v=0,S=0,y=0,x=0,M=0,T=0,E=0;a.sort(C_);for(let D=0,V=a.length;D<V;D++){let P=a[D],L=P.color,z=P.intensity,U=P.distance,G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ms?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=L.r*z,u+=L.g*z,f+=L.b*z;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],z);E++}else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,Q=e.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[m]=Q,i.sunShadowMap[m]=G;let ct=Y.getViewportCount();for(let It=0;It<ct;It++)i.sunShadowMatrix[_+It]=Y.getMatrix(It),i.sunShadowCascade[_+It]=Y._cascadeData[It];_+=ct,m++}i.sun[d]=W,d++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,Q=e.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,i.directionalShadow[p]=Q,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=P.shadow.matrix,S++}i.directional[p]=W,p++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(L).multiplyScalar(z),W.distance=U,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[b]=W;let Y=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,Y.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[b]=Y.matrix,P.castShadow){let Q=e.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,i.spotShadow[b]=Q,i.spotShadowMap[b]=G,x++}b++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(L).multiplyScalar(z),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[w]=W,w++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let Y=P.shadow,Q=e.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=P.shadow.matrix,y++}i.point[g]=W,g++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(z),W.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[v]=W,v++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==b||R.rectAreaLength!==w||R.hemiLength!==v||R.numSunShadows!==m||R.numDirectionalShadows!==S||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==M||R.numLightProbes!==E)&&(i.sun.length=d,i.directional.length=p,i.spot.length=b,i.rectArea.length=w,i.point.length=g,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,R.sunLength=d,R.directionalLength=p,R.pointLength=g,R.spotLength=b,R.rectAreaLength=w,R.hemiLength=v,R.numSunShadows=m,R.numDirectionalShadows=S,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=M,R.numLightProbes=E,i.version=E_++)}function c(a,h){let u=0,f=0,d=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let b=0,w=a.length;b<w;b++){let v=a[b];if(v.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(v.isSpotLight){let S=i.spot[m];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let S=i.hemi[p];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:l,setupView:c,state:i}}function Sp(n){let t=new R_(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){i.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function a(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:a,pushLight:o,pushShadow:l}}function P_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new Sp(n),t.set(s,[l])):r>=o.length?(l=new Sp(n),o.push(l)):l=o[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}function U_(n,t,e){let i=new di,s=new mt,r=new mt,o=new de,l=new Ol,c=new Bl,a={},h=e.maxTextureSize,u={[si]:on,[on]:si,[An]:An},f=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:I_,fragmentShader:L_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Te;m.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ae(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let g=this.type;this.render=function(y,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===gd&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=aa);let T=n.getRenderTarget(),E=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Js),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let V=g!==this.type;V&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(L=>L.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,L=y.length;P<L;P++){let z=y[P],U=z.shadow;if(U===void 0){Xt("WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let G=U.getFrameExtents();s.multiply(G),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,U.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=W,U.map===null||V===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Or){if(z.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ge(s.x,s.y,{format:Ms,type:Jn,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),U.map.texture.name=z.name+".shadowMap",U.map.depthTexture=new Xn(s.x,s.y,ri),U.map.depthTexture.name=z.name+".shadowMapDepth",U.map.depthTexture.format=$i,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Qe,U.map.depthTexture.magFilter=Qe}else z.isPointLight?(U.map=new _a(s.x),U.map.depthTexture=new qo(s.x,an)):(U.map=new Ge(s.x,s.y),U.map.depthTexture=new Xn(s.x,s.y,an)),U.map.depthTexture.name=z.name+".shadowMap",U.map.depthTexture.format=$i,this.type===aa?(U.map.depthTexture.compareFunction=W?mu:pu,U.map.depthTexture.minFilter=Ue,U.map.depthTexture.magFilter=Ue):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Qe,U.map.depthTexture.magFilter=Qe);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let Y=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();z.isPointLight!==!0&&U.updateMatrices(z,M);let Q=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let ct=0;ct<Y;ct++){let It=U.getCamera(ct);if(z.isPointLight){let et=U.camera,yt=U.matrix,wt=z.distance||et.far;wt!==et.far&&(et.far=wt,et.updateProjectionMatrix()),ga.setFromMatrixPosition(z.matrixWorld),et.position.copy(ga),Nu.copy(et.position),Nu.add(D_[ct]),et.up.copy(N_[ct]),et.lookAt(Nu),et.updateMatrixWorld(),yt.makeTranslation(-ga.x,-ga.y,-ga.z),wp.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),U._frustum.setFromProjectionMatrix(wp,et.coordinateSystem,et.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,ct),n.clear();else{ct===0&&(n.setRenderTarget(U.map),n.clear());let et=U.getViewport(ct);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),D.viewport(o)}i=U.getFrustum(ct),v(x,M,It,z,Q,this.type)}U.isPointLightShadow!==!0&&this.type===Or&&b(U,M),U.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(T,E,R)};function b(y,x){let M=t.update(_);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ge(s.x,s.y,{format:Ms,type:Jn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(x,null,M,f,_,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(x,null,M,d,_,null)}function w(y,x,M,T){let E=null,R=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)E=R;else if(E=M.isPointLight===!0?c:l,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=E.uuid,V=x.uuid,P=a[D];P===void 0&&(P={},a[D]=P);let L=P[V];L===void 0&&(L=E.clone(),P[V]=L,x.addEventListener("dispose",S)),E=L}if(E.visible=x.visible,E.wireframe=x.wireframe,T===Or?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:u[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=n.properties.get(E);D.light=M}return E}function v(y,x,M,T,E,R){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&R===Or)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let P=t.update(y),L=y.material;if(Array.isArray(L)){let z=P.groups;for(let U=0,G=z.length;U<G;U++){let W=z[U],Y=L[W.materialIndex];if(Y&&Y.visible){let Q=w(y,Y,T,R);y.onBeforeShadow(n,y,x,M,P,Q,W),n.renderBufferDirect(M,null,P,Q,y,W),y.onAfterShadow(n,y,x,M,P,Q,W)}}}else if(L.visible){let z=w(y,L,T,R);y.onBeforeShadow(n,y,x,M,P,z,null),n.renderBufferDirect(M,null,P,z,y,null),y.onAfterShadow(n,y,x,M,P,z,null)}}let V=y.children;for(let P=0,L=V.length;P<L;P++)v(V[P],x,M,T,E,R)}function S(y){y.target.removeEventListener("dispose",S);for(let M in a){let T=a[M],E=y.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function F_(n,t){function e(){let O=!1,ot=new de,nt=null,St=new de(0,0,0,0);return{setMask:function(pt){nt!==pt&&!O&&(n.colorMask(pt,pt,pt,pt),nt=pt)},setLocked:function(pt){O=pt},setClear:function(pt,vt,Vt,se,ft){ft===!0&&(pt*=se,vt*=se,Vt*=se),ot.set(pt,vt,Vt,se),St.equals(ot)===!1&&(n.clearColor(pt,vt,Vt,se),St.copy(ot))},reset:function(){O=!1,nt=null,St.set(-1,0,0,0)}}}function i(){let O=!1,ot=!1,nt=null,St=null,pt=null;return{setReversed:function(vt){if(ot!==vt){let Vt=t.get("EXT_clip_control");vt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),ot=vt;let se=pt;pt=null,this.setClear(se)}},getReversed:function(){return ot},setTest:function(vt){vt?gt(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(vt){nt!==vt&&!O&&(n.depthMask(vt),nt=vt)},setFunc:function(vt){if(ot&&(vt=Yd[vt]),St!==vt){switch(vt){case _l:n.depthFunc(n.NEVER);break;case vl:n.depthFunc(n.ALWAYS);break;case yl:n.depthFunc(n.LESS);break;case Tr:n.depthFunc(n.LEQUAL);break;case bl:n.depthFunc(n.EQUAL);break;case Ml:n.depthFunc(n.GEQUAL);break;case Sl:n.depthFunc(n.GREATER);break;case wl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=vt}},setLocked:function(vt){O=vt},setClear:function(vt){pt!==vt&&(pt=vt,ot&&(vt=1-vt),n.clearDepth(vt))},reset:function(){O=!1,nt=null,St=null,pt=null,ot=!1}}}function s(){let O=!1,ot=null,nt=null,St=null,pt=null,vt=null,Vt=null,se=null,ft=null;return{setTest:function(Ht){O||(Ht?gt(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(Ht){ot!==Ht&&!O&&(n.stencilMask(Ht),ot=Ht)},setFunc:function(Ht,ie,Ct){(nt!==Ht||St!==ie||pt!==Ct)&&(n.stencilFunc(Ht,ie,Ct),nt=Ht,St=ie,pt=Ct)},setOp:function(Ht,ie,Ct){(vt!==Ht||Vt!==ie||se!==Ct)&&(n.stencilOp(Ht,ie,Ct),vt=Ht,Vt=ie,se=Ct)},setLocked:function(Ht){O=Ht},setClear:function(Ht){ft!==Ht&&(n.clearStencil(Ht),ft=Ht)},reset:function(){O=!1,ot=null,nt=null,St=null,pt=null,vt=null,Vt=null,se=null,ft=null}}}let r=new e,o=new i,l=new s,c={},a=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],_=null,p=!1,g=null,b=null,w=null,v=null,S=null,y=null,x=null,M=new ue(0,0,0),T=0,E=!1,R=null,D=null,V=null,P=null,L=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(W)[1]),U=G>=1):W.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),U=G>=2);let Y=null,Q={},ct=n.getParameter(n.SCISSOR_BOX),It=n.getParameter(n.VIEWPORT),et=new de().fromArray(ct),yt=new de().fromArray(It);function wt(O,ot,nt,St){let pt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(O,vt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<nt;Vt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(ot+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return vt}let Lt={};Lt[n.TEXTURE_2D]=wt(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[n.TEXTURE_2D_ARRAY]=wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),gt(n.DEPTH_TEST),o.setFunc(Tr),H(!1),J(qh),gt(n.CULL_FACE),q(Js);function gt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Nt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function ae(O,ot){return f[O]!==ot?(n.bindFramebuffer(O,ot),f[O]=ot,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ot),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ot),!0):!1}function kt(O,ot){let nt=m,St=!1;if(O){nt=d.get(ot),nt===void 0&&(nt=[],d.set(ot,nt));let pt=O.textures;if(nt.length!==pt.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,Vt=pt.length;vt<Vt;vt++)nt[vt]=n.COLOR_ATTACHMENT0+vt;nt.length=pt.length,St=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,St=!0);St&&n.drawBuffers(nt)}function Jt(O){return _!==O?(n.useProgram(O),_=O,!0):!1}let Et={[is]:n.FUNC_ADD,[xd]:n.FUNC_SUBTRACT,[_d]:n.FUNC_REVERSE_SUBTRACT};Et[vd]=n.MIN,Et[yd]=n.MAX;let X={[bd]:n.ZERO,[Ql]:n.ONE,[Md]:n.SRC_COLOR,[Kh]:n.SRC_ALPHA,[Ed]:n.SRC_ALPHA_SATURATE,[Td]:n.DST_COLOR,[wd]:n.DST_ALPHA,[Sd]:n.ONE_MINUS_SRC_COLOR,[$h]:n.ONE_MINUS_SRC_ALPHA,[Ad]:n.ONE_MINUS_DST_COLOR,[tc]:n.ONE_MINUS_DST_ALPHA,[Cd]:n.CONSTANT_COLOR,[Rd]:n.ONE_MINUS_CONSTANT_COLOR,[Pd]:n.CONSTANT_ALPHA,[Id]:n.ONE_MINUS_CONSTANT_ALPHA};function q(O,ot,nt,St,pt,vt,Vt,se,ft,Ht){if(O===Js){p===!0&&(Nt(n.BLEND),p=!1);return}if(p===!1&&(gt(n.BLEND),p=!0),O!==jl){if(O!==g||Ht!==E){if((b!==is||S!==is)&&(n.blendEquation(n.FUNC_ADD),b=is,S=is),Ht)switch(O){case Br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yh:n.blendFunc(n.ONE,n.ONE);break;case Zh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Zt("WebGLState: Invalid blending: ",O);break}else switch(O){case Br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zh:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jh:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",O);break}w=null,v=null,y=null,x=null,M.set(0,0,0),T=0,g=O,E=Ht}return}pt=pt||ot,vt=vt||nt,Vt=Vt||St,(ot!==b||pt!==S)&&(n.blendEquationSeparate(Et[ot],Et[pt]),b=ot,S=pt),(nt!==w||St!==v||vt!==y||Vt!==x)&&(n.blendFuncSeparate(X[nt],X[St],X[vt],X[Vt]),w=nt,v=St,y=vt,x=Vt),(se.equals(M)===!1||ft!==T)&&(n.blendColor(se.r,se.g,se.b,ft),M.copy(se),T=ft),g=O,E=!1}function F(O,ot){O.side===An?Nt(n.CULL_FACE):gt(n.CULL_FACE);let nt=O.side===on;ot&&(nt=!nt),H(nt),O.blending===Br&&O.transparent===!1?q(Js):q(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let St=O.stencilWrite;l.setTest(St),St&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),$(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?gt(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function H(O){R!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),R=O)}function J(O){O!==pd?(gt(n.CULL_FACE),O!==D&&(O===qh?n.cullFace(n.BACK):O===md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),D=O}function xt(O){O!==V&&(U&&n.lineWidth(O),V=O)}function $(O,ot,nt){O?(gt(n.POLYGON_OFFSET_FILL),(P!==ot||L!==nt)&&(P=ot,L=nt,o.getReversed()&&(ot=-ot,nt=-nt),n.polygonOffset(ot,nt))):Nt(n.POLYGON_OFFSET_FILL)}function lt(O){O?gt(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function ht(O){O===void 0&&(O=n.TEXTURE0+z-1),Y!==O&&(n.activeTexture(O),Y=O)}function Bt(O,ot,nt){nt===void 0&&(Y===null?nt=n.TEXTURE0+z-1:nt=Y);let St=Q[nt];St===void 0&&(St={type:void 0,texture:void 0},Q[nt]=St),(St.type!==O||St.texture!==ot)&&(Y!==nt&&(n.activeTexture(nt),Y=nt),n.bindTexture(O,ot||Lt[O]),St.type=O,St.texture=ot)}function B(){let O=Q[Y];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function me(){try{n.compressedTexImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function Kt(){try{n.compressedTexImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function ye(){try{n.texSubImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function bt(){try{n.texSubImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function Pe(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function Gt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function Wt(){try{n.texStorage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function I(){try{n.texStorage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function A(){try{n.texImage2D(...arguments)}catch(O){Zt("WebGLState:",O)}}function Z(){try{n.texImage3D(...arguments)}catch(O){Zt("WebGLState:",O)}}function ut(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function at(O,ot){u[O]!==ot&&(n.pixelStorei(O,ot),u[O]=ot)}function dt(O){et.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),et.copy(O))}function _t(O){yt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),yt.copy(O))}function it(O,ot){let nt=a.get(ot);nt===void 0&&(nt=new WeakMap,a.set(ot,nt));let St=nt.get(O);St===void 0&&(St=n.getUniformBlockIndex(ot,O.name),n.uniformBlockBinding(ot,St,St),nt.set(O,St))}function rt(O,ot,nt){let pt=a.get(ot).get(O);c[pt]!==nt&&(n.bindBufferBase(n.UNIFORM_BUFFER,pt,nt),c[pt]=nt)}function Mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,Q={},f={},c={},d=new WeakMap,m=[],_=null,p=!1,g=null,b=null,w=null,v=null,S=null,y=null,x=null,M=new ue(0,0,0),T=0,E=!1,R=null,D=null,V=null,P=null,L=null,et.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:gt,disable:Nt,bindFramebuffer:ae,drawBuffers:kt,useProgram:Jt,setBlending:q,setMaterial:F,setFlipSided:H,setCullFace:J,setLineWidth:xt,setPolygonOffset:$,setScissorTest:lt,activeTexture:ht,bindTexture:Bt,unbindTexture:B,compressedTexImage2D:me,compressedTexImage3D:Kt,texImage2D:A,texImage3D:Z,pixelStorei:at,getParameter:ut,updateUBOMapping:it,uniformBlockBinding:rt,texStorage2D:Wt,texStorage3D:I,texSubImage2D:ye,texSubImage3D:bt,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Gt,scissor:dt,viewport:_t,reset:Mt}}function O_(n,t,e,i,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new mt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,_=new FinalizationRegistry(I=>m.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return p?new OffscreenCanvas(I,A):Ar("canvas")}function b(I,A,Z){let ut=1,at=Wt(I);if((at.width>Z||at.height>Z)&&(ut=Z/Math.max(at.width,at.height)),ut<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let dt=Math.floor(ut*at.width),_t=Math.floor(ut*at.height);f===void 0&&(f=g(dt,_t));let it=A?g(dt,_t):f;return it.width=dt,it.height=_t,it.getContext("2d").drawImage(I,0,0,dt,_t),Xt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+dt+"x"+_t+")."),it}else return"data"in I&&Xt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),I;return I}function w(I){return I.generateMipmaps}function v(I){n.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,A,Z,ut,at,dt=!1){if(I!==null){if(n[I]!==void 0)return n[I];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _t;ut&&(_t=t.get("EXT_texture_norm16"),_t||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=A;if(A===n.RED&&(Z===n.FLOAT&&(it=n.R32F),Z===n.HALF_FLOAT&&(it=n.R16F),Z===n.UNSIGNED_BYTE&&(it=n.R8),Z===n.UNSIGNED_SHORT&&_t&&(it=_t.R16_EXT),Z===n.SHORT&&_t&&(it=_t.R16_SNORM_EXT)),A===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.R8UI),Z===n.UNSIGNED_SHORT&&(it=n.R16UI),Z===n.UNSIGNED_INT&&(it=n.R32UI),Z===n.BYTE&&(it=n.R8I),Z===n.SHORT&&(it=n.R16I),Z===n.INT&&(it=n.R32I)),A===n.RG&&(Z===n.FLOAT&&(it=n.RG32F),Z===n.HALF_FLOAT&&(it=n.RG16F),Z===n.UNSIGNED_BYTE&&(it=n.RG8),Z===n.UNSIGNED_SHORT&&_t&&(it=_t.RG16_EXT),Z===n.SHORT&&_t&&(it=_t.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RG8UI),Z===n.UNSIGNED_SHORT&&(it=n.RG16UI),Z===n.UNSIGNED_INT&&(it=n.RG32UI),Z===n.BYTE&&(it=n.RG8I),Z===n.SHORT&&(it=n.RG16I),Z===n.INT&&(it=n.RG32I)),A===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(it=n.RGB16UI),Z===n.UNSIGNED_INT&&(it=n.RGB32UI),Z===n.BYTE&&(it=n.RGB8I),Z===n.SHORT&&(it=n.RGB16I),Z===n.INT&&(it=n.RGB32I)),A===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),Z===n.UNSIGNED_INT&&(it=n.RGBA32UI),Z===n.BYTE&&(it=n.RGBA8I),Z===n.SHORT&&(it=n.RGBA16I),Z===n.INT&&(it=n.RGBA32I)),A===n.RGB&&(Z===n.UNSIGNED_SHORT&&_t&&(it=_t.RGB16_EXT),Z===n.SHORT&&_t&&(it=_t.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),A===n.RGBA){let rt=dt?Oo:he.getTransfer(at);Z===n.FLOAT&&(it=n.RGBA32F),Z===n.HALF_FLOAT&&(it=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(it=rt===be?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&_t&&(it=_t.RGBA16_EXT),Z===n.SHORT&&_t&&(it=_t.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(I,A){let Z;return I?A===null||A===an||A===$s?Z=n.DEPTH24_STENCIL8:A===ri?Z=n.DEPTH32F_STENCIL8:A===kr&&(Z=n.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===an||A===$s?Z=n.DEPTH_COMPONENT24:A===ri?Z=n.DEPTH_COMPONENT32F:A===kr&&(Z=n.DEPTH_COMPONENT16),Z}function M(I,A){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==Qe&&I.minFilter!==Ue?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function T(I){let A=new WeakRef(I);i.get(I).__ref=A,m.add(A),_.register(I,A,A)}function E(I){let A=i.get(I).__ref;A!==void 0&&(m.delete(A),_.unregister(A))}function R(I){V(I.target)}function D(I){P(I.target)}function V(I){I.removeEventListener("dispose",R),E(I),z(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function P(I){I.removeEventListener("dispose",D),E(I),G(I)}function L(){for(let I of m){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?P(A):V(A))}m.clear(),u.clear()}function z(I){let A=i.get(I);if(A.__webglInit===void 0)return;let Z=I.source,ut=d.get(Z);if(ut){let at=ut[A.__cacheKey];at.usedTimes--,at.usedTimes===0&&U(I),Object.keys(ut).length===0&&d.delete(Z)}i.remove(I)}function U(I){let A=i.get(I);n.deleteTexture(A.__webglTexture);let Z=I.source,ut=d.get(Z);delete ut[A.__cacheKey],o.memory.textures--}function G(I){let A=i.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Z=I.depthTexture;if(Z&&Z.renderTarget===I&&V(Z),I.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(A.__webglFramebuffer[at]))for(let dt=0;dt<A.__webglFramebuffer[at].length;dt++)n.deleteFramebuffer(A.__webglFramebuffer[at][dt]);else n.deleteFramebuffer(A.__webglFramebuffer[at]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[at])}else{if(Array.isArray(A.__webglFramebuffer))for(let at=0;at<A.__webglFramebuffer.length;at++)n.deleteFramebuffer(A.__webglFramebuffer[at]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let at=0;at<A.__webglColorRenderbuffer.length;at++)A.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[at]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ut=I.textures;for(let at=0,dt=ut.length;at<dt;at++){let _t=i.get(ut[at]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),o.memory.textures--),i.remove(ut[at])}i.remove(I)}let W=0;function Y(){W=0}function Q(){return W}function ct(I){W=I}function It(){let I=W;return I>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,I}function et(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function yt(I,A){let Z=i.get(I);if(I.isVideoTexture&&Pe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){let ut=I.image;if(ut===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{F(Z,I,A);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+A)}function wt(I,A){let Z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){F(Z,I,A);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+A)}function Lt(I,A){let Z=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){F(Z,I,A);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+A)}function gt(I,A){let Z=i.get(I);if(I.version>0&&Z.__version!==I.version){H(Z,I,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+A)}let Nt={[Gs]:n.REPEAT,[jn]:n.CLAMP_TO_EDGE,[Tl]:n.MIRRORED_REPEAT},ae={[Qe]:n.NEAREST,[Nd]:n.NEAREST_MIPMAP_NEAREST,[la]:n.NEAREST_MIPMAP_LINEAR,[Ue]:n.LINEAR,[ic]:n.LINEAR_MIPMAP_NEAREST,[Zn]:n.LINEAR_MIPMAP_LINEAR},kt={[Bd]:n.NEVER,[gu]:n.ALWAYS,[zd]:n.LESS,[pu]:n.LEQUAL,[kd]:n.EQUAL,[mu]:n.GEQUAL,[Vd]:n.GREATER,[Gd]:n.NOTEQUAL};function Jt(I,A){if(A.type===ri&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ue||A.magFilter===ic||A.magFilter===la||A.magFilter===Zn||A.minFilter===Ue||A.minFilter===ic||A.minFilter===la||A.minFilter===Zn)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Nt[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Nt[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Nt[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ae[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ae[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,kt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Qe||A.minFilter!==la&&A.minFilter!==Zn||A.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Et(I,A){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",R),T(A));let ut=A.source,at=d.get(ut);at===void 0&&(at={},d.set(ut,at));let dt=et(A);if(dt!==I.__cacheKey){at[dt]===void 0&&(at[dt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),at[dt].usedTimes++;let _t=at[I.__cacheKey];_t!==void 0&&(at[I.__cacheKey].usedTimes--,_t.usedTimes===0&&U(A)),I.__cacheKey=dt,I.__webglTexture=at[dt].texture}return Z}function X(I,A,Z){return Math.floor(Math.floor(I/Z)/A)}function q(I,A,Z,ut){let dt=I.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,Z,ut,A.data);else{dt.sort((O,ot)=>O.start-ot.start);let _t=0;for(let O=1;O<dt.length;O++){let ot=dt[_t],nt=dt[O],St=ot.start+ot.count,pt=X(nt.start,A.width,4),vt=X(ot.start,A.width,4);nt.start<=St+1&&pt===vt&&X(nt.start+nt.count-1,A.width,4)===pt?ot.count=Math.max(ot.count,nt.start+nt.count-ot.start):(++_t,dt[_t]=nt)}dt.length=_t+1;let it=e.getParameter(n.UNPACK_ROW_LENGTH),rt=e.getParameter(n.UNPACK_SKIP_PIXELS),Mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let O=0,ot=dt.length;O<ot;O++){let nt=dt[O],St=Math.floor(nt.start/4),pt=Math.ceil(nt.count/4),vt=St%A.width,Vt=Math.floor(St/A.width),se=pt,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(n.TEXTURE_2D,0,vt,Vt,se,ft,Z,ut,A.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,it),e.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt)}}function F(I,A,Z){let ut=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ut=n.TEXTURE_3D);let at=Et(I,A),dt=A.source;e.bindTexture(ut,I.__webglTexture,n.TEXTURE0+Z);let _t=i.get(dt);if(dt.version!==_t.__version||at===!0){if(e.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ft=he.getPrimaries(he.workingColorSpace),Ht=A.colorSpace===gi?null:he.getPrimaries(A.colorSpace),ie=A.colorSpace===gi||ft===Ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let rt=b(A.image,!1,s.maxTextureSize);rt=Gt(A,rt);let Mt=r.convert(A.format,A.colorSpace),O=r.convert(A.type),ot=y(A.internalFormat,Mt,O,A.normalized,A.colorSpace,A.isVideoTexture);Jt(ut,A);let nt,St=A.mipmaps,pt=A.isVideoTexture!==!0,vt=_t.__version===void 0||at===!0,Vt=dt.dataReady,se=M(A,rt);if(A.isDepthTexture)ot=x(A.format===ss,A.type),vt&&(pt?e.texStorage2D(n.TEXTURE_2D,1,ot,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,ot,rt.width,rt.height,0,Mt,O,null));else if(A.isDataTexture)if(St.length>0){pt&&vt&&e.texStorage2D(n.TEXTURE_2D,se,ot,St[0].width,St[0].height);for(let ft=0,Ht=St.length;ft<Ht;ft++)nt=St[ft],pt?Vt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,nt.width,nt.height,Mt,O,nt.data):e.texImage2D(n.TEXTURE_2D,ft,ot,nt.width,nt.height,0,Mt,O,nt.data);A.generateMipmaps=!1}else pt?(vt&&e.texStorage2D(n.TEXTURE_2D,se,ot,rt.width,rt.height),Vt&&q(A,rt,Mt,O)):e.texImage2D(n.TEXTURE_2D,0,ot,rt.width,rt.height,0,Mt,O,rt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){pt&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,ot,St[0].width,St[0].height,rt.depth);for(let ft=0,Ht=St.length;ft<Ht;ft++)if(nt=St[ft],A.format!==mi)if(Mt!==null)if(pt){if(Vt)if(A.layerUpdates.size>0){let ie=Au(nt.width,nt.height,A.format,A.type);for(let Ct of A.layerUpdates){let Me=nt.data.subarray(Ct*ie/nt.data.BYTES_PER_ELEMENT,(Ct+1)*ie/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Ct,nt.width,nt.height,1,Mt,Me)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,nt.width,nt.height,rt.depth,Mt,nt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,ot,nt.width,nt.height,rt.depth,0,nt.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,nt.width,nt.height,rt.depth,Mt,O,nt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,ot,nt.width,nt.height,rt.depth,0,Mt,O,nt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{pt&&vt&&e.texStorage2D(n.TEXTURE_2D,se,ot,St[0].width,St[0].height);for(let ft=0,Ht=St.length;ft<Ht;ft++)nt=St[ft],A.format!==mi?Mt!==null?pt?Vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,nt.width,nt.height,Mt,nt.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,ot,nt.width,nt.height,0,nt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Vt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,nt.width,nt.height,Mt,O,nt.data):e.texImage2D(n.TEXTURE_2D,ft,ot,nt.width,nt.height,0,Mt,O,nt.data)}else if(A.isDataArrayTexture)if(pt){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,ot,rt.width,rt.height,rt.depth),Vt)if(A.layerUpdates.size>0){let ft=Au(rt.width,rt.height,A.format,A.type);for(let Ht of A.layerUpdates){let ie=rt.data.subarray(Ht*ft/rt.data.BYTES_PER_ELEMENT,(Ht+1)*ft/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ht,rt.width,rt.height,1,Mt,O,ie)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Mt,O,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ot,rt.width,rt.height,rt.depth,0,Mt,O,rt.data);else if(A.isData3DTexture)pt?(vt&&e.texStorage3D(n.TEXTURE_3D,se,ot,rt.width,rt.height,rt.depth),Vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Mt,O,rt.data)):e.texImage3D(n.TEXTURE_3D,0,ot,rt.width,rt.height,rt.depth,0,Mt,O,rt.data);else if(A.isFramebufferTexture){if(vt)if(pt)e.texStorage2D(n.TEXTURE_2D,se,ot,rt.width,rt.height);else{let ft=rt.width,Ht=rt.height;for(let ie=0;ie<se;ie++)e.texImage2D(n.TEXTURE_2D,ie,ot,ft,Ht,0,Mt,O,null),ft>>=1,Ht>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){let ft=n.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),rt.parentNode!==ft){ft.appendChild(rt),u.add(A),ft.onpaint=Ht=>{let ie=Ht.changedElements;for(let Ct of u)ie.includes(Ct.image)&&(Ct.needsUpdate=!0)},ft.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,rt);else{let ie=n.RGBA,Ct=n.RGBA,Me=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ie,Ct,Me,rt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(St.length>0){if(pt&&vt){let ft=Wt(St[0]);e.texStorage2D(n.TEXTURE_2D,se,ot,ft.width,ft.height)}for(let ft=0,Ht=St.length;ft<Ht;ft++)nt=St[ft],pt?Vt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Mt,O,nt):e.texImage2D(n.TEXTURE_2D,ft,ot,Mt,O,nt);A.generateMipmaps=!1}else if(pt){if(vt){let ft=Wt(rt);e.texStorage2D(n.TEXTURE_2D,se,ot,ft.width,ft.height)}Vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,O,rt)}else e.texImage2D(n.TEXTURE_2D,0,ot,Mt,O,rt);w(A)&&A.mipmapsAutoUpdate===!0&&v(ut),_t.__version=dt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function H(I,A,Z){if(A.image.length!==6)return;let ut=Et(I,A),at=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Z);let dt=i.get(at);if(at.version!==dt.__version||ut===!0){e.activeTexture(n.TEXTURE0+Z);let _t=he.getPrimaries(he.workingColorSpace),it=A.colorSpace===gi?null:he.getPrimaries(A.colorSpace),rt=A.colorSpace===gi||_t===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Mt=A.isCompressedTexture||A.image[0].isCompressedTexture,O=A.image[0]&&A.image[0].isDataTexture,ot=[];for(let Ct=0;Ct<6;Ct++)!Mt&&!O?ot[Ct]=b(A.image[Ct],!0,s.maxCubemapSize):ot[Ct]=O?A.image[Ct].image:A.image[Ct],ot[Ct]=Gt(A,ot[Ct]);let nt=ot[0],St=r.convert(A.format,A.colorSpace),pt=r.convert(A.type),vt=y(A.internalFormat,St,pt,A.normalized,A.colorSpace),Vt=A.isVideoTexture!==!0,se=dt.__version===void 0||ut===!0,ft=at.dataReady,Ht=M(A,nt);Jt(n.TEXTURE_CUBE_MAP,A);let ie;if(A.isDepthTexture){if(vt=x(A.format===ss,A.type),se)if(Vt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,vt,nt.width,nt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,nt.width,nt.height,0,St,pt,null)}else if(Mt){Vt&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,vt,nt.width,nt.height);for(let Ct=0;Ct<6;Ct++){ie=ot[Ct].mipmaps;for(let Me=0;Me<ie.length;Me++){let Ke=ie[Me];A.format!==mi?St!==null?Vt?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Me,0,0,Ke.width,Ke.height,St,Ke.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Me,vt,Ke.width,Ke.height,0,Ke.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Me,0,0,Ke.width,Ke.height,St,pt,Ke.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Me,vt,Ke.width,Ke.height,0,St,pt,Ke.data)}}}else{if(ie=A.mipmaps,Vt&&se){ie.length>0&&Ht++;let Ct=Wt(ot[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,vt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(O){Vt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ot[Ct].width,ot[Ct].height,St,pt,ot[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,ot[Ct].width,ot[Ct].height,0,St,pt,ot[Ct].data);for(let Me=0;Me<ie.length;Me++){let hs=ie[Me].image[Ct].image;Vt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Me+1,0,0,hs.width,hs.height,St,pt,hs.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Me+1,vt,hs.width,hs.height,0,St,pt,hs.data)}}else{Vt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,St,pt,ot[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,St,pt,ot[Ct]);for(let Me=0;Me<ie.length;Me++){let Ke=ie[Me];Vt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Me+1,0,0,St,pt,Ke.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Me+1,vt,St,pt,Ke.image[Ct])}}}w(A)&&A.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),dt.__version=at.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function J(I,A,Z,ut,at,dt){let _t=r.convert(Z.format,Z.colorSpace),it=r.convert(Z.type),rt=y(Z.internalFormat,_t,it,Z.normalized,Z.colorSpace),Mt=i.get(A),O=i.get(Z);if(O.__renderTarget=A,!Mt.__hasExternalTextures){let ot=Math.max(1,A.width>>dt),nt=Math.max(1,A.height>>dt);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,dt,rt,ot,nt,A.depth,0,_t,it,null):e.texImage2D(at,dt,rt,ot,nt,0,_t,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),bt(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,at,O.__webglTexture,0,ye(A)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,at,O.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(I,A,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){let ut=A.depthTexture,at=ut&&ut.isDepthTexture?ut.type:null,dt=x(A.stencilBuffer,at),_t=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;bt(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye(A),dt,A.width,A.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye(A),dt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,dt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,I)}else{let ut=A.textures;for(let at=0;at<ut.length;at++){let dt=ut[at],_t=r.convert(dt.format,dt.colorSpace),it=r.convert(dt.type),rt=y(dt.internalFormat,_t,it,dt.normalized,dt.colorSpace);bt(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye(A),rt,A.width,A.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye(A),rt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,rt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $(I,A,Z){let ut=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=i.get(A.depthTexture);at.__renderTarget=A;let dt=ut?A.depthTexture.image[0]:A.depthTexture.image;(!at.__webglTexture||dt.width!==A.width||dt.height!==A.height)&&(dt.width=A.width,dt.height=A.height,A.depthTexture.needsUpdate=!0),ut?gt(A.depthTexture,0):yt(A.depthTexture,0);let _t=at.__webglTexture,it=ye(A),rt=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,Mt=A.depthTexture.format===ss?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===$i)bt(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,rt,_t,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,rt,_t,0);else if(A.depthTexture.format===ss)bt(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,rt,_t,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,rt,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(I){let A=i.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let ut=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ut){let at=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ut.removeEventListener("dispose",at)};ut.addEventListener("dispose",at),A.__depthDisposeCallback=at}A.__boundDepthTexture=ut}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(Z)for(let ut=0;ut<6;ut++)$(A.__webglFramebuffer[ut],I,ut);else I.texture.mipmaps.length>0?$(A.__webglFramebuffer[0],I,0):$(A.__webglFramebuffer,I,0);else if(Z){A.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ut]),A.__webglDepthbuffer[ut]===void 0)A.__webglDepthbuffer[ut]=n.createRenderbuffer(),xt(A.__webglDepthbuffer[ut],I,!1);else{let at=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=A.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,dt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),xt(A.__webglDepthbuffer,I,!1);else{let at=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(I,A,Z){let ut=i.get(I);A!==void 0&&J(ut.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&lt(I)}function Bt(I){let A=I.texture,Z=i.get(I),ut=i.get(A);I.addEventListener("dispose",D),T(I);let at=I.textures,dt=I.isWebGLCubeRenderTarget===!0,_t=at.length>1;if(_t||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=A.version,o.memory.textures++),dt){Z.__webglFramebuffer=[];for(let it=0;it<6;it++)if(A.mipmaps.length>0){Z.__webglFramebuffer[it]=[];for(let rt=0;rt<A.mipmaps.length;rt++)Z.__webglFramebuffer[it][rt]=n.createFramebuffer()}else Z.__webglFramebuffer[it]=n.createFramebuffer()}else{if(A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let it=0;it<A.mipmaps.length;it++)Z.__webglFramebuffer[it]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(_t)for(let it=0,rt=at.length;it<rt;it++){let Mt=i.get(at[it]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&bt(I)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let it=0;it<at.length;it++){let rt=at[it];Z.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[it]);let Mt=r.convert(rt.format,rt.colorSpace),O=r.convert(rt.type),ot=y(rt.internalFormat,Mt,O,rt.normalized,rt.colorSpace,I.isXRRenderTarget===!0),nt=ye(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,ot,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,Z.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(Z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),Jt(n.TEXTURE_CUBE_MAP,A);for(let it=0;it<6;it++)if(A.mipmaps.length>0)for(let rt=0;rt<A.mipmaps.length;rt++)J(Z.__webglFramebuffer[it][rt],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,rt);else J(Z.__webglFramebuffer[it],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);w(A)?v(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let it=0,rt=at.length;it<rt;it++){let Mt=at[it],O=i.get(Mt),ot=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ot=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,O.__webglTexture),Jt(ot,Mt),J(Z.__webglFramebuffer,I,Mt,n.COLOR_ATTACHMENT0+it,ot,0),w(Mt)&&v(ot)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(it=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,ut.__webglTexture),Jt(it,A),A.mipmaps.length>0)for(let rt=0;rt<A.mipmaps.length;rt++)J(Z.__webglFramebuffer[rt],I,A,n.COLOR_ATTACHMENT0,it,rt);else J(Z.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,it,0);w(A)?v(it):A.mipmaps.length>0&&n.texParameteri(it,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&lt(I)}function B(I){let A=I.textures;for(let Z=0,ut=A.length;Z<ut;Z++){let at=A[Z];if(w(at)&&at.mipmapsAutoUpdate===!0){let dt=S(I),_t=i.get(at).__webglTexture;e.bindTexture(dt,_t),v(dt),e.unbindTexture()}}}let me=[];function Kt(I){if(I.samples>0){if(bt(I)===!1){let A=I.textures,Z=I.width,ut=I.height,at=n.COLOR_BUFFER_BIT,dt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(I),it=A.length>1;if(it)for(let Mt=0;Mt<A.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Mt=0;Mt<A.length;Mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[Mt]);let O=i.get(A[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,Z,ut,0,0,Z,ut,at,n.NEAREST),c===!0&&(me.length=0,me.push(n.COLOR_ATTACHMENT0+Mt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&me.push(dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let Mt=0;Mt<A.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[Mt]);let O=i.get(A[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,O,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function ye(I){return Math.min(s.maxSamples,I.samples)}function bt(I){let A=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Pe(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Gt(I,A){let Z=I.colorSpace,ut=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==Fo&&Z!==gi&&(he.getTransfer(Z)===be?(ut!==mi||at!==En)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",Z)),A}function Wt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(a.width=I.naturalWidth||I.width,a.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(a.width=I.displayWidth,a.height=I.displayHeight):(a.width=I.width,a.height=I.height),a}this.allocateTextureUnit=It,this.resetTextureUnits=Y,this.getTextureUnits=Q,this.setTextureUnits=ct,this.setTexture2D=yt,this.setTexture2DArray=wt,this.setTexture3D=Lt,this.setTextureCube=gt,this.rebindTextures=ht,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=bt,this.dispose=L}function B_(n,t){function e(i,s=gi){let r,o=he.getTransfer(s);if(i===En)return n.UNSIGNED_BYTE;if(i===rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===au)return n.BYTE;if(i===lu)return n.SHORT;if(i===kr)return n.UNSIGNED_SHORT;if(i===sc)return n.INT;if(i===an)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===Jn)return n.HALF_FLOAT;if(i===uu)return n.ALPHA;if(i===fu)return n.RGB;if(i===mi)return n.RGBA;if(i===$i)return n.DEPTH_COMPONENT;if(i===ss)return n.DEPTH_STENCIL;if(i===Vr)return n.RED;if(i===ac)return n.RED_INTEGER;if(i===Ms)return n.RG;if(i===lc)return n.RG_INTEGER;if(i===Gr)return n.RGBA_INTEGER;if(i===ca||i===ha||i===ua||i===fa)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cc||i===hc||i===uc||i===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dc||i===pc||i===mc||i===gc||i===xc||i===da||i===_c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===dc||i===pc)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===gc)return r.COMPRESSED_R11_EAC;if(i===xc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===da)return r.COMPRESSED_RG11_EAC;if(i===_c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vc||i===yc||i===bc||i===Mc||i===Sc||i===wc||i===Tc||i===Ac||i===Ec||i===Cc||i===Rc||i===Pc||i===Ic||i===Lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ac)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ec)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ic)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dc||i===Nc||i===Uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Dc)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fc||i===Oc||i===pa||i===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$s?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function G_(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Su(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,b,w,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&l(p,g)):g.isPointsMaterial?c(p,g,b,w):g.isSpriteMaterial?a(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===on&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===on&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let b=t.get(g),w=b.envMap,v=b.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Up),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function l(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,b,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*b,p.scale.value=w*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,b){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let b=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function H_(n,t,e,i){let s={},r={};function o(b,w){let v=w.program;i.uniformBlockBinding(b,v,s[b.id])}function l(b,w){let v=s[b.id];v===void 0&&(m(b),v=c(b),s[b.id]=v,b.addEventListener("dispose",p));let S=w.program;i.updateUBOMapping(b,S);let y=t.render.frame;r[b.id]!==y&&(a(b),r[b.id]=y)}function c(b){let w=n.createBuffer(),v=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,v,S),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function a(b){let w=s[b.id],v=b.uniforms,S=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let y=0,x=v.length;y<x;y++){let M=v[y];if(Array.isArray(M))for(let T=0,E=M.length;T<E;T++)h(M[T],y,T,S);else h(M,y,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,w,v,S){if(f(b,w,v,S)===!0){let y=b.__offset,x=b.value;if(Array.isArray(x)){let M=0;for(let T=0;T<x.length;T++){let E=x[T],R=_(E,!0);u(E,b.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,b.__data)}}function u(b,w,v){typeof b=="number"||typeof b=="boolean"?w[v]=b:b.isMatrix3?(w[v]=b.elements[0],w[v+1]=b.elements[1],w[v+2]=b.elements[2],w[v+3]=0,w[v+4]=b.elements[3],w[v+5]=b.elements[4],w[v+6]=b.elements[5],w[v+7]=0,w[v+8]=b.elements[6],w[v+9]=b.elements[7],w[v+10]=b.elements[8],w[v+11]=0):ArrayBuffer.isView(b)?w.set(b.subarray(0,w.length-v),v):b.toArray(w,v)}function f(b,w,v,S){let y=b.value,x=w+"_"+v;if(Array.isArray(y)){S[x]===void 0&&(S[x]=[]);let M=S[x],T=!1;for(let E=0;E<y.length;E++)d(y[E],M,E)===!0&&(T=!0);return T}return d(y,S,x)}function d(b,w,v){if(w[v]===void 0)return typeof b=="number"||typeof b=="boolean"?w[v]=b:ArrayBuffer.isView(b)?w[v]=b.slice():w[v]=b.clone(),!0;{let S=w[v];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return w[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function m(b){let w=b.uniforms,v=0,S=16;for(let x=0,M=w.length;x<M;x++){let T=Array.isArray(w[x])?w[x]:[w[x]];for(let E=0,R=T.length;E<R;E++){let D=T[E],V=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(w[x])||Array.isArray(D.value),L=v;for(let U=0,G=V.length;U<G;U++){let W=V[U],Y=_(W,P),Q=v%S,ct=Q%Y.boundary,It=Q+ct;v+=ct,It!==0&&S-It<Y.storage&&(v+=S-It),U===0&&(L=v),v+=Y.storage}let z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new z((v-L)/Float32Array.BYTES_PER_ELEMENT),D.__offset=L}}let y=v%S;return y>0&&(v+=S-y),b.__size=v,b.__cache={},this}function _(b,w){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",b),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(b){let w=b.target;w.removeEventListener("dispose",p),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:l,dispose:g}}function X_(){return Pi===null&&(Pi=new Qi(W_,16,16,Ms,Jn),Pi.name="DFG_LUT",Pi.minFilter=Ue,Pi.magFilter=Ue,Pi.wrapS=jn,Pi.wrapT=jn,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var l1,c1,h1,u1,f1,d1,p1,m1,g1,x1,_1,v1,y1,b1,M1,S1,w1,T1,A1,E1,C1,R1,P1,I1,L1,D1,N1,U1,F1,O1,B1,z1,k1,V1,G1,H1,W1,X1,q1,Y1,Z1,J1,K1,$1,j1,Q1,tg,eg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,fg,dg,pg,mg,gg,xg,_g,vg,yg,bg,Mg,Sg,wg,Tg,Ag,Eg,Cg,Rg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,kg,Vg,Gg,Hg,Wg,Xg,qg,Yg,Zg,Jg,Kg,$g,jg,Qg,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,_x,vx,yx,bx,Mx,Sx,wx,Tx,Ax,Ex,Cx,Rx,Px,Ix,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,kx,re,Rt,Ii,kc,Vx,Ap,_a,sp,Yx,Zx,Ep,Cp,Jx,Kx,$x,Gc,l2,Rp,Pp,Ip,Lp,Dp,Np,lp,cp,hp,up,fp,Uu,Fu,Ou,Du,Hr,$2,j2,mp,n_,Vc,l_,h_,f_,p_,g_,v_,zu,ku,E_,I_,L_,D_,N_,wp,ga,Nu,z_,k_,Vu,Gu,V_,Up,W_,Pi,Hc,_n=dh(()=>{Lu();Lu();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */l1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,h1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,m1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,x1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,b1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,M1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,C1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,I1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,L1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O1="gl_FragColor = linearToOutputTexel( gl_FragColor );",B1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,k1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,V1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,W1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,J1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Q1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,og=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,qg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,$g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ex=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,px=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Mx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ax=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ex=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Px=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ix=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Lx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ux=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ox=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,re={alphahash_fragment:l1,alphahash_pars_fragment:c1,alphamap_fragment:h1,alphamap_pars_fragment:u1,alphatest_fragment:f1,alphatest_pars_fragment:d1,aomap_fragment:p1,aomap_pars_fragment:m1,batching_pars_vertex:g1,batching_vertex:x1,begin_vertex:_1,beginnormal_vertex:v1,bsdfs:y1,iridescence_fragment:b1,bumpmap_pars_fragment:M1,clipping_planes_fragment:S1,clipping_planes_pars_fragment:w1,clipping_planes_pars_vertex:T1,clipping_planes_vertex:A1,color_fragment:E1,color_pars_fragment:C1,color_pars_vertex:R1,color_vertex:P1,common:I1,defaultnormal_vertex:L1,displacementmap_pars_vertex:D1,displacementmap_vertex:N1,emissivemap_fragment:U1,emissivemap_pars_fragment:F1,colorspace_fragment:O1,colorspace_pars_fragment:B1,envmap_fragment:z1,envmap_common_pars_fragment:k1,envmap_pars_fragment:V1,envmap_pars_vertex:G1,envmap_physical_pars_fragment:Q1,envmap_vertex:H1,fog_vertex:W1,fog_pars_vertex:X1,fog_fragment:q1,fog_pars_fragment:Y1,gradientmap_pars_fragment:Z1,lightmap_pars_fragment:J1,lights_lambert_fragment:K1,lights_lambert_pars_fragment:$1,lights_pars_begin:j1,lights_toon_fragment:tg,lights_toon_pars_fragment:eg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:sg,lights_physical_pars_fragment:rg,lights_fragment_begin:og,lights_fragment_maps:ag,lights_fragment_end:lg,lightprobes_pars_fragment:cg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:xg,metalnessmap_fragment:_g,metalnessmap_pars_fragment:vg,morphinstance_vertex:yg,morphcolor_vertex:bg,morphnormal_vertex:Mg,morphtarget_pars_vertex:Sg,morphtarget_vertex:wg,normal_fragment_begin:Tg,normal_fragment_maps:Ag,normal_pars_fragment:Eg,normal_pars_vertex:Cg,normal_vertex:Rg,normalmap_pars_fragment:Pg,clearcoat_normal_fragment_begin:Ig,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Ng,opaque_fragment:Ug,packing:Fg,premultiplied_alpha_fragment:Og,project_vertex:Bg,dithering_fragment:zg,dithering_pars_fragment:kg,roughnessmap_fragment:Vg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:Wg,shadowmap_vertex:Xg,shadowmask_pars_fragment:qg,skinbase_vertex:Yg,skinning_pars_vertex:Zg,skinning_vertex:Jg,skinnormal_vertex:Kg,specularmap_fragment:$g,specularmap_pars_fragment:jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:tx,transmission_fragment:ex,transmission_pars_fragment:nx,uv_pars_fragment:ix,uv_pars_vertex:sx,uv_vertex:rx,worldpos_vertex:ox,background_vert:ax,background_frag:lx,backgroundCube_vert:cx,backgroundCube_frag:hx,cube_vert:ux,cube_frag:fx,depth_vert:dx,depth_frag:px,distance_vert:mx,distance_frag:gx,equirect_vert:xx,equirect_frag:_x,linedashed_vert:vx,linedashed_frag:yx,meshbasic_vert:bx,meshbasic_frag:Mx,meshlambert_vert:Sx,meshlambert_frag:wx,meshmatcap_vert:Tx,meshmatcap_frag:Ax,meshnormal_vert:Ex,meshnormal_frag:Cx,meshphong_vert:Rx,meshphong_frag:Px,meshphysical_vert:Ix,meshphysical_frag:Lx,meshtoon_vert:Dx,meshtoon_frag:Nx,points_vert:Ux,points_frag:Fx,shadow_vert:Ox,shadow_frag:Bx,sprite_vert:zx,sprite_frag:kx},Rt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Ii={basic:{uniforms:xn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:xn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:xn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:xn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:xn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new ue(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:xn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:xn([Rt.points,Rt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:xn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:xn([Rt.common,Rt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:xn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:xn([Rt.sprite,Rt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:xn([Rt.common,Rt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:xn([Rt.lights,Rt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Ii.physical={uniforms:xn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};kc={r:0,b:0,g:0},Vx=new jt,Ap=new qt;Ap.set(-1,0,0,0,1,0,0,0,1);_a=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ni(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:Js});r.uniforms.tEquirect.value=e;let o=new Ae(s,r),l=e.minFilter;return e.minFilter===Zn&&(e.minFilter=Ue),new Fr(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},sp=256,Yx=3,Zx=20,Ep=256,Cp=16,Jx=3,Kx=new N,$x=new ue,Gc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new Ae(new ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:l=Kx}=r,c=this._renderer;this._setSize(o);let a=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor($x));let p=new Fr(i,s,h);return p.position.copy(l),p.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(a,e)),this._applyPMREM(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ap(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sp,yu(t))}_fromTexture(t,e){t.mapping===Ks||t.mapping===zr?this._setSize(t.image.length===0?sp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=rp(t,!1,!1),i=Math.log2(t)-Yx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=rp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ks||t.mapping===zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ap()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=op()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jx(),this._integrationMaterial=Qx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cp);for(let o=0;o<=i;o++){let l=n.lodToRoughness(o,i);if(o>i-Jx)r.roughness.value=l,this._renderCube(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(Ep*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=t2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};l2={[Qh]:"LINEAR_TONE_MAPPING",[tu]:"REINHARD_TONE_MAPPING",[eu]:"CINEON_TONE_MAPPING",[nu]:"ACES_FILMIC_TONE_MAPPING",[su]:"AGX_TONE_MAPPING",[ru]:"NEUTRAL_TONE_MAPPING",[iu]:"CUSTOM_TONE_MAPPING"};Rp=new gn,Pp=new Xn(1,1),Ip=new qo(1),Lp=new zo,Dp=new Rl,Np=new Wo,lp=[],cp=[],hp=new Float32Array(16),up=new Float32Array(9),fp=new Float32Array(4);Uu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=R2(e.type)}},Fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J2(e.type)}},Ou=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],i)}}},Du=/(\w+)(\])?(\[|\.)?/g;Hr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);K2(l,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};$2=37297,j2=0;mp=new qt;n_={[Qh]:"Linear",[tu]:"Reinhard",[eu]:"Cineon",[nu]:"ACESFilmic",[su]:"AgX",[ru]:"Neutral",[iu]:"Custom"};Vc=new N;l_=/^[ \t]*#include +<([\w\d./]+)>/gm;h_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;f_={[aa]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};p_={[zr]:"ENVMAP_MODE_REFRACTION"};g_={[jh]:"ENVMAP_BLENDING_MULTIPLY",[Ld]:"ENVMAP_BLENDING_MIX",[Dd]:"ENVMAP_BLENDING_ADD"};v_=0,zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ku(t),e.set(t,i)),i}},ku=class{constructor(t){this.id=v_++,this.code=t,this.usedTimes=0}};E_=0;I_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,D_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],N_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],wp=new jt,ga=new N,Nu=new N;z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Yo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new tn({vertexShader:z_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new Fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gu=class extends Ai{constructor(t,e){super();let i=this,s=null,r=1,o=null,l="local-floor",c=1,a=null,h=null,u=null,f=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new Vu,g={},b=e.getContextAttributes(),w=null,v=null,S=[],y=[],x=new mt,M=null,T=null,E=new rn;E.viewport=new de;let R=new rn;R.viewport=new de;let D=[E,R],V=new Jl,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let yt=S[et];return yt===void 0&&(yt=new Ir,S[et]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(et){let yt=S[et];return yt===void 0&&(yt=new Ir,S[et]=yt),yt.getGripSpace()},this.getHand=function(et){let yt=S[et];return yt===void 0&&(yt=new Ir,S[et]=yt),yt.getHandSpace()};function z(et){let yt=y.indexOf(et.inputSource);if(yt===-1)return;let wt=S[yt];wt!==void 0&&(wt.update(et.inputSource,et.frame,a||o),wt.dispatchEvent({type:et.type,data:et.inputSource}))}function U(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let et=0;et<S.length;et++){let yt=y[et];yt!==null&&(y[et]=null,S[et].disconnect(yt))}P=null,L=null,p.reset();for(let et in g)delete g[et];if(t.setRenderTarget(w),d=null,f=null,u=null,s=null,v=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),T!==null){let et=T.camera;et.fov=T.fov,et.zoom=T.zoom,et.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){l=et,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||o},this.setReferenceSpace=function(et){a=et},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),b.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Lt=null,gt=null;b.depth&&(gt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=b.stencil?ss:$i,Lt=b.stencil?$s:an);let Nt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ge(f.textureWidth,f.textureHeight,{format:mi,type:En,depthTexture:new Xn(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ge(d.framebufferWidth,d.framebufferHeight,{format:mi,type:En,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),a=null,o=await s.requestReferenceSpace(l),It.setContext(s),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(et){for(let yt=0;yt<et.removed.length;yt++){let wt=et.removed[yt],Lt=y.indexOf(wt);Lt>=0&&(y[Lt]=null,S[Lt].disconnect(wt))}for(let yt=0;yt<et.added.length;yt++){let wt=et.added[yt],Lt=y.indexOf(wt);if(Lt===-1){for(let Nt=0;Nt<S.length;Nt++)if(Nt>=y.length){y.push(wt),Lt=Nt;break}else if(y[Nt]===null){y[Nt]=wt,Lt=Nt;break}if(Lt===-1)break}let gt=S[Lt];gt&&gt.connect(wt)}}function W(et,yt){yt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(yt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let yt=et.near,wt=et.far;p.texture!==null&&(p.depthNear>0&&(yt=p.depthNear),p.depthFar>0&&(wt=p.depthFar)),V.near=R.near=E.near=yt,V.far=R.far=E.far=wt,(P!==V.near||L!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),P=V.near,L=V.far),V.layers.mask=et.layers.mask|6,E.layers.mask=V.layers.mask&-5,R.layers.mask=V.layers.mask&-3;let Lt=et.parent,gt=V.cameras;W(V,Lt);for(let Nt=0;Nt<gt.length;Nt++)W(gt[Nt],Lt);V.projectionMatrix.copy(E.projectionMatrix),V.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&et.isPerspectiveCamera&&(T={camera:et,fov:et.fov,zoom:et.zoom}),Y(et,V,Lt)};function Y(et,yt,wt){wt===null?et.matrix.copy(yt.matrixWorld):(et.matrix.copy(wt.matrixWorld),et.matrix.invert(),et.matrix.multiply(yt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(yt.projectionMatrix),et.projectionMatrixInverse.copy(yt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Cr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(et){c=et,f!==null&&(f.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(et){return g[et]};let Q=null;function ct(et,yt){if(h=yt.getViewerPose(a||o),m=yt,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Lt=!1;wt.length!==V.cameras.length&&(V.cameras.length=0,Lt=!0);for(let kt=0;kt<wt.length;kt++){let Jt=wt[kt],Et=null;if(d!==null)Et=d.getViewport(Jt);else{let q=u.getViewSubImage(f,Jt);Et=q.viewport,kt===0&&(t.setRenderTargetTextures(v,q.colorTexture,q.depthStencilTexture),t.setRenderTarget(v))}let X=D[kt];X===void 0&&(X=new rn,X.layers.enable(kt),X.viewport=new de,D[kt]=X),X.matrix.fromArray(Jt.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(Jt.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(Et.x,Et.y,Et.width,Et.height),kt===0&&(V.matrix.copy(X.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Lt===!0&&V.cameras.push(X)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let kt=u.getDepthInformation(wt[0]);kt&&kt.isValid&&kt.texture&&p.init(kt,s.renderState)}if(gt&&gt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let kt=0;kt<wt.length;kt++){let Jt=wt[kt].camera;if(Jt){let Et=g[Jt];Et||(Et=new Yo,g[Jt]=Et);let X=u.getCameraImage(Jt);Et.sourceTexture=X}}}}for(let wt=0;wt<S.length;wt++){let Lt=y[wt],gt=S[wt];Lt!==null&&gt!==void 0&&gt.update(Lt,yt,a||o)}Q&&Q(et,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),m=null}let It=new Tp;It.setAnimationLoop(ct),this.setAnimationLoop=function(et){Q=et},this.dispose=function(){}}},V_=new jt,Up=new qt;Up.set(-1,0,0,0,1,0,0,0,1);W_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;Hc=class{constructor(t={}){let{canvas:e=Wd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:a=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=En}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=d,p=new Set([Gr,lc,ac]),g=new Set([En,an,kr,$s,rc,oc]),b=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,y=null,x=[],M=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,R=!1,D=null,V=null,P=null,L=null;this._outputColorSpace=sn;let z=0,U=0,G=null,W=-1,Y=null,Q=new de,ct=new de,It=null,et=new ue(0),yt=0,wt=e.width,Lt=e.height,gt=1,Nt=null,ae=null,kt=new de(0,0,wt,Lt),Jt=new de(0,0,wt,Lt),Et=!1,X=new di,q=new Pl,F=!1,H=!1,J=new jt,xt=new N,$=new de,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function Bt(){return G===null?gt:1}let B=i;function me(C,k){return e.getContext(C,k)}let Kt,ye,bt,Pe,Gt,Wt,I,A,Z,ut,at,dt,_t,it,rt,Mt,O,ot,nt,St,pt,vt,Vt;try{let C={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:a,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$l}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),B===null){let k="webgl2";if(B=me(k,C),B===null)throw me(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(C){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Zt("WebGLRenderer: "+C.message),C}function se(){Kt=new n2(B),Kt.init(),pt=new B_(B,Kt),ye=new Xx(B,Kt,t,pt),bt=new F_(B,Kt),ye.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),V=B.createFramebuffer(),P=B.createFramebuffer(),L=B.createFramebuffer(),Pe=new r2(B),Gt=new M_,Wt=new O_(B,Kt,bt,Gt,ye,pt,Pe),I=new e2(E),A=new a1(B),vt=new Hx(B,A),Z=new i2(B,A,Pe,vt),ut=new a2(B,Z,A,vt,Pe),ot=new o2(B,ye,Wt),rt=new qx(Gt),at=new b_(E,I,Kt,ye,vt,rt),dt=new G_(E,Gt),_t=new w_,it=new P_(Kt),O=new Gx(E,I,bt,ut,m,c),Mt=new U_(E,ut,ye),Vt=new H_(B,Pe,ye,bt),nt=new Wx(B,Kt,Pe),St=new s2(B,Kt,Pe),Pe.programs=at.programs,E.capabilities=ye,E.extensions=Kt,E.properties=Gt,E.renderLists=_t,E.shadowMap=Mt,E.state=bt,E.info=Pe}_!==En&&(T=new c2(_,e.width,e.height,l,s,r));let ft=new Gu(E,B);this.xr=ft,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let C=Kt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Kt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(C){C!==void 0&&(gt=C,this.setSize(wt,Lt,!1))},this.getSize=function(C){return C.set(wt,Lt)},this.setSize=function(C,k,tt=!0){if(ft.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=C,Lt=k,e.width=Math.floor(C*gt),e.height=Math.floor(k*gt),tt===!0&&(e.style.width=C+"px",e.style.height=k+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(wt*gt,Lt*gt).floor()},this.setDrawingBufferSize=function(C,k,tt){wt=C,Lt=k,gt=tt,e.width=Math.floor(C*tt),e.height=Math.floor(k*tt),this.setViewport(0,0,C,k)},this.setEffects=function(C){if(_===En){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let k=0;k<C.length;k++)if(C[k].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Q)},this.getViewport=function(C){return C.copy(kt)},this.setViewport=function(C,k,tt,K){C.isVector4?kt.set(C.x,C.y,C.z,C.w):kt.set(C,k,tt,K),bt.viewport(Q.copy(kt).multiplyScalar(Bt()).round())},this.getScissor=function(C){return C.copy(Jt)},this.setScissor=function(C,k,tt,K){C.isVector4?Jt.set(C.x,C.y,C.z,C.w):Jt.set(C,k,tt,K),bt.scissor(ct.copy(Jt).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(C){bt.setScissorTest(Et=C)},this.setOpaqueSort=function(C){Nt=C},this.setTransparentSort=function(C){ae=C},this.getClearColor=function(C){return C.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,tt=!0){let K=0;if(C){let j=!1;if(G!==null){let At=G.texture.format;j=p.has(At)}if(j){let At=G.texture.type,Ut=g.has(At),Tt=O.getClearColor(),Pt=O.getClearAlpha(),zt=Tt.r,$t=Tt.g,le=Tt.b;Ut?(b[0]=zt,b[1]=$t,b[2]=le,b[3]=Pt,B.clearBufferuiv(B.COLOR,0,b)):(w[0]=zt,w[1]=$t,w[2]=le,w[3]=Pt,B.clearBufferiv(B.COLOR,0,w))}else K|=B.COLOR_BUFFER_BIT}k&&(K|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(K|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&B.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),O.dispose(),_t.dispose(),it.dispose(),Wt.dispose(),Gt.dispose(),I.dispose(),ut.dispose(),Z.dispose(),vt.dispose(),Vt.dispose(),at.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Tf),ft.removeEventListener("sessionend",Af),Ns.stop()};function Ht(C){C.preventDefault(),_u("WebGLRenderer: Context Lost."),R=!0}function ie(){_u("WebGLRenderer: Context Restored."),R=!1;let C=Pe.autoReset,k=Mt.enabled,tt=Mt.autoUpdate,K=Mt.needsUpdate,j=Mt.type;se(),Pe.autoReset=C,Mt.enabled=k,Mt.autoUpdate=tt,Mt.needsUpdate=K,Mt.type=j}function Ct(C){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Me(C){let k=C.target;k.removeEventListener("dispose",Me),Ke(k)}function Ke(C){hs(C),Gt.remove(C)}function hs(C){let k=Gt.get(C).programs;k!==void 0&&(k.forEach(function(tt){at.releaseProgram(tt)}),C.isShaderMaterial&&at.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,tt,K,j,At){k===null&&(k=lt);let Ut=j.isMesh&&j.matrixWorld.determinantAffine()<0,Tt=N0(C,k,tt,K,j);bt.setMaterial(K,Ut);let Pt=tt.index,zt=1;if(K.wireframe===!0){if(Pt=Z.getWireframeAttribute(tt),Pt===void 0)return;zt=2}let $t=tt.drawRange,le=tt.attributes.position,Ft=$t.start*zt,ce=($t.start+$t.count)*zt;At!==null&&(Ft=Math.max(Ft,At.start*zt),ce=Math.min(ce,(At.start+At.count)*zt)),Pt!==null?(Ft=Math.max(Ft,0),ce=Math.min(ce,Pt.count)):le!=null&&(Ft=Math.max(Ft,0),ce=Math.min(ce,le.count));let ke=ce-Ft;if(ke<0||ke===1/0)return;vt.setup(j,K,Tt,tt,Pt);let we,Se=nt;if(Pt!==null&&(we=A.get(Pt),Se=St,Se.setIndex(we)),j.isMesh)K.wireframe===!0?(bt.setLineWidth(K.wireframeLinewidth*Bt()),Se.setMode(B.LINES)):Se.setMode(B.TRIANGLES);else if(j.isLine){let fn=K.linewidth;fn===void 0&&(fn=1),bt.setLineWidth(fn*Bt()),j.isLineSegments?Se.setMode(B.LINES):j.isLineLoop?Se.setMode(B.LINE_LOOP):Se.setMode(B.LINE_STRIP)}else j.isPoints?Se.setMode(B.POINTS):j.isSprite&&Se.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))Se.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let fn=j._multiDrawStarts,Ot=j._multiDrawCounts,Sn=j._multiDrawCount,ge=Pt?A.get(Pt).bytesPerElement:1,Us=Gt.get(K).currentProgram.getUniforms();for(let dn=0;dn<Sn;dn++)Us.setValue(B,"_gl_DrawID",dn),Se.render(fn[dn]/ge,Ot[dn])}else if(j.isInstancedMesh)Se.renderInstances(Ft,ke,j.count);else if(tt.isInstancedBufferGeometry){let fn=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Ot=Math.min(tt.instanceCount,fn);Se.renderInstances(Ft,ke,Ot)}else Se.render(Ft,ke)};function wf(C,k,tt,K){D!==null&&C.isNodeMaterial&&D.setObject(K,C),F===!0&&rt.setState(C,tt,!1),C.transparent===!0&&C.side===An&&C.forceSinglePass===!1?(C.side=on,C.needsUpdate=!0,Mo(C,k,K),C.side=si,C.needsUpdate=!0,Mo(C,k,K),C.side=An):Mo(C,k,K)}this.compile=function(C,k,tt=null){tt===null&&(tt=C),D!==null&&D.renderStart(C,k,tt),y=it.get(tt),y.init(k),M.push(y),tt.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),C!==tt&&C.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),H=this.localClippingEnabled,F=rt.init(this.clippingPlanes,H),F===!0&&rt.setGlobalState(this.clippingPlanes,k),D!==null&&Mt.render(y.state.shadowsArray,tt,k);let K=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let At=j.material;if(At)if(Array.isArray(At))for(let Ut=0;Ut<At.length;Ut++){let Tt=At[Ut];wf(Tt,tt,k,j),K.add(Tt)}else wf(At,tt,k,j),K.add(At)}),y=M.pop(),D!==null&&D.renderEnd(),K},this.compileAsync=function(C,k,tt=null){let K=this.compile(C,k,tt);return new Promise(j=>{function At(){if(K.forEach(function(Ut){let Pt=Gt.get(Ut).currentProgram;(Pt===void 0||Pt.isReady())&&K.delete(Ut)}),K.size===0){j(C);return}setTimeout(At,10)}Kt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let uh=null;function L0(C){uh&&uh(C)}function Tf(){Ns.stop()}function Af(){Ns.start()}let Ns=new Tp;Ns.setAnimationLoop(L0),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(C){uh=C,ft.setAnimationLoop(C),C===null?Ns.stop():Ns.start()},ft.addEventListener("sessionstart",Tf),ft.addEventListener("sessionend",Af),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(C,k);let tt=ft.enabled===!0&&ft.isPresenting===!0,K=T!==null&&(G===null||tt)&&T.begin(E,G);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(k),k=ft.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,k,G),y=it.get(C,M.length),y.init(k),y.state.textureUnits=Wt.getTextureUnits(),M.push(y),J.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?q.setFromArrayCamera(k):X.setFromProjectionMatrix(J,Qn,k.reversedDepth),H=this.localClippingEnabled,F=rt.init(this.clippingPlanes,H),S=_t.get(C,x.length),S.init(),x.push(S),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Ut=E.xr.getDepthSensingMesh();Ut!==null&&fh(Ut,k,-1/0,E.sortObjects)}fh(C,k,0,E.sortObjects),S.finish(),D!==null&&D.updateLights(y.state.lightsArray),E.sortObjects===!0&&S.sort(Nt,ae),ht=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,ht&&O.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),F===!0&&rt.beginShadows();let j=y.state.shadowsArray;if(Mt.render(j,C,k),F===!0&&rt.endShadows(),(K&&T.hasRenderPass())===!1){let Ut=S.opaque,Tt=S.transmissive;if(y.setupLights(),k.isArrayCamera){let Pt=k.cameras;if(Tt.length>0)for(let zt=0,$t=Pt.length;zt<$t;zt++){let le=Pt[zt];Cf(Ut,Tt,C,le)}ht&&O.render(C);for(let zt=0,$t=Pt.length;zt<$t;zt++){let le=Pt[zt];Ef(S,C,le,le.viewport)}}else Tt.length>0&&Cf(Ut,Tt,C,k),ht&&O.render(C),Ef(S,C,k)}G!==null&&U===0&&(Wt.updateMultisampleRenderTarget(G),Wt.updateRenderTargetMipmap(G)),K&&T.end(E),C.isScene===!0&&C.onAfterRender(E,C,k),vt.resetDefaultState(),W=-1,Y=null,M.pop(),M.length>0?(y=M[M.length-1],Wt.setTextureUnits(y.state.textureUnits),F===!0&&rt.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,D!==null&&D.renderEnd()};function fh(C,k,tt,K){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)tt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){let Ut=k.isArrayCamera?q:X;if(!C.frustumCulled||C.intersectsFrustum(Ut)){K&&$.setFromMatrixPosition(C.matrixWorld).applyMatrix4(J);let Tt=ut.update(C),Pt=C.material;Pt.visible&&S.push(C,Tt,Pt,tt,$.z,null,k)}}else if(C.isMesh||C.isLine||C.isPoints){let Ut=k.isArrayCamera?q:X;if(!C.frustumCulled||C.intersectsFrustum(Ut)){let Tt=ut.update(C),Pt=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),$.copy(C.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),$.copy(Tt.boundingSphere.center)),$.applyMatrix4(C.matrixWorld).applyMatrix4(J)),Array.isArray(Pt)){let zt=Tt.groups;for(let $t=0,le=zt.length;$t<le;$t++){let Ft=zt[$t],ce=Pt[Ft.materialIndex];ce&&ce.visible&&S.push(C,Tt,ce,tt,$.z,Ft,k)}}else Pt.visible&&S.push(C,Tt,Pt,tt,$.z,null,k)}}}let At=C.children;for(let Ut=0,Tt=At.length;Ut<Tt;Ut++)fh(At[Ut],k,tt,K)}function Ef(C,k,tt,K){let{opaque:j,transmissive:At,transparent:Ut}=C;y.setupLightsView(tt),F===!0&&rt.setGlobalState(E.clippingPlanes,tt),K&&bt.viewport(Q.copy(K)),j.length>0&&Wa(j,k,tt),At.length>0&&Wa(At,k,tt),Ut.length>0&&Wa(Ut,k,tt),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Cf(C,k,tt,K){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[K.id]===void 0){let Ft=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[K.id]=new Ge(1,1,{generateMipmaps:!0,type:Ft?Jn:En,minFilter:Zn,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let At=y.state.transmissionRenderTarget[K.id],Ut=K.viewport||Q;At.setSize(Ut.z*E.transmissionResolutionScale,Ut.w*E.transmissionResolutionScale);let Tt=E.getRenderTarget(),Pt=E.getActiveCubeFace(),zt=E.getActiveMipmapLevel();E.setRenderTarget(At),E.getClearColor(et),yt=E.getClearAlpha(),yt<1&&E.setClearColor(16777215,.5),E.clear(),ht&&O.render(tt);let $t=E.toneMapping;E.toneMapping=Ri;let le=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),y.setupLightsView(K),F===!0&&rt.setGlobalState(E.clippingPlanes,K),Wa(C,tt,K),Wt.updateMultisampleRenderTarget(At),Wt.updateRenderTargetMipmap(At),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ce=0,ke=k.length;ce<ke;ce++){let we=k[ce],{object:Se,geometry:fn,material:Ot,group:Sn}=we;if(Ot.side===An&&Se.layers.test(K.layers)){let ge=Ot.side;Ot.side=on,Ot.needsUpdate=!0,Rf(Se,tt,K,fn,Ot,Sn),Ot.side=ge,Ot.needsUpdate=!0,Ft=!0}}Ft===!0&&(Wt.updateMultisampleRenderTarget(At),Wt.updateRenderTargetMipmap(At))}E.setRenderTarget(Tt,Pt,zt),E.setClearColor(et,yt),le!==void 0&&(K.viewport=le),E.toneMapping=$t}function Wa(C,k,tt){let K=k.isScene===!0?k.overrideMaterial:null;for(let j=0,At=C.length;j<At;j++){let Ut=C[j],{object:Tt,geometry:Pt,group:zt}=Ut,$t=Ut.material;$t.allowOverride===!0&&K!==null&&($t=K),Tt.layers.test(tt.layers)&&Rf(Tt,k,tt,Pt,$t,zt)}}function Rf(C,k,tt,K,j,At){D!==null&&j.isNodeMaterial&&D.setObject(C,j),C.onBeforeRender(E,k,tt,K,j,At),C.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(E,k,tt,K,C,At),j.transparent===!0&&j.side===An&&j.forceSinglePass===!1?(j.side=on,j.needsUpdate=!0,E.renderBufferDirect(tt,k,K,j,C,At),j.side=si,j.needsUpdate=!0,E.renderBufferDirect(tt,k,K,j,C,At),j.side=An):E.renderBufferDirect(tt,k,K,j,C,At),C.onAfterRender(E,k,tt,K,j,At)}function Pf(C){let k=0;for(let tt of C)tt.texture!==null&&k++;return k}function Mo(C,k,tt){k.isScene!==!0&&(k=lt);let K=Gt.get(C),j=y.state.lights,At=y.state.shadowsArray,Ut=j.state.version,Tt=at.getParameters(C,j.state,At,k,tt,y.state.lightProbeGridArray),Pt=at.getProgramCacheKey(Tt),zt=K.programs;K.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?k.environment:null,K.fog=k.fog;let $t=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;K.envMap=I.get(C.envMap||K.environment,$t),K.envMapRotation=K.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,zt===void 0&&(C.addEventListener("dispose",Me),zt=new Map,K.programs=zt,K.programVariants=new Map);let le=zt.get(Pt);if(le!==void 0){if(K.currentProgram===le&&K.lightsStateVersion===Ut)return Lf(C,Tt),le}else Tt.uniforms=at.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,tt,Tt),C.onBeforeCompile(Tt,E),le=at.acquireProgram(Tt,Pt),zt.set(Pt,le),K.uniforms=Tt.uniforms;let Ft=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ft.clippingPlanes=rt.uniform),Lf(C,Tt),K.needsLights=F0(C),K.lightsStateVersion=Ut,K.needsLights&&(Ft.ambientLightColor.value=j.state.ambient,Ft.lightProbe.value=j.state.probe,Ft.sunLights.value=j.state.sun,Ft.sunLightShadows.value=j.state.sunShadow,Ft.directionalLights.value=j.state.directional,Ft.directionalLightShadows.value=j.state.directionalShadow,Ft.spotLights.value=j.state.spot,Ft.spotLightShadows.value=j.state.spotShadow,Ft.rectAreaLights.value=j.state.rectArea,Ft.ltc_1.value=j.state.rectAreaLTC1,Ft.ltc_2.value=j.state.rectAreaLTC2,Ft.pointLights.value=j.state.point,Ft.pointLightShadows.value=j.state.pointShadow,Ft.hemisphereLights.value=j.state.hemi,Ft.sunShadowMatrix.value=j.state.sunShadowMatrix,Ft.sunShadowCascade.value=j.state.sunShadowCascade,Ft.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ft.spotLightMatrix.value=j.state.spotLightMatrix,Ft.spotLightMap.value=j.state.spotLightMap,Ft.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=Pf(y.state.lightProbeGridArray),K.currentProgram=le,K.uniformsList=null,le}function D0(C,k,tt,K,j){let At=Gt.get(C),Ut=At.currentProgram.id+","+K+","+j,Tt=At.programVariants.get(Ut);return Tt===void 0?(Tt=Mo(C,k,tt),At.programVariants.set(Ut,Tt)):(At.currentProgram=Tt,At.uniformsList=null,At.outputColorSpace=K,At.toneMapping=j),Tt}function If(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=Hr.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function Lf(C,k){let tt=Gt.get(C);tt.outputColorSpace=k.outputColorSpace,tt.batching=k.batching,tt.batchingColor=k.batchingColor,tt.instancing=k.instancing,tt.instancingColor=k.instancingColor,tt.instancingMorph=k.instancingMorph,tt.skinning=k.skinning,tt.morphTargets=k.morphTargets,tt.morphNormals=k.morphNormals,tt.morphColors=k.morphColors,tt.morphTargetsCount=k.morphTargetsCount,tt.numClippingPlanes=k.numClippingPlanes,tt.numIntersection=k.numClipIntersection,tt.vertexAlphas=k.vertexAlphas,tt.vertexTangents=k.vertexTangents,tt.toneMapping=k.toneMapping}function N0(C,k,tt,K,j){k.isScene!==!0&&(k=lt),Wt.resetTextureUnits();let At=k.fog,Ut=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?k.environment:null,Tt=G===null?E.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:he.workingColorSpace,Pt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,zt=I.get(K.envMap||Ut,Pt),$t=K.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,le=!!tt.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ft=!!tt.morphAttributes.position,ce=!!tt.morphAttributes.normal,ke=!!tt.morphAttributes.color,we=Ri;K.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(we=E.toneMapping);let Se=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,fn=Se!==void 0?Se.length:0,Ot=Gt.get(K),Sn=y.state.lights;if(F===!0&&(H===!0||C!==Y)){let Ie=C===Y&&K.id===W;rt.setState(K,C,Ie)}let ge=!1,Us=!1;K.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==Sn.state.version||j.isBatchedMesh&&Ot.batching===!1||!j.isBatchedMesh&&Ot.batching===!0||j.isBatchedMesh&&Ot.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ot.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ot.instancing===!1||!j.isInstancedMesh&&Ot.instancing===!0||j.isSkinnedMesh&&Ot.skinning===!1||!j.isSkinnedMesh&&Ot.skinning===!0||j.isInstancedMesh&&Ot.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ot.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ot.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ot.instancingMorph===!1&&j.morphTexture!==null||Ot.envMap!==zt||K.fog===!0&&Ot.fog!==At||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==rt.numPlanes||Ot.numIntersection!==rt.numIntersection)||Ot.vertexAlphas!==$t||Ot.vertexTangents!==le||Ot.morphTargets!==Ft||Ot.morphNormals!==ce||Ot.morphColors!==ke||Ot.morphTargetsCount!==fn||Ot.numLightProbeGrids!==Pf(y.state.lightProbeGridArray)?ge=!0:(Ot.outputColorSpace!==Tt||Ot.toneMapping!==we)&&(Us=!0):(ge=!0,Ot.__version=K.version);let dn=Ot.currentProgram;(ge===!0||Us===!0)&&(dn=Us===!0?D0(K,k,j,Tt,we):Mo(K,k,j),D&&K.isNodeMaterial&&D.onUpdateProgram(K,dn,Ot));let Xa=!1,us=!1,Fs=!1,fe=dn.getUniforms(),nn=Ot.uniforms;if(bt.useProgram(dn.program)&&(Xa=!0,us=!0,Fs=!0),K.id!==W&&(W=K.id,us=!0),Xa||Y!==C){bt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),fe.setValue(B,"projectionMatrix",C.projectionMatrix),fe.setValue(B,"viewMatrix",C.matrixWorldInverse);let $e=fe.map.cameraPosition;$e!==void 0&&$e.setValue(B,xt.setFromMatrixPosition(C.matrixWorld)),ye.logarithmicDepthBuffer&&fe.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&fe.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),Y!==C&&(Y=C,us=!0,Fs=!0)}if(Ot.needsLights&&(Sn.state.sunShadowMap.length>0&&fe.setValue(B,"sunShadowMap",Sn.state.sunShadowMap,Wt),Sn.state.directionalShadowMap.length>0&&fe.setValue(B,"directionalShadowMap",Sn.state.directionalShadowMap,Wt),Sn.state.spotShadowMap.length>0&&fe.setValue(B,"spotShadowMap",Sn.state.spotShadowMap,Wt),Sn.state.pointShadowMap.length>0&&fe.setValue(B,"pointShadowMap",Sn.state.pointShadowMap,Wt)),j.isSkinnedMesh){fe.setOptional(B,j,"bindMatrix"),fe.setOptional(B,j,"bindMatrixInverse");let Ie=j.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),fe.setValue(B,"boneTexture",Ie.boneTexture,Wt))}j.isBatchedMesh&&(fe.setOptional(B,j,"batchingTexture"),fe.setValue(B,"batchingTexture",j._matricesTexture,Wt),fe.setOptional(B,j,"batchingIdTexture"),fe.setValue(B,"batchingIdTexture",j._indirectTexture,Wt),fe.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&fe.setValue(B,"batchingColorTexture",j._colorsTexture,Wt));let ci=tt.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&ot.update(j,tt,dn),(us||Ot.receiveShadow!==j.receiveShadow)&&(Ot.receiveShadow=j.receiveShadow,fe.setValue(B,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&k.environment!==null&&(nn.envMapIntensity.value=k.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=X_()),us){if(fe.setValue(B,"toneMappingExposure",E.toneMappingExposure),Ot.needsLights&&U0(nn,Fs),At&&K.fog===!0&&dt.refreshFogUniforms(nn,At),dt.refreshMaterialUniforms(nn,K,gt,Lt,y.state.transmissionRenderTarget[C.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Ie=v,$e=0;for(let Wi of y.state.lightProbeGridArray)Wi.texture!==null&&(Ie.textures[$e]=Wi.texture,Ie.min[$e]=Wi.boundingBox.min,Ie.max[$e]=Wi.boundingBox.max,Ie.resolution[$e]=Wi.resolution,$e++);for(let Wi in Ie)Ie[Wi].length=$e;nn.probesSH.value=Ie.textures,nn.probesMin.value=Ie.min,nn.probesMax.value=Ie.max,nn.probesResolution.value=Ie.resolution}Hr.upload(B,If(Ot),nn,Wt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Hr.upload(B,If(Ot),nn,Wt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&fe.setValue(B,"center",j.center),fe.setValue(B,"modelViewMatrix",j.modelViewMatrix),fe.setValue(B,"normalMatrix",j.normalMatrix),fe.setValue(B,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let Ie=K.uniformsGroups;for(let $e=0,Wi=Ie.length;$e<Wi;$e++){let Nf=Ie[$e];Vt.update(Nf,dn),Vt.bind(Nf,dn)}}return dn}function U0(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.sunLights.needsUpdate=k,C.sunLightShadows.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function F0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(C,k,tt){let K=Gt.get(C);K.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Gt.get(C.texture).__webglTexture=k,Gt.get(C.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:tt,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){let tt=Gt.get(C);tt.__webglFramebuffer=k,tt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,tt=0){G=C,z=k,U=tt;let K=null,j=!1,At=!1;if(C){let Tt=Gt.get(C);if(Tt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(B.FRAMEBUFFER,Tt.__webglFramebuffer),Q.copy(C.viewport),ct.copy(C.scissor),It=C.scissorTest,bt.viewport(Q),bt.scissor(ct),bt.setScissorTest(It),W=-1;return}else if(Tt.__webglFramebuffer===void 0)Wt.setupRenderTarget(C);else if(Tt.__hasExternalTextures)Wt.rebindTextures(C,Gt.get(C.texture).__webglTexture,Gt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let $t=C.depthTexture;if(Tt.__boundDepthTexture!==$t){if($t!==null&&Gt.has($t)&&(C.width!==$t.image.width||C.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(C)}}let Pt=C.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(At=!0);let zt=Gt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(zt[k])?K=zt[k][tt]:K=zt[k],j=!0):C.samples>0&&Wt.useMultisampledRTT(C)===!1?K=Gt.get(C).__webglMultisampledFramebuffer:Array.isArray(zt)?K=zt[tt]:K=zt,Q.copy(C.viewport),ct.copy(C.scissor),It=C.scissorTest}else Q.copy(kt).multiplyScalar(gt).floor(),ct.copy(Jt).multiplyScalar(gt).floor(),It=Et;if(tt!==0&&(K=V),bt.bindFramebuffer(B.FRAMEBUFFER,K)&&bt.drawBuffers(C,K),bt.viewport(Q),bt.scissor(ct),bt.setScissorTest(It),j){let Tt=Gt.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Tt.__webglTexture,tt)}else if(At){let Tt=k;for(let Pt=0;Pt<C.textures.length;Pt++){let zt=Gt.get(C.textures[Pt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pt,zt.__webglTexture,tt,Tt)}}else if(C!==null&&tt!==0){let Tt=Gt.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tt.__webglTexture,tt)}W=-1};function Df(C){let k=Gt.get(C);return(k.__readFormat!==C.format||k.__readType!==C.type)&&(k.__readFormat=C.format,k.__readType=C.type,k.__formatReadable=ye.textureFormatReadable(C.format),k.__typeReadable=ye.textureTypeReadable(C.type)),k}this.readRenderTargetPixels=function(C,k,tt,K,j,At,Ut,Tt=0){if(!(C&&C.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ut!==void 0&&(Pt=Pt[Ut],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){bt.bindFramebuffer(B.FRAMEBUFFER,Pt);try{let zt=C.textures[Tt],$t=zt.format,le=zt.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt);let Ft=Df(zt);if(Ft.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-K&&tt>=0&&tt<=C.height-j&&B.readPixels(k,tt,K,j,pt.convert($t),pt.convert(le),At)}finally{let zt=G!==null?Gt.get(G).__webglFramebuffer:null;bt.bindFramebuffer(B.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(C,k,tt,K,j,At,Ut,Tt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ut!==void 0&&(Pt=Pt[Ut],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(k>=0&&k<=C.width-K&&tt>=0&&tt<=C.height-j){bt.bindFramebuffer(B.FRAMEBUFFER,Pt);let zt=C.textures[Tt],$t=zt.format,le=zt.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt);let Ft=Df(zt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ce),B.bufferData(B.PIXEL_PACK_BUFFER,At.byteLength,B.STREAM_READ),B.readPixels(k,tt,K,j,pt.convert($t),pt.convert(le),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let ke=G!==null?Gt.get(G).__webglFramebuffer:null;bt.bindFramebuffer(B.FRAMEBUFFER,ke);let we=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await qd(B,we,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ce),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,At),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ce),B.deleteSync(we),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,tt=0){let K=Math.pow(2,-tt),j=Math.floor(C.image.width*K),At=Math.floor(C.image.height*K),Ut=k!==null?k.x:0,Tt=k!==null?k.y:0;Wt.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,tt,0,0,Ut,Tt,j,At),bt.unbindTexture()},this.copyTextureToTexture=function(C,k,tt=null,K=null,j=0,At=0){let Ut,Tt,Pt,zt,$t,le,Ft,ce,ke,we=C.isCompressedTexture?C.mipmaps[At]:C.image;if(tt!==null)Ut=tt.max.x-tt.min.x,Tt=tt.max.y-tt.min.y,Pt=tt.isBox3?tt.max.z-tt.min.z:1,zt=tt.min.x,$t=tt.min.y,le=tt.isBox3?tt.min.z:0;else{let fe=Math.pow(2,-j);Ut=Math.floor(we.width*fe),Tt=Math.floor(we.height*fe),C.isDataArrayTexture?Pt=we.depth:C.isData3DTexture?Pt=Math.floor(we.depth*fe):Pt=1,zt=0,$t=0,le=0}K!==null?(Ft=K.x,ce=K.y,ke=K.z):(Ft=0,ce=0,ke=0);let Se=pt.convert(k.format),fn=pt.convert(k.type),Ot;k.isData3DTexture?(Wt.setTexture3D(k,0),Ot=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Wt.setTexture2DArray(k,0),Ot=B.TEXTURE_2D_ARRAY):(Wt.setTexture2D(k,0),Ot=B.TEXTURE_2D),bt.activeTexture(B.TEXTURE0),bt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),bt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),bt.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let Sn=bt.getParameter(B.UNPACK_ROW_LENGTH),ge=bt.getParameter(B.UNPACK_IMAGE_HEIGHT),Us=bt.getParameter(B.UNPACK_SKIP_PIXELS),dn=bt.getParameter(B.UNPACK_SKIP_ROWS),Xa=bt.getParameter(B.UNPACK_SKIP_IMAGES);bt.pixelStorei(B.UNPACK_ROW_LENGTH,we.width),bt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,we.height),bt.pixelStorei(B.UNPACK_SKIP_PIXELS,zt),bt.pixelStorei(B.UNPACK_SKIP_ROWS,$t),bt.pixelStorei(B.UNPACK_SKIP_IMAGES,le);let us=C.isDataArrayTexture||C.isData3DTexture,Fs=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){let fe=Gt.get(C),nn=Gt.get(k),ci=Gt.get(fe.__renderTarget),Ie=Gt.get(nn.__renderTarget);bt.bindFramebuffer(B.READ_FRAMEBUFFER,ci.__webglFramebuffer),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let $e=0;$e<Pt;$e++)us&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gt.get(C).__webglTexture,j,le+$e),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gt.get(k).__webglTexture,At,ke+$e)),B.blitFramebuffer(zt,$t,zt+Ut,$t+Tt,Ft,ce,Ft+Ut,ce+Tt,B.DEPTH_BUFFER_BIT,B.NEAREST);bt.bindFramebuffer(B.READ_FRAMEBUFFER,null),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||Gt.has(C)){let fe=Gt.get(C),nn=Gt.get(k);bt.bindFramebuffer(B.READ_FRAMEBUFFER,P),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,L);for(let ci=0;ci<Pt;ci++)us?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,fe.__webglTexture,j,le+ci):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,fe.__webglTexture,j),Fs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,nn.__webglTexture,At,ke+ci):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,nn.__webglTexture,At),j!==0?B.blitFramebuffer(zt,$t,zt+Ut,$t+Tt,Ft,ce,Ft+Ut,ce+Tt,B.COLOR_BUFFER_BIT,B.NEAREST):Fs?B.copyTexSubImage3D(Ot,At,Ft,ce,ke+ci,zt,$t,Ut,Tt):B.copyTexSubImage2D(Ot,At,Ft,ce,zt,$t,Ut,Tt);bt.bindFramebuffer(B.READ_FRAMEBUFFER,null),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Fs?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(Ot,At,Ft,ce,ke,Ut,Tt,Pt,Se,fn,we.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Ot,At,Ft,ce,ke,Ut,Tt,Pt,Se,we.data):B.texSubImage3D(Ot,At,Ft,ce,ke,Ut,Tt,Pt,Se,fn,we):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,At,Ft,ce,Ut,Tt,Se,fn,we.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,At,Ft,ce,we.width,we.height,Se,we.data):B.texSubImage2D(B.TEXTURE_2D,At,Ft,ce,Ut,Tt,Se,fn,we);bt.pixelStorei(B.UNPACK_ROW_LENGTH,Sn),bt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ge),bt.pixelStorei(B.UNPACK_SKIP_PIXELS,Us),bt.pixelStorei(B.UNPACK_SKIP_ROWS,dn),bt.pixelStorei(B.UNPACK_SKIP_IMAGES,Xa),At===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(Ot),bt.unbindTexture()},this.initRenderTarget=function(C){Gt.get(C).__webglFramebuffer===void 0&&Wt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Wt.setTextureCube(C,0):C.isData3DTexture?Wt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Wt.setTexture2DArray(C,0):Wt.setTexture2D(C,0),bt.unbindTexture()},this.resetState=function(){z=0,U=0,G=null,bt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}});var tf={};B0(tf,{createCloud:()=>U3});async function U3(n,t,e){let s=e.capacity,a=new Qi(e.words,2048,Math.ceil(s/1024),Gr,an);a.internalFormat="RGBA32UI";let h=new oa;h.setAttribute("position",new Qt([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),h.setIndex([0,1,2,2,1,3]);let u=new Ws(new Float32Array(s),1).setUsage(xu);h.setAttribute("id",u),h.instanceCount=0;let d=new mt,m=new mt,_={points:{value:a},res:{value:d},surfaces:{value:t},clip:{value:m},debugMode:{value:0}},p=new tn({glslVersion:ma,vertexShader:L3,fragmentShader:D3,uniforms:_,transparent:!0,depthTest:!1,depthWrite:!1,blending:jl,blendSrc:tc,blendDst:Ql,blendEquation:is}),g=new Ae(h,p);g.frustumCulled=!1;let b=new ji;return b.add(g),hd131.cloud(n,e,a,h,p,_,b,u)}var L3,D3,ef=dh(()=>{_n();L3=`
precision highp usampler2D;
uniform usampler2D points;
uniform vec2 res;
uniform int debugMode;
attribute float id;
out vec2 g;
flat out vec4 pigment;
flat out float depthInfo;
flat out vec2 dz;
vec4 bytes(uint n){
 return vec4(uvec4(n,n>>8,n>>16,n>>24)&255u);
}
vec4 rotation(uint packedQ){
 vec3 small=(vec3(uvec3(packedQ,packedQ>>10,packedQ>>20)&1023u)/511.5-1.)*.70710678;
 float big=sqrt(max(0.,1.-dot(small,small)));
 uint m=packedQ>>30;
 if(m==0u)return vec4(small,big);
 if(m==1u)return vec4(big,small.yz,small.x);
 if(m==2u)return vec4(small.y,big,small.z,small.x);
 return vec4(small.yz,big,small.x);
}
mat3 basis(vec4 q){
 float x=q.x,y=q.y,z=q.z,w=q.w;
 return mat3(
   1.-2.*(y*y+z*z),2.*(x*y+w*z),2.*(x*z-w*y),
   2.*(x*y-w*z),1.-2.*(x*x+z*z),2.*(y*z+w*x),
   2.*(x*z+w*y),2.*(y*z-w*x),1.-2.*(x*x+y*y));
}
vec3 coeff(uvec3 bits){
 vec3 q=vec3(bits&31u)-15.;
 return q*(.006+.00069*abs(q));
}
vec3 sh(vec3 v,uvec4 A,uvec4 B){
 vec3 rgb=bytes(B.x).xyz*(1.8/255.)-.2;
 uvec3 vals=B.yzw,high=uvec3(A.w>>16,A.w>>24,B.x>>24)&255u;
 float x=v.x,y=v.y,z=v.z;
 vec3 delta=.48860251*(-y*coeff(vals)+z*coeff(vals>>5)-x*coeff(vals>>10));
 delta+=1.09254843*(x*y*coeff(vals>>15)-y*z*coeff(vals>>20)-x*z*coeff((vals>>30)|(high<<2)))
       +.31539157*(2.*z*z-x*x-y*y)*coeff(vals>>25)
       +.54627422*(x*x-y*y)*coeff(high>>3);
 return max(vec3(0.),rgb+delta);
}
vec3 expand(vec3 target){
 vec3 base=clamp(target,vec3(4096.),vec3(61440.));
 return (base-4096.)*(12./57344.)-3.+(target-base)/64.;
}
void main(){
 gl_Position=vec4(0.,0.,2.,1.);
 int idx=int(id);
 ivec2 coord=ivec2((idx&1023)*2,idx>>10);
 uvec4 A=texelFetch(points,coord,0);
 vec3 world=expand(vec3(uvec3(A.x,A.x>>16,A.y)&65535u));
 vec3 p=(viewMatrix*vec4(world,1.)).xyz;
 float d=-p.z;
 if(d<.052)return;
 vec4 attr=bytes(A.w);
 vec3 s=exp(vec3(bytes(A.y).zw,attr.x)/15.9375-10.);
 uvec4 B=texelFetch(points,coord+ivec2(1,0),0);
 vec3 forward=normalize(world-cameraPosition);
 float opacity=attr.y*attr.y/(255.*255.);
 if(opacity<.0035)return;
 mat3 M=mat3(viewMatrix)*basis(rotation(A.z))*mat3(s.x,0.,0.,0.,s.y,0.,0.,0.,s.z);
 vec2 f=vec2(projectionMatrix[0][0],projectionMatrix[1][1])*res*.5;
 vec3 rx=(vec3(1.,0.,p.x/d)*M)*(f.x/d);
 vec3 ry=(vec3(0.,1.,p.y/d)*M)*(f.y/d);
 float a=dot(rx,rx)+.29,b=dot(rx,ry),c=dot(ry,ry)+.29;
 float mid=.5*(a+c),radius=length(vec2(.5*(a-c),b));
 vec2 lambda=max(vec2(.23),vec2(mid+radius,mid-radius));
 vec2 e=abs(b)>.00001?normalize(vec2(b,lambda.x-a)):(a>c?vec2(1.,0.):vec2(0.,1.));
 mat2 axes=mat2(e,vec2(-e.y,e.x));
 vec2 sigma=sqrt(lambda);
 vec2 center=p.xy*f/d;
 if(any(greaterThan(abs(center),.5*res+3.2*sigma.x)))return;
 vec3 rz=vec3(0.,0.,-1.)*M;
 dz=(vec2(dot(rz,rx),dot(rz,ry))*axes)/sigma;
 float extent=min(3.2,sqrt(max(.001,2.*log(opacity*285.))));
 g=position.xy*extent;
 vec2 offset=axes*(g*min(sigma,vec2(3600.)));
 gl_Position=vec4(2.*(center+offset)/res,0.,1.);
 pigment=vec4(sh(forward,A,B),opacity);
 depthInfo=d;
}
`,D3=`
precision highp float;
uniform sampler2D surfaces;
uniform vec2 res;
uniform vec2 clip;
uniform int debugMode;
in vec2 g;
flat in vec4 pigment;
flat in float depthInfo;
flat in vec2 dz;
out vec4 color;
void main(){
 float a=pigment.a*exp(-.5*dot(g,g));
 if(a<.0035)discard;
 if(depthInfo<1.08){
 float d=depthInfo+dot(dz,g);
 float depth=texture(surfaces,gl_FragCoord.xy/res).x;
 float dist=clip.y/(clip.y-(clip.y-clip.x)*depth)*clip.x;
 float tolerance=.10+.053*max(d,0.);
 float agree=1.-smoothstep(.82,2.5,(dist-max(d,depthInfo*.67))/tolerance);
 agree=mix(agree,1.,smoothstep(.25,1.08,depthInfo));
 agree=mix(agree,1.,smoothstep(4.5,10.,dist)*smoothstep(.15,.65,depthInfo));
 if(debugMode!=1)a*=agree;
 }
 if(a<.0035)discard;
 vec3 c=pigment.rgb;
 color=vec4(c,1.)*min(.997,a);
}
`});_n();var vn=[["entry","\u7384\u5173","Entrance",.806,6.218,15,-7],["living","\u5BA2\u5385","Living room",1.1,3.73,15,-8],["dining","\u9910\u5385","Dining",1.12,4.03,88,-13],["kitchen","\u53A8\u623F","Kitchen",1.72,5.86,121,-11],["terrace","\u9633\u53F0","Balcony",2.36,-.47,-48,-13],["hall","\u8FC7\u9053","Hall",3.12,2.83,91,-4],["study","次卧","Bedroom 2",4.09,3.79,155,-10],["bath","\u536B\u751F\u95F4","Bathroom",4.6,2.84,82,-9],["main","主卧","Bedroom 1",4.072,1.275,36,-10]];function Ss(n,t){return n>=4.55&&t>=1.72&&t<=3.35?7:n>3.38?t<2.24?8:t>3.42?6:5:t<0?4:t>5.16?n>1.3?3:0:n>1.62&&t>3.32?2:n>2.92&&t>2.27&&t<3.36?5:1}var Bn=[[0,0,3.28,5.13,1,2.74],[0,5.13,1.26,6.34,0,2.32],[1.39,5.3,3.3,7.84,3,2.24],[.03,-2.401,3.25,-.14,4,2.59],[3.28,2.35,4.55,3.32,5,2.27],[3.52,-1.54,4.55,2.1,8,2.74],[4.55,-1.54,6.57,1.64,8,2.74],[4.68,1.74,6.52,3.3,7,2.24],[3.52,3.56,6.57,6.32,6,2.74]],qc=[[-.21,6.53,1.26,7.98,0,2.68]],xi=[[-.14,-.14,0,6.55],[0,6.34,.268,6.53],[1.2,6.34,1.26,6.53],[1.26,5.13,1.39,5.35],[1.26,6.21,1.39,7.98],[1.39,5.13,3.28,5.3],[1.39,7.84,3.45,7.98],[3.3,5.3,3.45,6.78],[3.3,7.53,3.45,7.84],[3.28,5.13,3.52,5.3],[3.45,5.3,3.52,6.44],[3.28,3.32,3.52,5.13],[3.28,-1.69,3.52,2.35],[3.52,2.1,3.63,2.35],[4.47,2.1,4.55,2.35],[3.52,3.32,3.63,3.56],[4.47,3.32,4.55,3.56],[4.55,1.74,4.68,2.48],[4.55,3.24,4.68,3.3],[4.55,3.3,6.68,3.56],[4.55,1.64,6.7,1.74],[6.52,1.74,6.67,2.5],[6.52,3.27,6.67,3.3],[3.52,-1.69,4.15,-1.54],[5.95,-1.69,6.7,-1.54],[6.57,-1.54,6.7,1.64],[6.57,3.56,6.7,4.04],[6.57,5.81,6.7,6.32],[3.52,6.32,6.7,6.45],[0,-.14,.49,0],[2.81,-.14,3.28,0],[-.1,-2.493,.03,-.14],[3.25,-2.493,3.28,-.14],[.03,-2.493,.119,-2.053],[3.107,-2.493,3.25,-1.784],[3.28,-2.493,3.4,-1.69]],_i=[[.268,6.34,1.2,6.53,2.065,0],[1.26,5.35,1.39,6.21,2.036,3],[3.63,2.1,4.47,2.35,2.017,8],[3.63,3.32,4.47,3.56,2.017,6],[4.55,2.48,4.68,3.24,2.02,7]],oi=[[3.3,6.78,3.45,7.53,.97,2.17,3],[4.15,-1.69,5.95,-1.54,.64,2.25,8],[6.52,2.5,6.67,3.27,.97,2.15,7],[6.57,4.04,6.7,5.81,.62,2.25,6],[.49,-.14,2.81,0,0,2.22,4]],q_=[...Bn,..._i,oi[4],...qc],Y_=[[4.57,1.325,4.94,1.62],[6.43,.5,6.56,.88],[.03,-2.47,3.25,-2.33],[.49,-.14,1.82,0],[.213,5.55,.405,6.4],[0,5.56,.219,6.36],[1.32,5.33,2.019,5.44],[3.59,1.29,3.701,2.12],[3.59,3.55,3.701,4.36],[4.6,3.18,5.41,3.26],[2.67,5.96,3.3,7.84],[1.89,7.17,2.67,7.84],[2.02,5.33,2.48,5.548],[1.4,6.48,1.78,7.18],[1.4,7.3,1.88,7.84],[4.69,1.74,5.49,2.19],[5.71,1.74,6.09,2.39],[6.2,1.74,6.52,2.54],[6.18,2.94,6.52,3.3],[.082,-2.43,3.138,-1.752],[.125,-1.658,.459,-1.318],[.08,2.71,.27,2.93],[3.028,-1.814,3.21,-1.59],[-.24,7.36,1.32,7.98],[-.22,6.54,.2,7.42],[1.18,6.54,1.26,7.42]],rs=[...xi,...oi.slice(0,-1),...Y_],Hu=[["sofa","\u8F6C\u89D2\u6C99\u53D1","Sectional",.025,.16,.812,2.66,[.812,.18,1.923,.86]],["tea","\u8336\u51E0","Coffee table",1.22,1.065,1.89,2.289],["tv","\u7535\u89C6\u67DC","TV unit",2.826,.075,3.257,2.308],["table","\u9910\u684C\u6905","Dining set",2.012,3.51,3.277,4.41,[2.43,3.433,2.862,3.51],[2.331,4.41,3.27,5.085],[1.912,3.766,2.012,4.186]],["bed","\u6728\u5E8A","Bed",4.4,-1.28,6.54,.46],["closet","\u8863\u67DC","Wardrobe",4.98,.96,6.52,1.63],["bamboo","\u7AF9\u5E2D\u5E8A","Bamboo bed",4.94,4.27,6.43,6.29],["desk","书桌","Desk",3.57,5.77,4.91,6.3],["deskChair","书桌椅","Desk chair",3.83,5.5,4.34,5.77],["rack","\u8863\u67B6","Garment rack",5.28,3.6,6.35,4.05],["fan","\u843D\u5730\u6247","Standing fan",4.714,3.636,5.275,4.11],["washer","\u6D17\u8863\u673A","Washer",2.66,-1.147,3.24,-.485],["rattan","\u85E4\u684C\u6905","Cane chairs",.15,-.857,1.966,-.195],["fridge","\u51B0\u7BB1","Fridge",2.69,5.34,3.27,5.86]],ln=new Map(Hu.map(n=>[n[0],n])),Wu=[[.74,5.76],[1.52,2.67],[2.54,4.08],[2.02,6.6],[1.69,-1.13],[3.98,2.85],[5.12,5.12],[5.79,2.62],[5.1,-.19]],xe=(n,t,e)=>Math.max(t,Math.min(e,n)),ws=(n,t,[e,i,s,r])=>(n-xe(n,e,s))**2+(t-xe(t,i,r))**2,Yc=(n,t,e)=>n>=e[0]&&t>=e[1]&&n<=e[2]&&t<=e[3],Kn=(n,t,e,i=.147)=>!q_.some(s=>Yc(n,t,s))||e.some(s=>ws(n,t,s)<i*i),Xr=n=>[n.slice(3,7),...n.slice(7)];var os=.147;function Kr(n,t){let[e,i]=t[n[0]]||[0,0];return Xr(n).map(([s,r,o,l])=>[s+e,r+i,o+e,l+i])}function Z_(n={}){return[...rs,...Array.from(ln.values(),t=>Kr(t,n)).flat()]}function Fp(n,t,e,i){let s=Math.max(1,Math.ceil(Math.hypot(t,e)/.034));t/=s,e/=s;for(let r=0;r<s;r++)Kn(n.x+t,n.z,i)||(n.x+=t),Kn(n.x,n.z+e,i)||(n.z+=e)}function qr(n,t,e,i=os){let s=Math.hypot(t[0]-n[0],t[1]-n[1]),r=Math.ceil(s/.025);for(let o=0;o<=r;o++){let l=r?o/r:0;if(Kn(n[0]+(t[0]-n[0])*l,n[1]+(t[1]-n[1])*l,e,i))return!1}return!0}var Cn=.055,Yr=-.32,Zr=-2.16,zn=133,Zc=181,Jr=zn*Zc,ya=n=>[Yr+n%zn*Cn,Zr+Math.floor(n/zn)*Cn],Op=new Uint8Array(Jr),Bp=new Uint8Array(Jr),Xu=(n,t)=>{let e=Ss(n,t);return e===2?1:e};for(let n=0;n<Jr;n++){let[t,e]=ya(n);Bp[n]=Xu(t,e),Kn(t,e,rs)||(Op[n]=1)}function J_(n,t){let e=Math.max(0,Math.floor((t[0]-os-Yr)/Cn)),i=Math.min(zn-1,Math.ceil((t[2]+os-Yr)/Cn)),s=Math.max(0,Math.floor((t[1]-os-Zr)/Cn)),r=Math.min(Zc-1,Math.ceil((t[3]+os-Zr)/Cn));for(let o=s;o<=r;o++)for(let l=e;l<=i;l++)ws(Yr+l*Cn,Zr+o*Cn,t)<os*os&&(n[o*zn+l]=0)}var K_=[-1,1,-zn,zn,-1-zn,-1+zn,1-zn,1+zn];function $_(n,t,e){if(t.length<2)return t;let i=[n],[s,r]=n;for(let o of t){let l=o[0]-s,c=o[1]-r,a=Math.ceil(Math.hypot(l,c)/.102);for(let h=1;h<a;h++)i.push([s+l*h/a,r+c*h/a]);i.push(o),[s,r]=o}for(let o=0;o<26;o++)for(let l=1;l<i.length-1;l++){let c=o%2?l:i.length-1-l,[a,h]=i[c-1],[u,f]=i[c+1],[d,m]=i[c],_=d*.46+(a+u)*.27,p=m*.46+(h+f)*.27;for(let g of e){let b=ws(_,p,g);if(b>.24**2||b<1e-8)continue;let w=(.24/Math.sqrt(b)-1)*.19;_+=w*(_-xe(_,g[0],g[2])),p+=w*(p-xe(p,g[1],g[3]))}i[c]=[_,p]}for(let o=0;o<2;o++){let l=[n];for(let c=1;c<i.length;c++){let[a,h]=i[c-1],[u,f]=i[c];l.push([.75*a+.25*u,.75*h+.25*f],[.25*a+.75*u,.25*h+.75*f])}l.push(i.at(-1)),i=l}for(let o=1;o<i.length;o++)if(!qr(i[o-1],i[o],e,os+7e-4))return t;return i.slice(1)}var Ts=class{constructor(t={}){this.boxes=Z_(t),this.grid=Op.slice();for(let e of this.boxes.slice(rs.length))J_(this.grid,e);this.trace=new Int32Array(Jr),this.queue=new Int32Array(Jr),this.flood(this.nearestId(vn[0][3],vn[0][4],.3));for(let e=0;e<Jr;e++)this.trace[e]||(this.grid[e]=0)}nearestId(t,e,i=12,s=-1){let r=-1,o=i*i,l=Math.round((t-Yr)/Cn),c=Math.round((e-Zr)/Cn),a=Math.min(Math.max(zn,Zc),Math.ceil(i/Cn));for(let h=0;h<=a;h++){let u=l-h,f=l+h,d=Math.max(0,c-h),m=Math.min(Zc-1,c+h);for(let _=d;_<=m;_++){let p=_*Cn+Zr-e;for(let g=u;g<=f;g+=Math.abs(_-c)===h?1:h*2){if(g<0||g>=zn)continue;let b=_*zn+g;if(!this.grid[b]||s>=0&&Bp[b]!==s)continue;let w=(g*Cn+Yr-t)**2+p*p;w<o&&(r=b,o=w)}}if(r>=0&&((h+.5)*Cn)**2>o)break}return r}safe(t,e,i=!1){let s=this.nearestId(t,e,12,i?Xu(t,e):-1);if(s<0)return[vn[0][3],vn[0][4]];let r=ya(s);return Math.hypot(t-r[0],e-r[1])<Cn*2&&qr(r,[t,e],this.boxes)?[t,e]:r}flood(t,e=-1){let{grid:i,trace:s,queue:r}=this;if(s.fill(0),t<0||!i[t])return!1;s[t]=-1,r[0]=t;let o=0,l=1;for(;o<l;){let c=r[o++];if(c===e)return!0;for(let a=0;a<8;a++){let h=K_[a],u=c+h;if(!(!i[u]||s[u])){if(a>=4){let f=a<6?-1:1;if(!i[c+f]||!i[u-f])continue}s[u]=c,r[l++]=u}}}return e<0}connected(){for(let[t,e]of[[1.46,3.11],[2.13,6.56],[2.22,-.85],[4.01,2.83],[4.15,4.6],[5.54,2.82],[4.04,1.04],[1.15,.98]])if(this.nearestId(t,e,.69,Xu(t,e))<0)return!1;return!0}route(t,e,i=.69){if(Kn(...t,this.boxes))return null;let s=t;if(!Kn(...e,this.boxes)&&qr(s,e,this.boxes))return[e];let r=this.nearestId(...s),o=this.nearestId(...e,i);if(r<0||o<0||!this.flood(r,o))return null;let l=[];!Kn(...e,this.boxes)&&qr(ya(o),e,this.boxes)&&l.push(e);for(let u=o;u!==r;)l.push(ya(u)),u=this.trace[u];l.push(ya(r)),l.reverse();let c=[],a=s,h=0;for(;h<l.length;){let u=l.length-1;for(;u>h&&!qr(a,l[u],this.boxes,os+.009);)u--;if(!qr(a,l[u],this.boxes))return null;a=l[u],c.push(a),h=u+1}return $_(s,c,this.boxes)}},j_=([n,t,e,i],[s,r,o,l])=>n<o-1e-5&&t<l-1e-5&&e>s+1e-5&&i>r+1e-5;function Q_(n){let[t,e,i,s]=n.slice(3,7);return Bn.find(r=>Yc((t+i)/2,(e+s)/2,r))?.[4]}function zp(n,t){let e=Q_(n),i=Bn.filter(r=>r[4]===e),s=rs.concat(...Array.from(ln.values(),r=>r===n?[]:Kr(r,t)));for(let r of Kr(n,t)){let[o,l,c,a]=r;if(![o,c].every(h=>[l,a].every(u=>i.some(f=>Yc(h,u,f))))||s.some(h=>j_(r,h)))return!1}return!0}function kp(n){if(!n||typeof n!="object"||Array.isArray(n))return!1;for(let[t,e]of Object.entries(n))if(!ln.has(t)||!Array.isArray(e)||e.length!==2||!e.every(i=>Number.isFinite(i)&&Math.abs(i)<8))return!1;return[...ln.values()].every(t=>zp(t,n))&&new Ts(n).connected()}function Vp(n,t,e,i){let s=ln.get(t);if(!s)return;let r={...n};if(e=Math.round(xe(e,-7,7)*100)/100,i=Math.round(xe(i,-7,7)*100)/100,!Number.isFinite(e+i)||(e||i?r[t]=[e,i]:delete r[t],!zp(s,r)))return;let o=new Ts(r);if(o.connected())return{changes:r,grid:o}}_n();var jr=Math.PI/180,Gp=1.351,$r=n=>Math.atan2(Math.sin(n),Math.cos(n)),t3=(n,t,e)=>Math.atan2(t-n.x,n.z-e),ba=(n,t)=>1-Math.exp(-t*n);function Kc(n,t){let[,,,e,i,s,r]=vn[n],[o,l]=t.safe(e,i,!0);return{x:o,y:Gp,z:l,yaw:s*jr,pitch:r*jr,roll:0}}var Jc=class{constructor(t,e=!1){this.grid=t,this.pose=Kc(0,t),this.zoom=1,this.steps=0,this.reduce=e,this.resetMotion(),this.camera=new rn(64,1,.025,150),this.ray=new Zs}bindFurniture(t){this.furniture=Array.from(ln.values(),e=>Xr(e).map(()=>t.get(e[0]))).flat()}resetMotion(){this.path=[],this.turning=!1,this.target=null,this.vx=this.vz=this.steer=this.pace=0}resume(){let t=this.pose,[e,i]=this.grid.safe(t.x,t.z);return t.x===e&&t.z===i?!1:(t.x=e,t.z=i,!0)}go(t,e=null){this.resetMotion();let i=this.grid.route([this.pose.x,this.pose.z],t,e?.length?1.6:.48);if(!i)return!1;let s=i.at(-1);return this.target=e,Math.hypot(this.pose.x-s[0],this.pose.z-s[1])<1e-5?this.turning=!!e:this.path=i,!0}look(t,e,i,s){let r=this.pose;r.yaw-=t/Math.min(i,s*1.5)*2.15/this.zoom,r.pitch=xe(r.pitch+e/Math.min(i*1.45,s)*1.99/this.zoom,-1.415,1.415)}magnify(t){this.zoom=xe(this.zoom*t,.83,2.1)}projection(t,e,i=null){let s=this.camera,r=t/e,o=i?.fov??xe(2*Math.atan(Math.tan(.811)/(Math.max(1,r)*this.zoom))/jr,28,103);(s.aspect!==r||o!==s.fov)&&(s.aspect=r,s.fov=o,s.updateProjectionMatrix());let{x:l,y:c,z:a,pitch:h,yaw:u,roll:f}=this.pose;return s.position.set(l,c,a),s.rotation.set(h,-u,f,"YXZ"),s.updateMatrixWorld(),s}face(t,e,i){let s=this.pose,r=xe($r(t-s.yaw)*4.75,-1.7,1.7);this.steer+=xe((r-this.steer)*ba(15,i),-6.15*i,6.15*i),s.yaw+=this.steer*i,s.pitch+=(e-s.pitch)*ba(6,i)}update(t,e,i,s,r){let o=this.pose,l=0;if((e||i||s)&&((this.target||this.path.length)&&this.resetMotion(),o.yaw+=s*1.86*t),this.path.length){let u=1.245,[f,d]=this.path[this.path.length-1],m=Math.hypot(f-o.x,d-o.z);if(this.target){let b=1.08,w=o.x,v=o.z;for(let[T,E]of this.path){let R=Math.hypot(T-w,E-v);if(R>b){w+=(T-w)*b/R,v+=(E-v)*b/R;break}w=T,v=E,b-=R}let S=t3(o,w,v),y=xe(1-m/1.12,0,1),x=S+$r(this.target[0]-S)*y*y*(3-2*y),M=Math.abs($r(x-o.yaw));this.face(x,-.142+y*(this.target[1]+.142),t),m>.42&&(u*=xe(1.69-M,.078,1))}this.pace+=xe(u-this.pace,-3.2*t,3.45*t);let _=3.4,p=_*t*.5;this.pace=Math.min(this.pace,Math.sqrt(2*_*m+p*p)-p);let g=t*this.pace;for(;this.path.length&&g>0;){let[b,w]=this.path[0],v=Math.hypot(b-o.x,w-o.z);v<=g?(l+=v,g-=v,o.x=b,o.z=w,this.path.shift()):(o.x+=(b-o.x)*g/v,o.z+=(w-o.z)*g/v,l+=g,g=0)}!this.path.length&&this.target&&(this.turning=!0)}else if(this.turning)this.face(this.target[0],this.target[1],t),Math.abs($r(this.target[0]-o.yaw))<.001&&Math.abs(this.target[1]-o.pitch)<.002&&Math.abs(this.steer)<.015&&(o.yaw=this.target[0],o.pitch=this.target[1],this.resetMotion());else{let u=(r?2.28:1.43)/Math.max(1,Math.hypot(e,i)),f=ba(e||i?15:23,t),d=Math.sin(o.yaw),m=Math.cos(o.yaw);if(this.vx+=((d*e+m*i)*u-this.vx)*f,this.vz+=((-m*e+d*i)*u-this.vz)*f,Math.abs(this.vx)+Math.abs(this.vz)>.002){let{x:_,z:p}=o;Fp(o,t*this.vx,t*this.vz,this.grid.boxes),l=Math.hypot(o.x-_,o.z-p)}}this.steps+=l;let a=(Gp+(!this.reduce&&l?.009*Math.sin(this.steps*10.5):0)-o.y)*ba(13,t);o.y+=a;let h=-o.roll*ba(9,t);return o.roll+=h,!!(l||s||this.turning||this.path.length||Math.abs(a)+Math.abs(h)>1e-5)}pointer(t,e,i,s){this.ray.setFromCamera({x:t*2/i-1,y:1-e*2/s},this.camera);let{origin:r,direction:o}=this.ray.ray;if(o.y>-.09)return null;let l=-r.y/o.y;if(l>9.5)return null;let c=r.x+l*o.x,a=r.z+l*o.z;return Kn(c,a,this.grid.boxes)?null:[c,a]}cursorAt(t,e,i,s){let r=this.pointer(t,e,i,s);if(!r)return null;let o=r[0]-this.pose.x,l=r[1]-this.pose.z,c=Math.ceil(Math.hypot(o,l)/.054);this.ray.far=Math.hypot(o,l,this.pose.y)-.012;let a=0;for(let h=0;h<c;h++){let u=this.pose.x+o*h/c,f=this.pose.z+l*h/c;if(Kn(u,f,rs,.017))return null;for(let d=0;d<this.grid.boxes.length-rs.length;d++){if(a&1<<d||ws(u,f,this.grid.boxes[rs.length+d])>.017**2)continue;let m=this.furniture?.[d];if(!m||this.ray.intersectObject(m,!0).length)return null;a|=1<<d}}return r}ring(t,e,i){let s=new N,r=xe(Math.hypot(t[0]-this.pose.x,t[1]-this.pose.z)*.05,.079,.21),o="";for(let l=0;l<28;l++){let c=l/14*Math.PI;if(s.set(t[0]+Math.cos(c)*r,.006,t[1]+Math.sin(c)*r).project(this.camera),s.z>1||s.z<0)return"";o+=(l?"L":"M")+((s.x+1)*e/2).toFixed(1)+" "+((1-s.y)*i/2).toFixed(1)}return o+"Z"}};var Rn={paper:"#f4efe5",tile:"#ede6da",wet:"#d8e0dc",furniture:"#d4bfa6",wood:"#b09171",fabric:"#ddd9c9",line:"#8a7765",wall:"#3a403e",light:"#fffcf4"},Hp={x:3.27,z:2.73},Ma=class{constructor(t){this.el=t,this.c=t.getContext("2d"),this.reset()}reset(){this.dx=this.dz=0,this.zoom=1}fit(t){this.box=t,this.scale=Math.min((t.w-14)/7.3,(t.h-20)/10.78)*this.zoom,this.x0=t.x+t.w*.5-Hp.x*this.scale+this.dx,this.z0=t.y+t.h*.5-Hp.z*this.scale+this.dz}project(t,e){return[this.x0+t*this.scale,this.z0+e*this.scale]}floorPoint(t,e){return[(t-this.x0)/this.scale,(e-this.z0)/this.scale]}pan(t,e){this.dx=xe(this.dx+t,-this.scale*3.45,this.scale*3.45),this.dz=xe(this.dz+e,-this.scale*4.85,this.scale*4.85),this.fit(this.box)}magnify(t,e=this.box.x+this.box.w*.5,i=this.box.y+this.box.h*.5){let s=this.floorPoint(e,i);this.zoom=xe(this.zoom*t,.75,4.15),this.fit(this.box);let[r,o]=this.project(...s);this.pan(e-r,i-o)}itemAt(t,e,i){let s=Math.min(.17,11/this.scale)**2,r=null;for(let[o,l]of ln)for(let c of Kr(l,i)){let a=ws(t,e,c);a<s&&(s=a,r=o)}return r}paint({changes:t,active:e,editing:i,mini:s=!1}){let r=this.el,o=this.c,l=this.scale,c=s?2:Math.min(devicePixelRatio,2),a=Math.round(r.clientWidth*c),h=Math.round(r.clientHeight*c);(r.width!==a||r.height!==h)&&(r.width=a,r.height=h),o.setTransform(c,0,0,c,0,0),o.clearRect(0,0,a/c,h/c),o.save(),o.translate(this.x0,this.z0),o.scale(l,l),o.lineCap="round",o.lineJoin="round";let u=Rn.line,f=.95/l;function d(v){v&&(o.fillStyle=v,o.fill())}function m(v,S=f){v&&(o.strokeStyle=v,o.lineWidth=S,o.stroke())}function _(v,S,y,x,M,T=null,E=f,R=.014){o.beginPath(),R&&o.roundRect?o.roundRect(v,S,y-v,x-S,R):o.rect(v,S,y-v,x-S),d(M),m(T,E)}function p(v,S,y,x,M=u,T=f){o.beginPath(),o.moveTo(v,S),o.lineTo(y,x),m(M,T)}function g(v,S,y,x,M,T=u){o.beginPath(),o.ellipse(v,S,y,x,0,0,Math.PI*2),d(M),m(T)}function b(v){o.shadowColor=v?"#48372636":"transparent",o.shadowOffsetY=v*c,o.shadowBlur=v*3*c}let w=s?"#ffffffe6":Rn.wall;if(!s){o.beginPath();for(let[v,S,y,x]of[...Bn,..._i,...xi,...oi])o.rect(v,S,y-v,x-S);b(3),d("#f9f6ef"),b(0)}for(let[v,S,y,x,M]of Bn){let T=M===3||M===7,E=T||M===4?.3:.6;if(_(v,S,y,x,s?"#fff1":T?Rn.wet:M===4?"#ebddc4":Rn.tile,null,0,0),!s){for(let R=y-E;R>v+.02;R-=E)p(R,S,R,x,"#82736223",.55/l);for(let R=x-E;R>S+.02;R-=E)p(v,R,y,R,"#82736223",.55/l)}}if(!s){let v="#fffdf8",S="#b8c1bc";_(2.69,5.957,3.3,7.83,"#fcfaf2",u),_(1.9,7.18,2.69,7.83,"#fbf7ed",u),_(2.82,6.05,3.21,6.64,S,u,f,.06),g(2.99,6.35,.05,.05,v),p(3.22,6.34,3.07,6.34,u,.035),_(2.05,7.27,2.76,7.7,"#c6c4bc",u,f,.04);for(let y of[2.22,2.59])g(y,7.49,.13,.13,"#77756b"),g(y,7.49,.064,.064,"#e6e0d4");_(1.4,6.48,1.78,7.23,Rn.furniture,u),g(1.656,7.59,.205,.198,"#e7ecdf"),_(4.69,1.75,5.48,2.197,v,u),_(4.8,1.82,5.36,2.12,"#e3e9df",u,f,.09),g(5.08,1.93,.038,.038,v),g(5.9,2.143,.17,.24,v),g(5.9,2.14,.111,.16,"#e8e9e3"),_(5.707,1.75,6.094,1.935,v,u,f,.04),g(6.34,2.107,.148,.154,"#a4c6cc"),_(6.22,3.007,6.48,3.27,"#bcd4cd",u,f,.044),p(6.46,2.67,6.46,2.89,u,.031),_(.12,-2.38,3.07,-1.75,"#cfbea5",u);for(let[y,x,M,T]of[[.136,-2.086,1.634,.31],[1.831,-2.124,.47,.291],[2.48,-2.124,.483,.291],[.134,-2.365,.618,.233],[.781,-2.365,.625,.233],[1.4,-2.338,.436,.493],[1.863,-2.365,1.195,.233]])_(y,x,y+M,x+T,"#b3a493",u);p(.119,-2.407,3.109,-2.407,u,.061),_(.012,5.72,.219,6.298,v,u),g(.119,5.635,.07,.07,v),_(.06,2.71,.27,2.93,Rn.furniture,u,f,.066),g(.307,-1.48,.142,.142,Rn.wood)}for(let[v,S,y,x]of xi)_(v,S,y,x,w,null,0,0);for(let[v,S,y,x,,,,]of oi){if(s){p(v,S,y,x,"#ffffff70",.055);continue}_(v,S,y,x,"#fdfcfa",w,.017,0),x-S>y-v?p((v+y)*.5,S,(v+y)*.5,x,w,.014):p(v,(S+x)*.5,y,(S+x)*.5,w,.014)}if(!s){let v=function(S,y,x,M,T){o.beginPath(),o.arc(S,y,x,M,T,T<M),m("#7466578c",.8/l),p(S,y,S+Math.cos(T)*x,y+Math.sin(T)*x,"#7f6751",.046)};for(let[S,y,x,M,,T]of _i)_(S,y,x,M,T?"#e3d4c2":"#d6c4ab",null,0,0);v(.308,6.376,.868,0,-1.43),v(1.36,5.4,.72,Math.PI*.5,-.03),v(3.651,2.126,.798,0,-Math.PI*.5),v(3.65,3.527,.803,0,Math.PI*.5),v(4.664,3.219,.706,-Math.PI*.5,0)}for(let[v,S]of ln){let y=Kr(S,t),[x,M,T,E]=y[0],R=T-x,D=E-M,V=e===v;u=V?"#8d4a1e":i?"#866344":Rn.line;let P=V?"#ffda9a":Rn.fabric,L=V?"#f0b471":Rn.furniture;if(s){for(let U of y)_(...U,"#fffcf4a0");continue}if(V){o.save(),o.shadowColor="#cc733384",o.shadowBlur=12*c;for(let[U,G,W,Y]of y)_(U-.032,G-.032,W+.032,Y+.032,"#ffdba1",u,1.7/l,.046);o.restore()}let z=(U,G,W,Y,Q=L,ct=.025)=>_(U,G,W,Y,Q,u,f,ct);if(v==="sofa"){z(x,M,T,E,L,.07),z(T-.012,M+.02,x+1.876,M+.7,P,.07);for(let U=0;U<3;U++)z(x+.136,M+.074+U*.78,T-.018,M+.85+U*.78,P,.045);z(x+.016,M+.044,x+.135,E-.044,P,.046);for(let U=0;U<2;U++)z(x+.16,M+.4+1.29*U,x+.366,M+.8+1.29*U,"#a2b8aa",.049)}else if(v==="bed"||v==="bamboo")if(z(x,M,T,E,L,.032),z(x+.046,M+.044,T-.043,E-.044,"#f5e7d5",.061),v==="bed"){for(let U=0;U<2;U++)z(T-.506,M+.106+.807*U,T-.12,M+.815+.807*U,Rn.light,.079);z(x+.034,M+.04,T-.55,E-.041,"#ddbc94",.04),p(T-.712,M+.042,T-.712,E-.042)}else{for(let U=0;U<2;U++)z(x+.116+U*.68,E-.509,x+.711+U*.68,E-.119,Rn.light,.071);z(x+.04,M+.041,T-.04,E-.562,"#ddbc94",.03),p(x+.04,E-.744,T-.04,E-.744)}else if(v==="table"){for(let[U,G]of[[.148,.465],[.638,.177],[.531,1.256],[1.03,1.3]])z(x+U-.197,M+G-.197,x+U+.197,M+G+.197,P,.045);p(x-.071,M+.278,x-.071,M+.652),p(x+.45,M-.047,x+.826,M-.047),p(x+.34,E+.575,x+.72,E+.575),p(x+.807,E+.596,x+1.18,E+.654),z(x,M,T,E,L,.035),_(x+.045,M+.045,T-.045,E-.045,null,"#a88961",.7/l),g(x+.86,M+.375,.061,.061,Rn.light)}else if(v==="fan")g((x+T)*.5,(M+E)*.5,.19,.19,L),z(x,M+.08,T,M+.216,P,.05);else if(v==="rattan"){for(let U of[x+.328,T-.314])g(U,M+.314,.26,.29,L),g(U,M+.314,.213,.22,P);g((x+T)*.5,M+.293,.269,.269,L),g((x+T)*.5,M+.293,.243,.243,"#eee0ce")}else{for(let U of y)z(...U,L);if(v==="tv"&&(p(x+.202,M+.432,x+.214,E-.565,Rn.wall,.044),p(x+.036,M+.13,T-.036,M+.13)),v==="closet"||v==="rack")for(let U=1;U<3;U++)p(x+R*U/3,M,x+R*U/3,E);v==="desk"&&z(x+.85,M+.12,T-.09,M+.413,Rn.light),v==="washer"&&g(x+R*.5,M+D*.5,.186,.198,P),v==="fridge"&&p(x+.076,M+.034,x+.076,E-.034),v==="tea"&&_(x+.06,M+.06,T-.06,E-.06,null,"#ac8968",.7/l)}}o.restore()}};_n();var Wp=1.09,e3=[...xi,...Bn,[4.15,-2.234,5.95,-1.54],[6.57,4.04,7.264,5.81]].flatMap(([n,t,e,i])=>[n,e].flatMap(s=>[t,i].flatMap(r=>[-.17,1.14].map(o=>new N(s,o,r)))));function n3(){let n=new ti,t=new ni(1,1,1),e=new Nn({color:5985099}),i=new Nn({color:7820604});function s(f,d,m,_=e,p=0){let[g,b,w,v]=f,S=new Ae(t,_);S.scale.set(w-g,m,v-b),S.position.set((g+w)/2,d,(b+v)/2),S.rotation.y=p,n.add(S)}let r=new Nn({color:6379855});for(let f of xi)s(f,Wp,.009,r);for(let[f,d,m,_]of[[.306,5.984,.868,Math.PI*.5-.159],[1.68,5.391,.67,.061],[3.624,1.707,.78,Math.PI*.5-.035],[3.65,3.953,.78,Math.PI*.5+.078],[5.017,3.219,.69,Math.PI-.012]])s([f-m/2,d-.021,f+m/2,d+.021],Wp,.01,i,_);let o=document.createElement("canvas"),l=1024;o.width=o.height=l;let c=o.getContext("2d");c.scale(l/16,l/16),c.translate(8-3.4,5),c.beginPath();for(let[f,d,m,_]of[...Bn,...xi,..._i,...oi])c.rect(f,d,m-f,_-d);c.fillStyle="#433322";for(let[f,d,m,_]of[[37,11,19,.23],[10,3,7,.22],[3,0,2,.15]])c.shadowBlur=f,c.shadowOffsetX=d,c.shadowOffsetY=m,c.shadowColor="rgba(63,44,22,"+_+")",c.fill();let a=new Xo(o);a.colorSpace=sn;let h=new Ae(new Fn(16,16),new Nn({map:a,transparent:!0,depthWrite:!1}));h.position.set(3.4,-.188,3),h.rotation.x=-Math.PI/2,n.add(h);let u=new Nn({color:11510678});for(let f of[...Bn,..._i,...oi])s(f,-.135,.095,u);for(let f of xi)s(f,-.1,.155,e);return n}var Sa=class{constructor(t,e){this.renderer=e,this.key=new ns(-7.35,7.35,7.35,-7.35,.1,35),this.key.position.set(-4.2,16,-3.4),this.key.lookAt(3.37,.25,2.73),this.key.updateMatrixWorld(),t.uniforms.sunMatrix.value.multiplyMatrices(this.key.projectionMatrix,this.key.matrixWorldInverse),this.base=n3(),this.base.visible=!1,t.scene.add(this.base),this.world=t,this.ray=new Zs,this.ground=new wn(new N(0,1,0),0),this.camera=new ns(-6,6,6,-6,.15,65),this.reset()}reset(){this.turn=.5,this.tilt=.993,this.zoom=1,this.dx=this.dz=0}set(t){this.world.overview(t),this.base.visible=t}orbit(t,e){this.turn+=t*.008,this.tilt=xe(this.tilt+e*.007,.42,1.555)}pan(t,e){this.dx=xe(this.dx+t,-this.w*.65,this.w*.65),this.dz=xe(this.dz+e,-this.h*.65,this.h*.65)}magnify(t){this.zoom=xe(this.zoom*t,.7,3.9)}shade(){if(!this.renderer||this.world.uniforms.sunReady.value)return;let t=this.renderer,e=this.world.uniforms.sunMap;this.shadow||(this.shadow=new Ge(1280,1280,{depthTexture:new Xn(1280,1280,an)}));let i=t.getRenderTarget();e.value=null,t.setRenderTarget(this.shadow),t.render(this.world.scene,this.key),t.setRenderTarget(i),e.value=this.shadow.depthTexture,this.world.uniforms.sunReady.value=1}fit(t,e,i){this.shade(),this.box=t,this.w=e,this.h=i;let s=this.camera,r=24*Math.cos(this.tilt);s.position.set(3.37-r*Math.sin(this.turn),.5+24*Math.sin(this.tilt),2.89+r*Math.cos(this.turn)),s.lookAt(3.37,.5,2.89),s.updateMatrixWorld();let o=new N,l=1/0,c=-1/0,a=-1/0,h=1/0;for(let _ of e3)o.copy(_).applyMatrix4(s.matrixWorldInverse),l=Math.min(l,o.x),c=Math.max(c,o.x),a=Math.max(a,o.y),h=Math.min(h,o.y);this.scale=Math.min((t.w-24)/(c-l),(t.h-33)/(a-h))*this.zoom;let u=e/this.scale,f=i/this.scale,d=(l+c)*.5+(e*.5-(t.x+t.w*.5)-this.dx)/this.scale,m=(a+h)*.5+(t.y+t.h*.5-i*.5+this.dz)/this.scale;s.left=d-u*.5,s.right=d+u*.5,s.top=m+f*.5,s.bottom=m-f*.5,s.updateProjectionMatrix()}project(t,e,i=.76){let s=new N(t,i,e).project(this.camera);return[(s.x+1)*this.w*.5,(1-s.y)*this.h*.5]}cast(t,e){return this.ray.setFromCamera({x:t*2/this.w-1,y:1-e*2/this.h},this.camera),this.ray}floorPoint(t,e,i=0){this.ground.constant=-i;let s=this.cast(t,e).ray.intersectPlane(this.ground,new N);return s?[s.x,s.z]:[0,0]}pick(t,e){let i=Array.from(ln.keys(),r=>this.world.groups.get(r)),s=this.cast(t,e).intersectObjects(i,!0)[0];return s?[s.object.name,s.point.y]:null}};_n();_n();_n();var wa=new N;function ai(n,t,e,i,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),c=Math.PI/4;wa.copy(t),wa[i]=0,wa.normalize();let a=.5*o/(o+l),h=1-wa.angleTo(n)/c;return Math.sign(wa[e])===1?h*a:l/(o+l)+a+a*(1-h)}var $c=class n extends ni{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let c=new N,a=new N,h=new N(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,_=new N,p=.5/o;for(let g=0,b=0;g<u.length;g+=3,b+=2)switch(c.fromArray(u,g),a.copy(c),a.x-=Math.sign(a.x)*p,a.y-=Math.sign(a.y)*p,a.z-=Math.sign(a.z)*p,a.normalize(),u[g+0]=h.x*Math.sign(c.x)+a.x*r,u[g+1]=h.y*Math.sign(c.y)+a.y*r,u[g+2]=h.z*Math.sign(c.z)+a.z*r,f[g+0]=a.x,f[g+1]=a.y,f[g+2]=a.z,Math.floor(g/m)){case 0:_.set(1,0,0),d[b+0]=ai(_,a,"z","y",r,i),d[b+1]=1-ai(_,a,"y","z",r,e);break;case 1:_.set(-1,0,0),d[b+0]=1-ai(_,a,"z","y",r,i),d[b+1]=1-ai(_,a,"y","z",r,e);break;case 2:_.set(0,1,0),d[b+0]=1-ai(_,a,"x","z",r,t),d[b+1]=ai(_,a,"z","x",r,i);break;case 3:_.set(0,-1,0),d[b+0]=1-ai(_,a,"x","z",r,t),d[b+1]=1-ai(_,a,"z","x",r,i);break;case 4:_.set(0,0,1),d[b+0]=1-ai(_,a,"x","y",r,t),d[b+1]=1-ai(_,a,"y","x",r,e);break;case 5:_.set(0,0,-1),d[b+0]=ai(_,a,"x","y",r,t),d[b+1]=1-ai(_,a,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Xp(){let n=[],t=new Map,e=new Map,i="interior";function s(d,m){let _=i;i=d;try{return m()}finally{i=_}}let r=d=>new N(...d);function o(d,m,_=0,p=0,g=0){m.attributes.normal||m.computeVertexNormals();let b=typeof d=="object"?d:{color:d},w=JSON.stringify(b);if(!e.has(w)){let S=new Nn({color:b.color??16777215,side:b.double?An:si});S.userData=b,e.set(w,S)}let v=new Ae(m,e.get(w));return v.position.set(_,p,g),v.userData.part=i,n.push(v),t.has(i)||t.set(i,[]),t.get(i).push(v),v}function l(d,m,_,p,g,b,w,v=0,S=0,y=1){let x=v>0?new $c(g,b,w,y,v):new ni(g,b,w),M=o(d,x,m,_,p);return M.rotation.y=S,M}function c(d,m,_,p,g,b,w,v=16,S=!1){return o(d,new ts(g,b,w,v,1,S),m,_,p)}function a(d,m,_,p,g,b,w,v=16,S=10){return o(d,new Ys(.5,v,S).scale(g,b,w),m,_,p)}function h(d,m,_,p,g=10){let b=r(m),w=r(_),v=b.clone().lerp(w,.5),S=c(d,v.x,v.y,v.z,p,p,b.distanceTo(w),g);return S.quaternion.setFromUnitVectors(new N(0,1,0),w.sub(b).normalize()),S}function u(d,m,_,p=16,g=8,b=!1){let w=new Dr(m.map(r),b);return o(d,new na(w,p,_,g,b))}function f(d,m,_,p,g,b,w=0,v=0){let S=o(d,new Fn(g,b),m,_,p);return S.rotation.set(v,w,0,"YXZ"),S}return{part:s,shape:o,box:l,cyl:c,ball:a,rod:h,tube:u,plane:f,objects:n,groups:t,materials:e}}_n();var{sin:Dt,cos:Yt,abs:Qr,exp:i3,sqrt:GM,PI:Ye}=Math,li=2*Ye,er=(n,t,e)=>n+(t-n)*e,pe=(n,t=.81)=>({kind:"cloth",color:n,rough:t}),He=(n,t="y",e=.36)=>({kind:"wood",grain:t,color:n,rough:e}),_e=(n,t=.36)=>({kind:"plastic",color:n,rough:t}),As={kind:"metal",color:13027266,metal:.69,rough:.26},Li={kind:"metal",color:10393484,metal:.48,rough:.33},Re=_e(1578778),cn={kind:"metal",color:2368298,metal:.33,rough:.36},Pn=_e(16118502),to={kind:"paper",color:16774106},Aa={kind:"metal",color:13144398,metal:.61,rough:.29},Es=pe(13437468,.52),tr=He(8603692),as=He(8667683,"x"),Ta=He(6894364),qu=He(9850667);function yn(n,t,e,i,s,r=!1){let o=[],l=[],c=[];for(let h=0;h<=i;h++)for(let u=0;u<=e;u++){let f=u/e,d=h/i,[m,_,p,g=f,b=d]=s(f,d,u,h);o.push(m,_,p),l.push(g,b);let w=o.length/3-1;h&&u&&(r?c.push(w-e-2,w-1,w-e-1,w-e-1,w-1,w):c.push(w-e-2,w-e-1,w-1,w-e-1,w,w-1))}let a=new Te;return a.setAttribute("position",new Qt(o,3)),a.setAttribute("uv",new Qt(l,2)),a.setIndex(c),n.shape(t,a)}function qp(n,t,e,i,s,r=4){let o=[];for(let l=0;l<4;l++){let c=l===0||l===3?-1:1,a=l<2?-1:1,h=c*(n/2-e),u=a*(t/2-e);for(let p=0;p<r;p++){let g=Ye/2*(l-2+p/r);o.push([h+e*Yt(g),u+e*Dt(g),Yt(g),Dt(g)])}let f=[[-1,0],[0,-1],[1,0],[0,1]],[d,m]=f[(l+1)%4],_=l%2?s:i;for(let p=0;p<_;p++)o.push([h*(d?1:1-2*p/_)+d*e,u*(m?1:1-2*p/_)+m*e,d,m])}return o.push(o[0]),o}function Yu(n,t,e,i,s,r,o,l,c=0){let a={kind:"paper",color:l};n.box(to,t,e+r/2,i,s-.007,r-.003,o-.006,.0018,c);for(let h of[.001,r-.001])n.box(a,t,e+h,i,s,.002,o,0,c);n.box(a,t-s/2*Yt(c),e+r/2,i+s/2*Dt(c),.006,r,o,.002,c)}function Zu(n,t,e,i,s=0,r=!1){let o=_e(15460058);if(n.box(o,t,e,i,.086,.086,.012,.004,s),r){for(let l of[-1,1])n.box(4406065,t+.011*l*Yt(s)+.0064*Dt(s),e+.014,i-.011*l*Dt(s)+.0064*Yt(s),.003,.009,.001,0,s),n.box(4406065,t+.01*l*Yt(s)+.0064*Dt(s),e-.018,i-.01*l*Dt(s)+.0064*Yt(s),.003,.01,.001,0,s).rotateZ(l*.42);n.box(4406065,t+.0064*Dt(s),e-.003,i+.0064*Yt(s),.003,.009,.001,0,s)}else n.box(_e(13617337),t+.0066*Dt(s),e,i+.0066*Yt(s),.066,.064,.004,.002,s),n.box(Pn,t+.009*Dt(s),e,i+.009*Yt(s),.062,.061,.007,.003,s).rotateX(-.08)}function Jp(n,t,e,i,s,r,o=.014){n.cyl(r,t,e-.016,i,.004,.006,.036,8),n.ball(r,t,e-.037,i,.025,.029,.024,10,6),n.cyl(Aa,t,e-.056,i,.009,.009,.012,10),n.cyl(r,t,e-(s+.063)/2,i,o*.47,o-.002,s-.059,10);for(let l=0;l<8;l++){let c=l*Ye/4;n.rod(r,[t+Yt(c)*.006,e-.059,i+Dt(c)*.006],[t+Yt(c)*o,e-s-.009*Yt(l*3.2),i+Dt(c)*o],.0027,5)}}function Kp(n,t){let e=t?2.567:2.59,i=t?.864:1.116,s=t?[3.89,6.057]:[3.825,6.212],r=(a,h,u=0)=>t?[6.475-u,h,a]:[a,h,-1.427+u],o=pe(t?13286828:8625331),l=pe(t?14140324:9677239),c=t?Li:Pn;n.rod(c,r(s[0]-.209,e+.017),r(s[1]+.209,e+.017),.014,14);for(let a=0;a<2;a++){let h=s[a],u=a?-1:1;n.rod(c,r(h-u*.14,e+.018),r(h-u*.14,e+.018,-.112),.013),n.ball(c,...r(h-u*.214,e+.017),.039,.04,.041,12,8);let f=t?.323:.285,d=(p,g)=>{let b=g>i?(g-i)/(e-i):(i-g)/i,w=Math.min(1,b**.62*1.12),v=1-Math.min(1,g/.28),S=li*(p*(t?5.95:7.45)+.043*Dt(g*4+p*8)+.041*Dt(p*17+a)),y=(p-.5)*er(.069,f,w),x=(.017+.024*w)*(Dt(S)+.13*Dt(S*2)+.08*Yt(g*4+p*17));return r(h+y+.039*u*(1-w)+.009*Dt(g*4.7+a),g+.012*v*Yt(S+1.9),x+v*.008)},m=[.044,.082,.17,.38,i-.2,i-.052,i-.015,i+.016,i+.055,i+.19,i+.43,(i+e)/2,1.9,2.074,2.35,2.476,e];for(let p=0;p<3;p++){let g=[0,12,13][p],b=[12,13,16][p];yn(n,{...t&&p===1?{kind:"cloth",photo:"embroidery.webp",fallback:12232331}:o,double:!0},48,b-g,(v,S,y,x)=>d(v,m[g+x]))}for(let p=0;p<7;p++){let g=d((p+.47)/7,e),b=n.shape(c,new es(.022,.003,5,12),...g);t||(b.rotation.y=Ye/2),b.position.y+=.013}let _=h+.039*u+.009*Dt(i*4.7+a);for(let p of[-.009,0,.009]){let g=Array.from({length:10},(b,w)=>r(_+.051*Yt(li*w/10),i+p+.008*Yt(li*w/10),.039*Dt(li*w/10)));n.tube(l,g,.006,16,6,!0)}Jp(n,...r(_+u*.014,i,.042),t?.134:.192,l)}}function Yp(n,t){let e=t?1.447:1.712,i=t?1.938:1.994,s=t?.516:.507,r=(v,S,y)=>t?[5.686-v,S,5.236+y]:[5.421+y,S,-.41+v],o=pe(t?8947607:6375797,t?.78:.58),l=qp(e-.06,i-.06,.018,33,45,6),c=pe(t?12957100:12431003);n.box(c,...r(0,s-.117,0),t?e-.018:i-.018,.195,t?i-.018:e-.018,.036,0,2),n.box(o,...r(0,s-.045,0),t?e-.008:i-.008,.087,t?i-.008:e-.008,.033,0,2);let a=[[0,0],[.018,.004],[.029,.015],[.034,.034],[.035,.052],[.035,.066],[.038,.091],[.04,.13],[.042,.17]],h=(v,S,y=0)=>{let[x,M,T,E]=l[v],[R,D]=a[S],V=x*47+M*38,P=x*68-M*71,L=Math.max(0,Qr(x)-e/2+.29)*4,z=Math.max(0,-M-i/2+.28)*4,U=Math.max(0,(S-4)/4),G=t?.156+.13*Qr(T)+.032*z+.086*L*z:.084+.097*z+.078*z*L,W=s-(S>4?er(.052,G,U):D),Y=(.52+.48*Qr(E))*(Dt(P)*.006+Dt(V*.61)*.005+Yt(P*1.61+V*.14)*.003),Q=R+y+Y*(.12+.78*U+z*L*1.51)+z*L*.043*U**.75,ct=.004*Yt(V*1.3)+.005*Dt(P*.61);return r(x+T*Q,W+ct*U+U*.018*Yt(V*.1),M+E*Q)};if(yn(n,{...o,double:!0},l.length-1,a.length-1,(v,S,y,x)=>h(y,x),!0),t){let v=l.findIndex(([M,T,E])=>E===1&&T>-.59),S=l.findIndex(([M,T,E])=>E===1&&T>-.234);yn(n,{kind:"cloth",photo:"lace.webp",fallback:13287862},S-v,8,(M,T,E,R)=>[...h(E+v,R,.0016),M,.923-.918*T],!0);let x=pe(11447206);for(let M=0;M<l.length-1;M++){let[,,T,E]=l[M];if(T<.3&&E>-.3)continue;let R=h(M,8),D=h(M+1,8);for(let V=0;V<3;V++){let P=R.map((U,G)=>er(U,D[G],V/3)),L=Dt(M*4.17+V*7.3),z=[P[0]-T*.005+E*.01*L,P[1]-.024-.009*Yt(M*2.3+V*4),P[2]+E*.007+T*.008*L];n.rod(x,P,z,.0028,4)}}}let u=e-(t?.017:.043),f=i-(t?.049:.058),d=t?.034:.052,m=s+.009,_={kind:"wood",grain:t?"x":"z",photo:t?"bamboo.webp":"floral.webp",fallback:t?11893329:12683885,rough:t?.16:.151,repeat:t?[1.23,3.18]:[1.48,2.68]},p=pe(t?13078116:13870976,.48),g=(v,S)=>{let y=.0012*Dt(v*26+S*2.8)+.0017*Dt(S*15+v*4),x=Math.max(0,(Qr(v)-u/2+.1)*10);return r(v,m+y-.004*x*x,S)},b=qp(u,f,.062,24,28,5),w=(v,S,y,x)=>{let[M,T,E,R]=b[y],[D,V]=[[-d,.0015],[-d+.005,.0022],[-.006,.001],[-.001,6e-4],[.001,-.0015],[.001,-.004],[0,-.006]][x],P=g(M+E*D,T+R*D);return P[1]+=V,P};if(yn(n,p,b.length-1,6,w,!0),yn(n,_,30,36,(v,S)=>{let y=2*v-1,x=2*S-1;return g(y*(u/2-d+.002),x*(f/2-d+.002))}),t)n.box(to,...r(-.066,m+.005,.573),.082,.004,.039,.001,-.11);else{let v=g(.789,-.771),S=n.shape(Li,new es(.019,.0017,5,16),...v);S.rotation.x=Ye/2,S.scale.y=.58}}function Zp(n,t){let e=t?5.686:5.45,i=t?5.28:-.41,s=t?1.476:2.076,r=t?1.99:1.736,o=He(7551005,"z");for(let l of[-1,1])for(let c of[-1,1]){let a=t?c===1:l===1,h=a?t?.81:1.1:t?.254:.324,u=e+l*(s-.087)/2,f=i+c*(r-.087)/2;n.box(tr,u,h/2,f,.085,h,.085,.006),t&&a&&(n.box(Ta,u,.802,f,.09,.043,.088,.008),n.cyl(tr,u,.829,f,.026,.034,.037,14),n.ball(tr,u,.853,f,.066,.049,.066,14,8),n.cyl(Ta,u,.876,f,.023,.028,.012,14))}for(let l of[-1,1]){let c=e+l*(s-.092)/2,a=i+l*(r-.092)/2;n.box(as,e,.212,a,s-.103,.192,.041,.0045),n.box(o,c,.212,i,.041,.192,r-.103,.0045),n.box(Ta,e,.308,a,s-.115,.023,.046,.003),n.box(Ta,c,.308,i,.046,.023,r-.115,.003)}if(n.box(He(9793613,"x"),e,.288,i,s-.115,.028,r-.115,.006),t){for(let u of[-.541,-.39,-.221,.221,.39,.541])n.box(tr,e+u,.482,6.232,.039,.519,.046,.004);n.box(as,e,.401,6.232,1.369,.111,.047,.007);for(let u=-4;u<=4;u++)n.box(qu,e+u*.044,.524,6.232,.043,.253,.033,.002);n.box(as,e,.644,6.232-.004,.412,.023,.041,.005),n.box(as,e,.577,6.232-.009,.39,.012,.041,.004);let c=u=>.678+.022*Yt(u*4.91)+.007*Yt(u*10.7)+.018*i3(-(((Qr(u)-.544)/.104)**2)),a=[[.021,0],[.027,.004],[.027,.069],[.022,.078],[-.016,.078],[-.027,.07],[-.027,.005],[-.021,0],[.021,0]];yn(n,as,40,a.length-1,(u,f,d,m)=>{let _=(u-.5)*1.336,[p,g]=a[m];return[e+_,c(_)+g,6.232+p]});let h=[-.2,-.115,0,.115,.2].map(u=>[e+u,.649+.035*(1-(u/.2)**2),6.232]);n.tube(as,h,.014,16,8);for(let u of[-.14,-.052,.052,.14])n.rod(qu,[e+u,.653,6.232],[e+u*.87,.726,6.232],.009);n.ball(_e(14654878),e-.341,.697,6.232-.026,.026,.026,.004,10,5)}else{n.box(tr,6.489,.68,i,.085,.849,1.727,.011),n.box(He(8930603,"z"),6.473,1.067,i,.099,.078,1.729,.008),n.box(Ta,6.444,.785,i,.018,.501,1.627,.003),n.plane({photo:"wave.webp",kind:"wood",grain:"z",fallback:9785645,rough:.31},6.426,.784,i,1.6,.468,-Ye/2);for(let l=0;l<4;l++){let c=Array.from({length:18},(a,h)=>{let u=h/17;return[6.428,.878-.028*l-.036*Dt(li*(u+.06))+.02*u,i+1.588*(u-.5)]});n.tube(He(10180920,"z",.31),c,.004,40,6)}for(let l of[-1,1])n.box(tr,6.433,.783,i+.809*l,.029,.49,.017,.006),n.box(He(9589045,"z"),6.433,.783+.24*l,i,.029,.017,1.63,.005);n.box(Pn,6.391,.529,-1.128,.046,.025,.072,.011,.08)}}function s3(n){let t=pe(10252378,.52),e=pe(7815463,.46),i=(r,o,l=0)=>{let c=r*2-1,a=o*2-1,h=Math.max(0,(1-c*c)*(1-a*a)),u=.246*c*(1-.063*a*a),f=.14*a*(1-.096*c*c),d=.542+(l>0?.066:l<0?-.014:0)*h**.56+.003*Dt(13*c+6*a);return[5.726+u-.066*f,d,5.981+f+.066*u]};for(let r of[-1,1])yn(n,t,20,14,(o,l)=>i(o,l,r),r===1);let s=[];for(let r=0;r<12;r++)s.push(i(r/12,0));for(let r=0;r<8;r++)s.push(i(1,r/8));for(let r=0;r<12;r++)s.push(i(1-r/12,1));for(let r=0;r<8;r++)s.push(i(0,1-r/8));n.tube(e,s,.003,50,6,!0);for(let[r,o,l]of[[.183,.224,pe(14203035)],[.224,.778,{kind:"wood",photo:"bamboo.webp",fallback:13079136,rough:.39}],[.778,.819,pe(14203035)]])yn(n,l,12,12,(c,a)=>{let h=i(er(r,o,c),.06+.88*a,1);return h[1]+=.0025,h},!0)}function r3(n){let i=He(9326639),s=He(10114609);n.box(i,5.75,1.085,1.31,1.484,2.036,.6,.007),n.box(He(7946535,"x"),5.75,.052,1.31,1.522,.102,.636,.005),n.box(He(9719595,"x"),5.75,2.111,1.31,1.54,.079,.65,.006),n.box(as,5.75,2.068,1.31,1.516,.018,.63,.004);for(let c of[-.746,.746])n.box(i,5.75+c,1.072,1.31,.021,1.995,.62,.003);let r=He(11824703,"y",.235);for(let c=0;c<4;c++){let a=5.75+(c-1.5)*.37,h=c%2?1:-1;n.box(s,a,1.086,.996,.366,1.946,.037,.0065);for(let d of[.56,1.57]){let m=d<1?.74:.824;n.box(tr,a,d,.977,.294,m+.029,.009,.004),n.box(s,a,d,.971,.273,m,.022,.009),n.box(He(10377267),a,d,.962,.249,m-.021,.011,.005);for(let _ of[-1,1])n.box(qu,a+_*.145,d,.971,.011,m+.034,.012,.004),n.box(as,a,d+_*(m*.5+.012),.971,.301,.012,.012,.004)}let u=a-h*.141;n.tube(r,[[u,1.152,.981],[u,1.147,.951],[u+.008*h,1.125,.932],[u+.014*h,1.053,.922],[u+.008*h,.981,.932],[u,.959,.951],[u,.954,.981]],.012,20,10).geometry.translate(-u,0,0).scale(1.5,1,1).translate(u,0,0),n.ball(r,u,1.149,.969,.049,.044,.033,12,6),n.ball(r,u,.957,.969,.049,.044,.033,12,6)}let o=pe(3358282);n.box(o,5.75,2.217,1.176,1.42,.169,.42,.075,-.018,2);let l=pe(9082012,.34);yn(n,l,55,20,(c,a)=>{let h=.105+.003*Dt(c*165+a*23)+.004*Yt(c*127-a*16)+.009*Dt(a*9+c*2);return[5.75+.699*(2*c-1),2.233+h*Dt(li*a),1.074+.019*c+h*Yt(li*a)]});for(let c of[-1,1])n.ball(o,5.75+c*.694,2.23,1.085,.05,.22,.218,18,8)}function o3(n){Kp(n,!1),Zu(n,4.543,1.322,1.833,-Ye/2),Zu(n,6.563,.352,.877,-Ye/2,!0);let t=_e(2321045);n.shape(t,new es(.171,.0086,8,44),6.512,.196,.683).rotation.set(0,-Ye/2,-.084);for(let c of[-1,1]){let a=.196+c*.176,h=6.51+c*.015;n.box(cn,h,a,.683,.048,.017,.134,.007),n.box(t,h,a-c*.007,.683,.051,.012,.125,.005),n.ball(t,h,a+c*.013,.683,.061,.013,.139,14,6)}n.box(_e(15591641),3.527,.314,-.04,.013,.072,.069,.004),n.rod(Li,[3.531,.314,-.04],[3.573,.314,-.04],.014),n.cyl(As,3.573,.306,-.04,.015,.013,.047,12),n.cyl(_e(6595869),3.573,.332,-.04,.028,.024,.017,14),n.cyl(_e(4621591),3.573,.344,-.04,.017,.021,.009,14),n.cyl(Pn,3.573,.279,-.04,.011,.009,.012,12);let i=3.799,s=-1.105;n.box(Re,i,.012,s,.259,.017,.25,.007),n.box(_e(1974569,.15),i,.021,s,.256,.004,.247,.002),n.box(Li,i,.0235,s,.014,.001,.246),n.box(Li,i,.0236,s,.254,.001,.004),n.box(4474706,i,.024,s-.089,.064,.002,.027);for(let c of[-1,1])for(let a of[-1,1])n.cyl(cn,i+c*.09,.002,s+a*.09,.015,.012,.004,10);let r=4.213,o=-1.655;n.cyl(10647876,r,.688,o,.026,.022,.045,14),n.cyl(Aa,r,.7,o,.03,.028,.014,14),n.ball(_e(12659476),r,.733,o,.066,.052,.067,12,6),n.cyl(Aa,r,.759,o,.014,.017,.009,10);for(let c=0;c<5;c++){let a=r+.028*Yt(c*5),h=o+.022*Dt(c*5),u=.785+.015*Yt(c*7.81);n.rod(Aa,[r,.756,o],[a,u,h],.002,6),n.ball(c%2?Aa:Es,a,u,h,.013,.019,.013,7,4)}n.box(He(7817265),4.757,.239,1.473,.364,.478,.284,.006),n.box(as,4.757,.48,1.473,.372,.02,.293,.005);let l=.49;for(let[c,a,h,u,f]of[[.244,.265,.021,-.044,14996920],[.233,.271,.017,.08,15391160],[.201,.266,.034,.1,8740677],[.187,.247,.025,.035,11765321],[.176,.255,.027,.041,13146202]])Yu(n,4.685+(c-.192)/2,l,1.471,c,h,a,f,u),l+=h;n.box(_e(8439512),4.843,.555,1.39,.059,.124,.041,.014,-.077),n.cyl(Pn,4.843,.631,1.39,.013,.015,.029,12),n.cyl(Pn,4.843,.658,1.39,.006,.009,.03,10),n.box(11055799,4.864,.548,1.529,.103,.128,.056,.014,.057),n.box(to,4.864,.608,1.532,.103,.015,.02,.004,.057),n.box(Es,4.864,.577,1.501,.044,.011,.003,.001,.04)}function a3(n){let s=As,r=pe(2368041),o=[[4.079-.225,.43,5.539+.018],[4.079-.225,.431,6.033-.04],[4.079-.225,.423,6.033-.011],[4.079-.225,.398,6.033],[4.079-.225,.05,6.033],[4.079-.225,.024,6.033-.01],[4.079-.225,.015,6.033-.037],[4.079-.225,.015,5.539+.061],[4.079-.212,.015,5.539+.019],[4.079-.172,.015,5.539],[4.079+.172,.015,5.539],[4.079+.212,.015,5.539+.019],[4.079+.225,.015,5.539+.061],[4.079+.225,.015,6.033-.037],[4.079+.225,.024,6.033-.01],[4.079+.225,.05,6.033],[4.079+.225,.398,6.033],[4.079+.225,.423,6.033-.011],[4.079+.225,.431,6.033-.04],[4.079+.225,.43,5.539+.018]];n.tube(s,o,.0125,60,9),n.box(r,4.079,.455,5.787,.44,.064,.442,.031,0,2),n.box(Re,4.079,.416,5.782,.407,.025,.4,.01);for(let l of[-1,1]){let c=4.079+.211*l;n.rod(s,[c,.433,5.6],[c,.896,5.513],.012),n.rod(s,[c,.474,5.7],[c,.651,5.731],.011),n.tube(s,[[c,.642,5.731],[c,.66,5.714],[c,.66,5.608],[c,.642,5.577]],.012,12,7),n.box(Re,c,.664,5.644,.041,.029,.179,.014),n.cyl(Re,c,.009,5.957,.024,.018,.017,10)}yn(n,{...pe(2368555),double:!0},18,12,(l,c)=>[4.079+(l-.5)*.414,.463+.423*c,5.592-.075*c-.039*Dt(Ye*l)]),n.tube(s,[[4.079-.217,.772,5.535],[4.079-.192,.765,5.509],[4.079,.763,5.49],[4.079+.192,.765,5.509],[4.079+.217,.772,5.535]],.011,20,9),n.box(Re,4.079,.896,5.511,.455,.034,.046,.013),n.box(Re,4.079,.567,5.524,.376,.14,.024,.012).rotation.x=-.183}function l3(n){let t=He(13083259,"x",.47);n.box(t,4.179,.693,6.032,1.228,.027,.526,.005),n.box(He(12162675,"x"),4.179,.687,5.769,1.223,.008,.002);for(let l of[-1,1]){let c=l<0?3.684:4.554;for(let a of[5.802,6.239])n.box(cn,c,.34,a,.026,.681,.026,.003),n.box(Re,c,.009,a,.03,.017,.032,.003),n.box(cn,c-l*.061,.589,a,.014,.196,.018,.002).rotation.z=-.653*l,n.rod(Li,[c,.514,a-.015],[c,.514,a+.015],.006);n.box(cn,c,.665,6.021,.027,.029,.483,.003),n.box(cn,c,.119,6.021,.023,.023,.409,.003)}n.box(cn,4.118,.657,6.224,.87,.03,.018,.002),n.box(cn,4.118,.66,5.813,.87,.021,.018,.002),n.part("deskChair",()=>a3(n));let e=_e(1143428),i=4.76,s=5.982;n.box(e,i,.433,s,.283,.047,.285,.022,0,2),n.box(e,i,.399,s,.271,.032,.267,.014),n.cyl(Li,i,.457,s,.024,.025,.001,14),n.cyl(4855828,i,.458,s,.016,.018,.002,14);for(let l of[1,-1])for(let c of[1,-1])n.box(e,i+l*.119,.207,s+c*.116,.047,.409,.046,.009).rotation.set(-c*.085,0,l*.077);for(let l of[-1,1])for(let[c,a]of[[.109,.052],[.375,.048]])n.box(e,i,c,s+l*.119,.241,a,.03,.008),n.box(e,i+l*.119,c,s,.029,a,.235,.008);Yu(n,4.05,.707,5.974,.222,.018,.292,14404781,-.081),n.box(to,4.043,.728,5.97,.207,.022,.281,.004,.007);let r=.707;for(let[l,c,a]of[[2566195,.027,.04],[5262418,.022,.105],[12104616,.026,.02],[14212021,.022,-.09],[12099704,.019,-.06]])Yu(n,3.682,r,5.951,.181,c,.286,l,a),r+=c+.001;n.box(5001092,3.631,r+.014,5.912,.069,.027,.125,.006,-.12);for(let l of[0,1])n.ball(_e(15054153),3.714,.844+l*.013,5.957,.059,.018,.1,10,5).rotation.y=.591;let o=[[3.574,6.212,.036,.194,14586232,10167334],[3.827,6.224,.032,.175,3286825,9578272],[3.899,6.175,.034,.109,8492130,12828061],[3.912,6.215,.039,.172,15261628,15119935],[3.64,6.211,.045,.127,5325887,12297625],[3.754,6.213,.026,.119,10855585,15525343],[3.701,6.202,.022,.111,9471875,11116168]];for(let[l,c,a,h,u,f]of o)n.cyl(_e(u),l,.707+h/2,c,a*.94,a,h,12),n.cyl(_e(u),l,.707+h,c,a*.55,a*.943,.022,12),n.cyl(_e(f),l,.73+h,c,a*.56,a*.56,.024,12);n.box(_e(8951141),3.951,.766,6.15,.125,.118,.086,.005,-.02),n.box(5073226,3.951,.79,6.106,.109,.018,.003),n.cyl(Pn,3.962,.832,6.151,.043,.043,.022,12),n.cyl(Re,3.962,.85,6.151,.042,.043,.014,12),n.cyl(cn,3.58,.857,6.252,.022,.031,.302,10),n.box(Re,4.64,.716,6.179,.105,.017,.062,.008,.21),n.box(Pn,4.636,.731,6.172,.097,.013,.062,.005,.21),n.box(_e(11784109),4.59,.731,6.081,.095,.043,.062,.011),n.tube(As,[[4.612,.733,6.096],[4.634,.723,6.032],[4.624,.717,6.011],[4.608,.721,6.04]],.0035,10,5)}function $p(n){n.part("bed",()=>{Zp(n,!1),Yp(n,!1)}),n.part("closet",()=>r3(n)),o3(n),n.part("bamboo",()=>{Zp(n,!0),Yp(n,!0),s3(n)}),n.part("desk",()=>l3(n)),n.part("rack",()=>c3(n)),n.part("fan",()=>h3(n)),Kp(n,!0),u3(n),n.plane({photo:"mice.png",alpha:!0,fallback:"hide"},4.84,1.42,6.313,.804,1.127,Ye),Jp(n,4.855,.91,6.294,.362,Es),n.plane({photo:"fu.png",alpha:!0,fallback:"hide"},3.523,1.766,5.175,.492,.486,Ye/2),Zu(n,4.785,1.34,3.567)}function c3(n){let l=_e(14013646);for(let S of[5.293,6.105])for(let y of[3.63,4.055]){n.rod(As,[S,.023,y],[S,1.707,y],.009,8),n.cyl(cn,S,.024,y,.014,.016,.047,8);for(let x of[.108,.526,1.342,1.695])n.cyl(l,S,x,y,.015,.015,.045,8)}for(let S of[.106,.51,1.344,1.695]){for(let y of[3.63,4.055])n.rod(As,[5.293,S,y],[6.105,S,y],.009,8);for(let y of[5.293,6.105])n.rod(As,[y,S,3.63],[y,S,4.055],.009,8)}n.rod(As,[5.293,1.659,3.8425],[6.105,1.659,3.8425],.012,10);for(let S of[5.293,6.105])n.rod(l,[S,1.657,3.8425],[S,1.698,3.8425],.009,8);n.box(cn,5.699,.117,3.8425,.79,.019,.412,.004);let c=pe(2697524);n.box(c,5.699,.294,3.8425,.778,.327,.413,.032),n.box(1525296,5.3,.226,3.85,.03,.097,.338,.008),n.box(to,5.288,.211,3.865,.008,.049,.272),n.box(Re,5.699,.467,3.8425,.77,.035,.407,.005);let a=_e(15986662,.58),h=_e(1472069,.28);n.box(a,5.469,.597,3.929,.349,.234,.423,.023),n.box(Pn,5.469,.724,3.929,.375,.05,.449,.016),n.box(_e(15196116,.37),5.467,.758,3.924,.363,.032,.434,.014,.035),n.box(a,5.883,.632,3.839,.446,.282,.418,.023),n.box(h,5.883,.784,3.839,.457,.04,.429,.014),n.box(h,5.883,.615,3.839,.449,.026,.423,.004);for(let S of[5.739,6.008])n.box(h,S,.688,4.052,.036,.167,.006,.002);n.box(to,5.828,.732,4.058,.087,.076,.003);for(let S=0;S<3;S++)n.box(_e(2199889,.39),5.889,.802,3.687+S*.128,.428,.017,.087,.007);n.box(pe(3882306),5.942,1.015,3.847,.303,.405,.354,.019),n.box(Re,5.942,1.218,3.847,.319,.018,.362,.008),n.box(c,6.21,.85,3.824,.181,1.69,.401,.076,0,2),n.box(pe(3618367),6.211,.757,4.019,.133,1.202,.021,.01),n.box(Re,6.203,.914,4.033,.15,.016,.018,.005).rotation.z=-.052,n.box(c,6.032,1.751,3.828,.63,.147,.224,.069,.03,2);for(let S of[5.83,6.171])n.box(Re,S,1.749,3.825,.051,.152,.229,.023);n.box(He(14137494,"x"),6.012,1.706,4.003,.193,.013,.043,.005,-.046),n.box(pe(10314101),6.109,1.719,4.006,.036,.03,.048,.011),n.ball(pe(4798567),6.017,1.354,3.943,.104,.122,.101,12,7),n.ball(_e(15254336),6.011,1.347,3.99,.027,.026,.019,8,5);let u=pe(10229263);n.box(u,5.725,.893,3.801,.196,.176,.269,.066,-.186,2),n.tube(u,[[5.672,.932,3.744],[5.699,1.035,3.758],[5.719,.967,3.838],[5.735,1.002,3.881],[5.707,.936,3.901]],.016,16,7),n.box(pe(5183765),5.625,.873,3.823,.007,.012,.157,.002,-.19);let f=(S,y,x,M)=>{let T=(E,R,D=0)=>[S+Yt(x)*E-Dt(x)*D,R,y+Dt(x)*E+Yt(x)*D];return n.tube(M,[T(-.023,1.64),T(-.018,1.673),T(.01,1.679),T(.026,1.652),T(.011,1.632),T(0,1.606),T(0,1.581)],.0033,16,6),n.tube(M,[T(0,1.581),T(-.134,1.535),T(-.19,1.497),T(-.185,1.47),T(0,1.467),T(.185,1.47),T(.19,1.497),T(.134,1.535)],.004,26,6,!0),T};f(5.981,3.8425,1.265,Pn);let d=f(5.866,3.8425,1.16,Li);n.box(pe(9986095),...d(0,1.381),.389,.297,.076,.037,-1.16,2);let m=pe(2236456),_=f(5.772,3.8425,1.345,cn);n.box(m,..._(0,1.352),.351,.364,.102,.043,-1.345),yn(n,{...m,double:!0},9,12,(S,y)=>{let x=Math.max(0,y-.84)*.72;return _(.097+.069*S+.024*Dt(y*3.1)+x,1.406-.61*y-.034*Dt(y*Ye),.096-.018*Dt(S*9+y*2.5)+x)});let p=f(5.673,3.8425,1.221,_e(5390949)),g=pe(9735815),b=(S,y)=>{let x=li*S,M=Yt(x),T=.009*Dt(9*x+y*1.2)+.007*Dt(5*x-2*y)+.004*Dt(14*x+.26),E=.177-.014*y+.026*Yt(y*li)+T,R=1.151+.016*Yt(3*x+.7)+y*(.31+.063*Qr(M))+.023*Dt(x*2.3)*y;return p(E*M,R,(.043+T+.016*(1-y))*Dt(x)+.036)};yn(n,{...g,double:!0},36,10,b,!0),n.tube(Es,Array.from({length:35},(S,y)=>b(y/35,0)),.0051,36,6,!0);let w=Array.from({length:18},(S,y)=>b(y/34,1));n.tube(pe(13353397),w,.007,22,6);for(let S of[-1,1]){let y=(x,M)=>{let T=x*li,E=.064+.005*Dt(6*T+M)+.002*Dt(11*T+M);return p(S*(.154+.069*(1-M))+.79*E*Yt(T),1.215+.277*M+.032*S*Yt(T),.038+E*Dt(T)+.01*Dt(M*3.6))};yn(n,{...g,double:!0},16,7,y,!0),n.tube(Es,Array.from({length:17},(x,M)=>y(M/17,0)),.006,20,6,!0)}let v=pe(10788245);yn(n,{...v,double:!0},14,16,(S,y)=>{let x=.008*Dt(17*S+9*y)+.005*Yt(6*S-2*y)+.005*Dt(31*S+y);return p(.121+.076*S+.042*y+.017*Yt(y*8),1.524-.722*y-.021*y*Dt(6*S),.113+x+.032*Dt(y*3.41)+.04*y**6)})}function h3(n){n.cyl(Re,5.033,.045,3.884,.149,.209,.05,24),n.cyl(cn,5.033,.017,3.884,.212,.211,.023,24),n.cyl(Re,5.033,.233,3.884,.017,.025,.351,12),n.cyl(As,5.033,.499,3.884,.011,.013,.364,10),n.cyl(cn,5.033,.435,3.884,.019,.019,.067,12),n.box(Re,5.033,.744,3.884,.051,.17,.069,.021),n.box(6775657,5.033,.758,3.884+.035,.023,.076,.005,.002);for(let d of[0,1,2])n.ball(d===2?Es:Pn,5.033,.738+.021*d,3.884+.038,.011,.012,.006,8,5);let i={kind:"cloth",photo:"pleats.webp",fallback:14275272,rough:.8,repeat:[2.35,2.12]},s=-.39,r=(d,m,_)=>[5.033+(d-5.033)*Yt(s)+(_-3.884)*Dt(s),m,3.884+(_-3.884)*Yt(s)-(d-5.033)*Dt(s)],o=(d,m)=>{let _=li*d,p=Ye*(m-.5),g=.0038*Dt(_*9+m*6)+.0017*Yt(_*19-3*m),b=.009*Yt(_*7+m*4)+.004*Dt(_*17+m*4),w=.247*(1-.17*Math.max(0,.37-m))+.009*Yt(m*Ye),v=Math.max(.002,Yt(p))**.746,S=1.108+.286*Dt(p)+v*(b+.009*Dt(2*_))-.035*Math.max(0,.44-m),y=5.033+.016*Yt(p-.8)+v*(w+g)*Dt(_),x=3.884+v*(.152+g+.009*Dt(_*4-m*9))*Yt(_)+.011+.067*Dt(p);return[...r(y,S,x),d+m*.003,m+.008*Yt(_*6+m*3)+.005*Dt(_*17-m*6)]};yn(n,i,48,26,o);let l=(d,m,_)=>{let p=Array.from({length:26},(g,b)=>{let w=o(d,er(.048,.98,b/25));return w[2]+=.003,w.slice(0,3)});n.tube(_,p,m,32,7)};l(-.0071,.0041,Pn),l(.0071,.0041,Pn),l(0,.0059,pe(11874361));let c=pe(15196114);for(let d of[-1,1]){let m=(_,p)=>{let g=li*_,b=.035+.008*Yt(5*g+p*5)+.008*Dt(3*g-3*p)+.009*(1-p)**5,w=5.033+d*(.253-.082*p-.021*p*p+.013*Dt(Ye*p))+.76*b*Dt(g),v=.763+.531*p+.009*Yt(3*g)+.012*d*Dt(g);return r(w,v,3.904+.028*p+1.32*b*Yt(g))};yn(n,{...c,double:!0},19,13,m),n.tube(c,Array.from({length:22},(_,p)=>m(p/22,0)),.003,24,5,!0)}n.ball(pe(12152935),...r(5.033+.115,1.223,3.884+.147),.042,.026,.008,12,6).rotation.y=s+.47;let a=4.848,h=3.693;for(let d of[0,2.26,4.21]){let m=[a+.154*Yt(d),.005,h+.13*Dt(d)+.04];n.rod(Re,m,[a,.48,h],.006,7),n.rod(cn,[er(m[0],a,.331),.164,er(m[2],h,.331)],[a,.102,h],.0037,6),n.cyl(Re,m[0],.006,m[2],.008,.01,.013,8)}n.cyl(cn,a,.477,h,.011,.013,.754,10),n.cyl(Re,a,.478,h,.023,.023,.047,10),n.cyl(cn,a,.651,h,.024,.026,.029,10),n.cyl(Re,a,.898,h,.009,.01,.137,10),n.box(Re,a,.952,h,.143,.022,.032,.006,-.09),n.box(Re,a-.063,.954,h,.021,.038,.037,.005,-.09),n.box(Re,a,.964,h,.067,.012,.025,.003),n.tube(Re,[[4.969,.779,3.827],[4.929,.562,3.681],[4.968,.392,3.644],[4.946,.248,3.634],[4.971,.058,3.736]],.003,16,5),n.cyl(_e(7180691),5.144,.147,3.697,.087,.079,.226,16),n.cyl(4800824,5.144,.261,3.697,.077,.074,.006,16);for(let d=0;d<9;d++){let m=d*2.31,_=.05*Dt(d*2.4),p=[Es,4412760,Pn,3641435][d%4];n.ball(p,5.145+_*Yt(m),.262+.064*Yt(3*d),3.693+_*Dt(m),.041,.14,.054,8,5)}n.rod(Pn,[5.167,.263,3.703],[5.201,.751,3.756],.014);let u=5.143,f=4.029;n.box(pe(8655651),u,.151,f,.227,.207,.256,.017),n.box(He(13213029,"x"),u,.256,f,.231,.028,.258,.013);for(let d of[-1,1])n.cyl(3087893,u,.27,f+d*.059,.048,.047,.006,14).scale.x=1.28,n.cyl(Re,u,.274,f+d*.059,.041,.04,.003,14).scale.x=1.28,n.box(Li,u,.15+d*.091,f,.23,.005,.258,.002)}function u3(n){n.plane({photo:"letters.png",fallback:"hide",alpha:!0},7.196,1.802,4.472,.46,.45,-Ye/2);let t=_e(15251484,.48),e=6.653,i=4.296;for(let m=0;m<4;m++)n.box(m===2?Es:t,e,.654+m*.012,i,.158,.012,.21,.003);let s=new Un;s.moveTo(-.101,0),s.lineTo(.101,0),s.lineTo(.006,.139),s.lineTo(-.006,.139),s.closePath();let r=new ii(s,{depth:.092,bevelSegments:1,bevelThickness:.002,bevelSize:.002});n.shape(t,r,e+.046,.699,i).rotation.y=-Ye/2;for(let m of[-1,1])n.box(14785306,e-.049,.747,i+m*.032,.006,.007,.039,.002);n.ball(14039062,e-.048,.742,i,.005,.015,.015,8,5);for(let m=0;m<3;m++){let _=pe(m===1?13076115:15181501);n.box(_,6.628,.664+.014*m,4.122,.097,.029,.079,.013,.36+.12*m).rotateZ(-.19+m*.099)}let o=new Un,l=_e(15987179,.23);o.moveTo(-.004,.01),o.lineTo(-.004,.295),o.quadraticCurveTo(-.012,.311,-.026,.311),o.lineTo(-.197,.311),o.quadraticCurveTo(-.222,.305,-.22,.249),o.bezierCurveTo(-.219,.151,-.186,.067,-.095,.016),o.quadraticCurveTo(-.029,-.012,-.004,.01);let c=5.436,a=2.163,h=3.574,u=.815,f=new ii(o,{depth:u,curveSegments:7,bevelThickness:.006,bevelSize:.005,bevelSegments:2});n.shape(l,f,c,a,h).rotation.y=Ye/2;let d=c+u*.5;n.box(_e(6316636),d,a+.041,h+.134,u-.089,.014,.075,.005).rotation.x=-.695,n.box(15526628,d,a+.052,h+.148,u-.091,.015,.077,.005).rotation.x=-.716,n.box(15724009,d,a+.081,h+.174,u-.075,.051,.016,.005).rotation.x=-.65;for(let m of[-1,1]){let _=d+m*(u-.036)/2;n.tube(12565684,[[_,a+.017,h+.101],[_,a+.058,h+.154],[_,a+.106,h+.189],[_,a+.177,h+.214],[_,a+.252,h+.221],[_,a+.293,h+.217]],.001,12,5)}n.plane({photo:"ac-label.webp",fallback:9678522},c+.133,a+.224,h+.222,.06,.115),n.box(13553095,c+.389,a+.215,h+.222,.061,.014,.002,.001),n.box(Li,c+.129,a+.005,h+.066,.041,.003,.012,.001),n.tube(_e(13814205),[[6.212,2.213,3.609],[6.327,2.143,3.641],[6.426,2.021,3.772],[6.546,1.928,3.809],[6.574,1.927,3.806]],.026,17,9),n.rod(4932410,[6.566,1.926,3.806],[6.576,1.926,3.806],.035,14),n.tube(7893607,[[6.208,2.191,3.615],[6.265,2.148,3.629],[6.264,2.001,3.602],[6.246,1.725,3.598]],.005,12,5)}var Cs=Math.PI,In=Cs/2,jp={color:9193517,kind:"wood",grain:"y",rough:.37},Be={color:10130569,kind:"metal",rough:.28,metal:.83},Ze={color:2697514,kind:"metal",rough:.4,metal:.66},eo={color:16316143,kind:"paint"},Di={color:15986922,kind:"paint"},f3={color:13744787,kind:"ceramic",rough:.32},d3={kind:"tilewall",color:16776435,rough:.28},Ea={color:16177313,kind:"paint"},Ju={color:12441565,opacity:.075,kind:"glass",rough:.03,double:!0},no={color:5384223,kind:"wood",grain:"y",rough:.28},p3={kind:"floor",color:15456441,rough:.27},io=n=>({photo:n,alpha:!0,kind:"paper",fallback:"hide"}),Qp={color:16776432,emit:3.1};function t0(n){let{part:t,box:e,plane:i,rod:s,cyl:r,tube:o,ball:l}=n;function c(a,[h,u,f,d],m,_,p=0){return e(a,(h+f)/2,(m+_)/2,(u+d)/2,f-h,_-m,d-u,p)}for(let a of[...Bn,...qc]){let[h,u,f,d,m,_]=a,p=qc.includes(a);t(p?"outside":"floor",()=>{c(m===3||m===7?{kind:"wetfloor",color:15062715,rough:.3}:m===4?{kind:"balcony",color:16048062,rough:.29}:p3,a,m===4?-.145:-.12,m===4?-.016:m===3?-.018:m===7?-.012:0)}),t(p?"outside":"ceiling",()=>c(m===4?Ea:eo,a,_,_+.1))}t("wall",()=>{for(let u of xi)c(u[3]<=-.139&&u[2]<3.41?Ea:Di,u,-.034,2.74);c(Di,[0,5.13,1.26,5.24],2.32,2.74),c(Di,[3.28,2.35,3.43,3.32],2.27,2.74),c(Ea,[.119,-2.487,3.107,-2.215],2.148,2.69),c(Ea,[.119,-2.487,3.107,-2.325],-.13,.244),c(Ea,[3.249,-1.72,3.285,-.14],-.02,2.6);for(let[u,f,d,m,_,p,g]of oi)_&&c(Di,[u,f,d,m],-.034,_),c(Di,[u,f,d,m],p,2.74);for(let[u,f,d,m,_]of _i)c(Di,[u,f,d,m],_,2.74);function a(u,f,d,m,_=-.022,p=2.24){let g=Math.hypot(d-u,m-f);i(d3,(u+d)/2,(_+p)/2,(f+m)/2,g,p-_,Math.atan2(f-m,d-u))}for(let[u,f,d,m,_,p]of Bn.filter(g=>[3,7].includes(g[4]))){let[,g,,b,w,v]=oi.find(M=>M[6]===_),[,S,,y,x]=_i.find(M=>M[5]===_);a(u,f+.0015,d,f+.0015),a(d,m-.0015,u,m-.0015),a(d-.0015,f,d-.0015,g),a(d-.0015,b,d-.0015,m),a(d-.0015,g,d-.0015,b,0,w),a(d-.0015,g,d-.0015,b,v,p),a(u+.0015,S,u+.0015,f),a(u+.0015,m,u+.0015,y),a(u+.0015,y,u+.0015,S,x,p)}function h(u,f,d,m,_=!0,p=!0){let g=Math.atan2(f-m,d-u),b=Math.hypot(d-u,m-f);if(p&&e(f3,(u+d)/2,.036,(f+m)/2,b,.072,.021,.002,g),_)for(let[w,v,S]of[[.01,.02,.097],[.03,.024,.064],[.05,.018,.034]])e(eo,(u+d)/2,2.74-w,(f+m)/2,b,v,S,.003,g)}h(0,0,0,5.13),h(0,5.13,0,6.34,!1),h(0,0,.49,0),h(2.81,0,3.28,0),h(.49,0,2.81,0,!0,!1),h(3.28,0,3.28,2.35),h(3.28,3.32,3.28,5.13),h(1.26,5.13,3.28,5.13),h(3.28,2.35,3.61,2.35,!1),h(3.28,3.32,3.61,3.32,!1),h(3.52,-1.54,3.52,2.1),h(3.52,-1.54,6.57,-1.54),h(6.57,-1.54,6.57,1.64),h(4.55,1.64,6.57,1.64),h(3.52,2.1,4.55,2.1,!0,!1),h(3.52,3.56,3.52,6.32),h(3.52,6.32,6.57,6.32),h(6.57,3.56,6.57,6.32),h(4.5,3.56,6.57,3.56),h(1.26,5.13,1.26,5.33,!1)}),t("window",()=>{for(let[a,h,u,f,d,m,_]of oi){let y=function(x,M,T,E,R,D,V,P=0){e(x,...S(M,T,E),R,D,V,P,b)},p=_!==4&&_!==8,g=p?f-h:u-a,b=p?-In:0,w=_===8||_===6,v=_===4?.079:w?.642:.106,S=(x,M,T=v)=>p?[a+T,M,h+x]:[a+x,M,f-T];if(w){y(Di,g/2,d/2,.347,g,.001+d,.694),y(Di,g/2,(m+2.74)/2,.347,g,2.74-m,.694),y({kind:"stone",color:14801096,rough:.21},g/2,d+.013,.31,g+.05,.026,.705,.004);for(let M of[0,g])y(Ze,M,(d+m)/2,.317,.044,m-d,.042),y(Ze,M,(d+m)/2,.641,.068,m-d,.055),y(Ze,M,d+.051,.326,.05,.058,.648),y(Ze,M,m-.028,.326,.05,.055,.648),i(Ju,...S(M,(d+m)/2,.32),.62,m-d,b+In);y(Ze,g/2,1.072,v-.026,g,.097,.055,.002),i({color:7705738,opacity:.305,kind:"glass",double:!0,emit:1.22},...S(g*.25,(d+m)*.5,v+.018),g*.5,m-d,b);let x=d+.89;for(let M=0;M<=16;M++)s(Ze,S(M*g/16,d+.025,.297),S(M*g/16,x,.297),M%8?.0065:.012,8);for(let M of[x,d+.055])s(Ze,S(-.012,M,.297),S(g+.012,M,.297),M===x?.016:.009);for(let M of[0,g])s(Ze,S(M,x,.299),S(M,x,.642),.017)}for(let x of[d+.027,m-.027])y(Ze,g/2,x,v,g,.054,.079,.002);for(let x of[0,g/2,g])y(Ze,x,(m+d)/2,v,.052,m-d,.061,.002);if(_===4){y(Ze,.73,1.043,.038,1.12,.064,.05);for(let x of[.154,1.27])y(Ze,x,1.11,.035,.042,2.22,.04);y({color:6314309,kind:"metal",metal:.52,rough:.41},1.16,-.022,.07,g+.002,.046,.143,.001);for(let x of[.02,.078])y(Be,1.16,.008,x,g,.015,.013);i({color:2373946,opacity:.31,kind:"glass",double:!0},...S(.704,1.119,.058),1.134,2.16,b),i({...Ju,opacity:.13,mirror:"slider"},...S(.6,1.11,.113),1.15,2.14);for(let x of[.875,1.03])y(Be,1.291,x,.01,.017,.023,.023);s(Ze,S(1.29,.855,.006),S(1.29,1.05,.006),.012)}else y(Ze,g/2+.032,(m+d)/2,v-.024,.03,m-d,.034,.002),i(Ju,...S(g/2,(d+m)/2),g,m-d,b),y(Be,g/2+.052,(m+d)/2,v-.056,.017,.095,.024,.003),w||y(eo,g/2,d+.012,.054,g+.024,.024,.21,.001)}}),t("doors",()=>{for(let[h,u,f,d,m,_]of _i){let p=d-u>f-h,g=(h+f)/2,b=(u+d)/2,w=p?-In:0,v=p?d-u:f-h,S=p?f-h:d-u,y=_===0?no:jp,x=(E,R,D)=>p?[g-D,R,b+E]:[g+E,R,b+D],M=(E,R,D,V,P,L,z,U=0)=>e(E,...x(R,D,V),P,L,z,U,w);M({photo:"threshold.webp",fallback:9730659,kind:"stone",rough:.23},0,-.026,0,v,.06,S);for(let E of[-1,1]){M(y,E*(v/2-.014),m/2,0,.029,m,S+.01,.002),M(y,E*(v/2-.03),m/2,.012,.014,m,S*.54,.002);for(let R of[-1,1])M(y,E*v/2,(m+.06)/2,R*(S/2+.011),.069,m+.06,.025,.004);M(y,0,m+.024,E*(S/2+.011),v+.064,.069,.025,.004)}M(y,0,m-.012,0,v,.03,S,.002),M(Be,v/2-.03,.931,-.012,.009,.168,.051)}function a(h,u,f,d,m,_,p,g,b){let w=h===0?no:jp,v=Math.cos(d),S=Math.sin(d),y=(M,T,E)=>[u+v*M+S*E,T,f-S*M+v*E],x=(M,T,E,R,D,V,P,L=.001)=>e(M,...y(T,E,R),D,V,P,L,d);if(b){x({kind:"glass",color:9613996,rough:.37},0,_*.5,0,m-.086,_-.115,.015);for(let T of[-1,1])x(w,(m/2-.031)*T,_/2,0,.062,_,.039,.003);for(let T of[.04,_-.04])x(w,0,T,0,m-.09,.076,.039,.003);for(let T of h===3?[.5,1.007,1.467]:[.51,1,1.51])x(w,0,T,0,m-.114,.012,.024,.001);x(w,0,_/2,0,.013,_,.023)}else{if(x(w,0,_/2,0,m,_-.014,.048,.004),h===0)for(let M of[-1,1])for(let T of[.405,1.33])for(let E of[-1,1]){let R=T>.5?1.003:.46;x(no,E*.192,T,M*.025,.291,R,.013,.005),x({color:4202007,kind:"wood"},E*.192,T,M*.031,.267,R-.024,.008,.003),x(no,E*.192,T,M*.035,.253,R-.044,.006,.002)}h!==0&&x(6048315,0,.022,0,m,.034,.059,.002)}for(let M of[.24,1.63,1.85])r(h===0?Be:Ze,...y(-g*m/2,M,p*.027),.012,.012,.096,12);for(let M of[1,-1]){let T=g*(m*.5-(h===3?.033:.064)),E=h===3?.07:0,R=h===3?-1:1;x(Be,T,.943+E,M*.03,.043,.184,.016,.004),s(Be,y(T,.97+E,M*.034),y(T,.97+E,M*.076),.017),x(Be,T-g*R*.042,.97+E,M*.076,.12,.02,.022,.007),s(Ze,y(T,.9+E,M*.036),y(T,.9+E,M*.041),.009,8)}if(h===0){i(io("door.png"),...y(0,1.445,.043),m-.013,1.118,d);for(let M of[-.044,.044])r(11993353,...y(M,1.005,.049),.007,.012,.176,10)}else if(h===3)for(let M of[-1,1])i(io(M<0?"kitchen-left.png":"kitchen-right.png"),...y(M*.087,1.28,.023),.107,.386,d),s(11798283,y(M*.087,1.18,.022),y(M*.087,1.272,.022),.0038),l(14263127,...y(M*.087,1.232,.024),.014,.022,.014);else{let[M,T,E,R,D]=h===8?["luck.png",.011,1.438,.034,.46]:h===6?["study.png",-.008,1.421,.034,.466]:["bath.png",.077,1.415,.026,.466],V=D*Math.SQRT1_2;if(x(h===7?11475474:12744485,T,E,R-.0037,V,V,.004).rotateZ(Cs/4),i(io(M),...y(T,E,R),D,D,d),h!==7){let P=E-D/2,L=E+D/2,z={color:14855489,kind:"metal",metal:.58,rough:.28};s(10750216,y(T,L-.011,R),y(T,L+.041,R),.002),l(z,...y(T,L+.046,R),.024,.036,.021,10,6),l(12456971,...y(T,L+.038,R+.006),.018,.022,.018,10,6),s(9241860,y(T,P+.008,R),y(T,P-.068,R+.004),.0024);for(let U of[-1,1])l(12781321,...y(T+U*.005,P-.019,R+.004),.013,.024,.015,9,6);r(z,...y(T,P-.045,R+.003),.006,.006,.008,10),r(11535112,...y(T,P-.104,R+.003),.005,.011,.108,12)}}}a(0,.306,5.984,In-.159,.868,2.033,1,1,!1),a(3,1.68,5.391,.061,.67,1.988,1,1,!0),a(8,3.655,1.707,In+.0445,.782,1.987,1,1,!1),a(6,3.655,3.953,In-.0435,.782,1.987,1,-1,!1),a(7,5.017,3.209,Cs+.015,.695,1.978,1,-1,!0)}),t("outside",()=>{c(Di,[-.33,6.5,-.21,8.08],0,2.72),c(Di,[-.21,7.98,1.26,8.08],0,2.72);for(let a of[.76]){e(no,a,1.056,7.945,1,2.112,.081,.014);for(let h of[-1,1])for(let u of[.45,1.36])e(no,a+h*.2,u,7.89,.338,u<.5?.54:1.17,.049,.018);e(14666411,a-.18,1.64,7.854,.156,.19,.008),e(Be,a+.386,1,7.852,.055,.206,.071,.009)}for(let a=0;a<2;a++){let h=.028-a*.415;o(Ze,Array.from({length:25},(u,f)=>[h+.312*Math.cos(f*Cs*2/25),.32+.312*Math.sin(f*Cs*2/25),7.63]),.017,36,7,!0);for(let u=0;u<9;u++)s(Be,[h,.315,7.63],[h+.296*Math.cos(u*.698),.32+.296*Math.sin(u*.698),7.63],.0022,4)}s(Ze,[-.09,.79,7.615],[.028,.316,7.628],.016),s(Ze,[-.186,.78,7.63],[.096,.82,7.628],.017)}),t("interior",()=>{e(eo,.013,1.865,5.469,.024,.211,.346,.004),e(7301477,.029,1.87,5.469,.01,.155,.3,.003),e(eo,.012,.36,5.379,.022,.28,.37,.005);for(let h=0;h<7;h++)e(13881544,.024,.349+h*.012,5.264,.003,.004,.075);for(let[h,u,f,d]of[[1.5,5.119,1.325,Cs],[.013,2.76,.33,In],[3.268,1.3,.3,-In],[3.268,.325,2,-In],[.012,4.64,.32,In]])e(eo,h,f,u,.087,.088,.019,.005,d),e(15986405,h+Math.sin(d)*.01,f,u+Math.cos(d)*.01,.062,.057,.01,.003,d);for(let[h,u,f,d,m,_,p]of[["china.webp",.82,.599,.014,1.627,3.755,In],["world.webp",.833,.6,.014,1.627,4.598,In],["poster.webp",.283,.371,3.266,1.71,4.318,-In]])e(15328475,d-Math.sin(p)*.005,m,_,u+.016,f+.016,.008,.002,p),i({photo:h,kind:"paper",fallback:13879994},d,m,_,u,f,p);i(io("fu.png"),2.453,1.665,5.121,.463,.463,Cs),i(io("fu-tv.png"),3.272,1.668,1.196,.425,.458,-In);let a={kind:"cloth",color:10357012,rough:.76};for(let h of[1,-1])for(let u=-3;u<=3;u++){let f=.038*u;o(a,Array.from({length:36},(d,m)=>{let _=m*2*Cs/36,p=.225*Math.cos(_),g=f+.012*Math.sin(_);return[.043+.009*h*Math.sin(5*_),1.925+(p-g)*.707,1.393+h*(p+g)*.707]}),.01,32,6,!0)}i(io("knot.png"),.074,1.697,1.393,.737,1.452,In);for(let h of[-1,1]){s(a,[.05,1.714,1.393],[.061,1.517,1.393+h*.044],.009),r(13210688,.061,1.556,1.393+h*.044,.035,.034,.047);for(let u=0;u<14;u++)s(a,[.056+.021*Math.cos(u),1.51,1.393+h*.044+.023*Math.sin(u)],[.074+.029*Math.cos(u),1.035+.017*Math.sin(2*u),1.393+h*.051+.034*Math.sin(u)],.0056,5)}}),t("ceiling",()=>{for(let[a,h,u,f]of[[1.71,4.295,2.74,.182],[3.808,2.869,2.27,.046],[.69,5.791,2.32,.047],[4.974,4.77,2.74,.18],[5.09,-.35,2.74,.221]])r(h<0?8689594:13421507,a,u-.024,h,f,f-.008,.044,36),h<0&&r(6257049,a,u-.047,h,f-.007,f-.01,.017,36),r(Qp,a,u-.052,h,f-.008,f-.019,.036,36);for(let[a,h,u]of[[2.461,6.417,.302],[5.367,2.584,.253]])e(12828083,a,2.226,h,u+.028,.028,u+.028,.004),e({...Qp,color:15201791},a,2.207,h,u,.012,u,.004)})}_n();var Ca=Math.PI,Qc=Ca/2,th=Ca*2,{sin:ve,cos:We,min:e0,max:Ku}=Math,Rs=(n,t="y",e=.34)=>({kind:"wood",color:n,grain:t,rough:e}),so=(n,t,e=[1,1])=>({kind:"cloth",photo:n,fallback:t,repeat:e,rough:.73}),m3=so("cushion.webp",7773083),Ni=Rs(7351580),jc=Rs(7482656,"z",.26),kn={color:2104864,kind:"plastic",rough:.41},ro={color:15723746,kind:"plastic",rough:.32};function Ui(n,t,e,i,s,r=!1){let o=new Te,l=[],c=[],a=[];for(let h=0;h<=i;h++)for(let u=0;u<=e;u++){let f=u/e,d=h/i;if(l.push(...s(f,d)),c.push(f,1-d),h<i&&u<e){let m=u+h*(e+1),_=m+e+1;r?a.push(m,_,m+1,_,_+1,m+1):a.push(m,m+1,_,m+1,_+1,_)}}return o.setAttribute("position",new Qt(l,3)),o.setAttribute("uv",new Qt(c,2)),o.setIndex(a),o.computeVertexNormals(),n.shape({...t,double:!0},o)}function n0(n){let{box:t,cyl:e,ball:i,rod:s,tube:r,part:o,plane:l}=n;o("interior",()=>{let c={color:15196888,kind:"wood",rough:.48},a={kind:"cloth",color:10948384,rough:.8};for(let h of[5.728,6.29])t(c,.114,.428,h,.206,.85,.016,.002);for(let h of[.043,.231,.426,.628,.85])t(c,.114,h,6.01,.205,.019,.557,.003);for(let h=0;h<4;h++){let u=[2564896,4208177,3419180,2501942][h];for(let f=0;f<2;f++){let d=5.874+.24*f,m=[.11,.304,.496,.697][h];i(u,.114,m,d,.172,.117,.217,10,6),t(h>1?10196361:3814448,.117,m-.044,d,.175,.017,.219,.006)}}e(ro,.119,.068,5.635,.077,.067,.13,20,!0),e(9210242,.119,.108,5.635,.066,.066,.009,20),s(Be,[.118,.107,5.637],[.103,.554,5.642],.008),e(14406603,.114,.242,5.637,.022,.038,.287,10),r(Ni,[[.105,.493,5.64],[.105,.573,5.64],[.122,.584,5.644],[.132,.557,5.651]],.009),t(kn,.018,1.812,5.984,.027,.035,.59,.004);for(let h of[5.744,5.86,5.976,6.092,6.208])r(kn,[[.018,1.801,h],[.067,1.796,h],[.081,1.813,h]],.006,7,6),i(kn,.083,1.814,h,.018,.018,.018,8,5);s(kn,[.083,1.812,5.976],[.121,1.735,5.976],.006);for(let h of[-1,1])s(kn,[.121,1.735,5.976],[.121,1.663,5.976+.166*h],.007);Ui(n,a,48,17,(h,u)=>{let f=h*th,d=.089+.093*Math.min(1,u*6)+.033*u,m=.009*ve(7*f+u*3)+.009*We(5*f-u*4);return[.122+We(f)*(.045+.016*u+m),1.737-.719*u-.061*Math.abs(ve(f))+.013*ve(4*f+u),5.979+d*ve(f)]});for(let h of[-1,1]){let u=i(a,.124,1.517,5.98+.168*h,.104,.27,.095);u.rotation.x=-h*.31}t(15657438,.158,.915,5.823,.078,.103,.064,.008),t(10463909,.079,.901,5.846,.053,.075,.058,.006);for(let h=0;h<2;h++){let u=1.083+h*.103,f=6.148+h*.037;i(13150850,u,.014,f,.099,.027,.213),i(15257518,u,.025,f,.095,.017,.206),i(15193526,u,.042,f-.038,.097,.076,.131),i(9729108,u,.042,f+.023,.078,.038,.045)}}),o("sofa",()=>{for(let a of[.08,.72])for(let h of[.2,1.45,2.59])t(Ni,a,.145,h,.06,.29,.055,.005);t(jc,.414,.206,1.403,.723,.116,2.49,.013);for(let a of[.483,1.097,1.714,2.329]){t(Ni,.095,.523,a,.08,.53,.6,.018);let h=t(so("stripe.webp",9742764,[1.47,1]),.154,.596,a,.208,.504,.6,.076,0,4);h.rotation.z=.121;let f=h.geometry.attributes.position;for(let g=0;g<f.count;g++){let b=f.getY(g),w=f.getZ(g);f.setX(g,f.getX(g)+.007*We(19*w)*We(15*b))}t(so("throw.webp",12177360),.442,.321,a,.675,.121,.618,.024,0,2);let d=t(m3,.312,.477,a-.007,.136,.249,.456,.05,.061*ve(a*19),4);d.rotation.z=.26+.05*We(11*a);let m=d.geometry.attributes.position;for(let g=0;g<m.count;g++){let b=m.getZ(g)/.228,w=m.getY(g)/.125;m.setX(g,m.getX(g)*(1+.26*(1-b*b)*(1-w*w))+.005*ve(21*b)*Math.pow(w,4)),m.setY(g,m.getY(g)*(1-.051*We(4*b)))}let _=[];for(let g=0;g<40;g++){let b=g/40*th;_.push([0,Math.sign(ve(b))*.128*Math.pow(Math.abs(ve(b)),.33),Math.sign(We(b))*.227*Math.pow(Math.abs(We(b)),.33)])}let p=r(5667705,_,.0025,48,5,!0);p.position.copy(d.position),p.rotation.copy(d.rotation)}for(let a of[.155,2.635]){t(jc,.398,.49,a,.758,.052,.061,.01);for(let h of[.045,.248,.523,.75])t(Ni,h,.302,a,.042,.371,.042,.004);t(Ni,.068,.542,a,.078,.513,.064,.013),i(jc,.068,.805,a,.074,.041,.063)}for(let a of[.865,1.844])for(let h of[.22,.793])t(Ni,a,.162,h,.047,.324,.047,.005);t(Ni,1.323,.244,.521,1.114,.07,.633,.009),t(so("throw.webp",12701903),1.332,.328,.526,1.132,.094,.639,.023,0,2);function c(a,h,u,f,d,m){let _={...so("throw.webp",12242125,m),rough:.43},p=(b,w)=>.48*ve(28*b+w*3.4)+.4*ve(47*b-8*w+ve(15*b))+.23*We(74*b+8*w),g=(b,w)=>{let v=e0(1,w/.64),S=e0(1,Ku(0,(w-.64)/.09))*Qc,y=Ku(0,(w-.73)/.27),x=p(b,w),M=a+(h-a-.024)*v+.036*ve(S)+y*(.012+x*.02)+.004*x*Ku(v-.8,0),T=.389-.037*(1-We(S))-d*y+.0045*x*(.5+v)+.0095*ve(67*b+w*6)*y;return[M,T,u+(f-u)*b+.005*ve(v*15+b*4)]};Ui(n,_,132,26,g);for(let b of[0,1])Ui(n,{...so("satin.webp",11847880),rough:.48},28,8,(w,v)=>{let[S,y,x]=g(b,w*.67);return[S+v*.005*ve(w*34),y-(.119+.009*ve(w*22))*v,x+(b?1:-1)*(.007+v*.017*ve(34*w))]},b===0);r(9416366,Array.from({length:70},(b,w)=>g(w/69,1)),.002,80,4)}c(.201,.77,.19,2.603,.319,[4,1.7]),c(.741,1.896,.182,.857,.056,[1.2,1.7]),t(9444132,.518,.401,2.12,.18,.006,.2,.003,.025),t(kn,.464,.418,2.127,.081,.026,.14,.011,-.093),t(4474698,.464,.432,2.127,.063,.002,.125,.001,-.093)}),e(12498087,.184,.013,2.818,.091,.097,.026),e(15128251,.18,.132,2.812,.08,.085,.23,24),e(9862501,.18,.248,2.812,.079,.08,.009,24),e(14601130,.18,.257,2.812,.069,.077,.012,24),t(8679522,.263,.136,2.814,.006,.106,.011,.002),r(15325114,[[.205,.228,2.866],[.228,.214,2.922],[.231,.1,2.933],[.208,.066,2.886]],.012),r(7825244,[[.134,.026,2.811],[.054,.028,2.759],[.028,.159,2.733],[.025,.337,2.755]],.0038),o("tea",()=>{for(let c of[1.271,1.84])for(let a of[1.116,2.228])t(Ni,c,.221,a,.041,.437,.051,.004),t(a>2&&c<1.4?8160905:4797493,c,.027,a,.043,.05,.054,.0025);t(Rs(7745571,"z",.233),1.555,.439,1.675,.672,.045,1.224,.007),t(jc,1.555,.398,1.675,.636,.048,1.191,.007),t(Rs(6498590,"z"),1.555,.097,1.674,.603,.042,1.16,.006);for(let c of[1.272,1.841])t(Ni,c,.1,1.677,.043,.067,1.165,.003)}),o("tv",()=>{let c=Rs(7615265,"z",.3);t(c,3.044,.323,1.194,.432,.035,2.23,.006),t(Ni,3.087,.173,1.372,.342,.289,1.834,.008),t(c,3.034,.36,1.028,.401,.04,1.824,.005);for(let f of[.122,2.271,.485])t(c,3.05,.179,f,.408,.269,.045,.003);for(let f of[.771,1.362,1.956])t(c,2.882,.169,f,.04,.268,.576,.005),t(4923672,2.86,.278,f,.004,.012,.17,.002),t(4791830,2.88,.027,f,.041,.048,.549,.002);for(let f=0;f<5;f++)t([13814202,12038813,15394787,16050393,10498082][f],3.04,.029+.047*f,.273,.273,.046,.228,.001);let a=.009,h=1.125,u=(f,d,m)=>[3.049+We(a)*f+ve(a)*m,d,h+We(a)*m-ve(a)*f];t(kn,...u(.003,.763,0),.034,.693,1.236,.008,a),t(1513238,...u(.034,.629,0),.061,.411,1.059,.019,a),l({kind:"glass",color:1185824,mirror:"screen",rough:.119},...u(-.015,.766,0),1.219,.674,-Qc+a);for(let f of[-1,1])for(let d of[-1,1])s(kn,u(0,.429,.453*f),u(d*.119,.384,.516*f),.009,8);t(9013636,...u(-.018,.421,0),.004,.006,.045,0,a),t({color:7584652,emit:.42},...u(-.018,.423,-.532),.004,.003,.004),t(12418119,2.99,.407,.35,.226,.048,.286,.004);for(let f=0;f<7;f++)t(13258295,2.999,.435+.004*f,.31-f*.007,.091,.016,.26,.004,0).rotation.x=-.083*f;t(ro,3.046,.398,1.753,.14,.035,.268,.008),t(kn,3.048,.424,1.756,.13,.025,.214,.004),t(kn,3.067,.368,2.046,.205,.049,.238,.008);for(let f=0;f<4;f++){let d=1.952+f*.061;s(kn,[3.147,.379,d],[3.113+f%2*.04,.589,d+(f-1.4)*.017],.007)}r(kn,[[3.05,.41,1.3],[3.173,.368,1.31],[3.261,.291,1.56],[3.224,.296,1.88],[3.09,.361,2]],.0048),e(5479846,2.921,.348,2.025,.055,.055,.007),e(kn,2.921,.352,2.025,.01,.011,.003);for(let[f,d,m,_]of[[2.921,1.854,.021,.075],[2.899,1.8,.013,.046]])e(ro,f,.383+_*.5,d,m,m,_),e(13601417,f,.39+_,d,m,m,.014)}),t(ro,3.156,2.399,.703,.237,.304,.978,.052,0,4),t(12038052,3.047,2.345,.709,.019,.012,.874,.005),t(4604738,3.079,2.279,.7,.089,.033,.849,.014).rotation.z=-.21,t(ro,3.056,2.294,.704,.06,.017,.858,.008).rotation.z=.32,t(10854038,3.036,2.404,.67,.004,.01,.049),t(12564115,3.039,2.442,.326,.004,.074,.054,.001),r(11050896,[[3.21,2.31,.421],[3.238,2.17,.34],[3.243,1.91,.205],[3.248,1.861,.219],[3.249,1.947,.292]],.014,18),r(7893350,[[3.212,2.27,.358],[3.243,1.855,.512],[3.24,1.786,.447],[3.236,1.981,.418],[3.268,2,.326]],.005,21),g3(n),x3(n),_3(n)}function g3(n){let{box:t,rod:e,tube:i}=n;e(12224874,[.11,2.509,.124],[3.154,2.509,.124],.014);for(let s of[-1,1]){let r=s===-1?.467:2.838,o=[15253302,14196272,11971235,11050650,12233120,11378841,12234918];for(let l=0;l<7;l++){let c=(h,u)=>{let f=l+h,d=Math.pow(ve(Math.PI*u),2),m=.044+(1-u)*.004+u*.009-.009*d,_=.039*ve(2*Ca*h+.08*ve(u*2*Ca)+.4*l)*(.66+.34*u);return[r+s*(f*m+.003*ve(u*8+f)),2.491-u*(2.474+.006*ve(f*4)),.119+_+.009*We(u*9.2+l)]};Ui(n,{kind:"cloth",color:o[l],rough:.9},10,24,c,s===1),i(11510420,Array.from({length:12},(h,u)=>c(u/11,.994)),.002,14,4);let[a]=c(.5,0);e(12363142,[a,2.508,.124],[a,2.482,.114],.009,8)}t(Be,r+s*.219,2.51,.053,.023,.025,.149,.006),i(12956066,[[r+s*.267,1.03,.032],[r+s*.189,1.022,.155],[r+s*.092,1.013,.157],[r,1.046,.077]],.009)}}function x3(n){let{rod:t,cyl:e,ball:i,box:s,part:r}=n,o=1.646,l=1.622,c={color:4798507,kind:"metal",metal:.71,rough:.26};r("fanLight",()=>{t(c,[o,2.39,l],[o,2.728,l],.016),e(c,o,2.706,l,.082,.06,.057,32),e(c,o,2.36,l,.111,.134,.086,28),e(9138773,o,2.35,l,.137,.137,.011,32),i(c,o,2.288,l,.208,.135,.208,24,12);for(let a=0;a<4;a++){let h=a*Qc+.432,u=o+We(h)*.114,f=l+ve(h)*.114;t(c,[o,2.294,l],[u,2.236,f],.017),e(c,u,2.235,f,.027,.036,.046,18);let d=new qs([[.043,-.09],[.051,-.035],[.045,-.014],[.028,.017],[.011,.049]].map(_=>new mt(..._)),24);n.shape({kind:"ceramic",color:16118502,rough:.26,double:!0},d,o+We(h)*.132,2.207,l+ve(h)*.132).quaternion.setFromUnitVectors(new N(0,1,0),new N(-We(h)*.42,1,-ve(h)*.42).normalize()),i(14868434,o+We(h)*.141,2.171,l+ve(h)*.141,.06,.082,.06)}for(let a of[-1,1])t(c,[o+.037*a,2.28,l],[o+.037*a,1.872+.033*a,l],.0021,5),i(12226909,o+.037*a,1.866+.033*a,l,.017,.028,.017)}),r("rotor",()=>{for(let a=0;a<5;a++){let h=a*th/5,u=d=>[o+We(h)*d,2.358,l+ve(h)*d];s(Rs(5521455,"x"),...u(.387),.468,.012,.133,.006,-h,2).rotateX(.123),t(c,u(.116),u(.21),.024,10)}})}function _3(n){let{box:t,part:e,cyl:i,rod:s,tube:r,shape:o}=n,l=Rs(7749666,"x",.26),c=Rs(8602409,"y",.37);e("table",()=>{for(let u of[2.259,3.07])for(let f of[3.708,4.207])t(c,u,.343,f,.072,.679,.076,.006),t(11641224,u,.018,f,.074,.034,.078,.004);for(let u of[3.74,4.217])t(l,2.665,.633,u,.863,.111,.059,.003);t(l,2.653,.676,3.962,1.132,.036,.853,.008);for(let u=0;u<2;u++)t(l,2.654,.704,3.744+u*.437,1.266,.028,.435,.008);let a=(u,f,d)=>{let m=(p,g,b)=>[u+We(d)*p+ve(d)*b,g,f+We(d)*b-ve(d)*p],_=(p,g,b,w,v,S,y,x=.004)=>t(p,...m(g,b,w),v,S,y,x,d);for(let p of[-1,1])for(let g of[-1,1])_(c,p*.161,.211,g*.156,.036,.42,.036).rotateX(-g*.047),_(9605515,p*.161,.013,g*.166,.038,.024,.041);_(l,0,.417,0,.39,.045,.391,.017);for(let p of[-1,1])_(c,p*.174,.628,.203,.039,.515,.039).rotateX(.125),_(c,p*.162,.37,.006,.034,.081,.333);for(let p of[.585,.688,.821])if(p<.8)_(l,0,p,.201+(p-.62)*.126,.34,.061,.029,.007);else{let g=new Un;g.moveTo(-.169,-.063),g.lineTo(.169,-.063),g.lineTo(.169,.054),g.quadraticCurveTo(0,.091,-.169,.054),g.closePath();let b=new pi;b.absellipse(0,.008,.046,.019,0,th,!0),g.holes.push(b);let w=new ii(g,{depth:.026,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:2,curveSegments:10}),v=o(l,w,...m(0,p,.211));v.rotation.y=d}};a(2.16,3.975,-Qc),a(2.65,3.687,Ca),a(3.042,4.81,-.15),a(2.543,4.766,-.026),t(4800827,3.061,.464,4.804,.32,.05,.291,.022,-.147),t(5260858,3.061,.491,4.804,.283,.011,.248,.004,-.147),r(2368289,[[2.977,.497,4.826],[2.98,.55,4.859],[3.093,.556,4.878],[3.114,.49,4.858]],.007),t({kind:"wood",color:4466465,grain:"x",rough:.29},2.743,.736,4.16,.381,.027,.234,.006,.04);for(let u=-6;u<=6;u++)t(5779755,2.743+u*.027,.752,4.156,.015,.006,.203,.002,.024);i(11513185,2.819,.783,4.15,.047,.033,.06,20),i(ro,2.819,.817,4.15,.046,.047,.012,20),i(8873542,2.819,.824,4.15,.037,.037,.003,20),t(kn,2.673,.771,4.156,.092,.036,.149,.012),t(14721696,2.533,.726,4.079,.029,.015,.094,.004,.079),r(11773846,[[3.264,.721,3.93],[3.07,.725,3.956],[2.881,.724,3.991],[2.792,.747,4.065]],.0027);for(let u=0;u<3;u++){let f=[1150368,14951977,13108752][u],d=.264+u*.084;t(f,3.048,d,3.74,.298,.038,.272,.016);for(let m of[-1,1])for(let _ of[-1,1]){let p=t(f,3.046+.118*m,d-.141,3.74+.102*_,.057,.248,.056,.012);p.rotation.x=-.083*_,p.rotation.z=.097*m}for(let m of[-1,1])t(f,3.045+.114*m,d-.059,3.74,.041,.097,.206,.014)}})}_n();var{cos:Fi,sin:bn,PI:nr}=Math,oo=nr*2,Oi={kind:"wood",grain:"x",color:11165233,rough:.33},Ra={kind:"wood",grain:"x",color:12285248,rough:.31},i0={photo:"weave.webp",repeat:[4,1],fallback:10379567,kind:"cloth"},v3={photo:"cane.webp",fallback:11169854,kind:"cloth",rough:.45},y3={kind:"stone",color:8409401,rough:.258},ao={kind:"metal",color:6645605,metal:.75,rough:.22},eh={color:15325624,kind:"plastic"};function s0(n){let{box:t,cyl:e,ball:i,rod:s,tube:r,part:o}=n;o("guard",()=>{for(let a of[.247,1.106,1.255])t(a>1.2?Be:ao,1.614,a,-2.401,3.04,.034,.046,.003);for(let a=0;a<=24;a++){let h=.218+a*.1263;if(h>3.1)break;let u=a===7||a===16;t(ao,h,u?.739:.675,-2.394,u?.04:.017,u?1.036:.861,.031,.002),u&&t(ao,h,.253,-2.394,.066,.039,.059,.006)}});for(let a=0;a<4;a++){let h=[.196,1.378,2.256,3.029][a];t([15853010,5662874,11180144,14142899][a],h,.073,-1.998,a===1?.37:.08,.178,.426,.007)}t({kind:"wood",grain:"x",color:9400915},1.6,.158,-2.063,2.998,.028,.628,.003);function l(a,h,u,f,d,m,_){t(_,a,h+.008,u,f-.029,.016,m-.017,.004);for(let p of[-1,1])t(_,a+p*(f/2-.009),h+d/2,u,.013,d,m-.011,.003).rotation.z=-.08*p,t(_,a,h+d/2,u+p*(m/2-.008),f-.009,d,.011,.003).rotation.x=.091*p,t(_,a,h+d,u+p*(m/2-.004),f,.016,.021,.004),t(_,a+p*(f/2-.004),h+d,u,.019,.016,m,.004);t({kind:"stone",color:5061934},a,h+d*.59,u,f-.021,.033,m-.019)}l(.953,.176,-1.928,1.634,.202,.317,{color:13603677,kind:"ceramic"}),l(2.061,.177,-1.976,.47,.118,.29,12104594),l(2.724,.177,-1.976,.484,.116,.291,12169095);for(let[a,h]of[[.441,.616],[1.087,.638],[1.62,.419],[2.455,1.201]])l(a,.176,-2.242,h,.203,.241,14668219);for(let a=0;a<3;a++)l(1.608,.373,-2.26+a*.163,.456,.067,.161,14341573);for(let a=0;a<2;a++){let h=.155+a*.127;e([14868423,1217356][a],h,.469,-2.117,.049,.059,.156,12),e(5810532,h,.563,-2.117,.02,.047,.039),e(15459804,h,.597,-2.117,.017,.02,.031)}l(.44,1.056,-2.255,.448,.078,.191,11517615);for(let a=0;a<19;a++){let h=.221+a*.026;r({kind:"cloth",color:7821100},[[h,1.066,-2.254],[h-.022,.91,-2.258],[h+.037*bn(a),.792,-2.225],[h+.038,.651+.146*Fi(a*4),-2.254]],.0045+Math.abs(.002*bn(a)),9,5)}for(let a of[.235,1.099])s(Be,[a,1.102,-2.39],[.421,1.065,-2.159],.0041);s(ao,[1.14,1.11,-2.35],[1.14,.869,-2.34],.006);for(let a=0;a<12;a++)i({kind:"cloth",color:a%2?5590864:5261642},1.14,.869-a*.034,-2.34,.093+.006*Fi(a),.084,.085,9,5);e(15322776,3.097,1.295,-1.682,.058,.058,2.59,16),r(eh,[[3.097,2.113,-1.682],[3.102,2.289,-1.679],[3.134,2.347,-1.663],[3.247,2.343,-1.632]],.031,15,10),e(11018517,3.096,2.388,-1.682,.071,.068,.073,14),e(9918526,3.096,2.425,-1.682,.061,.067,.011,14);for(let a of[.3,1.17,1.984,2.451])e(15915949,3.097,a,-1.682,.063,.063,.037);for(let[a,h]of[[2.198,-1.063],[2.172,-.582],[1.86,-1.429]]){s(Be,[.041,a,h],[3.244,a,h],.012,12);for(let u of[.045,3.23])s(Be,[u-.012,a,h],[u+.012,a,h],.029,12)}for(let a=0;a<6;a++){let h=2.733+a*.055,u=1.86,f=-1.429;r(ao,[[h,u-.015,f-.027],[h,u+.021,f],[h,u-.014,f+.019],[h,u-.064,f],[h+.052,u-.093,f-.091],[h+.086,u-.102,f-.157],[h-.083,u-.102,f+.155],[h-.052,u-.089,f+.086],[h,u-.062,f]],.0031,20,5)}r(11488049,[[.102,2.177,-1.428],[.141,1.483,-1.439],[.206,.947,-1.399],[.287,.42,-1.418]],.004);for(let a of[1.878,1.49,1.245,.83,.448]){let h=.292-a*.093;i(14267768,h,a,-1.416,.047,.059,.047,10,7),i(13545596,h,a-.067,-1.416,.082,.091,.079,10,7)}function c(a,h,u,f,d,m){let _=(v,S,y)=>[a+v*Fi(d)+y*bn(d),S,h+y*Fi(d)-v*bn(d)],p=(v,S,y=f)=>_(bn(v)*y,S,Fi(v)*y),g=(v,S,y,x=.011)=>r(v,Array.from({length:28},(M,T)=>p(oo*T/28,S,y)),x,42,6,!0);e(m?v3:y3,a,u-.006,h,f,f,.029,40);for(let v=0;v<3;v++)g(v===1?Ra:Oi,u-v*.017,f,.012);for(let v=0;v<4;v++){let S=v*nr/2+.785;r(Oi,[p(S,-.008,f*.99),p(S,.061,f*.91),p(S,.187,f*.823),p(S,u,f*.885)],.016,12,8),m||r(Oi,[p(S,u-.058,.89*f),p(S+.383,u-.144,f*.89),p(S+.913,u-.159,.89*f),p(S+nr*.5,u-.058,.89*f)],.009,10,6)}if(g(Oi,u-.171,f*.824),!m)return;Ui(n,i0,36,5,(v,S)=>p(v*oo,u-.047-.102*S,f*.949-.023*S));for(let v=0;v<6;v++)g(v%2?Ra:Oi,u-.044-v*.022,f*.96-.004*v,.0055);for(let v=0;v<38;v++)s(Oi,p(oo*v/38,u-.155,f*.872),p(oo*(v+1.2)/38,u-.05,f*.964),.0036,5);let b=(v,S=0)=>p(v,u+.334-.0675*(1-Fi(v))+S,f*1.17),w=Array.from({length:33},(v,S)=>b(-2.041+4.082*S/32));r(Oi,w,.021,48,10),r(Ra,w.map(([v,S,y])=>[v,S+.025,y]),.007,48,5);for(let v of[-1,1]){r(Oi,[p(v*1.81,u,.9*f),p(v*1.83,u+.105,f*1.011),b(v*1.82)],.014,12,8),r(Oi,[p(v*.731,u,.95*f),p(v*.79,u+.15,f*1.04),b(v*.99)],.02,10,9),i(Oi,...b(v*2.041),.065,.049,.061);for(let S=0;S<4;S++)i(Ra,...b(v*(1.78+.035*S)),.064,.06,.049,9,6);for(let S of[.628,1.385]){let y=[];for(let x=0;x<36;x++){let M=x/35*oo*1.54,T=.113*(1-.92*x/35);y.push(p(v*(S+T*.86*Fi(M)/f),u+.143+T*bn(M),f*(1.035+.043*bn(M))))}r(Ra,y,.008,30,6)}}Ui(n,i0,15,12,(v,S)=>p((v-.5)*1.04,u+.01+.325*S,f*(1+.172*S)))}c(.298,-1.485,.364,.146,0,!1),o("rattan",()=>{c(.478,-.564,.412,.238,-.035,!0),c(1.047,-.566,.531,.264,0,!1),c(1.652,-.523,.406,.242,.109,!0),t(7030832,1.031,.554,-.423,.203,.029,.094,.005);for(let a=0;a<11;a++)t([8537900,5318936,12226149][a%3],.961+a*.014,.643+.012*bn(a*7),-.416,.009,.162,.082,.003).rotation.z=.09*bn(a*.65);for(let a=0;a<3;a++)r(13933634,[[1.112,.552,-.524],[1.152,.556,-.497+a*.023],[1.192,.572,-.463+a*.034]],.013,12,6);for(let[a,h]of[[.979,-.666],[1.111,-.691],[1.181,-.623]]){for(let u=0;u<6;u++){let f=u*nr/3;i(11882544,a+.012*Fi(f),.541,h+.012*bn(f),.016,.002,.016,7,4)}i(14069098,a,.541,h,.015,.002,.015,7,4)}}),o("washer",()=>{t(3750200,2.957,.04,-.822,.532,.104,.55,.006),t(eh,2.957,.462,-.822,.57,.793,.571,.02),t(12564642,2.957,.75,-.822,.578,.129,.58,.019),t(8947578,2.957-.28,.551,-.822,.016,.041,.143,.006),t(11255746,2.957,.86,-.822,.515,.044,.514,.018);let u={kind:"cloth",photo:"satin.webp",fallback:11914705,color:16121855,rough:.39};Ui(n,u,20,26,(S,y)=>[2.957+(S-.5)*.607,.889+.005*bn(S*12+y*9),-.822+(y-.5)*.606]);for(let S of[0,1])Ui(n,u,37,24,(y,x)=>{let M=.021*bn(y*26+x*2)+.016*Fi(y*13-x*4),T=(y-.5)*(.61+.098*x),E=.298+x*.04+M*(.138+x),R=.885-(S?.379:.602)*x-.107*x*bn(y*6+2)+x*.03*bn(18*y+x);return S?[2.957+T,R,-.822+E]:[2.957-E,R,-.822+T]},S===0);let f={kind:"plastic",color:15262677,rough:.35},d={kind:"cloth",color:7827562,rough:.63},m=new N(3.101,.902,-.808),_=new N(.276,0,.961),p=new N(0,1,0),g=new N(-.961,0,.276),b=(S,y,x)=>m.clone().addScaledVector(_,S).addScaledVector(p,y).addScaledVector(g,x).toArray(),w=(S,y,x,M,T)=>{let E=new pi;E.absellipse(y,x,M,T,0,oo,!0),S.holes.push(E)};for(let S of[!1,!0]){let y=S?d:f,x=S?.009:.007,M=(L,z)=>{let U=new ii(L,{depth:x,curveSegments:9,bevelEnabled:!0,bevelSegments:2,bevelSize:.0018,bevelThickness:.0018}),G=U.attributes.position;for(let W=0;W<G.count;W++){let Y=G.getX(W),Q=G.getY(W),ct=G.getZ(W)+(S?.016:0),It=z?b(Y,Q,ct+.29*Y*Y+.005*((Q-.232)/.124)**2):b(Y,ct+.35*Y*Y+.006*((Q+.211)/.145)**2,-Q);G.setXYZ(W,...It)}U.computeVertexNormals(),n.shape(y,U)},T=new Un,E=S?.171:.18,R=S?.284:.297,D=S?.114:.105;T.moveTo(-E+.026,D),T.quadraticCurveTo(0,D+.019,E-.027,D),T.quadraticCurveTo(E+.01,D+.022,E,.212),T.quadraticCurveTo(E,.299,.068,R),S?(T.bezierCurveTo(.046,R,.045,.241,.012,.236),T.bezierCurveTo(-.026,.222,-.036,R,-.058,R)):T.quadraticCurveTo(0,R+.009,-.068,R),T.quadraticCurveTo(-E,.297,-E,.218),T.quadraticCurveTo(-E-.01,D+.04,-E+.026,D),w(T,0,.164,.012,.029),M(T,!0);let V=new Un,P=S?.302:.312;V.moveTo(-E+.025,-.062),V.quadraticCurveTo(0,-.024,E-.025,-.062),V.bezierCurveTo(E,-.114,E+.012,-.19,E-.005,-.243),V.bezierCurveTo(E-.035,-P-.034,.059,-P,0,-P+.012),V.bezierCurveTo(-.082,-P,-E+.01,-P-.032,-E+.003,-.232),V.quadraticCurveTo(-E-.009,-.145,-E+.025,-.062);for(let L of[-1,0,1])w(V,L*.098,-.218,.02,L?.019:.034);M(V,!1)}let v=(S,y)=>b(S,.106-.098*bn(y*nr*.5),.016+.29*S*S+.069*(1-Fi(nr*y*.5)));Ui(n,f,25,12,(S,y)=>v((S-.5)*(.299-.047*bn(nr*y)),y));for(let S of[-1,1])for(let y=0;y<4;y++){let x=S*(.041+y*.019),M=Array.from({length:9},(T,E)=>v(x,.04+E*.1));r(f,M,.005,10,6)}}),s(eh,[3.103,.061,-1.278],[3.137,1.216,-1.302],.016),s(15516447,[3.137,1.18,-1.302],[3.137,1.292,-1.302],.017),s(ao,[3.249,1.219,-1.082],[3.23,1.219,-1.082],.043,16),s(Be,[3.232,1.219,-1.082],[3.139,1.219,-1.082],.018),e(Be,3.148,1.201,-1.082,.023,.019,.071,14),e(eh,3.148,1.156,-1.082,.019,.017,.024,14),e(Be,3.195,1.24,-1.082,.012,.015,.041),t(15591902,3.184,1.264,-1.082,.081,.017,.024,.006)}_n();function r0(n){let{box:t,cyl:e,rod:i,tube:s,ball:r,part:o,shape:l,plane:c}=n,a=Math.PI,h={kind:"ceramic",color:16053486,rough:.21},u={kind:"plastic",color:16052712,rough:.38},f={kind:"paper",color:16184040},d={kind:"cloth",color:16250350,rough:.77,double:!0},m={kind:"plastic",color:15174553,rough:.37},_={kind:"plastic",color:6726847,rough:.32},p={kind:"plastic",color:5087131,rough:.37},g={kind:"plastic",color:8569530,rough:.38},b={kind:"rubber",color:2696486},w={kind:"plastic",color:2367779,rough:.22},v={kind:"glass",color:1251099,rough:.12,metal:.15},S={kind:"metal",color:5986648,rough:.29,metal:.55},y={kind:"metal",color:15133677,rough:.135,metal:.86},x={kind:"metal",color:12040636,rough:.34,metal:.61},M={kind:"metal",color:12105906,rough:.27,metal:.47},T={kind:"glass",color:14477800,rough:.12,opacity:.34,double:!0},E={kind:"wood",color:13606509,grain:"y",rough:.41},R={kind:"wood",color:12419909,grain:"x",rough:.43},D={kind:"plastic",color:12919857,rough:.32},V=(Et,X=.44)=>({photo:"util-"+Et+".webp",kind:"paper",rough:X,fallback:"hide"});function P(Et,X,q,F,H,J=24){let xt=H.map(([$,lt])=>new mt($,lt));return l(Et,new qs(xt,J),X,q,F)}function L(Et,X,q,F,H,J=5){let xt=[],$=[],lt=[],ht=4*(J+1);for(let B=0;B<H.length;B++){let[me,Kt,ye,bt,Pe=0,Gt=0]=H[B],Wt=Math.min(bt,Kt*.499,ye*.499);for(let I=0;I<4;I++)for(let A=0;A<=J;A++){let Z=(I+A/J)*a/2,ut=(I===1||I===2?-1:1)*(Kt/2-Wt)+Wt*Math.cos(Z),at=(I>=2?-1:1)*(ye/2-Wt)+Wt*Math.sin(Z);xt.push(ut+Gt,me,at+Pe);let dt=I*(J+1)+A;if($.push(dt/ht,B/(H.length-1)),B>0){let _t=(B-1)*ht+dt,it=(B-1)*ht+(dt+1)%ht;lt.push(_t,_t+ht,it,it,_t+ht,it+ht)}}}let Bt=new Te;return Bt.setAttribute("position",new Qt(xt,3)),Bt.setAttribute("uv",new Qt($,2)),Bt.setIndex(lt),Bt.computeVertexNormals(),l(Et,Bt,X,q,F)}function z(Et,X,q,F){let H=[],J=[],xt=[];for(let lt=0;lt<=q;lt++)for(let ht=0;ht<=X;ht++){let Bt=ht/X,B=lt/q;H.push(...F(Bt,B)),J.push(Bt,1-B);let me=lt*(X+1)+ht;ht<X&&lt<q&&xt.push(me,me+X+1,me+1,me+1,me+X+1,me+X+2)}let $=new Te;$.setAttribute("position",new Qt(H,3)),$.setAttribute("uv",new Qt(J,2)),$.setIndex(xt),$.computeVertexNormals(),l({...Et,double:!0},$)}function U(Et,X,q,F=0){t(u,Et,X,q,.082,.083,.013,.004,F);let H=Math.sin(F),J=Math.cos(F);for(let xt of[-1,1])for(let $ of[-1,1]){let lt=t(b,Et+.007*H+.013*$*J,X+.016*xt,q+.007*J-.013*$*H,.004,.012,.001,0,F);xt===-1&&(lt.rotation.order="YXZ",lt.rotation.z=.43*$)}}function G(){let Et={kind:"metal",color:13221806,metal:.34,rough:.34},X={kind:"metal",color:9867138,metal:.46,rough:.32},q=2.98,F=5.6;t(b,q,.023,F,.51,.04,.475,.006),t(Et,q+.03,.812,F,.52,1.554,.516,.016,0,2),t(X,q+.027,1.59,F,.524,.011,.511,.004),t(b,2.718,.813,F,.018,1.525,.497);for(let[H,J]of[[.047,.511],[.526,.797],[.812,1.584]])t(Et,2.705,(H+J)/2,F,.035,J-H,.52,.008,0,2),H>.1&&t(X,2.686,H+.008,F,.004,.009,.499,.0015),J<1&&t(S,2.696,J-.003,F,.012,.006,.49,.002);t(f,2.687,1.499,5.783,.001,.148,.069),t(3241894,2.6863,1.564,5.783,7e-4,.017,.069);for(let H=0;H<5;H++)t([5411438,7712112,15320146,13928770,14047308][H],2.686,1.547-.007*H,5.759+.0012*H,8e-4,.006,.012+.0024*H),t(7698808,2.686,1.503-.009*H,5.783,8e-4,.002,.057);t(4680322,2.686,1.451,5.783,8e-4,.005,.063),t(5465456,2.686,1.533,5.798,8e-4,.026,.026),c(V("energy"),2.6845,1.499,5.783,.069,.148,-a/2),t(w,3.052,1.669,5.59,.316,.143,.377,.012),t(v,2.89,1.665,5.554,.012,.115,.286,.005),t({kind:"glass",color:4277314,rough:.18,metal:.21},2.882,1.655,5.553,.005,.073,.264,.003),c(V("oven",.2),2.879,1.655,5.553,.261,.071,-a/2),t(S,2.896,1.668,5.739,.009,.116,.063,.003);for(let H of[1.644,1.698])i(x,[2.879,H,5.739],[2.89,H,5.739],.021,16),i(w,[2.873,H,5.739],[2.878,H,5.739],.018,16);t(b,2.874,1.714,5.554,.022,.014,.211,.005),t(u,3.094,1.773,5.675,.185,.068,.174,.013),t(16514297,3.094,1.808,5.675,.19,.011,.179,.005),t(14258755,3,1.768,5.707,.002,.035,.032);for(let[H,J,xt]of[[5.48,.147,f],[5.611,.097,3495826],[5.688,.05,15649877],[5.762,.075,11385003]])t(xt,2.789,1.607,H,.135,.024,J,.008,.04)}function W(){let Et={kind:"plastic",color:12966613,rough:.16,opacity:.5,double:!0};for(let X of[2.132,2.365]){let F=[[0,.003],[.092,.003],[.105,.013],[.11,.031],[.11,.055]];for(let H=0;H<8;H++){let J=.056+.027*H;F.push([.108,J],[.111,J+.008],[.111,J+.022])}F.push([.107,.279],[.095,.3],[.059,.322],[.029,.328],[.029,.345]),P(Et,X,0,5.432,F,20),e({kind:"glass",color:13030601,opacity:.34},X,.105,5.432,.102,.099,.181,20),e(f,X,.151,5.432,.113,.113,.084,24,!0),e(D,X,.163,5.432,.1138,.1138,.051,24,!0),e(D,X,.342,5.432,.034,.034,.026,16),e(D,X,.324,5.432,.037,.037,.006,16),s(D,[[X-.029,.326,5.432],[X-.061,.342,5.432-.012],[X-.059,.395,5.432-.014],[X+.046,.395,5.432-.014],[X+.061,.345,5.432-.012],[X+.03,.327,5.432]],.007,16,6)}}function Y(){let Et={kind:"wood",color:8667686,grain:"y",rough:.29},X={kind:"metal",color:10590340,rough:.33,metal:.5},q={kind:"stone",color:15722967,rough:.26};t(X,3.016,.044,6.895,.527,.086,1.867),t(X,2.306,.044,7.536,.832,.086,.578),t(5057309,3.026,.326,6.898,.526,.494,1.862),t(5057309,2.774,.644,6.898,.024,.146,1.862),t(5057309,2.34,.399,7.531,.866,.64,.6),t(Et,2.995,.4,5.971,.54,.634,.022,.0015);for(let[H,J]of[[5.961,6.379],[6.382,6.808],[6.811,7.217]]){let xt=(H+J)/2;t(Et,2.742,.394,xt,.038,.62,J-H,.002),t(X,2.732,.713,xt,.032,.02,J-H-.003,.002),t(M,2.715,.711,xt,.004,.004,J-H-.008)}for(let H of[2.118,2.52]){t(Et,H,.394,7.218,.399,.62,.03,.002),t(X,H,.713,7.215,.398,.02,.032,.002);for(let J of[.213,.575])i(x,[H,J,7.19],[H,J,7.206],.021,20),i(6442296,[H,J,7.189],[H,J,7.19],.0155,16)}let F=(H,J,xt,$)=>t(q,(H+J)/2,.747,(xt+$)/2,J-H,.046,$-xt);F(2.69,2.792,5.96,7.83),F(3.146,3.292,5.96,7.83),F(2.792,3.146,5.96,6.063),F(2.792,3.146,6.63,7.83),F(1.89,2.69,7.18,7.83),t(q,3.277,.79,6.898,.028,.044,1.87,.005),t(q,2.588,.79,7.816,1.39,.044,.026,.005),t(q,1.903,.79,7.623,.026,.044,.385,.005),t(Et,1.921,.399,7.526,.032,.643,.579,.002),t(9577515,2.943,.368,5.922,.354,.704,.018,.008),t(R,2.965,.538,5.9,.292,.587,.025,.011),t(m,2.976,.731,5.943,.318,.304,.013,.006),t(u,2.768,.132,5.911,.086,.234,.046,.013).rotation.z=-.11}function Q(){L({kind:"metal",color:12041666,rough:.28,metal:.69},2.969,0,6.346,[[.77,.418,.628,.01],[.775,.419,.628,.01],[.777,.405,.612,.012],[.777,.37,.574,.022],[.773,.36,.561,.032],[.755,.346,.545,.046],[.618,.327,.525,.063],[.599,.3,.487,.064],[.594,.263,.459,.068],[.593,.09,.09,.044],[.593,.003,.003,.001]],7),e(x,2.969,.596,6.346,.044,.043,.004,24),e(S,2.969,.599,6.346,.037,.037,.003,24),e(y,2.969,.601,6.346,.024,.022,.003,20),e(y,3.191,.795,6.502,.023,.028,.048,16),s(y,[[3.191,.801,6.502],[3.191,1,6.502],[3.183,1.036,6.502],[3.145,1.062,6.502],[3.057,1.062,6.502],[3.02,1.035,6.502],[3.02,.994,6.502]],.012,22,12),e(x,3.02,.994,6.502,.014,.014,.026,16),i(y,[3.193,.803,6.5],[3.19,.803,6.56],.014),i(y,[3.19,.801,6.559],[3.178,.875,6.56],.005),z(d,18,15,(F,H)=>{let J=(H-.5)*2;return[3.003+.173*F+.007*Math.sin(8*H+15*F),1.085-.115*J*J+.006*Math.sin(20*F+J*4),6.503+.037*Math.tanh(3*J)+.012*Math.sin(23*F-2*J)]}),r({kind:"metal",color:10006441,metal:.36,rough:.63},3.134,.78,6.561,.078,.083,.084),s(5681036,[[3.132,.801,6.566],[3.157,.839,6.562],[3.187,.824,6.552]],.003,8,6),i(S,[3.047,.686,6.598],[3.047,.686,6.622],.027,16),t(9094471,3.047,.672,6.589,.059,.043,.015,.006),r({kind:"cloth",color:12682374},2.969,.613,6.229,.076,.038,.101),t(14300549,3.246,1.074,6.283,.089,.125,.143,.007),t(15751335,3.242,1.134,6.283,.096,.012,.149,.004),t(7283541,3.24,1.141,6.283,.075,.002,.129);for(let F=0;F<4;F++)for(let H=0;H<5;H++)t(8135244,3.201,1.043+.017*H,6.289+.016*F,.003,.007,.012);c(V("basket",.34),3.1985,1.071,6.283,.137,.112,-a/2);for(let F=0;F<7;F++){let H=6.23+F%4*.012;i(F%2?R:7356715,[3.242,1.137,H],[3.214+F*.007,1.22+.013*(F%3),H-.017+F*.006],.004,7)}i(x,[3.233,1.135,6.33],[3.224,1.238,6.331],.01),i(E,[3.257,1.134,6.286],[3.258,1.224,6.284],.008),r(u,3.23,1.163,6.272,.012,.068,.058);for(let[F,H]of[[6.115,1.01],[6.436,1.255],[6.645,1.166],[6.731,1.18]])t(F===6.115?x:u,3.288,H,F,.012,.039,.04,.004),s(x,[[3.282,H,F],[3.259,H-.019,F],[3.249,H-.007,F]],.003,7,6);U(3.287,1.012,5.991,-a/2),t(R,3.249,.868,6.375,.018,.197,.151,.008).rotation.z=-.078,t({kind:"plastic",color:13869368,rough:.19},3.209,.862,6.427,.059,.181,.081,.023,0,2),e(16768877,3.21,.964,6.427,.014,.018,.032),t(16047520,3.178,.868,6.427,.002,.111,.057),r(13193789,3.176,.899,6.427,.002,.036,.045,12,6),t(8754504,3.173,.848,6.427,.003,.008,.041),c(V("soap"),3.17,.868,6.427,.057,.111,-a/2),e(T,3.149,.819,6.21,.034,.04,.093,20,!0),e(T,3.149,.868,6.21,.034,.034,.004,20),s(T,[[3.15,.843,6.241],[3.15,.836,6.272],[3.15,.795,6.267],[3.15,.79,6.242]],.005,12,8),z({kind:"cloth",color:7774612},16,10,(F,H)=>[3.057+F*.166,.79+.006*Math.sin(18*F-4*H)-.035*H**8,5.988+.107*H+.006*Math.cos(12*F)])}function ct(){t(v,2.318,.778,7.49,.718,.016,.423,.007);for(let $ of[2.318-.182,2.318+.182]){e(x,$,.795,7.49,.12,.123,.012,24),e(w,$,.801,7.49,.11,.112,.008,24),e(S,$,.81,7.49,.059,.059,.017,22),e(b,$,.823,7.49,.051,.051,.012,22);for(let lt=0;lt<4;lt++){let ht=lt*a/2;t(w,$+.093*Math.cos(ht),.824,7.49+.093*Math.sin(ht),.07,.053,.009,.003,-ht)}}for(let $ of[2.318-.046,2.318+.046])e(b,$,.795,7.328,.021,.023,.022),e(x,$,.809,7.328,.019,.02,.012),t(S,$,.816,7.319,.002,.001,.014);let q=2.318+.182;P(S,q,.844,7.49,[[0,0],[.065,0],[.1,.019],[.127,.047],[.144,.084],[.143,.09],[0,.09]],32),P(y,q,.932,7.49,[[0,0],[.144,0],[.146,.005],[.141,.013],[.125,.025],[.086,.045],[.046,.052],[.026,.052],[0,.053]],36),P(w,q,.984,7.49,[[.026,0],[.018,.006],[.015,.02],[.03,.036],[.031,.041],[0,.043]],20),i(x,[q,.908,7.49-.126],[q+.013,.923,7.49-.169],.015,12),t(w,q+.034,.938,7.49-.214,.043,.035,.131,.014,-.21).rotation.x=.18,s(w,[[q-.043,.905,7.49+.128],[q-.034,.92,7.49+.163],[q+.035,.92,7.49+.163],[q+.043,.905,7.49+.128]],.008,10,8);let F=2.318-.182,H={kind:"metal",color:10059378,rough:.32,metal:.51};t(f,F,.855,7.49,.33,.011,.324,.002,.052),P(w,F,.861,7.49,[[0,0],[.096,0],[.114,.013],[.128,.032],[.131,.059],[.128,.173],[.136,.205],[.136,.221],[.115,.233],[0,.235]],32),P(H,F,.861,7.49,[[.127,.044],[.134,.054],[.134,.17],[.132,.186]],32),e(S,F,1.052,7.49,.136,.135,.01,32),e(y,F,1.092,7.49,.126,.133,.009,32),P(w,F,1.094,7.49,[[.111,0],[.118,.018],[.116,.057],[.109,.073],[.085,.078],[0,.079]],32),P(b,F,1.171,7.49,[[.021,0],[.015,.012],[.028,.019],[.029,.03],[0,.03]],18);for(let $ of[-1,1])t(b,F+.14*$,1.053,7.49,.063,.022,.106,.01),t(S,F+.158*$,1.065,7.49,.024,.005,.064,.002);let J=($,lt,ht,Bt,B,me=0)=>{let Kt=lt/.136;t($,F+.136*Math.sin(Kt),ht,7.49-(.136+me)*Math.cos(Kt),Bt,B,.003,.001,-Kt)};for(let $=-7;$<=7;$++)J(v,$*.013,.98,.0135,.086);J(D,.058,1.001,.023,.015,.002);for(let $=-3;$<=3;$++){J(12104620,$*.021,.994,.012,.002,.002);for(let lt=0;lt<3;lt++)J($===0?14857591:10986399,$*.021,.976-lt*.011,.009,.003,.002)}let xt=new ts(.141,.141,.087,24,1,!0,a-.732,1.464);l(V("cooker",.22),xt,F,.98,7.49),s(b,[[F+.115,.929,7.49+.072],[F+.165,.873,7.49+.151],[F+.19,.789,7.49+.135],[F+.204,.788,7.49+.052]],.004,14,6),t(w,F+.204,.795,7.49+.049,.019,.018,.029,.004)}function It(){let Et={kind:"metal",color:10791343,metal:.52,rough:.33},X=2.318;t(Et,X,1.891,7.681,.325,.694,.292,.006),t(Et,X,1.505,7.588,.864,.071,.459,.003),L(S,X,0,7.593,[[1.405,.036,.025,.011],[1.436,.173,.139,.019],[1.469,.704,.385,.025],[1.47,.728,.386,.024]]);for(let q=-16;q<=16;q++){let F=q*.018;i(7369333,[X+F,1.469,7.407],[X+F*.21,1.435,7.522],.0025,6)}e(T,X,1.406,7.592,.061,.033,.041,18),t(v,X,1.505,7.357,.349,.041,.004,.001);for(let q=-2;q<=2;q++)i(y,[X+.019*q,1.505,7.345],[X+.019*q,1.505,7.357],.007,12);t(S,X,1.687,7.534,.043,.008,.002);for(let q of[0,1])e(D,2.615+q*.046,1.554,7.487,.017,.02,.027,12);e(3510465,2.098,1.549,7.445,.04,.04,.016,18),U(2.065,1.989,7.815,a),s(b,[[2.157,1.742,7.692],[2.095,1.78,7.662],[2.071,1.94,7.759],[2.07,1.984,7.796]],.005,14,6),t(u,2.917,1.15,7.806,.064,.169,.032,.006);for(let q=0;q<3;q++){t(13882573,2.917,1.2-.051*q,7.788,.042,.042,.003,.001);for(let F of[-1,1])t(S,2.917+F*.008,1.2-.051*q,7.785,.003,.009,.003)}s(u,[[2.917,1.071,7.809],[2.937,.888,7.803],[3.015,.783,7.781],[3.226,.775,7.717],[3.244,.776,6.692],[3.266,.779,6.587]],.004,19,6)}function et(Et,X,q,F){t({kind:"tilewall",color:16776435,rough:.28},(Et+q)/2,1.12,(X+F)/2,q-Et,2.24,F-X,.001)}function yt(){et(1.39,7.54,1.884,7.84),t(R,1.626,1.305,7.51,.349,.088,.041,.013),t(x,1.624,1.301,7.485,.208,.078,.025,.004);for(let F=0;F<7;F++)t(y,1.669,1.271+F*.01,7.469,.077,.003,.005);t(R,1.632,1.058,7.499,.318,.205,.025,.011),t(M,1.627,1.009,7.476,.196,.088,.022,.005);for(let F of[1.559,1.697])s(y,[[F,1.039,7.469],[F,.986,7.439],[F,.986,7.406],[F,1.012,7.407]],.006,10,8);i(y,[1.473,.822,7.467],[1.724,.822,7.467],.006),z(d,19,11,(F,H)=>[1.456+.258*F,.841-.162*H*H+.015*Math.sin(16*F-3*H),7.504-.071*Math.tanh(5*H)+.015*Math.sin(23*F-3*H)]),P({kind:"plastic",color:10007713,rough:.36},1.573,0,7.416,[[0,.004],[.084,.004],[.094,.014],[.112,.291],[.117,.31],[.115,.325],[.094,.34],[0,.342]],20);for(let F of[.188,.277,.312])e(12243128,1.573,F,7.416,.118,.118,.007,20,!0);r(12766908,1.573,.344,7.416,.15,.057,.13,14,6),s(u,[[1.459,.28,7.416],[1.448,.227,7.36],[1.574,.177,7.28],[1.69,.221,7.337],[1.688,.277,7.416]],.005,14,6);let X={kind:"paper",color:10187342,rough:.82},q={kind:"plastic",color:10052417,rough:.31};t(X,1.589,.105,6.827,.369,.209,.684,.006),t(q,1.589,.21,6.827,.053,.002,.677);for(let F of[6.574,7.077])t(f,1.589,.212,F,.372,.003,.014),t(f,1.775,.106,F,.003,.211,.014);t(X,1.484,.26,6.793,.142,.098,.443,.004),t(q,1.485,.31,6.798,.044,.002,.441);for(let F of[6.672,6.864]){t(f,1.492,.312,F,.091,.002,.112);for(let H=0;H<6;H++)t(6379339,1.463+H*.005,.3135,F-.013,.001,.001,.064)}t(R,1.699,.234,6.85,.124,.041,.626,.003),t(2631208,1.621,.249,6.897,.093,.074,.147,.011).rotation.z=.35,e(2314304,1.614,.262,6.721,.023,.032,.103,14),e(D,1.614,.334,6.721,.012,.018,.047,12)}function wt(){for(let q of[4.755,5.425])for(let F of[1.819,2.115])e(x,q,.057,F,.018,.018,.101,14),e(b,q,.007,F,.017,.018,.012,14),e(y,q,.091,F,.022,.022,.012,14);t(E,5.09,.384,1.946,.759,.573,.379,.006),t(7820343,5.09,.392,2.143,.746,.574,.024);for(let q of[4.9,5.28])t(E,q,.347,2.16,.377,.506,.026,.003),t(x,q,.605,2.162,.378,.017,.029,.003),t(y,q,.611,2.177,.369,.008,.007,.002),t(S,q,.621,2.151,.368,.016,.006);t(E,5.09,.648,2.16,.759,.047,.027,.003),L(h,5.09,0,1.965,[[.664,.737,.414,.014],[.666,.773,.427,.013],[.676,.794,.443,.012],[.686,.798,.448,.011],[.785,.799,.448,.012],[.796,.796,.445,.013],[.8,.786,.436,.014],[.8,.739,.405,.018],[.8,.607,.293,.022,.024],[.797,.596,.283,.024,.024],[.791,.59,.277,.025,.024],[.702,.512,.214,.025,.022],[.688,.494,.197,.029,.022],[.682,.451,.165,.036,.022],[.677,.052,.052,.026,.022],[.677,.003,.003,.001,.022]],6),e(y,5.09,.68,1.987,.026,.026,.005,24),e(b,5.09,.683,1.987,.021,.021,.002,24),e(S,5.09,.6845,1.987,.015,.015,.003,20),i(y,[5.09,.755,1.85],[5.09,.755,1.871],.014,18),i(b,[5.09,.755,1.87],[5.09,.755,1.872],.01,18),P(y,5.09,.8,1.794,[[.026,0],[.025,.006],[.021,.011],[.021,.117],[.019,.122],[.018,.123],[.018,.128],[.016,.132],[0,.132]],24),s(y,[[5.09,.892,1.794],[5.09,.899,1.827],[5.09,.899,1.889],[5.09,.887,1.929]],.014,11,12),e(x,5.09,.88,1.929,.014,.014,.015),e(S,5.09,.871,1.929,.01,.009,.003),t(y,5.09,.935,1.817,.034,.014,.075,.006).rotation.x=-.115,r(h,5.09+.062,.84,1.785,.066,.087,.04).rotation.z=.56,t(E,5.09,1.385,1.758,.756,.715,.029,.002),c({kind:"glass",color:15266284,rough:.055,metal:.86,mirror:"bath"},5.09,1.385,1.779,.714,.674),t(E,5.09,1.033,1.802,.777,.017,.124,.003);for(let q of[4.77,5.41])t(y,q,1.016,1.787,.011,.018,.071,.003);P({kind:"plastic",color:15837602,rough:.4},5.386,1.042,1.82,[[0,.001],[.032,.001],[.036,.006],[.036,.078],[.031,.088],[.018,.097],[.014,.099],[.014,.111],[0,.111]],18),e(w,5.386,1.152,1.82,.015,.016,.014,16),e(m,5.386,1.167,1.82,.007,.007,.017,12),t(m,5.378,1.176,1.828,.044,.006,.019,.002,.55),s(b,[[5.4,1.155,1.82],[5.42,1.114,1.847],[5.4,1.092,1.864],[5.375,1.117,1.861],[5.372,1.148,1.823]],.0026,14,6);for(let q=0;q<2;q++)t(7284534,4.789,1.047+.008*q,1.823,.109,.007,.019,.003,q*.21-.14)}function Lt(){L(h,5.9,0,2.091,[[.002,.247,.499,.112,.005],[.009,.255,.503,.119,.005],[.036,.261,.504,.118,.005],[.113,.261,.501,.117,.004],[.148,.27,.507,.124,.007],[.205,.315,.53,.146,.014],[.281,.361,.551,.173,.014],[.349,.374,.551,.179,.014],[.365,.37,.542,.173,.015],[.37,.359,.532,.172,.015],[.37,.02,.022,.009,.014]],8),t(h,5.9,.241,1.865,.308,.451,.199,.038,0,3),L(h,5.9,0,1.846,[[.346,.303,.169,.038],[.398,.335,.181,.033],[.52,.345,.183,.03],[.664,.344,.187,.03],[.678,.336,.183,.029]],6),t(8945265,5.9,.676,1.846,.335,.01,.175,.004),t(h,5.9,.696,1.846,.354,.039,.191,.016,0,3),e(y,5.9,.716,1.843,.027,.027,.005,22),e(x,5.9,.719,1.843,.023,.023,.003,20),t(S,5.9,.721,1.843,.001,.001,.044);for(let X of[5.809,5.991])t(h,X,.391,1.972,.048,.047,.046,.007),i(x,[X-.027,.403,1.976],[X+.027,.403,1.976],.009,12);L(9800312,5.9,0,2.164,[[.368,.345,.436,.16],[.378,.347,.437,.16],[.38,.31,.401,.15]],8),L(h,5.9,0,2.165,[[.374,.34,.426,.146],[.376,.356,.439,.156],[.389,.36,.444,.16],[.398,.359,.445,.16],[.403,.352,.438,.16],[.404,.019,.019,.008]],8),L(h,5.9,0,2.165,[[.402,.345,.423,.156],[.403,.361,.445,.164],[.408,.363,.446,.165],[.426,.36,.443,.165],[.432,.35,.434,.16],[.434,.324,.415,.148],[.436,.021,.021,.01]],9),s(x,[[5.737,.413,1.824],[5.669,.356,1.851],[5.649,.195,1.819],[5.647,.204,1.775]],.007,14,7),i(y,[5.647,.204,1.743],[5.647,.204,1.783],.019,12)}function gt(){let F={kind:"metal",color:16053742,rough:.24,metal:.14},H={kind:"plastic",color:15130056,rough:.5},J={kind:"rubber",color:13684419};P(F,5.869,1.972,1.975,[[0,-.362],[.139,-.362],[.169,-.357],[.189,-.346],[.198,-.332],[.201,-.31],[.202,.31],[.199,.329],[.186,.347],[.156,.36],[0,.362]],40).rotation.z=-a/2;for(let $ of[-1,1])e(J,5.869+.316*$,1.972,1.975,.2015,.2015,.006,36,!0).rotation.z=a/2,e(h,5.869+.358*$,1.972,1.975,.167,.167,.009,36).rotation.z=a/2,t(12763310,5.869+.24*$,1.982,1.773,.087,.123,.054,.007);t(w,5.869+.054,1.806,1.975+.046,.345,.103,.179,.035,0,3).rotation.x=a*.18;let xt=t(v,5.869+.054,1.799,1.975+.1,.287,.07,.042,.016,0,2);xt.rotation.x=a*.2,t(11085356,5.869+.054,1.754,1.975+.101,.259,.005,.019,.002).rotation.x=a*.2;for(let $ of[-1,1]){let lt=5.9239999999999995+.065*$,ht=5.869-.014+.066*$;e(x,lt,1.746,1.968,.015,.015,.046,12),e($===-1?10303537:2976149,lt,1.736,1.968,.017,.017,.008,12);let Bt=1.675-$*.021;s(H,[[lt,1.727,1.968],[lt,Bt+.014,1.968],[lt-.013,Bt,1.945],[ht+.011,Bt,1.833],[ht,Bt-.016,1.814],[ht,1.559,1.813]],.011,16,10),e(H,lt,1.708,1.968,.015,.015,.019,12),e(H,ht,1.588,1.813,.015,.015,.031,12),i(x,[ht,1.559,1.744],[ht,1.559,1.828],.016,12),i(y,[ht,1.559,1.749],[ht,1.559,1.758],.033,16),i(y,[ht,1.559,1.821],[ht,1.559,1.837],.022,16),t(x,ht,1.563,1.844,.044,.011,.014,.005)}t(u,5.423,1.853,1.772,.092,.097,.048,.009),e(u,5.424,1.793,1.78,.015,.013,.038,14),s(u,[[5.424,1.786,1.78],[5.438,1.669,1.799],[5.519,1.597,1.839],[5.66,1.584,1.911],[5.793,1.706,1.951],[5.86,1.757,1.984]],.005,26,8);for(let $ of[5.613,6.004])i(y,[$,1.339,1.745],[$,1.339,1.81],.011,12),i(x,[$,1.339,1.747],[$,1.339,1.754],.025,16),i(y,[$,1.312,1.813],[$,1.376,1.813],.009,12);i(y,[5.564,1.34,1.811],[6.05,1.34,1.811],.009,16),z(d,17,13,($,lt)=>{let ht=2*lt-1;return[5.651+$*.069+.006*Math.sin(ht*3),1.354-(.107+.025*$+.004*Math.sin(18*$))*ht*ht,1.812+.024*Math.tanh(5*ht)+.009*Math.sin($*14+lt)]})}function Nt(){et(6.331,1.74,6.52,2.117);function Et(F,H,J,xt){let $=J-xt/2,lt=J+xt/2;for(let ht of[H,H+.046]){let Bt=[[F,ht,$],[F-.069,ht,$],[F-.104,ht,$+.009],[F-.116,ht,$+.048],[F-.12,ht,J],[F-.116,ht,lt-.048],[F-.104,ht,lt-.009],[F-.07,ht,lt],[F,ht,lt]];s(y,Bt,ht===H?.0035:.005,22,8),i(y,[F,ht,$],[F,ht,lt],.003,8)}for(let ht=-3;ht<=3;ht++){let Bt=J+xt*.132*ht;i(x,[F,H,Bt],[F-.119+Math.abs(ht)**2*.0012,H,Bt],.0023,7)}for(let ht of[-1,1]){let Bt=J+ht*(xt/2-.017);i(x,[F-.106,H,Bt],[F-.106,H+.046,Bt],.003,8),t(y,F-.006,H+.021,Bt,.014,.069,.018,.003)}}Et(6.328,1.48,1.949,.245),Et(6.517,1.488,2.339,.248),Et(6.517,1.153,2.339,.248);for(let[F,H]of[[1.886,x],[2.056,2203582]])t(H,6.316,1.204,F,.031,.098,.064,.009),t(H,6.279,1.2,F,.065,.022,.057,.007);i(x,[6.241,.139,1.822],[6.235,1.229,1.885],.01,12),i(p,[6.241,.931,1.867],[6.238,1.053,1.875],.013,12),i(x,[6.233,.238,2.067],[6.235,1.414,2.053],.009,12),i(g,[6.233,.231,2.067],[6.233,.38,2.065],.014),t(g,6.234,.214,2.047,.066,.052,.249,.009),t(9277310,6.197,.199,2.047,.018,.041,.24,.004),t(p,6.222,.123,1.796,.062,.077,.084,.011);let X={kind:"plastic",color:14366067};s(X,[[6.119,.029,1.825],[6.133,.314,1.855],[6.169,.719,1.899],[6.161,.772,1.911],[6.139,.791,1.923]],.01,14,8),e(X,6.168,.715,1.9,.023,.033,.063,12),e(8606354,6.208,.17,1.877,.016,.025,.313,12);let q={kind:"cloth",color:11460053,rough:.84};s(u,[[6.14,1.292,1.85],[6.213,1.395,1.916],[6.224,1.475,1.932]],.002,12,5);for(let F=0;F<13;F++){let H=F*2.399,J=(F-6)/7,xt=.048*Math.sqrt(1-J*J);r(q,6.163+xt*Math.sin(H),1.29+.059*J,1.85+xt*Math.cos(H),.068,.056,.051,9,5).rotation.set(J,H,.87)}}function ae(){e(8728621,6.379,.036,2.345,.114,.079,.072,20),P(m,6.379,.064,2.345,[[0,0],[.143,0],[.148,.004],[.145,.015],[.137,.02],[.104,.262],[.101,.267],[.091,.269],[0,.269]],26),t(6109241,6.379-.13,.15,2.345,.003,.057,.06,.001).rotation.z=-.136;let q=P(_,6.379+.021,.507,2.345,[[0,0],[.101,0],[.118,.005],[.125,.01],[.155,.074],[.166,.087],[.172,.092],[.174,.101],[.171,.105],[.163,.106],[.158,.1],[.158,.091],[.116,.024],[.105,.018],[0,.018]],32);q.rotation.z=1.31;let F=(H,J,xt,$,lt=.019)=>{let ht=Math.sin(1.31),Bt=Math.cos(1.31);e($,6.379+.021+H*Bt-lt*ht,.507+H*ht+lt*Bt,2.345+J,xt,xt,7e-4,16).rotation.z=1.31};for(let[H,J,xt]of[[.05,-.033,3900341],[-.049,.014,15122496]])F(H,J,.02,xt),F(H+.011,J+.015,.011,xt),F(H+.013,J+.02,.002,3027767,.0197),F(H-.004,J+.001,.01,13360839,.0198);for(let[H,J]of[[.012,.041],[.039,.057],[-.029,-.05]])F(H,J,.006,5872787);c({...V("basin",.33),alpha:!0},6.379+.021-.023*Math.sin(1.31),.507+.023*Math.cos(1.31),2.345-.007,.155,.163,-a/2,1.31-a/2)}function kt(){let q={kind:"plastic",color:4953998,rough:.35},F={kind:"plastic",color:4426371,rough:.33},H=new Un;H.moveTo(-.117,.013),H.lineTo(-.097,.329),H.lineTo(.097,.329),H.lineTo(.117,.013),H.lineTo(.098,.013),H.quadraticCurveTo(.09,.065,.081,.065),H.lineTo(-.081,.065),H.quadraticCurveTo(-.09,.065,-.098,.013);let J=new pi;J.moveTo(-.075,.121),J.lineTo(-.067,.217),J.quadraticCurveTo(-.066,.266,-.018,.267),J.lineTo(.018,.267),J.quadraticCurveTo(.066,.266,.067,.217),J.lineTo(.075,.121),J.quadraticCurveTo(.075,.105,.059,.105),J.lineTo(-.059,.105),J.quadraticCurveTo(-.075,.105,-.075,.121),H.holes.push(J);let xt=new ii(H,{depth:.009,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2,curveSegments:5});xt.translate(0,0,-.0045),xt.rotateX(-.08);for(let $=0;$<4;$++){let lt=$*a/2,ht=l(q,xt.clone(),6.351+.139*Math.sin(lt),0,3.106+.139*Math.cos(lt));ht.rotation.y=lt}for(let $ of[-1,1])for(let lt of[-1,1])t(q,6.351+$*.106,.171,3.106+lt*.106,.049,.331,.049,.018,0,2).rotation.set(-.079*lt,0,.079*$),t(F,6.351+$*.117,.011,3.106+lt*.117,.058,.022,.058,.01,0,2);L(q,6.351,0,3.106,[[.31,.253,.253,.031],[.334,.245,.245,.033],[.347,.235,.235,.039],[.351,.214,.214,.047],[.352,.036,.036,.017],[.35,.028,.028,.013]],6),e(12240816,6.351,.351,3.106,.019,.017,.003,16),e(8987955,6.351,.353,3.106,.014,.014,.003,16)}function Jt(){for(let $ of[-1,1]){let lt=6.021+$*.071;i(y,[lt,1.006,3.277],[lt,1.006,3.298],.034,20),i(x,[lt,1.006,3.21],[lt,1.006,3.28],.015,16),i(y,[lt,1.006,3.24],[lt,1.006,3.267],.019,12)}i(y,[6.021-.098,1.006,3.21],[6.021+.096,1.006,3.21],.022,20),e(y,6.021,1.021,3.21,.026,.032,.074,20),t(y,6.021,1.063,3.182,.036,.012,.103,.006),e(y,6.021-.01,.996,3.139,.017,.016,.024,16),t(y,6.021,.999,3.171,.034,.029,.087,.012);let X=[[6.021,.987,3.182],[6.021,.892,3.19],[6.021-.018,.711,3.18],[6.021-.088,.617,3.183],[6.021-.161,.636,3.198],[6.021-.19,.808,3.206],[6.021-.163,1.318,3.209],[6.021-.115,1.824,3.214],[6.021-.105,1.915,3.203]];s(x,X,.009,39,9);for(let[$,lt,ht]of[[6.021,.965,3.182],[6.021-.105,1.885,3.208]])e(y,$,lt,ht,.014,.012,.038,12);i(y,[6.021-.105,1.913,3.29],[6.021-.105,1.913,3.188],.019,12),i(y,[6.021-.105,1.913,3.299],[6.021-.105,1.913,3.289],.036,18),i(y,[6.021-.105,1.904,3.221],[6.021-.095,2.061,3.031],.015,16);let q=new N(6.021-.093,2.059,3.021),F=new N(-.23,-.835,-.49).normalize(),H=$=>$.quaternion.setFromUnitVectors(new N(0,1,0),F);H(e(y,...q.toArray(),.052,.045,.029,24)),H(e(7896184,...q.clone().addScaledVector(F,.015).toArray(),.045,.045,.003,24));let J=new N().crossVectors(F,new N(1,0,0)).normalize(),xt=new N().crossVectors(F,J);for(let $=0;$<22;$++){let lt=$<8?.019:.035,ht=2*a*($<8?$/8:$/14),Bt=q.clone().addScaledVector(F,.017).addScaledVector(J,lt*Math.sin(ht)).addScaledVector(xt,lt*Math.cos(ht));H(e(u,...Bt.toArray(),.002,.002,.002,6))}t(2502725,5.76,.61,3.289,.06,.055,.02,.006),t(S,5.76,.608,3.254,.024,.025,.058,.006),t(2635079,5.76,.632,3.219,.048,.044,.031,.007),i(y,[6.459,2.17,2.491],[6.459,2.17,3.271],.009);for(let $=0;$<7;$++){let lt=new es(.015,.0026,5,10);l(M,lt,6.459,2.16,2.5+$*.026)}z({kind:"cloth",color:8822180,rough:.78},32,13,($,lt)=>[6.438+.013*Math.sin(11*a*$+.3*lt)-.013*lt*lt,2.151-1.083*lt+.009*Math.sin(10*$)*lt,2.491+$*(.165+.028*lt)+.005*Math.sin(4*lt)]),e(9151574,6.555,1.005,2.564,.031,.03,.058),e(u,6.55,1.038,2.565,.033,.032,.009),r(u,6.544,1.029,2.616,.051,.039,.064,12,7)}o("fridge",G),W(),Y(),Q(),ct(),It(),yt(),wt(),Lt(),gt(),Nt(),ae(),kt(),Jt()}async function o0(){let n=Xp();let slice=performance.now();for(const part of [t0,n0,s0,r0,$p]){part(n);if(performance.now()-slice>6){await hd131.yieldToInput();slice=performance.now()}}for(let t of n.objects)t.updateMatrixWorld();return n}_n();var{min:b3,max:$u,abs:ju}=Math,M3=[[[0,0,-1],[0,1,0],[1,0,0]],[[0,0,1],[0,1,0],[-1,0,0]],[[1,0,0],[0,0,-1],[0,1,0]],[[1,0,0],[0,0,1],[0,-1,0]],[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,1,0],[0,0,-1]]],S3=3;function a0(n){let t=[],e=0,i=0,s=S3,r=a=>{s=(Math.imul(s,16777619)^(a|0))>>>0};for(let a of n.objects){let h=a.geometry,u=h.attributes,f=u.position.count,d=[],m=a.material.userData,_=h.type==="BoxGeometry"||h.type==="RoundedBoxGeometry",p=h.type==="PlaneGeometry",g=_?6:1,b=f/g;r(f);for(let v=0;v<16;v++)r(Math.round(a.matrixWorld.elements[v]*1e4));if((_||p)&&Number.isInteger(b)&&!m.alpha&&!m.emit&&!m.opacity&&!m.mirror){h.computeBoundingBox();let v=h.boundingBox.getSize(new N),S=h.boundingBox.getCenter(new N);for(let y=0;y<g;y++){let[x,M,T]=M3[_?y:4].map(Q=>new N(...Q)),E=ju(v.dot(x)),R=ju(v.dot(M)),D=ju(v.dot(T)),V=S.clone().addScaledVector(T,D*.5).addScaledVector(x,-E*.5).addScaledVector(M,-R*.5),P=x.clone().multiplyScalar(E).applyMatrix3(new qt().setFromMatrix4(a.matrixWorld)),L=M.clone().multiplyScalar(R).applyMatrix3(new qt().setFromMatrix4(a.matrixWorld));V.applyMatrix4(a.matrixWorld);let z=P.clone().cross(L).normalize(),U=P.length(),G=L.length();if(b3(U,G)<.055-1e-6||U*G<.035-1e-6||a.userData.part==="floor"&&z.y<.98||a.userData.part==="ceiling"&&z.y>-.98)continue;let W=a.userData.part==="floor"?1.42:a.userData.part==="wall"?1.04:1,Y={pos:V,U:P,V:L,N:z,w:+(U*W).toFixed(5),h:+(G*W).toFixed(5),id:i++,part:a.userData.part};d[y]=Y,t.push(Y)}}let w=[];for(let v=0;v<g;v++){if(d[v]){r(v+2e3);continue}w[v]=e,e+=b}a.userData.bake={block:b,n:g,charts:d,start:w}}let o=2048,l=3,c=68;for(;c>9;c-=2){for(let f of t)f.nx=$u(3,Math.ceil(f.w*c)),f.ny=$u(3,Math.ceil(f.h*c)),f.dx=f.nx+2*l,f.dy=f.ny+2*l;t.sort((f,d)=>d.dy-f.dy||d.dx-f.dx||f.id-d.id);let a=0,h=0,u=0;for(let f of t)a+f.dx>o&&(a=0,h+=u,u=0),f.x=a+l,f.y=h+l,u=$u(u,f.dy),a+=f.dx;if(h+u<=o)break}r(e),r(c);for(let a of t)r(a.id),r(a.dx),r(a.dy);return{charts:t,side:o,border:l,ppm:c,vertices:e,signature:s}}var w3=`
attribute vec4 paint;
attribute vec4 params;
attribute vec2 atlas;
attribute vec3 gi;
varying vec2 vUv;
varying vec3 W;
varying vec3 N;
varying vec3 localP;
varying vec4 base;
varying vec4 type;
varying vec3 probe;
varying vec2 lightUv;
void main(){
 vUv=uv;
 vec4 p=vec4(position,1.);
 vec3 n=normal;
 #ifdef USE_INSTANCING
  p=instanceMatrix*p;
  n=mat3(instanceMatrix)*n;
 #endif
 vec4 world=modelMatrix*p;
 W=world.xyz;
 localP=position;
 N=mat3(modelMatrix)*n;
 base=paint;
 type=params;
 probe=gi;
 lightUv=atlas;
 gl_Position=projectionMatrix*viewMatrix*world;
}
`,T3=`
precision highp float;
varying vec2 vUv;
varying vec3 W;
varying vec3 N;
varying vec3 localP;
varying vec4 base;
varying vec4 type;
varying vec3 probe;
varying vec2 lightUv;
uniform sampler2D lm;
uniform sampler2D clean;
uniform sampler2D noise;
uniform float edit;
uniform float highlight;
uniform float opacity;
uniform float affinity;
uniform float mark;
uniform float rotorAngle;
uniform float overview;
uniform float sunReady;
uniform sampler2D sunMap;
uniform mat4 sunMatrix;
uniform float moved;
uniform float exposure;
#ifdef CALIBRATED
uniform sampler2D correction;
#endif
uniform int displaced;
uniform vec4 originBox[20];
uniform vec3 displacement[20];
#ifdef PHOTO
uniform sampler2D photo;
#endif
#ifdef MIRROR
uniform sampler2D image;
uniform mat4 reflectMatrix;
#endif
const vec3 roomLuma=vec3(.2126,.7152,.0722);
float luma(vec3 c){return dot(c,roomLuma);}
float grainNoise(vec2 p){return texture2D(noise,p).r-.5;}
vec3 grain(vec3 p,vec3 n,float axis){
 // Local coordinates stay fixed when a piece of furniture moves. A slow
 // irregular warp bends the annual rings. Vary pore width along the fibre.
 vec3 q=axis<.5?p:axis<1.5?p.yzx:p.zxy;
 vec2 t=vec2(q.x,q.y+q.z*.689);
 float wave=grainNoise(t*vec2(.004,.021))+.25*grainNoise(t*vec2(.011,.077));
 t.y+=.012*wave;
 float rings=grainNoise(t*vec2(.013,.135))+.5*grainNoise(t*vec2(.028,.34));
 float pores=grainNoise(t*vec2(.086,1.7))+.35*grainNoise(t*vec2(.156,3.41));
 float band=1.-abs(2.*fract(42.*t.y+.32*rings)-1.);
 band=(band*band-.333)*max(0.,1.-fwidth(t.y)*73.);
 float intensity=.20*rings+.24*pores+.094*band+.11*wave;
 return 1.+intensity*vec3(.84,1.,1.14);
}
float groove(vec2 p,float w){
 vec2 d=abs(fract(p+.5)-.5);
 vec2 f=max(fwidth(p),vec2(.0001));
 vec2 mask=1.-smoothstep(vec2(w)-f*.46,vec2(w)+f*.46,d);
 return max(mask.x*min(1.,w*2./f.x),mask.y*min(1.,w*2./f.y));
}
float portal(vec3 p,vec3 r,float z,vec2 c,vec2 wh,float blur){
 if(r.z>-.0001)return 0.;
 float t=(z-p.z)/r.z;
 if(t<=0.)return 0.;
 vec2 q=abs(p.xy+t*r.xy-c)-wh;
 float b=blur*max(t,.01);
 vec2 mask=1.-smoothstep(vec2(-b),vec2(b),q);
 return mask.x*mask.y;
}
float highlights(vec3 p,vec3 r,float spread){
 if(p.x<3.35&&p.z<5.26)return portal(p,r,-.05,vec2(2.17,1.14),vec2(.63,1.085),spread)+.24*portal(p,r,-.05,vec2(1.1,1.1),vec2(.57,1.05),spread);
 if(p.x>3.35&&p.z<1.7)return portal(p,r,-1.66,vec2(5.06,1.43),vec2(.906,.79),spread);
 if(p.x>3.35&&p.z>3.35)return portal(vec3(p.zy,-p.x),vec3(r.zy,-r.x),-6.65,vec2(4.91,1.42),vec2(.88,.8),spread);
 if(p.x>4.56)return portal(vec3(p.zy,-p.x),vec3(r.zy,-r.x),-6.55,vec2(2.86,1.56),vec2(.366,.58),spread);
 if(p.z>5.27&&p.x>1.36)return portal(vec3(p.zy,-p.x),vec3(r.zy,-r.x),-3.34,vec2(7.16,1.52),vec2(.361,.55),spread);
 return 0.;
}
// Reflections of the recessed or flush ceiling lights on lacquer and tile.
float fixture(vec3 p,vec3 r,float rough){
 vec3 center;
 if(p.x<3.37)center=p.z<5.24?vec3(1.71,2.67,4.295):p.x>1.33?vec3(2.461,2.195,6.417):vec3(.69,2.24,5.79);
 else if(p.z<2.17)center=vec3(5.09,2.67,-.35);
 else if(p.z>3.42)center=vec3(4.97,2.67,4.77);
 else center=p.x>4.57?vec3(5.367,2.19,2.584):vec3(3.808,2.19,2.869);
 vec3 D=center-p;
 float r2=max(.015,dot(D,D));
 float cs=max(0.,dot(r,D)*inversesqrt(r2));
 float lobe=.011/r2+.105*rough*rough+.0008;
 return exp((cs-1.)/lobe)*.094/(.44+rough*rough*r2);
}
float openRoofShadow(vec3 p,vec3 n){
 vec3 q=(sunMatrix*vec4(p+n*.009,1.)).xyz*.5+.5;
 float facing=dot(n,vec3(-.407,.851,-.332));
 if(facing<.03)return .0;
 float z=texture2D(sunMap,q.xy).x;
 float radius=.0016+min(.0056,max(0.,q.z-z)*.228);
 vec3 nLight=mat3(sunMatrix)*n;
 vec2 slope=(14.7*14.7/(34.9*34.9))*nLight.xy/max(.019,-nLight.z);
 vec2 v=vec2(.992,.13);
 float light=0.;
 for(int i=0;i<16;i++){
  vec2 delta=v*radius*sqrt((float(i)+.5)/16.);
  float depth=texture2D(sunMap,q.xy+delta).x;
  light+=step(q.z+dot(delta,slope)-.00048,depth);
  v=mat2(-.73737,.67549,-.67549,-.73737)*v;
 }
 return light*facing/16.;
}
vec3 grade(vec3 c){
 c=max(c,vec3(0.));
 const float start=.50;
 vec3 v=min(c,vec3(start))+max(vec3(0.),.50-.50*exp(-2.*(c-start)));
 return clamp(1.055*pow(v,vec3(1./2.4))-.055,0.,1.);
}
void main(){
 #ifdef STATIC
 if(overview>.5&&W.y>1.09)discard;
 #endif
 vec3 n=normalize(N);
 if(!gl_FrontFacing)n=-n;
 vec3 V=normalize(cameraPosition-W);
 vec3 r=reflect(-V,n);
 float nv=clamp(dot(n,V),0.,1.);
 float fres=pow(1.-nv,4.);
 vec3 c=base.rgb;
 float seam=0.;
 float alpha=opacity;
 float k=type.x,rough=type.y,metal=type.z;
 #ifdef PHOTO
  vec4 p=texture2D(photo,vUv);
  if(p.a<.30)discard;
  c*=p.rgb;
 #endif
 if(k>.5&&k<1.5)c*=grain(localP,n,base.a);
 if(k>1.5&&k<2.5){
  c*=1.+.07*grainNoise(vec2(localP.x+localP.y,localP.z-localP.y)*8.);
 }
 if(k>2.5&&k<5.5){
  vec2 origin=W.x<3.38?vec2(.439,.31):W.z>3.35?vec2(.281,.574):vec2(.34,.56);
  vec2 wet=W.x>3.4?vec2(.214,.289):vec2(.049,.172);
  vec2 unit=k<3.5?(W.xz-origin)/.60:k<4.5?(W.xz-wet)/.30:(W.xz-vec2(.27,.137))/.30;
  float gap=groove(unit,k<3.5?.0022:k>4.5?.0048:.0031);
  seam=k>4.5?gap:0.;
  c*=1.-.45*gap+.041*grainNoise(W.xz*.047)+.027*grainNoise(floor(unit)*.0865);
  rough+=.36*gap;
 }else if(k>5.5&&k<6.5){
  vec2 q=vec2(abs(n.z)>.5?W.x:W.z,W.y);
  c*=W.y<.903?vec3(.85,.727,.56):vec3(.963,.954,.921);
  float gap=groove(q/vec2(.60,.3),.00225);
  c*=1.-.197*gap;
  rough+=.3*gap;
 }else if(k>6.5&&k<7.5){
  c*=1.+.053*grainNoise(vec2(localP.x+localP.y,localP.z-localP.y)*.4);
 }
 // Preserve the original room light everywhere except locally at the edits.
 // The empty bake reveals newly exposed surfaces. The displaced footprint
 // supplies soft contact under the item in its new location.
 float reveal=0.,contact=1.;
 #ifdef STATIC
 if(edit>.5){
  for(int i=0;i<20;i++){
   if(i>=displaced)break;
   vec4 b=originBox[i];
   vec3 shift=displacement[i];
   if(W.y>shift.z+.56)continue;
   vec2 d=max(b.xy-W.xz,W.xz-b.zw);
   float old=1.-smoothstep(.012,.28+.115*shift.z,max(d.x,d.y));
   reveal=max(reveal,old*(1.-smoothstep(shift.z,shift.z+.56,W.y)));
   vec2 q=W.xz-shift.xy;
   vec2 delta=max(b.xy-q,q-b.zw);
   float shadow=1.-smoothstep(-.146,.139,max(delta.x,delta.y));
   float strength=.57*(1.-smoothstep(.03,.30,W.y));
   contact=min(contact,1.-strength*shadow);
  }
 }
 #endif
 vec3 E=probe;
 if(lightUv.x>=0.){
  vec3 a=texture2D(lm,lightUv).rgb;
  #ifdef STATIC
   if(reveal>0.)a=mix(a,texture2D(clean,lightUv).rgb,reveal);
  #endif
  E=pow(max(a,vec3(0.)),vec3(2.5))/.176;
 }
 E*=contact;
 E=mix(E,vec3(luma(E)),.255);
 E=E*vec3(.976,1.,1.033);
 if(moved>0.)E=mix(E,vec3(.50+.12*n.y),.216*moved);
 if(overview>.0){
  vec3 ambient=E/(.76+.49*E);
  float face=.49+.32*n.y-.055*n.x-.11*n.z;
  float light=sunReady>.5?openRoofShadow(W,n):0.;
  E=mix(ambient,vec3(face),.26)*vec3(.71,.72,.75)+vec3(.364,.338,.302)*light;
 }
 if(n.y<-.6&&W.y>2.72&&W.z<3.4&&W.x<3.27){
  vec2 q=W.xz-vec2(1.65,1.87);
  float f=smoothstep(.12,.54,length(q))*(1.-smoothstep(.47,1.,length(q)));
  E*=1.-f*(.055+.026*cos(5.*(atan(q.y,q.x)+rotorAngle)));
 }
 float b=highlights(W,r,rough*.34+.055);
 vec3 refl=vec3(.88,.962,1.12)*b;
 float smoothness=1.-rough;
 vec3 diffuse=c*(.079+E*1.53);
 vec3 apparent=diffuse;
 if(k>1.5&&k<2.5)apparent+=fres*.071*sqrt(c)*(.19+E);
 vec3 spec=refl*(.154+fres*.38)*smoothness*smoothness;
 if(rough<.62&&r.y>-.015)spec+=fixture(W,r,rough)*smoothness*vec3(1.0,.95,.875);
 if(k>.5&&k<1.5){
  float light=highlights(W,r,.48);
  spec+=light*vec3(.022,.027,.035)*smoothness*(.65+fres);
 }
 vec3 chrome=vec3(.16,.17,.17)+vec3(.58,.57,.55)*smoothstep(-.19,.3,r.y)+.125*sin(r.y*9.);
 float sheen=pow(max(0.,.5+.5*dot(n,normalize(vec3(-.32,.70,-.62)))),14.);
 apparent+=spec+.036*fres*E*smoothness+sheen*pow(smoothness,3.)*.063;
 if(W.x<3.35&&W.z<5.27&&W.z>0.&&n.y>.88){
  float band=portal(W,r,-.08,vec2(2.27,1.25),vec2(.52,1.04),.32);
  float core=portal(W,r,-.08,vec2(2.27,1.25),vec2(.52,.99),.15);
  apparent+=vec3(.81,.95,1.25)*(.23*band+.14*core)*smoothness*(k<1.5?1.1:.78);
 }
 if(W.y<.02){
  float living=(1.-smoothstep(3.03,3.61,W.x))*smoothstep(-.04,.13,W.z)*(1.-smoothstep(5.02,5.51,W.z));
  apparent*=1.-.09*living;
 }
 apparent=mix(apparent,chrome*c*(.44+E)+refl*(.265+.35*luma(c)),metal*.88);
 if(type.w>0.)apparent=c*type.w;
 // The wet rooms have smaller openings and much dimmer ceiling bounce.
 float wet=1.-smoothstep(3.30,3.54,W.x);
 float kitchen=wet*smoothstep(5.16,5.35,W.z)*smoothstep(1.31,1.43,W.x);
 float bath=smoothstep(4.57,4.72,W.x)*smoothstep(1.65,1.79,W.z)*(1.-smoothstep(3.29,3.47,W.z));
 float bedrooms=smoothstep(3.32,3.57,W.x);
 float terrace=(1.-smoothstep(-.34,.03,W.z))*wet;
 float gain=1.-.39*kitchen-.38*bath-.15*bedrooms-.19*terrace;
 vec3 outColor=grade(apparent*exposure*mix(gain,1.,overview));
 outColor*=1.-.035*vec3(.78,.93,1.)*(1.-overview);
 outColor=mix(outColor,vec3(luma(outColor)),.037);
 // Sunlit terrace tile can saturate before the dark grout catches up.
 outColor*=1.-.245*seam;
 if(W.x<3.27&&W.z<-2.34&&W.y<1.27&&metal>.45){
  float bright=smoothstep(.23,.57,abs(r.x));
  float sky=smoothstep(.52,.96,abs(n.x));
  outColor=mix(outColor,vec3(.68,.677,.65),.48*sky+.24*bright*(1.-sky));
  // Grazing silver rim along the top and the two lower metal rails.
  float top=max(smoothstep(1.252,1.267,W.y),smoothstep(1.112,1.123,W.y)*(1.-smoothstep(1.123,1.124,W.y)));
  outColor=mix(outColor,vec3(.907,.901,.85),.78*top*(1.-sky));
 }
 #ifdef CALIBRATED
  if(lightUv.x>=0.&&overview<.5){
   vec3 adjustment=(texture2D(correction,lightUv).rgb*255.-128.)/550.;
   outColor+=adjustment*(1.-max(reveal,moved*.46));
  }
 #endif
 #ifdef MIRROR
  vec4 coord=reflectMatrix*vec4(W,1.);
  vec2 st=coord.xy/coord.w*.5+.5;
  if(overview<.5&&coord.w>0.&&all(greaterThan(st,vec2(0.)))&&all(lessThan(st,vec2(1.)))){
   vec3 viewColor=texture2D(image,st).rgb;
   #ifdef SCREEN
   vec2 stepSize=vec2(.0013,.0022);
   viewColor=.36*viewColor+.16*(texture2D(image,st+stepSize).rgb+texture2D(image,st-stepSize).rgb
                     +texture2D(image,st+vec2(stepSize.x,-stepSize.y)).rgb+texture2D(image,st+vec2(-stepSize.x,stepSize.y)).rgb);
   float light=smoothstep(.35,.81,luma(viewColor));
   float daylight=portal(W,r,-.10,vec2(2.30,1.13),vec2(.512,1.131),.036);
   float baseGlow=.127+.237*pow(1.-nv,2.);
   // The reflection is tinted by the unlit LCD. The actual sunlit
   // opening has much greater radiance than the room on the glass.
   float gain=mix(baseGlow+.069*light,.692+.216*light,daylight);
   viewColor=mix(viewColor,vec3(luma(viewColor)),.12);
   viewColor=mix(viewColor,sqrt(max(viewColor,vec3(0.))),daylight*.31);
   outColor=vec3(.061,.071,.099)+viewColor*vec3(.91,.965,1.)*gain;
   #elif defined(GLOSS)
   if(n.y>.95){
    // A tile has a low-contrast, soft reflection that spreads with
    // distance. Break the reflected edge at the grout on each tile.
    float shininess=1.-smoothstep(.305,.57,rough);
    float slope=1.-nv;
    float visibility=clamp(min(min(st.x,1.-st.x),min(st.y,1.-st.y))*29.,0.,1.);
    float lod=2.24+slope*1.26+.18*grainNoise(W.xz*.035);
    vec3 tile=textureLod(image,st,lod).rgb;
    vec3 radiance=tile*(.62+.45*clamp(luma(outColor),.19,1.));
    float strength=(.093+.207*fres+.042*slope)*shininess*visibility;
    outColor=mix(outColor,radiance,strength)+vec3(.013,.013,.012)*shininess*visibility;
   }
   #elif defined(SLIDER)
   // On the terrace the bright side is now behind the viewer. A grazing
   // ray sees the wicker and railing over the darker room through the glass.
   if(!gl_FrontFacing){
    float edge=pow(1.-nv,2.55);
    alpha=.185+.535*edge;
    outColor=mix(vec3(.102,.129,.139),viewColor*vec3(.898,.943,.96),.69+.25*edge);
   }
   #else
   outColor=mix(vec3(.79,.82,.8),viewColor*vec3(.94,.98,.98),.91);
   #endif
  }
 #endif
 if(highlight>0.)outColor=mix(outColor,vec3(.99,.78,.36),highlight*(.12+.62*fres));
 if(mark>.5&&alpha==1.)alpha=affinity;
 gl_FragColor=vec4(outColor,alpha);
}
`,A3={wood:1,cloth:2,floor:3,wetfloor:4,balcony:5,tilewall:6,stone:7},E3={wood:.37,cloth:.75,paint:.93,ceramic:.26,glass:.08,paper:.67,plastic:.36,metal:.27,rubber:.84},C3={x:0,y:1,z:2},R3="photos/";function P3(){let n=new Uint8Array(65536),t=707;for(let i=0;i<n.length;i++)t=Math.imul(t,1664525)+1013904223|0,n[i]=t>>>24;let e=new Qi(n,256,256,Vr);return e.minFilter=Zn,e.magFilter=Ue,e.generateMipmaps=!0,e.wrapS=e.wrapT=Gs,e.needsUpdate=!0,e}function I3(n,t,e,i,s,saveOffsets){let r=n.reduce((_,p)=>_+p.geometry.attributes.position.count,0),o=n.reduce((_,p)=>_+(p.geometry.index??p.geometry.attributes.position).count,0),l=new Te,sources=saveOffsets?new Uint32Array(r):null,c=r>65535?new Uint32Array(o):new Uint16Array(o),a={};for(let[_,p]of Object.entries({position:3,normal:3,uv:2,atlas:2,gi:3,paint:4,params:4}))l.setAttribute(_,new Dn(a[_]=new Float32Array(r*p),p));let h=new N,u=new N,f=new qt,d=0,m=0;for(let _ of n){let p=_.material.userData,g=_.geometry,{position:b,normal:w,uv:v}=g.attributes,{block:S,charts:y,start:x}=_.userData.bake,M=new ue(p.photo&&!s?p.fallback??16777215:p.color??16777215),[T,E]=p.repeat??[1,1];f.getNormalMatrix(_.matrixWorld);for(let R=0;R<b.count;R++){let D=d+R,V=Math.floor(R/S),P=y[V];if(h.fromBufferAttribute(b,R).applyMatrix4(_.matrixWorld),u.fromBufferAttribute(w,R).applyNormalMatrix(f),h.toArray(a.position,3*D),u.toArray(a.normal,3*D),a.uv[2*D]=(v?.getX(R)||0)*T,a.uv[2*D+1]=(v?.getY(R)||0)*E,M.toArray(a.paint,D*4),a.paint[D*4+3]=C3[p.grain]??1,a.params[4*D]=A3[p.kind]??0,a.params[4*D+1]=p.rough??E3[p.kind]??.65,a.params[4*D+2]=p.metal??0,a.params[4*D+3]=p.emit??0,P&&e)h.sub(P.pos),a.atlas[D*2]=(P.x+P.nx*zc.clamp(h.dot(P.U)/P.U.lengthSq(),0,1))/t.side,a.atlas[D*2+1]=(P.y+P.ny*zc.clamp(h.dot(P.V)/P.V.lengthSq(),0,1))/t.side;else{a.atlas[D*2]=-1;let L=(x[V]+R-V*S)*3;if(sources&&!p.alpha)sources[D]=L+4;for(let z=0;z<3;z++){let U=e?Math.pow(e[L+z]/255,2.5)/.176:.46+.16*u.y;p.alpha&&(U=.5+.12*u.y),a.gi[D*3+z]=U}}}if(g.index)for(let R=0;R<g.index.count;R++)c[m++]=d+g.index.array[R];else for(let R=0;R<b.count;R++)c[m++]=d+R;d+=b.count}if(sources)l.hrSources=sources;return l.setIndex(new Dn(c,1)),l.computeBoundingSphere(),l}var De=n=>({value:n});async function Qu(n,t){let e=new ji,i=new sa,s=new Map;e.background=new ue(16054010);let r=async L=>{let z=await i.loadAsync(n.url("assets/light/"+L+".png"));return z.flipY=!1,z.generateMipmaps=!1,z.minFilter=Ue,z},o=Promise.all([r("light"),r("empty"),n.bytes("assets/light/probes.bin").buffer]),l=await o0(),c=a0(l),a=L=>(s.has(L)||s.set(L,i.loadAsync(n.url(R3+L)).then(z=>(z.colorSpace=sn,z.wrapS=z.wrapT=Gs,z.anisotropy=4,z))),s.get(L));if(t){for(let L of l.materials.values())L.userData.photo&&a(L.userData.photo);a("tower.webp"),a("skyline.webp")}let[h,u,f]=await o,d=new Uint32Array(f,0,1)[0],m=d===c.signature?new Uint8Array(f,4):null;m||console.warn("Light atlas stale",d,c.signature);let _=new Map,p=[],g=new Map,b=Array.from({length:20},()=>new de),w=Array.from({length:20},()=>new N),v={mark:De(0),rotorAngle:De(0),lm:De(h),clean:De(u),noise:De(P3()),overview:De(0),sunMap:De(null),sunReady:De(0),sunMatrix:De(new jt),edit:De(0),exposure:De(1.32),originBox:De(b),displacement:De(w),displaced:De(0)},S=[];t&&m&&(v.correction=De(null),S.push(a("tint.png").then(L=>{L.colorSpace=gi,L.flipY=!1,L.generateMipmaps=!1,L.minFilter=Ue,L.anisotropy=1,L.needsUpdate=!0,v.correction.value=L})));let y=typeof matchMedia=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches;let hrSlice=performance.now();for(let[L,z]of l.groups){if(t&&performance.now()-hrSlice>8){await hd131.yieldToInput();hrSlice=performance.now()}let U=new ti;U.name=L,_.set(L,U),e.add(U);let G=new Map,W=ln.has(L),Y={highlight:De(0),moved:De(0)};W&&g.set(L,Y);for(let Q of z){let ct=Q.material.userData;if(!t&&ct.fallback==="hide")continue;let It=[t?ct.photo:"",ct.opacity,ct.mirror,ct.double||!1].join("|");G.has(It)||G.set(It,[]),G.get(It).push(Q)}for(let Q of G.values()){let ct=Q[0].material.userData,It=I3(Q,c,m,ct,t,t&&m&&n.preview),et=ct.photo&&["world.webp","china.webp","kitchen-left.png","kitchen-right.png","door.png","poster.webp","fu-tv.png","fu.png","luck.png","study.png","bath.png","letters.png","mice.png"].includes(ct.photo),yt=ct.mirror||L==="rotor"||L==="fanLight"?0:et?.12:{ceiling:.19,wall:.645,window:.16,floor:.31,doors:.55,outside:.35,tea:.32}[L]??.94,wt={...v,...Y,opacity:De(ct.opacity??1),affinity:De(yt)},Lt={};v.correction&&(Lt.CALIBRATED=1),W||(Lt.STATIC=1),t&&ct.photo&&(Lt.PHOTO=1,wt.photo=De(null),S.push(a(ct.photo).then(ae=>wt.photo.value=ae))),(ct.mirror||L==="floor")&&(Lt.MIRROR=1,L==="floor"&&(Lt.GLOSS=1),ct.mirror==="screen"&&(Lt.SCREEN=1),ct.mirror==="slider"&&(Lt.SLIDER=1),wt.image=De(null),wt.reflectMatrix=De(new jt));let gt=new tn({vertexShader:w3,fragmentShader:T3,uniforms:wt,defines:Lt,transparent:ct.opacity!==void 0,depthWrite:ct.opacity===void 0,side:ct.double?An:si}),Nt;if(L==="rotor"&&y){Nt=new Ho(It,gt,26);let kt=new jt().makeTranslation(-1.646,0,-1.622);for(let Jt=0;Jt<26;Jt++){let Et=.398*((Jt+.5)/26-.5),X=new jt().makeRotationY(Et).multiply(kt);Nt.setMatrixAt(Jt,new jt().makeTranslation(1.646,0,1.622).multiply(X))}wt.opacity.value=1-Math.exp(-1.12/26),gt.depthWrite=!1,gt.transparent=!0}else Nt=new Ae(It,gt);Nt.name=L,U.add(Nt),(ct.mirror||L==="floor")&&p.push({mesh:Nt,attrs:wt,type:ct.mirror??"floor"})}}let x=new ti;e.add(x);let M=(L,z,U)=>{let G=new Nn({map:z,color:U,side:An,fog:!1,alphaTest:.5});G.onBeforeCompile=Y=>{Y.fragmentShader=Y.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor = sRGBTransferOETF(gl_FragColor);")};let W=new Ae(L,G);return x.add(W),W};if(t){let[L,z,U,G]=await Promise.all([a("skyline.webp"),a("tower.webp"),a("study-view.webp"),a("corner-view.webp")]),W=new ts(65,65,208,160,1,!0);W.scale(-1,1,1),M(W,L,16777215).position.set(3.1,1.32,3.4);for(let Q of[z,U,G])Q.wrapS=Q.wrapT=jn;M(new Fn(30.3,38.064),U,16777215).position.set(35.35,1.249,15.65),M(new Fn(18.8,42.912),G,16777215).position.set(23.6,-.766,-43),M(new Fn(26.88,48),z,16777215).position.set(-7.795,-.033,-30)}else{let L=new Ae(new Ys(90,32,16),new tn({vertexShader:`varying vec3 V;void main(){
    V=position-cameraPosition;
    gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
   }`,fragmentShader:`varying vec3 V;void main(){
    float h=normalize(V).y;
    vec3 sky=mix(vec3(.975,.98,1.),vec3(.61,.79,.93),smoothstep(-.02,.56,h));
    sky=mix(sky,vec3(.68,.75,.72),1.-smoothstep(-.19,.02,h));
    gl_FragColor=vec4(sky,1.);
   }`,side:on}));x.add(L)}let T=new Ae(new Fn(1.64,2.06),new tn({uniforms:{noise:De(v.noise.value)},vertexShader:`varying vec3 P;void main(){
   vec4 p=modelMatrix*vec4(position,1.); P=p.xyz;
   gl_Position=projectionMatrix*viewMatrix*p;
  }`,fragmentShader:`varying vec3 P;uniform sampler2D noise;
  void main(){
   vec2 p=P.zy;
   float t=smoothstep(7.139,7.191,p.x);
   float edge=smoothstep(.0,.14,min(p.x-6.74,7.66-p.x));
   vec3 pearl=mix(vec3(.78,.688,.512),vec3(1.,.852,.673),t);
   vec3 col=pearl*(.955+.047*edge+.085*cos(p.y*4.36-.55));
   col+=.025*(texture2D(noise,p*.025).r-.5)+.013*(texture2D(noise,p*.16).r-.5);
   col-=.07*exp(-pow(14.*abs(p.x-7.04),2.));
   col+=.063*exp(-pow(13.*abs(p.x-7.46),2.));
   float band=(1.-smoothstep(.020,.029,abs(p.y-1.424)))*(1.-t);
   col=mix(col,mix(vec3(1.,.632,.333),vec3(.90,.85,.76),smoothstep(6.849,6.894,p.x)),band*.73);
   gl_FragColor=vec4(col,1.);
  }`}));T.rotation.y=-Math.PI/2,T.position.set(3.468,1.54,7.155),x.add(T),await Promise.all(S);let E=new Map(Array.from(ln.keys(),L=>[L,new Tn().setFromObject(_.get(L)).max.y]));function R(L,z){v.sunReady.value=0;let U=0;for(let[G,W]of ln){let Y=_.get(G);if(!Y)continue;let[Q,ct]=L[G]||[0,0];if(Y.position.set(Q,0,ct),g.get(G).highlight.value=z===G?1:0,g.get(G).moved.value=Math.min(1,Math.hypot(Q,ct)/.94),Q||ct)for(let It of Xr(W))b[U].fromArray(It),w[U++].set(Q,ct,E.get(G))}v.displaced.value=U,v.edit.value=U?1:0}R({},null);let D=_.get("rotor");function V(L){v.rotorAngle.value=L,D.rotation.y=L,D.position.x=1.646*(1-Math.cos(L))-1.622*Math.sin(L),D.position.z=1.622*(1-Math.cos(L))+1.646*Math.sin(L)}function P(L){for(let z of["ceiling","fanLight","rotor","outside"])_.get(z).visible=!L;x.visible=!L,v.overview.value=L?1:0,e.background.set(L?15921129:16054010)}return{warmSurfaces:t&&m&&n.preview?s:null,scene:e,groups:_,uniforms:v,atlas:c,mirrors:p,applyEdits:R,spin:V,overview:P,skyline:x}}_n();var Pa=16,l0=n=>n[0]%5===0,c0=`
uniform mat4 clipToWorld;
uniform vec3 balance;
uniform vec3 eye;
uniform sampler2D sceneDepth;
uniform vec4 cam[${Pa*4}];
uniform int nCams;
float confidence(vec3 p){
 vec3 D=p-eye;
 float distance=length(D);
 vec3 ray=D/distance;
 vec3 v=ray*clamp(distance,.79,4.8);
 float support=0.;
 for(int i=0;i<${Pa};i++){
  if(i>=nCams)break;
  vec4 center=cam[i*4],F=cam[i*4+3];
  if(center.w<=support)continue;
  vec3 r=v-center.xyz;
  float depth=dot(r,F.xyz);
  if(depth<.08)continue;
  vec2 st=vec2(dot(r,cam[i*4+1].xyz),dot(r,cam[i*4+2].xyz))/depth+.5;
  vec2 margins=min(st,1.-st);
  float gate=smoothstep(-.085,.125,min(margins.x,margins.y));
  gate*=smoothstep(-.098,.077,max(st.x-.6,st.y-.271));
  float angular=1.-smoothstep(.091,.462,length(ray-normalize(r)));
  float proximity=smoothstep(.39,.90,distance/length(D-center.xyz));
  float quality=center.w*angular*proximity;
  support=max(support,gate*quality);
 }
 return support;
}
`;function h0(n,t,e,i){let s={balance:{value:new N},sceneDepth:{value:t},clipToWorld:{value:new jt},eye:{value:new N},cam:{value:Array.from({length:Pa*4},()=>new de)},nCams:{value:0}},r=[],o=[],l=new N,c=new N;function a(){return Promise.resolve(i).then(f=>{let d=new Int8Array(f?.byteLength===e.frames.filter(l0).length*3?f:0),m=e.intrinsics[0],_=new jt,p=null,g=0;for(let b of e.frames){if(!l0(b))continue;let[w,v,S,y,x,M,T,E]=b,R=new Ci(-M*Math.PI/180,-x*Math.PI/180,T*Math.PI/180,"YXZ");_.makeRotationFromEuler(R);let D=_.elements,V=new N(-D[8],-D[9],-D[10]),P=new N(v,S,y);if(g+2<d.length&&(o.push({center:P,look:V,rgb:new N().fromArray(d,g)}),g+=3),E==="spline"||p&&p.center.distanceToSquared(P)+2*(1-p.look.dot(V))<.175*.175)continue;let L={center:P,look:V,bias:0,f:w,safe:0,row:[new de(D[0]*m/720,D[1]*m/720,D[2]*m/720,0),new de(-D[4]*m/1272,-D[5]*m/1272,-D[6]*m/1272,0),new de(-D[8],-D[9],-D[10],0)]};r.push(L),p=L}})}let h=(f,d,m)=>{let _=Math.max(0,Math.min(1,(m-f)/(d-f)));return _*_*(3-2*_)};function u(f){let d=f.position;s.eye.value.copy(d),s.clipToWorld.value.multiplyMatrices(f.matrixWorld,f.projectionMatrixInverse),f.getWorldDirection(l);let m=s.balance.value.set(0,0,0),_=.46;for(let b of o){let w=b.center.distanceToSquared(d);if(w>1.8)continue;let v=Math.exp(-8*w-16*(1-b.look.dot(l)));m.addScaledVector(b.rgb,v),_+=v}m.multiplyScalar(.875/(4*255*_));for(let b of r){let w=b.center.distanceTo(d);b.bias=w*w+1.27*(1-l.dot(b.look)),b.safe=1-h(.15,1.01,w)}r.sort((b,w)=>b.bias-w.bias);let p=0,g=Math.min(3.2,r[Pa].bias);for(let b of r){if(b.bias>=g||p===Pa)break;if(b.safe){c.subVectors(b.center,d),s.cam.value[4*p].set(c.x,c.y,c.z,b.safe*(1-h(.69*g,g,b.bias)));for(let w=0;w<3;w++)s.cam.value[4*p+w+1].copy(b.row[w]);p++}}s.nCams.value=p}return{uniforms:s,prepare:a,choose:u}}_n();_n();function u0(n,t){let{mirrors:e,scene:i}=t,s=new di,r=new jt,o=new N,l=new N,c=new N,a=new N,h=new N,u=new N,f=new de,d=new de,m=new wn,_=new rn;for(let b of e)b.rt=new Ge(4,4,{minFilter:Ue,magFilter:Ue}),b.type==="floor"&&(b.rt.texture.generateMipmaps=!0,b.rt.texture.minFilter=Zn),b.attrs.image.value=b.rt.texture;let p=new jt,g=-1/0;return function(w,v,S,y=!1){if(w.isOrthographicCamera)return;let x=performance.now();if(!y&&x-g<32){let M=p.elements,T=w.matrixWorld.elements,E=Math.abs(M[12]-T[12])+Math.abs(M[13]-T[13])+Math.abs(M[14]-T[14]),R=M[8]*T[8]+M[9]*T[9]+M[10]*T[10];if(E<.087&&R>.994)return}g=x,p.copy(w.matrixWorld),i.updateMatrixWorld(),s.setFromProjectionMatrix(r.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse));for(let M of e){let{mesh:T,rt:E,attrs:R}=M;if(!s.intersectsObject(T))continue;let D=T.geometry,V=M.type==="slider",P=M.type==="floor";if(P?(o.set(0,.006,0),l.set(0,1,0)):(o.copy(D.boundingSphere.center).applyMatrix4(T.matrixWorld),l.fromBufferAttribute(D.attributes.normal,0).transformDirection(T.matrixWorld),V&&l.negate()),c.subVectors(w.position,o),c.dot(l)<=.01)continue;let L=Math.min(V?.65:1,Math.max(.28,1.16/Math.max(1,c.length()*.44)),(V?780:1250)/Math.max(v,S)),z=P?Math.min(.5,544/Math.max(v,S)):Math.max(1,Math.round(7*L))/7;E.setSize(Math.ceil(v*z),Math.ceil(S*z)),a.copy(c).reflect(l).add(o),h.set(0,0,-1).transformDirection(w.matrixWorld).reflect(l),u.set(0,1,0).transformDirection(w.matrixWorld).reflect(l),_.position.copy(a),_.up.copy(u),_.lookAt(h.add(a)),_.near=w.near,_.far=w.far,_.updateMatrixWorld();let U=_.projectionMatrix.copy(w.projectionMatrix);R.reflectMatrix.value.multiplyMatrices(U,_.matrixWorldInverse),m.setFromNormalAndCoplanarPoint(l,o).applyMatrix4(_.matrixWorldInverse),f.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let G=U.elements;d.set((Math.sign(f.x)+G[8])/G[0],(Math.sign(f.y)+G[9])/G[5],-1,(1+G[10])/G[14]),f.multiplyScalar(2/f.dot(d)),G[2]=f.x,G[6]=f.y,G[10]=f.z+1-.002,G[14]=f.w,_.projectionMatrixInverse.copy(U).invert();let W=n.getRenderTarget();T.visible=!1,n.setRenderTarget(E),n.render(i,_),n.setRenderTarget(W),T.visible=!0}}}var F3=`
varying vec2 vUv;
void main(){
 vUv=position.xy*.5+.5;
 gl_Position=vec4(position.xy,0.,1.);
}
`,O3=`
precision highp float;
varying vec2 vUv;
uniform float completeness;
uniform sampler2D surface;
uniform sampler2D capture;
uniform vec2 texel;
uniform int debugMode;
${c0}
float lum(vec3 c){return dot(c,vec3(.23,.62,.15));}
void main(){
 vec4 mesh=texture2D(surface,vUv);
 vec4 photo=texture2D(capture,vUv);
 vec3 raw=photo.rgb/max(.01,photo.a);
 float z=texture2D(sceneDepth,vUv).r;
 vec4 homogeneous=clipToWorld*vec4(vUv*2.-1.,z*2.-1.,1.);
 vec3 world=homogeneous.xyz/homogeneous.w;
 float support=confidence(world);
 float coverage=smoothstep(.29,.93,photo.a)*min(1.,mesh.a*12.)*support;
 float d=distance(eye,world);
 coverage*=smoothstep(.17,.51,d);
 float printMask=1.-smoothstep(.015,.06,abs(mesh.a-.12));
 coverage*=1.-.63*printMask*(1.-smoothstep(.9,1.,support));
 // At long range the entrance and framed prints were recorded in a
 // turning shot. Use their rectified surfaces to keep the reverse view stable.
 float rear=smoothstep(.25,.82,(world.z-eye.z)/d)*(1.-smoothstep(3.2,3.5,world.x));
 float foyer=smoothstep(4.72,5.32,world.z)*(1.-smoothstep(1.36,1.65,world.x));
 float farEdge=smoothstep(2.05,4.7,d);
 float ceilingLamp=smoothstep(2.43,2.56,world.y)*smoothstep(3.44,3.76,world.z);
 float decor=printMask*smoothstep(1.,3.3,d);
 float protect=max(max(foyer*farEdge,ceilingLamp),decor);
 coverage*=1.-.97*rear*protect;
 vec3 guide=raw;
 vec2 offset=texel*1.48;
 vec4 blur=texture2D(capture,vUv+vec2(offset.x,0.))+texture2D(capture,vUv-vec2(offset.x,0.))
             +texture2D(capture,vUv+vec2(0.,offset.y))+texture2D(capture,vUv-vec2(0.,offset.y));
 guide+=.294*(guide-blur.rgb/max(.04,blur.a));
 float ceiling=smoothstep(2.19,2.55,world.y)*(1.-smoothstep(8.,11.,length(world-eye)));
 coverage*=1.-.56*ceiling;
 float nearBay=(1.-smoothstep(.0,1.54,eye.z))*(1.-smoothstep(3.26,3.53,eye.x));
 // Keep the rail opaque. The shaded soffit above it retains its
 // recorded shading when the original view is supported.
 float exterior=smoothstep(1.988,2.276,-world.z)*nearBay;
 float lip=exterior*smoothstep(2.075,2.16,world.y)*(1.-smoothstep(2.54,2.80,-world.z));
 mesh.rgb*=1.-.245*lip;
 coverage*=1.-.985*exterior+.62*lip*smoothstep(2.17,2.255,world.y)*smoothstep(.52,.94,support);
 float lower=smoothstep(.005,.385,(eye.y-world.y)/d);
 mesh.rgb*=1.-.25*lower*exterior*smoothstep(10.,19.,d);
 // Preserve the window edges against skylight. At building distances,
 // retain the estimated scale of the facades through the bedroom bays.
 float eastWing=smoothstep(5.6,7.45,world.x)*smoothstep(3.34,3.70,eye.z)*smoothstep(3.34,3.89,eye.x);
 float courtyard=smoothstep(3.41,3.95,eye.x)*(1.-smoothstep(1.75,2.45,eye.z))*smoothstep(1.72,2.13,-world.z);
 float distant=smoothstep(9.,16.,d);
 float sideWindow=max(eastWing,courtyard)*distant;
 float facade=max(courtyard*(1.-smoothstep(.15,1.,abs(world.z+43.))),eastWing*(1.-smoothstep(.15,1.,abs(world.z-15.65))))*distant;
 float jamb=smoothstep(3.34,3.91,eye.x)*(1.-distant)*max(
    smoothstep(6.50,6.77,world.x)*smoothstep(3.72,4.02,world.z),
    smoothstep(1.45,1.72,-world.z)*smoothstep(3.54,4.03,world.x));
 float falloff=1.-smoothstep(.35,.95,support);
 coverage*=1.-max(facade*(.48+.28*falloff),jamb*.26*falloff);
 float haze=smoothstep(0.,.59,lum(mesh.rgb));
 mesh.rgb+=sideWindow*(vec3(1.)-mesh.rgb)*(.048+.107*haze);
 // Room behind the sliding panel falls into shade on the turn in
 // from the terrace. Fade that occlusion over the depth of the chaise.
 float shaded=smoothstep(-.22,.72,world.z)*(1.-smoothstep(1.41,2.07,world.z))
       *(1.-smoothstep(-.18,.42,eye.z))*(1.-smoothstep(2.55,3.45,eye.x));
 shaded*=1.-smoothstep(.38,1.21,world.x);
 float humid=smoothstep(4.24,4.72,eye.x)*smoothstep(1.74,2.43,eye.z)*(1.-smoothstep(3.3,3.59,eye.z));
 float lit=smoothstep(.63,.98,lum(guide));
 guide*=1.-nearBay*.092*(.4+lit*.6)-.096*humid*lit;
 float sharp=smoothstep(.55,1.,completeness);
 float interior=mix(.16,.54,smoothstep(.55,3.6,d));
 float weight=mix(interior,.90,smoothstep(.055,.53,completeness));
 weight*=1.-.96*printMask;
 coverage*=mix(weight,1.,sharp);
 vec3 c=mix(mesh.rgb,guide,coverage);
 c+=.044*(c-.49);
 c*=1.-.023*coverage;
 c*=1.-.044*humid-.19*shaded;
 float vig=dot(vUv-.5,vUv-.5);
 c*=1.022-.098*vig;
 float mid=clamp(lum(c),0.,1.);
 c+=balance*(4.*mid*(1.-mid));
 if(debugMode==1)c=raw;
 if(debugMode==2)c=vec3(photo.a);
 if(debugMode==6)c=vec3(coverage);
 gl_FragColor=vec4(c,1.);
}
`;function nf(n,t,e,i,s=!0){let r=u0(n,t),o=new Xn(4,4,an),l=h0(n,o,e,i),c=new Ge(4,4,{depthTexture:o,samples:4}),a=new Ge(4,4,{depthBuffer:!1,type:n.extensions.has("EXT_color_buffer_float")?Jn:En}),h=new Te;h.setAttribute("position",new Qt([-1,-1,0,3,-1,0,-1,3,0],3));let u={...l.uniforms,completeness:{value:1},surface:{value:c.texture},capture:{value:a.texture},debugMode:{value:0},texel:{value:new mt}},f=new tn({vertexShader:F3,fragmentShader:O3,uniforms:u,depthTest:!1,depthWrite:!1}),d=new Ae(h,f),m=new ji,_=new ns;d.frustumCulled=!1,m.add(d);let p=!0,g=4,b=4,w=null,v=new jt,S=new jt,y=0,x=0,M={debug:0,count:0,real:s,releaseTargets(){c.dispose(),a.dispose(),p=!0},get available(){return!!w},refine(T){w.refine(T,o);p=true},detach(){const old=w;w=null;return old},async inherit(prev,T){await l.prepare();w=prev.detach();M.refine(T)},dispose(){M.releaseTargets(),w?.dispose(),h.dispose(),f.dispose()},load:T=>s?Promise.all([Promise.resolve().then(()=>(ef(),tf)).then(E=>E.createCloud(n,o,T)),l.prepare()]).then(([E])=>(w=E,!0)).catch(E=>(console.error(E),M.real=!1,!1)):Promise.resolve(!1),resize(T,E){p=!0,g=T,b=E;let R=Math.min(1,Math.sqrt(112e4/(g*b)));y=Math.round(g*R),x=Math.round(b*R),c.setSize(g,b),a.setSize(y,x),u.texel.value.set(1/y,1/x)},render(T,E=!1){(g!==n.domElement.width||b!==n.domElement.height)&&M.resize(n.domElement.width,n.domElement.height);let R=E||p;if(p=!1,r(T,g,b,R),!w||!M.real||T.isOrthographicCamera){n.setRenderTarget(null),n.render(t.scene,T);return}t.uniforms.mark.value=1,n.setRenderTarget(c),n.render(t.scene,T),t.uniforms.mark.value=0,n.setRenderTarget(a),n.setClearColor(0,0),(R||!v.equals(T.matrixWorld)||!S.equals(T.projectionMatrix))&&(v.copy(T.matrixWorld),S.copy(T.projectionMatrix),M.count=w.draw(T,y,x,R,M.debug)),u.debugMode.value=M.debug,u.completeness.value=w.count/739999,l.choose(T),n.setRenderTarget(null),n.render(m,_)}};return M}var lo=Math.PI/180;function sf(n,t){let e=Ss(t.x,t.z),i=1/0,s=0;for(let r=0;r<n.frames.length;r++){let[,o,l,c,a,h,,u]=n.frames[r],f=1-Math.cos(a*lo-t.yaw),m=(o-t.x)**2+(c-t.z)**2+.45*(l-t.y)**2+1.32*f+.28*(h*lo+t.pitch)**2+(u==="spline"?.63:0)+(e!==Ss(o,c)?.24:0);m<i&&(i=m,s=r)}return s}function B3(n){let[t,e,i,s,r,o,l]=n;return{x:e,y:i,z:s,yaw:r*lo,pitch:-o*lo,roll:l*lo}}function La(n){let t=Math.max(0,Math.floor(n));return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}function f0(n,t){let{getPose:e,setPose:i,onRelease:s,onLayout:r,t:o,icon:l,tip:c,el:a}=t,h=a("clip"),u=a("scrub"),f=a("play"),d=a("film"),m=n.frames.length-1,_=n.fps;u.min=0,u.max=m,u.step=1,u.value=0;let p={opened:!1,linked:!1,expanded:!1,frame:0,fov:Math.atan(n.intrinsics[2]/n.intrinsics[0])*2/lo,aspect:n.intrinsics[1]/n.intrinsics[2]},g=0,b=-1/0,w=!1,v=!1,S=null;function y(){let G=!p.linked,W=n.frames[p.frame][7]==="spline";a("filmStatus").textContent=o(W?"estimated":G?"nearest":"tracking"),a("filmStatus").dataset.estimated=W,f.innerHTML=l(h.paused?"play":"pause");let Y=o(h.paused?"play":"pause");f.title=Y,f.setAttribute("aria-label",Y),a("sync").innerHTML=l(G?"link":"unlink")+"<span>"+o(G?"match":"leave")+"</span>",a("expand").innerHTML=l(p.expanded?"compact":"pair");let Q=o(p.expanded?"compact":"pair");a("expand").title=Q,a("expand").setAttribute("aria-label",Q),a("filmBtn").setAttribute("aria-pressed",p.opened),a("sync").setAttribute("aria-pressed",p.linked),a("filmTime").textContent=La(p.frame/_)+" / "+La((m+1)/_+.1)}function x(G){let W=n.frames[G][7]==="spline"!=(n.frames[p.frame][7]==="spline");p.frame=G,u.value=G,u.style.setProperty("--pct",100*G/m+"%"),a("filmTime").textContent=La(G/_)+" / "+La((m+1)/_+.1),a("scrub").setAttribute("aria-valuetext",La(G/_)),W&&y(),p.linked&&i(B3(n.frames[G]))}function M(G=!1){if(!p.opened||h.readyState<1)return;let W=performance.now();if(!G&&(h.seeking||W-b<85))return;b=W,w=!1;let Y=(g+.15)/_;Math.abs(h.currentTime-Y)>.2/_&&(h.currentTime=Y)}function T(){if(!p.opened||p.linked)return;let G=sf(n,e());(p.frame!==G||v)&&(v=!1,x(G),g=G,w=!0)}function E(G){let W=p.linked&&!G;G||h.pause(),p.linked=G,G?x(p.frame):(p.expanded&&R(!1),W&&s(),v=!0),y()}function R(G){p.expanded=G,G&&!p.linked&&E(!0),document.body.classList.toggle("paired",G),y(),r()}function D(G=!p.opened){p.opened=G,d.hidden=!G,document.body.classList.toggle("show-film",G),G?(h.hasAttribute("src")||(h.src=matchMedia("(pointer:coarse)").matches?"/roomtwin-tour/media/compact.mp4":"/roomtwin-tour/media/walk.mp4"),v=!0,T(),M(!0)):E(!1),y(),r()}function V(G,W){S=null,!(!p.opened||h.paused||!p.linked)&&(x(xe(Math.round(W.mediaTime*_),0,m)),S=h.requestVideoFrameCallback(V))}async function P(){if(!h.paused){h.pause();return}E(!0),p.frame>=m-1&&(g=0,x(0),w=!0),w&&M(!0);try{await h.play()}catch(G){G.name!=="AbortError"&&c(o("clipError"))}}let L,z=G=>{clearTimeout(L);let W=a("footage");G?L=setTimeout(()=>W.setAttribute("aria-busy","true"),350):W.removeAttribute("aria-busy")};for(let G of["loadstart","waiting","seeking"])h.addEventListener(G,()=>z(!0));for(let G of["seeked","loadeddata","canplay","playing","error","ended"])h.addEventListener(G,()=>z(!1));h.addEventListener("loadedmetadata",()=>M(!0)),h.addEventListener("play",()=>{h.requestVideoFrameCallback&&S===null&&(S=h.requestVideoFrameCallback(V)),y()}),h.addEventListener("pause",()=>{S!==null&&(h.cancelVideoFrameCallback(S),S=null),y()}),h.addEventListener("ended",()=>{p.linked&&x(m),y()}),h.addEventListener("error",()=>c(o("clipError"))),u.addEventListener("input",()=>{let G=+u.value;h.pause(),p.linked=!0,g=G,w=!0,x(G),M(!0),y()}),a("sync").onclick=()=>E(!p.linked),a("closeFilm").onclick=()=>D(!1),a("expand").onclick=()=>R(!p.expanded),f.onclick=h.onclick=P;function U(G){p.opened&&(p.linked?!h.requestVideoFrameCallback&&!h.paused&&x(xe(Math.floor(h.currentTime*_),0,m)):(G||v)&&T(),w&&M())}return{...p,get opened(){return p.opened},get linked(){return p.linked},get expanded(){return p.expanded},get frame(){return p.frame},toggle:D,expand:R,follow:E,updateLabels:y,tick:U,togglePlay:P,pause:()=>h.pause()}}var z3={location:"M19.5 10c0 5.1-7.5 11.5-7.5 11.5S4.5 15.1 4.5 10a7.5 7.5 0 1 1 15 0Z M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",down:"m6 9 6 6 6-6",full:"M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5",compact:"M4 9h5V4m11 5h-5V4M4 15h5v5m11-5h-5v5",hide:"M3 3l18 18M5.7 6.8A18 18 0 0 0 1.5 12s4.3 7.3 10.5 7.3c1.7 0 3.1-.4 4.7-1.1M9 5a10.5 10.5 0 0 1 3-.4c6.2 0 10.5 7.4 10.5 7.4a22 22 0 0 1-2.8 3.4M9.4 9.4a3.7 3.7 0 0 0 5.2 5.2",eye:"M1.5 12S6 5 12 5s10.5 7 10.5 7S18 19 12 19 1.5 12 1.5 12Zm14 0a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Z",info:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-13-2.7a3 3 0 1 1 4.7 2.5C12.2 12.8 12 13 12 14M12 17v.25",walk:"M15.3 4.4a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 0 1 3.6 0ZM5.1 11.8l1.1-3.4 4.4-1.7c1.9-.65 2.9.05 3.7 1.5l1.9 3.2 3.2 1.2M11.6 7.2l-2 6.3 4.3 3.1 1.15 4.9M9.9 12.9l-1.7 5.3L4.7 21",doll:"m12 2 9.1 5.1v9.8L12 22l-9.1-5.1V7.1L12 2Zm0 20V12L2.9 7.1M12 12l9.1-4.9M7.3 4.7l9 5v4.5",plan:"M10 20.5H3.5v-17h17v17H15m-4-17V11h4m-6 1H3.5m14-1h3m-9.5 4V11",film:"M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm6 4.4 5.4 3.6-5.4 3.6Z",edit:"M6 12V7.5a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3V12M5 20v-2m14 2v-2M3.5 18h17a1 1 0 0 0 1-1v-5a2 2 0 1 0-4 0v2h-11v-2a2 2 0 0 0-4 0v5a1 1 0 0 0 1 1Z",close:"m6 6 12 12M6 18 18 6",plus:"M5 12h14M12 5v14",minus:"M5 12h14",reset:"M3 10a9.1 9.1 0 1 1 1.5 7m-1.4-13V10H9",undo:"M3 10h11a6 6 0 0 1 0 12h-3M9 4l-6 6 6 6",play:"M6.5 3.8 20 12 6.5 20.2Z",pause:"M7 4.5H9V19.5H7ZM15 4.5H17V19.5H15Z",pair:"M4 4H20V20H4ZM12 4V20",link:"M10 14a5 5 0 0 0 7.2.18l3.2-3.2a5.1 5.1 0 0 0-7.2-7.2l-1.8 1.8M14 10a5 5 0 0 0-7.2-.18l-3.2 3.2a5.1 5.1 0 0 0 7.2 7.2l1.8-1.8",unlink:"m3 3 18 18m-5.1-4.2 4.5-4.5a5 5 0 0 0-7.1-7.1L12 6.5m-4.2 1L3.5 12a5 5 0 0 0 7.1 7.1l1.4-1.4",arrow:"m6 9 6 6 6-6",left:"m15 5-7 7 7 7",right:"m9 5 7 7-7 7",up:"m5 15 7-7 7 7",south:"m5 9 7 7 7-7",cross:"M4 11a8 8 0 1 1 16 0 8 8 0 1 1-16 0Zm8-10v4m0 12v4M2 11h4m12 0h4",check:"M5 12l4.5 4.5L19 7",path:"M10 18H5a3.7 3.7 0 0 1 0-7.4h14a3.7 3.7 0 0 0 0-7.4H9m8.5 14.7a3.3 3.3 0 1 1-6.6 0 3.3 3.3 0 1 1 6.6 0Z"},nh=n=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+z3[n]+'"/></svg>',st=n=>document.getElementById(n),ih={title:["\u5BA4\u5185\u6F2B\u6E38 \xB7 RoomTwin","Home tour \xB7 RoomTwin"],wait:["\u6B63\u5728\u8FDB\u5165\u7384\u5173","Entering the home"],recovering:["\u6B63\u5728\u6062\u590D\u753B\u9762\uFF0C\u82E5\u957F\u65F6\u95F4\u6CA1\u6709\u54CD\u5E94\u8BF7\u5237\u65B0\u9875\u9762\u3002","Restoring the view. Reload if it stays blank."],fail:["\u6682\u65F6\u65E0\u6CD5\u8F7D\u5165\u7A7A\u95F4\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u91CD\u8BD5\u3002","Couldn\u2019t load the home. Reload to try again."],noWebgl:["\u6D4F\u89C8\u5668\u672A\u542F\u7528 WebGL 2\uFF0C\u5F53\u524D\u4EC5\u663E\u793A\u5E73\u9762\u56FE\u3002","WebGL 2 unavailable. Showing the floor plan."],route:["\u6B65\u884C\u524D\u5F80","Walk there"],arriving:["\u6B63\u5728\u524D\u5F80","Walking to"],reached:["\u5DF2\u5230\u8FBE","Arrived at"],stop:["\u70B9\u51FB\u505C\u4E0B","Tap to stop"],rooms:["\u5207\u6362\u623F\u95F4","Go to room"],menu:["\u9009\u62E9\u623F\u95F4","Choose a room"],lang:["Switch to English","\u5207\u6362\u4E3A\u7B80\u4F53\u4E2D\u6587"],full:["\u5168\u5C4F","Full screen"],exitFull:["\u9000\u51FA\u5168\u5C4F","Exit full screen"],hide:["\u9690\u85CF\u63A7\u4EF6","Hide controls"],show:["\u663E\u793A\u63A7\u4EF6","Show controls"],help:["\u64CD\u4F5C\u4E0E\u8BF4\u660E","Tour guide"],close:["\u5173\u95ED","Close"],back:["\u8FD4\u56DE","Back"],done:["\u5B8C\u6210","Done"],real:["\u5B9E\u666F","Real"],sim:["\u6A21\u62DF","Model"],realTip:["\u539F\u7247\u91CD\u5EFA","Reconstruction"],simTip:["\u53EF\u7F16\u8F91\u7684\u6A21\u62DF\u7A7A\u95F4","Editable model"],walk:["\u6F2B\u6E38","Walk"],doll:["\u7ACB\u4F53\u6237\u578B","Dollhouse"],plan:["\u5E73\u9762\u56FE","Plan"],clip:["\u539F\u7247","Video"],edit:["\u5BB6\u5177","Furnish"],touch:["\u6ED1\u52A8\u73AF\u89C6\u3000\u5DE6\u4FA7\u6447\u6746\u884C\u8D70\u3000\u8F7B\u70B9\u5730\u9762\u524D\u5F80","Swipe to look \xB7 Use the stick or tap the floor to walk"],desktop:["\u62D6\u52A8\u73AF\u89C6\u3000\u70B9\u51FB\u5730\u9762\u524D\u5F80\u3000WASD \u884C\u8D70","Drag to look \xB7 Click the floor or use WASD to walk"],dolly:["\u62D6\u52A8\u65CB\u8F6C\u3000\u7F29\u653E\u67E5\u770B\u3000\u70B9\u51FB\u623F\u95F4\u8FDB\u5165","Drag to orbit \xB7 Zoom in \xB7 Select a room to enter"],floorTip:["\u70B9\u51FB\u623F\u95F4\u6216\u5730\u9762\u8FDB\u5165\u6F2B\u6E38","Choose a room or a floor position to enter"],arranging:["\u62D6\u52A8\u5BB6\u5177\u6539\u53D8\u5E03\u5C40","Drag furniture to rearrange"],moving:["\u5DF2\u5E94\u7528\u6A21\u62DF\u5E03\u5C40","Using your layout"],original:["\u5DF2\u8FD4\u56DE\u539F\u59CB\u5E03\u5C40","Original layout"],estimate:["\u5C3A\u5BF8\u4E3A\u4F30\u7B97\u503C","Approximate scale"],metre:["\u7EA6 1 \u7C73","\u2248 1 m"],fit:["\u8FD8\u539F\u89C6\u56FE","Reset view"],zoomIn:["\u653E\u5927","Zoom in"],zoomOut:["\u7F29\u5C0F","Zoom out"],modelTip:["\u6A21\u62DF\u7A7A\u95F4 \xB7 \u5E03\u5C40\u4FDD\u5B58\u5728\u6B64\u8BBE\u5907","Model \xB7 Saved on this device"],unsaved:["\u6A21\u62DF\u7A7A\u95F4 \xB7 \u4EC5\u672C\u6B21\u6709\u6548","Model \xB7 This session only"],choose:["\u9009\u62E9\u5BB6\u5177","Select furniture"],undo:["\u64A4\u9500","Undo"],resetOne:["\u5F52\u4F4D","Reset item"],resetAll:["\u5168\u90E8\u590D\u539F","Reset all"],resetDone:["\u5BB6\u5177\u5DF2\u5168\u90E8\u590D\u539F","All furniture restored"],resetItem:["\u5BB6\u5177\u5DF2\u5F52\u4F4D","Item restored"],collide:["\u8FD9\u4E2A\u4F4D\u7F6E\u4F1A\u6321\u4F4F\u901A\u9053\u6216\u78B0\u5230\u5176\u4ED6\u7269\u4F53","This would block a passage or overlap another object."],nudge:["\u6BCF\u6B21\u79FB\u52A8\u7EA6 5 \u5398\u7C73","Move about 5 cm per step"],west:["\u5411\u5DE6","Left"],east:["\u5411\u53F3","Right"],north:["\u5411\u4E0A","Up"],south:["\u5411\u4E0B","Down"],movedEye:["\u6B64\u5904\u6709\u5BB6\u5177\uFF0C\u89C6\u89D2\u5DF2\u79FB\u81F3\u65C1\u8FB9","Furniture in the way. Stepped aside."],unavailable:["\u65E0\u6CD5\u6B65\u884C\u5230\u8FD9\u91CC","No walkable route here"],privateError:["\u5B9E\u62CD\u7EC6\u8282\u6682\u4E0D\u53EF\u7528\uFF0C\u5DF2\u5207\u5230\u6A21\u62DF\u7A7A\u95F4","Capture unavailable. Showing the model."],nearest:["\u6700\u8FD1\u673A\u4F4D","Nearest view"],estimated:["\u63A8\u5B9A\u673A\u4F4D","Estimated pose"],tracking:["\u8DDF\u968F\u673A\u4F4D","Following"],match:["\u5BF9\u9F50\u673A\u4F4D","Match view"],leave:["\u81EA\u7531\u884C\u8D70","Walk freely"],play:["\u64AD\u653E\u5E76\u8DDF\u968F","Play and follow"],pause:["\u6682\u505C","Pause"],pair:["\u5E76\u6392\u5BF9\u7167","Compare side by side"],compact:["\u7F29\u5C0F\u5BF9\u7167","Return to inset"],scrub:["\u539F\u7247\u8FDB\u5EA6","Video position"],clipError:["\u539F\u7247\u6682\u65F6\u65E0\u6CD5\u64AD\u653E","Video unavailable"],source:["\u539F\u7247 \xB7 \u9759\u97F3\u53BB\u5B57","Video \xB7 Text removed, muted"],rebuild:["\u5B9E\u666F\u91CD\u5EFA","Reconstruction"],model:["\u6A21\u62DF\u7A7A\u95F4","Model"],compare:["\u540C\u673A\u4F4D\u5BF9\u7167","Matched views"],hint1:["\u8D70\u8FDB\u623F\u95F4","Walk through the home"],howMove:["\u62D6\u52A8\u73AF\u89C6\uFF0C\u70B9\u51FB\u5730\u9762\u6216\u7528 WASD \u884C\u8D70\u3002\u5DE6\u53F3\u65B9\u5411\u952E\u8F6C\u8EAB\uFF0C\u6EDA\u8F6E\u7F29\u653E\uFF0CH \u9690\u85CF\u63A7\u4EF6\u3002\u70B9\u5DE6\u4E0A\u89D2\u7684\u623F\u95F4\u540D\uFF0C\u5F00\u542F\u300C\u6B65\u884C\u524D\u5F80\u300D\u540E\u9009\u623F\u95F4\u6216\u6309\u6570\u5B57 1\u20139\uFF0C\u5373\u53EF\u6CBF\u9014\u8D70\u8FC7\u53BB\u3002","Drag to look. Click the floor or use WASD to walk. Turn with \u2190 \u2192, zoom with the wheel and hide controls with H. For a continuous walk, open the room menu at top left, turn on Walk there and choose a room or press 1\u20139."],howTouch:["\u6ED1\u52A8\u73AF\u89C6\uFF0C\u7528\u5DE6\u4E0B\u6447\u6746\u79FB\u52A8\uFF0C\u8F7B\u70B9\u5730\u9762\u53EF\u81EA\u52A8\u7ED5\u884C\u3002\u53CC\u6307\u7F29\u653E\u3002\u70B9\u5DE6\u4E0A\u89D2\u7684\u623F\u95F4\u540D\uFF0C\u5F00\u542F\u300C\u6B65\u884C\u524D\u5F80\u300D\u540E\u9009\u623F\u95F4\uFF0C\u5373\u53EF\u6CBF\u9014\u8D70\u8FC7\u53BB\u3002","Swipe to look. Use the left stick or tap the floor to walk. Pinch to zoom. For a continuous walk, tap the room name at top left, turn on Walk there and choose a room."],howLook:["\u5B9E\u666F\u4E0E\u539F\u7247","Reconstruction and recording"],howLink:["\u70B9\u9876\u90E8\u300C\u52A0\u8F7D\u5B9E\u666F\u300D\u6216\u6309 M \u5F00\u59CB\u4E0B\u8F7D\u3002\u7EA6 1.5 MB \u540E\u53EF\u770B\u5B9E\u666F\uFF0C\u9AD8\u6E05\u7EC6\u8282\u4F1A\u7EE7\u7EED\u52A0\u8F7D\uFF0C\u603B\u8BA1\u7EA6 25 MB\u3002\u70B9 \xD7 \u53EF\u6682\u505C\u3002\u6253\u5F00\u539F\u7247\u53EF\u64AD\u653E\u6216\u62D6\u52A8\u8DDF\u968F\u3002","Tap Load Real or press M for the first view (1.5 MB). HD follows automatically (25 MB total). Tap \xD7 to pause. Play or scrub Video to follow the camera."],howLayout:["\u8BD5\u7740\u91CD\u65B0\u5E03\u7F6E","Try a different layout"],howEdit:["\u70B9\u5BB6\u5177\uFF0C\u5728\u5E73\u9762\u56FE\u6216\u7ACB\u4F53\u6237\u578B\u91CC\u62D6\u52A8\u3002\u4E5F\u53EF\u4EE5\u4ECE\u6E05\u5355\u9009\u53D6\u540E\u5FAE\u8C03\u3002\u5E03\u5C40\u4EC5\u7528\u4E8E\u6A21\u62DF\uFF0C\u53EF\u968F\u65F6\u64A4\u9500\u6216\u590D\u539F\u3002","Choose Furnish and drag items on the plan or dollhouse. Select an item from the list to nudge it. Changes apply in Model only and can be undone or reset."],howKnown:["\u54EA\u4E9B\u5730\u65B9\u662F\u63A8\u5B9A\u7684\uFF1F","What is estimated?"],limits:["\u4EC5\u4F9D\u636E\u4E00\u6BB5\u624B\u673A\u5F55\u50CF\u8FD8\u539F\u3002\u906E\u6321\u5904\u3001\u7269\u4F53\u80CC\u9762\u3001\u7A97\u5916\u5EF6\u4F38\u548C\u53CD\u5C04\u5747\u6709\u63A8\u5B9A\u3002\u6309\u5730\u7816\u8FB9\u957F\u7EA6 60 \u5398\u7C73\u4F30\u7B97\u6BD4\u4F8B\uFF0C\u5C3A\u5BF8\u4E0D\u7528\u4E8E\u65BD\u5DE5\u3002","Reconstructed from one phone recording. Occluded areas, object backs, the extended exterior and reflections are inferred. Scale assumes floor tiles about 60 cm wide. Do not use for construction."],limitsFilm:["\u53BB\u5B57\u89C6\u9891\u5DF2\u9759\u97F3\u3002\u5BF9\u7167\u673A\u4F4D\u7531\u7B80\u5316\u52A8\u753B\u4F30\u7B97\uFF0C\u7EA6 39.7\u201340.7 \u79D2\u7684\u8F6C\u5411\u7531\u76F8\u90BB\u753B\u9762\u63A8\u5B9A\u3002","The clip is muted with overlays removed. Camera matching uses simplified motion. The turn at 39.7\u201340.7 s is inferred."],mapToggle:["\u663E\u793A\u6216\u9690\u85CF\u5C0F\u5730\u56FE","Show or hide mini map"],openPlan:["\u6253\u5F00\u5E73\u9762\u56FE","Open floor plan"],inferred:["\u63A8\u5B9A\u89C6\u89D2","Inferred view"],offPath:["\u6B64\u65B9\u5411\u7684\u5B9E\u62CD\u8F83\u5C11\uFF0C\u90E8\u5206\u7EC6\u8282\u7531\u6A21\u578B\u8865\u5168\u3002","Limited coverage in this direction. The model fills in missing detail."]};function d0(n,t){let e=i=>ih[i]?.[n?1:0]??i;document.title=e("title"),document.documentElement.lang=n?"en":"zh-CN";for(let i of document.querySelectorAll("[data-t]"))i.textContent=e(i.dataset.t);for(let i of document.querySelectorAll("[data-h]"))i.title=e(i.dataset.h),i.setAttribute("aria-label",i.title);for(let i of document.querySelectorAll("[data-icon]"))i.innerHTML=nh(i.dataset.icon);st("lang").textContent=n?"\u4E2D\u6587":"EN",st("instructions").textContent=e(t?"howTouch":"howMove")}var vo=matchMedia("(pointer:coarse)").matches,oh=matchMedia("(prefers-reduced-motion:reduce)").matches,b0=st("stage"),Is=st("view"),_f=st("floorplan"),Ds=document.body,ch=new Ma(_f),rf=new Ma(st("miniMap")),hh=new Ts,ne=new Jc(hh,oh),Ba=[],M0="roomtwin.layout.2",Je=!1,te="walk",en=!1,Fe=!1,Oe=null,Ee={},za=hh,Mn,sr,Ne,Vn,ee,uo,Gi=!0,vf=!0,Va=!1,S0="walk",fo=!vo&&innerWidth>820,rr=!1,wi=null,of=-1,bi=1,Mi=1,Bi=1,ho=1,hn=!0,yf=!0,ls=1,ir=1,w0,af,yi=null,Da=!1,lf=!1,p0=performance.now(),m0=0,g0=0,or=new Set,Na=0,Ua=0,co=null,ki=null,po=null,Vi=new Map,mo=[],k3=new Tn(new N(1.01,2.32,.98),new N(2.29,2.39,2.27)),V3=new di,G3=new jt,x0=!1,cf=!1,ze=n=>ih[n]?.[Je?1:0]??n,go=n=>n[Je?2:1],cs=()=>te==="plan"?ch:Vn,hf=()=>en?{}:Ee;function T0(){try{sessionStorage.setItem(M0,JSON.stringify(Ee))}catch{vf=!1}}function H3(){try{let n=JSON.parse(sessionStorage.getItem(M0)||"{}");kp(n)&&(Ee=n,za=new Ts(Ee)),Je=localStorage.getItem("roomtwin.language")==="en";let t=localStorage.getItem("roomtwin.minimap");t!==null&&(fo=t==="yes")}catch{vf=!1}}function Ln(n,t=2400){clearTimeout(af),st("toast").textContent=n,st("toast").hidden=!1,af=setTimeout(()=>{st("toast").hidden=!0},t)}function Gn(){clearTimeout(w0),st("hint").classList.remove("show")}function Ga(){if(Gn(),ee?.opened||!Va||Ds.classList.contains("clean"))return;let n=wi!==null?ze("arriving")+" "+go(vn[wi])+" \xB7 "+ze("stop"):ze(Fe?"arranging":te==="walk"?vo?"touch":"desktop":te==="doll"?"dolly":"floorTip");st("hint").textContent=n,st("hint").classList.add("show"),wi===null&&(w0=setTimeout(Gn,te==="walk"?6100:3700))}function yo(){for(let n of document.querySelectorAll("#dock [data-mode]"))n.setAttribute("aria-current",te===n.dataset.mode);for(let[n,t]of[["real",en],["sim",!en],["editBtn",Fe],["routeBtn",rr],["mapCheck",fo]])st(n).setAttribute("aria-pressed",t);if(st("mini").hidden=te!=="walk"||!fo||!Gi,st("furniture").hidden=!Fe,st("measure").hidden=te!=="plan",st("mapUI").hidden=te==="walk",st("labels").hidden=Fe,st("here").hidden=Fe,st("pairTitle").textContent=ze(en?"rebuild":"model"),st("inference").hidden=!en||te!=="walk"||!lf||!!ee?.opened,Ds.dataset.view=te,Ds.classList.toggle("editing",Fe),Is.hidden=te==="plan",_f.hidden=te!=="plan",Ne&&(Ne.real=en),Mn&&Mn.applyEdits(hf(),Fe?Oe:null),ne.grid=en?hh:za,!ee?.linked&&ne.resume()&&te==="walk"&&Va&&Ln(ze("movedEye")),!st("mini").hidden){let n=st("miniMap");rf.fit({x:-1,y:-2,w:n.clientWidth+2,h:n.clientHeight+4}),rf.paint({changes:hf(),mini:!0})}ar(!0),un()}function ar(n=!1){let t=ne.pose,e=Ss(t.x,t.z);if(e===1&&t.x>.84&&t.z>3.3&&Math.sin(t.yaw)>.74&&(e=2),e===2&&t.x<1.79&&Math.sin(t.yaw)<.1&&(e=1),!(!n&&of===e)){of=e,st("room").textContent=Je&&Bi<405?["Entry","Living","Dining","Kitchen","Balcony","Hall","Bed 2","Bath","Bed 1"][e]:go(vn[e]);for(let i=0;i<vn.length;i++)for(let s of[st("roomList").children[i],Ba[i]])s?.setAttribute("aria-current",i===e)}}var Ls;function A0(n,t=!1){let e=n.preview?{"photos/ac-label.webp":[0,354],"photos/bamboo.webp":[354,4124],"photos/bath.png":[4124,7452],"photos/cane.webp":[7452,13082],"photos/china.webp":[13082,18076],"photos/closet.webp":[18076,18836],"photos/corner-view.webp":[18836,30950],"photos/curtain.webp":[30950,33642],"photos/cushion.webp":[33642,37288],"photos/door.png":[37288,70160],"photos/embroidery.webp":[70160,71004],"photos/floral.webp":[71004,75430],"photos/fu-tv.png":[75430,77656],"photos/fu.png":[77656,79792],"photos/kitchen-left.png":[79792,85092],"photos/kitchen-right.png":[85092,90030],"photos/knot.png":[90030,96060],"photos/lace.webp":[96060,99992],"photos/letters.png":[99992,104006],"photos/luck.png":[104006,111150],"photos/mice.png":[111150,125116],"photos/pleats.webp":[125116,127328],"photos/poster.webp":[127328,132392],"photos/satin.webp":[132392,133920],"photos/skyline.webp":[133920,181286],"photos/stripe.webp":[181286,184292],"photos/study-view.webp":[184292,195214],"photos/study.png":[195214,199154],"photos/threshold.webp":[199154,202074],"photos/throw.webp":[202074,204320],"photos/tint.png":[204320,217204],"photos/tower.webp":[217204,235664],"photos/util-basin.webp":[235664,239008],"photos/util-basket.webp":[239008,240220],"photos/util-cooker.webp":[240220,241526],"photos/util-energy.webp":[241526,242796],"photos/util-oven.webp":[242796,243350],"photos/util-soap.webp":[243350,243910],"photos/wave.webp":[243910,246554],"photos/weave.webp":[246554,250448],"photos/wood.webp":[250448,251562],"photos/world.webp":[251562,258360],"rooms/entry.webp":[258360,266174],"rooms/living.webp":[266174,276498],"rooms/dining.webp":[276498,282554],"rooms/kitchen.webp":[282554,289932],"rooms/terrace.webp":[289932,305434],"rooms/hall.webp":[305434,312374],"rooms/study.webp":[312374,322338],"rooms/bath.webp":[322338,331428],"rooms/main.webp":[331428,339736],"tone.bin":[339736,340690]}:{"photos/ac-label.webp":[0,1078],"photos/bamboo.webp":[1078,29680],"photos/bath.png":[29680,51646],"photos/cane.webp":[51646,66488],"photos/china.webp":[66488,83592],"photos/closet.webp":[83592,86758],"photos/corner-view.webp":[86758,160110],"photos/curtain.webp":[160110,174984],"photos/cushion.webp":[174984,185414],"photos/door.png":[185414,438086],"photos/embroidery.webp":[438086,440460],"photos/floral.webp":[440460,469466],"photos/fu-tv.png":[469466,497628],"photos/fu.png":[497628,526528],"photos/kitchen-left.png":[526528,556966],"photos/kitchen-right.png":[556966,584664],"photos/knot.png":[584664,616174],"photos/lace.webp":[616174,628212],"photos/letters.png":[628212,649860],"photos/luck.png":[649860,710568],"photos/mice.png":[710568,787172],"photos/pleats.webp":[787172,795370],"photos/poster.webp":[795370,808566],"photos/satin.webp":[808566,815298],"photos/skyline.webp":[815298,1175338],"photos/stripe.webp":[1175338,1186264],"photos/study-view.webp":[1186264,1242204],"photos/study.png":[1242204,1268662],"photos/threshold.webp":[1268662,1280834],"photos/throw.webp":[1280834,1290924],"photos/tint.png":[1290924,1619826],"photos/tower.webp":[1619826,1806546],"photos/util-basin.webp":[1806546,1812624],"photos/util-basket.webp":[1812624,1816824],"photos/util-cooker.webp":[1816824,1820796],"photos/util-energy.webp":[1820796,1824334],"photos/util-oven.webp":[1824334,1826246],"photos/util-soap.webp":[1826246,1827904],"photos/wave.webp":[1827904,1843530],"photos/weave.webp":[1843530,1855304],"photos/wood.webp":[1855304,1860264],"photos/world.webp":[1860264,1880976],"rooms/entry.webp":[1880976,1893972],"rooms/living.webp":[1893972,1909696],"rooms/dining.webp":[1909696,1919620],"rooms/kitchen.webp":[1919620,1931688],"rooms/terrace.webp":[1931688,1954610],"rooms/hall.webp":[1954610,1965936],"rooms/study.webp":[1965936,1981652],"rooms/bath.webp":[1981652,1995796],"rooms/main.webp":[1995796,2009874],"tone.bin":[2009874,2010828],"assets/light/light.png":[2010828,2719272],"assets/light/empty.png":[2719272,3446374]},i=new Map;function s(l){return n[l]?n[l]:n["assets/materials.bin"].subarray(...e[l])}function r(l){return i.has(l)||i.set(l,URL.createObjectURL(new Blob([s(l)],{type:"image/webp"}))),i.get(l)}function o(){for(let[l,c]of i)l.startsWith("rooms/")||(URL.revokeObjectURL(c),i.delete(l))}return{bytes:s,url:r,full:t,preview:n.preview,releaseLights:o,release(){for(let l of i.values())URL.revokeObjectURL(l)}}}function bf(){d0(Je,vo),Oa(),st("roomList").replaceChildren(),st("labels").replaceChildren(),Ba.length=0;for(let t=0;t<vn.length;t++){let e=vn[t],i=document.createElement("button");Ls?.full&&(i.style.backgroundImage='url("'+Ls.url("rooms/"+e[0]+".webp")+'")'),i.textContent=go(e),i.dataset.key=t+1,i.onclick=()=>ff(t,rr),st("roomList").append(i);let s=document.createElement("button");s.textContent=go(e),s.onclick=()=>ff(t,rr),st("labels").append(s),Ba.push(s)}let n=st("item");n.replaceChildren(new Option(ze("choose"),""));for(let t of Hu)n.add(new Option(go(t),t[0]));Ha(),ar(!0),ee?.updateLabels(),st("pairTitle").textContent=ze(en?"rebuild":"model"),un()}function un(){yf=!0,hn=!0,yi=null}function W3(){let n=b0.getBoundingClientRect();if(bi=Math.max(1,Math.round(n.width)),Mi=Math.max(1,Math.round(n.height)),(Bi!==innerWidth||ho!==innerHeight)&&(Bi=innerWidth,ho=innerHeight,ar(!0)),te!=="walk"){let t=st("where").getBoundingClientRect().bottom+9,e=st("dock").getBoundingClientRect().top-13,i=Bi-8;if(Fe){let o=st("furniture").getBoundingClientRect();o.width>Bi*.6||Bi<=820&&ho>=501?e=o.top-7:i=o.left-6}let s=Math.min(Bi*.025,21),r={x:s,y:t,w:Math.max(110,i-2*s+8),h:Math.max(96,e-t)};cs().fit(r,Bi,ho)}ir=Math.min(vo?2:1.7,Math.max(1,devicePixelRatio),Math.sqrt((vo?172e4:258e4)/(bi*Mi)),2310/Math.max(bi,Mi)),te==="doll"&&(ir=Math.min(2.1,Math.max(1.28,devicePixelRatio),Math.sqrt(33e5/(bi*Mi)))),ls=ir,sr&&te!=="plan"&&uf(),yf=!1}function uf(){let n=Math.round(bi*ls),t=Math.round(Mi*ls);(Is.width!==n||Is.height!==t)&&(sr.setSize(n,t,!1),Ne.resize(n,t))}function E0(n,t){let e=ne.pose,[i,s]=n.project(e.x,e.z,.23),[r,o]=n.project(e.x+Math.sin(e.yaw),e.z-Math.cos(e.yaw),.23),l=Math.atan2(r-i,s-o);return st(t).style.transform="translate("+i+"px,"+s+"px) rotate("+l+"rad)",[i,s]}function X3(){if(Fe)return;let n=cs(),[t,e]=E0(n,"here"),i=[];for(let s=0;s<Ba.length;s++){let r=Ba[s],[o,l]=n.project(...Wu[s],.82),c=r.offsetWidth/2,a=r.offsetHeight/2;Math.abs(o-t)<c+17&&Math.abs(l-e)<a+15&&(l=e+(l<e?-1:1)*(a+16));for(let[h,u,f,d]of i)Math.abs(h-o)<f+c+3&&Math.abs(u-l)<d+a+3&&(l=u+(l<u?-1:1)*(d+a+3));i.push([o,l,c,a]),r.style.transform="translate("+Math.round(o-c)+"px,"+Math.round(l-a)+"px)",r.style.visibility=o>c&&o<Bi-c&&l>a+12&&l<ho-a?"visible":"hidden"}te==="plan"&&(st("measure").firstChild.style.width=ch.scale+"px")}function Si(n){st("roomPanel").hidden=!n,st("roomBtn").setAttribute("aria-expanded",n),n&&(Gn(),Ps())}function q3(){let n=st("full");n.dataset.h=document.fullscreenElement?"exitFull":"full",n.dataset.icon=document.fullscreenElement?"compact":"full",n.title=ze(n.dataset.h),n.setAttribute("aria-label",n.title),n.innerHTML=nh(n.dataset.icon),un()}function xo(n){n&&(Si(!1),ee?.opened&&ee.toggle(!1),Gn()),Ds.classList.toggle("clean",n),st("restore").hidden=!n,un()}function Ps(){or.clear(),Na=Ua=0,co=null,st("stick").firstChild.style.transform="",ne.vx=ne.vz=0}function lr(){wi!==null&&(wi=null,Gn()),ne.resetMotion()}function Y3(){ee?.linked&&ee.follow(!1)}function bo(){Gn(),lr(),Y3()}function Hi(n,t=!0){!Gi&&n!=="plan"||(n!=="walk"&&Ps(),Fe&&n==="walk"&&(Fe=!1,Oe=null),Si(!1),lr(),ee?.opened&&n!=="walk"&&ee.toggle(!1),te=n,Vn?.set(te==="doll"),yo(),t&&Ga())}function ff(n,t=!1){if(!Gi)return;Ps(),ee?.expanded&&ee.expand(!1),bo(),Hi("walk",!1);let e=Kc(n,ne.grid);if(t){if(!ne.go([e.x,e.z],[e.yaw,e.pitch])){Ln(ze("unavailable"));return}wi=n,Ga()}else C0(),Object.assign(ne.pose,e),ne.zoom=1,ar(!0),un()}function C0(){oh||st("fade").animate([{opacity:.4},{opacity:0}],{duration:260,easing:"ease-out"})}function df(n){if(n&&Ne&&!Ne.available){I0();return}!!0||!Ne||en===n||n&&!Ne.available||(ee?.linked||lr(),en=n,te!=="walk"?Hi("walk",!1):yo(),Object.keys(Ee).length&&Ln(ze(n?"original":"moving")))}function Z3(n){uo=n,ee=f0(uo,{getPose:()=>ne.pose,setPose:t=>{lr(),Gn(),Object.assign(ne.pose,t),hn=!0},onRelease:()=>{ne.resume()&&Ln(ze("movedEye")),un()},onLayout:()=>{un(),ar(!0)},tip:Ln,t:ze,el:st,icon:nh})}function R0(){ee&&(Ds.classList.contains("clean")&&xo(!1),te!=="walk"&&Gi&&Hi("walk",!1),Si(!1),Gn(),lr(),ee.toggle())}function Ha(){st("item").value=Oe||"";for(let n of st("nudges").children)n.disabled=!Oe;st("resetItem").disabled=!Oe||!Ee[Oe],st("undo").disabled=mo.length===0,st("resetAll").disabled=!Object.keys(Ee).length,st("editHint").textContent=ze(vf?"modelTip":"unsaved")}function J3(){S0=te,en=!1,Fe=!0,ee?.opened&&ee.toggle(!1),Hi(te==="walk"?"plan":te,!1),Ha(),Ga()}function pf(){Fe=!1,Oe=null,Hi(S0==="walk"?"walk":te,!1),Gn()}function Mf(n){Oe=n,Ha(),Mn?.applyEdits(Ee,n),hn=!0,Gn()}function ka(n){n===Ee||JSON.stringify(n)===JSON.stringify(Ee)||(mo.push(n),mo.length>75&&mo.shift(),T0(),Ha())}function mf(n,t){Ee=n,za=t||new Ts(n),ne.grid=za,Mn?.applyEdits(Ee,Oe),hn=!0}function Fa(n,t,e=!1){let i=Vp(Ee,Oe,n,t);return i?(mf(i.changes,i.grid),!0):(e||Ln(ze("collide"),1450),!1)}function P0(n,t){if(!Oe)return;let[e,i]=Ee[Oe]||[0,0],s=Ee;Fa(e+n*.05,i+t*.05)&&ka(s)}function K3(n,t,e){let[i,s]=cs().floorPoint(t,e,n.height),r=n.offset[0]+i-n.orig[0],o=n.offset[1]+s-n.orig[1],[l,c]=Ee[Oe]||[0,0];if(Math.hypot(r-l,o-c)<.006)return;let a=Math.min(45,Math.ceil(Math.hypot(r-l,o-c)/.044));n.blocked=!1;for(let h=1;h<=a;h++){let u=l+(r-l)*h/a,f=c+(o-c)*h/a;if(!Fa(u,f,!0)){let[d,m]=Ee[Oe]||[0,0],_=!1;if(Math.abs(u-d)>.005&&(_=Fa(u,m,!0)),Math.abs(f-m)>.005&&(_=Fa((Ee[Oe]||[0,0])[0],f,!0)||_),!_){n.blocked=!0;break}}}}function $3(n,t){if(!Gi||Fe)return;let e=cs(),[i,s]=e.floorPoint(n,t),[r,o]=ne.grid.safe(i,s);if(Math.hypot(r-i,o-s)>.92)return;let l=Kc(Ss(r,o),ne.grid);Hi("walk",!1),C0(),Object.assign(ne.pose,l,{x:r,z:o}),ar(!0),un()}function ah(n,t,e){if(te==="walk"){if(ee?.expanded)return;bo(),ne.magnify(n)}else cs().magnify(n,t,e),un(),Gn();hn=!0}function Sf(n){let t=b0.getBoundingClientRect();return[n.clientX-t.left,n.clientY-t.top]}function j3(n){if(n.button!==0&&n.button!==2&&n.button!==1)return;let[t,e]=Sf(n);if(!st("roomPanel").hidden){Si(!1);return}if(ee?.expanded){ee.expand(!1);return}if(!Va||st("help").open)return;if(n.preventDefault(),Gn(),yi=null,n.currentTarget.setPointerCapture(n.pointerId),Vi.set(n.pointerId,[t,e]),Vi.size>1){let[s,r]=[...Vi.values()];po=Math.max(5,Math.hypot(r[0]-s[0],r[1]-s[1])),ki?.id&&ka(ki.before),ki=null;return}let i=ki={pointer:n.pointerId,x:t,y:e,startX:t,startY:e,moved:!1,pan:n.button!==0||n.shiftKey,interrupted:!!ne.path.length||!!ne.turning};if(te==="walk"){bo();return}if(Fe){let[s,r]=cs().floorPoint(t,e),o=te==="plan"?[ch.itemAt(s,r,Ee),0]:Vn.pick(t,e);o?.[0]&&(Mf(o[0]),Object.assign(i,{id:Oe,offset:Ee[Oe]||[0,0],orig:cs().floorPoint(t,e,o[1]),height:o[1],before:Ee}))}}function Q3(n){let[t,e]=Sf(n);if(!Vi.has(n.pointerId)){te==="walk"&&n.pointerType==="mouse"&&!ee?.linked&&!ne.path.length&&!or.size&&(yi=[t,e]);return}if(Vi.set(n.pointerId,[t,e]),Vi.size===2&&po!==null){let[s,r]=[...Vi.values()],o=Math.max(5,Math.hypot(r[0]-s[0],r[1]-s[1]));ah(o/po,(r[0]+s[0])*.5,(r[1]+s[1])*.5),po=o;return}let i=ki;!i||i.pointer!==n.pointerId||!i.moved&&Math.hypot(t-i.startX,e-i.startY)<(vo?6:3)||(i.moved=!0,te==="walk"?ne.look(t-i.x,e-i.y,bi,Mi):i.id?K3(i,t,e):te==="plan"||i.pan?(cs().pan(t-i.x,e-i.y),un()):(Vn.orbit(t-i.x,e-i.y),un()),i.x=t,i.y=e,hn=!0)}function tv(n){Vi.delete(n.pointerId),Vi.size<2&&(po=null);let t=ki;if(!t||t.pointer!==n.pointerId||(ki=null,t.id&&(ka(t.before),t.blocked&&t.before===Ee&&Ln(ze("collide"),1350)),n.type!=="pointerup"||t.moved||t.interrupted||t.pan))return;let[e,i]=Sf(n);if(te!=="walk")Fe?t.id||Mf(null):$3(e,i);else{let s=ne.cursorAt(e,i,bi,Mi);s&&!ne.go(s)&&Ln(ze("unavailable"))}}var ev=new Set(["KeyA","KeyD","KeyW","KeyS","KeyQ","KeyE","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"]);function nv(n){if(!(n.altKey||n.metaKey||n.ctrlKey||st("help").open)){if(n.code==="Escape"){if(!st("roomPanel").hidden){Si(!1);return}Ds.classList.contains("clean")?xo(!1):ee?.expanded?ee.expand(!1):ee?.opened?ee.toggle(!1):Fe?pf():te!=="walk"?Hi("walk",!1):bo();return}if(!(n.target.matches("select")||n.target.matches("input")&&n.code.startsWith("Arrow")||n.code==="Space"&&n.target.matches("button"))){if(ev.has(n.code)){if(n.preventDefault(),Fe&&Oe&&n.key.startsWith("Arrow")){let t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[n.key];t&&P0(...t);return}te==="walk"?(bo(),Si(!1),or.add(n.code),yi=null):te==="doll"&&(Vn.orbit(n.key==="ArrowRight"?8:n.key==="ArrowLeft"?-8:0,n.key==="ArrowUp"?7:n.key==="ArrowDown"?-7:0),un());return}n.code.startsWith("Shift")&&or.add(n.code),!n.repeat&&(+n.key>0&&+n.key<=9&&ff(+n.key-1,rr),n.code==="KeyH"&&xo(!Ds.classList.contains("clean")),n.code==="KeyM"&&df(!en),n.code==="KeyF"&&st("full").click(),n.code==="KeyV"&&R0(),n.code==="KeyP"&&Hi(te==="plan"?"walk":"plan"),n.code==="Space"&&ee?.opened&&(n.preventDefault(),ee.togglePlay()))}}}function iv(){for(let t of[_f,Is])t.onpointerdown=j3,t.onpointermove=Q3,t.onpointerup=t.onpointercancel=t.onlostpointercapture=tv,t.onpointerleave=()=>yi=null,t.oncontextmenu=e=>e.preventDefault(),t.onwheel=e=>{e.preventDefault(),ah(Math.exp(-xe(e.deltaY,-180,180)*.0015),e.clientX,e.clientY)};let n=st("stick");n.onpointerdown=t=>{co===null&&(co=t.pointerId,bo(),Si(!1),n.setPointerCapture(t.pointerId),n.onpointermove(t))},n.onpointermove=t=>{if(t.pointerId!==co)return;let e=n.getBoundingClientRect(),i=e.width*.295,s=(t.clientX-e.left-e.width*.5)/i,r=(t.clientY-e.top-e.height*.5)/i,o=Math.max(1,Math.hypot(s,r));Na=s/o,Ua=r/o,n.firstChild.style.transform="translate("+Na*i+"px,"+Ua*i+"px)"},n.onlostpointercapture=n.onpointerup=n.onpointercancel=t=>{co===t.pointerId&&(Na=Ua=0,co=null,n.firstChild.style.transform="")},window.onkeydown=nv,window.onkeyup=t=>or.delete(t.code),window.onblur=()=>{Ps(),Vi.clear(),ki=null,po=null},document.addEventListener("visibilitychange",()=>{document.hidden?(Ps(),ee?.pause()):un()}),window.addEventListener("resize",un),window.visualViewport?.addEventListener("resize",un),document.addEventListener("fullscreenchange",q3),Is.addEventListener("webglcontextlost",t=>{t.preventDefault(),cf=!0,Ps(),lr(),ee?.pause(),Ne?.releaseTargets?.();for(let e of Mn?.mirrors??[])e.rt.dispose();Vn?.shadow?.dispose(),Mn&&(Mn.uniforms.sunMap.value=null,Mn.uniforms.sunReady.value=0),Ln(ze("recovering"),9e3)}),Is.addEventListener("webglcontextrestored",()=>{cf=!1,Ps(),un(),ih.recovering.includes(st("toast").textContent)&&(st("toast").hidden=!0)})}function sv(){for(let n of document.querySelectorAll("#dock [data-mode]"))n.onclick=()=>Hi(n.dataset.mode);st("lang").onclick=()=>{Je=!Je;try{localStorage.setItem("roomtwin.language",Je?"en":"zh")}catch{}bf(),Ga()},st("real").onclick=()=>df(!0),st("sim").onclick=()=>df(!1),st("roomBtn").onclick=()=>Si(st("roomPanel").hidden),st("closeRooms").onclick=()=>Si(!1),st("routeBtn").onclick=()=>{rr=!rr,st("routeBtn").setAttribute("aria-pressed",rr)},document.addEventListener("pointerdown",n=>{!st("roomPanel").hidden&&!n.target.closest("#roomPanel,#where,#stage")&&Si(!1)}),st("mini").onclick=()=>Hi("plan"),st("editBtn").onclick=()=>Fe?pf():J3(),st("editDone").onclick=pf,st("item").onchange=n=>{Mf(n.target.value||null),n.target.blur()};for(let n of st("nudges").children)n.onclick=()=>P0(...n.dataset.step.split(",").map(Number));st("undo").onclick=()=>{mo.length&&(mf(mo.pop()),T0(),Ha())},st("resetItem").onclick=()=>{if(!Oe||!Ee[Oe])return;let n=Ee;Fa(0,0)&&(ka(n),Ln(ze("resetItem"),1200))},st("resetAll").onclick=()=>{let n=Ee;mf({},hh),ka(n),Ln(ze("resetDone"),1500)},st("guide").onclick=()=>{Ps(),Gn(),Si(!1),lr(),ee?.pause(),st("help").showModal()},st("help").onclick=n=>{n.target===n.currentTarget&&st("help").close()},st("closeHelp").onclick=()=>st("help").close(),st("mapCheck").onclick=()=>{fo=!fo;try{localStorage.setItem("roomtwin.minimap",fo?"yes":"no")}catch{}st("help").close(),yo()},st("hideUI").onclick=()=>xo(!0),st("clear").onclick=()=>{st("help").close(),xo(!0)},st("restore").onclick=()=>xo(!1),st("zoomIn").onclick=()=>ah(1.22),st("zoomOut").onclick=()=>ah(.82),st("recenter").onclick=()=>{cs().reset(),un()},st("filmBtn").onclick=R0,document.fullscreenEnabled||(st("full").hidden=!0),st("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():document.fullscreenEnabled&&await document.documentElement.requestFullscreen()}catch{st("full").hidden=!0}}}function rv(n){if(ee?.linked||!Gi||te!=="walk")return!1;let t=(o,l)=>+(or.has(o)||or.has(l)),e=t("KeyW","ArrowUp")-t("KeyS","ArrowDown")-Ua,i=t("KeyD")-t("KeyA")+Na,s=t("KeyE","ArrowRight")-t("KeyQ","ArrowLeft"),r=ne.update(n,e,i,s,t("ShiftLeft","ShiftRight"));return wi!==null&&!ne.target&&(Gn(),Ln(ze("reached")+" "+go(vn[wi]),1480),wi=null,hn=!0),r}var _0=null;function ov(n){if(yi&&_0===yi&&!n&&!ne.path.length)return;_0=yi;let t=ne.path.length&&wi===null?ne.path.at(-1):yi&&!ki&&!ee?.expanded?ne.cursorAt(...yi,bi,Mi):null,e=t?ne.ring(t,bi,Mi):"";e&&(st("pathLight").setAttribute("d",e),st("pathShadow").setAttribute("d",e)),!!e!==Da&&(Da=!!e,st("target").classList.toggle("visible",Da))}function av(n){if(!en||!uo||ee?.opened||n-g0<220){(ee?.opened||!en)&&!st("inference").hidden&&(st("inference").hidden=!0);return}g0=n;let t=ne.pose,[e,i,,s,r,o,,l]=uo.frames[sf(uo,t)],c=Math.hypot(t.x-i,t.z-s),a=Math.hypot($r(t.yaw-r*jr),t.pitch+o*jr),h=l==="spline"||c>.73||a>.67;(h!==lf||st("inference").hidden===h)&&(lf=h,st("inference").hidden=!h)}var rh=16,sh=0,v0=!1,y0=0;function gf(n){if(hd131.skipFrame())return;let t=n-p0,e=Math.min(.058,Math.max(1e-4,t*.001));if(p0=n,cf&&te!=="plan"){requestAnimationFrame(gf);return}yf&&W3();let i=rv(e),s=hn||i;if(ee?.tick(s),te==="walk"&&Gi){(s||hn)&&(ar(),st("mini").hidden||E0(rf,"miniHere")),av(n);let r=ne.projection(bi,Mi,ee?.expanded?ee:null);(yi||ne.path.length||Da)&&ov(i||hn);let o=i||!!ki?.moved||ee?.linked&&!st("clip").paused;if(o?(y0=n,v0&&t<210&&(rh=rh*.88+t*.12,sh++),sh>20&&rh>34&&ls>.65*ir&&(ls=Math.max(.64*ir,ls*.81),uf(),sh=0,hn=!0)):ls!==ir&&n-y0>460&&(ls=ir,uf(),hn=!0,sh=0),v0=o,s||hn){let l=ne.pose;x0=(l.x<3.36&&(l.z<5.15||l.x<1.3)||l.x<4.54&&l.z>2.36&&l.z<3.32)&&V3.setFromProjectionMatrix(G3.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)).intersectsBox(k3)}(s||hn||!oh&&x0&&n-m0>32)&&(Mn.spin(oh?.77:n*.0094%(2*Math.PI)),hd131.timing.render(_o,en,()=>Ne.render(r)),m0=n)}else hn&&(te==="plan"?ch.paint({changes:hf(),active:Oe,editing:Fe}):Gi&&(Vn.fit(Vn.box,Bi,ho),Ne.render(Vn.camera,!0)),X3(),st("target").classList.remove("visible"),Da=!1);hn=!1,requestAnimationFrame(gf)}function NS(){let{x:n,y:t,z:e,yaw:i,pitch:s,roll:r}=ne.pose;return{ready:Va,level:_o,pose:{x:n,y:t,z:e,yaw:i,pitch:s,roll:r},room:of,view:te,real:en,available:!!Ne?.available,route:wi,walking:!!ne.path.length,active:Oe,editing:Fe,changes:structuredClone(Ee),blocked:Kn(n,e,ne.grid.boxes),film:ee?{frame:ee.frame,linked:ee.linked,expanded:ee.expanded,open:ee.opened}:null,width:bi,height:Mi,ratio:ls,quality:rh}}function lv(){let n=[[0,37,68,366,-1,26,2],[6,37,69,366,-1,27,2],[12,37,69,366,0,28,2],[18,37,69,366,0,28,2],[24,37,69,365,1,28,2],[30,37,69,363,2,28,3],[36,37,68,359,5,28,3],[42,37,68,355,8,28,4],[48,36,68,348,12,26,4],[54,36,69,341,17,25,5],[60,37,69,335,23,24,5],[66,38,68,329,30,23,5],[72,40,68,321,41,20,5],[78,44,69,313,54,18,5],[84,46,69,307,68,17,5],[90,49,69,300,87,17,4],[96,54,69,294,109,17,4],[102,58,69,289,132,19,3],[108,61,69,286,151,21,3],[114,65,69,285,166,22,3],[120,70,69,284,177,21,3],[126,75,70,285,188,20,3],[132,80,69,286,200,21,4],[138,85,69,288,214,22,4],[144,90,69,289,226,20,3],[150,96,69,291,237,19,2],[156,100,69,294,251,18,2],[162,104,68,298,265,16,1],[168,109,68,303,283,14,0],[174,112,69,308,302,13,0],[180,114,69,310,323,13,-1],[186,115,69,311,347,15,-2],[192,116,69,309,-349,18,-3],[198,117,68,307,-325,21,-3],[204,116,67,304,-300,24,-3],[210,114,66,302,-274,27,-2],[216,111,65,300,-247,29,0],[222,105,65,298,-223,29,2],[228,97,65,296,-201,28,3],[234,90,66,293,-180,27,4],[240,83,67,291,-160,25,4],[246,76,67,289,-141,23,4],[252,67,67,287,-121,20,3],[258,58,68,283,-99,20,2],[264,53,68,279,-81,20,0],[270,48,67,274,-65,21,-1],[276,44,67,266,-48,21,-2],[282,41,68,259,-31,23,-2],[288,40,67,252,-14,24,-2],[294,38,67,244,2,25,-1],[300,38,67,236,17,26,0],[306,39,67,228,30,27,0],[312,42,66,220,42,27,1],[318,47,67,212,55,27,1],[324,51,67,204,68,28,1],[330,54,67,197,85,28,1],[336,57,67,191,105,28,1],[342,58,67,190,125,29,1],[348,58,67,192,142,30,0],[354,56,67,195,158,31,1],[360,53,67,198,171,32,1],[366,51,66,201,181,32,1],[372,49,66,203,188,31,2],[378,49,66,204,191,30,1],[384,49,67,204,187,29,1],[390,49,67,203,171,29,0],[396,50,66,201,149,30,-1],[402,52,66,197,124,29,-1],[408,55,66,192,97,28,-1],[414,59,66,186,73,26,0],[420,62,67,180,52,25,0],[426,66,67,175,35,24,1],[432,72,66,169,22,24,1],[438,80,67,162,12,24,2],[444,86,68,155,7,24,1],[450,91,67,146,5,24,1],[456,96,67,136,5,23,0],[462,100,68,126,4,23,0],[468,105,67,116,5,22,0],[474,110,67,105,5,21,0],[480,113,67,94,5,20,-1],[486,114,66,83,6,19,-1],[492,115,67,70,10,18,-1],[498,115,68,59,12,18,-1],[504,116,67,49,14,16,-1],[510,117,67,37,16,16,-1],[516,118,68,28,21,18,0],[522,118,68,20,24,18,0],[528,118,67,10,28,17,0],[534,118,67,3,30,17,0],[540,117,68,-2,16,21,-2],[546,115,67,-6,-17,22,-2],[552,114,67,-11,-49,20,0],[558,115,67,-16,-77,18,3],[564,116,67,-20,-100,19,4],[570,117,67,-21,-120,20,4],[576,117,66,-21,-136,21,4],[582,118,66,-20,-148,25,3],[588,118,65,-18,-154,30,3],[594,119,64,-17,-155,36,3],[600,119,63,-14,-156,40,3],[606,119,63,-10,-168,40,2],[612,118,64,-2,-195,38,0],[618,118,65,6,-232,37,-1],[624,117,66,11,-272,39,-2],[630,118,65,17,-310,40,-1],[636,116,65,23,-338,41,1],[642,112,66,30,-355,40,3],[648,111,66,37,355,39,3],[654,112,65,46,347,37,1],[660,113,65,55,339,34,0],[666,114,67,65,329,30,0],[672,115,66,75,319,27,1],[678,115,66,84,310,24,2],[684,117,68,94,300,23,3],[690,120,67,102,291,22,4],[696,125,67,111,283,21,4],[702,131,67,119,277,21,3],[708,138,67,125,272,21,3],[714,146,66,133,268,22,2],[720,154,67,139,269,22,2],[726,162,67,144,275,24,1],[732,171,66,148,284,24,0],[738,180,67,151,295,25,-1],[744,186,67,155,309,26,-2],[750,191,66,161,324,27,-2],[756,195,67,167,338,27,-2],[762,197,67,172,350,27,-1],[768,200,67,177,355,26,-1],[774,203,67,183,355,24,-2],[780,206,68,190,349,22,-2],[786,209,68,196,336,22,-3],[792,211,68,202,320,21,-3],[798,212,68,210,303,20,-2],[804,212,68,217,285,20,-2],[810,215,68,223,266,20,-3],[816,220,67,228,246,19,-3],[822,225,68,232,224,18,-3],[828,229,69,235,201,17,-4],[834,231,69,236,176,17,-4],[840,231,69,240,151,17,-3],[846,228,69,245,128,18,-3],[852,225,69,249,107,19,-3],[858,222,69,251,89,21,-3],[864,217,69,251,72,23,-2],[870,212,68,251,56,25,-2],[876,208,67,250,43,27,-1],[882,205,67,250,32,27,0],[888,203,66,248,23,28,1],[894,203,66,243,17,28,2],[900,204,66,235,12,28,3],[906,206,66,226,7,27,2],[912,208,67,218,6,27,2],[918,208,66,209,8,27,1],[924,208,66,199,13,26,1],[930,207,67,188,20,25,-1],[936,208,67,179,36,25,-2],[942,210,66,170,57,24,-2],[948,212,67,162,80,23,-3],[954,215,67,158,105,23,-3],[960,219,67,154,132,22,-3],[966,222,68,149,156,23,-3],[972,224,68,146,176,23,-3],[978,226,68,144,187,24,-2],[984,228,68,142,190,22,-2],[990,231,68,142,184,20,-2],[996,234,69,143,173,17,-2],[1002,236,69,144,157,15,-2],[1008,237,69,143,141,13,-2],[1014,238,70,143,123,12,-1],[1020,238,70,142,107,12,0],[1026,237,70,142,92,13,0],[1032,236,69,141,79,15,1],[1038,233,69,142,65,19,2],[1044,227,68,142,51,22,2],[1050,219,68,143,36,25,1],[1056,213,67,143,22,27,1],[1062,208,66,143,11,29,2],[1068,206,66,141,6,29,3],[1074,205,66,137,7,28,3],[1080,206,66,130,12,27,3],[1086,206,66,122,19,25,3],[1092,207,67,115,29,23,3],[1098,206,66,108,40,21,2],[1104,207,66,98,55,20,1],[1110,208,66,91,68,19,0],[1116,209,66,84,80,19,-1],[1122,212,65,76,91,19,-2],[1128,214,65,68,102,18,-2],[1134,216,66,62,115,20,-2],[1140,219,65,56,128,20,-2],[1146,222,65,48,142,19,-3],[1152,224,66,41,157,19,-4],[1158,226,66,37,164,19,-4],[1164,228,66,33,148,19,-4],[1170,230,66,29,113,18,-4],[1176,233,66,26,75,16,0],[1182,236,66,25,38,17,3],[1188,237,66,26,1,18,5],[1194,235,67,28,-37,19,4],[1200,231,67,32,-74,21,3],[1206,227,67,37,-112,22,2],[1212,223,67,42,-149,24,2],[1218,220,67,47,-186,26,2],[1224,217,66,51,-223,29,2],[1230,215,66,56,-256,31,2],[1236,212,66,61,-289,33,3],[1242,209,66,66,-313,33,3],[1248,208,65,74,-324,33,3],[1254,207,65,84,-323,31,2],[1260,205,66,93,-316,30,1],[1266,203,66,102,-303,28,0],[1272,200,66,111,-288,28,0],[1278,196,67,119,-271,27,-1],[1284,192,66,125,-255,27,-1],[1290,187,66,132,-237,27,-2],[1296,183,66,137,-221,27,-3],[1302,177,66,142,-203,28,-3],[1308,169,65,144,-187,27,-3],[1314,158,66,145,-168,27,-2],[1320,149,67,146,-151,26,-2],[1326,140,66,147,-133,26,-1],[1332,129,65,148,-114,24,-1],[1338,120,66,149,-97,23,0],[1344,111,67,150,-82,22,0],[1350,102,66,151,-69,21,0],[1356,92,66,152,-55,20,0],[1362,84,67,155,-41,18,0],[1368,75,66,158,-26,18,0],[1374,68,66,162,-11,18,0],[1380,61,66,167,0,18,-2],[1386,55,66,171,11,19,-3],[1392,49,65,176,20,19,-5],[1398,44,67,182,29,17,-5],[1404,41,68,190,37,15,-5],[1410,39,67,200,46,16,-5],[1416,38,68,210,52,16,-4],[1422,39,68,218,59,16,-3],[1428,40,68,225,64,16,-3],[1434,42,67,233,66,19,-2],[1440,43,66,238,66,21,-2],[1446,42,67,243,64,20,-2],[1452,41,67,247,60,20,-2],[1458,39,67,251,52,22,-2],[1464,39,67,254,44,21,-2],[1470,42,66,259,37,21,-1],[1476,43,66,263,30,21,-1],[1482,43,66,266,24,21,-1],[1488,42,66,270,22,20,-2],[1494,41,67,275,22,18,-2],[1500,37,66,282,22,18,-2],[1506,34,67,290,21,20,-2],[1512,33,67,295,21,20,-2],[1518,32,67,299,23,19,-1],[1524,32,67,303,23,19,0],[1530,32,67,309,25,20,0],[1536,32,66,317,25,22,1],[1542,31,66,323,25,22,1],[1548,30,67,327,26,22,1],[1554,29,68,330,30,22,2],[1560,27,68,333,32,23,2],[1566,24,68,336,34,24,3],[1572,23,67,340,35,24,3],[1578,22,67,342,36,24,3],[1584,22,67,343,38,24,3],[1588,22,67,343,38,24,3]];return{frames:Array.from({length:1589},(e,i)=>{let s=Math.floor(i/6),r=n[s],o=n[s+1],l=r.slice(1).map((c,a)=>{let h=o[a+1]-c,u=a<3?h:h-720*Math.round(h/720);return(c+u*(i-r[0])/(o[0]-r[0]))/(a<3?50:2)});return[i,...l,i>=1191&&i<=1222?"spline":"model"]}),fps:30,intrinsics:[560,360,636]}}var zi=null,xf=!1,_o=-1,lh;function Oa(){let n=!!zi,t=!!Ne?.available,e=st("styleSwitch");if(e.classList.toggle("lite",!t),e.classList.toggle("refining",t&&_o<6),st("sim").hidden=!t,st("real").hidden=n&&!t,st("upgrade").hidden=!n,st("moreDetail").hidden=!t||n||_o===6,st("moreDetail").textContent=Je?"Resume HD":"\u7EE7\u7EED\u9AD8\u6E05",!t){let i=xf?Je?"Retry Real":"\u91CD\u8BD5\u5B9E\u666F":Je?"Load Real":"\u52A0\u8F7D\u5B9E\u666F",s=st("real");s.querySelector("span").textContent=i,s.title=i+" \xB7 "+window.tourLoad.firstSize+" MB \xB7 "+(Je?"HD total ":"\u542B\u9AD8\u6E05\u5171 ")+window.tourLoad.fullSize+" MB",s.setAttribute("aria-label",s.title)}n&&zi.paint()}function hv(n,t,e){let i=new Set,s=new Set;t.dispose(),e.shadow?.dispose();for(let r of n.mirrors)r.rt.dispose();n.scene.traverse(r=>{r.geometry?.dispose(),r.material&&s.add(r.material)});for(let r of s){r.map&&i.add(r.map);for(let o of Object.values(r.uniforms||{}))o.value?.isTexture&&!o.value.isRenderTargetTexture&&i.add(o.value);r.dispose()}for(let r of i)r.dispose()}function I0(n=false){return n?window.hrHD.resume():window.hrHD.start()}async function uv(){H3(),Ds.classList.toggle("public",!!0);for(let i of document.querySelectorAll("[data-public]"))i.hidden=!0;ne.grid=za,lh=await window.tourLoad.scene(),Ls=A0(lh),bf();let n=Promise.resolve(lv()),t={antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1},e=Is.getContext("webgl2",t);if(e)sr=new Hc({canvas:Is,context:e,...t}),Mn=await hd131.initialWorld(),Ls.releaseLights(),ne.bindFurniture(Mn.groups),Ne=hd131.initialPass(await n),Vn=new Sa(Mn,sr),st("packageSize").textContent=(window.tourLoad.firstSize===window.tourLoad.fullSize?"":window.tourLoad.firstSize+" / ")+window.tourLoad.fullSize+" MB",st("moreDetail").onclick=()=>I0(!0),st("cancelUpgrade").onclick=()=>window.hrHD.pause();else{Gi=!1,te="plan",en=!1;for(let i of["roomBtn","walkBtn","dollBtn","styleSwitch","expand","sync"])st(i).hidden=!0;Ln(ze("noWebgl"),8500)}if(n){let i=await n;i?Z3(i):st("filmBtn").hidden=!0}iv(),sv(),yo(),window.tourLoad.render(),hd131.previewBoot||await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i))),Va=!0,gf(performance.now()),window.tourLoad.finish(),Ga();
      window.hrA={
          orientation:()=>({mode:te,yaw:te==="doll"?Vn.turn:te==="plan"?0:ne.pose.yaw}),
        go:()=>ff(6), pose:()=>({...ne.pose}), real:()=>en, level:()=>_o,
        camera(p){
          bo();Hi("walk",false);
          const [x,z]=ne.grid.safe(p.x,p.z);
          if(Math.hypot(x-p.x,z-p.z)>.06)return false;
          Object.assign(ne.pose,p,{x,z});ar(true);un();hn=true;return true
        },
        target(){const i=ln.get("deskChair");return [(i[3]+i[5])/2,(i[4]+i[6])/2]},
        chair:()=>Ee.deskChair||[0,0],
        move(x,z){
          const result=Vp(Ee,"deskChair",x,z);
          if(!result)return false;
          if(en)df(false);
          const prev=Ee;mf(result.changes,result.grid);ka(prev);yo();return true
        },
        placed:()=>Mn.groups.get("deskChair").position.toArray(),
        edited:()=>Object.keys(Ee).length
      };hd131.session.ready(Gi?"":"unsupported")}
const hd131=(()=>{
// All times use the child frame's performance clock. An rAF following a
// submitted real draw is a presentation proxy, not a GPU fence.
function createTiming(onFrame = () => {}) {
  const stats = {
    startedAt: null, firstFrameMs: null, completeMs: null, readyMs: null,
    frames: 0, over50: 0, over100: 0, maxFrameMs: 0, events: []
  }
  let lastTick = null, submitted = 0
  const now = () => performance.now()
  const elapsed = () => now() - stats.startedAt
  function event(name, level, start, details) {
    if (stats.startedAt === null || stats.events.length >= 256) return
    stats.events.push({name, level, startMs: start - stats.startedAt, durationMs: now() - start, ...details})
  }
  function sync(name, level, fn, details) {
    const start = now()
    const result = fn()
    event(name, level, start, details)
    return result
  }
  function render(level, real, fn) {
    if (!real || level <= submitted || stats.startedAt === null) return fn()
    const result = sync('render', level, fn)
    submitted = level
    const end = now()
    requestAnimationFrame(() => {
      event('frame', level, end)
      const ms = elapsed()
      if (stats.firstFrameMs === null) stats.firstFrameMs = ms
      if (level === 6) stats.readyMs = ms
      onFrame(level)
    })
    return result
  }
  return {
    event, sync, render,
    start() {
      if (stats.startedAt === null) stats.startedAt = now()
      lastTick = now()
    },
    suspend() { lastTick = null },
    complete() { stats.completeMs ??= elapsed() },
    tick() {
      if (lastTick === null || stats.readyMs !== null) return
      const t = now(), gap = t - lastTick
      lastTick = t
      stats.frames++
      stats.maxFrameMs = Math.max(stats.maxFrameMs, gap)
      if (gap > 50) stats.over50++
      if (gap > 100) stats.over100++
    },
    get firstFrameMs() { return stats.firstFrameMs },
    snapshot: () => ({...stats, events: stats.events.map(item => ({...item}))})
  }
}

// Compact GPU storage is append-only. CPU positions and the spatial index
// stay in source order so equal-depth points still blend in exactly the same
// order as in the original progressively compacted cloud.
function yieldToInput() {
  return globalThis.scheduler?.yield?.() ?? new Promise(resolve => setTimeout(resolve, 0))
}

function createPointStore(capacity, timing) {
  const maskLength = Math.ceil(capacity / 8)
  const words = new Uint32Array(Math.ceil(capacity / 1024) * 8192)
  const raw = new Uint8Array(words.buffer)
  const slots = new Uint32Array(capacity), xyz = new Float32Array(capacity * 3)
  const bins = new Uint32Array(8192), visible = new Uint32Array(capacity)
  const depths = new Uint16Array(capacity)
  let cells = new Uint32Array(capacity), mask = new Uint8Array(maskLength)
  let previous = null
  const decode = x => x < 4096 ? (x-4096)/64-3 : x > 61440 ? 9+(x-61440)/64 : (x-4096)*(12/57344)-3
  const invalid = () => { throw Object.assign(Error('Invalid point data'), {code:'invalid'}) }

  function validate(chunk, count) {
    const n = (chunk.length-maskLength)/32
    if (!Number.isInteger(n) || n <= 0 || n+count > capacity) invalid()
    if ((capacity & 7) && chunk[maskLength-1] >>> (capacity & 7)) invalid()
    let bits = 0
    for (let i=0; i<maskLength; i++) {
      let b = chunk[i]
      if (b & mask[i]) invalid()
      while (b) { b &= b-1; bits++ }
    }
    if (bits !== n) invalid()
    return n
  }

  async function append(chunk, level, packed = false) {
    // A pause can interrupt the material swap after CPU preparation. Reuse
    // the finished packet on resume, without touching the bitmap twice.
    if (previous?.level === level) return previous
    const begin = performance.now(), count = previous?.count ?? 0
    if (!mask || (!packed && level !== (previous?.level ?? 0)+1)) invalid()
    let add
    if (packed) {
      if (count || level !== 6 || chunk.length !== capacity*32+16) invalid()
      const h = new DataView(chunk.buffer, chunk.byteOffset)
      if (h.getUint32(0,true) !== 0x32535452 || h.getUint32(4,true) !== capacity ||
          h.getUint32(8,true) !== 32 || h.getUint32(12,true) !== 2) invalid()
      add = capacity
    } else add = validate(chunk, count)
    const total = count+add
    if ((level === 6) !== (total === capacity)) invalid()
    if (packed) raw.set(chunk.subarray(16))
    let row = 0, slice = performance.now()
    for (let i=0; i<capacity; i++) {
      if ((i & 16383) === 0 && performance.now()-slice > 5) {
        await yieldToInput()
        slice = performance.now()
      }
      if (!packed && !(chunk[i >> 3] & (1 << (i & 7)))) continue
      const index = count+row, offset = index*32
      if (!packed) {
        for (let k=0; k<32; k++) raw[offset+k] = chunk[maskLength+k*add+row]
        raw[offset+16] += raw[offset+17]
        raw[offset+18] += raw[offset+17]
      }
      slots[i] = index+1
      row++
    }
    timing.event('assemble', level, begin, {points:add})
    const indexStart = performance.now()
    // Only new points need coordinate decoding. Cells are rebuilt from small
    // integer keys and can merge across old and newly received source spans.
    let grid = new Float32Array(Math.min(total, 16384)*5)
    let used = 0, last = -1
    for (let i=0; i<capacity; i++) {
      if ((i & 16383) === 0 && performance.now()-slice > 5) {
        await yieldToInput()
        slice = performance.now()
      }
      const slot = slots[i]-1
      if (slot < 0) continue
      if (slot >= count) {
        const xy = words[slot*8], z = decode(words[slot*8+1] & 65535)
        const x = decode(xy & 65535), y = decode(xy >>> 16)
        xyz[i*3] = x; xyz[i*3+1] = y; xyz[i*3+2] = z
        cells[i] = ((Math.floor(x*3)+256)<<20) | ((Math.floor(y*3)+256)<<10) | (Math.floor(z*3)+256)
      }
      const key = cells[i]
      if (key !== last) {
        if (used === grid.length) {
          const larger = new Float32Array(Math.min(used*2, total*5))
          larger.set(grid)
          grid = larger
        }
        grid[used++] = ((key >>> 20)-255.5)/3
        grid[used++] = (((key >>> 10) & 1023)-255.5)/3
        grid[used++] = ((key & 1023)-255.5)/3
        grid[used++] = i
        used++
        last = key
      }
      grid[used-1] = i+1
    }
    if (total === capacity) { cells = null; mask = null }
    else for (let i=0; i<maskLength; i++) mask[i] |= chunk[i]
    timing.event('index', level, indexStart, {points:add, cells:used/5})
    previous = {level, count:total, capacity, words, sort:makeSort(grid.subarray(0,used), total)}
    return previous
  }

  function makeSort(grid, count) {
    let prev = [], drawn = 0
    return (camera, refresh, order) => {
      const m = camera.matrixWorldInverse.elements, q = camera.projectionMatrix.elements
      const tx = 1/q[0], ty = 1/q[5], p = camera.position
      if (!refresh && prev.length &&
          Math.abs(prev[0]-m[2])+Math.abs(prev[1]-m[6])+Math.abs(prev[2]-m[10]) < .007 &&
          Math.abs(prev[3]-p.x)+Math.abs(prev[4]-p.y)+Math.abs(prev[5]-p.z) < .05 &&
          prev[6] === tx && prev[7] === ty) return drawn
      prev = [m[2],m[6],m[10],p.x,p.y,p.z,tx,ty]
      const m0=m[0],m1=m[1],m2=-m[2],m4=m[4],m5=m[5],m6=-m[6],m8=m[8],m9=m[9],m10=-m[10]
      const sx=p.x,sy=p.y,sz=p.z,marginX=.59*Math.hypot(1,tx),marginY=.59*Math.hypot(1,ty)
      let k = 0
      bins.fill(0)
      for (let i=0; i<grid.length; i+=5) {
        const x=grid[i]-sx,y=grid[i+1]-sy,z=grid[i+2]-sz
        const d=m2*x+m6*y+m10*z
        if (d<-.33 || Math.abs(m0*x+m4*y+m8*z)>d*tx+marginX || Math.abs(m1*x+m5*y+m9*z)>d*ty+marginY) continue
        for (let j=grid[i+3], end=grid[i+4]; j<end; j++) {
          const slot = slots[j]-1
          // Unfilled positions and an uncommitted layer are invisible.
          if (slot < 0 || slot >= count) continue
          const a=xyz[j*3]-sx,b=xyz[j*3+1]-sy,c=xyz[j*3+2]-sz
          const depth=m2*a+m6*b+m10*c
          if (depth<.05 || Math.abs(m0*a+m4*b+m8*c)>depth*tx+.27 || Math.abs(m1*a+m5*b+m9*c)>depth*ty+.27) continue
          const bin = Math.min(8191, (depth*620/(1+.057*depth))|0)
          visible[k]=slot; depths[k++]=bin; bins[bin]++
        }
      }
      let sum = 0
      for (let i=0; i<bins.length; i++) { const n=bins[i]; bins[i]=sum; sum+=n }
      for (let i=0; i<k; i++) order.array[bins[depths[i]]++] = visible[i]
      order.clearUpdateRanges()
      if (k) { order.addUpdateRange(0,k); order.needsUpdate=true }
      drawn = k
      return k
    }
  }
  return {append}
}

// The Three.js revision shipped by A supports CPU DataTexture -> texture
// subcopies. Allocate immutable storage once, then update just the new rows.
// Keep the CPU backing image complete for WebGL context restoration.
function createUpload(renderer, texture, makeTexture) {
  let uploaded = 0
  return packet => {
    if (!uploaded) {
      texture.source.dataReady = false
      texture.needsUpdate = true
      try { renderer.initTexture(texture) }
      finally { texture.source.dataReady = true }
    }
    const from = Math.floor(uploaded/1024), to = Math.ceil(packet.count/1024)
    const pixels = packet.words.subarray(from*8192,to*8192)
    const source = makeTexture(pixels,to-from)
    renderer.copyTextureToTexture(source, texture, null, {x:0,y:from})
    uploaded = packet.count
    return pixels.byteLength
  }
}

function hdError(code) {
  return Object.assign(Error(code), {code})
}

function hdJobs(bytes, versions, gzip) {
  const jobs = []
  function add(level, path, kind, limit = 0) {
    jobs.push({
      level, kind, limit, size:bytes[path], url:'/roomtwin-tour/'+path+'?v='+versions[path],
      offset:0, high:0, wire:0, attempts:0
    })
  }
  if (gzip) {
    add(0,'assets/preview.bin','materials')
    for (let n=0; n<6; n++) add(n+1,'assets/part-'+n+'.bin','points',bytes['assets/space.bin']+92500)
  } else add(6,'assets/space.bin','points')
  add(gzip?3:6,'assets/materials.bin','materials')
  add(gzip?3:6,gzip?'assets/probes-gz.bin':'assets/light/probes.bin','probes',gzip?bytes['assets/light/probes.bin']:0)
  return jobs.sort((a,b)=>a.level-b.level)
}

async function readJob(job, signal, progress, timing, {request = fetch, idle = 12000, backoff = 320} = {}) {
  const buffer = job.buffer ??= new Uint8Array(job.size)
  for (let n=0; n<3; n++) {
    if (signal.aborted) throw hdError('aborted')
    const start = performance.now(), controller = new AbortController()
    const abort = () => controller.abort()
    signal.addEventListener('abort',abort,{once:true})
    let timer, deadline = false, failed = false
    const arm = () => {
      clearTimeout(timer)
      timer = setTimeout(() => { deadline=true; abort() }, idle)
    }
    const offset = job.offset, before = job.wire
    job.attempts++
    try {
      arm()
      const response = await request(job.url, {
        cache:offset ? 'no-store' : job.reload ? 'reload' : 'force-cache',
        headers:offset ? {Range:'bytes='+offset+'-'} : {}, signal:controller.signal
      })
      if (response.status === 200) job.offset = 0
      else if (response.status === 206) {
        const range = response.headers.get('Content-Range') || ''
        if (range !== 'bytes '+offset+'-'+(job.size-1)+'/'+job.size) throw hdError('range')
      } else if (response.status === 416) throw hdError('range')
      else if ([400,401,403,404,410].includes(response.status)) throw hdError('unavailable')
      else throw hdError('network')
      const reader = response.body.getReader()
      for (;;) {
        arm()
        const {value, done} = await reader.read()
        if (signal.aborted) throw hdError('aborted')
        if (done) break
        job.wire += value.length
        if (value.length+job.offset > buffer.length) throw hdError('invalid')
        buffer.set(value,job.offset)
        job.offset += value.length
        job.high = Math.max(job.offset,job.high)
        progress()
      }
      if (job.offset !== job.size) throw hdError('network')
      return buffer
    } catch (error) {
      failed = true
      abort()
      if (signal.aborted) throw hdError('aborted')
      if (job.offset === job.size || error.code === 'range' || error.code === 'invalid') {
        job.offset = 0
        job.reload = true
      }
      if (deadline && n >= 1) throw hdError('timeout')
      if (error.code === 'unavailable' || n === 2) throw hdError('network')
    } finally {
      clearTimeout(timer)
      signal.removeEventListener('abort',abort)
      timing.event('download',job.level,start,{kind:job.kind,offset,bytes:job.wire-before,failed})
    }
    await new Promise(resolve => {
      const timer = setTimeout(done,backoff*(n+1))
      function done() {
        clearTimeout(timer)
        signal.removeEventListener('abort',done)
        resolve()
      }
      signal.addEventListener('abort',done,{once:true})
    })
  }
}

async function unpack(job, bytes, timing) {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
  const start = performance.now()
  try {
    const reader = stream.getReader(), chunks = []
    let length = 0
    for (;;) {
      const {done,value} = await reader.read()
      if (done) break
      length += value.length
      if (length > job.limit) { reader.cancel().catch(()=>{}); throw hdError('invalid') }
      chunks.push(value)
    }
    if (job.kind === 'probes' && length !== job.limit) throw hdError('invalid')
    const out = new Uint8Array(length)
    let offset = 0
    for (const chunk of chunks) { out.set(chunk,offset); offset += chunk.length }
    timing.event('decode',job.level,start,{kind:job.kind,bytes:length})
    return out
  } catch {
    job.reload = true
    job.offset = 0
    throw hdError('invalid')
  }
}

// Keep a bounded amount of work ahead of the renderer. Wait for the two
// preview assets first, so a large detail layer cannot starve first paint.
function transferQueue(jobs, signal, timing, onProgress, onDecode, options) {
  const lanes = [Promise.resolve(),Promise.resolve()]
  const queue = new Map()
  let lane = 0
  function fetchThrough(level) {
    for (const job of jobs) {
      if (job.level > level || job.done || queue.has(job)) continue
      const i = lane++ % lanes.length
      const result = lanes[i].then(async () => {
        if (signal.aborted) throw hdError('aborted')
        if (!job.data) {
          const bytes = await readJob(job,signal,onProgress,timing,options)
          if (job.limit) onDecode(job.level)
          job.data = job.limit ? await unpack(job,bytes,timing) : bytes
          job.offset = job.high = job.size
          job.buffer = null
        }
      }).catch(error=>error)
      queue.set(job,result)
      lanes[i] = result
    }
  }
  return {
    fetchThrough,
    async take(level) {
      fetchThrough(level)
      const group = jobs.filter(job => job.level===level && !job.done)
      await Promise.all(group.map(async job => {
        const error = await queue.get(job)
        if (error) throw error
      }))
      return Object.fromEntries(group.map(job => [job.kind,job.data]))
    },
    settled: () => Promise.all(lanes)
  }
}


function createSession(adapter, bytes, versions, options = {}) {
  const gzip = options.gzip ?? (typeof DecompressionStream === 'function')
  const jobs = hdJobs(bytes, versions, gzip)
  const total = jobs.reduce((sum,item) => sum+item.size,0)
  let phase = 'idle', level = -1, visibleLevel = -1, error = '', active = false
  let suspended = false, worker = null, transfer = null, points = null
  let lastNotice = 0, booted, bootError = ''
  const boot = new Promise(resolve => { booted = resolve })
  const timing = createTiming(step => {
    visibleLevel = step
    announce()
  })
  function status() {
    const received = jobs.reduce((sum,j) => sum+j.high,0)
    return {
      phase, level, visibleLevel, received, total, active, suspended,
      visible:visibleLevel>0 && !suspended && adapter.real(),
      ratio:phase==='ready' ? 1 : Math.min(.99,received/total),
      paused:phase==='paused', error, firstFrameMs:timing.firstFrameMs,
      transferred:jobs.reduce((sum,j) => sum+j.wire,0)
    }
  }
  function announce() {
    lastNotice = performance.now()
    adapter.update(status())
  }
  function show(value) {
    phase = value
    announce()
  }
  function finish(step) {
    for (const job of jobs) if (job.level === step) {
      job.done = true
      job.data = job.buffer = null
    }
    level = step
    adapter.commit(level)
  }
  async function run(controller) {
    const {signal} = controller
    let target = -1
    const queue = transfer = transferQueue(jobs, signal, timing,
      () => { if (!signal.aborted && performance.now()-lastNotice >= 48) announce() },
      step => { if (!signal.aborted && step === target) show('decode') },options)
    try {
      if (bootError) throw hdError(bootError)
      queue.fetchThrough(gzip ? Math.max(1,level+1) : 6)
      for (const step of gzip ? [0,1,2,3,4,5,6] : [6]) {
        if (step <= level) continue
        if (signal.aborted) return
        target = step
        show('download')
        const payload = await queue.take(step)
        if (signal.aborted) return
        if (step > 0) queue.fetchThrough(Math.min(6,step+2))
        else {
          // Cover preview scene construction with the next transfer only
          // after both preview files have arrived. take() owns error reporting.
          queue.take(1).then(() => {
            if (!signal.aborted) queue.fetchThrough(2)
          },()=>{})
        }
        let packet = null
        if (payload.points) {
          show('assemble')
          points ??= createPointStore((bytes['assets/space.bin']-16)/32,timing)
          try { packet = await points.append(payload.points,step,!gzip) }
          catch (e) {
            const bad = jobs.find(j => j.level===step && j.kind==='points')
            bad.data = null
            bad.offset = 0
            bad.reload = true
            throw e
          }
        }
        if (signal.aborted) return
        show('prepare')
        await boot
        if (signal.aborted) return
        if (bootError) throw hdError(bootError)
        const start = performance.now()
        await adapter.apply(step,payload,packet,signal)
        if (signal.aborted) return
        timing.event('prepare',step,start)
        finish(step)
        if (step === 6) timing.complete()
        if (step > 0) {
          show('render')
          // Keep the preview on screen for a paint and never apply several
          // preloaded layers in one task. In model/plan mode the user chose
          // to hide real points, so the transfer may finish off screen.
          await new Promise(requestAnimationFrame)
          if (step === 1 || step === 6) await new Promise(requestAnimationFrame)
        }
      }
      if (signal.aborted) return
      active = false
      show('ready')
    } catch (e) {
      if (!signal.aborted) {
        controller.abort()
        active = false
        timing.suspend()
        error = ['timeout','invalid','network','unsupported','startup'].includes(e.code) ? e.code : 'renderer'
        show('error')
      }
    } finally {
      await queue.settled()
      worker = transfer = null
      if (active) launch()
    }
  }
  function launch() {
    if (worker) return
    worker = new AbortController()
    run(worker)
  }
  function start(force) {
    const shouldNotify = suspended || (force && level>0 && !adapter.real())
    if (suspended) { suspended=false; adapter.wake() }
    if (force) adapter.selectReal()
    if (!active && phase !== 'ready') {
      error = ''
      active = true
      timing.start()
      show('starting')
      launch()
    } else if (shouldNotify && adapter.real()) announce()
    return status()
  }
  function stop(cancel) {
    if (active || cancel && phase !== 'ready') {
      active = false
      worker?.abort()
      timing.suspend()
      error = ''
      if (cancel) for (const j of jobs) if (!j.done && !j.data) {
        j.buffer = null
        j.offset = j.high = 0
      }
      show(level===6 ? 'ready' : cancel ? 'cancelled' : 'paused')
    }
    return status()
  }
  const api = {
    status, start:()=>start(true), resume:()=>start(false),
    pause:()=>stop(false), cancel:()=>stop(true),
    suspend() {
      if (suspended) return status()
      suspended = true
      adapter.halt()
      if (active) stop(false)
      else announce()
      return status()
    },
    measurement:() => ({...timing.snapshot(),transferred:status().transferred,
      requests:jobs.reduce((sum,j) => sum+j.attempts,0)})
  }
  return {
    api, timing,
    get suspended() { return suspended },
    get active() { return active },
    ready(code = '') { bootError = code; booted() },
    async preview() {
      if (!gzip || !active || !transfer) return null
      try {
        const result = await transfer.take(0)
        return active ? result.materials : null
      } catch { return null }
    }
  }
}

// Full and preview A use the same fitted surfaces, camera calibration and
// atlas layout. Only the light probes, photos and lightmaps change. Assemble
// them off-scene and swap all bindings in a single turn. Never touch a frame
// after cancellation. Unrecognised layouts keep the older full-build path.

async function refineSurfaces(world,preview,library,renderer,loader,signal,timing){
  const sources=world?.warmSurfaces
  if(!sources)return false
  const probes=library.bytes('assets/light/probes.bin')
  const a=preview.bytes('tone.bin'),b=library.bytes('tone.bin')
  if(!probes||probes.length<4||new DataView(probes.buffer,probes.byteOffset).getUint32(0,true)!==world.atlas.signature||
     a.length!==b.length||!a.every((v,k)=>v===b[k]))return false

  const incoming=new Map(),slots=new Set(),bindings=[],pending=[],newTextures=[]
  let installed=false
  const from=[['assets/light/light.png',world.uniforms.lm.value],['assets/light/empty.png',world.uniforms.clean.value]]
  for(const [name,request]of sources)from.push(['photos/'+name,await request])
  if(signal.aborted)return false
  const start=performance.now()
  try{
    // Keep the original sampler options. A texture with different dimensions
    // gets a new GL allocation, while its owning shader and mesh stay alive.
    const results=await Promise.allSettled(from.map(async([name,original])=>{
      const tex=await loader.loadAsync(library.url(name))
      newTextures.push(tex)
      for(const k of ['flipY','wrapS','wrapT','colorSpace','generateMipmaps','minFilter','magFilter','anisotropy'])tex[k]=original[k]
      if(tex.image?.decode)await tex.image.decode()
      tex.needsUpdate=true
      incoming.set(original,tex)
    }))
    if(signal.aborted||results.some(r=>r.status==='rejected'))return false
    timing.event('textureDecode',3,start,{textures:incoming.size})
    const geometry=new Set()
    const remember=(obj,key)=>{
      if(!obj||!incoming.has(obj[key]))return
      bindings.push({obj,key,next:incoming.get(obj[key])})
      slots.add(obj[key])
    }
    const uniforms=items=>{for(const slot of Object.values(items||{}))remember(slot,'value')}
    uniforms(world.uniforms)
    world.scene.traverse(o=>{
      if(o.geometry?.hrSources)geometry.add(o.geometry)
      const mat=o.material
      if(mat){remember(mat,'map');uniforms(mat.uniforms)}
    })
    if(!geometry.size||slots.size!==incoming.size)return false
    const now=()=>performance.now()
    const values=Float32Array.from({length:256},(_,k)=>Math.pow(k/255,2.5)/.176)
    const collect=now()
    let slice=collect,vertices=0
    for(const g of geometry){
      const src=g.hrSources,attr=g.attributes.gi
      if(src.length!==attr?.count||attr.itemSize!==3)return false
      const arr=attr.array.slice()
      let dirty=false
      for(let k=0;k<src.length;k++){
        const off=src[k]
        if(!off)continue
        if(off<4||off+2>=probes.length)return false
        dirty=true;vertices++
        for(let j=0;j<3;j++)arr[3*k+j]=values[probes[off+j]]
      }
      if(dirty)pending.push({attr,arr})
      if(now()-slice>5){await yieldToInput();slice=now()}
      if(signal.aborted)return false
    }
    timing.event('probes',3,collect,{vertices})
    const warm=now()
    slice=warm
    for(const tex of newTextures){
      if(signal.aborted)return false
      renderer.initTexture(tex)
      if(now()-slice>5){await yieldToInput();slice=now()}
    }
    timing.event('textureUpload',3,warm)
    if(signal.aborted)return false
    for(const {attr,arr}of pending){
      attr.array.set(arr)
      attr.needsUpdate=true
    }
    for(const {obj,key,next} of bindings)obj[key]=next
    installed=true
    for(const g of geometry)delete g.hrSources
    for(const original of incoming.keys())original.dispose()
    sources.clear();world.warmSurfaces=null
    return true
  }finally{
    if(!installed)for(const tex of newTextures)tex.dispose()
  }
}

// This adapter is inserted into the verified A module. Its short identifiers
// are private bindings of that pinned bundle. The transport, session and
// cloud modules deliberately have no dependency on those bindings.
function attachA(bytes, versions) {
  let fast = false, stopped = false, lastPhase = '', lastLevel = -1
  const session = createSession({
    apply, commit, update,
    real: () => en && te==='walk' && !cf,
    selectReal() {
      if (!Ne?.available) return
      if (Fe) pf()
      if (te!=='walk') Hi('walk',false)
      if (!en) df(true)
    },
    halt() {
      Ps()
      Vi.clear()
      ki = po = null
      ee?.pause()
    },
    wake() {
      un()
      if (stopped) { stopped=false; requestAnimationFrame(gf) }
    }
  },bytes,versions)
  const {timing,api} = session
  window.hrHD = api
  const meter = {
    paint() {
      const state = api.status()
      const pct = Math.floor(state.ratio*100)
      st('upgradeBar').value = pct
      st('upgradePct').textContent = pct+'%'
      st('upgradeLabel').textContent = Ne?.available ? (Je?'HD':'高清') : (Je?'Real':'实景')
      st('upgrade').title = (state.received/1e6).toFixed(1)+' / '+(state.total/1e6).toFixed(1)+' MB'
      const pause = st('cancelUpgrade')
      pause.title = Je?'Pause HD':'暂停高清'
      pause.setAttribute('aria-label',pause.title)
    }
  }
  function update(state) {
    const {phase,level,active} = state
    document.body.dataset.rtHd = active ? 'loading' : phase
    xf = phase==='error'
    zi = active ? meter : null
    if (lastPhase!==phase || lastLevel!==level) {
      if (phase==='starting') { clearTimeout(af); st('toast').hidden=true }
      if (phase==='ready') { meter.paint(); Ln(Je?'HD ready':'高清已就绪') }
      if (phase==='error') Ln(Je?'HD stopped. Retry to continue.':'高清已中断，可重试继续。')
      lastPhase = phase
      lastLevel = level
      Oa()
    } else if (active) meter.paint()
    window.dispatchEvent(new CustomEvent('hrhdchange',{detail:state}))
  }

  async function initialWorld() {
    // On opt-in entry, use the starter lighting directly with preview
    // materials. This skips building, drawing and immediately discarding a
    // second hidden scene. Direct visits retain the original lite boot.
    const preview = await session.preview()
    if (!preview) return Qu(Ls,false)
    const begin = performance.now()
    const library = A0({...lh,preview:true,'assets/materials.bin':preview},true)
    try {
      const world = await Qu(library,true)
      const warm=performance.now()
      const lights=[world.uniforms.lm.value,world.uniforms.clean.value]
      const loaded=await Promise.all([...lights,...(world.warmSurfaces?.values()||[])])
      await Promise.allSettled(loaded.map(tex=>tex.image?.decode?.()))
      let batch=performance.now()
      for(const tex of loaded){
        sr.initTexture(tex)
        if(performance.now()-batch>6){await yieldToInput();batch=performance.now()}
      }
      timing.event('previewUpload',0,warm)
      fast = true
      Ls.release()
      Ls = library
      timing.event('prepare',0,begin,{startup:true})
      return world
    } catch {
      library.release()
      return Qu(Ls,false)
    }
  }
  function initialPass(track) {
    return fast ? nf(sr,Mn,track,Ls.bytes('tone.bin').slice().buffer,true) : nf(sr,Mn,null,null,false)
  }
  async function apply(step, payload, packet, signal) {
    if (step===0 && fast) { lh = null; return }
    if (!payload.materials) {
      if (Ne.available) Ne.refine(packet)
      else if (!await Ne.load(packet)) throw hdError('renderer')
      return
    }
    const library = A0({
      ...(step===0 ? {...lh,preview:true} : {'assets/light/probes.bin':payload.probes}),
      'assets/materials.bin':payload.materials
    },true)
    try {
      if (step===3 && fast && Ne.available && await refineSurfaces(Mn,Ls,library,sr,new sa(),signal,timing)) {
        library.releaseLights()
        Ls.release()
        Ls=library
        Ne.refine(packet)
        for (const [i,button] of Array.from(st('roomList').children).entries()) {
          button.style.backgroundImage = 'url("'+Ls.url('rooms/'+vn[i][0]+'.webp')+'")'
        }
        return
      }
      if (signal.aborted) return
      const world = await Qu(library,true)
      library.releaseLights()
      if (signal.aborted) return
      const pass = nf(sr,world,uo,library.bytes('tone.bin').slice().buffer,true)
      const doll = new Sa(world,sr)
      for (const key of ['turn','tilt','zoom','dx','dz']) doll[key] = Vn[key]
      if (packet) {
        if (Ne.available) await pass.inherit(Ne,packet)
        else if (!await pass.load(packet)) throw hdError('renderer')
      }
      const old = [Mn,Ne,Vn]
      Ls.release()
      Mn = world; Ne = pass; Vn = doll; Ls = library; lh = null
      ne.bindFurniture(Mn.groups)
      Vn.set(te==='doll')
      for (const [i,button] of Array.from(st('roomList').children).entries()) {
        button.style.backgroundImage = 'url("'+Ls.url('rooms/'+vn[i][0]+'.webp')+'")'
      }
      yo()
      hv(...old)
    } finally {
      if (Ls!==library) library.release()
    }
  }
  function commit(step) {
    const first = _o < 1 && Ne.available
    _o = step
    if (first) {
      en = te==='walk' && !Fe
      bf()
      yo()
    }
    hn = true
    Oa()
  }
  function skipFrame() {
    if (session.suspended) { stopped=true; return true }
    timing.tick()
    if (fast && session.active && _o<1 && te==='walk') {
      requestAnimationFrame(gf)
      return true
    }
    return false
  }
  function cloud(renderer, packet, texture, geometry, material, uniforms, scene, order) {
    const upload = createUpload(renderer,texture,(data,rows) => new Qi(data,2048,rows,Gr,an))
    let pending = true
    return {
      get count() { return packet.count },
      dispose() { texture.dispose(); geometry.dispose(); material.dispose() },
      refine(next, depth) {
        packet = next
        uniforms.surfaces.value = depth
        pending = true
      },
      draw(camera,width,height,refresh=false,debug=0) {
        uniforms.debugMode.value = debug
        uniforms.res.value.set(width,height)
        uniforms.clip.value.set(camera.near,camera.far)
        const start = performance.now()
        geometry.instanceCount = packet.sort(camera,refresh || pending,order)
        if (pending) timing.event('sort',packet.level,start)
        const submit = performance.now()
        const uploaded = pending ? upload(packet) : 0
        renderer.render(scene,camera)
        if (pending) timing.event('cloudDraw',packet.level,submit,{visiblePoints:geometry.instanceCount,uploaded})
        pending = false
        return geometry.instanceCount
      }
    }
  }
  return {session, timing, skipFrame, initialWorld, initialPass, cloud, yieldToInput,
    get previewBoot() { return fast }}
}

return attachA({"assets/light/probes.bin":1475311,"assets/materials.bin":3446374,"assets/probes-gz.bin":719580,"assets/space.bin":23679984,"assets/starter.bin":658473,"assets/starter-gz.bin":352258,"assets/preview.bin":340690,"assets/part-0.bin":1198388,"assets/part-1.bin":2870288,"assets/part-2.bin":4156455,"assets/part-3.bin":4169549,"assets/part-4.bin":4179251,"assets/part-5.bin":4042614},{"assets/light/probes.bin":"7d821d7a6b9855","assets/materials.bin":"4b3f8172b23e39","assets/probes-gz.bin":"8da160d15c9c70","assets/space.bin":"1b71be20ba0d1a","assets/starter.bin":"e024cc4fc8fad6","assets/starter-gz.bin":"e2894225fd9a02","assets/preview.bin":"6f589e751ad61b","assets/part-0.bin":"e1b091cf6e98f4","assets/part-1.bin":"a08f6808b4d71d","assets/part-2.bin":"9492db5beeb6fc","assets/part-3.bin":"04086340d7cb6c","assets/part-4.bin":"37cc33f723c5cd","assets/part-5.bin":"6f8acb56b04190"})
})();
if(new URLSearchParams(location.search).get("hd")==="1")window.hrHD.start();
uv().catch(n=>{hd131.session.ready("startup");console.error(n);window.tourLoad.fail()});export{NS as survey};
