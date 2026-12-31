function buildSnapshotSender(S,W0,i7,zX,yB,g$,U7,A8,U8,Q1,F8,getLoot){
 let lastSent=0;
 return (force)=>{if(W0.phase!=="room")return;
  let now=Date.now();if(!force&&now-lastSent<100)return;lastSent=now;
  let players={};
  let own=S.RZ||yB();
  players[W0.myId]={...own,clothing:zX(W0.myId)};
  if(W0.guestStates)for(let[L,I]of W0.guestStates){
   if(W0.accepted&&!W0.accepted.has(L))continue;
   players[L]={...I,clothing:i7.get(L)||zX(L)}}
  g$({type:"snapshot",version:(window.__rifBuildHash||U7),hostTime:performance.now()/1000,
   paused:S.d7,weather:A8.current,hour:U8.current,autoplay:Q1.current,
   players:players,
   raft:{x:F8.position.x,y:F8.position.y,z:F8.position.z,
    roll:F8.rotation.z,pitch:F8.rotation.x,yaw:F8.rotation.y,
    tiles:window.__rifRaftTiles||null},
   loot:getLoot().map((L)=>({id:L.id,type:L.type,count:L.count||1,x:L.x,z:L.z,y:L.g.position.y,rx:L.g.rotation.x,rz:L.g.rotation.z,rotY:L.g.rotation.y,sunk:!!L.sunk,thrown:!!L.thrown,restY:(typeof L.restY==="number")?L.restY:null,restKind:L.restKind||null,taken:L.taken,hooked:!!(L.hooked||L.hookedBy)}))})}}
function buildPlayerState(F8,T,y,R9,OQ,T0,C1,m8,U0,iQ,iU,U7,W0,xJ,g$,k0,getA8,getXW,getFZ,getO8,getOQ,getNJ,getJ8,getW0,getC0,getZ1,getIZ,getD$,setRZ){return (L)=>{yJ=0,F8.updateMatrixWorld();let R=F8.worldToLocal(new T(y.x,R9.y,y.z)),B=new T(0,1,0).applyQuaternion(F8.quaternion),r=-B.x/Math.max(B.y,0.5),g=-B.z/Math.max(B.y,0.5),a={x:y.x,y:R9.y,z:y.z,f:getA8(),s:OQ.y,ph:getXW(),sp:getFZ(),st:L.Y7,vy:getO8(),w:getOQ(),stepSeq:T0.current.seq,surf:T0.current.surf,run:T0.current.run,side:T0.current.side,voiceSeq:C1.current.seq,voiceLine:C1.current.line,bwI:m8.idle,bwW:m8.walk,bwR:m8.run,amp:getNJ(),leanF:L.a7.leanF,leanR:L.a7.leanR,armSpread:L.a7.armSpread,armBack:L.a7.armBack,weightShift:L.a7.weightShift,stepRise:L.a7.stepRise,stepP:L.a7.stepP,crouch:getD$()+L.tJ+L.t9,slopeF:L.s8?U0(r*L.w7+g*L.r7,-0.85,0.85):getJ8()?L.S6:0,slopeR:L.s8?U0(r*L.r7-g*L.w7,-0.85,0.85):getJ8()?L._6:0,jumpH:Math.max(0,R9.y-L.E9),poseT:L.x,onRaft:L.s8||k0.active&&!k0.platform,raftLocal:{x:R.x,z:R.z},deckH:R.y-iU,swimSeq:getW0(),splashSeq:getC0(),swimSide:getZ1(),swimSpeed:L.z8?iQ.length():0,lootReq:getIZ(),hook:window.__rifHook||null,hand:window.__rifHand||null,handL:window.__rifHandL||null,held:window.__rifHeld||null,demolish:window.__rifDemolish||null,row:window.__rifRow||null,tileAct:window.__rifTileAction||null,version:(window.__rifBuildHash||U7)};a.raft={x:F8.position.x,y:F8.position.y,z:F8.position.z,roll:F8.rotation.z,pitch:F8.rotation.x,yaw:F8.rotation.y,tiles:window.__rifRaftTiles||null};setRZ(a);if(W0.phase==="room")g$({type:"input",state:a});try{xJ()}catch(e){if(!window.__rifSnapErr){window.__rifSnapErr=1;console.error("[rif net] snapshot sender error",e)}}}}
