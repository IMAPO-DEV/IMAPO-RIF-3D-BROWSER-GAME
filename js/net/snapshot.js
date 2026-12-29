function buildSnapshotSender(S,W0,i7,zX,yB,g$,U7,A8,U8,Q1,F8,getLoot){
 let lastSent=0,seq=0,lastTilesSig=null;
 let r3=(v)=>typeof v==="number"?Math.round(v*1000)/1000:v;
 return ()=>{
  let now=Date.now();
  if(now-lastSent<40)return;
  lastSent=now;seq++;
  if(W0.myId&&S.RZ)W0.guestStates.set(W0.myId,S.RZ);
  let k=new Set;if(W0.myId)k.add(W0.myId);
  for(let L of W0.players)if(W0.accepted.has(L.id))k.add(L.id);
  for(let L of[...i7.keys()])if(!k.has(L))i7.delete(L);
  let C={};
  for(let L of k){let I=W0.guestStates.get(L)??yB();C[L]={...I,clothing:{...zX(L)}}}
  let tiles=window.__rifRaftTiles||null;
  let tilesSig=tiles?tiles.map((x)=>x.gx+","+x.gz+","+x.type+","+(x.rot||0)).join(";"):null;
  let sendTiles=(tilesSig!==lastTilesSig||seq%50===1)?tiles:null;
  if(sendTiles)lastTilesSig=tilesSig;
  let loot=null;
  if(seq%3===1||getLoot().some((L)=>!L.taken&&(L.thrown||L.hooked||L.hookedBy))){
   loot=getLoot().filter((L)=>{
    if(L.taken)return true;
    if(L.thrown||L.hooked||L.hookedBy)return true;
    return Math.hypot(L.x-F8.position.x,L.z-F8.position.z)<70;
   }).map((L)=>({id:L.id,type:L.type,count:L.count||1,x:r3(L.x),z:r3(L.z),y:r3(L.g.position.y),rx:r3(L.g.rotation.x),rz:r3(L.g.rotation.z),rotY:r3(L.g.rotation.y),sunk:!!L.sunk,thrown:!!L.thrown,restY:(typeof L.restY==="number")?r3(L.restY):null,restKind:L.restKind||null,taken:!!L.taken,hooked:!!(L.hooked||L.hookedBy)}));
  }
  g$({type:"snapshot",version:U7,paused:S.d7,weather:A8.current,hour:U8.current,autoplay:Q1.current,hostTime:S.jZ,
   raft:{x:r3(F8.position.x),y:r3(F8.position.y),z:r3(F8.position.z),roll:r3(F8.rotation.z),pitch:r3(F8.rotation.x),yaw:r3(F8.rotation.y),tiles:sendTiles},
   loot:loot,players:C,t:now});
 }
}
function buildPlayerState(F8,T,y,R9,OQ,T0,C1,m8,U0,iQ,iU,U7,W0,xJ,g$,k0,getA8,getXW,getFZ,getO8,getOQ,getNJ,getJ8,getW0,getC0,getZ1,getIZ,getD$,setRZ){return (L)=>{yJ=0,F8.updateMatrixWorld();let R=F8.worldToLocal(new T(y.x,R9.y,y.z)),B=new T(0,1,0).applyQuaternion(F8.quaternion),r=-B.x/Math.max(B.y,0.5),g=-B.z/Math.max(B.y,0.5),a={x:y.x,y:R9.y,z:y.z,f:getA8(),s:OQ.y,ph:getXW(),sp:getFZ(),st:L.Y7,vy:getO8(),w:getOQ(),stepSeq:T0.current.seq,surf:T0.current.surf,run:T0.current.run,side:T0.current.side,voiceSeq:C1.current.seq,voiceLine:C1.current.line,bwI:m8.idle,bwW:m8.walk,bwR:m8.run,amp:getNJ(),leanF:L.a7.leanF,leanR:L.a7.leanR,armSpread:L.a7.armSpread,armBack:L.a7.armBack,weightShift:L.a7.weightShift,stepRise:L.a7.stepRise,stepP:L.a7.stepP,crouch:getD$()+L.tJ+L.t9,slopeF:L.s8?U0(r*L.w7+g*L.r7,-0.85,0.85):getJ8()?L.S6:0,slopeR:L.s8?U0(r*L.r7-g*L.w7,-0.85,0.85):getJ8()?L._6:0,jumpH:Math.max(0,R9.y-L.E9),poseT:L.x,onRaft:L.s8||k0.active&&!k0.platform,raftLocal:{x:R.x,z:R.z},deckH:R.y-iU,swimSeq:getW0(),splashSeq:getC0(),swimSide:getZ1(),swimSpeed:L.z8?iQ.length():0,lootReq:getIZ(),hook:window.__rifHook||null,hand:window.__rifHand||null,handL:window.__rifHandL||null,held:window.__rifHeld||null,demolish:window.__rifDemolish||null,handL:window.__rifHandL||null,held:window.__rifHeld||null,row:window.__rifRow||null,tileAct:window.__rifTileAction||null,version:U7};if(setRZ(a),W0.isHost)xJ();else g$({type:"input",state:a})}}
