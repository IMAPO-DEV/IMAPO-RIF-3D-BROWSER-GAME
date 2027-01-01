// RIF splash v2: кинематографичная заставка + меню игроков/миров.
// Отдельный модуль. Three.js берётся из vendor.js (минифицированные имена классов).
// Сцена: волны Герстнера, френель-отражения неба, трипланарное дерево,
// атмосферное рассеяние (Rayleigh+Mie), GPU-частицы брызг и пыли.
(function(){
const S=window.RifSaves; if(!S){window.__rifEntered=true;return;}
// Заставка показывается при КАЖДОМ входе на страницу.
// Кнопка «Играть» ставит одноразовый флаг и перезагружает страницу:
// только этот переход пропускает заставку. Обновление страницы в игре
// снова покажет заставку.
let entered=false;
try{
  if(sessionStorage.getItem('rif-enter')==='1'){
    sessionStorage.removeItem('rif-enter');
    const sess=JSON.parse(sessionStorage.getItem('rif-session')||'null');
    if(sess&&S.getPlayer(sess.playerId)&&S.getWorld(sess.worldId)){
      S.select(sess.playerId,sess.worldId);window.__rifSession=sess;entered=true;
    }
  }
}catch(e){}
window.__rifEntered=entered;
if(entered){
  // Кнопка возврата к выбору персонажа и мира
  const btn=document.createElement('button');
  btn.textContent='☰ Меню';
  btn.title='Вернуться к выбору персонажа и мира';
  btn.style.cssText='position:fixed;top:12px;left:12px;z-index:9998;border:1px solid rgba(255,255,255,.35);'+
    'background:rgba(10,35,48,.55);backdrop-filter:blur(10px);color:#fff;border-radius:12px;'+
    'padding:8px 14px;font:700 14px system-ui,sans-serif;cursor:pointer';
  btn.onclick=()=>{
    try{if(window.RifSaves)RifSaves.collectFromGame();}catch(e){}
    try{sessionStorage.removeItem('rif-session');sessionStorage.removeItem('rif-enter');}catch(e){}
    location.reload();
  };
  const add=()=>document.body&&document.body.appendChild(btn);
  if(document.body)add();else addEventListener('DOMContentLoaded',add);
  return;
}
let selPlayer=S.lastPlayerId, selWorld=S.lastWorldId, variant=0;
const css=document.createElement('style');css.textContent=`
#rifSplash{position:fixed;inset:0;z-index:9999;pointer-events:none;font-family:system-ui,sans-serif;color:#fff;overflow:hidden;background:#0b2a3a}
#rifSplash iframe{position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:auto}
.rifVig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 42%,transparent 52%,rgba(2,12,20,.55) 100%)}
.rifPanel{pointer-events:auto;position:absolute;left:50%;bottom:3.5vh;transform:translateX(-50%);width:min(680px,94vw);background:rgba(8,30,42,.52);backdrop-filter:blur(16px) saturate(1.3);border:1px solid rgba(255,255,255,.22);border-radius:20px;padding:14px 18px;box-shadow:0 24px 70px rgba(0,0,0,.45)}
.rifTitle{position:absolute;top:4.5vh;left:0;right:0;text-align:center;font-size:min(88px,16vw);font-weight:900;letter-spacing:.22em;text-indent:.22em;text-shadow:0 8px 40px rgba(0,0,0,.5)}
.rifSub{position:absolute;top:calc(4.5vh + min(100px,18vw));left:0;right:0;text-align:center;opacity:.94;text-shadow:0 2px 14px rgba(0,0,0,.65);font-size:15px}
.rifRow{display:flex;gap:8px;flex-wrap:wrap;margin:7px 0}
.rifChip{border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.12);color:#fff;border-radius:12px;padding:8px 12px;cursor:pointer;font-weight:700}
.rifChip.on{background:#f5b93f;color:#17303c}
.rifChip small{display:block;font-weight:500;opacity:.75}
.rifBtn{background:linear-gradient(180deg,#ffd166,#f5a623);color:#17303c;border:0;border-radius:14px;padding:13px 22px;font-size:18px;font-weight:900;cursor:pointer;width:100%;box-shadow:0 10px 30px rgba(245,166,35,.35)}
.rifBtn:disabled{opacity:.45;cursor:default;box-shadow:none}
.rifIn{flex:1;min-width:140px;border-radius:12px;border:1px solid rgba(255,255,255,.35);background:rgba(0,0,0,.28);color:#fff;padding:9px 12px}
.rifDel{opacity:.65;padding:8px}
#rifSplash h3{margin:9px 0 2px;font-size:13px;text-transform:uppercase;letter-spacing:.14em;opacity:.85}`;
document.head.appendChild(css);
const root=document.createElement('div');root.id='rifSplash';
root.innerHTML=`<div class="rifVig"></div>
<div class="rifPanel"><h3>Игрок</h3><div class="rifRow" id="rifPlayers"></div>
<div class="rifRow"><input class="rifIn" id="rifPName" placeholder="Имя нового игрока" maxlength="24">
<button class="rifChip" id="rifCloth">Одежда: Бирюзовая</button><button class="rifChip" id="rifNewP">+ Игрок</button></div>
<h3>Мир</h3><div class="rifRow" id="rifWorlds"></div>
<div class="rifRow"><input class="rifIn" id="rifWName" placeholder="Название нового мира" maxlength="28"><button class="rifChip" id="rifNewW">+ Мир</button></div>
<button class="rifBtn" id="rifPlay">Играть</button></div>`;
document.body.appendChild(root);
const $=id=>root.querySelector('#'+id);
function render(){
 const ps=S.listPlayers(),ws=S.listWorlds();
 if(!ps.find(p=>p.id===selPlayer))selPlayer=ps[0]?.id||null;
 if(!ws.find(w=>w.id===selWorld))selWorld=ws[0]?.id||null;
 $('rifPlayers').innerHTML=ps.length?ps.map(p=>`<button class="rifChip ${p.id===selPlayer?'on':''}" data-p="${p.id}">${p.name}<small>${p.inventory?'вещи сохранены':'новый'}</small></button><button class="rifChip rifDel" data-dp="${p.id}" title="Удалить">✕</button>`).join(''):'<span style="opacity:.85">Пока никого. Создай первого выжившего.</span>';
 $('rifWorlds').innerHTML=ws.length?ws.map(w=>`<button class="rifChip ${w.id===selWorld?'on':''}" data-w="${w.id}">${w.name}<small>${new Date(w.updatedAt).toLocaleDateString()}</small></button><button class="rifChip rifDel" data-dw="${w.id}" title="Удалить">✕</button>`).join(''):'<span style="opacity:.85">Миров ещё нет.</span>';
 $('rifPlay').disabled=!(selPlayer&&selWorld);
 root.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{selPlayer=b.dataset.p;render();});
 root.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{selWorld=b.dataset.w;render();});
 root.querySelectorAll('[data-dp]').forEach(b=>b.onclick=()=>{if(confirm('Удалить игрока и его вещи?')){S.removePlayer(b.dataset.dp);render();}});
 root.querySelectorAll('[data-dw]').forEach(b=>b.onclick=()=>{if(confirm('Удалить мир?')){S.removeWorld(b.dataset.dw);render();}});
}
$('rifCloth').onclick=()=>{variant=(variant+1)%YQ.length;$('rifCloth').textContent='Одежда: '+YQ[variant].label;};
$('rifNewP').onclick=()=>{const p=S.createPlayer($('rifPName').value,{item:'shirt',variant,clothingId:YQ[variant].id});selPlayer=p.id;$('rifPName').value='';render();};
$('rifNewW').onclick=()=>{const w=S.createWorld($('rifWName').value);selWorld=w.id;$('rifWName').value='';render();};
$('rifPlay').onclick=()=>{
  sessionStorage.setItem('rif-session',JSON.stringify({playerId:selPlayer,worldId:selWorld}));
  sessionStorage.setItem('rif-enter','1');
  location.reload();
};
render();

/* Фон: сцена заставки отдельным файлом, правится независимо от меню */
const frame=document.createElement('iframe');
frame.src='js/ui/splash-scene.html';
frame.title='RIF';
root.prepend(frame);
})();
