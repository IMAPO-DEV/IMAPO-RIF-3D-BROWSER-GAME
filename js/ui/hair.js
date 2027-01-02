// RIF hair: список .glb из js/ui/hair/, превью и посадка на голову персонажа.
(function(){
const DIR='js/ui/hair/';
const FALLBACK=['long-braid-hairstyle.glb','mens-curtain-hairstyle.glb','mens-short-dreadlocks-hairstyle.glb','side-ponytail-hairstyle.glb'];
let listPromise=null,threePromise=null;
const isFile=location.protocol==='file:';
const loadScript=src=>new Promise((res,rej)=>{const sc=document.createElement('script');sc.src=src;sc.onload=res;sc.onerror=rej;document.head.appendChild(sc);});
const b64ToBuffer=b64=>{const bin=atob(b64),buf=new ArrayBuffer(bin.length),v=new Uint8Array(buf);
 for(let i=0;i<bin.length;i++)v[i]=bin.charCodeAt(i);return buf;};

const pretty=f=>f.replace(/\.glb$/i,'').replace(/-hairstyle$/i,'').replace(/[-_]+/g,' ').replace(/^./,c=>c.toUpperCase());
async function list(){
 if(listPromise)return listPromise;
 listPromise=(async()=>{
  if(isFile){ // запуск из проводника: список из сгенерированного hair-list.js
   try{await loadScript(DIR+'hair-list.js');
    if(window.RifHairFiles&&window.RifHairFiles.length)return window.RifHairFiles.slice().sort();}catch(e){}
   return FALLBACK.slice();
  }
  try{ // локальный сервер отдаёт листинг папки: подхватываем все .glb сами
   const r=await fetch(DIR,{cache:'no-store'});
   if(r.ok){const t=await r.text();
    const files=[...t.matchAll(/href="([^"]+\.glb)"/gi)].map(m=>decodeURIComponent(m[1].split('/').pop()));
    const uniq=[...new Set(files)].sort();
    if(uniq.length)return uniq;}
  }catch(e){}
  try{ // опубликованный хостинг: манифест рядом с моделями
   const r=await fetch(DIR+'manifest.json',{cache:'no-store'});
   if(r.ok){const j=await r.json();const arr=Array.isArray(j)?j:j.files;
    if(arr&&arr.length)return arr.filter(f=>/\.glb$/i.test(f)).sort();}
  }catch(e){}
  return FALLBACK.slice();
 })();
 return listPromise;
}
function three(){
 if(!threePromise)threePromise=(async()=>{
  const THREE=await import('https://esm.sh/three@0.160.0');
  const {GLTFLoader}=await import('https://esm.sh/three@0.160.0/examples/jsm/loaders/GLTFLoader.js');
  return {THREE,loader:new GLTFLoader()};
 })();
 return threePromise;
}
const cache=new Map();
async function load(file){
 if(cache.has(file))return cache.get(file).clone(true);
 const {loader}=await three();
 let g;
 if(isFile){
  if(!(window.RifHairData&&window.RifHairData[file]))
   await loadScript(DIR+'data/'+file.replace(/\.glb$/i,'.js'));
  const b64=window.RifHairData&&window.RifHairData[file];
  if(!b64)throw new Error('нет данных причёски, запусти update-hair.bat в папке hair');
  g=await new Promise((res,rej)=>loader.parse(b64ToBuffer(b64),'',res,rej));
 }else g=await loader.loadAsync(DIR+file);
 const hair=g.scene;let headMesh=null;
 hair.traverse(o=>{if(o.isMesh){o.castShadow=true;
  if(/head|face|mannequin|skin|body|bust|neck/i.test(o.name||'')){
   o.visible=false;
   if(!headMesh&&/head|face|mannequin|bust/i.test(o.name||''))headMesh=o;}}});
 hair.userData.headMesh=headMesh;
 cache.set(file,hair);
 return hair.clone(true);
}
// Посадка по болванчику: targetWidth - ширина головы, на которую сажаем
async function normalized(file,targetWidth){
 const {THREE}=await three();
 const hair=await load(file);
 let headMesh=null;
 hair.traverse(o=>{if(!headMesh&&o.isMesh&&/head|face|mannequin|bust/i.test(o.name||''))headMesh=o;});
 if(headMesh){
  hair.updateMatrixWorld(true);
  const hb=new THREE.Box3().setFromObject(headMesh);
  const hs=hb.getSize(new THREE.Vector3()),hc=hb.getCenter(new THREE.Vector3());
  const k=targetWidth/Math.max(hs.x,.001);
  hair.scale.setScalar(k);
  hair.position.set(-hc.x*k,-hc.y*k-.012,-hc.z*k);
 }
 const wrap=new THREE.Group();wrap.add(hair);return wrap;
}
async function attach(headGroup,file,color){
 if(!headGroup)return;
 const token=(headGroup.userData.rifHairToken=(headGroup.userData.rifHairToken||0)+1);
 let old;while(old=headGroup.getObjectByName('rifHair'))headGroup.remove(old);
 if(!file)return;
 try{
  const hair=await normalized(file,.26); // голова персонажа ~0.254 шириной
  if(token!==headGroup.userData.rifHairToken)return; // быстрый листаж: устаревшая загрузка не добавляется
  hair.name='rifHair';
  if(color)hair.traverse(o=>{if(o.isMesh&&o.visible){o.material=Array.isArray(o.material)?o.material.map(m=>m.clone()):o.material.clone();(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.color)m.color.set(color);m.map=null;m.needsUpdate=true;});}});
  let prev;while(prev=headGroup.getObjectByName('rifHair'))headGroup.remove(prev);
  headGroup.add(hair);
 }catch(e){console.warn('[rif hair] load failed',file,e);}
}
let previewState=null;
async function preview(canvas,file,variant){
 const {THREE}=await three();
 if(!previewState||previewState.canvas!==canvas){
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
  const scene=new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff,0x33566b,1.15));
  const sun=new THREE.DirectionalLight(0xfff2dd,2.2);sun.position.set(1.5,2,2.5);scene.add(sun);
  const cam=new THREE.PerspectiveCamera(32,1,.1,10);cam.position.set(.65,.18,2.15);cam.lookAt(0,-.08,0);
  const head=new THREE.Group();scene.add(head);
  // Точный игровой персонаж из character.js: те же размеры, цвета и глаза.
  const mat=(c,r)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
  const skin=mat(15249546,.7),skin2=mat(14064238,.75),shirt=mat(1347995,.85),pants=mat(3099239,.9),hairCap=mat(4861725,.95);
  const add=(geo,m,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(rx,ry,rz);head.add(o);return o;};
  // тело и одежда
  add(new THREE.SphereGeometry(.2,16,12),shirt,0,-.34,0,1.14,.92,.84);
  add(new THREE.SphereGeometry(.19,16,12),pants,0,-.62,0,1.12,.78,.86);
  add(new THREE.CapsuleGeometry(.058,.07,4,12),skin,0,-.13,0);
  for(const sx of[-1,1]){
   add(new THREE.CapsuleGeometry(.09,.12,4,12),shirt,sx*.27,-.38,0,1,1,1,0,0,sx*.18);
   add(new THREE.CapsuleGeometry(.056,.18,4,12),skin,sx*.33,-.62,.01,1,1,1,0,0,sx*.12);
   add(new THREE.SphereGeometry(.062,10,8),skin,sx*.36,-.82,.02,.85,1.25,.95);
   add(new THREE.CapsuleGeometry(.083,.2,4,12),skin,sx*.11,-.92,0);
  }
  // голова: сфера .135, глаза, уши, нос и родная шапочка волос как в игре
  const hg=new THREE.Group();hg.position.y=.08;head.add(hg);
  const hadd=(geo,m,x,y,z,sx=1,sy=1,sz=1,rx=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.x=rx;hg.add(o);return o;};
  hadd(new THREE.SphereGeometry(.135,20,16),skin,0,0,0,.94,1.08,.98);
  hadd(new THREE.SphereGeometry(.143,20,14,0,Math.PI*2,0,Math.PI*.6),hairCap,0,.012,-.018,.97,1.08,1,-.42);
  hadd(new THREE.SphereGeometry(.068,12,10),hairCap,0,.085,-.125);
  hadd(new THREE.SphereGeometry(.018,8,8),skin2,0,-.052,.124);
  const eyeM=mat(16777215,.35),pupM=mat(1316893,.3),glint=new THREE.MeshBasicMaterial({color:16777215});
  for(const sx of[-1,1]){
   hadd(new THREE.SphereGeometry(.054,18,14),eyeM,sx*.053,.032,.108,1,1.14,.5);
   hadd(new THREE.SphereGeometry(.019,12,10),pupM,sx*.053,.05,.133,1,1.1,.18);
   hadd(new THREE.SphereGeometry(.0055,6,6),glint,sx*.053-.006,.058,.137,1,1,.3);
   hadd(new THREE.SphereGeometry(.03,8,8),skin,sx*.126,-.005,0,.55,1,.8);
  }
  head.position.y=.28;
  previewState={canvas,renderer,scene,cam,head,hg,shirt,raf:0,angle:.5,dragging:false,lastX:0};
  canvas.style.touchAction='none';canvas.style.cursor='grab';
  canvas.onpointerdown=e=>{previewState.dragging=true;previewState.lastX=e.clientX;canvas.setPointerCapture(e.pointerId);};
  canvas.onpointermove=e=>{if(!previewState.dragging)return;previewState.angle+=(e.clientX-previewState.lastX)*.02;previewState.lastX=e.clientX;};
  canvas.onpointerup=canvas.onpointercancel=()=>previewState.dragging=false;
  const loop=()=>{previewState.raf=requestAnimationFrame(loop);
   if(!canvas.isConnected||!canvas.offsetParent)return;
   const w=canvas.clientWidth,h=canvas.clientHeight;
   if(w&&canvas.width!==w*renderer.getPixelRatio())renderer.setSize(w,h,false);
   if(!previewState.dragging)previewState.angle+=.008;
   head.rotation.y=Math.sin(previewState.angle)*.85;
   renderer.render(scene,cam);};
  loop();
 }
 const st=previewState;
 try{const hue=(window.YQ&&YQ[variant||0])?YQ[variant||0].hue:0;st.shirt.color.set(1347995).offsetHSL(hue,.03,0);}catch(e){}
 const old=st.hg.getObjectByName('rifHairPreview');
 if(old)st.hg.remove(old);
 if(!file)return;
 try{
  const hair=await normalized(file,.26);
  hair.name='rifHairPreview';
  const prev=st.hg.getObjectByName('rifHairPreview');
  if(prev)st.hg.remove(prev);
  st.hg.add(hair);
 }catch(e){console.warn('[rif hair] preview failed',file,e);}
}
window.RifHair={list,pretty,attach,preview,DIR};
})();
