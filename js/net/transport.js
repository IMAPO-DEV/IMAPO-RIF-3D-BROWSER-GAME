
function netSend(net,msg){if(net.ws&&net.ws.readyState===WebSocket.OPEN)try{net.ws.send(JSON.stringify(msg))}catch{}}
async function wakeNetServer(url){try{let k=new AbortController,C=window.setTimeout(()=>k.abort(),65000);try{await fetch(url,{signal:k.signal})}finally{window.clearTimeout(C)}}catch{}}
function loadColyseus(){if(window.Colyseus)return Promise.resolve();if(window.__rifColyseusLoading)return window.__rifColyseusLoading;
 return window.__rifColyseusLoading=new Promise((res,rej)=>{let s=document.createElement("script");
  s.src="https://cdn.jsdelivr.net/npm/colyseus.js@0.16.19/dist/colyseus.js";s.onload=()=>res();s.onerror=rej;document.head.appendChild(s)})}
function openNetSocket(url,handlers){
 let room=null,closed=false,queue=[];
 let ws={readyState:1,close(){if(closed)return;closed=true;ws.readyState=3;if(room)try{room.leave()}catch{}handlers.onClose()},
  send(raw){let m;try{m=JSON.parse(raw)}catch{return}
   if(m.type==="create"||m.type==="join"){joinRoom(m);return}
   if(room)room.send(m.type,m);else queue.push(m)}};
 async function joinRoom(m){
  let watchdog=setTimeout(()=>{if(!room){console.warn("[rif net] join timeout");handlers.onError()}},20000);
  try{await loadColyseus();console.log("[rif net] colyseus loaded",m.type);
   let client=new window.Colyseus.Client(url);
   if(m.type==="create"){let code="";
    for(let i=0;i<6;i++)code+=Math.floor(Math.random()*10);
    console.log("[rif net] create code",code);
    room=await client.create("rif",{name:m.name,version:m.version,code:code})}
   else{let code=String(m.code||"").trim();
    console.log("[rif net] join code",code);
    let httpUrl=url.replace(/^wss:/,"https:").replace(/^ws:/,"http:");
    let resp=await fetch(httpUrl+"/matchmake/rif");
    let rooms=await resp.json();
    console.log("[rif net] rooms",rooms);
    let found=(Array.isArray(rooms)?rooms:[]).find(r=>r.metadata&&String(r.metadata.code)===code);
    if(!found){clearTimeout(watchdog);handlers.onMessage({type:"error",error:"room_not_found"});return}
    room=await client.joinById(found.roomId,{name:m.name,version:m.version})}
   if(closed){clearTimeout(watchdog);try{room.leave()}catch{}return}
   room.onMessage("*",(type,msg)=>handlers.onMessage(Object.assign({type:type},msg||{})));
   room.onLeave(()=>{if(!closed){closed=true;ws.readyState=3;handlers.onClose()}});
   room.onError(()=>handlers.onError());
   for(let q of queue)room.send(q.type,q);queue=[];
   clearTimeout(watchdog);console.log("[rif net] joined room",room.roomId,room.sessionId);
   room.send("ready",{});
  }catch(e){clearTimeout(watchdog);console.error("[rif net] join failed",e);let msg=String(e&&e.message||e);
   if(/version/i.test(msg))handlers.onMessage({type:"error",error:"version_mismatch"});
   else if(/full|max/i.test(msg))handlers.onMessage({type:"error",error:"room_full"});
   else handlers.onError()}}
 setTimeout(()=>{if(!closed)handlers.onOpen()},0);
 return ws}
