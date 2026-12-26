import * as THREE from 'three';
import {finishedBox,finishedCylinder,batchBoxes,flutedPanels,finish} from './procedural.js';
import {EXT_FRONT,BATH_FRONT,DINING_CENTER,DINING_CHAIRS} from './extension-layout.js';
import {LAST_SUPPER_IMAGE,LAST_SUPPER_ASPECT} from './last-supper.js';
import {GLOBE_TEXTURE} from './world-globe-texture.js';
import {globeFrame} from './globe-motion.js';

function flatPicture(parent,canvas,x,y,z,w,h,ry=0,emission=false){
 const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),emission?new THREE.MeshStandardMaterial({map,emissiveMap:map,emissive:'#68c5ff',emissiveIntensity:.35,roughness:.7}):new THREE.MeshBasicMaterial({map}));
 m.position.set(x,y,z);m.rotation.y=ry;parent.add(m);return {mesh:m,map};
}
function worldPortrait(){
 const c=document.createElement('canvas');c.width=1100;c.height=580;const g=c.getContext('2d');
 const bg=g.createLinearGradient(0,0,1100,580);bg.addColorStop(0,'#172e32');bg.addColorStop(1,'#224d4b');g.fillStyle=bg;g.fillRect(0,0,1100,580);
 g.strokeStyle='rgba(217,186,115,.22)';g.lineWidth=1;for(let x=65;x<1100;x+=65){g.beginPath();g.moveTo(x,62);g.lineTo(x,508);g.stroke()}for(let y=76;y<500;y+=58){g.beginPath();g.moveTo(38,y);g.lineTo(1060,y);g.stroke()}
 // Stylized continental silhouettes, rendered as original geometric map artwork.
 const shapes=[
 [[.05,.24],[.11,.15],[.20,.12],[.23,.19],[.30,.19],[.31,.27],[.26,.32],[.23,.43],[.18,.41],[.15,.34],[.10,.33],[.07,.27]],
 [[.23,.40],[.30,.42],[.35,.50],[.33,.61],[.29,.73],[.25,.84],[.22,.74],[.23,.63],[.20,.52]],
 [[.31,.09],[.38,.08],[.40,.14],[.35,.21],[.32,.19]],
 [[.43,.27],[.46,.16],[.54,.12],[.55,.20],[.59,.22],[.58,.31],[.52,.34],[.50,.39],[.45,.35],[.42,.30]],
 [[.47,.37],[.58,.36],[.63,.44],[.58,.61],[.53,.70],[.48,.57],[.44,.47]],
 [[.56,.22],[.63,.16],[.67,.10],[.81,.13],[.87,.19],[.92,.17],[.95,.26],[.88,.32],[.82,.31],[.77,.43],[.72,.37],[.69,.50],[.64,.45],[.63,.36],[.56,.35]],
 [[.73,.48],[.78,.47],[.82,.53],[.88,.55],[.86,.59],[.78,.58]],
 [[.77,.68],[.83,.62],[.91,.65],[.94,.75],[.89,.82],[.80,.81]],
 [[.94,.80],[.97,.86],[.95,.91]],[[.59,.69],[.62,.65],[.61,.77]]
 ];
 const gold=g.createLinearGradient(0,0,1100,580);gold.addColorStop(0,'#c3a16a');gold.addColorStop(.55,'#eed3a0');gold.addColorStop(1,'#9f7744');g.fillStyle=gold;
 for(const shape of shapes){g.beginPath();shape.forEach(([x,y],i)=>i?g.lineTo(38+x*1024,65+y*440):g.moveTo(38+x*1024,65+y*440));g.closePath();g.fill()}
 g.strokeStyle='#c5a769';g.lineWidth=4;g.strokeRect(18,18,1064,544);g.font='32px Georgia';g.fillStyle='#ead7ad';g.textAlign='center';g.fillText('THE WORLD',550,55);g.font='15px sans-serif';g.fillText('PERSPECTIVE  •  CURIOSITY  •  EXPLORATION',550,554);
 return c;
}
function mediaScreen(parent){
 const c=document.createElement('canvas');c.width=960;c.height=540;const ctx=c.getContext('2d');const frame=flatPicture(parent,c,4.28,1.97,5.90,2.92,1.64,0,true);let last=-1,channel='tv';
 function draw(t,gameActive,manualMode){
  const mode=manualMode||(gameActive?'game':'tv');const tick=Math.floor(t*8);if(last===tick&&channel===mode)return;last=tick;channel=mode;
  if(mode==='game'){
   ctx.fillStyle='#122d3b';ctx.fillRect(0,0,960,540);ctx.strokeStyle='#547884';ctx.lineWidth=3;ctx.strokeRect(22,22,916,496);
   ctx.setLineDash([12,16]);ctx.beginPath();ctx.moveTo(480,24);ctx.lineTo(480,516);ctx.stroke();ctx.setLineDash([]);
   const bx=480+380*Math.sin(t*1.12),by=270+175*Math.sin(t*1.71);ctx.fillStyle='#b9e9dd';ctx.fillRect(52,Math.max(27,Math.min(400,by-43)),17,90);ctx.fillRect(891,Math.max(27,Math.min(400,270+110*Math.sin(t*1.3)-45)),17,90);
   ctx.shadowColor='#e5d6a3';ctx.shadowBlur=18;ctx.fillStyle='#f5e1af';ctx.beginPath();ctx.arc(bx,by,12,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
   ctx.fillStyle='#c9e7e1';ctx.font='26px monospace';ctx.textAlign='center';ctx.fillText('LOUNGE PONG  •  DEMO GAME',480,66);
  }else{
   const bg=ctx.createLinearGradient(0,0,0,540);bg.addColorStop(0,'#345b81');bg.addColorStop(.7,'#c8aa83');bg.addColorStop(1,'#7e8f79');ctx.fillStyle=bg;ctx.fillRect(0,0,960,540);ctx.beginPath();ctx.arc(730,130,44,0,2*Math.PI);ctx.fillStyle='#f7d9a0';ctx.fill();
   for(let layer=0;layer<4;layer++){ctx.beginPath();ctx.moveTo(0,540);for(let x=0;x<=960;x+=8)ctx.lineTo(x,210+layer*65+40*Math.sin(x/(91-layer*10)+layer*2)+18*Math.cos(x/64+layer));ctx.lineTo(960,540);ctx.closePath();ctx.fillStyle=['#8e9f95','#69867a','#486d62','#2c5049'][layer];ctx.fill()}
   ctx.fillStyle='rgba(12,31,38,.75)';ctx.fillRect(0,448,960,92);ctx.fillStyle='#f1dfbf';ctx.font='32px Georgia';ctx.textAlign='left';ctx.fillText('A moment to breathe',35,489);ctx.font='18px sans-serif';ctx.fillText('ABALAW  •  EXECUTIVE LOUNGE',35,519);
  }frame.map.needsUpdate=true;
 }
 draw(0,false,'tv');return {draw,pick:frame.mesh};
}

export function buildExtension(p,api){
 const {box,cyl,sphere,group,sign,marbleTexture,lamp,panoramicWindow,skyTexture}=api;const base=group(p);base.name='Executive lounge and bath';
 const front=EXT_FRONT,back=5.53,d=front-back;box(base,0,-.30,(front+back)/2,14.2,.55,d+.04,'#32393b');
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(14.04,d),finish('stone','#ffffff').clone());floor.material.map=marbleTexture();floor.rotation.x=-Math.PI/2;floor.position.set(0,.01,(front+back)/2);floor.receiveShadow=true;base.add(floor);
 // A honed limestone bathroom floor and chic dark lounge carpet.
 finishedBox(base,-4.9,.025,8.5,3.91,.028,5.83,'#c4b8a1','stone',.010);
 for(let x=-6.45;x<-3.0;x+=.65)box(base,x,.043,8.5,.010,.006,5.75,'#a49b8b');
 for(let z=5.95;z<11.45;z+=.65)box(base,-4.9,.043,z,3.86,.006,.010,'#a49b8b');
 finishedBox(base,4.15,.032,8.88,5.09,.033,4.65,'#2f4849','carpet',.012);
 for(const z of [6.68,11.08])box(base,4.15,.054,z,4.84,.010,.045,'#b29863');for(const x of [1.75,6.55])box(base,x,.054,8.88,.045,.01,4.39,'#b29863');
 // Wall-mounted OLED and walnut media cabinet on the inner wall.
 finishedBox(base,4.28,1.92,5.68,3.38,2.05,.18,'#3b302c','walnut',.045);
 flutedPanels(base,4.28,1.85,5.80,3.18,1.91,28,'#7a5d47');
 finishedBox(base,4.28,1.97,5.86,3.07,1.78,.065,'#141c22','metal',.028);
 finishedBox(base,4.28,.36,5.95,3.28,.66,.49,'#5e3e2c','walnut',.036);
 for(let i=0;i<3;i++){const x=3.22+i*1.06;finishedBox(base,x,.37,6.204,.99,.5,.026,'#443127','walnut',.011);box(base,x,.49,6.231,.27,.028,.025,'#bba071')}
 box(base,3.34,.75,6.05,.34,.12,.27,'#222d31');box(base,3.34,.752,6.194,.16,.012,.009,'#8ab6b5');box(base,5.25,.74,6.05,.45,.07,.23,'#293034');
 const media=mediaScreen(base);
 // Plush three-seat executive sofa, with separate beveled cushions and stitched piping.
 finishedBox(base,4.33,.35,10.03,3.03,.36,.91,'#3e3432','leather',.10);
 finishedBox(base,4.33,.93,10.44,3.00,.93,.25,'#524442','leather',.10);
 for(let i=0;i<3;i++){const x=3.36+i*.97;finishedBox(base,x,.56,9.83,.89,.20,.78,'#725e54','leather',.088);finishedBox(base,x,1.00,10.30,.90,.67,.18,'#64524a','leather',.08)}
 for(const x of [2.89,5.77]){finishedBox(base,x,.79,10.04,.19,.47,.87,'#51433e','leather',.09);for(const z of [9.74,10.37])box(base,x,.12,z,.12,.18,.12,'#b09255')}
 for(const x of [3.18,5.52]){const b=finishedBox(base,x,.98,10.18,.43,.40,.20,'#bfaa80','carpet',.08);b.rotation.z=(x<4?.13:-.13)}
 // Single wingback reading chair.
 const a=group(base,1.52,0,10.14);a.rotation.y=-Math.PI/6;finishedBox(a,0,.43,0,.82,.24,.79,'#c2af92','leather',.08);finishedBox(a,0,.93,.29,.79,.78,.18,'#d8c6a8','leather',.075);for(const x of [-.36,.36])finishedBox(a,x,.73,0,.14,.35,.67,'#c4b197','leather',.06);
 for(const x of [-.28,.28])for(const z of [-.25,.25])box(a,x,.16,z,.065,.3,.065,'#af935e');
 // Walnut and honed stone cocktail table; two console controllers.
 finishedBox(base,4.29,.27,8.21,2.65,.32,.65,'#46382f','walnut',.06);finishedBox(base,4.29,.51,8.21,2.75,.13,.79,'#c1b69e','stone',.065);
 for(const x of [3.74,4.83]){
  const controller=group(base,x,.62,8.21);finishedBox(controller,0,0,0,.29,.075,.18,'#262c33','leather',.035);
  for(const off of [-.11,.11])sphere(controller,off,.035,0,.042,'#4e5659');for(const [dx,dz] of [[.07,-.04],[.12,.01],[.02,.01],[.07,.06]])cyl(controller,dx,.046,dz,.013,.013,.012,'#c1a66b',8);
 }
 cyl(base,4.29,.61,8.39,.10,.09,.11,'#ebe1cd');box(base,4.29,.605,7.97,.31,.06,.20,'#744d40');
 // Gold world map in a gallery-grade walnut frame, facing the sofa and front lounge.
 const gallery=group(base,-2.68,0,9.99);gallery.rotation.y=Math.PI/2;
 finishedBox(gallery,0,1.78,-.07,2.78,3.44,.14,'#514337','walnut',.024);
 finishedBox(gallery,0,2.11,.025,2.64,1.56,.10,'#47362c','walnut',.035);
 const portrait=flatPicture(gallery,worldPortrait(),0,2.11,.087,2.48,1.40,0);portrait.mesh.name='World portrait';
 // Floor lamps and small illuminated accents.
 for(const x of [2.16,6.35]){cyl(base,x,.075,10.8,.21,.21,.07,'#ac915c');cyl(base,x,.83,10.8,.035,.035,1.53,'#bfa56d');const shade=cyl(base,x,1.66,10.8,.20,.31,.33,'#e6d3b0',32);shade.material=new THREE.MeshStandardMaterial({color:'#f2dfb9',emissive:'#ffcb84',emissiveIntensity:.35,roughness:.72});shade.userData.roomFixture=true}
 // Bathroom: stone vanity, twin-bowl sink, backlit mirror and elegant plumbing.
 finishedBox(base,-5.59,.48,6.17,1.77,.91,.74,'#6a4b33','walnut',.04);
 finishedBox(base,-5.59,.96,6.17,1.85,.105,.81,'#e5dfd0','stone',.04);
 for(const x of [-6.10,-5.08]){
  finishedBox(base,x,1.035,6.16,.58,.14,.44,'#f3f1eb','stone',.054);
  finishedBox(base,x,1.106,6.16,.45,.020,.31,'#8a9696','stone',.009);
  cyl(base,x,1.18,5.88,.025,.025,.26,'#bda56f');box(base,x,1.30,5.99,.046,.045,.24,'#bda56f');
 }
 const mirror=finishedBox(base,-5.59,1.84,5.77,1.8,1.07,.09,'#b7c9cb','metal',.04);mirror.material=new THREE.MeshStandardMaterial({color:'#bac8ca',metalness:.78,roughness:.19,envMapIntensity:.85});
 for(const x of [-6.55,-4.63]){const b=box(base,x,1.84,5.81,.035,.91,.025,'#f4d9a3');b.material=new THREE.MeshStandardMaterial({color:'#fff0d1',emissive:'#ffd9a3',emissiveIntensity:.65})}
 // Sculpted white porcelain toilet, modest privacy alcove.
 finishedBox(base,-6.10,.31,8.20,.44,.59,.56,'#f6f2ec','stone',.12);finishedBox(base,-6.10,.63,8.11,.68,.17,.75,'#f6f2ec','stone',.08);finishedBox(base,-6.10,.72,8.11,.52,.025,.55,'#d2d9d6','stone',.011);finishedBox(base,-6.10,.79,8.48,.62,.8,.32,'#f4f0e9','stone',.045);
 // Frameless glass shower with wet-room tray, brass controls and overhead rain head.
 finishedBox(base,-5.59,.062,10.40,2.24,.09,1.99,'#d6cdbb','stone',.024);
 for(let i=0;i<7;i++)box(base,-5.59,.112,9.49+i*.28,2.14,.005,.008,'#a8aaa1');
 box(base,-5.59,.116,10.8,.36,.01,.095,'#7d8179');for(let i=0;i<6;i++)box(base,-5.74+i*.055,.123,10.8,.012,.006,.08,'#c3c3ad');
 cyl(base,-6.53,1.72,10.45,.028,.028,1.65,'#c4ad7a');box(base,-6.28,2.52,10.45,.52,.055,.055,'#c7b17d');cyl(base,-6.0,2.49,10.45,.20,.20,.057,'#c1a974',28);cyl(base,-6.46,1.1,10.45,.085,.085,.055,'#b7a273',18).rotation.z=Math.PI/2;
 box(base,-4.56,1.44,10.92,.045,.045,.63,'#b7a273');finishedBox(base,-4.49,1.27,10.92,.11,.34,.44,'#ece3d3','carpet',.022);
 // Freestanding oval soaking tub in the alcove beside the shower.
 const tub=group(base,-3.56,0,10.35);tub.name='Freestanding porcelain bathtub';
 const porcelain=new THREE.MeshPhysicalMaterial({color:'#f5f2e9',roughness:.18,metalness:0,clearcoat:.75,clearcoatRoughness:.14,envMapIntensity:.8});
 // A continuous revolved shell forms a polished lip, sloped bowl and a solid base.
 const profile=[[0,.085],[.48,.085],[.64,.105],[.76,.145],[.84,.24],[.92,.40],[.98,.59],[1,.68],[.99,.72],[.96,.74],[.90,.74],[.875,.71],[.86,.65],[.80,.48],[.71,.31],[.59,.235],[.42,.215],[0,.215]].map(([r,y])=>new THREE.Vector2(r,y));
 const basin=new THREE.Mesh(new THREE.LatheGeometry(profile,64),porcelain);
 basin.scale.set(.53,1,.95);basin.castShadow=true;basin.receiveShadow=true;tub.add(basin);
 // Brushed brass drain, overflow and a sculpted floor-mounted filler.
 const brassMat=new THREE.MeshStandardMaterial({color:'#bc9c62',metalness:.82,roughness:.27});
 const drain=new THREE.Mesh(new THREE.CylinderGeometry(.043,.043,.014,24),brassMat);drain.position.set(0,.225,.19);tub.add(drain);
 const overflow=new THREE.Mesh(new THREE.CylinderGeometry(.038,.038,.014,24),brassMat);overflow.rotation.x=Math.PI/2;overflow.position.set(0,.56,.835);tub.add(overflow);
 const filler=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0,.08,1.02),new THREE.Vector3(0,.77,1.02),new THREE.Vector3(0,.96,1.00),new THREE.Vector3(0,1.02,.82),new THREE.Vector3(0,.94,.62)]),30,.031,12,false),brassMat);
 filler.castShadow=true;tub.add(filler);cyl(tub,0,.065,1.02,.075,.075,.055,'#b99c62',24);
 cyl(tub,.15,.38,1.02,.04,.04,.10,'#b99c62',16).rotation.z=Math.PI/2;
 // Folded towels on a narrow teak bath caddy, leaving the open bowl visible.
 finishedBox(tub,0,.752,-.37,.98,.044,.24,'#9b7250','walnut',.018);
 finishedBox(tub,-.18,.81,-.37,.36,.073,.21,'#e7ddc9','carpet',.026);
 // A generous, connected panoramic executive gallery, deliberately left open for walking and piloting.
 const galleryDepth=EXT_FRONT-BATH_FRONT,mid=(BATH_FRONT+EXT_FRONT)/2;
 // Floor-wide double brass inlays and a contrasting graphite centerpiece runner.
 finishedBox(base,0,.029,mid,9.48,.035,galleryDepth-.72,'#333d3d','stone',.022);
 for(const x of [-4.72,4.72])box(base,x,.053,mid,.037,.008,galleryDepth-.70,'#b89b64');
 for(const z of [BATH_FRONT+.35,EXT_FRONT-.35])box(base,0,.053,z,9.48,.008,.037,'#b89b64');
 for(const x of [-6.75,6.75])box(base,x,.045,mid,.033,.009,galleryDepth-.14,'#b89b64');
 // Low window banquettes create seating alcoves without interrupting the central walkable floor.
 for(const side of [-1,1]){
  const x=side*5.93;finishedBox(base,x,.23,13.87,.90,.38,3.16,'#4d382d','walnut',.08);
  for(let i=0;i<3;i++)finishedBox(base,x,.54,12.86+i*1.01,.81,.20,.96,'#67594c','leather',.078);
  finishedBox(base,x+side*.38,.83,13.87,.15,.72,3.16,'#56473d','leather',.052);
  for(const z of [12.35,15.40])finishedBox(base,x,.65,z,.84,.42,.13,'#56473d','leather',.045);
  for(const z of [12.48,15.26])box(base,x,.12,z,.55,.12,.11,'#b39b67');
 }
 // A crafted twelve-seat dining table with sculpted walnut legs, gold inlay and ivory upholstery.
 const dining=group(base,DINING_CENTER[0],0,DINING_CENTER[1]);dining.name='Long executive dining table';
 finishedBox(dining,0,.81,0,5.92,.14,1.32,'#674633','walnut',.065);
 finishedBox(dining,0,.730,0,5.74,.026,1.21,'#ac915c','metal',.018);
 finishedBox(dining,0,.63,0,5.45,.14,1.08,'#493228','walnut',.025);
 for(const x of [-2.18,0,2.18]){
  for(const z of [-.42,.42]){finishedBox(dining,x,.31,z,.15,.58,.15,'#553e31','walnut',.025);finishedBox(dining,x,.09,z,.17,.12,.17,'#b49b67','metal',.014);}
  finishedBox(dining,x,.20,0,.15,.085,.88,'#503b30','walnut',.014);
 }
 // The gallery's statement centerpiece: a floating illuminated globe over a bronze pedestal.
 finishedBox(dining,0,.892,0,5.33,.016,.28,'#d4c3a2','fabric',.007);
 const pedestal=group(dining,0,0,0);pedestal.name='Levitating world globe centerpiece';
 cyl(pedestal,0,.932,0,.31,.37,.09,'#493c31',48);cyl(pedestal,0,.988,0,.30,.31,.035,'#b69b60',48);
 const disk=new THREE.Mesh(new THREE.CircleGeometry(.255,48),new THREE.MeshBasicMaterial({color:'#2f6d76'}));disk.rotation.x=-Math.PI/2;disk.position.y=1.008;pedestal.add(disk);
 for(const [radius,y,opacity] of [[.275,1.019,.73],[.222,1.077,.41]]){
  const glow=new THREE.Mesh(new THREE.TorusGeometry(radius,.010,8,64),new THREE.MeshBasicMaterial({color:'#a4ebd8',transparent:true,opacity,depthWrite:false}));glow.rotation.x=Math.PI/2;glow.position.y=y;pedestal.add(glow);
 }
 const levitation=group(pedestal,0,1.49,0),tilt=group(levitation);tilt.rotation.z=-23.4*Math.PI/180;
 const globeMap=new THREE.TextureLoader().load(GLOBE_TEXTURE);globeMap.colorSpace=THREE.SRGBColorSpace;globeMap.anisotropy=4;
 const globe=new THREE.Mesh(new THREE.SphereGeometry(.39,40,28),new THREE.MeshStandardMaterial({map:globeMap,emissiveMap:globeMap,emissive:'#ffffff',emissiveIntensity:.34,metalness:.19,roughness:.40}));
 globe.name='Floating spinning Earth';globe.castShadow=true;globe.receiveShadow=true;tilt.add(globe);
 const airyRim=new THREE.Mesh(new THREE.SphereGeometry(.398,40,28),new THREE.MeshBasicMaterial({color:'#8dddd2',side:THREE.BackSide,transparent:true,opacity:.10,depthWrite:false}));tilt.add(airyRim);
 let globeElapsed=0;
 function animateGlobe(dt,enabled){const frame=globeFrame(globeElapsed,dt,enabled);globeElapsed=frame.elapsed;globe.rotation.y=frame.angle;levitation.position.y=frame.height;return frame.angle}
 for(const c of DINING_CHAIRS){
  const chair=group(base,c.x,0,c.z);chair.rotation.y=c.yaw;chair.name='Ivory upholstered dining chair';
  finishedBox(chair,0,.44,0,.66,.17,.62,'#5a3f31','walnut',.035);
  finishedBox(chair,0,.535,-.015,.61,.14,.57,'#e2d2b3','leather',.055);
  finishedBox(chair,0,.91,.25,.65,.70,.13,'#523a2c','walnut',.052);
  finishedBox(chair,0,.94,.183,.54,.59,.12,'#c8b59b','leather',.052);
  finishedBox(chair,0,1.242,.24,.57,.075,.13,'#b59a63','metal',.025);
  for(const x of [-.245,.245])for(const z of [-.23,.23]){finishedBox(chair,x,.22,z,.075,.42,.075,'#654b38','walnut',.018);box(chair,x,.05,z,.079,.065,.079,'#b29761')}
  for(const x of [-.21,.21])sphere(chair,x,.98,.110,.020,'#b59a63');
 }
 // Last Supper reproduction: a freestanding walnut gallery wall, gilded frame and brass plaque.
 const artWall=group(base,-4.84,0,BATH_FRONT+.073);artWall.name='The Last Supper artwork';
 finishedBox(artWall,0,1.75,-.02,3.76,3.45,.14,'#44392e','walnut',.034);
 flutedPanels(artWall,0,1.72,.058,3.68,3.34,24,'#6d5541');
 const artW=3.21,artH=artW/LAST_SUPPER_ASPECT;
 finishedBox(artWall,0,2.05,.12,artW+.21,artH+.22,.14,'#48372a','walnut',.028);
 for(const x of [-(artW+.10)/2,(artW+.10)/2])finishedBox(artWall,x,2.05,.205,.072,artH+.15,.065,'#c0a164','metal',.013);
 for(const y of [2.05-(artH+.10)/2,2.05+(artH+.10)/2])finishedBox(artWall,0,y,.205,artW+.15,.072,.065,'#c0a164','metal',.013);
 const paintingTexture=new THREE.TextureLoader().load(LAST_SUPPER_IMAGE);paintingTexture.colorSpace=THREE.SRGBColorSpace;paintingTexture.anisotropy=4;
 const painting=new THREE.Mesh(new THREE.PlaneGeometry(artW,artH),new THREE.MeshBasicMaterial({map:paintingTexture,toneMapped:false}));painting.position.set(0,2.05,.248);painting.name='Leonardo da Vinci — The Last Supper';artWall.add(painting);
 sign(artWall,'THE LAST SUPPER  •  LEONARDO DA VINCI',0,1.02,.205,2.6,.21);
 const lightBar=box(artWall,0,3.12,.30,2.7,.055,.14,'#b79b62');lightBar.material=new THREE.MeshStandardMaterial({color:'#e8d4a8',emissive:'#f7cf80',emissiveIntensity:.44,metalness:.55,roughness:.30});lightBar.userData.roomFixture=true;
 // Panoramic mountains as cutaway glazing: visible in overview on the rearward side,
 // and around the front and opposite side during first-person exploration.
 const panorama=[];panorama.push(panoramicWindow(base,-6.94,mid,galleryDepth-.12,Math.PI/2,skyTexture));

 // First-person cutaway ceiling, restrained warm recessed strips.
 const shell=group(base);shell.visible=false;panorama.push(panoramicWindow(shell,0,EXT_FRONT+.025,13.85,Math.PI,skyTexture));panorama.push(panoramicWindow(shell,6.96,mid,galleryDepth-.15,-Math.PI/2,skyTexture));const ceiling=box(shell,0,3.58,(front+back)/2,14.04,.12,d,'#d9d7ce');ceiling.castShadow=false;
 for(const x of [-5.5,-.3,4.5])for(const z of [7.05,10.1,13.2,15.6]){const m=box(shell,x,3.49,z,1.85,.02,.21,'#fff1d9');m.material=new THREE.MeshStandardMaterial({color:'#fff0d5',emissive:'#ffe0b5',emissiveIntensity:.65});m.castShadow=false;m.userData.roomFixture=true}
 return {drawMedia:media.draw,animateGlobe,pick:media.pick,panorama,setShell:v=>shell.visible=v};
}
