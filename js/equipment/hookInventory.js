
// Крюк с верёвкой + единый инвентарь (быстрые слоты и рюкзак).
var HOOK_RANGE=14,HOOK_DEPTH=2; // крюк достаёт лут до 2 м под поверхностью
var ITEM_DEFS={
 log:{name:"Бревно",icon:"🪵",tool:false,weight:8,buoyancy:0.35},
 bottle:{name:"Бутылка",icon:"🍾",tool:false,weight:1,buoyancy:0.35},
 crate:{name:"Ящик",icon:"📦",tool:false,weight:6,buoyancy:0.45},
 barrel:{name:"Бочка",icon:"🛢️",tool:false,weight:25,buoyancy:0.5},
 plank:{name:"Доска",icon:"🪵",tool:false,weight:4,buoyancy:0.35},
 plastic:{name:"Пластик",icon:"🧴",tool:false,weight:0.3,buoyancy:0.25},
 glass:{name:"Стекло",icon:"🫙",tool:false,weight:1.2,buoyancy:0.8},
 rope:{name:"Верёвка",icon:"🪢",tool:false,weight:2,buoyancy:0.6},
 fish:{name:"Рыба",icon:"🐟",tool:false,weight:1,buoyancy:0.7},
 apple:{name:"Яблоко",icon:"🍎",tool:false,weight:0.2,buoyancy:0.55},
 water:{name:"Вода",icon:"💧",tool:false,weight:5,buoyancy:0.85},
 axe:{name:"Топор",icon:"🪓",tool:true,weight:3,buoyancy:0.85},
 hammer:{name:"Молоток",icon:"🔨",tool:true,weight:2,buoyancy:0.85},
 hook:{name:"Крюк",icon:"🪝",tool:true,weight:1,buoyancy:0.8},
 oar:{name:"Весло",icon:"🛶",tool:true,weight:2.5,buoyancy:0.35},
 mallet:{name:"Киянка",icon:"🔨",tool:true,weight:2,buoyancy:0.5},
 tile:{name:"Плитка плота",icon:"🟫",tool:false,weight:14,buoyancy:0.3},
 lanternTile:{name:"Плитка с фонарём",icon:"🏮",tool:false,weight:16,buoyancy:0.3}
};
function itemDef(type){return ITEM_DEFS[type]||{name:type,icon:"❔",tool:false,weight:2,buoyancy:0.8}}
function stackMax(type){return itemDef(type).tool?1:99}

function buildHookInventory(opts){
 window.__rifColliders=opts.colliders||[];
 // ящик и бочка с плота убраны, их коллайдеры тоже: остаётся палуба и стойка фонаря
 var raftColliderCleanupUntil=performance.now()+4000;
 var raftInitTransform=null,lanternCollider=null;
 function cleanRaftColliders(){
  if(!opts.colliders||!opts.getRaft)return;
  if(!raftInitTransform){var r0=opts.getRaft();raftInitTransform={x:r0.x,z:r0.z,ry:r0.ry||0}}
  var r=raftInitTransform,cs=Math.cos(r.ry),sn=Math.sin(r.ry);
  for(var i=opts.colliders.length-1;i>=0;i--){var c=opts.colliders[i];
   if(!c||c===lanternCollider)continue;
   var dx=c.x-r.x,dz=c.z-r.z;
   var lx=dx*cs-dz*sn,lz=dx*sn+dz*cs;
   // старый плот целиком: палуба, фонарь, ящик, бочка — всё удаляем
   if(Math.abs(lx)<=3.2&&Math.abs(lz)<=1.8)opts.colliders.splice(i,1)}
  if(!lanternCollider){
   lanternCollider={x:0,z:0,r:0.15,top:2.6,bottom:0.3,kind:"raft",mantle:0};
   opts.colliders.push(lanternCollider);
  }
  updateLanternCollider();
 }
 function updateLanternCollider(){
  if(!lanternCollider||!opts.getRaft)return;
  var r=opts.getRaft(),lp=window.__rifLanternLocal;if(!lp){lanternCollider.x=1e6;lanternCollider.z=1e6;return}
  var cs=Math.cos(r.ry||0),sn=Math.sin(r.ry||0);
  lanternCollider.x=r.x+lp.x*cs+lp.z*sn;
  lanternCollider.z=r.z-lp.x*sn+lp.z*cs;
 }
 cleanRaftColliders();
 // opts: scene, camera, dom, loot, getPlayer, getHand, isPaused
 for(var li of opts.loot){var ld=itemDef(li.type);li.weight=ld.weight;li.buoyancy=ld.buoyancy;
  if(li.baseRotY===undefined)li.baseRotY=li.g.rotation.y}
 var hot=[{type:"oar",count:1},{type:"mallet",count:1},{type:"tile",count:10},{type:"lanternTile",count:2},null]; // весло для теста плавания       // слоты 1..5, слот 6 = рюкзак
 var pack=new Array(16).fill(null);
 var selected=0, packOpen=false;
 var held=null; // {item:{type,count}, from:{area,index}} при разделении/перетаскивании кликом

 function areaArr(area){return area==="hot"?hot:pack}
 function addItem(type,count){
  count=count||1; var max=stackMax(type);
  // 1) существующий неполный стак в быстрых слотах
  // 2) свободный быстрый слот (новый стак, в т.ч. если прежний =99)
  // 3) существующий стак в рюкзаке, 4) свободный слот рюкзака
  var order=[["hot",true],["hot",false],["pack",true],["pack",false]];
  for(var pass of order){
   var arr=areaArr(pass[0]);
   for(var i=0;i<arr.length&&count>0;i++){
    var s=arr[i];
    if(pass[1]&&s&&s.type===type&&s.count<max){var take=Math.min(max-s.count,count);s.count+=take;count-=take}
    else if(!pass[1]&&!s){var take2=Math.min(max,count);arr[i]={type:type,count:take2};count-=take2}
   }
  }
  render();
  return count; // >0 = не влезло, вызывающий выбрасывает рядом
 }
 function moveSlot(from,to){
  if(from.area===to.area&&from.index===to.index)return;
  var A=areaArr(from.area),B=areaArr(to.area),a=A[from.index],b=B[to.index];
  if(!a)return;
  if(b&&b.type===a.type&&stackMax(a.type)>1){
   var take=Math.min(stackMax(a.type)-b.count,a.count);
   b.count+=take;a.count-=take;if(a.count<=0)A[from.index]=null;
  }else{A[from.index]=b;B[to.index]=a}
  render();
 }
 function placeHeld(to){
  if(!held)return false;
  var B=areaArr(to.area),b=B[to.index],a=held.item;
  if(!b){B[to.index]=a;held=null}
  else if(b.type===a.type&&stackMax(a.type)>1){
   var take=Math.min(stackMax(a.type)-b.count,a.count);
   b.count+=take;a.count-=take;if(a.count<=0)held=null;
  }else return false;
  render();return true;
 }
 function splitSlot(area,index){
  var arr=areaArr(area),s=arr[index];
  if(!s||s.count<2||held)return;
  var half=Math.floor(s.count/2);
  s.count-=half;held={item:{type:s.type,count:half}};
  render();
 }

 // ---------- UI ----------
 var root=document.createElement("div");
 root.style.cssText="position:absolute;left:50%;bottom:12px;transform:translateX(-50%);z-index:45;display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:none;font-family:inherit";
 var packEl=document.createElement("div");
 packEl.style.cssText="display:none;grid-template-columns:repeat(4,52px);gap:6px;padding:10px;border-radius:16px;background:rgba(10,30,40,.55);backdrop-filter:blur(10px);pointer-events:auto";
 var hotEl=document.createElement("div");
 hotEl.style.cssText="display:flex;gap:6px;padding:6px;border-radius:16px;background:rgba(10,30,40,.55);backdrop-filter:blur(10px);pointer-events:auto";
 var hint=document.createElement("div");
 hint.style.cssText="display:none;padding:4px 14px;border-radius:999px;background:rgba(10,30,40,.65);color:#fff;font-size:13px;font-weight:800;pointer-events:none";
 root.append(hint,packEl,hotEl);
 (opts.dom.parentElement||document.body).appendChild(root);
 var hintTimer=0;
 function showHint(text){hint.textContent=text;hint.style.display="block";clearTimeout(hintTimer);hintTimer=setTimeout(()=>hint.style.display="none",1800)}

 var ghost=document.createElement("div");
 ghost.style.cssText="position:fixed;z-index:99;pointer-events:none;display:none;font-size:26px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.6))";
 document.body.appendChild(ghost);
 function moveGhost(x,y,item){ghost.style.display="block";ghost.style.left=(x-14)+"px";ghost.style.top=(y-16)+"px";ghost.innerHTML=iconHTML(item.type)+(item.count>1?" "+item.count:"")}

 function iconHTML(type){
  if(type==="oar")return "<svg width='34' height='34' viewBox='0 0 48 48'><g transform='rotate(38 24 24)'><rect x='22.4' y='3' width='3.2' height='27' rx='1.6' fill='#a97c4f'/><path d='M24 27 C29 32 29.5 40 24 46 C18.5 40 19 32 24 27 Z' fill='#c99a63' stroke='#8a6238' stroke-width='1.4'/><rect x='20.5' y='2' width='7' height='3.4' rx='1.7' fill='#8a6238'/></g></svg>";
  return itemDef(type).icon;
 }
 function slotEl(area,index){
  var s=areaArr(area)[index];
  var el=document.createElement("button");
  el.type="button";el.dataset.area=area;el.dataset.index=index;
  var sel=area==="hot"&&index===selected;
  el.style.cssText="touch-action:none;-webkit-user-select:none;user-select:none;position:relative;width:52px;height:52px;border-radius:12px;border:0;cursor:pointer;color:#fff;font-size:24px;display:flex;align-items:center;justify-content:center;background:"+(sel?"#f5b93f":"rgba(255,255,255,.14)")+";box-shadow:"+(sel?"0 0 0 2px rgba(255,255,255,.8)":"none");
  if(s){
   el.title=itemDef(s.type).name+" × "+s.count;
   el.innerHTML="<span style='display:flex'>"+iconHTML(s.type)+"</span>"+(s.count>1?"<span style='position:absolute;right:4px;bottom:2px;font-size:12px;font-weight:900;text-shadow:0 1px 2px #000'>"+s.count+"</span>":"");
  }
  el.innerHTML+="<span style='position:absolute;left:5px;top:2px;font-size:10px;font-weight:900;opacity:.65'>"+(area==="hot"?index+1:"")+"</span>";
  el.addEventListener("contextmenu",function(ev){ev.preventDefault();splitSlot(area,index);if(held)moveGhost(ev.clientX,ev.clientY,held.item)});
  el.addEventListener("pointerdown",function(ev){
   if(ev.button!==0&&ev.pointerType==="mouse")return;
   ev.preventDefault();
   try{el.setPointerCapture(ev.pointerId)}catch(e){}
   if(held){if(placeHeld({area:area,index:index}))ghost.style.display="none";return}
   var start={x:ev.clientX,y:ev.clientY},dragging=false,item=areaArr(area)[index];
   function mv(e2){
    if(e2.pointerId!==ev.pointerId)return;
    e2.preventDefault();
    if(!dragging&&Math.hypot(e2.clientX-start.x,e2.clientY-start.y)>7&&item)dragging=true;
    if(dragging){moveGhost(e2.clientX,e2.clientY,item);
     var t2=document.elementFromPoint(e2.clientX,e2.clientY);
     if(t2&&t2.closest&&t2.closest("button[data-area]"))hideThrowPreview();
     else showThrowPreview(e2.clientX,e2.clientY,item&&item.type);}
   }
   function up(e2){
    if(e2.pointerId!==ev.pointerId)return;
    window.removeEventListener("pointermove",mv);window.removeEventListener("pointerup",up);window.removeEventListener("pointercancel",cancel);
    ghost.style.display="none";hideThrowPreview();
    if(dragging){
     var t=document.elementFromPoint(e2.clientX,e2.clientY);
     var btn=t&&t.closest?t.closest("button[data-area]"):null;
     if(btn)moveSlot({area:area,index:index},{area:btn.dataset.area,index:Number(btn.dataset.index)});
     else throwFromSlot(area,index,e2.clientX,e2.clientY);
    }else if(area==="hot"){selected=index;render()}
   }
   function cancel(e2){if(e2.pointerId!==ev.pointerId)return;
    window.removeEventListener("pointermove",mv);window.removeEventListener("pointerup",up);window.removeEventListener("pointercancel",cancel);
    ghost.style.display="none";hideThrowPreview();}
   window.addEventListener("pointermove",mv,{passive:false});window.addEventListener("pointerup",up);window.addEventListener("pointercancel",cancel);
  });
  return el;
 }
 function render(){
  hotEl.innerHTML="";packEl.innerHTML="";
  for(var i=0;i<5;i++)hotEl.appendChild(slotEl("hot",i));
  var bp=document.createElement("button");
  bp.type="button";bp.title="Рюкзак (клавиша 6)";
  bp.style.cssText="position:relative;width:52px;height:52px;border-radius:12px;border:0;cursor:pointer;color:#fff;font-size:24px;background:"+(packOpen?"#f5b93f":"rgba(255,255,255,.14)");
  bp.innerHTML="🎒<span style='position:absolute;left:5px;top:2px;font-size:10px;font-weight:900;opacity:.65'>6</span>";
  bp.addEventListener("click",function(){packOpen=!packOpen;render()});
  hotEl.appendChild(bp);
  for(var j=0;j<16;j++)packEl.appendChild(slotEl("pack",j));
  packEl.style.display=packOpen?"grid":"none";
 }
 render();
 window.addEventListener("keydown",function(ev){
  if(ev.key>="1"&&ev.key<="5"){selected=Number(ev.key)-1;render()}
  else if(ev.key==="6"){packOpen=!packOpen;render()}
 });
 window.addEventListener("pointermove",function(ev){if(held)moveGhost(ev.clientX,ev.clientY,held.item)});
 // прячем старый декоративный хотбар
 var hideTries=0,hideTimer=setInterval(function(){
  var b=document.querySelector('button[aria-label*="клавиша 1"]');
  if(b&&b.parentElement){b.parentElement.style.display="none";clearInterval(hideTimer)}
  if(++hideTries>40)clearInterval(hideTimer);
 },250);

 // ---------- Крюк ----------
 function L8mat(c,r){return new w6({color:c,roughness:r})}
 var metal=L8mat(0x8f9aa6,0.32),darkMetal=L8mat(0x5d6873,0.4),ropeMat=L8mat(0xc9a86a,0.95),woodMat=L8mat(0x8a5a33,0.85);
 // автоматический гарпун: длинная рукоять всегда в руке, стреляет изогнутый наконечник-крюк
 var handleGroup=new O6();
 var hShaft=new V1(new X9(0.028,0.034,0.82,9),woodMat);hShaft.rotation.x=Math.PI/2;hShaft.position.z=0.16;
 var hGrip=new V1(new X9(0.042,0.042,0.34,9),L8mat(0x5d3d22,0.9));hGrip.rotation.x=Math.PI/2;hGrip.position.z=-0.05;
 var hButt=new V1(new K6(0.05,9,7),darkMetal);hButt.position.z=-0.24;
 var muzzle=new V1(new XZ(0.055,0.018,6,16),darkMetal);muzzle.position.z=0.58;
 var reel=new O6();reel.position.set(0,-0.09,0.12);
 var reelCore=new V1(new X9(0.055,0.055,0.09,10),darkMetal);reelCore.rotation.z=Math.PI/2;reel.add(reelCore);
 var reelCoil=[];
 for(var ri=0;ri<4;ri++){var rc=new V1(new XZ(0.062,0.016,6,18),ropeMat);rc.rotation.y=Math.PI/2;rc.position.x=-0.03+ri*0.02;reel.add(rc);reelCoil.push(rc)}
 handleGroup.add(hShaft,hGrip,hButt,muzzle,reel);
 handleGroup.traverse(function(o){o.castShadow=true});
 opts.scene.add(handleGroup);
 // наконечник: прямой стержень + крюк, изгиб вниз как в 2D
 var hookGroup=new O6();
 var tipShaft=new V1(new X9(0.02,0.024,0.44,8),darkMetal);tipShaft.rotation.x=Math.PI/2;tipShaft.position.z=0.1;
 hookGroup.add(tipShaft);
 var curvePts=[];
 for(var cpi=0;cpi<=10;cpi++){var ca=-Math.PI/2+cpi/10*Math.PI*1.5;
  curvePts.push(new T(0,-0.13-0.13*Math.sin(ca),0.31+0.13*Math.cos(ca)))}
 for(var csi=0;csi<curvePts.length-1;csi++){
  var p1=curvePts[csi],p2=curvePts[csi+1],segLen=p1.distanceTo(p2);
  var cseg=new V1(new X9(0.019,0.019,segLen+0.02,7),darkMetal);
  cseg.position.copy(p1).add(p2).multiplyScalar(0.5);
  cseg.quaternion.setFromUnitVectors(new T(0,1,0),p2.clone().sub(p1).normalize());
  hookGroup.add(cseg);
 }
 var tipEnd=curvePts[curvePts.length-1];
 var tipPoint=new V1(new v$(0.02,0.14,7),metal);
 tipPoint.position.copy(tipEnd);tipPoint.position.y+=0.05;
 var tipKnot=new V1(new K6(0.034,8,6),ropeMat);tipKnot.position.z=-0.12;
 hookGroup.add(tipPoint,tipKnot);
 hookGroup.traverse(function(o){o.castShadow=true});
 opts.scene.add(hookGroup);
 var aimDir=new T(0,0,1),muzzlePos=new T(),recoil=0;
 function faceTo(x,z,ms){var pp=opts.getPlayer();window.__rifFace={angle:Math.atan2(x-pp.x,z-pp.z),until:performance.now()+(ms||900)}}
 function updateHandle(hand,dir,pitch){
  aimDir.lerp(dir,0.35).normalize();
  handleGroup.position.copy(hand).addScaledVector(aimDir,-recoil);
  handleGroup.position.y+=0.02;
  _m.copy(handleGroup.position).add(aimDir);_m.y+=pitch||0;
  handleGroup.lookAt(_m);
  muzzlePos.set(0,0,0.58);handleGroup.localToWorld(muzzlePos);
  return muzzlePos;
 }
 // верёвка сегментами: провис + бегущая волна + петли при разматывании
 var SEG=18,ropeSegs=[];
 for(var i2=0;i2<SEG;i2++){
  var seg=new V1(new X9(0.017,0.017,1,5),ropeMat);
  seg.visible=false;opts.scene.add(seg);ropeSegs.push(seg);
 }
 var _a=new T(),_b=new T(),_m=new T(),_d=new T(),_up=new T(0,1,0),_perp=new T(),_perp2=new T(),_rh=new T(),_re=new T();
 function ropePoint(hand,end,t,out,anim){
  out.lerpVectors(hand,end,t);
  var len=hand.distanceTo(end);
  out.y-=Math.sin(t*Math.PI)*(anim.sag!==undefined?anim.sag:Math.min(0.9,len*0.08));
  if(anim.wave){
   _d.subVectors(end,hand).normalize();
   _perp.crossVectors(_d,_up);if(_perp.lengthSq()<0.001)_perp.set(1,0,0);_perp.normalize();
   _perp2.crossVectors(_d,_perp);
   var env=Math.sin(t*Math.PI),ph=anim.time*anim.waveFreq-t*anim.waveTurns*Math.PI*2;
   out.addScaledVector(_perp,Math.cos(ph)*anim.wave*env);
   out.addScaledVector(_perp2,Math.sin(ph)*anim.wave*env*0.7);
  }
  return out;
 }
 function drawRope(hand,end,show,anim){
  anim=anim||{};_rh.copy(hand);_re.copy(end);hand=_rh;end=_re;
  for(var i=0;i<SEG;i++){
   var seg=ropeSegs[i];seg.visible=show;if(!show)continue;
   ropePoint(hand,end,i/SEG,_a,anim);ropePoint(hand,end,(i+1)/SEG,_b,anim);
   _m.addVectors(_a,_b).multiplyScalar(0.5);_d.subVectors(_b,_a);
   seg.position.copy(_m);seg.scale.set(1,Math.max(_d.length(),0.001),1);
   seg.quaternion.setFromUnitVectors(_up,_d.normalize());
  }
 }
 function hookTop(out){out.set(0,0,-0.12);return hookGroup.localToWorld(out)}

 var state="idle"; // idle | windup | throw | pull
 var target=null,timer=0,fromPos=new T(),hookPos=new T(),lastTime=performance.now();
 var syncUntil=0,seed=0,throwDur=0.5,pullPhase=0,wakeTimer=0,syncSeq=0;
 function setSync(phase,item,extra){
  window.__rifHook=item?Object.assign({id:item.id,type:item.type,count:item.count||1,x:item.x,z:item.z,y:item.g.position.y,phase:phase,seq:syncSeq,hx:hookPos.x,hy:hookPos.y,hz:hookPos.z},extra||{}):null;
  syncUntil=performance.now()+1200;
 }
 function throwAt(item){
  state="windup";target=item;timer=0;syncSeq++;item.hooked=true;item.thrown=false;item.sunk=false;item.inWater=false;if(window.__rifPhysics)window.__rifPhysics.deactivate(item);item.restY=null;item.restKind=null;
  seed=Math.random()*100;
  var p=opts.getPlayer(),dist=Math.hypot(item.x-p.x,item.z-p.z);
  throwDur=0.22+dist*0.02;faceTo(item.x,item.z,2500);
 }
 function finishPull(){
  var item=target;state="idle";target=null;item.netHoldUntil=performance.now()+3000;
  var left=addItem(item.type,item.count||1);
  item.hooked=false;
  if(left>0){
   item.count=left;
   var p=opts.getPlayer(),ang=Math.random()*Math.PI*2;
   item.x=p.x+Math.cos(ang)*1.3;item.z=p.z+Math.sin(ang)*1.3;
   item.g.position.x=item.x;item.g.position.z=item.z;
   var dropSurf=surfaceY(item.x,item.z,performance.now()/1000,99);
   item.g.position.y=dropSurf.y+0.28;
   item.restKind=dropSurf.kind;item.restY=dropSurf.kind==="raft"?item.g.position.y-(opts.getRaft?opts.getRaft().y:0):item.g.position.y;
   item.restRot={x:item.g.rotation.x,y:item.g.rotation.y,z:item.g.rotation.z};
   item.taken=false;item.g.visible=true;
   setSync("drop",item);showHint("Инвентарь полон — предмет выброшен рядом");
  }else{
   item.count=0;item.taken=true;item.g.visible=false;sfxPickup(item);
   setSync("done",item);
   showHint(itemDef(item.type).icon+" "+itemDef(item.type).name+" в инвентаре");
  }
 }
 opts.dom.addEventListener("pointerdown",function(ev){
  if(ev.button!==0&&ev.pointerType==="mouse")return;
  if(tryBuildPointer(ev))return;
  if(tryStartRow(ev.clientX,ev.clientY))return;
  if(state!=="idle"||opts.isPaused())return;
  var rect=opts.dom.getBoundingClientRect(),p=opts.getPlayer();
  var best=null,bestScore=1e9,deep=null,deepScore=1e9,deepM=0,nowS=performance.now()/1000;
  for(var item of opts.loot){
   if(item.taken||item.hooked)continue;
   var grC=groundY(item.x,item.z,nowS);
   var depthC=grC.water?grC.waterY-item.g.position.y:-1; // глубина центра под поверхностью
   // летящий над водой не ловим; в воде ловим и брошенный, и утонувший, пока не глубже HOOK_DEPTH
   if(item.thrown&&depthC<-0.35)continue;
   _a.set(item.x,item.g.position.y+0.25,item.z).project(opts.camera);
   if(_a.z>1)continue;
   var sx=rect.left+(_a.x*0.5+0.5)*rect.width,sy=rect.top+(-_a.y*0.5+0.5)*rect.height;
   var dist=Math.hypot(item.x-p.x,item.z-p.z);
   var radius=Math.max(depthC>0?42:26,900*((item.r||0.5)+0.35)/Math.max(dist,1));
   var d=Math.hypot(ev.clientX-sx,ev.clientY-sy);
   if(d>=radius)continue;
   if(depthC>HOOK_DEPTH){if(d<deepScore){deepScore=d;deep=item;deepM=depthC}continue}
   if(d<bestScore){bestScore=d;best=item}
  }
  if(!best){if(deep)showHint("Слишком глубоко: "+deepM.toFixed(1)+" м, крюк достаёт до "+HOOK_DEPTH+" м");return}
  var dist2=Math.hypot(best.x-p.x,best.z-p.z);
  if(dist2>HOOK_RANGE){showHint("Не хватает верёвки: "+dist2.toFixed(0)+" м из "+HOOK_RANGE);return}
  throwAt(best);
 });

 // ---------- Брошенный лут: спавн, баллистика, отскок ----------
 var THROW_RANGE=12,GRAV=14,spawnSeq=0;
 function lootMesh(type){
  var g=new O6(),def=itemDef(type);
  var main;
  if(type==="log"||type==="plank"){main=new V1(new X9(0.16,0.16,1.6,9),woodMat);main.rotation.z=Math.PI/2}
  else if(type==="bottle"||type==="plastic"||type==="glass"){main=new V1(new X9(0.11,0.11,0.5,10),L8mat(0x2e8f6e,0.2));main.rotation.z=Math.PI/2.2}
  else if(type==="barrel"){main=new V1(new X9(0.32,0.32,0.75,12),L8mat(0x8a4b2a,0.9));main.rotation.z=Math.PI/2}
  else if(type==="oar"){
   main=new V1(new X9(0.026,0.03,1.9,8),woodMat);main.rotation.x=Math.PI/2;
   var blade=new V1(new j9(0.16,0.03,0.62),woodMat);blade.position.z=1.18;blade.castShadow=true;g.add(blade);
   var knob=new V1(new j9(0.14,0.045,0.06),woodMat);knob.position.z=-0.97;g.add(knob);
  }
  else if(type==="tile"||type==="lanternTile"){
   main=new V1(new j9(1.15,0.13,1.15),woodMat);
   for(var bxi=-1;bxi<=1;bxi+=2){var beam=new V1(new j9(0.13,0.16,1.15),L8mat(0x6e4a2c,0.95));beam.position.set(bxi*0.48,-0.1,0);beam.castShadow=true;g.add(beam)}
   if(type==="lanternTile"){
    var pst=new V1(new X9(0.035,0.045,0.85,7),darkMetal);pst.position.set(0.38,0.48,-0.38);pst.castShadow=true;g.add(pst);
    var lmp=new V1(new X9(0.11,0.14,0.24,8),L8mat(0xffc46b,0.3));lmp.position.set(0.22,0.78,-0.3);g.add(lmp);
   }
  }
  else if(type==="mallet"){
   main=new V1(new X9(0.03,0.035,0.62,8),woodMat);main.rotation.x=Math.PI/2;
   var head=new V1(new X9(0.11,0.11,0.3,10),L8mat(0xb0824f,0.9));head.position.z=0.34;head.castShadow=true;g.add(head);
  }
  else if(type==="axe"||type==="hammer"||type==="hook"){main=new V1(new j9(0.08,0.08,0.7),woodMat);main.rotation.x=Math.PI/2}
  else{main=new V1(new j9(0.55,0.55,0.55),L8mat(0xa97c4f,0.95))}
  main.castShadow=true;g.add(main);
  return g;
 }
 function spawnLoot(type,x,z,count,id){
  var item={g:lootMesh(type),x:x,z:z,ph:Math.random()*6,r:0.55,top:0.4,
   id:id||("drop-"+Date.now()+"-"+(++spawnSeq)),type:type,baseRotY:Math.random()*6,
   taken:false,count:count||1,weight:itemDef(type).weight,buoyancy:itemDef(type).buoyancy};
  item.g.position.set(x,0.4,z);opts.scene.add(item.g);opts.loot.push(item);
  return item;
 }
 window.__rifSpawnLoot=function(data){
  var ex=opts.loot.find(function(l){return l.id===data.id});
  if(ex)return ex;
  var item=spawnLoot(data.type||"crate",data.x,data.z,data.count||1,data.id);
  if(data.thrown)item.thrown=true;
  return item;
 };
 function screenToGround(cx,cy){
  var rect=opts.dom.getBoundingClientRect(),p=opts.getPlayer();
  _a.set(((cx-rect.left)/rect.width)*2-1,-((cy-rect.top)/rect.height)*2+1,0.5).unproject(opts.camera);
  _d.subVectors(_a,opts.camera.position).normalize();
  var planeY=p.y+0.2,tt=_d.y<-0.02?(planeY-opts.camera.position.y)/_d.y:40;
  tt=Math.min(Math.max(tt,0),80);
  _b.copy(opts.camera.position).addScaledVector(_d,tt);
  var dx=_b.x-p.x,dz=_b.z-p.z,dist=Math.hypot(dx,dz);
  if(dist>THROW_RANGE){dx*=THROW_RANGE/dist;dz*=THROW_RANGE/dist;dist=THROW_RANGE}
  if(dist<1.6){if(dist>0.01){dx*=1.6/dist;dz*=1.6/dist}else{dx=1.6;dz=0}dist=1.6}
  return{x:p.x+dx,z:p.z+dz,dist:dist};
 }
 function throwFromSlot(area,index,cx,cy){
  var arr=areaArr(area),s=arr[index];if(!s)return;
  var tgt=screenToGround(cx,cy),p=opts.getPlayer();faceTo(tgt.x,tgt.z,700);
  arr[index]=null;render();
  var item=spawnLoot(s.type,p.x,p.z+0.01,s.count);
  var startY=p.y+1.25;
  item.g.position.set(p.x,startY,p.z);
  var gy=surfaceY(tgt.x,tgt.z,performance.now()/1000,startY).y+halfHOf(s.type);
  var flight=0.55+tgt.dist*0.075;
  syncSeq++;item.thrown=true;item.thrownByMe=true;item.netHoldUntil=performance.now()+((opts.isHost&&!opts.isHost())?900:4000);item.settling=null;item.restY=null;item.restKind=null;item.restRot=null;item.sunk=false;item.inWater=false;
  var effG=physReady()?9.81:GRAV;item.vel={x:(tgt.x-p.x)/flight,y:(gy-startY+0.5*effG*flight*flight)/flight,z:(tgt.z-p.z)/flight};
  var spinK=2.2/Math.sqrt(item.weight||2);
  item.spin={x:(Math.random()-0.5)*11*spinK,y:(Math.random()-0.5)*7*spinK,z:(Math.random()-0.5)*11*spinK};
  item.bounces=0;item.wasInWater=false;item.physSettled=false;
  if(physReady())window.__rifPhysics.launch(item);
  syncSeq++;setSync("throw",item,{vx:item.vel.x,vy:item.vel.y,vz:item.vel.z,sx:item.spin.x,sy:item.spin.y,sz:item.spin.z,y:startY});
  showHint(itemDef(s.type).icon+" брошено");
 }
 function groundY(x,z,now){
  var water=m7(x,z,now)*0.9-0.05,land=G8(x,z);
  return{ y:Math.max(water,land), water:land<water-0.05, land:land, waterY:water };
 }
 // всплеск: капли + кольца
 var drops=[],dropIdx=0;
 for(var di=0;di<90;di++){
  var dm=new V1(new K6(0.035,6,5),new HQ({color:0xeaf7ff,transparent:true,opacity:0.9,depthWrite:false}));
  dm.visible=false;opts.scene.add(dm);drops.push({m:dm,vel:new T(),life:0});
 }
 var splashRings=[];
 for(var si=0;si<6;si++){
  var sm=new V1(new HZ(0.45,0.55,28),new HQ({color:0xffffff,transparent:true,opacity:0,depthWrite:false}));
  sm.rotation.x=-Math.PI/2;sm.visible=false;sm.renderOrder=4;opts.scene.add(sm);
  splashRings.push({m:sm,t:1});
 }
 function splash(x,y,z,power){
  var n=Math.min(34,10+power*4|0);
  for(var i=0;i<n;i++){
   var d=drops[dropIdx++%drops.length],ang=Math.random()*6.28,sp=(0.4+Math.random()*1.1)*Math.min(power,3)*0.55;
   d.m.position.set(x+(Math.random()-0.5)*0.3,y,z+(Math.random()-0.5)*0.3);
   d.vel.set(Math.cos(ang)*sp,1.6+Math.random()*2.2*Math.min(power,3)*0.6,Math.sin(ang)*sp);
   d.life=0.55+Math.random()*0.35;d.m.visible=true;
   var s=0.6+Math.random()*1.1;d.m.scale.set(s,s*1.5,s);
  }
  for(var r of splashRings)if(r.t>=1){r.t=0;r.m.position.set(x,y+0.03,z);r.m.visible=true;break}
  if(opts.spawnRing)try{opts.spawnRing()(x,y+0.02,z,0.9+power*0.25,0.9)}catch(e){}
 }
 function updateSplash(dt){
  for(var d of drops){if(d.life<=0)continue;d.life-=dt;d.vel.y-=9.5*dt;
   d.m.position.addScaledVector(d.vel,dt);if(d.life<=0)d.m.visible=false}
  for(var r of splashRings){if(r.t>=1)continue;r.t+=dt*1.4;
   var s=0.5+r.t*2.6;r.m.scale.set(s,s,s);r.m.material.opacity=0.55*(1-r.t);
   if(r.t>=1)r.m.visible=false}
 }

 // ---------- звуки крюка ----------
 function audio(){var a=opts.getAudio?opts.getAudio():null;if(a&&a.ctx&&a.ctx.state==="suspended")a.ctx.resume();return a}
 var __sfxSeq=0,__sfxRemote=false;window.__rifSfxEvents=[];
 function emitSfx(kind,x,z,extra){if(__sfxRemote)return;var p=opts.getPlayer();window.__rifSfxEvents.push(Object.assign({seq:++__sfxSeq,kind:kind,x:(typeof x==="number"?x:p.x),z:(typeof z==="number"?z:p.z)},extra||{}));if(window.__rifSfxEvents.length>24)window.__rifSfxEvents.splice(0,window.__rifSfxEvents.length-24)}
 window.__rifPlayRemoteSfx=function(ev){var p=opts.getPlayer(),dist=Math.hypot(ev.x-p.x,ev.z-p.z);if(dist>32)return;__sfxRemote=true;try{
  if(ev.kind==="shot")sfxShot();else if(ev.kind==="rowCatch")sfxRowCatch();else if(ev.kind==="rowExit")sfxRowExit();
  else if(ev.kind==="pickup")sfxPickup({weight:ev.w||2});else if(ev.kind==="catch")sfxCatch({weight:ev.w||2},!!ev.water);
  else if(ev.kind==="drag")sfxDrag(ev.surf||"water",{weight:ev.w||2},ev.speed||1);
  else if(ev.kind==="thock")sfxThock();else if(ev.kind==="install")sfxInstall();else if(ev.kind==="crack")sfxCrack();else if(ev.kind==="click")sfxClick();
 }finally{__sfxRemote=false}};
 function sfxRowCatch(){emitSfx("rowCatch");
  var a=audio();if(!a||!a.ctx)return;
  if(a.splash)a.splash(0,0.55);
  a.burst({buf:a.pinkBuf,type:"bandpass",freq:650,freqEnd:380,q:0.8,dur:0.42,attack:0.06,gain:0.16,pan:0});
  a.burst({buf:a.pinkBuf,type:"lowpass",freq:300,q:1,dur:0.3,attack:0.03,gain:0.07,pan:0});
 }
 function sfxRowExit(){emitSfx("rowExit");
  var a=audio();if(!a||!a.ctx)return;
  a.burst({buf:a.pinkBuf,type:"bandpass",freq:1100,freqEnd:700,q:1,dur:0.16,attack:0.01,gain:0.06,pan:0});
 }
 function sfxShot(){emitSfx("shot");
  var a=audio();if(!a||!a.ctx)return;
  a.burst({buf:a.whiteBuf,type:"bandpass",freq:3200,freqEnd:900,q:2.2,dur:0.22,gain:0.3,attack:0.005,pan:0});
  a.burst({buf:a.pinkBuf,type:"highpass",freq:1800,q:0.7,dur:0.1,gain:0.18,attack:0.003,pan:0});
  a.tone({freq:240,freqEnd:90,dur:0.09,gain:0.08,type:"triangle",pan:0});
 }
 function sfxPickup(item){emitSfx("pickup",item&&item.x,item&&item.z,{w:item&&item.weight});
  var a=audio();if(!a||!a.ctx)return;
  a.tone({freq:175,freqEnd:88,dur:0.14,gain:0.2,type:"triangle",pan:0});
  a.burst({buf:a.pinkBuf,type:"lowpass",freq:520,q:0.7,dur:0.11,gain:0.16,attack:0.004,pan:0});
  a.tone({freq:320,freqEnd:210,dur:0.07,gain:0.05,type:"sine",pan:0});
 }
 function sfxCatch(item,inWater){emitSfx("catch",item&&item.x,item&&item.z,{w:item&&item.weight,water:!!inWater});
  var a=audio();if(!a||!a.ctx)return;
  var w=item.weight||2;
  a.tone({freq:1900+Math.random()*500,freqEnd:1100,dur:0.14,gain:0.05,type:"square",filterFreq:2600,pan:0});
  a.tone({freq:150-Math.min(w,20)*3,freqEnd:70,dur:0.16,gain:0.1+Math.min(w,25)*0.004,type:"sine",pan:0});
  a.burst({buf:a.pinkBuf,type:"lowpass",freq:700,q:0.6,dur:0.12,gain:0.12,attack:0.004,pan:0});
  if(inWater)a.splash(0,0.7);
 }
 var dragAcc=0;
 function sfxDrag(kind,item,speed){emitSfx("drag",item&&item.x,item&&item.z,{surf:kind,w:item&&item.weight,speed:speed});
  var a=audio();if(!a||!a.ctx)return;
  var w=item.weight||2;if(!isFinite(speed))speed=1;var g=Math.min(0.22,0.05+speed*0.03+w*0.004);
  if(kind==="water"){
   a.burst({buf:a.pinkBuf,type:"bandpass",freq:750+Math.random()*250,freqEnd:420,q:0.8,dur:0.28,gain:g,attack:0.05,bus:a.ambBus,pan:0});
  }else if(kind==="raft"){
   a.burst({buf:a.pinkBuf,type:"lowpass",freq:520,q:1.2,dur:0.16,gain:g,attack:0.01,pan:0});
   a.tone({freq:110+Math.random()*30,freqEnd:75,dur:0.12,gain:g*0.5,type:"triangle",pan:0});
  }else{ // земля: песок/трава/камень одним шершавым скрежетом
   a.burst({buf:a.whiteBuf,type:"bandpass",freq:1400+Math.random()*700,q:0.7,dur:0.2,gain:g*0.8,attack:0.03,pan:0});
   a.burst({buf:a.pinkBuf,type:"lowpass",freq:600,q:0.5,dur:0.18,gain:g*0.7,attack:0.02,pan:0});
  }
 }
 // поверхность с учётом плота и коллайдеров (камни, деревья, постройки на плоту)
 function surfaceY(x,z,now,prevY){
  var gr=groundY(x,z,now),best=gr.y,kind=gr.water?"water":"land";
  if(opts.getRaft){
   var loc=raftLocal({x:x,z:z}),raft=opts.getRaft();
   if(loc&&(window.__rifRaftContainsLocal?window.__rifRaftContainsLocal(loc.x,loc.z,0.04):Math.abs(loc.x)<=2.2&&Math.abs(loc.z)<=1.5)){
    var deck=raft.y+0.32;
    if(deck>best&&prevY>=deck-0.35){best=deck;kind="raft"}
   }
  }
  for(var c of(opts.colliders||[])){
   var dx=x-c.x,dz=z-c.z,top,bottom;
   if(c.kind==="raft"){top=(opts.getRaft?opts.getRaft().y:0)+c.top;bottom=(opts.getRaft?opts.getRaft().y:0)+c.bottom}
   else if(c.ex!==undefined){var q=(dx/c.ex)*(dx/c.ex)+(dz/c.ez)*(dz/c.ez);if(q>=1)continue;
    top=c.cy+c.ey*Math.sqrt(1-q);bottom=c.cy-c.ey*Math.sqrt(1-q)}
   else{top=c.top;bottom=c.bottom}
   var inside;
   if(c.box){var cs=Math.cos(c.box.yaw),sn=Math.sin(c.box.yaw);
    inside=Math.abs(dx*cs-dz*sn)<=c.box.hx&&Math.abs(dx*sn+dz*cs)<=c.box.hz}
   else if(c.ex!==undefined)inside=true;
   else inside=dx*dx+dz*dz<c.r*c.r;
   if(inside&&top>best&&prevY>=top-0.4){best=top;kind="solid"}
  }
  return{y:best,kind:kind,waterY:gr.waterY};
 }
 // боковые столкновения: отталкивание от цилиндров/эллипсоидов/боксов
 function collideSides(item,prev){
  var g=item.g;
  for(var c of(opts.colliders||[])){
   var dx=g.position.x-c.x,dz=g.position.z-c.z,top,bottom,rad;
   if(c.kind==="raft"){var ry=opts.getRaft?opts.getRaft().y:0;top=ry+c.top;bottom=ry+c.bottom;rad=c.r}
   else if(c.ex!==undefined){top=c.cy+c.ey;bottom=c.cy-c.ey;rad=Math.max(c.ex,c.ez)}
   else{top=c.top;bottom=c.bottom;rad=c.r}
   if(g.position.y<bottom-0.2||g.position.y>top-0.15)continue; // выше верха: приземлится сверху
   var rr=rad+0.22,d2=dx*dx+dz*dz;
   if(d2>=rr*rr||d2<0.0001)continue;
   var d=Math.sqrt(d2),nx=dx/d,nz=dz/d;
   g.position.x=c.x+nx*rr;g.position.z=c.z+nz*rr;
   var vn=item.vel.x*nx+item.vel.z*nz;
   if(vn<0){item.vel.x-=1.45*vn*nx;item.vel.z-=1.45*vn*nz;
    item.vel.x*=0.75;item.vel.z*=0.75;item.spin.x*=0.6;item.spin.z*=0.6}
  }
 }
 function freezeRest(item,kind,y){
  var g=item.g;
  item.thrown=false;item.thrownByMe=false;item.netHoldUntil=performance.now()+3000;item.settling=null;item.pushVel={x:0,z:0};item.inWater=false;item.vel=null;
  item.restKind=kind;item.restY=kind==="raft"?y-(opts.getRaft?opts.getRaft().y:0)
   :kind==="water"?0.02+(1-(item.buoyancy===undefined?0.8:item.buoyancy))*0.34:y;
  item.restRot={x:g.rotation.x,y:g.rotation.y,z:g.rotation.z};
  item.baseRotY=g.rotation.y;item.smoothY=g.position.y;
  setSync("drop",item);
 }
 function flatTarget(a){return Math.round(a/Math.PI)*Math.PI}
 function updateThrown(dt,now){
  updateSplash(dt);
  if(physReady()){
   for(var li of opts.loot){
    if(li.thrown&&li.thrownByMe&&!li.physLocal&&li.vel&&li.spin){
     li.physSettled=false;window.__rifPhysics.launch(li);
    }
   }
   window.__rifPhysics.step(dt,{
    raft:opts.getRaft?opts.getRaft():null,
    groundAt:function(x,z){return groundY(x,z,now)}
   },opts.loot);
   for(var pi of opts.loot){
    if(!pi.physLocal||pi.taken)continue;
    var pb=pi.physBody;if(!pb)continue;
    var lv=pb.linvel(),av=pb.angvel();
    var slow=Math.hypot(lv.x,lv.y,lv.z)<0.14&&Math.hypot(av.x,av.y,av.z)<0.35;
    var grP=groundY(pi.x,pi.z,now);
    if(pi.thrown&&grP.water&&!pi.wasInWater){pi.wasInWater=true;
     splash(pi.x,grP.waterY+0.05,pi.z,1.4)}
    var submerged=(pi.buoyancy||0.8)<1&&pi.g.position.y<grP.waterY-0.12&&grP.land<grP.waterY+0.05;
    if(submerged){pi.physRestT=0;pb.wakeUp()}
    else if(slow||pb.isSleeping()){
     pi.physRestT=(pi.physRestT||0)+dt;
     if(pi.physRestT>0.45){
      var surfP=surfaceY(pi.x,pi.z,now,pi.g.position.y+1);
      var kindP=grP.water?"water":surfP.kind;
      if((pi.buoyancy||0.8)>=1&&grP.water){pi.sunk=true;kindP="sunk";
       showHint(itemDef(pi.type).icon+" утонуло")}
      // движок остаётся хозяином позиции: тело не отключаем,
      // старую фиксацию покоя не применяем, только помечаем для сети
      pi.wasInWater=false;
      if(!pi.physSettled){
       pi.physSettled=true;pi.thrown=false;pi.thrownByMe=false;pi.netHoldUntil=performance.now()+3000;
       pi.restKind="phys";pi.restY=pi.g.position.y;
       pi.restRot={x:pi.g.rotation.x,y:pi.g.rotation.y,z:pi.g.rotation.z};
       if(kindP==="sunk")pi.sunk=true;
       setSync("drop",pi);
      }
     }
    }else pi.physRestT=0;
   }
  }
  for(var item of opts.loot){
   if(item.physLocal)continue;
   if(!item.thrown||item.taken)continue;
   var g=item.g,w=item.weight||2,buoy=item.buoyancy===undefined?0.8:item.buoyancy;
   if(item.settling){ // опрокидывание на твёрдой поверхности: момент силы к плоской позе
    var st=item.settling;st.t+=dt;
    var tx=flatTarget(g.rotation.x),tz=flatTarget(g.rotation.z);
    var ex=tx-g.rotation.x,ez=tz-g.rotation.z;
    var kk=26/(1+w*0.06);
    item.spin.x+=ex*kk*dt;item.spin.z+=ez*kk*dt;
    var damp=Math.exp(-dt*3.2);item.spin.x*=damp;item.spin.z*=damp;item.spin.y*=Math.exp(-dt*4);
    g.rotation.x+=item.spin.x*dt;g.rotation.y+=item.spin.y*dt;g.rotation.z+=item.spin.z*dt;
    // центр приподнят, пока предмет стоит углом, и опускается по мере укладки
    var tilt=Math.min(1,Math.hypot(Math.sin(g.rotation.x),Math.sin(g.rotation.z)));
    var surf2=surfaceY(item.x,item.z,now,g.position.y+1);
    var targetY=surf2.y+0.26+(item.r||0.5)*0.85*tilt;
    g.position.y+=(targetY-g.position.y)*(1-Math.exp(-dt*14));
    // лёгкое скольжение по инерции с трением
    item.x+=st.vx*dt;item.z+=st.vz*dt;g.position.x=item.x;g.position.z=item.z;
    st.vx*=Math.exp(-dt*5);st.vz*=Math.exp(-dt*5);
    if((Math.abs(ex)<0.025&&Math.abs(ez)<0.025&&Math.abs(item.spin.x)<0.25&&Math.abs(item.spin.z)<0.25)||st.t>2.5){
     g.rotation.x=tx;g.rotation.z=tz;
     var surf3=surfaceY(item.x,item.z,now,g.position.y+1);
     g.position.y=surf3.y+0.26;
     freezeRest(item,surf3.kind==="water"?"land":surf3.kind,g.position.y);
    }
    continue;
   }
   if(item.inWater){ // погружение, всплытие или тонутие
    if(!item.vel)continue;
    var gr=groundY(item.x,item.z,now),waterY=gr.waterY;
    if(buoy>=1){ // тяжелее воды: тонет до дна, выловить нельзя
     item.vel.y+=(-GRAV*(1-1/buoy)-item.vel.y*1.6)*dt;
     item.vel.x*=Math.exp(-dt*2);item.vel.z*=Math.exp(-dt*2);
     g.position.x+=item.vel.x*dt;g.position.y+=item.vel.y*dt;g.position.z+=item.vel.z*dt;
     item.x=g.position.x;item.z=g.position.z;
     g.rotation.x+=item.spin.x*dt*0.3;g.rotation.z+=item.spin.z*dt*0.3;
     var bed=G8(item.x,item.z)+0.28;
     if(g.position.y<=bed){g.position.y=bed;item.sunk=true;freezeRest(item,"sunk",bed);
      showHint(itemDef(item.type).icon+" утонуло")}
    }else{
     var floatY=waterY+0.02+(1-buoy)*0.34; // чем легче, тем выше сидит
     item.vel.y+=((floatY-g.position.y)*22-item.vel.y*4.5)*dt;
     item.vel.x*=Math.exp(-dt*2.5);item.vel.z*=Math.exp(-dt*2.5);
     g.position.x+=item.vel.x*dt;g.position.y+=item.vel.y*dt;g.position.z+=item.vel.z*dt;
     item.x=g.position.x;item.z=g.position.z;
     // плавучесть выравнивает предмет плашмя ещё до покоя
     var wex=flatTarget(g.rotation.x)-g.rotation.x,wez=flatTarget(g.rotation.z)-g.rotation.z;
     item.spin.x+=wex*7*dt;item.spin.z+=wez*7*dt;
     g.rotation.x+=item.spin.x*dt*0.6;g.rotation.z+=item.spin.z*dt*0.6;
     item.spin.x*=Math.exp(-dt*3.5);item.spin.z*=Math.exp(-dt*3.5);
     if(Math.abs(g.position.y-floatY)<0.02&&Math.abs(item.vel.y)<0.12&&
        Math.hypot(item.vel.x,item.vel.z)<0.12&&Math.abs(wex)<0.04&&Math.abs(wez)<0.04){
      g.rotation.x=flatTarget(g.rotation.x);g.rotation.z=flatTarget(g.rotation.z);
      freezeRest(item,"water",floatY)}
    }
    continue;
   }
   if(!item.vel)continue;
   var steps=Math.max(1,Math.ceil(dt/0.008)),sdt=dt/steps;
   for(var s=0;s<steps&&item.vel;s++){
    var prevY=g.position.y;
    item.vel.y-=GRAV*sdt;
    g.position.x+=item.vel.x*sdt;g.position.y+=item.vel.y*sdt;g.position.z+=item.vel.z*sdt;
    item.x=g.position.x;item.z=g.position.z;
    collideSides(item);
    var surf=surfaceY(item.x,item.z,now,prevY),floor=surf.y+0.28;
    if(g.position.y<=floor&&item.vel.y<0){
     var impact=-item.vel.y;
     if(surf.kind==="water"){
      g.position.y=floor;
      if(impact>1.2)splash(item.x,surf.waterY+0.05,item.z,impact*Math.min(1.6,0.5+w*0.08));
      item.inWater=true; // скорость сохраняется: сначала погружается
      item.vel.x*=0.45;item.vel.z*=0.45;
      item.spin.x*=0.4;item.spin.z*=0.4;
      break;
     }
     g.position.y=floor;
     var gr2=surf.kind==="land"&&typeof B7==="function"?B7(item.x,item.z):{x:0,z:0};
     var nl=Math.hypot(gr2.x,1,gr2.z),nx=-gr2.x/nl,ny=1/nl,nz=-gr2.z/nl;
     var vn=item.vel.x*nx+item.vel.y*ny+item.vel.z*nz;
     var rest=Math.max(0.04,0.42-w*0.035)*(surf.kind==="raft"?0.7:1); // тяжёлое почти не отскакивает
     item.bounces=(item.bounces||0)+1;
     if(impact<2.6+w*0.25||item.bounces>3){
      // не замирает углом: переходит в опрокидывание к плоской позе
      item.settling={t:0,vx:item.vel.x*0.35,vz:item.vel.z*0.35};
      item.vel.y=0;
      break;
     }
     if(vn<0){
      item.vel.x-=(1+rest)*vn*nx;item.vel.y-=(1+rest)*vn*ny;item.vel.z-=(1+rest)*vn*nz;
      var fric=Math.max(0.25,0.75-w*0.04);
      item.vel.x*=fric;item.vel.z*=fric;
      item.spin.x=item.spin.x*0.4+(Math.random()-0.5)*impact*0.7;item.spin.y*=0.5;item.spin.z=item.spin.z*0.4+(Math.random()-0.5)*impact*0.7;
     }
    }
   }
   if(item.vel&&!item.inWater){g.rotation.x+=item.spin.x*dt;g.rotation.y+=item.spin.y*dt;g.rotation.z+=item.spin.z*dt}
  }
 }

 var prevPlayerPos=null;
 function collidePlayerLoot(dt,now){
  var p=opts.getPlayer();
  var pvx=0,pvz=0;
  if(prevPlayerPos&&dt>0){pvx=(p.x-prevPlayerPos.x)/dt;pvz=(p.z-prevPlayerPos.z)/dt}
  prevPlayerPos={x:p.x,z:p.z};
  var pSpeed=Math.hypot(pvx,pvz);
  if(pSpeed>6){pvx*=6/pSpeed;pvz*=6/pSpeed;pSpeed=6}
  for(var item of opts.loot){
   if(item.taken||item.thrown||item.hooked||item.sunk)continue;
   var dx=item.x-p.x,dz=item.z-p.z,dist=Math.hypot(dx,dz),rr=(item.r||0.5)+0.42;
   var inWater=item.restKind==="water"||(!item.restKind&&groundY(item.x,item.z,now).water);
   if(!inWater)continue; // на земле лут не толкается и не выталкивает игрока: на него наступают
   if(physReady()&&(!opts.isHost||opts.isHost())&&dist<rr&&p.y<item.g.position.y+0.75&&pSpeed>0.3){
    var nx2=dist>0.001?dx/dist:1,nz2=dist>0.001?dz/dist:0;
    var kk2=0.95/(1+Math.log(1+(item.weight||2))*0.2);
    if(window.__rifPhysics.activate(item,pvx*kk2+nx2*0.5,pvz*kk2+nz2*0.5)){
     item.thrown=false;item.restKind="water";item.physSettled=false;
     if(Math.random()<0.5)splash(item.x,item.g.position.y,item.z,0.8);
     continue;
    }
   }
   if(item.physLocal)continue;
   if(!item.pushVel)item.pushVel={x:0,z:0};
   if(dist<rr&&p.y<item.g.position.y+0.75){
    var nx=dist>0.001?dx/dist:1,nz=dist>0.001?dz/dist:0;
    // тело вытесняет предмет: он не может остаться внутри игрока
    item.x=p.x+nx*rr;item.z=p.z+nz*rr;
    // и получает скорость игрока: в воде предметы лёгкие, вес влияет слабо
    var k=0.92/(1+Math.log(1+(item.weight||2))*0.22);
    item.pushVel.x=pvx*k+nx*0.55*k;
    item.pushVel.z=pvz*k+nz*0.55*k;
    if(pSpeed>0.6&&Math.random()<dt*4)splash(item.x,item.g.position.y,item.z,0.8);
   }
   var sp=Math.hypot(item.pushVel.x,item.pushVel.z);
   if(sp>0.005){
    item.x+=item.pushVel.x*dt;item.z+=item.pushVel.z*dt;
    var damp=Math.exp(-dt*0.55); // долгая инерция
    item.pushVel.x*=damp;item.pushVel.z*=damp;
    if(!groundY(item.x,item.z,now).water){ // берег: откатываемся назад и останавливаемся
     item.x-=item.pushVel.x*dt*2;item.z-=item.pushVel.z*dt*2;
     item.pushVel.x=0;item.pushVel.z=0;
    }
    item.g.position.x=item.x;item.g.position.z=item.z;
   }
  }
 }
 var physInited=false,physScriptTried=false;
 function physReady(){
  if(!window.__rifPhysics&&!physScriptTried){
   physScriptTried=true;
   var sc=document.createElement("script");
   sc.src="./js/physics/rapierLoot.js";
   sc.onerror=function(){console.warn("[RIF] не найден js/physics/rapierLoot.js")};
   document.head.appendChild(sc);
  }
  var P=window.__rifPhysics;
  if(!P||P.failed)return false;
  if(!physInited){physInited=true;P.init({heightAt:typeof G8==="function"?G8:null,colliders:opts.colliders})}
  return P.ready;
 }



 // ---------- весло в левой руке + гребля ----------
 var oarGroup=new O6();
 var oarShaft=new V1(new X9(0.026,0.03,1.9,8),woodMat);oarShaft.rotation.x=Math.PI/2;oarShaft.position.z=0.55;oarGroup.add(oarShaft);
 var oarBlade=new V1(new j9(0.16,0.03,0.62),woodMat);oarBlade.position.z=1.65;oarGroup.add(oarBlade);
 oarGroup.traverse(function(o){o.castShadow=true;o.raycast=function(){}});oarGroup.visible=false;opts.scene.add(oarGroup);
 var rowHold=false,rowPhase=0,rowSeq=0,rowDir=null,rowSide=1,lastOnRaftAt=0,rowStroking=false,rowPointer=null,bladeCur=null,rowCooldownUntil=0,rowStartedAt=0,rowCatch=null,debugCollidersAt=0,debugGroup=null;
 function oarEquipped(){var s=hot[selected];return s&&s.type==="oar"}
 function raftLocal(p){
  if(!opts.getRaft)return null;var r=opts.getRaft();
  var dx=p.x-r.x,dz=p.z-r.z,cs=Math.cos(r.ry||0),sn=Math.sin(r.ry||0);
  return{x:dx*cs-dz*sn,z:dx*sn+dz*cs,raft:r};
 }
 function onRaft(p){var l=raftLocal(p);return l&&(window.__rifRaftContainsLocal?window.__rifRaftContainsLocal(l.x,l.z,0.04):Math.abs(l.x)<2.15&&Math.abs(l.z)<1.47)&&p.y>=l.raft.y-0.15}

 function screenPoint(cx,cy){
  var rect=opts.dom.getBoundingClientRect(),p=opts.getPlayer();
  _a.set(((cx-rect.left)/rect.width)*2-1,-((cy-rect.top)/rect.height)*2+1,0.5).unproject(opts.camera);
  _d.subVectors(_a,opts.camera.position).normalize();
  var planeY=p.y+0.2,tt=_d.y<-0.02?(planeY-opts.camera.position.y)/_d.y:40;
  tt=Math.min(Math.max(tt,0),80);
  _b.copy(opts.camera.position).addScaledVector(_d,tt);
  return{x:_b.x,z:_b.z};
 }
 function screenPointY(cx,cy,planeY){
  var rect=opts.dom.getBoundingClientRect();
  _a.set(((cx-rect.left)/rect.width)*2-1,-((cy-rect.top)/rect.height)*2+1,0.5).unproject(opts.camera);
  _d.subVectors(_a,opts.camera.position).normalize();
  if(_d.y>=-0.02)return null;
  var tt=(planeY-opts.camera.position.y)/_d.y;
  if(tt<0||tt>80)return null;
  _b.copy(opts.camera.position).addScaledVector(_d,tt);
  return{x:_b.x,z:_b.z};
 }
 function validRowPoint(cx,cy){
  if(!oarEquipped()||!onRaft(opts.getPlayer()))return null;
  var p=opts.getPlayer(),r=opts.getRaft?opts.getRaft():null;
  // курсор над палубой плота: гребка нет, даже если луч дальше попадает в воду
  if(r){var dp=screenPointY(cx,cy,r.y+0.35),dl=dp&&raftLocal(dp);
   if(dl&&(window.__rifRaftContainsLocal?window.__rifRaftContainsLocal(dl.x,dl.z,0.15):Math.abs(dl.x)<2.3&&Math.abs(dl.z)<1.62))return null}
  var pt=screenPoint(cx,cy);
  var dist=Math.hypot(pt.x-p.x,pt.z-p.z);
  if(dist<0.9||dist>5.2)return null;
  var loc=raftLocal(pt);
  if(loc&&(window.__rifRaftContainsLocal?window.__rifRaftContainsLocal(loc.x,loc.z,0.15):Math.abs(loc.x)<2.3&&Math.abs(loc.z)<1.62))return null;
  if(!groundY(pt.x,pt.z,performance.now()/1000).water)return null;
  var cols=opts.colliders||[];
  for(var c of cols){if(!c||c.kind==="raft")continue;
   var top=c.box?c.top:(c.cy!==undefined?c.cy+(c.ey||0):c.top);
   if(top!==undefined&&top<-0.25)continue;
   var cr=c.r||Math.max(c.ex||0,c.ez||0)||(c.box?Math.max(c.box.hx,c.box.hz):0.4);
   if(Math.hypot(pt.x-c.x,pt.z-c.z)<cr)return null}
  for(var it of opts.loot){if(!it.taken&&Math.hypot(it.x-pt.x,it.z-pt.z)<1.15)return null}
  return{pt:pt,dist:dist};
 }
 function tryStartRow(cx,cy,chain){
  rowPointer={x:cx,y:cy};rowHold=true;
  if(rowStroking)return true; // предыдущий гребок ещё идёт, новый невозможен
  if(performance.now()<rowCooldownUntil)return true; // пауза-передышка между гребками
  var v=validRowPoint(cx,cy);
  if(!v){if(!chain)rowHold=false;return false}
  var p=opts.getPlayer();
  rowDir={x:(v.pt.x-p.x)/v.dist,z:(v.pt.z-p.z)/v.dist};
  var f=window.__rifFacing||0;
  rowSide=(Math.cos(f)*rowDir.x-Math.sin(f)*rowDir.z)>=0?1:-1;
  rowStroking=true;rowPhase=0;rowSeq++;rowStartedAt=performance.now();sfxRowCatch();
  var catchDist=Math.max(1,Math.min(1.7,v.dist));
  rowCatch={x:p.x+rowDir.x*catchDist,z:p.z+rowDir.z*catchDist};
  splash(rowCatch.x,groundY(rowCatch.x,rowCatch.z,performance.now()/1000).waterY+0.05,rowCatch.z,0.9);
  faceTo(v.pt.x,v.pt.z,350);
  return true;
 }
 window.addEventListener("pointerup",function(){if(rowStroking)rowCooldownUntil=Math.max(rowCooldownUntil,rowStartedAt+1000);rowHold=false;rowStroking=false;rowDir=null;rowPointer=null});
 window.addEventListener("pointercancel",function(){if(rowStroking)rowCooldownUntil=Math.max(rowCooldownUntil,rowStartedAt+1000);rowHold=false;rowStroking=false;rowDir=null;rowPointer=null});
 opts.dom.addEventListener("pointermove",function(ev){if(rowHold&&rowPointer)rowPointer={x:ev.clientX,y:ev.clientY}});
 var prevRaft=null;

 function updateDebugColliders(){updateLanternCollider()}
 function updateOar(dt,now){
  var p=opts.getPlayer(),handL=opts.getHandL?opts.getHandL():null;
  var show=oarEquipped()&&handL;
  oarGroup.visible=!!show;
  if(onRaft(p))lastOnRaftAt=performance.now();
  if(performance.now()<raftColliderCleanupUntil)cleanRaftColliders();
  updateDebugColliders();
  if(rowStroking&&(!rowHold||!show||!onRaft(p)||opts.isPaused())){rowCooldownUntil=Math.max(rowCooldownUntil,rowStartedAt+1000);rowStroking=false;rowDir=null}
  if(!rowStroking&&rowHold&&rowPointer&&state==="idle")tryStartRow(rowPointer.x,rowPointer.y,true);
  var power=false,bladeTarget=null;
  var f=window.__rifFacing||0;
  if(rowStroking&&rowDir){
   var prevPhase=rowPhase;
   rowPhase+=dt/0.55;
   if(prevPhase<0.5&&rowPhase>=0.5)sfxRowExit();
   if(rowPhase>=1){
    rowStroking=false;rowDir=null;rowPhase=0;rowCooldownUntil=performance.now()+450;
   }
  }
  if(rowStroking&&rowDir&&rowCatch){
   var dir=rowDir;
   var waterY=m7(rowCatch.x,rowCatch.z,now)*0.9-0.05;
   if(rowPhase<0.5){
    var pt=rowPhase/0.5,smooth=pt*pt*(3-2*pt);power=true;
    bladeTarget={x:rowCatch.x-dir.x*0.75*smooth,y:waterY-0.28,z:rowCatch.z-dir.z*0.75*smooth};
   }else{
    var rt=(rowPhase-0.5)/0.5,s2=rt*rt*(3-2*rt);
    var fx2=Math.sin(f),fz2=Math.cos(f);
    var rest={x:p.x+fx2*1.05-fz2*0.22,y:(handL?handL.y:p.y+1)-0.3,z:p.z+fz2*1.05+fx2*0.22};
    var endX=rowCatch.x-dir.x*0.75,endZ=rowCatch.z-dir.z*0.75;
    bladeTarget={x:endX+(rest.x-endX)*s2,y:(waterY-0.28)+(rest.y-waterY+0.28)*s2+Math.sin(rt*Math.PI)*0.35,z:endZ+(rest.z-endZ)*s2};
   }
   faceTo(p.x+dir.x*3,p.z+dir.z*3,300);
  }else{
   // покой: весло перед собой, как крюк, лопасть чуть слева и вниз
   var fx=Math.sin(f),fz=Math.cos(f);
   bladeTarget={x:p.x+fx*1.05-fz*0.22,y:(handL?handL.y:p.y+1)-0.3,z:p.z+fz*1.05+fx*0.22};
  }
  if(show){
   if(!bladeCur)bladeCur={x:bladeTarget.x,y:bladeTarget.y,z:bladeTarget.z};
   var kk=1-Math.exp(-dt*(rowStroking?16:9));
   bladeCur.x+=(bladeTarget.x-bladeCur.x)*kk;
   bladeCur.y+=(bladeTarget.y-bladeCur.y)*kk;
   bladeCur.z+=(bladeTarget.z-bladeCur.z)*kk;
   oarGroup.position.copy(handL);
   oarGroup.lookAt(_m.set(bladeCur.x,bladeCur.y,bladeCur.z));
  }
  var loc=raftLocal(p);
  window.__rifRowLocal=(power&&rowDir)?{dx:rowDir.x,dz:rowDir.z,side:loc?Math.max(-1,Math.min(1,loc.x/2)):0,active:true,seq:rowSeq}:null;
  window.__rifRow=window.__rifRowLocal;
  // лут на палубе едет с плотом, лут в воде плот толкает
  if(opts.getRaft){
   var r=opts.getRaft();
   if(prevRaft){
    var ddx=r.x-prevRaft.x,ddz=r.z-prevRaft.z,dyaw=(r.ry||0)-prevRaft.ry;
    if(ddx||ddz||dyaw)for(var it of opts.loot){
     if(it.taken||it.hooked)continue;
     var il=raftLocal({x:it.x,z:it.z});
     var onDeck=it.restKind==="raft"||(il&&Math.abs(il.x)<2.15&&Math.abs(il.z)<1.47&&it.g.position.y>r.y+0.05);
     if(onDeck){
      var ox=it.x-prevRaft.x,oz=it.z-prevRaft.z,cs2=Math.cos(dyaw),sn2=Math.sin(dyaw);
      it.x=r.x+ox*cs2+oz*sn2;it.z=r.z-ox*sn2+oz*cs2;
      it.g.position.x=it.x;it.g.position.z=it.z;it.g.rotation.y+=dyaw;
      if(it.physLocal&&window.__rifPhysics)window.__rifPhysics.deactivate(it);
     }else if(il&&Math.abs(il.x)<2.45&&Math.abs(il.z)<1.77&&it.g.position.y<r.y+0.25){
      var vel=window.__rifRaftVel;
      if(vel&&vel.speed>0.15){
       if(physReady()&&(!opts.isHost||opts.isHost())){it.thrown=false;it.physSettled=false;window.__rifPhysics.activate(it,vel.x*1.15,vel.z*1.15)}
       else{it.x+=vel.x*dt*1.1;it.z+=vel.z*dt*1.1;it.g.position.x=it.x;it.g.position.z=it.z}
      }
     }
    }
   }
   prevRaft={x:r.x,z:r.z,ry:r.ry||0};
   // игрок не проплывает сквозь плот снизу/сбоку
   var pl=raftLocal(p);
   if(pl&&Math.abs(pl.x)<2.15&&Math.abs(pl.z)<1.47&&p.y<r.y-0.75&&performance.now()-lastOnRaftAt>700){
    var ex=2.15-Math.abs(pl.x),ez=1.47-Math.abs(pl.z);
    if(ex<ez)pl.x=(pl.x<0?-2.15:2.15);else pl.z=(pl.z<0?-1.47:1.47);
    var cs3=Math.cos(r.ry||0),sn3=Math.sin(r.ry||0);
    p.x=r.x+pl.x*cs3+pl.z*sn3;p.z=r.z-pl.x*sn3+pl.z*cs3;
   }
  }
 }

 // ---------- строительство и разбор плиток плота ----------
 var buildPointer=null,buildTarget=null,demolish=null,tileActSeq=0,buildRot=0,rotPressT=1,rotSpinFrom=0,rotSpinTo=0;
 var ghostMat=new HQ({color:0x51ff7a,transparent:true,opacity:0.45,depthWrite:false,side:2});
 var tileGhost=new O6();
 var ghostDeck=new V1(new j9(1.44,0.14,1.44),ghostMat);ghostDeck.renderOrder=21;tileGhost.add(ghostDeck);
 var ghostPost=new V1(new j9(0.09,2.3,0.09),ghostMat);ghostPost.position.set(0.45,1.15,-0.45);ghostPost.renderOrder=21;tileGhost.add(ghostPost);
 var ghostArm=new V1(new j9(0.55,0.07,0.07),ghostMat);ghostArm.renderOrder=21;tileGhost.add(ghostArm);
 var rotDisc=new O6();rotDisc.position.y=0.09;rotDisc.visible=false;tileGhost.add(rotDisc);
 var rotDiscBase=new V1(new X9(0.37,0.37,0.025,36),new HQ({color:0x14202c,transparent:true,opacity:0.72,depthWrite:false}));
 rotDiscBase.renderOrder=22;rotDisc.add(rotDiscBase);
 var rotDiscRing=new V1(new HZ(0.315,0.37,36),new HQ({color:0xffffff,transparent:true,opacity:0.9,depthWrite:false,side:2}));
 rotDiscRing.rotation.x=-Math.PI/2;rotDiscRing.position.y=0.016;rotDiscRing.renderOrder=23;rotDisc.add(rotDiscRing);
 var rotArc=new V1(new XZ(0.2,0.038,8,28,4.4),new HQ({color:0xffffff,transparent:true,opacity:0.95,depthWrite:false}));
 rotArc.rotation.x=Math.PI/2;rotArc.position.y=0.02;rotArc.renderOrder=23;rotDisc.add(rotArc);
 var rotHead=new O6();rotHead.position.set(-0.062,0.02,-0.19);rotHead.rotation.y=-Math.atan2(-0.31,0.95);rotDisc.add(rotHead);
 [-0.6,0.6].forEach(function(a){
  var seg=new V1(new j9(0.15,0.03,0.045),rotArc.material);
  seg.position.set(-0.055*Math.cos(a),0,0.055*Math.sin(a));seg.rotation.y=a;seg.renderOrder=23;rotHead.add(seg);
 });
 tileGhost.visible=false;tileGhost.traverse(function(o){o.raycast=function(){}});opts.scene.add(tileGhost);
 var malletGroup=new O6();
 var malletHandle=new V1(new X9(0.03,0.035,0.62,8),woodMat);malletHandle.rotation.x=Math.PI/2;malletHandle.position.z=0.2;malletGroup.add(malletHandle);
 var malletHead=new V1(new X9(0.11,0.11,0.3,10),L8mat(0xb0824f,0.9));malletHead.position.z=0.52;malletGroup.add(malletHead);
 malletGroup.traverse(function(o){o.castShadow=true;o.raycast=function(){}});malletGroup.visible=false;opts.scene.add(malletGroup);
 var demoRingMat=new HQ({color:0xffb400,transparent:true,opacity:0.95,depthWrite:false,side:2});
 var demoRingBgMat=new HQ({color:0x000000,transparent:true,opacity:0.3,depthWrite:false,side:2});
 var demoRingBg=new V1(new XZ(0.52,0.055,8,48),demoRingBgMat);
 demoRingBg.rotation.x=Math.PI/2;demoRingBg.renderOrder=22;demoRingBg.visible=false;
 demoRingBg.raycast=function(){};opts.scene.add(demoRingBg);
 var demoRing=new V1(new XZ(0.52,0.06,8,48,0.01),demoRingMat);
 demoRing.rotation.x=Math.PI/2;demoRing.renderOrder=23;demoRing.visible=false;
 demoRing.raycast=function(){};opts.scene.add(demoRing);
 var demoRingStep=-1;
 function setDemoRing(frac){
  var step=Math.round(frac*60);
  if(step===demoRingStep)return;demoRingStep=step;
  var old=demoRing.geometry;
  demoRing.geometry=new XZ(0.52,0.06,8,48,Math.max(0.01,frac*Math.PI*2));
  if(old&&old.dispose)old.dispose();
 }
 function activeType(){var s=hot[selected];return s?s.type:null}
 function tileAt(gx,gz){var tiles=window.__rifRaftTiles||[];for(var i=0;i<tiles.length;i++)if(tiles[i].gx===gx&&tiles[i].gz===gz)return tiles[i];return null}
 function cellWorld(gx,gz){var r=opts.getRaft(),ts=window.__rifTileSize||1.47;
  var lx=gx*ts,lz=gz*ts,cs=Math.cos(r.ry||0),sn=Math.sin(r.ry||0);
  return{x:r.x+lx*cs+lz*sn,z:r.z-lx*sn+lz*cs,y:r.y+0.32,lx:lx,lz:lz}}
 function computeBuildTarget(){
  var type=activeType();
  if(type!=="tile"&&type!=="lanternTile"&&type!=="mallet")return null;
  if(!buildPointer||!opts.getRaft)return null;
  var r=opts.getRaft(),pt=screenPointY(buildPointer.x,buildPointer.y,r.y+0.32);
  if(!pt)return null;
  var loc=raftLocal(pt);if(!loc)return null;
  var ts=window.__rifTileSize||1.47;
  var gx=Math.floor(loc.x/ts)+0.5,gz=Math.floor(loc.z/ts)+0.5;
  var w=cellWorld(gx,gz),p=opts.getPlayer();
  var dist=Math.hypot(w.x-p.x,w.z-p.z);
  var existing=tileAt(gx,gz);
  if(type==="mallet"){
   if(!existing||dist>3.6)return null;
   return{mode:"demolish",gx:gx,gz:gz,tile:existing,world:w,dist:dist};
  }
  if(existing||dist>3.6)return null;
  var adj=tileAt(gx-1,gz)||tileAt(gx+1,gz)||tileAt(gx,gz-1)||tileAt(gx,gz+1);
  if(!adj)return null;
  return{mode:"build",gx:gx,gz:gz,type:type==="lanternTile"?"lantern":"planks",rot:type==="lanternTile"?buildRot:0,world:w,dist:dist};
 }
 function applyTileAction(act){
  var tiles=(window.__rifRaftTiles||[]).map(function(x){return{gx:x.gx,gz:x.gz,type:x.type,level:x.level||1,rot:x.rot||0}});
  if(act.act==="add"){
   if(tiles.some(function(x){return x.gx===act.gx&&x.gz===act.gz}))return false;
   if(!tiles.some(function(x){return Math.abs(x.gx-act.gx)+Math.abs(x.gz-act.gz)===1}))return false;
   tiles.push({gx:act.gx,gz:act.gz,type:act.type==="lantern"?"lantern":"planks",level:1,rot:act.rot||0});
  }else if(act.act==="remove"){
   if(tiles.length<=1)return false;
   var before=tiles.length;
   tiles=tiles.filter(function(x){return!(x.gx===act.gx&&x.gz===act.gz)});
   if(tiles.length===before)return false;
   var seen={},stack=[tiles[0]];seen[tiles[0].gx+","+tiles[0].gz]=1;
   while(stack.length){var cur=stack.pop();
    for(var nb of tiles){var key=nb.gx+","+nb.gz;
     if(!seen[key]&&Math.abs(nb.gx-cur.gx)+Math.abs(nb.gz-cur.gz)===1){seen[key]=1;stack.push(nb)}}}
   if(Object.keys(seen).length!==tiles.length)return false;
  }else return false;
  return window.__rifSetRaftTiles?window.__rifSetRaftTiles(tiles):false;
 }
 window.__rifApplyTileAction=applyTileAction;
 function sendTileAction(act){
  tileActSeq++;
  window.__rifTileAction={seq:tileActSeq,act:act.act,gx:act.gx,gz:act.gz,type:act.type||null,rot:act.rot||0,rt:Date.now()};
 }
 function sfxThock(){emitSfx("thock");
  try{
   var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
   sfxThock.ctx=sfxThock.ctx||new AC();var ctx=sfxThock.ctx,now=ctx.currentTime;
   if(ctx.state==="suspended")ctx.resume();
   var dur=0.07,buf=ctx.createBuffer(1,ctx.sampleRate*dur,ctx.sampleRate),data=buf.getChannelData(0);
   for(var i2=0;i2<data.length;i2++)data[i2]=(Math.random()*2-1)*Math.pow(1-i2/data.length,2.2);
   var noise=ctx.createBufferSource();noise.buffer=buf;
   var nf=ctx.createBiquadFilter();nf.type="bandpass";nf.frequency.value=1400;nf.Q.value=0.8;
   var ng=ctx.createGain();ng.gain.setValueAtTime(0.9,now);
   ng.gain.exponentialRampToValueAtTime(0.001,now+dur);
   noise.connect(nf);nf.connect(ng);ng.connect(ctx.destination);noise.start(now);
   var o=ctx.createOscillator(),g=ctx.createGain();
   o.type="sine";o.frequency.setValueAtTime(150,now);
   o.frequency.exponentialRampToValueAtTime(55,now+0.12);
   g.gain.setValueAtTime(0.85,now);
   g.gain.exponentialRampToValueAtTime(0.001,now+0.16);
   o.connect(g);g.connect(ctx.destination);o.start(now);o.stop(now+0.18);
  }catch(e){}
 }
 function sfxInstall(){emitSfx("install");
  try{
   var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
   sfxThock.ctx=sfxThock.ctx||new AC();var ctx=sfxThock.ctx,now=ctx.currentTime;
   if(ctx.state==="suspended")ctx.resume();
   // установка: мягкий глухой стук дерева о дерево + скрип верёвок
   [0,0.09].forEach(function(off,idx){
    var o=ctx.createOscillator(),g=ctx.createGain();
    o.type="sine";o.frequency.setValueAtTime(idx?95:120,now+off);
    o.frequency.exponentialRampToValueAtTime(50,now+off+0.14);
    g.gain.setValueAtTime(idx?0.35:0.6,now+off);
    g.gain.exponentialRampToValueAtTime(0.001,now+off+0.18);
    o.connect(g);g.connect(ctx.destination);o.start(now+off);o.stop(now+off+0.2);
   });
   var dur=0.28,buf=ctx.createBuffer(1,ctx.sampleRate*dur,ctx.sampleRate),data=buf.getChannelData(0);
   for(var i2=0;i2<data.length;i2++)data[i2]=(Math.random()*2-1)*Math.sin(i2/data.length*Math.PI);
   var noise=ctx.createBufferSource();noise.buffer=buf;
   var nf=ctx.createBiquadFilter();nf.type="bandpass";nf.Q.value=6;
   nf.frequency.setValueAtTime(700,now);nf.frequency.exponentialRampToValueAtTime(420,now+dur);
   var ng=ctx.createGain();ng.gain.setValueAtTime(0.12,now);
   ng.gain.exponentialRampToValueAtTime(0.001,now+dur);
   noise.connect(nf);nf.connect(ng);ng.connect(ctx.destination);noise.start(now);
  }catch(e){}
 }
 function sfxCrack(){emitSfx("crack");
  try{
   var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
   sfxThock.ctx=sfxThock.ctx||new AC();var ctx=sfxThock.ctx,now=ctx.currentTime;
   if(ctx.state==="suspended")ctx.resume();
   // хруст ломающегося дерева: серия резких тресков с понижением тона
   for(var c=0;c<7;c++){
    var off=c*0.045+Math.random()*0.02,dur=0.05;
    var buf=ctx.createBuffer(1,ctx.sampleRate*dur,ctx.sampleRate),data=buf.getChannelData(0);
    for(var i2=0;i2<data.length;i2++)data[i2]=(Math.random()*2-1)*Math.pow(1-i2/data.length,1.6);
    var noise=ctx.createBufferSource();noise.buffer=buf;
    var nf=ctx.createBiquadFilter();nf.type="bandpass";nf.Q.value=1.2;
    nf.frequency.value=1800-c*180+Math.random()*400;
    var ng=ctx.createGain();ng.gain.setValueAtTime(0.7-c*0.06,now+off);
    ng.gain.exponentialRampToValueAtTime(0.001,now+off+dur);
    noise.connect(nf);nf.connect(ng);ng.connect(ctx.destination);noise.start(now+off);
   }
   var o=ctx.createOscillator(),g=ctx.createGain();
   o.type="triangle";o.frequency.setValueAtTime(110,now+0.05);
   o.frequency.exponentialRampToValueAtTime(45,now+0.4);
   g.gain.setValueAtTime(0.5,now+0.05);
   g.gain.exponentialRampToValueAtTime(0.001,now+0.45);
   o.connect(g);g.connect(ctx.destination);o.start(now+0.05);o.stop(now+0.5);
  }catch(e){}
 }
 function sfxClick(){emitSfx("click");
  try{
   var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
   sfxThock.ctx=sfxThock.ctx||new AC();var ctx=sfxThock.ctx,now=ctx.currentTime;
   if(ctx.state==="suspended")ctx.resume();
   // клац кнопки: два коротких щелчка, нажатие и отпускание
   [[0,2600,0.5],[0.045,1800,0.35]].forEach(function(cfg){
    var dur=0.03,buf=ctx.createBuffer(1,ctx.sampleRate*dur,ctx.sampleRate),data=buf.getChannelData(0);
    for(var i2=0;i2<data.length;i2++)data[i2]=(Math.random()*2-1)*Math.pow(1-i2/data.length,2.2);
    var noise=ctx.createBufferSource();noise.buffer=buf;
    var nf=ctx.createBiquadFilter();nf.type="bandpass";nf.Q.value=2.5;nf.frequency.value=cfg[1];
    var ng=ctx.createGain();ng.gain.setValueAtTime(cfg[2],now+cfg[0]);
    ng.gain.exponentialRampToValueAtTime(0.001,now+cfg[0]+dur);
    noise.connect(nf);nf.connect(ng);ng.connect(ctx.destination);noise.start(now+cfg[0]);
   });
   var o=ctx.createOscillator(),g=ctx.createGain();
   o.type="square";o.frequency.setValueAtTime(420,now);
   o.frequency.exponentialRampToValueAtTime(240,now+0.05);
   g.gain.setValueAtTime(0.08,now);
   g.gain.exponentialRampToValueAtTime(0.001,now+0.06);
   o.connect(g);g.connect(ctx.destination);o.start(now);o.stop(now+0.07);
  }catch(e){}
 }
 function tryBuildPointer(ev){
  buildPointer={x:ev.clientX,y:ev.clientY};
  var tgt=computeBuildTarget();buildTarget=tgt;
  if(!tgt)return false;
  if(tgt.mode==="build"){
   if(activeType()==="lanternTile"){
    var rr=opts.getRaft(),pt2=screenPointY(ev.clientX,ev.clientY,rr.y+0.32);
    if(pt2){var loc2=raftLocal(pt2),ts2=window.__rifTileSize||1.47;
     if(loc2&&Math.hypot(loc2.x-tgt.gx*ts2,loc2.z-tgt.gz*ts2)<0.4){buildRot=(buildRot+1)%4;sfxClick();rotPressT=0;rotSpinFrom=rotDisc.rotation.y;rotSpinTo=rotSpinFrom+Math.PI/2;return true}}
   }
   var s=hot[selected];if(!s||s.count<=0)return false;
   if(applyTileAction({act:"add",gx:tgt.gx,gz:tgt.gz,type:tgt.type,rot:tgt.rot||0})){
    sendTileAction({act:"add",gx:tgt.gx,gz:tgt.gz,type:tgt.type,rot:tgt.rot||0});
    s.count--;if(s.count<=0)hot[selected]=null;render();
    sfxInstall();showHint("Плитка установлена");
   }
   return true;
  }
  // разбор: удержание
  if((window.__rifRaftTiles||[]).length<=1){showHint("Последнюю плитку разбирать нельзя");return true}
  var rest=(window.__rifRaftTiles||[]).filter(function(x){return!(x.gx===tgt.gx&&x.gz===tgt.gz)});
  var seen2={},stack2=[rest[0]];seen2[rest[0].gx+","+rest[0].gz]=1;
  while(stack2.length){var cur2=stack2.pop();
   for(var nb2 of rest){var key2=nb2.gx+","+nb2.gz;
    if(!seen2[key2]&&Math.abs(nb2.gx-cur2.gx)+Math.abs(nb2.gz-cur2.gz)===1){seen2[key2]=1;stack2.push(nb2)}}}
  if(Object.keys(seen2).length!==rest.length){showHint("Эта плитка держит остальные, сначала разбери крайние");return true}
  var p=opts.getPlayer();
  demolish={gx:tgt.gx,gz:tgt.gz,tileType:tgt.tile.type,t:0,pointerId:ev.pointerId,
   lockX:p.x,lockZ:p.z,lastStrike:-1};
  faceTo(tgt.world.x,tgt.world.z,6000);
  return true;
 }
 function cancelDemolish(){demolish=null;demoRing.visible=false;demoRingBg.visible=false;demoRingStep=-1}
 window.addEventListener("pointerup",function(ev){if(demolish&&ev.pointerId===demolish.pointerId)cancelDemolish()});
 window.addEventListener("pointercancel",function(ev){if(demolish&&ev.pointerId===demolish.pointerId)cancelDemolish()});
 opts.dom.addEventListener("pointermove",function(ev){buildPointer={x:ev.clientX,y:ev.clientY}});
 function finishDemolish(){
  var d=demolish;cancelDemolish();
  var w=cellWorld(d.gx,d.gz);
  if(!applyTileAction({act:"remove",gx:d.gx,gz:d.gz}))return;
  sendTileAction({act:"remove",gx:d.gx,gz:d.gz});sfxCrack();
  var itemType=d.tileType==="lantern"?"lanternTile":"tile";
  var left=addItem(itemType,1);
  if(left>0){
   var item=spawnLoot(itemType,w.x,w.z,1);
   item.g.position.set(w.x,w.y+0.35,w.z);
   item.thrown=true;item.thrownByMe=true;item.netHoldUntil=performance.now()+((opts.isHost&&!opts.isHost())?900:4000);
   item.vel={x:0,y:0.4,z:0};item.spin={x:0.4,y:0.2,z:0.3};item.bounces=0;item.wasInWater=false;item.physSettled=false;
   if(physReady())window.__rifPhysics.launch(item);
   syncSeq++;setSync("throw",item,{vx:0,vy:0.4,vz:0,sx:0.4,sy:0.2,sz:0.3,y:w.y+0.35});
   showHint("Инвентарь полон — плитка осталась лежать");
  }else showHint(itemDef(itemType).icon+" "+itemDef(itemType).name+" в инвентаре");
 }
 function updateBuild(dt,now){
  var type=activeType(),p=opts.getPlayer();
  buildTarget=demolish?buildTarget:computeBuildTarget();
  var showGhost=!!buildTarget&&(type==="tile"||type==="lanternTile"||type==="mallet");
  tileGhost.visible=showGhost;
  if(showGhost){
   var w=buildTarget.world,r=opts.getRaft();
   tileGhost.position.set(w.x,w.y-0.05,w.z);
   tileGhost.rotation.set(r.rx||0,r.ry||0,r.rz||0);
   ghostMat.color.setHex(buildTarget.mode==="demolish"?0xff4444:0x51ff7a);
   ghostPost.visible=(type==="lanternTile")||(buildTarget.mode==="demolish"&&buildTarget.tile&&buildTarget.tile.type==="lantern");
   var grot=type==="lanternTile"?buildRot:((buildTarget.tile&&buildTarget.tile.rot)||0);
   var ga=grot*Math.PI/2,gox=0.45,goz=-0.45;
   ghostPost.position.set(gox*Math.cos(ga)+goz*Math.sin(ga),1.15,-gox*Math.sin(ga)+goz*Math.cos(ga));
   ghostArm.visible=ghostPost.visible;
   var gax=gox-0.24,gaz=goz+0.1;
   ghostArm.position.set(gax*Math.cos(ga)+gaz*Math.sin(ga),2.5,-gax*Math.sin(ga)+gaz*Math.cos(ga));
   ghostArm.rotation.y=ga;
   rotDisc.visible=type==="lanternTile"&&buildTarget.mode==="build";
   if(rotPressT<1){
    rotPressT=Math.min(1,rotPressT+dt/0.28);
    var rp=rotPressT,re2=1-Math.pow(1-rp,3);
    var dip=Math.sin(rp*Math.PI);
    rotDisc.scale.set(1-0.16*dip,1,1-0.16*dip);
    rotDisc.position.y=0.09-0.035*dip;
    rotDisc.rotation.y=rotSpinFrom+(rotSpinTo-rotSpinFrom)*re2;
   }
  }
  // киянка в левой руке
  var handL=opts.getHandL?opts.getHandL():null;
  malletGroup.visible=type==="mallet"&&!!handL;
  if(malletGroup.visible){
   malletGroup.position.copy(handL);
   var f=window.__rifFacing||0;
   var swing=0;
   if(demolish){
    var ph=(demolish.t%0.7)/0.7;
    if(ph<0.55)swing=-1.15*(1-Math.pow(1-ph/0.55,2));
    else if(ph<0.65)swing=-1.15+1.5*Math.pow((ph-0.55)/0.1,2);
    else swing=0.35-0.35*((ph-0.65)/0.35);
    if(demolish.prevPh!==undefined&&demolish.prevPh<0.65&&ph>=0.65)sfxThock();
    demolish.prevPh=ph;
   }
   malletGroup.rotation.set(-0.35+swing,f,0,"YXZ");
   if(demolish)faceTo(buildTarget.world.x,buildTarget.world.z,300);
  }
  if(demolish){
   if(type!=="mallet"||opts.isPaused()){cancelDemolish();return}
   p.x=demolish.lockX;p.z=demolish.lockZ; // движение запрещено на время разбора
   demolish.t+=dt;

   var w2=cellWorld(demolish.gx,demolish.gz),r2=opts.getRaft();
   demoRing.visible=true;demoRingBg.visible=true;
   demoRing.position.set(w2.x,w2.y+0.04,w2.z);
   demoRingBg.position.set(w2.x,w2.y+0.035,w2.z);
   demoRing.rotation.set(Math.PI/2+(r2.rx||0),0,r2.rz||0);
   demoRingBg.rotation.set(Math.PI/2+(r2.rx||0),0,r2.rz||0);
   setDemoRing(Math.min(1,demolish.t/5));
   if(demolish.t>=5)finishDemolish();
  }else{demoRing.visible=false;demoRingBg.visible=false}
 }
 // ---------- проекция броска при перетаскивании из слота ----------
 var previewDots=[],previewRing=null,dragPreview=null;
 for(var pdi=0;pdi<24;pdi++){
  var pdm=new V1(new K6(0.045,8,6),new HQ({color:0xffe9a8,transparent:true,opacity:0.95,depthWrite:false,depthTest:false}));
  pdm.visible=false;pdm.renderOrder=20;opts.scene.add(pdm);previewDots.push(pdm);
 }
 previewRing=new V1(new HZ(0.3,0.42,32),new HQ({color:0xffd34d,transparent:true,opacity:0.95,depthWrite:false,depthTest:false,side:2}));
 previewRing.rotation.x=-Math.PI/2;previewRing.visible=false;previewRing.renderOrder=20;opts.scene.add(previewRing);
 function hideThrowPreview(){dragPreview=null;previewDots.forEach(function(d){d.visible=false});if(previewRing)previewRing.visible=false}
 function halfHOf(type){
  if(window.__rifPhysics&&window.__rifPhysics.halfH)return window.__rifPhysics.halfH(type);
  var m={log:0.19,plank:0.06,crate:0.4,barrel:0.34,bottle:0.13,plastic:0.16,glass:0.2,rope:0.12,fish:0.1,apple:0.14,water:0.3,axe:0.06,hammer:0.08,hook:0.05,oar:0.03,mallet:0.11,tile:0.08,lanternTile:0.08};
  return m[type]||0.3;
 }
 function showThrowPreview(cx,cy,type){
  dragPreview={cx:cx,cy:cy};
  var tgt=screenToGround(cx,cy),p=opts.getPlayer();
  faceTo(tgt.x,tgt.z,400);
  var startY=p.y+1.25,now=performance.now()/1000;
  var gy=surfaceY(tgt.x,tgt.z,now,startY).y+halfHOf(type);
  var flight=0.55+tgt.dist*0.075,effG=physReady()?9.81:GRAV;
  var vx=(tgt.x-p.x)/flight,vz=(tgt.z-p.z)/flight;
  var vy=(gy-startY+0.5*effG*flight*flight)/flight;
  var landX=tgt.x,landZ=tgt.z,landY=gy,steps=previewDots.length;
  for(var i=0;i<steps;i++){
   var tt=flight*(i+1)/steps;
   var x=p.x+vx*tt,z=p.z+vz*tt,y=startY+vy*tt-0.5*effG*tt*tt;
   var d=previewDots[i];d.visible=true;d.position.set(x,y,z);
   var sc=1-i/steps*0.45;d.scale.set(sc,sc,sc);
  }
  previewRing.visible=true;
  previewRing.position.set(landX,surfaceY(landX,landZ,now,startY).y+0.06,landZ);
  var pulse=1+Math.sin(performance.now()/160)*0.12;
  previewRing.scale.set(pulse,pulse,1);
 }
 // ---------- чужие крюки: рукоять, наконечник, верёвка, звуки ----------
 var remoteHooks=[];
 for(var rhi=0;rhi<3;rhi++){
  var rh={handle:handleGroup.clone(),tip:hookGroup.clone(),segs:[]};
  rh.handle.visible=false;rh.tip.visible=false;rh.handle.traverse(function(o){o.visible=true});rh.tip.traverse(function(o){o.visible=true});opts.scene.add(rh.handle,rh.tip);
  for(var rsi=0;rsi<14;rsi++){var rseg=new V1(new X9(0.017,0.017,1,5),ropeMat);rseg.visible=false;opts.scene.add(rseg);rh.segs.push(rseg)}
  remoteHooks.push(rh);
 }
 var remoteTools=[];
 for(var rti=0;rti<3;rti++){var rt={oar:oarGroup.clone(),mallet:malletGroup.clone()};rt.oar.visible=false;rt.mallet.visible=false;rt.oar.traverse(function(o){o.visible=true});rt.mallet.traverse(function(o){o.visible=true});opts.scene.add(rt.oar,rt.mallet);remoteTools.push(rt)}

 if(!window.__rifBuildHash){window.__rifBuildHash="...";
  try{var urls=performance.getEntriesByType("resource").map(function(e){return e.name}).filter(function(u){return u.indexOf(".js")>=0&&u.indexOf(location.origin)===0});
  urls=Array.from(new Set(urls)).sort();
  Promise.all(urls.map(function(u){return fetch(u).then(function(r){return r.text()}).catch(function(){return ""})})).then(function(texts){
   var h=5381;texts.forEach(function(s){for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0});
   window.__rifBuildHash=h.toString(16).padStart(8,"0");
   var d=document.createElement("div");d.textContent="build "+window.__rifBuildHash+" ("+urls.length+" js)";
   d.style.cssText="position:fixed;left:6px;bottom:6px;z-index:9999;font:11px monospace;color:#fff;background:rgba(0,0,0,.45);padding:2px 6px;border-radius:6px;pointer-events:none";
   document.body.appendChild(d);});}catch(e){}}
 var _rh1=new T(),_rh2=new T(),_rh3=new T();
 function updateRemoteHooks(nowMs){
  var rem=window.__rifRemotePlayers||{},idx=0;
  for(var rid in rem){
   if(idx>=remoteHooks.length)break;
   var rp=rem[rid],rh=remoteHooks[idx++];
   var hk=rp&&rp.hook,fresh=rp&&nowMs-rp.rt<700;
   var show=fresh&&hk&&(hk.phase==="windup"||hk.phase==="shoot"||hk.phase==="pull");
   rh.handle.visible=!!fresh;rh.tip.visible=!!show;
   if(!fresh){rh.segs.forEach(function(s){s.visible=false});var rt3=remoteTools[idx-1];if(rt3){rt3.oar.visible=false;rt3.mallet.visible=false}continue}
   var f=rp.f||0;
   if(rp.hand&&typeof rp.hand.x==="number")_rh1.set(rp.hand.x,rp.hand.y,rp.hand.z);
   else _rh1.set(rp.x+Math.sin(f)*0.25+Math.cos(f)*0.32,(rp.y||0)+1.2,rp.z+Math.cos(f)*0.25-Math.sin(f)*0.32);
   rh.handle.position.copy(_rh1);
   var rt2=remoteTools[idx-1];
   if(rt2){var hl=rp.handL&&typeof rp.handL.x==="number"?rp.handL:null;
    var hx=hl?hl.x:rp.x+Math.sin(f)*0.25-Math.cos(f)*0.32,hy=hl?hl.y:(rp.y||0)+1.15,hz=hl?hl.z:rp.z+Math.cos(f)*0.25+Math.sin(f)*0.32;
    if(!rt2.sm)rt2.sm={x:hx,y:hy,z:hz};
    var sk=1-Math.exp(-0.016*14);rt2.sm.x+=(hx-rt2.sm.x)*sk;rt2.sm.y+=(hy-rt2.sm.y)*sk;rt2.sm.z+=(hz-rt2.sm.z)*sk;
    hx=rt2.sm.x;hy=rt2.sm.y;hz=rt2.sm.z;
    var rowing=rp.row&&rp.row.active,swing=rp.demolish?Math.sin(nowMs/110)*1.1:0;
    rt2.oar.visible=rp.held==="oar"||!!rowing;
    rt2.mallet.visible=rp.held==="mallet"||!!rp.demolish;
    if(rt2.oar.visible){rt2.oar.position.set(hx,hy,hz);
     if(rowing){var ph=(nowMs/650)%1,sw=Math.sin(ph*Math.PI*2);
      rt2.oar.lookAt(_rh3.set(hx+rp.row.dx*1.6+Math.cos(f)*sw*0.5,hy-0.75+Math.max(0,sw)*0.35,hz+rp.row.dz*1.6-Math.sin(f)*sw*0.5));}
     else rt2.oar.lookAt(_rh3.set(hx+Math.sin(f)*1.6,hy-0.55,hz+Math.cos(f)*1.6));}
    if(rt2.mallet.visible){rt2.mallet.position.set(hx,hy+0.05,hz);
     rt2.mallet.lookAt(_rh3.set(hx+Math.sin(f)*(0.7+swing*0.3),hy-0.35+swing*0.75,hz+Math.cos(f)*(0.7+swing*0.3)));}}

   var tx=show&&typeof hk.x==="number"?hk.x:rp.x+Math.sin(f)*2,tz=show&&typeof hk.z==="number"?hk.z:rp.z+Math.cos(f)*2;
   rh.handle.lookAt(_rh3.set(tx,_rh1.y,tz));
   if(!show){rh.segs.forEach(function(s){s.visible=false});continue}
   if(hk.phase==="windup")_rh2.copy(_rh1).add(_rh3.set(Math.sin(f)*0.55,0.12*Math.sin(nowMs/90),Math.cos(f)*0.55));
   else if(typeof hk.hx==="number")_rh2.set(hk.hx,hk.hy,hk.hz);
   else _rh2.set(tx,(hk.y||0)+0.32,tz);
   rh.tip.position.copy(_rh2);
   rh.tip.lookAt(_rh3.set(tx,_rh2.y,tz));
   var sag=hk.phase==="pull"?0.05:0.02;
   for(var si=0;si<rh.segs.length;si++){
    var s2=rh.segs[si];s2.visible=hk.phase!=="windup";
    ropePoint(_rh1,_rh2,si/rh.segs.length,_a,{sag:sag});
    ropePoint(_rh1,_rh2,(si+1)/rh.segs.length,_b,{sag:sag});
    _m.addVectors(_a,_b).multiplyScalar(0.5);_d.subVectors(_b,_a);
    s2.position.copy(_m);s2.scale.set(1,Math.max(_d.length(),0.001),1);
    s2.quaternion.setFromUnitVectors(_up,_d.normalize());
   }
  }
  for(;idx<remoteHooks.length;idx++){var rh2=remoteHooks[idx];rh2.handle.visible=false;rh2.tip.visible=false;rh2.segs.forEach(function(s){s.visible=false})}
 }
 window.__rifHookSfx=function(kind,x,z){
  var pp=opts.getPlayer(),dist=Math.hypot(x-pp.x,z-pp.z);
  if(dist>30)return;
  var vol=Math.max(0.08,1/(1+dist*0.22)),a=audio();if(!a||!a.ctx)return;
  if(kind==="shoot"){
   a.burst({buf:a.whiteBuf,type:"bandpass",freq:3200,freqEnd:900,q:2.2,dur:0.22,gain:0.3*vol,attack:0.005,pan:0});
   a.tone({freq:240,freqEnd:90,dur:0.09,gain:0.08*vol,type:"triangle",pan:0});
  }else if(kind==="catch"){
   a.tone({freq:1900,freqEnd:1100,dur:0.14,gain:0.05*vol,type:"square",filterFreq:2600,pan:0});
   a.burst({buf:a.pinkBuf,type:"lowpass",freq:700,q:0.6,dur:0.12,gain:0.12*vol,attack:0.004,pan:0});
  }else if(kind==="drag"){
   a.burst({buf:a.pinkBuf,type:"bandpass",freq:750,freqEnd:420,q:0.8,dur:0.28,gain:0.16*vol,attack:0.05,pan:0});
  }
 };
 function update(){
  var nowMs=performance.now(),dt=Math.min((nowMs-lastTime)/1000,0.05);lastTime=nowMs;
  var now=nowMs/1000,hand=opts.getHand(),p=opts.getPlayer();window.__rifHand={x:hand.x,y:hand.y,z:hand.z};var _hl=opts.getHandL?opts.getHandL():null;window.__rifHandL=_hl?{x:_hl.x,y:_hl.y,z:_hl.z}:null;window.__rifHeld=activeType();
  if(opts.getRaft)window.__rifRaftY=opts.getRaft().y;updateThrown(dt,now);updateRemoteHooks(nowMs);if(dragPreview)showThrowPreview(dragPreview.cx,dragPreview.cy);updateOar(dt,now);updateBuild(dt,now);if(!opts.isPaused())collidePlayerLoot(dt,now);
  recoil*=Math.exp(-dt*7);
  var facing=window.__rifFacing||0;
  if(state==="idle"){
   _d.set(Math.sin(facing),-0.18,Math.cos(facing)).normalize();
   var mz=updateHandle(hand,_d,-0.15);
   hookPos.copy(mz);hookGroup.position.copy(hookPos);
   hookGroup.lookAt(_m.copy(mz).add(_d));
   drawRope(mz,hookTop(_a),false,{});
   reelCoil.forEach(function(r){r.visible=true});
   if(window.__rifHook&&nowMs>syncUntil)window.__rifHook=null;
  }else if(state==="windup"&&target){
   faceTo(target.x,target.z,600);
   timer+=dt/0.16;var wt=Math.min(timer,1);
   _d.set(target.x-p.x,0,target.z-p.z).normalize();
   var mz2=updateHandle(hand,_d,0.12*Math.sin(wt*Math.PI));
   hookPos.copy(mz2);hookGroup.position.copy(hookPos);
   hookGroup.lookAt(_m.set(target.x,target.g.position.y+0.3,target.z));
   drawRope(mz2,hookTop(_a),false,{});setSync("windup",target);
   if(wt>=1){state="throw";timer=0;fromPos.copy(mz2);recoil=0.16;sfxShot()}
  }else if(state==="throw"&&target){
   faceTo(target.x,target.z,600);
   timer+=dt/throwDur;var tt=Math.min(timer,1);
   _d.set(target.x-p.x,0,target.z-p.z).normalize();
   var mz3=updateHandle(hand,_d,0.05);
   _a.set(target.x,target.g.position.y+0.32,target.z);
   hookPos.lerpVectors(fromPos,_a,tt); // выстрел: почти прямая, лёгкая дуга
   hookPos.y+=Math.sin(tt*Math.PI)*0.18;
   hookGroup.position.copy(hookPos);
   hookGroup.lookAt(_m.copy(_a).add(_d));
   hookGroup.rotation.z+=Math.sin(now*20+seed)*0.08;
   var out=fromPos.distanceTo(hookPos);
   reelCoil.forEach(function(r,i){r.visible=out<HOOK_RANGE*(0.2+i*0.27)});
   drawRope(mz3,hookTop(_b),true,{sag:0.06*(1-tt),wave:0.05*(1-tt),waveFreq:16,waveTurns:3,time:now});
   setSync("shoot",target);
   if(tt>=1){state="pull";pullPhase=0;recoil=0.08;dragAcc=0;
    var catchWater=groundY(target.x,target.z,now).water;
    sfxCatch(target,catchWater);
    if(catchWater)splash(target.x,target.g.position.y,target.z,1.6)}
  }else if(state==="pull"&&target){
   faceTo(target.x,target.z,600);
   pullPhase+=dt*3.4;
   var pulse=0.35+Math.max(0,Math.sin(pullPhase))*1.15;
   var dx=p.x-target.x,dz=p.z-target.z,dist=Math.hypot(dx,dz);
   var step=Math.min(4.6*pulse*dt,dist);
   if(dist>0.05){target.x+=dx/dist*step;target.z+=dz/dist*step}
   dragAcc+=step;
   if(dragAcc>0.38){dragAcc=0;sfxDrag(surfaceY(target.x,target.z,now,target.g.position.y+1).kind,target,step/Math.max(dt,0.001))}
   target.g.position.x=target.x;target.g.position.z=target.z;
   var pullSurf=surfaceY(target.x,target.z,now,target.g.position.y+1);
   var pullY=pullSurf.kind==="water"
     ?pullSurf.waterY+0.02+(1-(target.buoyancy===undefined?0.8:target.buoyancy))*0.34
     :pullSurf.y+0.28;
   target.g.position.y+=(pullY-target.g.position.y)*(1-Math.exp(-dt*10));
   _d.set(-dx,0,-dz).normalize();
   var mz4=updateHandle(hand,_d,-0.05+Math.sin(pullPhase)*0.04);
   // наконечник воткнут в предмет, крюк цепляет сверху
   hookPos.set(target.x,target.g.position.y+0.34,target.z);
   hookGroup.position.copy(hookPos);
   hookGroup.lookAt(_m.set(target.x+(target.x-p.x),target.g.position.y+0.1,target.z+(target.z-p.z)));
   reelCoil.forEach(function(r,i){r.visible=dist<HOOK_RANGE*(0.2+i*0.27)});
   drawRope(mz4,hookTop(_a),true,{
    sag:0.03+0.08*(1-pulse/1.5),wave:0.02+0.04*Math.max(0,Math.sin(pullPhase)),
    waveFreq:22,waveTurns:5,time:now});
   setSync("pull",target);
   if(dist<1.05)finishPull();
  }
 }
 return{update:update,addItem:addItem,hot:hot,pack:pack,
  setPackOpen:function(v){packOpen=v;render()}};
}
