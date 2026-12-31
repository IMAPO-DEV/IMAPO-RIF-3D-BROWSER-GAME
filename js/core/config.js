var c8={x:13,z:-4,rx:11,rz:8.5},p8=new T(0,0,2.5),vJ=0.18,U7="...",hQ=2.05,uQ=1.45,iU=0.3;
// Номер сборки: хэш по содержимому всех загруженных JS этого origin.
// U7 выше - заглушка до готовности хэша; реальная версия - window.__rifBuildHash,
// подключение к комнате ждёт window.__rifBuildReady (см. net/connect.js).
window.__rifBuildHash=null;
window.__rifBuildReady=new Promise(function(resolve){
 function done(hash){
  window.__rifBuildHash=hash; U7=hash;
  // Подменяем "Версия: ..." в уже отрисованном HUD и следим за перерисовками React.
  function fix(){
   if(!document.body)return;
   var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),node;
   while(node=walker.nextNode()){
    if(node.nodeValue&&node.nodeValue.indexOf("Версия:")>=0&&node.parentNode&&node.parentNode.textContent.indexOf(hash)<0){
     node.parentNode.textContent="Версия: "+hash;
    }
   }
  }
  fix();
  try{new MutationObserver(fix).observe(document.body,{childList:true,subtree:true,characterData:true})}catch(e){}
  resolve(hash);
 }
 function compute(){
  try{
   var urls=performance.getEntriesByType("resource").map(function(e){return e.name})
    .filter(function(u){return u.indexOf(".js")>=0&&u.indexOf(location.origin)===0});
   urls=Array.from(new Set(urls)).sort();
   Promise.all(urls.map(function(u){return fetch(u).then(function(r){return r.text()}).catch(function(){return ""})}))
    .then(function(texts){
     var h=5381;
     texts.forEach(function(s){for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0});
     done(h.toString(16).padStart(8,"0"));
    }).catch(function(){done("unknown")});
  }catch(e){done("unknown")}
 }
 if(document.readyState==="complete")compute();
 else window.addEventListener("load",compute);
});
