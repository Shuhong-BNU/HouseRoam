// Both adapters use +Y up. Normalize B d to -z before crossing the boundary.
export function trusted(f){
 return !!f && [f.scale,f.angle,f.rms,f.check,...(Array.isArray(f.offset)?f.offset:[])].every(Number.isFinite)
   && f.offset?.length===2 && f.scale>.8 && f.scale<1.2 && f.rms>=0 && f.rms<.08 && f.check>=0 && f.check<.12
}
export function convert(f,source,p,vector=false){
 if(!trusted(f)||!['a','b'].includes(source))throw Error('unverified alignment')
 let {x,z,yaw,pitch}=p
 const forward=source==='b',a=forward?f.angle:-f.angle,k=forward?f.scale:1/f.scale
 const [tx,tz]=vector?[0,0]:f.offset
 if(!forward){x-=tx;z-=tz}
 const out={x:k*(x*Math.cos(a)-z*Math.sin(a))+(forward?tx:0),
            z:k*(x*Math.sin(a)+z*Math.cos(a))+(forward?tz:0)}
 if(!vector)Object.assign(out,{yaw:yaw+a,pitch})
 if(!Object.values(out).every(Number.isFinite))throw Error('invalid pose')
 return out
}
export function visibleFields(records,houseId,revision,now=Date.now()){
 const out={}
 for(const r of records){
  if(!r||r.houseId!==houseId||r.revision!==revision||r.status!=='reviewed'||r.accessScope!=='guest'||!['owner','observed','derived'].includes(r.source)
     ||!(Date.parse(r.verifiedAt)<=now)||!(Date.parse(r.expires)>now)||!r.reviewer||r.conflict||r.uncertain)continue
  if(['roomLabel','displayTitle'].includes(r.key)&&typeof r.value==='string'&&r.value.length<=50)out[r.key]=r.value
 }
 return out
}
