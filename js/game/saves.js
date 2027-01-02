
// RIF saves: игроки и миры отдельно, как в Terraria. Только браузер (localStorage).
(function(){
const KEY='rif-saves-v1';
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,9);
let db={version:1,players:[],worlds:[],lastPlayerId:null,lastWorldId:null};
try{const raw=localStorage.getItem(KEY); if(raw) db={...db,...JSON.parse(raw)};}catch(e){}
let saveTimer=0;
function persist(){clearTimeout(saveTimer);saveTimer=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(db));}catch(e){console.warn('RIF save failed',e);}},120);}
function persistNow(){clearTimeout(saveTimer);try{localStorage.setItem(KEY,JSON.stringify(db));}catch(e){}}
const clone=o=>JSON.parse(JSON.stringify(o??null));
function createPlayer(name,appearance){const p={id:uid(),name:(name||'Выживший').trim()||'Выживший',appearance:appearance||{item:'shirt',variant:0,clothingId:'teal'},inventory:null,selectedSlot:0,createdAt:Date.now(),updatedAt:Date.now()};db.players.push(p);db.lastPlayerId=p.id;persist();return clone(p);}
function createWorld(name,seed){const w={id:uid(),name:(name||'Новый мир').trim()||'Новый мир',seed:seed??Math.floor(Math.random()*1e9),time:10.4,weather:'clear',raftTiles:null,loot:null,playerPos:null,createdAt:Date.now(),updatedAt:Date.now()};db.worlds.push(w);db.lastWorldId=w.id;persist();return clone(w);}
function getPlayer(id){return clone(db.players.find(p=>p.id===id)||null);}
function getWorld(id){return clone(db.worlds.find(w=>w.id===id)||null);}
function updatePlayer(id,patch){const p=db.players.find(x=>x.id===id);if(!p)return null;Object.assign(p,patch,{updatedAt:Date.now()});persist();return clone(p);}
function updateWorld(id,patch){const w=db.worlds.find(x=>x.id===id);if(!w)return null;Object.assign(w,patch,{updatedAt:Date.now()});persist();return clone(w);}
function removePlayer(id){db.players=db.players.filter(p=>p.id!==id);if(db.lastPlayerId===id)db.lastPlayerId=db.players[0]?.id||null;persist();}
function removeWorld(id){db.worlds=db.worlds.filter(w=>w.id!==id);if(db.lastWorldId===id)db.lastWorldId=db.worlds[0]?.id||null;persist();}
// Текущая сессия: заполняется меню перед стартом игры
const session={playerId:null,worldId:null};
function collectFromGame(){
  const patchP={},patchW={};
  try{if(window.__rifSerializeInventory)patchP.inventory=window.__rifSerializeInventory();}catch(e){}
  try{if(window.__rifAppearance){patchP.appearance=window.__rifAppearance();const cur=db.players.find(x=>x.id===session.playerId);if(cur&&cur.appearance&&cur.appearance.hair&&patchP.appearance&&!patchP.appearance.hair)patchP.appearance.hair=cur.appearance.hair;}}catch(e){}
  try{if(window.__rifRaftTiles)patchW.raftTiles=clone(window.__rifRaftTiles);}catch(e){}
  try{if(window.__rifSerializeLoot)patchW.loot=window.__rifSerializeLoot();}catch(e){}
  try{if(window.__rifWorldState)Object.assign(patchW,window.__rifWorldState());}catch(e){}
  if(session.playerId&&Object.keys(patchP).length)updatePlayer(session.playerId,patchP);
  if(session.worldId&&Object.keys(patchW).length)updateWorld(session.worldId,patchW);
  persistNow();
}
setInterval(()=>{if(session.playerId||session.worldId)collectFromGame();},20000);
addEventListener('beforeunload',collectFromGame);
document.addEventListener('visibilitychange',()=>{if(document.hidden)collectFromGame();});
window.RifSaves={listPlayers:()=>clone(db.players),listWorlds:()=>clone(db.worlds),createPlayer,createWorld,getPlayer,getWorld,updatePlayer,updateWorld,removePlayer,removeWorld,session,collectFromGame,
 get lastPlayerId(){return db.lastPlayerId},get lastWorldId(){return db.lastWorldId},
 select(playerId,worldId){session.playerId=playerId;session.worldId=worldId;db.lastPlayerId=playerId;db.lastWorldId=worldId;persistNow();}};
})();
