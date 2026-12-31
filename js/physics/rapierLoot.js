
// Rapier только для лута. Игрок, плот и сеть остаются как были.
// Если CDN недоступен, игра продолжает работать на старой имитации.
window.__rifPhysics={ready:false,failed:false};
(function(){
 var RAPIER=null,world=null,raftBody=null,raftCols=[],raftSig="",bodies={},acc=0,opts=null;
 var SHAPES={ // полуразмеры коллайдера под модели лута
  log:{kind:"cyl",r:0.19,h:1.2,axis:"x"},plank:{kind:"box",x:0.9,y:0.06,z:0.22},
  crate:{kind:"box",x:0.4,y:0.4,z:0.4},barrel:{kind:"cyl",r:0.34,h:0.4,axis:"x"},
  bottle:{kind:"cyl",r:0.13,h:0.3,axis:"x"},plastic:{kind:"box",x:0.16,y:0.16,z:0.16},
  glass:{kind:"cyl",r:0.14,h:0.2,axis:"y"},rope:{kind:"cyl",r:0.22,h:0.12,axis:"y"},
  fish:{kind:"box",x:0.35,y:0.1,z:0.12},apple:{kind:"ball",r:0.14},
  water:{kind:"cyl",r:0.18,h:0.3,axis:"y"},axe:{kind:"box",x:0.45,y:0.06,z:0.14},
  hammer:{kind:"box",x:0.35,y:0.08,z:0.12},hook:{kind:"box",x:0.3,y:0.05,z:0.1},oar:{kind:"box",x:0.09,y:0.03,z:1.05},mallet:{kind:"box",x:0.11,y:0.11,z:0.35},tile:{kind:"box",x:0.58,y:0.08,z:0.58},lanternTile:{kind:"box",x:0.58,y:0.08,z:0.58}
 };
 function shapeDesc(type){
  var s=SHAPES[type]||{kind:"box",x:0.3,y:0.3,z:0.3},d;
  if(s.kind==="box")d=RAPIER.ColliderDesc.cuboid(s.x,s.y,s.z);
  else if(s.kind==="ball")d=RAPIER.ColliderDesc.ball(s.r);
  else{d=RAPIER.ColliderDesc.cylinder(s.h,s.r);
   if(s.axis==="x")d.setRotation({x:0,y:0,z:Math.SQRT1_2,w:Math.SQRT1_2});}
  return d.setFriction(0.75).setRestitution(0.12);
 }
 function halfH(type){var s=SHAPES[type];if(!s)return 0.3;
  return s.kind==="box"?s.y:(s.kind==="ball"?s.r:(s.axis==="x"?s.r:s.h))}
 function buildWorld(){
  world=new RAPIER.World({x:0,y:-9.81,z:0});
  world.timestep=1/60;
  // остров: heightfield по той же функции высоты, что и игра
  if(opts&&opts.heightAt){
   var N=90,SIZE=96,heights=new Float32Array((N+1)*(N+1));
   for(var j=0;j<=N;j++)for(var i=0;i<=N;i++){
    var x=-SIZE/2+SIZE*j/N,z=-SIZE/2+SIZE*i/N;
    heights[j*(N+1)+i]=Math.max(opts.heightAt(x,z),-2.2);
   }
   var hf=RAPIER.ColliderDesc.heightfield(N,N,heights,{x:SIZE,y:1,z:SIZE}).setFriction(0.9);
   world.createCollider(hf);
  }
  // дно океана далеко внизу, чтобы утонувшее не падало вечно
  world.createCollider(RAPIER.ColliderDesc.cuboid(200,0.5,200).setTranslation(0,-3.2,0));
  // статические коллайдеры мира: камни, деревья, постройки
  for(var c of (opts&&opts.colliders||[])){
   if(c.kind==="raft"||!isFinite(c.top))continue;
   var hgt=Math.max(0.2,c.top-(c.bottom||0)),cy=(c.top+(c.bottom||0))/2,d;
   if(c.box)d=RAPIER.ColliderDesc.cuboid(c.box.hx,hgt/2,c.box.hz)
     .setRotation({x:0,y:Math.sin((c.box.yaw||0)/2),z:0,w:Math.cos((c.box.yaw||0)/2)});
   else d=RAPIER.ColliderDesc.cylinder(hgt/2,Math.min(c.ex||c.r||0.5,c.ez||c.r||0.5));
   world.createCollider(d.setTranslation(c.x,cy,c.z).setFriction(0.85));
  }
  // плот: кинематическое тело, палуба следует за качкой
  raftBody=world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased());
  raftCols=[world.createCollider(RAPIER.ColliderDesc.cuboid(2.2,0.16,1.5).setFriction(0.9),raftBody)];
 }
 function ensureBody(item){
  if(!world)return null;
  if(bodies[item.id])return bodies[item.id];
  var p=item.g.position,q=item.g.quaternion;
  var body=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic()
   .setTranslation(p.x,p.y,p.z).setRotation({x:q.x,y:q.y,z:q.z,w:q.w})
   .setLinearDamping(0.02).setAngularDamping(0.08).setCanSleep(true).setCcdEnabled(true));
  var col=world.createCollider(shapeDesc(item.type)
   .setMass(Math.max(0.2,item.weight||2)),body);
  body.setEnabled(false);
  bodies[item.id]=body;item.physBody=body;
  return body;
 }
 function placeFromMesh(item){
  var b=ensureBody(item);if(!b)return;
  var p=item.g.position,q=item.g.quaternion;
  b.setTranslation({x:p.x,y:p.y,z:p.z},true);
  b.setRotation({x:q.x,y:q.y,z:q.z,w:q.w},true);
 }
 window.__rifPhysics.halfH=halfH;
 window.__rifPhysics.init=function(o){
  opts=o;
  if(RAPIER&&!world){buildWorld();window.__rifPhysics.ready=true}
 };
 window.__rifPhysics.launch=function(item){
  if(!world)return false;
  placeFromMesh(item);
  var b=bodies[item.id];b.setEnabled(true);b.wakeUp();b.setLinearDamping(0);
  b.setLinvel({x:item.vel.x,y:item.vel.y,z:item.vel.z},true);
  b.setAngvel({x:item.spin.x,y:item.spin.y,z:item.spin.z},true);
  item.physLocal=true;
  return true;
 };
 window.__rifPhysics.activate=function(item,vx,vz){
  if(!world)return false;
  placeFromMesh(item);
  var b=bodies[item.id];b.setEnabled(true);b.wakeUp();
  b.setLinvel({x:vx,y:0,z:vz},true);b.setAngvel({x:0,y:0,z:0},true);
  item.physLocal=true;
  return true;
 };
 window.__rifPhysics.deactivate=function(item){
  var b=bodies[item.id];if(b)b.setEnabled(false);
  item.physLocal=false;item.physRestT=0;
 };
 window.__rifPhysics.step=function(dt,ctx,items){
  if(!world)return;
  // коллайдеры плота повторяют плитки, а не старый прямоугольник
  if(raftBody&&window.__rifRaftTiles){
   var tiles=window.__rifRaftTiles,ts=window.__rifTileSize||1.47;
   var sig=tiles.length+"_"+ts+"_"+tiles.map(function(x){return x.gx+","+x.gz}).join(";");
   if(sig!==raftSig){raftSig=sig;
    for(var rc of raftCols)world.removeCollider(rc,false);
    raftCols=tiles.map(function(tile){
     return world.createCollider(RAPIER.ColliderDesc.cuboid(ts/2,0.16,ts/2)
      .setTranslation(tile.gx*ts,0,tile.gz*ts).setFriction(0.9),raftBody);
    });
   }
  }
  // палуба плота
  if(raftBody&&ctx.raft){
   raftBody.setNextKinematicTranslation({x:ctx.raft.x,y:ctx.raft.y+0.16,z:ctx.raft.z});
   var e=ctx.raft;
   // эйлер XYZ в кватернион вручную, без THREE
   var cx=Math.cos((e.rx||0)/2),sx=Math.sin((e.rx||0)/2),
       cy=Math.cos((e.ry||0)/2),sy=Math.sin((e.ry||0)/2),
       cz=Math.cos((e.rz||0)/2),sz=Math.sin((e.rz||0)/2);
   raftBody.setNextKinematicRotation({
    x:sx*cy*cz+cx*sy*sz,y:cx*sy*cz-sx*cy*sz,
    z:cx*cy*sz+sx*sy*cz,w:cx*cy*cz-sx*sy*sz});
  }
  // плавучесть поверх честных тел
  for(var item of items){
   if(!item.physLocal)continue;
   var b=bodies[item.id];if(!b||!b.isEnabled())continue;
   var t=b.translation(),gr=ctx.groundAt(item.x,item.z);
   var hh=halfH(item.type);
   // плавучесть работает везде, где тело ниже поверхности воды,
   // даже на мелком дне у берега (раньше условие gr.water её отключало)
   if(t.y<gr.waterY+hh&&gr.land<gr.waterY+0.05){
    var depth=Math.max(0,Math.min(1,(gr.waterY+hh-t.y)/(2*hh)));
    if(depth>0){
     var buoy=item.buoyancy===undefined?0.8:item.buoyancy;
     var accel=9.81*(depth/Math.max(buoy,0.05)-1);
     if(buoy<1&&depth>0.85)accel=Math.max(accel,3.2); // гарантированный подъём со дна
     if(buoy<1)b.wakeUp() // под водой не засыпать
     b.applyImpulse({x:0,y:b.mass()*accel*dt,z:0},true);
     var v=b.linvel(),drag=Math.exp(-dt*2.2);
     b.setLinvel({x:v.x*drag,y:v.y*Math.exp(-dt*1.4),z:v.z*drag},true);
     var av=b.angvel(),ad=Math.exp(-dt*2.6);
     b.setAngvel({x:av.x*ad,y:av.y*ad,z:av.z*ad},true);
    }
   }
  }
  acc+=Math.min(dt,0.05);
  var n=0;
  while(acc>=1/60&&n<3){world.step();acc-=1/60;n++}
  if(n===3)acc=0;
  for(var it of items){
   if(!it.physLocal)continue;
   var bb=bodies[it.id];if(!bb||!bb.isEnabled())continue;
   var tt=bb.translation(),rr=bb.rotation();
   it.g.position.set(tt.x,tt.y,tt.z);
   it.g.quaternion.set(rr.x,rr.y,rr.z,rr.w);
   it.x=tt.x;it.z=tt.z;
  }
 };
 function loadRapier(urls){
  return import(urls[0]).catch(function(err){
   if(urls.length>1){console.warn("[RIF] Rapier CDN не ответил, пробую запасной",urls[0]);return loadRapier(urls.slice(1))}
   throw err;
  });
 }
 loadRapier([
  "https://esm.run/@dimforge/rapier3d-compat",
  "https://cdn.jsdelivr.net/npm/@dimforge/rapier3d-compat@0.14.0/+esm",
  "https://unpkg.com/@dimforge/rapier3d-compat@0.14.0/rapier.es.js"
 ]).then(function(mod){
  RAPIER=mod.default||mod;
  return RAPIER.init();
 }).then(function(){
  if(opts&&!world){buildWorld();window.__rifPhysics.ready=true}
  console.log("[RIF] Rapier готов");
 }).catch(function(err){
  window.__rifPhysics.failed=true;
  console.warn("[RIF] Rapier не загрузился, физика лута на имитации",err);
 });
})();
