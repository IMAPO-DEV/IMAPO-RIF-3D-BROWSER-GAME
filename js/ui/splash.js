// RIF splash: заставка-сцена + стартовое меню как в прошлой игре.
(function(){
const S=window.RifSaves; if(!S){window.__rifEntered=true;return;}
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
  let netIntent=null;
  try{netIntent=JSON.parse(sessionStorage.getItem('rif-net')||'null');}catch(e){}
  if(netIntent){
    let sess=null;
    try{sess=JSON.parse(sessionStorage.getItem('rif-session')||'null');}catch(e){}
    const pName=(sess&&S.getPlayer(sess.playerId)?.name)||netIntent.name||'Выживший';
    const wName=(sess&&S.getWorld(sess.worldId)?.name)||'—';
    const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const roleBtn=(on,label)=>'<button disabled style="border:1px solid rgba(255,255,255,.35);border-radius:11px;padding:10px 13px;font-weight:700;cursor:default;'+(on?'background:#f5b93f;color:#17303c':'background:rgba(255,255,255,.1);color:#fff')+'">'+label+'</button>';
    const card=(title,name,sub)=>'<div><div style="font-weight:900;margin-bottom:12px">'+title+'</div><div style="border:1px solid #f5b93f;background:rgba(245,185,63,.18);border-radius:14px;padding:13px 15px;font-weight:800">'+esc(name)+(sub?'<small style="display:block;font-weight:500;opacity:.72;margin-top:2px">'+sub+'</small>':'')+'</div></div>';
    const wrap=document.createElement('div');
    wrap.style.cssText='position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;background:rgba(6,26,38,.45);backdrop-filter:blur(6px);font-family:Fraunces,Georgia,serif;color:#fff;padding:14px;box-sizing:border-box';
    wrap.innerHTML=
    '<div style="width:min(1060px,96vw);background:rgba(9,32,46,.92);border:1px solid rgba(110,190,230,.45);border-radius:20px;padding:18px 20px;box-shadow:0 30px 80px rgba(0,0,0,.55)">'+
      '<div style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);border-radius:14px;padding:13px 16px;font-size:19px;font-weight:900">👥 Сетевая игра: выбор персонажа</div>'+
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:18px">'+
        card('👤 Персонажи',pName,'вещи сохранены')+card('🗺️ Миры',wName,'')+
      '</div>'+
      '<div style="display:flex;gap:10px;margin-top:18px;flex-wrap:wrap;align-items:stretch">'+
        roleBtn(netIntent.role==='host','🏠 Я хост')+roleBtn(netIntent.role==='guest','🎒 Я гость')+
        '<input disabled value="'+esc(netIntent.code||'')+'" placeholder="Код комнаты" style="width:150px;text-align:center;letter-spacing:.25em;font-weight:900;border-radius:11px;border:1px solid rgba(255,255,255,.3);background:rgba(0,0,0,.3);color:#fff;padding:10px 12px">'+
        '<button id="rifNetEnter" disabled style="flex:1;min-width:200px;border:0;border-radius:15px;padding:17px;font-size:18px;font-weight:900;background:rgba(255,255,255,.28);color:rgba(23,48,60,.75);cursor:default">Войти в комнату</button>'+
      '</div>'+
      '<div id="rifNetStatus" style="margin-top:14px;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.28);border-radius:12px;padding:12px 15px;font-size:14.5px;font-weight:700">'+
        '⏳ '+(netIntent.role==='host'?'Создаём комнату, ждём ответ сервера…':'Подключаемся к комнате '+esc(netIntent.code||'')+', ждём ответ сервера…')+
        '<small style="display:block;font-weight:500;opacity:.75;margin-top:3px">Сервер на Render может просыпаться до минуты</small>'+
      '</div>'+
    '</div>';
    const addWrap=()=>document.body&&document.body.appendChild(wrap);
    if(document.body)addWrap();else addEventListener('DOMContentLoaded',addWrap);
    const fail=msg=>{
      const st=wrap.querySelector('#rifNetStatus');if(!st||st.dataset.done)return;st.dataset.done='1';
      st.innerHTML='❌ '+esc(msg||'Не удалось подключиться')+
        ' <button id="rifNetBack" style="margin-left:10px;border:0;border-radius:10px;padding:8px 16px;background:linear-gradient(180deg,#ffd166,#f5a623);color:#17303c;font-weight:900;cursor:pointer">Вернуться в меню</button>';
      st.querySelector('#rifNetBack').onclick=()=>{
        try{sessionStorage.removeItem('rif-net');sessionStorage.removeItem('rif-session');sessionStorage.removeItem('rif-enter');}catch(e){}
        location.reload();
      };
    };
    const timer=setTimeout(()=>fail('Сервер не ответил. Проверь интернет и попробуй ещё раз.'),90000);
    addEventListener('rif-net-ready',e=>{
      clearTimeout(timer);
      const code=e.detail&&e.detail.code;
      const st=wrap.querySelector('#rifNetStatus');
      if(st){st.dataset.done='1';st.innerHTML='✅ Подключено'+(code?' · код комнаты <b style="letter-spacing:.2em">'+esc(code)+'</b>':'')+'<small style="display:block;font-weight:500;opacity:.75;margin-top:3px">Можно входить в мир</small>';}
      const b=wrap.querySelector('#rifNetEnter');
      if(b){
        b.disabled=false;
        b.style.background='linear-gradient(180deg,#ffd166,#f5a623)';
        b.style.color='#17303c';b.style.cursor='pointer';
        b.style.boxShadow='0 12px 30px rgba(245,166,35,.3)';
        b.onclick=()=>wrap.remove();
      }
    },{once:true});
    addEventListener('rif-net-error',e=>{clearTimeout(timer);fail(e.detail&&e.detail.message);},{once:true});
  }
  const btn=document.createElement('button');
  btn.textContent='☰ Меню';btn.title='Вернуться к выбору персонажа и мира';
  btn.style.cssText='position:fixed;top:12px;left:12px;z-index:9998;border:1px solid rgba(255,255,255,.35);background:rgba(10,35,48,.55);backdrop-filter:blur(10px);color:#fff;border-radius:12px;padding:8px 14px;font:700 14px system-ui,sans-serif;cursor:pointer';
  btn.onclick=()=>{try{RifSaves.collectFromGame();}catch(e){}
    try{sessionStorage.removeItem('rif-session');sessionStorage.removeItem('rif-enter');sessionStorage.removeItem('rif-net');}catch(e){}
    location.reload();};
  const add=()=>document.body&&document.body.appendChild(btn);
  if(document.body)add();else addEventListener('DOMContentLoaded',add);
  return;
}
let netReady=null;
let selPlayer=S.lastPlayerId,selWorld=S.lastWorldId,variant=0,mode=null,role=null;
const css=document.createElement('style');css.textContent=`
#rifSplash{position:fixed;inset:0;z-index:9999;pointer-events:none;font-family:Fraunces,Georgia,serif;color:#fff;overflow:hidden}
#rifSplash iframe{position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:auto}
.rifTag{position:absolute;top:23vh;left:0;right:0;text-align:center;pointer-events:none;text-shadow:0 2px 14px rgba(0,0,0,.65)}
.rifTag b{display:block;letter-spacing:.42em;text-indent:.42em;font-size:15px}
.rifTag span{display:block;margin:12px auto 0;max-width:620px;padding:0 16px;font-size:15px;line-height:1.45;opacity:.95}
.rifMain{pointer-events:auto;position:absolute;left:50%;bottom:4.5vh;transform:translateX(-50%);width:min(760px,96vw);text-align:center}
.rifBtns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.rifBig{border:1px solid rgba(255,255,255,.35);border-radius:16px;padding:17px 30px;font-size:17px;font-weight:900;cursor:pointer;color:#17303c;box-shadow:0 14px 34px rgba(0,0,0,.35);transition:transform .12s,filter .12s}
.rifBig:hover{transform:translateY(-2px);filter:brightness(1.06)}
.rifLocal{background:linear-gradient(180deg,#ffd9a0,#f5a623)}
.rifNet{background:linear-gradient(180deg,#a8dcff,#5fb6f2)}
.rifSet{background:rgba(8,30,42,.62);color:#fff;backdrop-filter:blur(12px)}
.rifChips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px}
.rifChips span{border:1px solid rgba(255,255,255,.28);background:rgba(8,30,42,.55);backdrop-filter:blur(10px);border-radius:999px;padding:6px 14px;font-size:13px;font-weight:700}
.rifHint{margin-top:12px;font-size:14px;text-shadow:0 2px 10px rgba(0,0,0,.7)}
.rifHint small{display:block;margin-top:5px;opacity:.85;font-size:12.5px}
.rifModal{pointer-events:auto;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(1060px,96vw);max-height:92dvh;overflow:auto;background:rgba(9,32,46,.88);backdrop-filter:blur(18px) saturate(1.25);border:1px solid rgba(110,190,230,.45);border-radius:20px;padding:18px 20px;box-shadow:0 30px 80px rgba(0,0,0,.55);display:none}
.rifModal.open{display:block}
.rifHead{display:flex;align-items:center;justify-content:space-between;gap:12px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);border-radius:14px;padding:13px 16px;font-size:19px;font-weight:900}
.rifX{border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.08);color:#fff;width:40px;height:40px;border-radius:11px;font-size:17px;cursor:pointer;flex:none}
.rifCols{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:18px}
@media(max-width:700px){.rifCols{grid-template-columns:1fr}.rifTag{top:19vh}.rifBig{padding:15px 20px}}
.rifColHead{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;font-weight:900;font-size:16px}
.rifCreate{border:0;border-radius:11px;padding:9px 16px;background:linear-gradient(180deg,#ffd166,#f5a623);color:#17303c;font-weight:900;cursor:pointer}
.rifEmpty{border:1.5px dashed rgba(255,255,255,.35);border-radius:14px;padding:20px 16px;font-size:14.5px;line-height:1.45;background:rgba(255,255,255,.03)}
.rifCard{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.07);color:#fff;border-radius:14px;padding:13px 15px;margin-bottom:9px;cursor:pointer;font-weight:800;font-size:15px}
.rifCard small{display:block;font-weight:500;opacity:.72;margin-top:2px}
.rifCard.on{border-color:#f5b93f;background:rgba(245,185,63,.18)}
.rifDel{margin-left:auto;border:0;background:transparent;color:#fff;opacity:.6;font-size:15px;cursor:pointer;padding:4px}
.rifForm{display:none;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.rifForm.open{display:flex}
.rifIn{flex:1;min-width:130px;border-radius:11px;border:1px solid rgba(255,255,255,.3);background:rgba(0,0,0,.3);color:#fff;padding:10px 12px;font-size:14px;outline:none}
.rifChip{border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.1);color:#fff;border-radius:11px;padding:10px 13px;cursor:pointer;font-weight:700}
.rifChip.on{background:linear-gradient(180deg,#a5ddf5,#6fc3e7);color:#17303c;border-color:#a5ddf5;box-shadow:0 6px 18px rgba(111,195,231,.35)}
.rifPlay{width:100%;margin-top:18px;border:0;border-radius:15px;padding:17px;font-size:18px;font-weight:900;letter-spacing:.14em;background:linear-gradient(180deg,#ffd166,#f5a623);color:#17303c;cursor:pointer;box-shadow:0 12px 30px rgba(245,166,35,.3)}
.rifPlay:disabled{background:rgba(255,255,255,.28);color:rgba(23,48,60,.75);cursor:default;box-shadow:none}
.rifNetRow{display:flex;gap:10px;margin-top:18px;flex-wrap:wrap}
.rifNetRow .rifPlay{flex:1;margin-top:0;min-width:200px;letter-spacing:.02em}
.rifCode{width:170px;text-align:center;letter-spacing:.25em;font-weight:900}
.rifSetRow{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px 4px;border-bottom:1px solid rgba(255,255,255,.1);font-weight:700}
.rifSetRow input[type=range]{width:190px}
.rifAvatar{flex:none;width:52px;height:52px;border-radius:12px;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;font-size:28px}
.rifCardMain{flex:1;min-width:0}
.rifIconBtn{flex:none;width:36px;height:36px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-size:15px}
.rifNetRow{flex-wrap:nowrap}
.rifNetRow .rifChip{white-space:nowrap}
.rifCode{flex:1;min-width:0;width:auto;letter-spacing:.08em;text-align:left}
.rifSetRow{flex-wrap:wrap}
.rifQBtns{display:flex;gap:8px;flex-wrap:wrap}
@media(max-width:700px){
 .rifMain{width:94vw}
 .rifBtns{display:grid;grid-template-columns:1fr 1fr;gap:10px}
 .rifLocal{grid-column:1/-1}
 .rifBig{padding:16px 10px;font-size:16px;white-space:nowrap}
 .rifModal{width:100vw;max-height:94dvh;border-radius:16px;padding:14px 12px;box-sizing:border-box}
 .rifHead{font-size:16px;padding:11px 12px;white-space:nowrap}
 .rifCols{gap:14px;margin-top:14px}
 .rifCard{padding:11px 12px}
 .rifAvatar{width:46px;height:46px;font-size:24px}
 .rifNetRow{gap:8px}
 .rifNetRow .rifChip{padding:11px 10px;font-size:14px}
 .rifSetRow input[type=range]{flex:1;width:auto;min-width:110px}
 .rifQBtns{flex:1;justify-content:flex-end}
 .rifQBtns .rifChip{padding:9px 10px;font-size:13.5px}
}
`;
document.head.appendChild(css);
const root=document.createElement('div');root.id='rifSplash';
root.innerHTML=`
<div class="rifMain" id="rifMain">
 <div class="rifBtns">
  <button class="rifBig rifLocal" id="rifGoLocal">🎮 Локальная игра</button>
  <button class="rifBig rifNet" id="rifGoNet">👥 Вместе</button>
  <button class="rifBig rifSet" id="rifGoSet">⚙️ Настройки</button>
 </div>
</div>
<div class="rifModal" id="rifModal">
 <div class="rifHead"><span id="rifModalTitle"></span><button class="rifX" id="rifClose">✕</button></div>
 <div id="rifModalBody"></div>
</div>`;
document.body.appendChild(root);
const $=id=>root.querySelector('#'+id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function colsHTML(){
 return `<div class="rifCols">
  <div><div class="rifColHead"><span>👤 Персонажи</span><button class="rifCreate" id="rifNewPBtn">+ Создать</button></div>
   <div class="rifForm" id="rifPForm"><input class="rifIn" id="rifPName" placeholder="Ник персонажа" maxlength="24">
   <button class="rifChip" id="rifCloth"></button><button class="rifCreate" id="rifNewP">Готово</button></div>
   <div id="rifPlayers"></div></div>
  <div><div class="rifColHead"><span>🗺️ Миры</span><button class="rifCreate" id="rifNewWBtn">+ Создать</button></div>
   <div class="rifForm" id="rifWForm"><input class="rifIn" id="rifWName" placeholder="Название мира" maxlength="28">
   <button class="rifCreate" id="rifNewW">Готово</button></div>
   <div id="rifWorlds"></div></div>
 </div>`;
}
function renderLists(){
 const ps=S.listPlayers(),ws=S.listWorlds();
 if(!ps.find(p=>p.id===selPlayer))selPlayer=ps[0]?.id||null;
 if(!ws.find(w=>w.id===selWorld))selWorld=ws[0]?.id||null;
 const fmtD=t=>t?new Date(t).toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit',year:'2-digit'}):'—';
 const items=p=>{const v=p.inventory;if(!v)return 0;if(Array.isArray(v))return v.filter(Boolean).length;return Object.values(v).filter(Boolean).length;};
 $('rifPlayers').innerHTML=ps.length?ps.map(p=>`<button class="rifCard ${p.id===selPlayer?'on':''}" data-p="${p.id}"><span class="rifAvatar">👕</span><span class="rifCardMain">${esc(p.name)}<small>создан ${fmtD(p.createdAt)} · крюк ур.${p.hookLevel??p.hookLvl??0} · вещей ${items(p)}</small></span><span class="rifIconBtn" data-ep="${p.id}" title="Переименовать">✏️</span><span class="rifIconBtn" data-dp="${p.id}" title="Удалить">🗑️</span></button>`).join('')
  :'<div class="rifEmpty">Персонажей нет — создайте первого: ник станет именем профиля.</div>';
 $('rifWorlds').innerHTML=ws.length?ws.map(w=>`<button class="rifCard ${w.id===selWorld?'on':''}" data-w="${w.id}"><span class="rifAvatar">🗺️</span><span class="rifCardMain">${esc(w.name)}<small>создан ${fmtD(w.createdAt)} · пройдено ${Math.round(w.distance??w.distanceM??0)} м · плит ${Array.isArray(w.raftTiles)?w.raftTiles.length:(w.tiles??6)}</small></span><span class="rifIconBtn" data-ew="${w.id}" title="Переименовать">✏️</span><span class="rifIconBtn" data-dw="${w.id}" title="Удалить">🗑️</span></button>`).join('')
  :'<div class="rifEmpty">Миров нет — создайте первый: плот, острова и дрейф живут здесь.</div>';
 root.querySelectorAll('[data-p]').forEach(b=>b.onclick=e=>{if(e.target.dataset.dp||e.target.dataset.ep)return;selPlayer=b.dataset.p;renderLists();renderAction();});
 root.querySelectorAll('[data-w]').forEach(b=>b.onclick=e=>{if(e.target.dataset.dw||e.target.dataset.ew)return;selWorld=b.dataset.w;renderLists();renderAction();});
 root.querySelectorAll('[data-ep]').forEach(b=>b.onclick=()=>{const p=ps.find(x=>x.id===b.dataset.ep);const n=prompt('Имя персонажа',p?.name||'');if(n&&n.trim()&&S.updatePlayer){S.updatePlayer(b.dataset.ep,{name:n.trim()});renderLists();}});
 root.querySelectorAll('[data-ew]').forEach(b=>b.onclick=()=>{const w=ws.find(x=>x.id===b.dataset.ew);const n=prompt('Название мира',w?.name||'');if(n&&n.trim()&&S.updateWorld){S.updateWorld(b.dataset.ew,{name:n.trim()});renderLists();}});
 root.querySelectorAll('[data-dp]').forEach(b=>b.onclick=()=>{if(confirm('Удалить персонажа и его вещи?')){S.removePlayer(b.dataset.dp);renderLists();renderAction();}});
 root.querySelectorAll('[data-dw]').forEach(b=>b.onclick=()=>{if(confirm('Удалить мир?')){S.removeWorld(b.dataset.dw);renderLists();renderAction();}});
}
function bindForms(){
 const clothBtn=$('rifCloth');
 const clothLabel=()=>{try{clothBtn.textContent='Одежда: '+YQ[variant].label;}catch(e){clothBtn.textContent='Одежда';}};
 clothLabel();
 clothBtn.onclick=()=>{try{variant=(variant+1)%YQ.length;}catch(e){}clothLabel();};
 $('rifNewPBtn').onclick=()=>{$('rifPForm').classList.toggle('open');$('rifPName').focus();};
 $('rifNewWBtn').onclick=()=>{$('rifWForm').classList.toggle('open');$('rifWName').focus();};
 $('rifNewP').onclick=()=>{let ap={item:'shirt',variant,clothingId:'teal'};try{ap.clothingId=YQ[variant].id;}catch(e){}
  const p=S.createPlayer($('rifPName').value,ap);selPlayer=p.id;$('rifPForm').classList.remove('open');renderLists();renderAction();};
 $('rifNewW').onclick=()=>{const w=S.createWorld($('rifWName').value);selWorld=w.id;$('rifWForm').classList.remove('open');renderLists();renderAction();};
}
function enter(net){
 sessionStorage.setItem('rif-session',JSON.stringify({playerId:selPlayer,worldId:selWorld}));
 if(net)sessionStorage.setItem('rif-net',JSON.stringify(net));else sessionStorage.removeItem('rif-net');
 sessionStorage.setItem('rif-enter','1');location.reload();
}
function renderAction(){
 const btn=$('rifAction');if(!btn)return;
 if(mode==='local'){btn.disabled=!(selPlayer&&selWorld);btn.textContent='ИГРАТЬ';return;}
 const code=($('rifCode')?.value||'').replace(/\D/g,'');
 if(netReady){btn.disabled=false;btn.textContent='Войти в комнату';return;}
 root.querySelectorAll('[data-role]').forEach(b=>b.classList.toggle('on',b.dataset.role===role));
 const st=$('rifNetStatusMenu');
 if(st)st.textContent=!role?'Статус: не подключено, выберите роль'
   :role==='host'?(selPlayer&&selWorld?'Статус: не подключено, подключение начнётся после нажатия':'Статус: нужны персонаж и мир')
   :(!selPlayer?'Статус: нужен персонаж':code.length===6?'Статус: не подключено, подключение начнётся после нажатия':'Статус: введите код из 6 цифр');
 if(!role){btn.disabled=true;btn.textContent='Выберите роль';}
 else if(role==='host'){btn.disabled=!(selPlayer&&selWorld);btn.textContent=selPlayer&&selWorld?'Создать комнату':'Нужны персонаж и мир';}
 else{btn.disabled=!(selPlayer&&code.length===6);btn.textContent=!selPlayer?'Нужен персонаж':(code.length===6?'Подключиться':'Введите код из 6 цифр');}
}
function openModal(kind){
 mode=kind;role=null;
 $('rifModal').classList.add('open');$('rifMain').style.visibility='hidden';
 if(kind==='settings'){
  $('rifModalTitle').textContent='⚙️ Настройки заставки';
  const KEY='rif-splash-settings';
  let st={master:.8,quality:'medium'};
  try{const old=JSON.parse(localStorage.getItem(KEY)||'{}');
   if(typeof old.master==='number')st.master=old.master;
   if(['low','medium','high'].includes(old.quality))st.quality=old.quality;}catch(e){}
  const apply=()=>{try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}
   try{frame.contentWindow.postMessage({type:'rif-splash-settings',settings:st},'*');}catch(e){}};
  const qBtn=(q,label)=>`<button class="rifChip" data-q="${q}" style="${st.quality===q?'background:#f5b93f;color:#17303c;border-color:#f5b93f':''}">${label}</button>`;
  $('rifModalBody').innerHTML=`
   <div class="rifSetRow"><span>🎚️ Общая громкость</span><input type="range" id="rifVolMaster" min="0" max="100" value="${Math.round(st.master*100)}"><b id="rifVolMasterVal" style="min-width:42px;text-align:right">${Math.round(st.master*100)}%</b></div>
   <div class="rifSetRow"><span>✨ Качество</span><div class="rifQBtns">${qBtn('low','Низкое')}${qBtn('medium','Среднее')}${qBtn('high','Высокое')}</div></div>`;
  $('rifVolMaster').oninput=ev=>{st.master=+ev.target.value/100;$('rifVolMasterVal').textContent=ev.target.value+'%';apply();};
  root.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{st.quality=b.dataset.q;apply();openModal('settings');});
  apply();
  return;
 }
 $('rifModalTitle').textContent=kind==='local'?'💾 Локальная игра: персонаж и мир':'👥 Сетевая игра: выбор персонажа';
 $('rifModalBody').innerHTML=colsHTML()+(kind==='local'
  ?'<button class="rifPlay" id="rifAction">ИГРАТЬ</button>'
  :`<div class="rifNetRow">
     <button class="rifChip" data-role="host">🏠 Я хост</button>
     <button class="rifChip" data-role="guest">🎒 Я гость</button>
     <input class="rifIn rifCode" id="rifCode" placeholder="Код комнаты" inputmode="numeric" maxlength="6">
    </div>
    <button class="rifPlay" id="rifAction">Выберите роль</button>
    <div id="rifNetStatusMenu" style="margin-top:14px;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.28);border-radius:12px;padding:12px 15px;font-size:14.5px;font-weight:700">Статус: не подключено</div>`);
 bindForms();renderLists();renderAction();
 if(kind==='net'){
  root.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>{role=b.dataset.role;renderAction();if(role==='guest')$('rifCode').focus();});
  $('rifCode').oninput=e=>{e.target.value=e.target.value.replace(/\D/g,'').slice(0,6);if(e.target.value)role='guest';renderAction();};
 }
 const loadScript=src=>new Promise((res,rej)=>{
   const s=document.createElement('script');s.src=src;
   s.onload=res;s.onerror=()=>rej(new Error(src));document.head.appendChild(s);
 });
 const gval=name=>{try{return eval('typeof '+name+'!=="undefined"?'+name+':undefined');}catch(e){return undefined;}};
 async function preconnect(intent){
   if(!gval('openNetSocket')){
     await loadScript('js/net/config.js');
     await loadScript('js/net/transport.js');
   }
   const VA=gval('VA'),FA=gval('FA'),U7=gval('U7');
   const wake=gval('wakeNetServer'),open=gval('openNetSocket');
   if(!open||!VA)throw new Error('Сетевой модуль не загрузился');
   if(wake&&FA)await wake(FA);
   await window.__rifBuildReady;
   return new Promise((resolve,reject)=>{
     const buffer=[];let opened=false,done=false;
     const fail=m=>{if(!done){done=true;reject(new Error(m));}};
     const ws=open(VA,{
       onOpen:()=>{
         opened=true;
         const msg=intent.role==='host'
           ?{type:'create',name:intent.name,version:(window.__rifBuildHash||U7)}
           :{type:'join',code:intent.code,name:intent.name,version:(window.__rifBuildHash||U7)};
         if(ws.send)ws.send(JSON.stringify(msg));
       },
       onMessage:m=>{
         buffer.push(m);
         if(window.__rifNetForward){window.__rifNetForward(m);return;}
         if(done)return;
         if(m&&(m.type==='error'||m.error)){fail(m.message||m.error||'Сервер отклонил подключение');return;}
         done=true;
         resolve({ws,buffer,code:(m&&m.code)||intent.code||null,role:intent.role});
       },
       onError:()=>{if(!opened)fail('Сервер недоступен');},
       onClose:()=>{
         if(window.__rifNetClose){window.__rifNetClose();return;}
         if(!done)fail(opened?(intent.role==='host'?'Сервер закрыл соединение, комната не создана':'Комната не найдена или код неверный'):'Сервер недоступен');
       }
     });
     setTimeout(()=>fail('Сервер не ответил. Проверь интернет и попробуй ещё раз.'),90000);
   });
 }
 async function enterConnected(){
   sessionStorage.setItem('rif-session',JSON.stringify({playerId:selPlayer,worldId:selWorld}));
   sessionStorage.removeItem('rif-net');sessionStorage.removeItem('rif-enter');
   S.select(selPlayer,selWorld);
   window.__rifSession={playerId:selPlayer,worldId:selWorld};
   window.__rifEntered=true;
   window.__rifPreconnect=netReady;
   root.remove();
   for(const src of ['./js/game/scene.js','./js/game/main.js'])
     if(![...document.scripts].some(el=>el.src&&el.src.endsWith(src.slice(2))))await loadScript(src);
   dispatchEvent(new CustomEvent('rif-preconnect-ready'));
 }
 $('rifAction').onclick=async()=>{
  if(mode==='local'){enter(null);return;}
  const btn=$('rifAction'),st=$('rifNetStatusMenu');
  if(netReady){
    btn.disabled=true;btn.textContent='Входим…';
    try{await enterConnected();}
    catch(e){btn.disabled=false;btn.textContent='Войти в комнату';
      if(st)st.textContent='❌ Не удалось запустить игру: '+e.message;}
    return;
  }
  const intent={role,code:role==='guest'?$('rifCode').value:null,name:S.getPlayer(selPlayer)?.name||'Выживший'};
  btn.disabled=true;btn.textContent='Подключение…';
  if(st)st.textContent=role==='host'?'⏳ Создаём комнату, ждём ответ сервера…':'⏳ Подключаемся к комнате, ждём ответ сервера…';
  root.querySelectorAll('[data-role]').forEach(b=>b.disabled=true);
  const codeEl=$('rifCode');if(codeEl)codeEl.disabled=true;
  try{
    netReady=await preconnect(intent);
    if(netReady.code&&codeEl)codeEl.value=netReady.code;
    if(st)st.innerHTML='✅ Подключено'+(netReady.code?' · код комнаты <b style="letter-spacing:.2em">'+netReady.code+'</b>':'');
    btn.disabled=false;btn.textContent='Войти в комнату';
  }catch(e){
    netReady=null;
    if(st)st.textContent='❌ '+e.message;
    btn.disabled=false;btn.textContent='Подключиться';
    root.querySelectorAll('[data-role]').forEach(b=>b.disabled=false);
    if(codeEl)codeEl.disabled=false;
  }
 };
}
function closeModal(){$('rifModal').classList.remove('open');$('rifMain').style.visibility='';mode=null;}
$('rifGoLocal').onclick=()=>openModal('local');
$('rifGoNet').onclick=()=>openModal('net');
$('rifGoSet').onclick=()=>openModal('settings');
$('rifClose').onclick=closeModal;
addEventListener('keydown',e=>{if(e.code==='Escape')closeModal();});

const frame=document.createElement('iframe');
frame.src='js/ui/splash-scene.html';frame.title='RIF';
addEventListener('pointerdown',()=>{try{frame.contentWindow.postMessage({type:'rif-splash-unlock'},'*');}catch(e){}});
addEventListener('keydown',()=>{try{frame.contentWindow.postMessage({type:'rif-splash-unlock'},'*');}catch(e){}});
root.prepend(frame);
})();