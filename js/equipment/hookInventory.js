
// Крюк с верёвкой + единый инвентарь (быстрые слоты и рюкзак).
var HOOK_RANGE=14;
var ITEM_DEFS={
 log:{name:"Бревно",icon:"🪵",tool:false},
 bottle:{name:"Бутылка",icon:"🍾",tool:false},
 crate:{name:"Ящик",icon:"📦",tool:false},
 barrel:{name:"Бочка",icon:"🛢️",tool:false},
 plank:{name:"Доска",icon:"🪵",tool:false},
 plastic:{name:"Пластик",icon:"🧴",tool:false},
 glass:{name:"Стекло",icon:"🫙",tool:false},
 rope:{name:"Верёвка",icon:"🪢",tool:false},
 fish:{name:"Рыба",icon:"🐟",tool:false},
 apple:{name:"Яблоко",icon:"🍎",tool:false},
 water:{name:"Вода",icon:"💧",tool:false},
 axe:{name:"Топор",icon:"🪓",tool:true},
 hammer:{name:"Молоток",icon:"🔨",tool:true},
 hook:{name:"Крюк",icon:"🪝",tool:true}
};
function itemDef(type){return ITEM_DEFS[type]||{name:type,icon:"❔",tool:false}}
function stackMax(type){return itemDef(type).tool?1:99}

function buildHookInventory(opts){
 // opts: scene, camera, dom, loot, getPlayer, getHand, isPaused
 var hot=[null,null,null,null,null];       // слоты 1..5, слот 6 = рюкзак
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
 function moveGhost(x,y,item){ghost.style.display="block";ghost.style.left=(x-14)+"px";ghost.style.top=(y-16)+"px";ghost.textContent=itemDef(item.type).icon+(item.count>1?" "+item.count:"")}

 function slotEl(area,index){
  var s=areaArr(area)[index];
  var el=document.createElement("button");
  el.type="button";el.dataset.area=area;el.dataset.index=index;
  var sel=area==="hot"&&index===selected;
  el.style.cssText="position:relative;width:52px;height:52px;border-radius:12px;border:0;cursor:pointer;color:#fff;font-size:24px;display:flex;align-items:center;justify-content:center;background:"+(sel?"#f5b93f":"rgba(255,255,255,.14)")+";box-shadow:"+(sel?"0 0 0 2px rgba(255,255,255,.8)":"none");
  if(s){
   el.title=itemDef(s.type).name+" × "+s.count;
   el.innerHTML="<span>"+itemDef(s.type).icon+"</span>"+(s.count>1?"<span style='position:absolute;right:4px;bottom:2px;font-size:12px;font-weight:900;text-shadow:0 1px 2px #000'>"+s.count+"</span>":"");
  }
  el.innerHTML+="<span style='position:absolute;left:5px;top:2px;font-size:10px;font-weight:900;opacity:.65'>"+(area==="hot"?index+1:"")+"</span>";
  el.addEventListener("contextmenu",function(ev){ev.preventDefault();splitSlot(area,index);if(held)moveGhost(ev.clientX,ev.clientY,held.item)});
  el.addEventListener("pointerdown",function(ev){
   if(ev.button!==0)return;
   if(held){if(placeHeld({area:area,index:index}))ghost.style.display="none";return}
   var start={x:ev.clientX,y:ev.clientY},dragging=false,item=areaArr(area)[index];
   function mv(e2){
    if(!dragging&&Math.hypot(e2.clientX-start.x,e2.clientY-start.y)>7&&item)dragging=true;
    if(dragging)moveGhost(e2.clientX,e2.clientY,item);
   }
   function up(e2){
    window.removeEventListener("pointermove",mv);window.removeEventListener("pointerup",up);
    ghost.style.display="none";
    if(dragging){
     var t=document.elementFromPoint(e2.clientX,e2.clientY);
     var btn=t&&t.closest?t.closest("button[data-area]"):null;
     if(btn)moveSlot({area:area,index:index},{area:btn.dataset.area,index:Number(btn.dataset.index)});
    }else if(area==="hot"){selected=index;render()}
   }
   window.addEventListener("pointermove",mv);window.addEventListener("pointerup",up);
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
 var hookGroup=new O6();
 var metal=L8mat(0x9aa7b1,0.35),ropeMat=L8mat(0xc9a86a,0.9);
 function L8mat(c,r){return new w6({color:c,roughness:r})}
 var shaft=new V1(new X9(0.018,0.018,0.3,7),metal);shaft.position.y=0.1;
 var bend=new V1(new XZ(0.09,0.018,6,14,Math.PI*1.25),metal);bend.position.y=-0.08;bend.rotation.z=Math.PI*0.85;
 var tip=new V1(new v$(0.02,0.09,7),metal);tip.position.set(0.085,0.0,0);tip.rotation.z=-0.5;
 var coil=new V1(new XZ(0.07,0.022,6,16),ropeMat);coil.position.y=0.27;coil.rotation.x=Math.PI/2;
 hookGroup.add(shaft,bend,tip,coil);
 hookGroup.traverse(function(o){o.castShadow=true});
 opts.scene.add(hookGroup);
 // верёвка сегментами с провисом
 var SEG=10,ropeSegs=[];
 for(var i2=0;i2<SEG;i2++){
  var seg=new V1(new X9(0.014,0.014,1,5),ropeMat);
  seg.visible=false;opts.scene.add(seg);ropeSegs.push(seg);
 }
 var _a=new T(),_b=new T(),_m=new T(),_d=new T(),_up=new T(0,1,0);
 function ropePoint(hand,end,t,out){
  out.lerpVectors(hand,end,t);
  out.y-=Math.sin(t*Math.PI)*Math.min(0.9,hand.distanceTo(end)*0.08);
  return out;
 }
 function drawRope(hand,end,show){
  for(var i=0;i<SEG;i++){
   var seg=ropeSegs[i];seg.visible=show;if(!show)continue;
   ropePoint(hand,end,i/SEG,_a);ropePoint(hand,end,(i+1)/SEG,_b);
   _m.addVectors(_a,_b).multiplyScalar(0.5);_d.subVectors(_b,_a);
   seg.position.copy(_m);seg.scale.set(1,Math.max(_d.length(),0.001),1);
   seg.quaternion.setFromUnitVectors(_up,_d.normalize());
  }
 }

 var state="idle"; // idle | throw | pull
 var target=null,timer=0,fromPos=new T(),hookPos=new T(),lastTime=performance.now();
 var syncUntil=0;
 function setSync(phase,item){
  window.__rifHook=item?{id:item.id,x:item.x,z:item.z,phase:phase}:null;
  syncUntil=performance.now()+1200;
 }
 function throwAt(item){
  state="throw";target=item;timer=0;item.hooked=true;
  fromPos.copy(hookPos);
 }
 function finishPull(){
  var item=target;state="idle";target=null;
  var left=addItem(item.type,1);
  item.hooked=false;
  if(left>0){
   var p=opts.getPlayer(),ang=Math.random()*Math.PI*2;
   item.x=p.x+Math.cos(ang)*1.3;item.z=p.z+Math.sin(ang)*1.3;
   item.g.position.x=item.x;item.g.position.z=item.z;
   item.taken=false;item.g.visible=true;
   setSync("drop",item);showHint("Инвентарь полон — предмет выброшен рядом");
  }else{
   item.taken=true;item.g.visible=false;
   setSync("done",item);
   showHint(itemDef(item.type).icon+" "+itemDef(item.type).name+" в инвентаре");
  }
 }
 // клик по предмету: выбираем ближайший к курсору на экране
 opts.dom.addEventListener("pointerdown",function(ev){
  if(ev.button!==0||state!=="idle"||opts.isPaused())return;
  var rect=opts.dom.getBoundingClientRect(),p=opts.getPlayer();
  var best=null,bestScore=1e9;
  for(var item of opts.loot){
   if(item.taken||item.hooked)continue;
   _a.set(item.x,item.g.position.y+0.25,item.z).project(opts.camera);
   if(_a.z>1)continue;
   var sx=rect.left+(_a.x*0.5+0.5)*rect.width,sy=rect.top+(-_a.y*0.5+0.5)*rect.height;
   var dist=Math.hypot(item.x-p.x,item.z-p.z);
   var radius=Math.max(26,900*(item.r+0.35)/Math.max(dist,1));
   var d=Math.hypot(ev.clientX-sx,ev.clientY-sy);
   if(d<radius&&d<bestScore){bestScore=d;best=item}
  }
  if(!best)return;
  var dist2=Math.hypot(best.x-p.x,best.z-p.z);
  if(dist2>HOOK_RANGE){showHint("Не хватает верёвки: "+dist2.toFixed(0)+" м из "+HOOK_RANGE);return}
  throwAt(best);
 });

 function update(){
  var now=performance.now(),dt=Math.min((now-lastTime)/1000,0.05);lastTime=now;
  var hand=opts.getHand(),p=opts.getPlayer();
  if(state==="idle"){
   hookPos.copy(hand);hookPos.y-=0.12;
   hookGroup.position.copy(hookPos);
   hookGroup.rotation.set(0.4,0,0.25);
   drawRope(hand,hookPos,false);
   if(window.__rifHook&&now>syncUntil)window.__rifHook=null;
  }else if(state==="throw"&&target){
   timer+=dt/0.38;
   var t=Math.min(timer,1);
   _a.set(target.x,target.g.position.y+0.25,target.z);
   hookPos.lerpVectors(fromPos,_a,t);
   hookPos.y+=Math.sin(t*Math.PI)*1.1;
   hookGroup.position.copy(hookPos);
   hookGroup.rotation.x+=dt*14;
   drawRope(hand,hookPos,true);
   setSync("pull",target);
   if(t>=1){state="pull"}
  }else if(state==="pull"&&target){
   var dx=p.x-target.x,dz=p.z-target.z,dist=Math.hypot(dx,dz);
   var speed=5.2*dt;
   if(dist>0.05){
    var step=Math.min(speed,dist);
    target.x+=dx/dist*step;target.z+=dz/dist*step;
   }
   target.g.position.x=target.x;target.g.position.z=target.z;
   hookPos.set(target.x,target.g.position.y+0.35,target.z);
   hookGroup.position.copy(hookPos);
   hookGroup.rotation.set(0.6,0,0.4);
   drawRope(hand,hookPos,true);
   setSync("pull",target);
   if(dist<1.05)finishPull();
  }
 }
 return{update:update,addItem:addItem,hot:hot,pack:pack,
  setPackOpen:function(v){packOpen=v;render()}};
}
