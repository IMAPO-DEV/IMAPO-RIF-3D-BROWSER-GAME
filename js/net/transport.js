function netSend(net,msg){window.__rifNet=net;if(net.ws&&net.ws.readyState===WebSocket.OPEN){if((msg.type==="snapshot"||msg.type==="input")&&net.ws.bufferedAmount>32768)return;try{net.ws.send(JSON.stringify(msg))}catch{}}}
async function wakeNetServer(url){try{let k=new AbortController,C=window.setTimeout(()=>k.abort(),65000);try{await fetch(url,{signal:k.signal})}finally{window.clearTimeout(C)}}catch{}}
function openNetSocket(url,handlers){let ws=new WebSocket(url),opened=!1,timer=window.setTimeout(()=>{if(!opened)try{ws.close()}catch{}},20000);ws.onopen=()=>{opened=!0,window.clearTimeout(timer),handlers.onOpen()};ws.onmessage=(m)=>{try{handlers.onMessage(JSON.parse(String(m.data)))}catch{}};ws.onerror=()=>{if(!opened)window.clearTimeout(timer);handlers.onError()};ws.onclose=()=>{window.clearTimeout(timer),handlers.onClose()};return ws}

;(function(){let ping=null,lastPong=0,sentAt=0;
window.__rifPong=function(ts){ping=Math.round(performance.now()-ts);lastPong=performance.now()};
let el=null;
function ensure(){if(el)return el;el=document.createElement('div');
el.style.cssText='position:fixed;left:8px;bottom:8px;z-index:9999;padding:4px 8px;border-radius:8px;background:rgba(8,28,38,.55);color:#fff;font:600 12px Nunito,sans-serif;pointer-events:none;backdrop-filter:blur(6px)';
document.body.appendChild(el);return el}
setInterval(function(){let net=window.__rifNet;if(!net||!net.ws||net.ws.readyState!==WebSocket.OPEN){if(el)el.style.display='none';return}
sentAt=performance.now();try{net.ws.send(JSON.stringify({type:'event',kind:'ping',t:sentAt}))}catch{}
let q=Math.round(net.ws.bufferedAmount/1024);
let age=window.__rifSnapAt?Math.round(performance.now()-window.__rifSnapAt):null;
let e=ensure();e.style.display='block';
e.textContent='пинг '+(ping===null?'…':ping+' мс')+' · очередь '+q+' КБ'+(age!==null&&!net.isHost?' · снапшот '+age+' мс назад':'');
e.style.color=(ping!==null&&ping>300)||q>32?'#ffb3ab':'#fff';},1000);})();
