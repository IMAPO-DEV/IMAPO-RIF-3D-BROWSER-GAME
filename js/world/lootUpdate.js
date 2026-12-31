function buildLootUpdate(S,SZ,getO7,m7,getIk,b,getNQ,getY){return (C,I,L,z8,W6,V6)=>{
 S.IZ=null;
 // предметы, выброшенные другими игроками: создаём локально по снапшоту хоста
 if(I&&getO7()&&window.__rifSpawnLoot)for(let g of getO7().loot)if(!SZ.some((R)=>R.id===g.id))window.__rifSpawnLoot(g);
 SZ.forEach((R,B)=>{
  let r=C,g=I&&getO7()?getO7().loot.find((a)=>a.id===R.id):void 0;
  if(g&&getO7()&&!R.hooked&&!(R.netHoldUntil&&performance.now()<R.netHoldUntil)){
   R.thrownByMe=false;R.taken=g.taken;R.netHooked=!!g.hooked;R.count=g.count||1;
   // хост авторитет: гость не считает, а плавно тянется к состоянию хоста
   let kk=1-Math.exp(-Math.max(0.001,Math.min(C||0.016,0.05))*(g.thrown||g.hooked?16:10));
   let dd=Math.hypot(g.x-R.g.position.x,g.z-R.g.position.z);
   if(dd>4||R.netSnap){R.g.position.x=g.x;R.g.position.z=g.z;if(typeof g.y==="number")R.g.position.y=g.y;R.g.rotation.set(g.rx||0,g.rotY,g.rz||0);R.netSnap=false}
   else{R.g.position.x+=(g.x-R.g.position.x)*kk;R.g.position.z+=(g.z-R.g.position.z)*kk;
    if(typeof g.y==="number")R.g.position.y+=(g.y-R.g.position.y)*kk;
    let la=(a,b)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*kk;
    R.g.rotation.set(la(R.g.rotation.x,g.rx||0),la(R.g.rotation.y,g.rotY),la(R.g.rotation.z,g.rz||0))}
   R.x=R.g.position.x;R.z=R.g.position.z;
   if(g.thrown){R.thrown=true}
   else{R.thrown=false;R.restY=(typeof g.restY==="number")?g.restY:null;R.restKind=g.restKind||null;R.sunk=!!g.sunk;R.restRot={x:g.rx||0,y:g.rotY,z:g.rz||0}}
   r=getO7().hostTime;
  }
  if(R.g.visible=!R.taken,R.taken)return;
  if(R.netHooked&&g){R.smoothY=R.g.position.y;return} // чужое притягивание: позиция из снапшота как есть, без сглаживания
  if(R.physLocal)return; // позицией владеет Rapier, коррекция покоя отключена
  if(R.thrown)return; // полётом управляет физика броска / снапшот
  if(R.hooked)return; // высотой при подтягивании управляет гарпун
  let restY=R.restKind==="water"?m7(R.x,R.z,r,L)*0.9-0.05+(typeof R.restY==="number"?R.restY:0.28)
   :R.restKind==="raft"?(window.__rifRaftY||0)+(R.restY||0)
   :(typeof R.restY==="number"?R.restY:null);
  if(R.g.position.y=(()=>{let ty=restY!==null?restY:m7(R.x,R.z,r,L)*0.9-0.05;
   if(R.restKind==="water"||!R.restKind){if(typeof R.smoothY!=="number"||Math.abs(R.smoothY-ty)>1.2)R.smoothY=ty;
    R.smoothY+=(ty-R.smoothY)*0.07;return R.smoothY}
   R.smoothY=ty;return ty})(),(z8||W6)&&C-getIk()[B]>30&&Math.hypot(R.x-getY().x,R.z-getY().z)<1.7)getIk()[B]=C,b.current?.splash(0,0.5);
  (R.g.rotation.x=R.restRot?R.restRot.x:R.g.rotation.x,R.g.rotation.z=R.restRot?R.restRot.z:R.g.rotation.z,R.g.rotation.y=R.restRot?R.restRot.y:R.g.rotation.y);
 });
}}
