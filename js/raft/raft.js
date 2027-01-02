var eU,RX;
var RAFT_TILE=1.47;
// каждая плитка уникальна: тип, уровень и свои данные для будущих улучшений
var raftTiles=[
 {gx:-1.5,gz:-0.5,type:"planks",level:1},{gx:-0.5,gz:-0.5,type:"planks",level:1},{gx:0.5,gz:-0.5,type:"planks",level:1},
 {gx:-1.5,gz:0.5,type:"planks",level:1},{gx:-0.5,gz:0.5,type:"planks",level:1},{gx:0.5,gz:0.5,type:"planks",level:1},
 {gx:1.5,gz:-0.5,type:"lantern",level:1}
];
function raftTileCenter(tile){return{x:tile.gx*RAFT_TILE,z:tile.gz*RAFT_TILE}}
function raftContainsLocal(lx,lz,margin){
 margin=margin||0;
 for(let tile of raftTiles){let c=raftTileCenter(tile);
  if(Math.abs(lx-c.x)<=RAFT_TILE/2+margin&&Math.abs(lz-c.z)<=RAFT_TILE/2+margin)return true}
 return false;
}
window.__rifRaftTiles=raftTiles;
window.__rifTileSize=RAFT_TILE;
window.__rifRaftContainsLocal=raftContainsLocal;
function refreshLanternLocal(){let lt=raftTiles.find(function(x){return x.type==="lantern"});
 if(lt){let a=(lt.rot||0)*Math.PI/2,ox=0.45,oz=-0.45;
  window.__rifLanternLocal={x:lt.gx*RAFT_TILE+ox*Math.cos(a)+oz*Math.sin(a),z:lt.gz*RAFT_TILE-ox*Math.sin(a)+oz*Math.cos(a)}}
 else window.__rifLanternLocal=null}
refreshLanternLocal();
var raftGroupRef=null,raftBuildArgs=null;
window.__rifSetRaftTiles=function(tiles){
 if(!Array.isArray(tiles)||!tiles.length)return false;
 let clean=tiles.filter(function(x){return x&&isFinite(x.gx)&&isFinite(x.gz)}).map(function(x){
  return{gx:x.gx,gz:x.gz,type:x.type==="lantern"?"lantern":"planks",level:x.level||1,rot:((x.rot||0)%4+4)%4}});
 if(!clean.length)return false;
 let sig=function(a){return a.map(function(x){return x.gx+","+x.gz+","+x.type+","+(x.rot||0)}).sort().join(";")};
 if(sig(clean)===sig(raftTiles))return true;
 raftTiles.length=0;for(let x of clean)raftTiles.push(x);
 refreshLanternLocal();
 if(raftGroupRef&&raftBuildArgs){
  while(raftGroupRef.children.length){let ch=raftGroupRef.children[0];raftGroupRef.remove(ch);
   if(ch.traverse)ch.traverse(function(o){if(o.geometry&&o.geometry.dispose)o.geometry.dispose()})}
  buildRaftTiles(raftGroupRef,...raftBuildArgs);
 }
 return true;
};
var lanternPivot=null,lanternPivots=[],lanternState={ax:0.06,az:0,vx:0,vz:0,prevVx:0,prevVz:0,prevYaw:null};
function updateLantern(dt,time,raftGroup){
 if(!lanternPivots.length)return;
 dt=Math.min(Math.max(dt||0.016,0.001),0.05);
 let vel=window.__rifRaftVel||{x:0,z:0,yaw:raftGroup?raftGroup.rotation.y:0};
 let yaw=raftGroup?raftGroup.rotation.y:(vel.yaw||0);
 let cs=Math.cos(yaw),sn=Math.sin(yaw);
 // ускорение плота в его локальных осях толкает маятник фонаря
 let accX=(vel.x-lanternState.prevVx)/dt,accZ=(vel.z-lanternState.prevVz)/dt;
 lanternState.prevVx=vel.x;lanternState.prevVz=vel.z;
 let localAccX=accX*cs-accZ*sn,localAccZ=accX*sn+accZ*cs;
 let yawRate=0;
 if(lanternState.prevYaw!==null)yawRate=Math.atan2(Math.sin(yaw-lanternState.prevYaw),Math.cos(yaw-lanternState.prevYaw))/dt;
 lanternState.prevYaw=yaw;
 // ветер: порывы из нескольких синусоид, направление медленно гуляет
 let gust=0.55+0.45*Math.sin(time*0.37)+0.3*Math.sin(time*1.13+1.7);
 let windDir=0.8+0.5*Math.sin(time*0.11);
 let windX=Math.sin(windDir)*gust,windZ=Math.cos(windDir)*gust;
 let tiltX=raftGroup?raftGroup.rotation.x:0,tiltZ=raftGroup?raftGroup.rotation.z:0;
 let L=0.42,grav=9.8;
 let forceX=(-grav*Math.sin(lanternState.ax+tiltX)-localAccZ*0.55+windZ*0.55-yawRate*0.35)/L;
 let forceZ=(-grav*Math.sin(lanternState.az+tiltZ)+localAccX*0.55-windX*0.55)/L;
 lanternState.vx+=(forceX-lanternState.vx*0.55)*dt;
 lanternState.vz+=(forceZ-lanternState.vz*0.55)*dt;
 lanternState.ax=Math.max(-0.65,Math.min(0.65,lanternState.ax+lanternState.vx*dt));
 lanternState.az=Math.max(-0.65,Math.min(0.65,lanternState.az+lanternState.vz*dt));
 for(let lp2 of lanternPivots){lp2.pivot.rotation.x=lanternState.ax;lp2.pivot.rotation.z=lanternState.az;
  if(lp2.light){let flicker=0.92+0.08*Math.sin(time*11+lp2.phase)+0.05*Math.sin(time*23+1+lp2.phase);lp2.light.intensity=1.6*flicker}}
}
function vB(p8,vJ,L8,FX,BZ,AB,w1,N8,tU){
 let k=new O6;k.position.copy(p8);k.rotation.order="YXZ";k.rotation.y=vJ;
 raftGroupRef=k;raftBuildArgs=[L8,FX,BZ,AB,w1,N8,tU];
 buildRaftTiles(k,L8,FX,BZ,AB,w1,N8,tU);
 return k;
}
var raftLightPool=[];
function buildRaftTiles(k,L8,FX,BZ,AB,w1,N8,tU){
 lanternPivots=[];lanternPivot=null;eU=null;
 while(raftLightPool.length<4){let pl=new KX(16757854,0,18,1.2);raftLightPool.push(pl)}
 for(let pl of raftLightPool){pl.intensity=0;pl.position.set(0,-10,0);k.add(pl)}
 let C=[];
 let plankMats=[L8(0x9a6b3f,0.95),L8(0xa97a48,0.95),L8(0x8f6238,0.95),L8(0xb0824f,0.95)];
 let beamMat=L8(0x6e4a2c,0.95),ballastMat=L8(0x7d5a36,1),ropeMat=L8(0xc2a878,1),nailMat=L8(0x3a3a3a,0.6);
 for(let ti=0;ti<raftTiles.length;ti++){
  let tile=raftTiles[ti],c=raftTileCenter(tile),ox=c.x,oz=c.z;
  // балласт под плиткой: два бревна-поплавка
  for(let bz of[-0.42,0.42]){
   C.push({geo:new X9(0.21,0.21,RAFT_TILE-0.08,10),mat:ballastMat,cast:true,receive:true,matrix:w1(ox,-0.02,oz+bz,0,0,Math.PI/2)});
   for(let bx of[-0.58,0.58])C.push({geo:new XZ(0.225,0.032,6,14),mat:ropeMat,matrix:w1(ox+bx,-0.02,oz+bz,0,Math.PI/2,0)});
  }
  // доски плитки, у каждой свой оттенок и лёгкий перекос
  for(let pi=0;pi<4;pi++){
   let pz=oz-0.55125+pi*0.3675;
   let jitter=((ti*7+pi*3)%5-2)*0.004;
   C.push({geo:new j9(RAFT_TILE-0.04,0.12,0.34),mat:plankMats[(ti+pi)%4],cast:true,receive:true,matrix:w1(ox+jitter,0.26,pz,0,jitter*0.6,0)});
   for(let nx of[-0.62,0.62])C.push({geo:new X9(0.022,0.022,0.02,6),mat:nailMat,matrix:w1(ox+nx,0.325,pz)});
  }
  // торцевые балки плитки
  for(let bx of[-RAFT_TILE/2+0.07,RAFT_TILE/2-0.07])
   C.push({geo:new j9(0.14,0.16,RAFT_TILE-0.04),mat:beamMat,cast:true,receive:true,matrix:w1(ox+bx,0.2,oz)});
 }
 k.add(N8(C));
 // плитки с фонарями: стойка, кронштейн и качающийся фонарь на шарнире
 for(let ltile of raftTiles.filter(function(x){return x.type==="lantern"})){
  let c0=raftTileCenter(ltile),ra=(ltile.rot||0)*Math.PI/2;
  let rotOff=function(ox,oz){return{x:ox*Math.cos(ra)+oz*Math.sin(ra),z:-ox*Math.sin(ra)+oz*Math.cos(ra)}};
  let po=rotOff(0.45,-0.45),lp={x:c0.x+po.x,z:c0.z+po.z};
  let post=new V1(new X9(0.045,0.06,2.3,7),BZ);post.position.set(lp.x,1.45,lp.z);post.castShadow=true;k.add(post);
  let base=new V1(new j9(0.3,0.14,0.3),beamMat);base.position.set(lp.x,0.39,lp.z);base.castShadow=true;k.add(base);
  let arm=new V1(new X9(0.032,0.032,0.62,6),BZ);
  let ao=rotOff(-0.24,0.1);arm.position.set(lp.x+ao.x,2.55,lp.z+ao.z);arm.rotation.z=Math.PI/2.25;arm.rotation.y=0.4+ra;arm.castShadow=true;k.add(arm);
  let pivot=new O6;let pvo=rotOff(-0.42,0.18);pivot.position.set(lp.x+pvo.x,2.62,lp.z+pvo.z);k.add(pivot);
  let chain=new V1(new X9(0.012,0.012,0.3,5),nailMat);chain.position.y=-0.15;pivot.add(chain);
  RX=new w6({color:16767392,emissive:16754237,emissiveIntensity:0.35,transparent:true,opacity:0.92,roughness:0.3});
  let lamp=new V1(new X9(0.13,0.17,0.3,8),RX);lamp.position.y=-0.45;pivot.add(lamp);
  let cap=new V1(new v$(0.21,0.16,8),L8(3947586,0.6));cap.position.y=-0.24;cap.castShadow=true;pivot.add(cap);
  let bottom=new V1(new X9(0.15,0.03,0.15,8),nailMat);bottom.position.y=-0.62;pivot.add(bottom);
  let light=raftLightPool[lanternPivots.length]||null;
  if(light){light.intensity=1.6;light.position.set(0,-0.45,0);pivot.add(light)}
  lanternPivots.push({pivot:pivot,light:light,phase:Math.random()*6});
  if(!lanternPivot){lanternPivot=pivot;eU=light}
 }
 return k;
}

function raftStepPhysics(k,C,L,p8,getVJ){
 let mv=window.__rifRaftMove||(window.__rifRaftMove={vx:0,vz:0,yaw:getVJ(),vyaw:0});
 let rows=[];
 if(window.__rifRowLocal&&window.__rifRowLocal.active)rows.push(window.__rifRowLocal);
 let rem=window.__rifRemoteRows||{};
 for(let id in rem){let r=rem[id];if(r&&r.active&&Date.now()-r.rt<900)rows.push(r)}
 // тяга с инерцией: гребок импульсный, а плот идёт непрерывно, без рывков скорости
 let tx=0,tz=0,tyaw=0;
 for(let r of rows){
  tx+=r.dx*2.6;tz+=r.dz*2.6;
  let want=Math.atan2(r.dx,r.dz),diff=Math.atan2(Math.sin(want-mv.yaw),Math.cos(want-mv.yaw));
  tyaw+=diff*0.55-(r.side||0)*0.22;
 }
 if(mv.tx===undefined){mv.tx=0;mv.tz=0;mv.tyaw=0}
 let tk=1-Math.exp(-k*2.0);
 mv.tx+=(tx-mv.tx)*tk;mv.tz+=(tz-mv.tz)*tk;mv.tyaw+=(tyaw-mv.tyaw)*tk;
 mv.vx+=mv.tx*k;mv.vz+=mv.tz*k;mv.vyaw+=mv.tyaw*k;
 let drag=Math.exp(-0.5*k);mv.vx*=drag;mv.vz*=drag;mv.vyaw*=Math.exp(-1.4*k);
 let sp=Math.hypot(mv.vx,mv.vz);if(sp>2.3){mv.vx*=2.3/sp;mv.vz*=2.3/sp}
 if(sp<0.01&&!rows.length){mv.vx=0;mv.vz=0}
 function blocked(nx,nz,nyaw){let sev=-99;
  let cs=Math.cos(nyaw),sn=Math.sin(nyaw);
  let pts=[];for(let tile of raftTiles){let c=raftTileCenter(tile),h=RAFT_TILE/2-0.08;pts.push([c.x-h,c.z-h],[c.x+h,c.z-h],[c.x-h,c.z+h],[c.x+h,c.z+h],[c.x,c.z-h],[c.x,c.z+h])}
  for(let pt of pts){
   let x=nx+pt[0]*cs+pt[1]*sn,z=nz-pt[0]*sn+pt[1]*cs;
   let water=(typeof m7==="function"?0:0);
   if(typeof G8==="function")sev=Math.max(sev,G8(x,z));
   let cols=window.__rifColliders||[];
   for(let c of cols){
    if(!c||c.kind==="raft")continue;
    let top=c.box?c.top:(c.cy!==undefined?c.cy+(c.ey||0):c.top);
    if(top!==undefined&&top<-0.25)continue;
    let r=c.r||Math.max(c.ex||0,c.ez||0)||(c.box?Math.max(c.box.hx,c.box.hz):0.4);
    if(Math.hypot(x-c.x,z-c.z)<r+0.12)return true;
   }
  }
  return sev>-0.32;
 }
 let nx=p8.x+mv.vx*k,nz=p8.z+mv.vz*k,nyaw=mv.yaw+mv.vyaw*k;
 let curBlocked=blocked(p8.x,p8.z,mv.yaw);
 if(!blocked(nx,nz,nyaw)||curBlocked){p8.x=nx;p8.z=nz;mv.yaw=nyaw}
 else if(!blocked(nx,p8.z,mv.yaw)){p8.x=nx;mv.vz*=-0.2}
 else if(!blocked(p8.x,nz,mv.yaw)){p8.z=nz;mv.vx*=-0.2}
 else if(sp>0.05){mv.vx*=-0.25;mv.vz*=-0.25;mv.vyaw*=-0.3;window.__rifRaftThud=Date.now()}
 window.__rifRaftVel={x:mv.vx,z:mv.vz,yaw:mv.yaw,speed:Math.hypot(mv.vx,mv.vz)};
 return mv;
}
function buildRaftMotion(S,Q9,W0,oB,m7,p8,F8,getVJ,iU,m$,k0,y,G0,f,e,QW){return (k,C)=>{let L=Q9.uAmp.value,I=W0.phase==="room"&&!W0.isHost,x=C;
 if(!window.__rifFoamInit){window.__rifFoamInit={x:p8.x,z:p8.z,keys:[]};
  for(let key in Q9){let u=Q9[key];if(u&&u.value&&typeof u.value.x==="number"&&typeof u.value.z==="number"&&Math.hypot(u.value.x-p8.x,u.value.z-p8.z)<3)window.__rifFoamInit.keys.push(key)}}
 for(let key of window.__rifFoamInit.keys){let u=Q9[key];if(u&&u.value){u.value.x=F8.position.x;u.value.z=F8.position.z}}if(I){let R=oB(k);if(R!==null)x=R;F8.position.y=m7(F8.position.x,F8.position.z,x,L)*0.75-0.04;F8.rotation.x=(m7(F8.position.x,F8.position.z+1.2,x,L)-m7(F8.position.x,F8.position.z-1.2,x,L))*0.16;F8.rotation.z=(m7(F8.position.x-1.6,F8.position.z,x,L)-m7(F8.position.x+1.6,F8.position.z,x,L))*0.13}else{S.o7=null;let mv=raftStepPhysics(Math.min(k,0.05),C,L,p8,getVJ);let R=m7(p8.x,p8.z,C,L);F8.position.set(p8.x,R*0.75-0.04,p8.z),F8.rotation.x=(m7(p8.x,p8.z+1.2,C,L)-m7(p8.x,p8.z-1.2,C,L))*0.16,F8.rotation.y=mv.yaw,F8.rotation.z=(m7(p8.x-1.6,p8.z,C,L)-m7(p8.x+1.6,p8.z,C,L))*0.13}updateLantern(k,C,F8);let l=F8.position.y+iU;if(F8.updateMatrixWorld(),m$.valid&&S.uX&&!k0.active&&y.y>l-0.7){let R=m$.local.clone().applyMatrix4(S.uX),B=F8.localToWorld(m$.local.clone());y.add(B.sub(R))}if(I&&Math.hypot(y.x-F8.position.x,y.z-F8.position.z)<3.2&&y.y<l-0.55&&y.y>l-1.4)y.y=l+0.05,S.o8=0;let m=(R,B)=>{if(B)R.copy(F8.localToWorld(B.clone()))};if(m(G0.L,G0.raftL),m(G0.R,G0.raftR),m(f.from,f.fromRaft),m(f.to,f.toRaft),S.uX=F8.matrixWorld.clone(),e.current)e.current=!1,y.set(0.4,l+0.2,2.5),S.o8=0,k0.active=!1,f.active=!1,f.speed=0,G0.valid=!1,G0.raftL=G0.raftR=null,f.fromRaft=f.toRaft=null,m$.valid=!1,QW.cancel();return{x:x,l:l,L:L,I:I}}}
