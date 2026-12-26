import {buildExtension} from './extension.js';
import {buildSamurai,samuraiStep,SAMURAI_HOME} from './samurai.js';
import {EXT_FRONT,LOUNGE_ENTRY,BATH_ENTRY,GALLERY_ENTRY} from './extension-layout.js';
import {createQuality,contactShadow,shadowSignature} from './render-quality.js';
import {graphicsMode,selectWebGLContext,supportsCinematic} from './graphics.js';
import * as THREE from 'three';
import {finishedBox,finishedCylinder,legalBooks,batchBoxes,flutedPanels,finish} from './procedural.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {AGENTS} from './status.js';
import {companionRoute,JUSTUS_RECEPTION} from './follower.js';
import {planOccasionalRoam,canRoam,ROAM_CYCLE_SECONDS,ROAM_DESK_SECONDS} from './idle.js';
import {resolveRoomLight} from './lighting.js';
import {lookVector,walkingVector,dragLook} from './view.js';
import {RANGE_OFFSET,RANGE_ENTRY,OFFICE_ENTRY,RANGE_PORTAL,RANGE_RIGHT,RANGE_RIGHT_EDGE,ATLAS_LOCAL_SEAT,ATLAS_SEAT,ATLAS_ENTRY,FRONT_EDGE,roomAt} from './basement.js';
import {tokenPosition,tokenLit,moveToy,ribbonPoint} from './arcade.js';
import {displayManila} from './clock.js';
import {route as routeXY,blocked,partitions,doors,CEILING,doorsBlocked,advanceDoors,manualBlocked,routeStepClear} from './navigation.js';
const {BoxGeometry,MeshStandardMaterial,Mesh,Group,Vector3,Color}=THREE;
const materials=new Map();
function mat(color,roughness=.85){const k=color+roughness;if(!materials.has(k))materials.set(k,new MeshStandardMaterial({color,roughness}));return materials.get(k)}
function box(p,x,y,z,w,h,d,c){const m=new Mesh(new BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;p.add(m);return m}
function cyl(p,x,y,z,r1,r2,h,c,n=12){const m=new Mesh(new THREE.CylinderGeometry(r1,r2,h,n),mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;p.add(m);return m}
function sphere(p,x,y,z,r,c,s=1){const m=new Mesh(new THREE.SphereGeometry(r,12,8),mat(c));m.position.set(x,y,z);m.scale.y=s;m.castShadow=true;p.add(m);return m}
const wood='#69452c',dark='#3e2a20',cream='#ddc69c',brass='#c9a25d',green='#355b4b';
function group(p,x=0,y=0,z=0){const g=new Group();g.position.set(x,y,z);p.add(g);return g}
function lamp(p,x,y,z){cyl(p,x,y+.02,z,.135,.135,.04,brass);cyl(p,x,y+.18,z,.026,.026,.31,brass);cyl(p,x,y+.38,z,.09,.19,.19,'#f0d6a4',10)}
function bookshelf(p,x,z,w=2.1){
 finishedBox(p,x,1.18,z,w,2.35,.38,'#493127','walnut',.018);
 for(let j=0;j<5;j++){finishedBox(p,x,.18+j*.45,z+.05,w-.15,.08,.52,'#795235','walnut',.018);legalBooks(p,x,.22+j*.45,z+.17,w-.21,Math.round(x*100)+j*971+233);}
 finishedBox(p,x,2.41,z,w+.16,.10,.53,'#755239','walnut',.025);
 for(const side of [-1,1]){finishedBox(p,x+side*(w/2-.05),1.2,z+.04,.10,2.35,.48,'#65452f','walnut',.018);box(p,x+side*(w/2-.05),1.2,z+.291,.022,2.30,.016,brass);}
 box(p,x,.075,z+.195,w-.04,.045,.032,brass);
}
function laptop(p,x,y,z,yaw=0,scale=1){const g=group(p,x,y,z);g.rotation.y=yaw;g.scale.setScalar(scale);
 box(g,0,.026,0,.69,.055,.47,'#353b3d');box(g,0,.058,.08,.60,.016,.29,'#6a7271');const keys=[];for(let row=0;row<4;row++)for(let col=0;col<9;col++)keys.push({pos:[-.25+col*.062,.069,.005+row*.044],size:[.048,.006,.032]});batchBoxes(g,keys,{color:'#c2c5bd'});box(g,0,.068,.178,.22,.008,.08,'#909997');
 const hinge=group(g,0,.06,-.215);hinge.rotation.x=-.18;box(hinge,0,.21,0,.69,.42,.049,'#313a3b');box(hinge,0,.21,.028,.615,.35,.012,'#264744');for(let i=0;i<4;i++)box(hinge,-.15+(i%2)*.025,.32-i*.065,.036,.29+(i%2)*.13,.025,.006,i%2?'#91ac92':'#e3ce9f');
}
function chair(p,x,z,color,yaw=0){const c=group(p,x,0,z);c.rotation.y=yaw;
 // Padded executive leather chair, polished pedestal and five-point rolling base.
 const leather='#283039',trim='#444952';cyl(c,0,.24,0,.062,.077,.32,'#a7a7a0');cyl(c,0,.09,0,.13,.13,.10,'#33383d');
 for(let i=0;i<5;i++){const spoke=group(c);spoke.rotation.y=i*Math.PI*2/5;box(spoke,0,.09,.18,.062,.055,.35,'#a9aaa5');cyl(spoke,0,.065,.35,.052,.052,.065,'#24292d',10)}
 finishedBox(c,0,.46,0,.66,.13,.61,leather,'leather',.055);finishedBox(c,0,.535,-.025,.59,.075,.54,trim,'leather',.035);
 const back=group(c,0,.59,.29);back.rotation.x=-.09;finishedBox(back,0,.36,0,.64,.76,.14,leather,'leather',.065);finishedBox(back,0,.79,.01,.53,.15,.16,leather,'leather',.06);finishedBox(back,0,.37,-.092,.52,.59,.07,trim,'leather',.033);
 for(const y of [.18,.40,.62])box(back,0,y,-.134,.46,.014,.012,'#677078');
 for(const side of [-.36,.36]){box(c,side,.62,0,.056,.24,.06,'#b0aca2');finishedBox(c,side,.76,-.03,.11,.073,.43,leather,'leather',.034)}
 // Restrained team-color piping is still visible on the seat.
 box(c,0,.49,-.308,.50,.027,.022,color);return c
}
function sign(p,text,x,y,z,w=1.6,h=.25,angle=0){const cn=document.createElement('canvas');cn.width=768;cn.height=160;const ctx=cn.getContext('2d');ctx.fillStyle='#392a21';ctx.fillRect(0,0,768,160);ctx.strokeStyle='#c9a25d';ctx.lineWidth=7;ctx.strokeRect(12,12,744,136);ctx.fillStyle='#f1d5a1';ctx.font='bold 52px Georgia';ctx.textAlign='center';ctx.fillText(text,384,99);const tex=new THREE.CanvasTexture(cn);tex.colorSpace=THREE.SRGBColorSpace;const m=new Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.y=angle;p.add(m);return m}
function partnerDesk(p){const g=group(p,0,0,-3.85);g.rotation.y=Math.PI;const wide=2.78;
 finishedBox(g,0,.86,0,wide,.14,.95,'#795039','walnut',.055);box(g,0,.95,-.45,wide-.10,.05,.042,brass);finishedBox(g,0,.49,-.43,wide-.18,.62,.085,'#694522','walnut',.026);finishedBox(g,0,.49,-.482,wide-.40,.46,.025,'#4c3022','walnut',.011);flutedPanels(g,0,.49,-.506,wide-.47,.36,19,'#5e402d');
 for(const X of [-.95,.95]){box(g,X,.44,-.02,.58,.75,.64,dark);for(let i=0;i<3;i++){box(g,X,.24+i*.21,.31,.48,.18,.035,'#65422e');box(g,X,.24+i*.21,.335,.12,.035,.025,brass)}}laptop(g,-.22,.94,-.09,0,1.07);lamp(g,1.12,.94,-.22);box(g,-1.05,.97,-.02,.34,.06,.25,'#b28e53');box(g,-1.05,1.043,-.02,.31,.07,.22,'#7a3e3e');sign(g,'ATTY. KEITH',0,.72,-.493,1.20,.18,Math.PI);chair(g,0,.78,'#233a50',0);
 return {seat:new Vector3(0,0,-4.63),exit:new Vector3(1.92,0,-4.63),yaw:Math.PI};
}
function boardroom(p){const g=group(p,-4,0,-1.05);g.rotation.y=Math.PI/2;
 // Four specialists around a single long walnut conference table.
 finishedBox(g,0,.84,0,4.85,.17,1.54,'#805738','walnut',.072);box(g,0,.744,0,4.60,.06,1.32,'#392a22');box(g,0,.936,0,4.55,.018,.075,brass);
 for(const X of [-1.72,1.72]){box(g,X,.36,0,.26,.70,1.02,'#302b27');box(g,X,.08,0,.61,.16,1.13,'#302b27')}
 const stations=[
 {id:'iris',x:-1.28,z:-1.33,yaw:Math.PI},{id:'themis',x:1.28,z:-1.33,yaw:Math.PI},
 {id:'chronos',x:-1.28,z:1.33,yaw:0},{id:'athena',x:1.28,z:1.33,yaw:0}];
 const result={};const world=(x,z)=>new Vector3(-4+z,0,-1.05-x);
 for(const s of stations){const a=AGENTS.find(v=>v.id===s.id);chair(g,s.x,s.z,a.color,s.yaw);laptop(g,s.x,.94,Math.sign(s.z)*.43,s.yaw,.90);box(g,s.x+.48,.955,Math.sign(s.z)*.48,.21,.025,.24,'#ede4d3');result[s.id]={seat:world(s.x,s.z),exit:world(s.x,Math.sign(s.z)*1.91),yaw:s.yaw+Math.PI/2}}
 return result;
}
function lexDesk(p){const g=group(p,4.35,0,-1.8);g.rotation.y=Math.PI;
 finishedBox(g,0,.86,0,2.15,.14,.92,'#795039','walnut',.052);box(g,0,.94,-.43,2.04,.035,.045,brass);box(g,0,.46,-.41,2.06,.67,.1,'#45372e');
 for(const x of [-.76,.76]){box(g,x,.42,0,.35,.76,.69,'#292d2c');box(g,x,.45,.36,.23,.03,.04,brass)}
 laptop(g,-.26,.94,-.05,0,1.05);lamp(g,.78,.94,-.25);box(g,-.82,.97,.14,.30,.05,.22,'#d4caaf');sign(g,'LEX  •  MANAGER',0,.69,-.475,1.52,.20,Math.PI);
 chair(g,0,.83,'#9e753d');return {seat:new Vector3(4.35,0,-2.63),exit:new Vector3(5.95,0,-2.63),yaw:Math.PI};
}
function coffee(p){const g=group(p,5.07,0,3.72);
 // Stone-topped espresso bar, ribbed walnut doors, undermount sink and stools.
 finishedBox(g,0,.48,0,2.52,.96,.79,'#63452f','walnut',.028);finishedBox(g,0,1.01,0,2.65,.12,.92,'#e6e0d4','stone',.045);
 flutedPanels(g,0,.47,-.414,2.43,.78,23);
 box(g,-.60,1.34,-.04,.84,.55,.55,'#242f33');box(g,-.60,1.47,.278,.63,.18,.04,'#c9c4b9');box(g,-.60,1.15,.36,.55,.07,.32,'#a6aaa4');cyl(g,-.60,1.24,.36,.075,.065,.14,'#ede7da');for(const x of [-.81,-.61,-.41])box(g,x,1.49,.306,.045,.045,.018,'#263035');
 for(let i=0;i<3;i++){cyl(g,.15+i*.22,1.13,-.13,.075,.065,.13,'#f0ece2');box(g,.23+i*.22,1.15,-.13,.045,.065,.04,'#ecdfcb')}
 box(g,.93,1.083,.06,.46,.024,.43,'#889599');box(g,.93,1.10,.06,.34,.023,.28,'#4d6269');cyl(g,1.05,1.23,.29,.025,.025,.23,'#c4bab0');box(g,1.05,1.35,.17,.045,.045,.28,'#c4bab0');
 box(g,0,.62,.38,2.44,.06,.04,brass);sign(g,'COFFEE  /  PANTRY',0,.71,.455,1.68,.22);
 for(const x of [-.65,.4]){cyl(g,x,.30,1.09,.19,.15,.55,'#343a3c');cyl(g,x,.60,1.09,.28,.28,.10,'#685044');cyl(g,x,.18,1.09,.18,.18,.045,brass)}

}
function reception(p){const g=group(p,-4.78,0,2.85);
 // Compact concierge station with a smaller executive task chair.
 finishedBox(g,0,.45,0,1.82,.90,.70,'#755238','walnut',.05);finishedBox(g,0,.95,0,1.96,.10,.78,'#e5e0d6','stone',.045);
 box(g,0,.52,.365,1.80,.68,.075,'#343e42');flutedPanels(g,0,.51,.413,1.67,.61,17);
 box(g,0,.17,.417,1.78,.043,.026,brass);box(g,0,.69,.45,1.48,.25,.045,'#332e29');sign(g,'RECEPTION',0,.69,.478,1.44,.23);
 laptop(g,-.40,1.004,0,Math.PI,.68);box(g,.49,1.035,.15,.34,.055,.23,'#bab5a7');box(g,.50,1.07,.15,.29,.022,.20,'#f3f0e9');
 chair(g,0,-.72,'#555b5d',Math.PI).scale.setScalar(.78);
}
function waitingArea(p){const g=group(p,-4.78,0,4.75);
 // Elegant cream upholstered armchairs on brass legs with an accent cushion.
 for(const x of [-1.05,1.05]){const c=group(g,x,0,0);c.rotation.y=x<0?-Math.PI/2:Math.PI/2;
 for(const X of [-.28,.28])for(const Z of [-.25,.25]){const leg=box(c,X,.17,Z,.061,.30,.061,'#a88b50');leg.rotation.z=X*.27}
 finishedBox(c,0,.36,0,.79,.23,.75,'#d2c5ad','leather',.085);finishedBox(c,0,.53,-.03,.69,.17,.59,'#efe4d0','leather',.078);
 const back=group(c,0,.57,.30);back.rotation.x=-.11;finishedBox(back,0,.34,0,.80,.69,.18,'#cbb89a','leather',.08);finishedBox(back,0,.35,-.105,.64,.57,.10,'#ede0c9','leather',.046);finishedBox(back,0,.15,-.174,.40,.27,.08,'#536b63','leather',.037);
 for(const q of [-.38,.38]){finishedBox(c,q,.66,.015,.115,.34,.65,'#d8c9ae','leather',.053);finishedBox(c,q,.84,.015,.13,.08,.62,'#f0e3cb','leather',.037)}
 box(c,0,.35,-.384,.67,.022,.024,brass)}
 cyl(g,0,.20,0,.06,.18,.36,'#aa925e');cyl(g,0,.43,0,.35,.35,.10,'#e8e2d5',20);box(g,-.06,.50,.04,.30,.035,.21,'#6e5142');
}
function executiveCarpet(p){
 // Wall-to-wall burgundy carpet bounded by the managing partner's glass office.
 const g=group(p,.35,0,-2.90),w=4.02,d=4.96;
 finishedBox(g,0,.027,0,w,.032,d,'#521626','carpet',.012);
 for(const z of [-2.34,2.34]){box(g,0,.047,z,w-.16,.009,.070,'#b58b42');box(g,0,.048,z-Math.sign(z)*.11,w-.38,.008,.026,'#d8b765')}
 for(const x of [-1.87,1.87]){box(g,x,.047,0,.070,.009,d-.21,'#b58b42');box(g,x-Math.sign(x)*.11,.048,0,.026,.008,d-.43,'#d8b765')}
 for(const x of [-1.70,1.70])for(const z of [-2.17,2.17]){const b=box(g,x,.05,z,.105,.008,.105,'#d8b765');b.rotation.y=Math.PI/4}
}
function logoTexture(){const c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d');x.clearRect(0,0,1024,256);x.fillStyle='#edcb8b';x.textAlign='center';x.font='bold 98px Georgia';x.fillText('ABALAW',512,118);x.font='bold 23px sans-serif';x.letterSpacing='4px';x.fillText('ARROZ BALBIN & ASSOCIATES',512,174);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function marbleTexture(){const c=document.createElement('canvas');c.width=c.height=1536;const ctx=c.getContext('2d');
 let seed=137;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 const tileW=c.width/10,tileH=c.height/8;
 for(let j=0;j<8;j++)for(let i=0;i<10;i++){const x=i*tileW,y=j*tileH;let v=59+Math.floor(rand()*17);ctx.fillStyle='rgb('+v+','+(v+5)+','+(v+8)+')';ctx.fillRect(x,y,tileW,tileH);ctx.save();ctx.beginPath();ctx.rect(x,y,tileW,tileH);ctx.clip();
 for(let q=0;q<3;q++){const yy=y+rand()*tileH;ctx.beginPath();ctx.moveTo(x-20,yy);ctx.bezierCurveTo(x+tileW*.25,yy-25+rand()*42,x+tileW*.65,yy+20+rand()*25,x+tileW+20,yy-32+rand()*63);ctx.strokeStyle=q===0?'rgba(202,213,214,.24)':'rgba(154,167,171,.13)';ctx.lineWidth=q===0?1.4:3.7;ctx.stroke()}ctx.restore();ctx.strokeStyle='#343b40';ctx.lineWidth=2.1;ctx.strokeRect(x,y,tileW,tileH)}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;
}
function mountainTexture(mode='day'){
 const c=document.createElement('canvas');c.width=2048;c.height=640;const ctx=c.getContext('2d');const night=mode==='night',eve=mode==='evening';
 let seed=412;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 const sky=ctx.createLinearGradient(0,0,0,640);sky.addColorStop(0,night?'#182b48':eve?'#8193b1':'#83c3df');sky.addColorStop(.72,night?'#4b637e':eve?'#f4c99c':'#e5f2e3');sky.addColorStop(1,night?'#4b637e':'#cce3d6');ctx.fillStyle=sky;ctx.fillRect(0,0,2048,640);
 if(!night){for(let i=0;i<9;i++){const x=rand()*2048,y=20+rand()*130;ctx.fillStyle='rgba(255,255,255,.31)';ctx.beginPath();ctx.ellipse(x,y,80+rand()*105,8+rand()*10,0,0,Math.PI*2);ctx.fill()}}
 else {ctx.fillStyle='#d6e8f3';for(let i=0;i<32;i++){const x=rand()*2048,y=rand()*150;ctx.fillRect(x,y,1.6,1.6)}}
 const palettes=night?[['#485f79','#637183'],['#354e62','#425d66'],['#2b494b','#375c55'],['#213d39','#335447'],['#162f2f','#25463e']]:eve?[['#8c9e9b','#b5b9a4'],['#72908b','#8da598'],['#537c65','#8ca881'],['#38684e','#6c9363'],['#2a5842','#548756']]:[['#97b9b2','#c1d5bf'],['#789f9b','#a9c5af'],['#568d71','#90b994'],['#39795c','#6d9e64'],['#245b42','#4d8958']];
 for(let layer=0;layer<5;layer++){
   const ridge=[];const base=192+layer*83;const amp=42+layer*9;const phase=layer*1.94;
   for(let i=-1;i<=129;i++){let x=i*16;let y=base+amp*(.78*Math.sin(x/(205-layer*15)+phase)+.42*Math.sin(x/(105-layer*7)+phase*2)+.24*Math.cos(x/53+phase*1.5));ridge.push([x,y])}
   ctx.beginPath();ctx.moveTo(-16,640);for(const [x,y] of ridge)ctx.lineTo(x,y);ctx.lineTo(2064,640);ctx.closePath();
   const g=ctx.createLinearGradient(0,base-amp,0,640);g.addColorStop(0,palettes[layer][1]);g.addColorStop(1,palettes[layer][0]);ctx.fillStyle=g;ctx.fill();
   if(layer>=2){ctx.save();ctx.clip();for(let i=0;i<1800;i++){const x=rand()*2048,y=base-amp+rand()*(640-base+amp);ctx.fillStyle=rand()>.50?(night?'rgba(114,147,122,.10)':'rgba(204,223,145,.10)'):(night?'rgba(0,15,18,.14)':'rgba(24,69,37,.13)');ctx.beginPath();ctx.ellipse(x,y,2+rand()*6,1.5+rand()*3,0,0,Math.PI*2);ctx.fill()}ctx.restore()}
   if(layer===4){ctx.save();ctx.beginPath();ctx.moveTo(-16,640);for(const [x,y] of ridge)ctx.lineTo(x,y);ctx.lineTo(2064,640);ctx.closePath();ctx.clip();for(let i=0;i<1150;i++){const x=rand()*2048,y=base-amp+rand()*(640-base+amp);ctx.strokeStyle=night?'rgba(121,159,121,.09)':'rgba(181,208,130,.16)';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(rand()-.5)*4,y-2-rand()*5);ctx.stroke()}ctx.restore()}
   if(layer>=3){for(let i=0;i<205;i++){const x=i*10+rand()*7;const y=ridge[Math.max(0,Math.min(ridge.length-1,Math.round(x/16)+1))][1];const h=7+rand()*(layer===4?22:12);ctx.fillStyle=palettes[layer][0];ctx.beginPath();ctx.moveTo(x-h*.24,y+5);ctx.lineTo(x,y-h);ctx.lineTo(x+h*.24,y+5);ctx.closePath();ctx.fill()}}
 }
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
function digitalClock(p){const g=group(p,-6.81,2.68,3.65);g.rotation.y=Math.PI/2;box(g,0,0,0,1.58,.49,.105,'#24282b');
 const canvas=document.createElement('canvas');canvas.width=640;canvas.height=200;const ctx=canvas.getContext('2d');const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
 const panel=new Mesh(new THREE.PlaneGeometry(1.48,.43),new THREE.MeshBasicMaterial({map:texture}));panel.position.z=.059;g.add(panel);let previous='';
 return ()=>{const value=displayManila();if(value===previous)return;previous=value;ctx.fillStyle='#161d20';ctx.fillRect(0,0,640,200);ctx.strokeStyle='#a99561';ctx.lineWidth=4;ctx.strokeRect(7,7,626,186);ctx.textAlign='center';ctx.font='bold 72px monospace';ctx.fillStyle='#f4d984';ctx.fillText(value,320,104);ctx.font='bold 27px sans-serif';ctx.fillStyle='#b8cac2';ctx.fillText('PHILIPPINE TIME',320,158);texture.needsUpdate=true}
}
function panoramicWindow(p,x,z,w,angle,texture){const g=group(p,x,0,z);g.rotation.y=angle;
 const pane=new Mesh(new THREE.PlaneGeometry(w,3.03),new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide}));pane.position.set(0,1.91,0);g.add(pane);
 box(g,0,.14,.065,w,.24,.10,'#2f3a3e');return pane;
}
const glassMat=new THREE.MeshPhysicalMaterial({color:'#c6e6e9',transparent:true,opacity:.038,roughness:.17,metalness:0,side:THREE.DoubleSide,depthWrite:false,envMapIntensity:.10,specularIntensity:.16});
function pane(p,w,h,y0=0,marking=true){
 const mesh=new Mesh(new THREE.BoxGeometry(Math.max(.015,w-.018),Math.max(.015,h-.025),.022),glassMat);mesh.position.y=y0+h/2;mesh.renderOrder=5;p.add(mesh);
 // A subtle frosted band makes the otherwise frameless partition perceptible.
 if(marking){const mark=new Mesh(new THREE.PlaneGeometry(Math.max(.02,w-.025),.026),new THREE.MeshBasicMaterial({color:'#dcece6',transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));mark.position.set(0,y0+.95,.014);mark.renderOrder=6;p.add(mark)}
}
function glassRooms(p,privacyShell){
 // Continuous ceiling-height fixed glazing, with restrained mullions and no opaque ceiling to obstruct the isometric view.
 for(const r of partitions){const dx=r.x2-r.x1,dz=r.z2-r.z1,w=Math.hypot(dx,dz);const x=(r.x1+r.x2)/2,z=(r.z1+r.z2)/2,angle=-Math.atan2(dz,dx);
  const g=group(p,x,0,z);g.rotation.y=angle;
  if(r.privacy){finishedBox(g,0,.26,0,w,.52,.095,'#bcad96','plaster',.012);const high=group(privacyShell,x,0,z);high.rotation.y=angle;finishedBox(high,0,(.52+r.h)/2,0,w,r.h-.52,.095,'#cfc1ae','plaster',.012)}
  else {pane(g,w,r.h)}
 }
 const sliders=doors.map(d=>{
  const g=group(p,d.x,0,d.z);g.rotation.y=d.axis==='z'?-Math.PI/2:0;
  // Fixed glass transom reaches the ceiling; each door has independent moving leaves and a presence sensor.
  pane(g,d.halfWidth*2,CEILING-d.height,d.height,false);
  // Frameless sliding leaves, with concealed rail and compact sensor.
  const leaves=[group(g,-d.halfWidth/2,0,.042),group(g,d.halfWidth/2,0,.042)];
  leaves.forEach((l,i)=>{
    if(d.decorativeMetal){box(l,0,d.height/2,0,d.halfWidth-.035,d.height-.04,.12,'#384246');box(l,0,d.height/2,.067,d.halfWidth-.18,d.height-.29,.024,'#566164');for(let j=0;j<3;j++)box(l,0,.61+j*.48,.084,d.halfWidth-.20,.055,.022,'#b29d6e');box(l,0,1.12,-.067,d.halfWidth-.16,.40,.028,'#4e5a5d')}
    else if(d.privacy){finishedBox(l,0,d.height/2,0,d.halfWidth-.02,d.height-.02,.035,'#c7bba8','plaster',.012);box(l,i===0?d.halfWidth*.34:-d.halfWidth*.34,1.09,.035,.038,.25,.04,'#a79a76')}
    else {pane(l,d.halfWidth,d.height);box(l,i===0?d.halfWidth*.36:-d.halfWidth*.36,1.09,.045,.027,.25,.035,'#b39d71')}
  });
  // Small wayfinding plaque is fixed to the transom, not the moving door.
  if(d.label){const w=Math.min(1.62,d.halfWidth*1.88);sign(g,d.label,0,d.height+.30,.044,w,.20,0).material.side=THREE.FrontSide;sign(g,d.label,0,d.height+.30,-.044,w,.20,Math.PI).material.side=THREE.FrontSide}
  const indicator=box(g,0,d.height+.13,.07,.18,.042,.035,'#d5b273');const closedMat=mat('#d5b273'),openMat=mat('#77c78c');
  return value=>{leaves[0].position.x=-d.halfWidth/2-d.halfWidth*value;leaves[1].position.x=d.halfWidth/2+d.halfWidth*value;indicator.material=value>.95?openMat:closedMat}
 });
 return values=>sliders.forEach((set,i)=>set(values[i]??0));
}
function officeLibrary(p){
 bookshelf(p,3.79,-5.00,1.42);bookshelf(p,5.33,-5.00,1.42);
 const g=group(p,4.56,2.92,-5.24);
 box(g,0,0,0,2.82,.66,.105,'#3d3027');box(g,0,0,.062,2.69,.55,.022,'#4a524c');
 for(const y of [-.30,.30])box(g,0,y,.077,2.77,.036,.035,brass);for(const x of [-1.38,1.38])box(g,x,0,.077,.036,.59,.035,brass);
 // A stylized, wholly nonfunctional rifle-shaped wall-art plaque; no mechanism or functional parts.
 const c=document.createElement('canvas');c.width=1024;c.height=216;const ctx=c.getContext('2d');ctx.clearRect(0,0,1024,216);ctx.fillStyle='#bba474';
 ctx.beginPath();ctx.moveTo(110,130);ctx.lineTo(110,68);ctx.lineTo(325,86);ctx.lineTo(445,86);ctx.lineTo(445,76);ctx.lineTo(732,76);ctx.lineTo(732,86);ctx.lineTo(920,86);ctx.lineTo(920,101);ctx.lineTo(714,101);ctx.lineTo(685,111);ctx.lineTo(460,111);ctx.lineTo(433,125);ctx.lineTo(390,125);ctx.lineTo(371,151);ctx.lineTo(343,151);ctx.lineTo(343,120);ctx.lineTo(285,120);ctx.lineTo(110,130);ctx.closePath();ctx.fill();
 ctx.fillStyle='#e3d6b5';ctx.textAlign='center';ctx.font='20px sans-serif';ctx.fillText('DECORATIVE DISPLAY',512,192);
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const picture=new Mesh(new THREE.PlaneGeometry(2.58,.50),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));picture.position.z=.089;g.add(picture);
}
function boardroomDisplay(p){
 const g=group(p,-4.35,2.18,-5.29);box(g,0,0,0,2.66,1.58,.12,'#433d36');box(g,0,0,.078,2.48,1.39,.08,'#22282c');
 const c=document.createElement('canvas');c.width=960;c.height=540;const ctx=c.getContext('2d');const bg=ctx.createLinearGradient(0,0,960,540);bg.addColorStop(0,'#193b3d');bg.addColorStop(1,'#12292f');ctx.fillStyle=bg;ctx.fillRect(0,0,960,540);ctx.fillStyle='#e4c992';ctx.font='bold 54px Georgia';ctx.fillText('ABALAW',70,105);ctx.fillStyle='#d5e8e4';ctx.font='28px sans-serif';ctx.fillText('BOARDROOM  /  TEAM BRIEFING',70,162);ctx.strokeStyle='#87b3ac';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(70,192);ctx.lineTo(890,192);ctx.stroke();
 for(let i=0;i<4;i++){ctx.fillStyle=i%2?'#547f77':'#779b90';ctx.fillRect(70,230+i*62,280+(i%3)*115,21);ctx.fillStyle='#cfdfda';ctx.fillRect(590,230+i*62,240-i*28,14)}ctx.fillStyle='#c8b480';ctx.font='24px sans-serif';ctx.fillText('VIRTUAL CONFERENCE DISPLAY',70,500);
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const display=new Mesh(new THREE.PlaneGeometry(2.32,1.26),new THREE.MeshBasicMaterial({map:tex}));display.position.z=.123;g.add(display);box(g,0,-.69,.13,.045,.025,.02,'#8bc6a5')
}
function commonArea(p){
 const g=group(p,.35,0,3.55);
 // Round woven charcoal-teal rug with concentric brass-toned border.
 cyl(g,0,.029,0,1.22,1.22,.025,'#8c764d',48);finishedCylinder(g,0,.045,0,1.155,.012,'#304e4c','carpet');
 const ring=new Mesh(new THREE.RingGeometry(1.01,1.045,48),new MeshStandardMaterial({color:'#b39a62',roughness:.92,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.053;g.add(ring);
 // Solid round walnut and stone pedestal table. Decorative abstract brass sculpture, no live plants.
 cyl(g,0,.105,0,.40,.45,.13,'#332b2a',36);cyl(g,0,.43,0,.22,.30,.58,'#6a5241',24);cyl(g,0,.72,0,.34,.28,.08,brass,36);
 cyl(g,0,.80,0,.67,.67,.14,'#322c2b',48);finishedCylinder(g,0,.88,0,.65,.055,'#dcd7ca','stone');
 cyl(g,0,.925,0,.30,.30,.045,'#4a5353',32);cyl(g,0,.967,0,.24,.24,.045,brass,32);
 for(const [scale,rotation,height] of [[.19,-.48,1.17],[.15,.47,1.25]]){
  const loop=new Mesh(new THREE.TorusGeometry(scale,.028,8,28),mat('#bd9a53',.28));loop.position.set(0,height,0);loop.rotation.set(.16,rotation,.25);loop.castShadow=true;g.add(loop)
 }
 sphere(g,0,1.02,0,.069,'#e6dfcc');cyl(g,.38,.93,.13,.073,.069,.11,'#ded5c0',14);cyl(g,-.36,.93,.17,.072,.067,.11,'#e1d8c5',14);
}
function buildRoom(p){
 box(p,0,-.30,0,14.2,.55,11.3,'#32393b');
 const marble=new Mesh(new THREE.PlaneGeometry(14.04,11.13),finish('stone','#ffffff').clone());marble.material.map=marbleTexture();marble.rotation.x=-Math.PI/2;marble.position.y=.01;marble.receiveShadow=true;p.add(marble);
 // Brass perimeter inlay and paneled central brand wall.
 for(const z of [-5.36,5.36])box(p,0,.019,z,13.75,.019,.037,'#b29767');for(const x of [-6.85,6.85])box(p,x,.019,0,.037,.019,10.72,'#b29767');
 const textures={day:mountainTexture('day'),evening:mountainTexture('evening'),night:mountainTexture('night')},panes=[];
 panes.push(panoramicWindow(p,-4.39,-5.53,5.28,0,textures.day),panoramicWindow(p,4.39,-5.53,5.28,0,textures.day));
 panes.push(panoramicWindow(p,-7.02,-1.43,8.2,Math.PI/2,textures.day));
 // The first-person-only shell completes the transparent isometric cutaway, so a walk-through feels enclosed.
 const viewShell=group(p);viewShell.visible=false;
 // Continuous exterior glazing encloses the two rooms.
 const ceiling=box(viewShell,0,3.58,0,14.02,.12,11.06,'#d9d7ce');ceiling.castShadow=false;ceiling.receiveShadow=false;
 for(const x of [-4.5,.35,4.45])for(const z of [-3,2.1]){const light=new Mesh(new BoxGeometry(1.86,.025,.24),new THREE.MeshBasicMaterial({color:'#fff1d9'}));light.position.set(x,3.502,z);light.userData.roomFixture=true;viewShell.add(light)}

 box(p,0,1.78,-5.52,3.55,3.55,.20,'#3b3f40');
 flutedPanels(p,0,1.78,-5.375,3.44,3.45,29,'#775b41');
 for(const x of [-1.69,1.69])box(p,x,1.76,-5.33,.035,3.38,.025,brass);
 finishedBox(p,0,2.61,-5.31,3.12,1.22,.10,'#353a3c','stone',.038);const logo=new Mesh(new THREE.PlaneGeometry(2.96,.78),new THREE.MeshBasicMaterial({map:logoTexture(),transparent:true}));logo.position.set(0,2.69,-5.245);p.add(logo);box(p,0,1.99,-5.24,2.48,.035,.03,brass);
 // Entrance wall, brushed bronze door, and a low executive credenza.
 box(p,-7.02,1.76,2.8275,.19,3.52,.305,'#b9b8af');box(p,-7.02,1.76,5.0325,.19,3.52,1.145,'#b9b8af');
 officeLibrary(p);boardroomDisplay(p);
 // Digital clock uses the same live Philippine time as the header.
 const clock=digitalClock(p);executiveCarpet(p);waitingArea(p);coffee(p);reception(p);commonArea(p);
 const extension=buildExtension(p,{box,cyl,sphere,group,sign,marbleTexture,lamp,panoramicWindow,skyTexture:textures.day});panes.push(...extension.panorama);const result=boardroom(p);result.lex=lexDesk(p);result.keith=partnerDesk(p);result.clock=clock;result.setDoor=glassRooms(p,viewShell);result.setViewShell=v=>{viewShell.visible=v;extension.setShell(v)};result.media=extension;
 // Baked contact occlusion below large furniture and a subtle moving contact shadow per avatar.
 for(const [x,z,w,d] of [[0,-3.85,2.95,1.25],[-4,-1.05,1.9,5.1],[4.35,-1.8,2.3,1.1],[-4.78,2.85,2,.95],[.35,3.55,1.5,1.5],[4.33,10.03,3.3,1.2],[4.29,8.21,2.8,1.05],[-5.59,6.17,1.9,.95],[-3.56,10.35,1.12,2.0],[-5.93,13.87,1.05,3.4],[5.93,13.87,1.05,3.4],[0,14.0,6.0,1.4]])contactShadow(p,w,d,x,z,.29);
result.setSky=mode=>{for(const pane of panes){pane.material.map=textures[mode]||textures.day;pane.material.needsUpdate=true}};return result;
}
function createChessSet(p,x,y,z){
 const base=group(p,x,y,z),tiles={},figures=group(base),picks=[];
 const ivory='#f0e6c8',ebony='#282f30',gold='#b6a071';
 box(base,0,-.034,0,.87,.078,.87,'#533e2c');box(base,0,.009,0,.81,.018,.81,gold);
 for(let r=0;r<8;r++)for(let c=0;c<8;c++){const square='abcdefgh'[c]+(8-r);const tile=new Mesh(new BoxGeometry(.096,.015,.096),new MeshStandardMaterial({color:(r+c)%2?'#56645c':'#dbd6b9',roughness:.73}));tile.position.set((c-3.5)*.097,.023,(r-3.5)*.097);tile.receiveShadow=true;tile.userData.chessSquare=square;base.add(tile);tiles[square]=tile;picks.push(tile)}
 function piece(info,square,r,c){
  const color=info.color==='w'?ivory:ebony,other=info.color==='w'?'#a98b51':'#6e7a76';const g=group(figures,(c-3.5)*.097,.034,(r-3.5)*.097);
  cyl(g,0,.012,0,.035,.039,.024,color,12);cyl(g,0,.035,0,.024,.03,.022,other,12);
  const heights={p:.06,r:.09,n:.10,b:.12,q:.14,k:.16};const h=heights[info.type];
  cyl(g,0,.045+h/2,0,info.type==='r'?.026:.019,.029,h,color,12);
  if(info.type==='p')sphere(g,0,.045+h+.018,0,.022,color);
  if(info.type==='r'){cyl(g,0,.045+h,0,.033,.03,.025,color,10);for(let k=0;k<4;k++){const a=k*Math.PI/2;box(g,Math.cos(a)*.023,.045+h+.020,Math.sin(a)*.023,.018,.023,.018,color)}}
  if(info.type==='n'){const n=box(g,0,.045+h,.001,.04,.062,.038,color);n.rotation.x=-.24;box(g,0,.045+h+.02,-.024,.045,.035,.04,color);box(g,0,.045+h+.047,.012,.012,.018,.019,other)}
  if(info.type==='b'){sphere(g,0,.045+h+.017,0,.024,color,1.3);const slash=box(g,0,.045+h+.025,-.025,.009,.030,.008,other);slash.rotation.z=-.45}
  if(info.type==='q'){cyl(g,0,.045+h,0,.033,.022,.025,color,12);for(let k=0;k<5;k++){const a=k*Math.PI*2/5;sphere(g,Math.cos(a)*.023,.045+h+.023,Math.sin(a)*.023,.011,other)}sphere(g,0,.045+h+.03,0,.012,color)}
  if(info.type==='k'){cyl(g,0,.045+h-.008,0,.03,.021,.022,color,12);box(g,0,.045+h+.027,0,.012,.049,.012,other);box(g,0,.045+h+.036,0,.044,.012,.012,other)}
  g.traverse(o=>{if(o.isMesh){o.userData.chessSquare=square;picks.push(o)}});
 }
 function update(state){if(!state)return;for(const old of [...figures.children]){old.traverse(o=>{if(o.isMesh)o.geometry.dispose()});figures.remove(old)}picks.splice(64);for(const {square,r,c,piece:info} of state.squares){let col=(r+c)%2?'#56645c':'#dbd6b9';if(state.last.includes(square))col='#b09550';if(state.legal.includes(square))col='#77a27e';if(state.selected===square)col='#d2b15f';tiles[square].material.color.set(col);if(info)piece(info,square,r,c)}}
 return {update,picks};
}
function buildRangeWing(p){
 const charcoal='#20272d',wall='#222a31',br='#94846b',darkSteel='#151c22',slate='#253038';
 const extra=RANGE_RIGHT_EDGE-7.02,middle=extra/2;
 box(p,middle,-.30,0,14.2+extra,.52,11.3,'#12171c');box(p,middle,-.018,0,14.02+extra,.055,11.08,'#20272c');
 // Cutaway lower-level gallery: graphite floor, softly lit decorative walls and abstract target artwork.
 for(let x=-6;x<=11;x+=2){box(p,x,.018,0,.019,.009,10.98,'#10171c')}
 for(let z=-4.5;z<=4.5;z+=1.8)box(p,middle,.019,z,13.96+extra,.009,.019,'#10171c');
 box(p,middle,1.78,-5.53,14.1+extra,3.55,.18,wall);
 const wallSegments=[[-5.55,RANGE_PORTAL.z-RANGE_PORTAL.halfWidth],[RANGE_PORTAL.z+RANGE_PORTAL.halfWidth,5.55]];
 const upperWall=group(p);
 for(const [start,end] of wallSegments){const center=(start+end)/2,depth=end-start;box(p,-7.02,.60,center,.18,1.2,depth,wall);box(upperWall,-7.02,2.37,center,.18,2.33,depth,wall)}
 upperWall.visible=false;
 // The threshold is a purely decorative connector in the virtual scene.
 box(p,-7.02,.027,RANGE_PORTAL.z,.26,.035,RANGE_PORTAL.halfWidth*2,'#a28d60');
 box(p,0,.15,-5.36,13.82,.27,.11,charcoal);for(const x of [-5,0,5]){const accent=box(p,x,3.34,-5.34,2.65,.035,.07,'#c4d7dc');accent.material=new THREE.MeshBasicMaterial({color:'#aac4d0'})}for(let i=-6;i<=6;i++)box(p,i,1.50,-5.37,.075,2.75,.055,darkSteel);
 box(p,0,3.13,-5.34,5.0,.46,.07,charcoal);sign(p,'ABALAW  •  ARMORY',0,3.13,-5.29,4.86,.39);
 // Fictional exhibition props only; no live surveillance, weapons or vehicle controls.
 const centers=[-4.65,0,4.65];
 // Stylized room dividers: full-height clear panels above a low graphite base.
 // These partitions serve the virtual cutaway display, not a real protection system.
 const roomGlass=new MeshStandardMaterial({color:'#9cb9bd',transparent:true,opacity:.12,roughness:.18,depthWrite:false,side:THREE.DoubleSide});
 function divider(x1,z1,x2,z2,caption){
   const g=group(p,(x1+x2)/2,0,(z1+z2)/2);const length=Math.hypot(x2-x1,z2-z1);g.rotation.y=Math.atan2(z1-z2,x2-x1);
   box(g,0,.36,0,length,.72,.12,'#343e43');box(g,0,.76,0,length,.09,.15,'#9aa6a5');
   const pane=new Mesh(new BoxGeometry(length,2.68,.035),roomGlass);pane.position.y=2.09;g.add(pane);
   for(const x of [-length/2+.03,length/2-.03])box(g,x,1.75,0,.055,3.50,.10,'#677478');
   box(g,0,3.46,0,length,.07,.10,'#677478');if(caption)sign(g,caption,0,.51,.075,Math.min(2.4,length-.18),.20);
 }
 // A single display gallery screened from the other exhibits.
 divider(-3.18,-5.36,-3.18,-.28,'RANGE GALLERY');
 // The command room has an independent automatic virtual glass entrance.
 divider(-.55,-5.36,-.55,-1.72);
 divider(-.55,-1.72,1.18,-1.72);
 divider(3.10,-1.72,8.42,-1.72,'COMMAND CENTER');
 divider(10.28,-1.72,11.68,-1.72);
 divider(11.68,-1.72,11.68,-5.36);
 box(p,9.35,.024,-1.72,1.86,.018,.17,'#b79b65');
 box(p,2.15,.024,-1.72,1.92,.018,.17,'#b79b65');

 box(p,3.05,.027,-3.41,6.85,.018,3.16,'#273337');
 for(const x of [1.02,2.60,4.18])chair(p,x,-3.27,'#bfa66e');
 // Reading lounge: warm dark upholstery and brass-trimmed coffee table.
 const lounge=group(p,-5.03,0,4.58);box(lounge,0,.022,-.59,2.9,.023,2.12,'#45473f');
 box(lounge,0,.34,0,2.20,.35,.78,'#242b31');box(lounge,0,.75,.36,2.2,.67,.18,'#2b333a');
 for(const x of [-.69,0,.69]){box(lounge,x,.55,-.04,.63,.15,.61,'#526067');box(lounge,x,.82,.24,.63,.44,.11,'#414e56')}
 for(const x of [-1.03,1.03]){box(lounge,x,.66,0,.18,.40,.81,'#2c353b');box(lounge,x,.88,0,.23,.07,.80,'#526067');box(lounge,x,.14,0,.09,.19,.55,'#b49a66')}
 const sideChair=group(p,-3.48,0,3.72);sideChair.rotation.y=Math.PI/2;
 box(sideChair,0,.37,0,.78,.37,.76,'#2b333a');box(sideChair,0,.57,0,.65,.16,.64,'#59666b');box(sideChair,0,.85,.33,.79,.61,.18,'#344047');
 for(const x of [-.39,.39])box(sideChair,x,.72,.02,.12,.33,.65,'#424e56');
 cyl(p,-4.65,.23,3.45,.082,.22,.42,'#b39a66');box(p,-4.65,.48,3.45,.96,.075,.96,'#202b31');const chessSet=createChessSet(p,-4.65,.54,3.45);
 sign(p,'CHESS LOUNGE',-5.03,.12,5.15,2.05,.22,Math.PI);

 const gallery=group(p,-4.65,0,-4.82);
 box(gallery,0,1.38,0,2.72,2.12,.16,'#232a2c');box(gallery,0,1.55,.10,2.52,1.50,.04,'#41555d');
 box(gallery,0,1.55,.134,2.30,.075,.018,'#a9b7b5');box(gallery,0,1.55,.145,.52,1.43,.015,'#4c7665');
 const token=group(gallery,0,1.55,.19);
 for(const [r,col] of [[.40,'#f8d18a'],[.31,'#46656c'],[.22,'#e6ddc9'],[.14,'#b35a48'],[.07,'#f9d888']]){
   const disc=new Mesh(new THREE.CircleGeometry(r,32),new THREE.MeshBasicMaterial({color:col}));disc.position.z=(1-r)*.008;token.add(disc)}
 const tokenRing=new Mesh(new THREE.TorusGeometry(.43,.035,8,28),new THREE.MeshBasicMaterial({color:'#e7bf6b'}));tokenRing.position.z=.025;token.add(tokenRing);
 const spark=new Mesh(new THREE.TorusGeometry(.54,.035,8,28),new THREE.MeshBasicMaterial({color:'#fff0a1',transparent:true,opacity:0,depthWrite:false}));spark.position.z=.07;token.add(spark);spark.visible=false;
 sign(gallery,'ARCADE  •  TIME THE GLOW',0,.50,.13,2.44,.24);
 const scoreCanvas=document.createElement('canvas');scoreCanvas.width=768;scoreCanvas.height=220;const scoreCtx=scoreCanvas.getContext('2d');const scoreTexture=new THREE.CanvasTexture(scoreCanvas);scoreTexture.colorSpace=THREE.SRGBColorSpace;
 const scoreBoard=new Mesh(new THREE.PlaneGeometry(2.48,.70),new THREE.MeshBasicMaterial({map:scoreTexture}));scoreBoard.position.set(0,2.78,.13);gallery.add(scoreBoard);
 function updateScore(match){const c=scoreCtx;c.fillStyle='#152e33';c.fillRect(0,0,768,220);c.strokeStyle='#d9b777';c.lineWidth=6;c.strokeRect(8,8,752,204);c.font='bold 30px Arial';c.textAlign='center';c.fillStyle='#e6c68c';c.fillText('ARCADE SCOREBOARD',384,43);for(let i=0;i<2;i++){const x=192+i*384;c.fillStyle=match.turn===i&&!match.finished?'#f6e1aa':'#b9c9c7';c.font='bold 34px Arial';c.fillText('PLAYER '+(i+1),x,90);c.font='bold 75px Arial';c.fillText(String(match.players[i].points).padStart(2,'0'),x,167)}c.font='20px Arial';c.fillText(match.finished?'MATCH COMPLETE':'TAKE TURNS  •  FIVE TRIES EACH',384,202);scoreTexture.needsUpdate=true}

 box(p,-4.65,.03,-2.33,2.6,.018,4.45,'#354747');
 box(p,-4.65,.042,-.11,2.56,.013,.045,br);
 // Reference-inspired steel cabinetry and fictional office-status display.
 const cabinet=group(p,-1.78,0,-4.93);
 box(cabinet,0,1.20,0,2.1,2.38,.65,'#20292f');box(cabinet,0,1.22,.34,2.02,2.25,.025,'#475c60');
 for(const y of [.26,.98,1.70]){box(cabinet,0,y,.39,1.95,.07,.57,'#9babae');for(const x of [-.62,0,.62]){
  box(cabinet,x,y+.21,.37,.49,.34,.35,y>.9?'#8b876c':'#394b41');box(cabinet,x,y+.23,.56,.18,.045,.02,'#b9c0b6');
 }}
 for(const x of [-1.04,0,1.04])box(cabinet,x,1.20,.67,.055,2.38,.045,'#bcc1bd');
 for(const y of [.08,2.34])box(cabinet,0,y,.67,2.09,.055,.045,'#bcc1bd');
 sign(cabinet,'PROP LOCKERS',0,2.58,.38,1.85,.26);
 const desk=group(p,2.60,0,-4.72);
 box(desk,0,.48,0,5.8,.96,.86,'#353c42');box(desk,0,.99,0,5.96,.13,.98,'#a5adae');
 for(let x=-2.4;x<=2.4;x+=.8)for(let i=0;i<3;i++){
   box(desk,x,.22+i*.24,.445,.71,.19,.045,'#59656b');box(desk,x,.22+i*.24,.48,.27,.025,.04,'#abb6b3');
 }
 const titles=['OFFICE MAP','AGENT STATUS','MANILA CLOCK'];
 for(let i=0;i<3;i++){const x=(i-1)*1.78;
   box(desk,x,1.56,.05,1.63,.88,.13,'#18262b');box(desk,x,1.56,.125,1.49,.74,.02,'#24484e');
   sign(desk,titles[i],x,1.91,.15,1.39,.15);
   for(let j=0;j<3;j++){box(desk,x-.41,1.70-j*.17,.153,.42,.065,.012,['#7eaf9c','#78adcc','#c7af76'][j]);box(desk,x+.22,1.70-j*.17,.154,.57,.065,.012,'#52717a')}
   box(desk,x,1.045,.33,.64,.045,.27,'#1d282d');
 }
 sign(desk,'COMMAND CENTER  •  DISPLAY ONLY',0,2.45,.08,4.9,.30);
 // Atlas's newsroom is part of the expanded command center. Displays are informational labels, not simulated live headlines.
 finishedBox(p,9.35,.035,-3.55,4.60,.022,3.40,'#263d40','carpet',.01);
 for(const z of [-5.19,-1.90])box(p,9.35,.057,z,4.54,.012,.035,'#b8a16b');
 finishedBox(p,9.35,.50,-4.30,3.05,.91,.82,'#4b3930','walnut',.04);
 finishedBox(p,9.35,1.01,-4.30,3.15,.10,.94,'#a5a99e','stone',.035);
 for(const x of [8.31,9.35,10.39]){
  finishedBox(p,x,1.48,-4.48,.93,.62,.11,'#1c2b30','metal',.025);
  box(p,x,1.48,-4.412,.84,.53,.025,'#294d53');
  const title=x<9?'LOCAL':x>10?'WORLD':'PHILIPPINES';sign(p,title,x,1.66,-4.390,.78,.16);
  for(let i=0;i<3;i++){box(p,x-.22,1.42-i*.105,-4.387,.31,.038,.015,'#7cb4b2');box(p,x+.18,1.42-i*.105,-4.385,.37,.032,.013,'#c6b07e')}
  box(p,x,1.075,-4.15,.56,.036,.25,'#253238');
 }
 const atlasName=sign(p,'ATLAS  •  NEWS ANALYST',9.35,2.34,-5.37,3.12,.32);
 finishedBox(p,9.35,2.82,-5.31,3.55,.29,.07,'#34454b','metal',.026);
 sign(p,'CURRENT AFFAIRS  |  CONTEXT  |  INSIGHT',9.35,2.82,-5.255,3.42,.20);
 chair(p,ATLAS_LOCAL_SEAT[0],ATLAS_LOCAL_SEAT[1],'#559f9e');
 // The new circulation area remains open; a low executive bench serves the newsroom entrance.
 finishedBox(p,11.03,.36,1.66,.80,.54,3.05,'#373b3a','walnut',.06);
 for(let i=0;i<3;i++)finishedBox(p,11.03,.68,.66+i,.74,.19,.92,'#585c59','leather',.055);
 finishedBox(p,11.38,.99,1.66,.15,.70,3.05,'#454a47','leather',.04);
 for(const z of [0.18,3.14])finishedBox(p,11.03,.83,z,.75,.35,.14,'#454a47','leather',.04);
 for(const x of [7.35,11.52])box(p,x,.026,1.76,.025,.015,6.62,'#7b7358');

 // Static stylized dark Humvee-inspired vehicle artwork; no operating systems or weapons.
 const car=group(p,3.65,0,2.36);
 box(car,0,.045,0,4.72,.07,3.75,'#293438');
 const paint='#252a2e',edge='#383f44',window='#182b36',rubber='#14191e',trim='#687177';
 box(car,0,.68,0,3.80,.55,1.80,paint);
 box(car,0,.99,0,3.55,.26,1.86,edge);
 // Angular hood, stepped passenger cabin, sloped glass panels and roof detailing.
 box(car,-1.35,1.12,0,1.16,.21,1.68,paint);
 for(const z of [-.55,.55])box(car,-1.38,1.24,z,.88,.035,.035,edge);
 box(car,.46,1.39,0,2.02,.54,1.63,paint);
 const wind=box(car,-.61,1.46,0,.055,.48,1.52,window);wind.rotation.z=-.34;
 box(car,-.44,1.66,0,.21,.064,1.65,edge);
 box(car,1.50,1.40,0,.045,.40,1.41,window);
 box(car,.50,1.72,0,2.22,.095,1.75,edge);
 // Subtle sculpted visual trim, four visible doors and dark tinted cabin windows.
 for(const z of [-.846,.846]){
   for(const x of [-.10,.88]){
    box(car,x,1.43,z,.78,.34,.037,window);box(car,x,1.25,z,.86,.042,.039,trim);
    box(car,x,1.06,z,.86,.34,.045,paint);box(car,x+.27,1.15,z+Math.sign(z)*.034,.17,.043,.027,'#838a89');
   }
   for(const x of [-.60,.43,1.45])box(car,x,1.41,z,.043,.52,.049,edge);
   box(car,.38,.74,z+Math.sign(z)*.08,2.20,.11,.16,'#343c42');
   box(car,-.84,1.39,z+Math.sign(z)*.12,.22,.14,.15,'#30393e');
 }
 // Broad, detailed artist-mode wheels and flared wheel arches.
 for(const x of [-1.20,1.24])for(const z of [-1.00,1.00]){
   const tire=cyl(car,x,.43,z,.43,.43,.35,rubber,24);tire.rotation.x=Math.PI/2;
   const rim=cyl(car,x,.43,z+Math.sign(z)*.19,.24,.24,.048,trim,16);rim.rotation.x=Math.PI/2;
   const hub=cyl(car,x,.43,z+Math.sign(z)*.22,.11,.11,.035,'#343d43',12);hub.rotation.x=Math.PI/2;
   for(let j=0;j<8;j++){const phi=j*Math.PI/4;const l=box(car,x+.15*Math.cos(phi),.43+.15*Math.sin(phi),z+Math.sign(z)*.221,.035,.035,.026,'#c0c6c3');l.rotation.z=phi}
   box(car,x,.91,z,1.00,.12,.39,edge);
   for(const dx of [-.44,.44])box(car,x+dx,.75,z,.11,.22,.37,edge);
 }
 // Front grille, bumper, lights and tail trim are solely decorative meshes.
 box(car,-1.94,.96,0,.12,.39,1.69,'#1a2227');
 for(let j=-3;j<=3;j++)box(car,-2.012,.96,j*.115,.027,.29,.047,'#596267');
 for(const z of [-.64,.64]){const light=cyl(car,-2.019,.98,z,.145,.145,.065,'#d9d5b7',16);light.rotation.z=Math.PI/2;box(car,1.92,.91,z,.07,.25,.24,'#863b3b');box(car,1.93,1.02,z,.075,.06,.23,'#c08948')}
 box(car,-2.02,.56,0,.17,.20,2.03,'#343c41');box(car,1.97,.56,0,.18,.18,1.93,'#353c41');
 for(const z of [-.61,.61])box(car,-2.02,.66,z,.19,.19,.23,edge);
 for(const z of [-.57,.57])box(car,.5,1.80,z,2.1,.06,.06,'#1b2226');
 for(const x of [-.26,1.22])box(car,x,1.81,0,.06,.06,1.24,'#30383d');
 for(const z of [-.93,.93])sign(car,'ABALAW',.42,.89,z+Math.sign(z)*.023,.91,.14,z<0?Math.PI:0);
 // A rotatable sci-fi rooftop sculpture, controlled visually with left/right buttons.
 const turret=group(car,.43,1.90,0);cyl(turret,0,.045,0,.43,.43,.10,'#a99b77',20);cyl(turret,0,.18,0,.32,.38,.23,'#363f45',16);
 const turretTop=group(turret,0,.34,0);box(turretTop,0,0,0,.56,.36,.56,'#424c53');box(turretTop,0,.18,0,.56,.08,.50,'#9a927a');
 const barrelArt=group(turretTop,0,0,-.31);
 for(let i=0;i<6;i++){const angle=i*Math.PI/3;const tube=cyl(barrelArt,Math.cos(angle)*.12,Math.sin(angle)*.12,-.36,.047,.047,.65,'#657279',8);tube.rotation.x=Math.PI/2;const cap=sphere(barrelArt,Math.cos(angle)*.12,Math.sin(angle)*.12,-.70,.047,'#333b42');cap.scale.z=.4}
 for(const z of [-.27,-.62]){const collar=cyl(barrelArt,0,0,z,.205,.205,.08,'#393e43',12);collar.rotation.x=Math.PI/2}
 sign(p,'ARMORED VEHICLE • DISPLAY',3.65,.11,4.36,3.2,.25);
 // The equipment exhibit is a shallow wall-mounted art panel, away from the existing doorway.
 const rack=group(p,4.88,0,-1.55);box(rack,0,1.79,0,3.35,2.83,.12,'#171e25');box(rack,0,1.79,.072,3.18,2.64,.025,'#303e47');
 for(const y of [.50,1.30,2.10,3.08])box(rack,0,y,.118,3.19,.045,.07,'#707874');
 for(const x of [-1.60,1.60])box(rack,x,1.79,.115,.046,2.64,.07,'#7a8581');
 const light=box(rack,0,3.08,.15,2.97,.043,.05,'#b8d9e1');light.material=new THREE.MeshBasicMaterial({color:'#b5e9ef'});
 sign(rack,'ARCADE EQUIPMENT WALL',0,2.93,.135,3.06,.20);
 const equipmentPickables=[];const exhibits=[['handgun',-1.07,2.38],['rifle',-.26,2.30],['heavy',.86,2.30],['sword',-.82,1.19],['blade',.70,1.19]];
 for(const [kind,x,y] of exhibits){const model=group(rack,x,y,.23);model.rotation.y=Math.PI/2;model.scale.setScalar(kind==='handgun'?1.9:1.25);if(kind==='sword'||kind==='blade'){model.rotation.z=-.25;model.rotation.y=0}arcadeProp(model,kind);model.traverse(o=>{if(o.isMesh){o.userData.gearKind=kind;equipmentPickables.push(o)}});sign(rack,({handgun:'SIDEARM',rifle:'RIFLE',heavy:'HEAVY',sword:'SWORD',blade:'ENERGY BLADE'})[kind],x,y-.40,.15,kind==='heavy'?1.05:.85,.15)}

 // Unarmed toy camera drone, animated as a purely virtual scene object.
 const drone=group(p,0,2.46,1.15);const droneShell=sphere(drone,0,0,0,.24,'#333d43',.48);droneShell.scale.z=1.25;
 box(drone,0,-.065,-.18,.22,.12,.14,'#455456');sphere(drone,0,-.07,-.265,.063,'#b3d6d3');
 const rotors=[];for(const x of [-.39,.39])for(const z of [-.30,.30]){const arm=box(drone,x*.5,0,z*.5,.075,.05,Math.hypot(x,z),'#6d7777');arm.rotation.y=Math.atan2(x,z);cyl(drone,x,.04,z,.088,.088,.12,'#303a40',12);const r=group(drone,x,.13,z);box(r,0,0,0,.44,.019,.062,'#afc1c0');box(r,0,0,0,.062,.019,.44,'#afc1c0');rotors.push(r);sphere(drone,x,-.025,z,.045,x<0?'#75d4ae':'#e8b16a')}
 const landing=group(p,0,0,1.15);cyl(landing,0,.025,0,.62,.62,.018,'#536764',24);sign(landing,'DRONE',0,.12,.55,1.04,.18);
 let targetTime=0,tokenPos=0,flash=0,dronePos={x:0,y:2.46,z:1.15},turretAngle=0;
 function updateArcade(dt,active){if(active){targetTime+=dt;tokenPos=tokenPosition(targetTime);token.position.x=tokenPos*.82;tokenRing.material.color.set(tokenLit(tokenPos)?'#91ffb4':'#e7bf6b')}if(flash>0){flash=Math.max(0,flash-dt);spark.visible=flash>0;spark.scale.setScalar(1+(1-flash)*.7);spark.material.opacity=flash}else spark.visible=false;turret.rotation.y=turretAngle;drone.position.lerp(new Vector3(dronePos.x,dronePos.y,dronePos.z),Math.min(1,dt*8));for(const r of rotors)r.rotation.y+=dt*22;return tokenPos}
 function celebrate(hit,style){flash=1;spark.material.color.set(hit?'#afffc3':'#ffb66e');spark.visible=true;spark.material.opacity=1}
 function arcadeEndpoint(hit){const pos=token.getWorldPosition(new Vector3());if(!hit){pos.x=RANGE_OFFSET-4.65+1.16;pos.y+=.43}return pos}

 // Costume showroom, with the same cosmetic armor applied to the owner's avatar.
 const plinth=group(p,-2.05,0,3.85);cyl(plinth,0,.11,0,.79,.84,.22,'#313b40',24);cyl(plinth,0,.23,0,.77,.77,.06,'#c3a36b',24);
 const mannequin=person(plinth,{id:'keith',name:'Armor display',color:'#527eab',skin:'#d8a780'});mannequin.base.position.y=.25;mannequin.base.rotation.y=Math.PI;
 const costume=tacticalArmor(mannequin);costume.visible(true);sign(p,'SUPER SOLDIER COSTUME',-2.05,.14,4.85,2.4,.25);
 const precisionStand=group(p,-.48,0,3.94);box(precisionStand,0,.075,0,.60,.15,.51,'#3a4449');box(precisionStand,0,.58,.18,.48,.97,.075,'#4a585e');const precisionArt=group(precisionStand,0,.71,.06);precisionArt.rotation.x=-Math.PI/2;arcadeProp(precisionArt,'precision');precisionArt.traverse(o=>{if(o.isMesh){o.userData.gearKind='precision';equipmentPickables.push(o)}});sign(precisionStand,'PRECISION ARCADE',0,.16,.31,1.12,.16);


 // Front/right/ceiling are visible only in first-person, preserving the cutaway overview.
 const shell=group(p);shell.visible=false;
 for(const [x,z,w,d] of [[RANGE_RIGHT_EDGE,0,.18,11.15],[middle,5.53,14.1+extra,.18]]){const b=box(shell,x,1.78,z,w,3.55,d,wall);b.castShadow=false}
 const ceiling=box(shell,middle,3.57,0,14.1+extra,.12,11.15,'#303a40');ceiling.castShadow=false;ceiling.receiveShadow=false;
 for(const x of [...centers,9.35])for(const z of [-3,2.1]){const lamp=new Mesh(new BoxGeometry(1.26,.035,.23),new THREE.MeshBasicMaterial({color:'#f7e4b9'}));lamp.position.set(x,3.50,z);lamp.userData.roomFixture=true;shell.add(lamp)}
 return {setShell:v=>{shell.visible=v;upperWall.visible=v},equipmentPickables,chessSet,updateArcade,updateScore,celebrate,arcadeEndpoint,tokenPos:()=>tokenPos,rotateDisplay:step=>{turretAngle+=step},moveDrone:(axis,step)=>{dronePos=moveToy(dronePos,axis,step)},resetDrone:()=>{dronePos={x:0,y:2.46,z:1.15}}};

}
// Justus is a small, purely decorative hovering robotic companion. The grounded
// navigation anchor is unchanged, so room boundaries and sliding doors still work.
function justusDrone(p,a){
 const base=group(p),body=group(base,0,1.10,0),pearl='#bdc4c2',graphite='#26323b',gold='#c5a66b';
 const core=sphere(body,0,0,0,.28,pearl,.74);core.scale.z=1.07;core.material=new MeshStandardMaterial({color:pearl,metalness:.32,roughness:.36});
 const belt=cyl(body,0,-.035,0,.284,.284,.095,graphite,32);belt.scale.z=1.07;
 const lower=sphere(body,0,-.10,0,.205,graphite,.48);lower.scale.z=1.04;
 const visor=box(body,0,.023,-.270,.29,.12,.035,graphite);visor.material=new MeshStandardMaterial({color:'#12292f',metalness:.28,roughness:.28});
 for(const x of [-.072,.072]){const eye=box(body,x,.031,-.293,.075,.039,.015,'#6fddd1');eye.material=new THREE.MeshBasicMaterial({color:'#83f1dc'})}
 const crest=cyl(body,0,.18,0,.10,.13,.025,gold,16);
 const hoverLight=cyl(body,0,-.203,0,.096,.068,.023,'#61d9cc',16);hoverLight.material=new THREE.MeshBasicMaterial({color:'#73f1e1'});
 const rings=[];
 for(const x of [-.31,.31])for(const z of [-.18,.18]){
   const g=group(body,x,.025,z);const ring=new Mesh(new THREE.TorusGeometry(.111,.027,8,20),new MeshStandardMaterial({color:gold,roughness:.31,metalness:.45}));ring.rotation.x=Math.PI/2;g.add(ring);
   const glow=new Mesh(new THREE.TorusGeometry(.068,.012,6,16),new THREE.MeshBasicMaterial({color:'#7ee7d7'}));glow.rotation.x=Math.PI/2;g.add(glow);rings.push(glow);
 }
 const halo=new Mesh(new THREE.RingGeometry(.26,.32,36),new THREE.MeshBasicMaterial({color:gold,transparent:true,opacity:.68,side:THREE.DoubleSide}));halo.rotation.x=-Math.PI/2;halo.position.y=.026;base.add(halo);halo.visible=false;
 base.traverse(o=>{if(o.isMesh)o.userData.agentId=a.id});
 function animate(t,moving,enabled,selected){body.position.y=1.10+(enabled?Math.sin(t*2.4)*.065:0);body.rotation.x=enabled&&moving?.09:0;body.rotation.z=enabled?Math.sin(t*1.7)*.033:0;for(let i=0;i<rings.length;i++){rings[i].rotation.z=enabled?t*(i%2?-1:1)*2:0}halo.visible=selected}
 return {base,body,animate}
}
function person(p,a){const base=group(p);const body=group(base);const skin=a.skin;const owl=a.id==='lex';
 const suit={keith:'#23354b',lex:'#37404b',iris:'#24374b',themis:'#4d2937',chronos:'#34463d',athena:'#393047',justus:'#333f4a',atlas:'#303d44'}[a.id]||'#303b43';
 const accent={keith:'#a72842',lex:'#e5b958',iris:'#5c9ac5',themis:'#e4c0a4',chronos:'#88a67d',athena:'#bba4da',justus:'#b8a06c',atlas:'#63b9b5'}[a.id]||a.color;
 box(body,0,.65,0,.46,.46,.28,suit);box(body,0,.68,-.155,.20,.40,.025,'#f4f0e7');box(body,0,.69,-.177,.054,.25,.025,accent);
 for(const [x,rot] of [[-.12,.37],[.12,-.37]]){const lapel=box(body,x,.76,-.178,.105,.24,.025,suit);lapel.rotation.z=rot;const seam=box(body,x*1.22,.71,-.18,.012,.20,.011,'#62676e');seam.rotation.z=rot}
 box(body,.125,.69,-.178,.095,.027,.022,accent);for(const y of [.51,.59])box(body,0,y,-.183,.03,.028,.026,'#b8a06a');
 const head=group(body,0,1.08,0);box(head,0,.065,0,.43,.39,.40,skin);
 if(owl){box(head,0,.25,0,.50,.15,.40,'#be873c');for(const x of [-.17,.17]){const ear=box(head,x,.36,.02,.14,.18,.18,'#b67e33');ear.rotation.z=x>0?-.18:.18;box(head,x,.08,-.21,.235,.235,.06,'#f4d897');box(head,x,.07,-.25,.09,.09,.04,'#392f25');box(head,x,.16,-.26,.23,.025,.025,dark);box(head,x,-.035,-.26,.23,.025,.025,dark);box(head,x-.105,.065,-.26,.027,.20,.025,dark);box(head,x+.105,.065,-.26,.027,.20,.025,dark)}box(head,0,.015,-.275,.11,.09,.10,'#e5a534');box(head,0,.075,-.276,.12,.024,.024,dark)}
 else{
 const hair={keith:'#252426',iris:'#2f2a29',themis:'#4e3029',chronos:'#372a24',athena:'#56392f',justus:'#343130',atlas:'#403f3e'}[a.id]||'#262424';
 // Distinct silhouettes: swept crop, sleek bob, high bun, side part and long waves.
 box(head,0,.24,.025,.45,.13,.43,hair);box(head,0,.09,.155,.45,.27,.14,hair);
 if(a.id==='keith'){const sweep=box(head,-.06,.30,-.04,.37,.105,.30,hair);sweep.rotation.z=-.12;box(head,.12,.27,-.15,.15,.10,.14,hair)}
 if(a.id==='justus'){const sweep=box(head,.015,.298,-.035,.42,.095,.31,hair);sweep.rotation.z=.09;box(head,-.13,.235,-.19,.15,.055,.08,hair);for(const x of [-.11,.11]){box(head,x,.075,-.24,.158,.018,.027,'#ad935f');box(head,x,.015,-.24,.158,.015,.027,'#ad935f');box(head,x-.075,.045,-.24,.014,.065,.021,'#ad935f');box(head,x+.075,.045,-.24,.014,.065,.021,'#ad935f')}box(head,0,.062,-.243,.063,.015,.024,'#ad935f')}
 if(a.id==='atlas'){const sweep=box(head,-.045,.30,-.035,.40,.095,.31,'#666664');sweep.rotation.z=-.10;for(const x of [-.11,.11]){box(head,x,.115,-.24,.17,.021,.02,'#252b2e');box(head,x,.029,-.24,.17,.021,.02,'#252b2e');box(head,x-.079,.071,-.24,.02,.077,.02,'#252b2e');box(head,x+.079,.071,-.24,.02,.077,.02,'#252b2e')}box(head,0,.083,-.254,.067,.016,.021,'#252b2e')}
 if(a.id==='iris'){for(const x of [-.20,.20])box(head,x,.05,.05,.115,.35,.37,hair);box(head,-.09,.19,-.165,.24,.075,.10,hair)}
 if(a.id==='themis'){sphere(head,0,.39,.12,.14,hair,.91);box(head,0,.29,.13,.23,.12,.26,hair);box(head,-.1,.19,-.16,.23,.09,.08,hair)}
 if(a.id==='chronos'){box(head,-.10,.295,-.06,.25,.13,.31,hair);box(head,.17,.22,-.06,.12,.095,.30,hair);box(head,.048,.306,-.08,.018,.013,.24,'#736051')}
 if(a.id==='athena'){for(const x of [-.21,.21]){box(head,x,-.07,.13,.12,.55,.33,hair);box(head,x,-.28,.075,.14,.15,.21,hair)}const fringe=box(head,.06,.22,-.16,.28,.10,.12,hair);fringe.rotation.z=-.14}
 for(const x of [-.237,.237])box(head,x,.06,.01,.05,.18,.16,skin);
 for(const x of [-.11,.11])box(head,x,.07,-.211,.065,.07,.028,'#2d2925');box(head,0,-.025,-.212,.10,.021,.02,'#9b5c4e');
 if(a.id==='keith'&&a.name==='Atty. Keith'){
   for(const x of [-.11,.11]){box(head,x,.071,-.243,.188,.115,.035,'#161d25');box(head,x,.120,-.268,.185,.018,.018,'#c1a16a');box(head,x,.084,-.266,.14,.055,.014,'#243a4b');const glint=box(head,x-.044,.093,-.278,.026,.05,.009,'#546875');glint.rotation.z=-.38}
   box(head,0,.088,-.253,.063,.024,.031,'#24272b');for(const x of [-.212,.212])box(head,x,.095,-.145,.025,.026,.19,'#222a2c')
 }
 if(a.id==='iris')for(const x of [-.254,.254])box(head,x,.05,-.018,.035,.045,.05,brass);
 if(a.id==='themis')for(const x of [-.254,.254])sphere(head,x,-.025,-.055,.035,brass);
 }
 const arms=[],legs=[];for(const x of [-.28,.28]){const arm=group(body,x,.80,0);box(arm,0,-.14,0,.14,.32,.16,suit);box(arm,0,-.275,0,.13,.045,.15,'#f4f0e7');box(arm,0,-.32,0,.125,.09,.14,skin);arms.push(arm)}
 for(const x of [-.13,.13]){const leg=group(body,x,.44,0);box(leg,0,-.16,0,.17,.34,.19,suit);box(leg,0,-.34,-.047,.20,.11,.28,'#22262a');legs.push(leg)}
 const halo=cyl(base,0,.02,0,.38,.38,.025,a.color,24);halo.visible=false;
 const mug=group(arms[1],0,-.37,-.11);cyl(mug,0,0,0,.08,.065,.14,'#eee1ca',10);cyl(mug,0,.075,0,.06,.06,.012,'#664735',10);box(mug,.095,0,0,.05,.075,.035,'#eee1ca');mug.visible=false;
 const book=group(body,0,.65,-.29);const pageL=box(book,-.097,0,0,.185,.03,.25,'#f7e8c8'),pageR=box(book,.097,0,0,.185,.03,.25,'#f7e8c8');pageL.rotation.z=-.13;pageR.rotation.z=.13;for(let j=0;j<4;j++){box(book,-.095,.022,-.08+j*.048,.13,.007,.009,'#a09378');box(book,.095,.022,-.08+j*.048,.13,.007,.009,'#a09378')}book.visible=false;
 base.traverse(o=>{if(o.isMesh)o.userData.agentId=a.id});const controller=group(body,0,.48,-.26);finishedBox(controller,0,0,0,.24,.06,.15,'#29333a','leather',.025);for(const off of [-.075,.075])sphere(controller,off,.035,0,.023,'#5b6265');controller.visible=false;return {base,body,head,arms,legs,halo,mug,book,controller}
}

// Fictional costume meshes only. Compact armored silhouette, visor, utility panels and gloves.
function tacticalArmor(a){
 const parts=[],black='#181d22',graphite='#333c42',olive='#4a5548',edge='#6e7774',accent='#87aa87';
 function attach(p){const g=group(p);parts.push(g);return g}
 const torso=attach(a.body);
 box(torso,0,.64,0,.57,.48,.35,black);box(torso,0,.73,-.19,.49,.28,.10,graphite);
 box(torso,0,.83,-.235,.43,.09,.035,olive);
 for(const x of [-.19,.19]){box(torso,x,.67,-.253,.09,.23,.07,olive);box(torso,x,.48,-.23,.13,.10,.08,graphite)}
 for(const x of [-.12,0,.12]){box(torso,x,.58,-.248,.10,.18,.09,olive);box(torso,x,.64,-.301,.09,.025,.014,edge)}
 box(torso,0,.41,0,.59,.07,.38,black);box(torso,0,.41,-.205,.13,.075,.025,edge);
 box(torso,0,.68,.23,.40,.37,.17,graphite);box(torso,0,.76,.32,.35,.08,.03,olive);
 const helmet=attach(a.head);box(helmet,0,.195,.025,.48,.27,.47,black);box(helmet,0,.30,.024,.40,.11,.42,olive);
 box(helmet,0,.10,-.238,.43,.16,.07,graphite);
 for(const x of [-.112,.112]){box(helmet,x,.104,-.280,.19,.092,.026,'#151e25');const lens=box(helmet,x,.104,-.295,.15,.047,.013,accent);lens.material=new THREE.MeshBasicMaterial({color:'#758c87'})}
 box(helmet,0,-.04,-.224,.36,.13,.07,black);box(helmet,0,-.045,-.264,.22,.079,.025,graphite);
 for(const x of [-.237,.237]){box(helmet,x,.11,.015,.085,.23,.20,olive);box(helmet,x,.013,.10,.075,.10,.14,graphite)}
 for(const arm of a.arms){const g=attach(arm);box(g,0,-.02,0,.24,.17,.24,olive);box(g,0,-.18,0,.20,.22,.20,graphite);box(g,0,-.20,-.11,.17,.12,.045,edge);box(g,0,-.325,0,.19,.14,.18,black)}
 for(const leg of a.legs){const g=attach(leg);box(g,0,-.11,0,.20,.23,.22,graphite);box(g,0,-.19,-.129,.20,.11,.07,olive);box(g,0,-.285,.02,.22,.16,.23,black);box(g,0,-.362,-.05,.23,.13,.31,graphite)}
 return {visible:v=>{for(const g of parts)g.visible=!!v}};
}
// Low-poly arcade costume props. All solid, purely visual objects with decorative lights.
function arcadeProp(p,kind){
 const dark='#20282f',edge='#626e71',olive='#637265',orange='#dfaf70';
 if(kind==='handgun'){
  box(p,0,0,-.15,.105,.10,.37,dark);box(p,0,.060,-.16,.112,.035,.36,edge);box(p,0,-.12,-.055,.085,.18,.105,olive);
  box(p,0,.009,-.34,.115,.10,.045,orange);
 }else if(kind==='rifle'||kind==='heavy'||kind==='precision'){
  const heavy=kind==='heavy';box(p,0,0,-.23,heavy?.18:.12,.14,heavy?.66:.56,dark);box(p,0,.075,-.25,heavy?.19:.13,.04,heavy?.64:.54,olive);
  box(p,0,-.11,-.11,.10,.18,.13,edge);box(p,0,-.01,.07,.13,.15,.21,graphiteColor());box(p,0,0,-.59,.10,.10,.18,edge);
  box(p,0,0,-.68,.11,.10,.04,orange);box(p,0,.10,-.15,.10,.06,.17,'#495d63');if(kind==='precision'){box(p,0,.115,-.21,.13,.08,.45,'#527782');box(p,0,0,-.76,.09,.085,.29,'#52656b');box(p,0,0,-.90,.11,.105,.06,'#dfaf70')}
 }else{
  const energy=kind==='blade';box(p,0,-.07,0,.085,.22,.085,dark);box(p,0,.065,0,.24,.05,.07,orange);
  const blade=box(p,0,.42,0,.11,.67,.045,energy?'#85e8e0':'#b6c4c7');if(energy)blade.material=new THREE.MeshBasicMaterial({color:'#75ddd2'});const tip=new Mesh(new THREE.ConeGeometry(.075,.15,4),energy?new THREE.MeshBasicMaterial({color:'#75ddd2'}):mat('#b6c4c7'));tip.position.y=.83;p.add(tip);
 }
}
function graphiteColor(){return '#39434b'}
function makeArcadeGear(a){
 const root=group(a.arms[1],.035,-.32,-.10),models={};
 for(const kind of ['handgun','rifle','heavy','precision','sword','blade']){const g=group(root);arcadeProp(g,kind);models[kind]=g;g.visible=false}
 const burst=group(root,0,.01,-.48);for(let i=0;i<6;i++){const v=new Mesh(new THREE.SphereGeometry(.075,8,6),new THREE.MeshBasicMaterial({color:i%2?'#9ce6f4':'#fff0bb',transparent:true,opacity:0}));v.position.set(Math.cos(i*Math.PI/3)*.09,Math.sin(i*Math.PI/3)*.09,0);burst.add(v)}
 burst.visible=false;let kind='',end=0,mode='single';
 return {select:k=>{kind=k;for(const [id,m] of Object.entries(models))m.visible=id===k;burst.visible=false;end=0},pulse:(m)=>{if(!kind)return false;mode=m;end=performance.now()+950;return true},advance:now=>{const active=!!kind&&now<end,phase=Math.max(0,Math.min(1,(now-(end-950))/950));const isSword=kind==='sword'||kind==='blade';burst.visible=active&&!isSword;if(burst.visible){const pulse=mode==='auto'?Math.abs(Math.sin(phase*Math.PI*4)):1-phase;burst.scale.setScalar(1.1+pulse*1.35);for(const m of burst.children)m.material.opacity=.85*pulse}root.rotation.z=isSword&&active?Math.sin(phase*Math.PI)*1.15:0;return active},kind:()=>kind};
}

// Cinematic arcade overlay. These are purely visual, pre-scripted ribbons
// between scene art markers. They do not use aim, physics, collision or damage.
function arcadeRibbons(scene){
 const effects=group(scene),ribbons=[],color='#a9efff';
 for(let i=0;i<4;i++){
  const g=group(effects),core=new Mesh(new THREE.SphereGeometry(.115,12,8),new THREE.MeshBasicMaterial({color:'#e9ffff',transparent:true,opacity:0,depthWrite:false}));
  core.scale.set(1,1,3.9);g.add(core);
  const halo=new Mesh(new THREE.SphereGeometry(.20,12,8),new THREE.MeshBasicMaterial({color,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));halo.scale.set(.8,.8,3);g.add(halo);
  g.visible=false;ribbons.push({g,core,halo})
 }
 let start=0,from=new Vector3(),to=new Vector3(),count=0,active=false;
 return {play(origin,destination,style,mode){from.copy(origin);to.copy(destination);start=performance.now();count=mode==='auto'&&['handgun','rifle','heavy','precision'].includes(style)?4:1;active=true;for(const r of ribbons){r.g.visible=false;r.halo.material.color.set(style==='bow'?'#9efbd6':style==='heavy'?'#ffc46e':'#8ad9ff')}},
 advance(now){if(!active)return false;const elapsed=(now-start)/1000;if(elapsed>1.0||!Number.isFinite(elapsed)){active=false;for(const r of ribbons)r.g.visible=false;return false}
  for(let i=0;i<ribbons.length;i++){const r=ribbons[i],u=(elapsed-i*.14)/.48;r.g.visible=i<count&&u>=0&&u<=1;if(!r.g.visible)continue;const eased=Math.max(0,Math.min(1,u));r.g.position.fromArray(ribbonPoint(from.toArray(),to.toArray(),eased));r.g.lookAt(to);r.core.material.opacity=1-eased*.37;r.halo.material.opacity=.75*(1-eased*.4)}
  return true
 },clear(){active=false;for(const r of ribbons)r.g.visible=false}};
}

function vector(x,z){return new Vector3(x,0,z)}
function walkRoute(from,to){return routeXY([from.x,from.z],[to.x,to.z]).map(([x,z])=>vector(x,z))}
function routeToDesk(pos,d){if(pos.distanceTo(d.seat)<.08)return [];const steps=walkRoute(pos,d.exit);return steps.length?[...steps,d.seat.clone()]:[]}
function routeFromDesk(d){return [d.exit.clone()]}
export function makeOffice(host,{onSelect,getAgents,labels,onAreaChange=()=>{},onArcadeTick=()=>{},onGearSelect=()=>{},onChessSquare=()=>{},onGraphicsReady=()=>{},onGraphicsProblem=()=>{}}){
 const compact=window.innerWidth<760||window.matchMedia('(pointer: coarse)').matches;
 const choice=selectWebGLContext(()=>document.createElement('canvas'),graphicsMode(location.search,compact));
 const renderer=new THREE.WebGLRenderer({canvas:choice.canvas,context:choice.context,...choice.attributes});
 const scene=new THREE.Scene(),room=group(scene),basementRoom=group(scene,RANGE_OFFSET,0,0);const rangeWing=buildRangeWing(basementRoom);const ribbons=arcadeRibbons(scene);
 const requested=supportsCinematic(choice.mode,choice.context)?'high':'performance';
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,requested==='performance'?1:1.5));
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.shadowMap.autoUpdate=false;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.91;host.appendChild(renderer.domElement);
 function lost(e){e.preventDefault();onGraphicsProblem('The graphics context was lost. Retry in Performance mode.')}
 renderer.domElement.addEventListener('webglcontextlost',lost);

 const overview=new THREE.OrthographicCamera(-18,18,14,-14,.1,150),perspective=new THREE.PerspectiveCamera(74,1,.035,150);let camera=overview;
 const overviewHome=[41,33,45],overviewFocus=[7.4,.25,3.8];camera.position.set(...overviewHome);const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(...overviewFocus);controls.enableDamping=true;controls.dampingFactor=.08;controls.minDistance=5.5;controls.maxDistance=95;controls.minZoom=.65;controls.maxZoom=5.5;controls.maxPolarAngle=Math.PI/2.25;controls.minPolarAngle=.36;controls.enablePan=true;controls.update();
 const quality=createQuality(renderer,scene,camera,requested);renderer.shadowMap.needsUpdate=true;host.dataset.graphicsMode=quality.mode;host.dataset.webgl='2';onGraphicsReady(quality.mode);
 const ambient=new THREE.HemisphereLight('#fff1d8','#6e6956',1.2);scene.add(ambient);const sun=new THREE.DirectionalLight('#ffe3ab',2.1);sun.position.set(1,18,13);sun.castShadow=true;sun.shadow.mapSize.set(quality.mode==='performance'?512:2048,quality.mode==='performance'?512:2048);Object.assign(sun.shadow.camera,{left:-31,right:36,top:36,bottom:-36,near:.1,far:68});sun.shadow.bias=-.00018;sun.shadow.normalBias=.028;sun.shadow.radius=3;scene.add(sun);const fill=new THREE.DirectionalLight('#d0e3ff',.75);fill.position.set(9,8,-7);scene.add(fill);
 const desks=buildRoom(room);desks.atlas={seat:vector(...ATLAS_SEAT),exit:vector(...ATLAS_ENTRY),yaw:0};function updateClock(){desks.clock()}updateClock();const samurai=buildSamurai(room);contactShadow(samurai.base,.85,.70,0,0,.30);const chars={};AGENTS.filter(a=>!a.companion).forEach((a,i)=>{let model=person(room,a),d=desks[a.id];model.base.position.copy(d.seat);contactShadow(model.base,.82,.65,0,0,.30);chars[a.id]={...model,d,agent:a,status:null,sitting:false,path:[],social:null,socialKey:''}});
 const justusInfo=AGENTS.find(a=>a.id==='justus'),justus={...justusDrone(room,justusInfo),agent:justusInfo,sitting:false};const justusHome=vector(...JUSTUS_RECEPTION);justus.base.position.copy(justusHome);contactShadow(justus.base,.72,.56,0,0,.22);justus.base.rotation.y=Math.PI;let companionOn=false,companionPath=[],companionClock=0;
 const owner=person(room,{id:'keith',name:'Atty. Keith',color:'#233a50',skin:'#d8a780'});owner.base.position.set(1.92,0,-4.63);contactShadow(owner.base,.85,.65,0,0,.30);owner.base.rotation.y=Math.PI;const ownerArmor=tacticalArmor(owner);ownerArmor.visible(false);const gear=makeArcadeGear(owner);
 const bow=group(owner.arms[0],-.02,-.32,-.15);const bowPts=[[-.02,-.46,0],[.12,-.28,0],[.18,0,0],[.12,.28,0],[-.02,.46,0]].map(p=>new Vector3(...p));const bowCurve=new THREE.CatmullRomCurve3(bowPts);bow.add(new Mesh(new THREE.TubeGeometry(bowCurve,18,.027,6,false),mat('#c4a069')));box(bow,-.02,0,0,.08,.15,.065,'#4a4e49');const bowString=new THREE.Line(new THREE.BufferGeometry().setFromPoints([bowPts[0],bowPts[4]]),new THREE.LineBasicMaterial({color:'#e3d6b0'}));bow.add(bowString);const arrowGlow=box(bow,.065,0,-.11,.035,.035,.32,'#9dd5c4');arrowGlow.material=new THREE.MeshBasicMaterial({color:'#9ce7c3'});bow.visible=false;
let ownerDesk=false,ownerPath=[],ownerSitting=false;const keys=new Set(),robotKeys=new Set();let pilotRobot=false;const ownerGoal=desks.keith.seat;
 let area='office',firstPerson=false,firstYaw=Math.PI,firstPitch=0,overviewPosition=camera.position.clone(),overviewTarget=controls.target.clone(),overviewZoom=1,dragPoint=null,mediaMode=null;
 function updateFirstCamera(){if(!firstPerson)return;const [x,y,z]=lookVector(firstYaw,firstPitch);camera.position.set(owner.base.position.x,ownerSitting?1.13:1.39,owner.base.position.z);camera.lookAt(camera.position.x+x,camera.position.y+y,camera.position.z+z);camera.updateMatrixWorld()}
 function setFirstPerson(enabled){enabled=!!enabled;if(enabled&&pilotRobot)setRobotPilot(false);if(firstPerson===enabled)return;keys.clear();dragPoint=null;firstPerson=enabled;desks.setViewShell(enabled);rangeWing.setShell(enabled);
   if(enabled){overviewPosition=overview.position.clone();overviewTarget=controls.target.clone();overviewZoom=overview.zoom;firstYaw=owner.base.rotation.y;firstPitch=0;controls.enabled=false;owner.base.visible=false;camera=perspective;controls.object=camera;resize();updateFirstCamera()}
   else{owner.base.visible=true;camera=overview;controls.object=camera;controls.enabled=true;camera.position.copy(overviewPosition);controls.target.copy(overviewTarget);camera.zoom=overviewZoom;resize();controls.update()}
   host.dataset.view=enabled?'first-person':'overview';host.dataset.camera=enabled?'perspective':'orthographic';
 }
 function walkTo(target){keys.clear();dragPoint=null;if(ownerSitting)walkOwner();ownerDesk=false;ownerPath=walkRoute(owner.base.position,vector(...target));return ownerPath.length>0}
 function focusExtension(x,z,zoom){if(firstPerson)return;controls.target.set(x,.8,z);camera.position.set(x+13,14,z+17);camera.zoom=zoom;camera.updateProjectionMatrix();controls.update()}
 function focusRobot(){if(firstPerson)return;const p=samurai.base.position;controls.target.set(p.x,1.0,p.z);camera.position.set(p.x+8,7,p.z+10);camera.zoom=3.4;camera.updateProjectionMatrix();controls.update()}
 function setRobotPilot(enabled){pilotRobot=!!enabled;keys.clear();robotKeys.clear();ownerPath=[];if(pilotRobot){if(firstPerson)setFirstPerson(false);focusRobot()}host.dataset.robotPilot=pilotRobot?'on':'off';return pilotRobot}
 function dockRobot(){const dest=SAMURAI_HOME;const occupants=[owner,justus,...Object.values(chars)].map(c=>[c.base.position.x,c.base.position.z]);if(manualBlocked(...dest,doors.map(()=>1),occupants,.28))return false;const old=samurai.base.position.clone();samurai.base.position.set(dest[0],0,dest[1]);samurai.base.rotation.y=Math.PI*.79;if(pilotRobot)focusRobot();return !old.equals(samurai.base.position)}
 function goToLounge(){const ok=walkTo(LOUNGE_ENTRY);focusExtension(1.8,8.35,1.9);return ok}
 function goToBathroom(){const ok=walkTo(BATH_ENTRY);focusExtension(-4.9,8.5,2.4);return ok}
 function goToGallery(){const ok=walkTo(GALLERY_ENTRY);focusExtension(.05,13.7,2.2);return ok}
 function goToAtlas(){const ok=walkTo(ATLAS_ENTRY);focusExtension(ATLAS_SEAT[0]-.4,-2.9,2.9);return ok}
 function goToRange(){return walkTo(RANGE_ENTRY)}
 function goToOffice(){return walkTo(OFFICE_ENTRY)}
 host.dataset.area='office';host.dataset.officeModel='atlas-newsroom-v4';host.dataset.camera='orthographic';host.dataset.quality=quality.mode==='high'?'pbr-bloom':'pbr-performance';
 host.dataset.view='overview';
 function goToDesk(){ownerPath=routeToDesk(owner.base.position,desks.keith);ownerDesk=ownerPath.length>0||owner.base.position.distanceTo(ownerGoal)<.08;if(!firstPerson){camera.position.set(...overviewHome);controls.target.set(...overviewFocus);camera.zoom=1;camera.updateProjectionMatrix();controls.update()}}
 function walkOwner(){ownerDesk=false;ownerPath=[];if(ownerSitting){owner.base.position.copy(desks.keith.exit);owner.base.rotation.y=Math.PI}ownerSitting=false}
 function setMoveKey(key,active){if(!['w','a','s','d'].includes(key))return;if(pilotRobot){if(active)robotKeys.add(key);else robotKeys.delete(key);return;}if(active){if(ownerSitting)walkOwner();keys.add(key);ownerDesk=false;ownerPath=[]}else keys.delete(key)}
 function movementKey(e){const k=e.key.toLowerCase();return pilotRobot?({arrowup:'w',arrowleft:'a',arrowdown:'s',arrowright:'d'}[k]||k):k}
 function keydown(e){if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName))return;const key=movementKey(e);if(['w','a','s','d'].includes(key)){e.preventDefault();setMoveKey(key,true)}}
 function keyup(e){setMoveKey(movementKey(e),false)}
 function blur(){keys.clear();robotKeys.clear();dragPoint=null}
 window.addEventListener('keydown',keydown);window.addEventListener('keyup',keyup);window.addEventListener('blur',blur);
 let selected='lex',motion=true,lightMode='auto',lastLighting='',raf=0,disposed=false;const ray=new THREE.Raycaster(),mouse=new THREE.Vector2(),pickables=[];for(const c of [...Object.values(chars),justus])c.base.traverse(o=>{if(o.isMesh)pickables.push(o)});
 let clickStart;
 function down(e){clickStart=[e.clientX,e.clientY];if(firstPerson){dragPoint=[e.clientX,e.clientY];try{renderer.domElement.setPointerCapture(e.pointerId)}catch{}}}
 function moveLook(e){if(!firstPerson||!dragPoint)return;const dx=e.clientX-dragPoint[0],dy=e.clientY-dragPoint[1];dragPoint=[e.clientX,e.clientY];[firstYaw,firstPitch]=dragLook(firstYaw,firstPitch,dx,dy);owner.base.rotation.y=firstYaw;updateFirstCamera()}
 function up(e){const start=clickStart;clickStart=null;dragPoint=null;if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>6)return;
  const r=renderer.domElement.getBoundingClientRect();mouse.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mouse,camera);if(area==='range'){const chessItem=ray.intersectObjects(rangeWing.chessSet.picks,false)[0];if(chessItem?.object.userData.chessSquare){onChessSquare(chessItem.object.userData.chessSquare);return}const item=ray.intersectObjects(rangeWing.equipmentPickables,false)[0];if(item?.object.userData.gearKind){onGearSelect(item.object.userData.gearKind);return}}if(ray.intersectObject(desks.media.pick,false).length){mediaMode=mediaMode==='game'?'tv':'game';return}const hit=ray.intersectObjects(pickables,false)[0];if(hit?.object.userData.agentId)onSelect(hit.object.userData.agentId)}
 function cancelLook(){dragPoint=null;clickStart=null}
 renderer.domElement.addEventListener('pointerdown',down);renderer.domElement.addEventListener('pointermove',moveLook);renderer.domElement.addEventListener('pointerup',up);renderer.domElement.addEventListener('pointercancel',cancelLook);
 function resize(){let w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);quality.resize(w,h);const aspect=w/h,half=Math.max(14.1,21.3/aspect);overview.left=-half*aspect;overview.right=half*aspect;overview.top=half;overview.bottom=-half;overview.updateProjectionMatrix();perspective.aspect=aspect;perspective.updateProjectionMatrix()}const ro=new ResizeObserver(resize);ro.observe(host);resize();
 function setLighting(mode){lightMode=mode;let hr=Number(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Manila',hour:'numeric',hourCycle:'h23'}).format(new Date()));let v=resolveRoomLight(mode,hr);const signature=v+'-'+area;if(signature===lastLighting)return;lastLighting=signature;desks.setSky(v==='off'?'night':v);if(v==='off'){ambient.intensity=.31;sun.intensity=.12;sun.color.set('#92addc');fill.intensity=.26}else if(v==='basement'){ambient.intensity=1.35;sun.intensity=1.50;sun.color.set('#f5deb3');fill.intensity=1.75}else if(v==='day'){ambient.intensity=1.20;sun.intensity=2.10;sun.color.set('#ffe3ab');fill.intensity=.75}else if(v==='evening'){ambient.intensity=1.05;sun.intensity=1.65;sun.color.set('#ffc18b');fill.intensity=.65}else{ambient.intensity=.75;sun.intensity=.65;sun.color.set('#b8c9ed');fill.intensity=.85}if(area==='range'){ambient.intensity*=.78;sun.intensity*=.67;fill.intensity*=.90}scene.traverse(o=>{if(!o.userData.roomFixture||!o.material)return;const m=o.material;if(m.emissive){if(o.userData.normalGlow===undefined)o.userData.normalGlow=m.emissiveIntensity;m.emissiveIntensity=v==='off'?0:o.userData.normalGlow;}else if(m.color){if(!o.userData.normalColor)o.userData.normalColor=m.color.clone();m.color.copy(v==='off'?new THREE.Color('#35414b'):o.userData.normalColor)}});host.parentElement.dataset.light=v}
 function seat(c,status,time){c.mug.visible=false;c.book.visible=false;c.controller.visible=false;const isWorking=status==='working';c.sitting=true;c.body.position.y=-.11;c.body.rotation.y=0;c.base.rotation.y=c.d.yaw??0;for(let i=0;i<2;i++){c.legs[i].rotation.x=-Math.PI/2.45;c.arms[i].rotation.x=-(isWorking?1.00+Math.sin(time*12+i*2)*.10:.5)}c.head.rotation.x=isWorking?.11:0;c.halo.visible=c.agent.id===selected}
 function stand(c,moving,time){c.mug.visible=false;c.book.visible=false;c.controller.visible=false;c.sitting=false;c.body.position.y=moving?Math.abs(Math.sin(time*8))*.035:0;c.body.rotation.y=0;c.head.rotation.x=0;for(let i=0;i<2;i++){const s=moving?Math.sin(time*9+i*Math.PI)*.48:0;c.legs[i].rotation.x=s;c.arms[i].rotation.x=-s*.75;c.arms[i].rotation.z=0}c.halo.visible=c.agent.id===selected}
 function routeSocial(c,activity){const atDesk=c.base.position.distanceTo(c.d.seat)<.2;const start=atDesk?c.d.exit:c.base.position;const path=walkRoute(start,vector(activity.x,activity.z));return path.length?[...(atDesk?routeFromDesk(c.d):[]),...path]:[]}
 function interact(c,act,t){stand(c,false,t);c.base.rotation.y=act.yaw;
  if(act.kind==='roam'){c.head.rotation.y=Math.sin(t*.7)*.13;}else if(act.kind==='chat'){const phase=t*2.4+c.agent.name.length;const speaking=Math.sin(phase)>0;c.head.rotation.x=Math.sin(t*2)*.07;c.head.rotation.y=Math.sin(t*1.7)*.09;c.arms[0].rotation.x=speaking?-.55-.3*Math.sin(t*4):-.12;c.arms[1].rotation.x=speaking?-.22:-.08}
  else if(act.kind==='coffee'){c.mug.visible=true;c.arms[1].rotation.x=-.6-.55*Math.max(0,Math.sin(t*1.45));c.head.rotation.x=Math.max(0,Math.sin(t*1.45))*.1}
  else if(act.kind==='reading'){c.book.visible=true;c.arms[0].rotation.x=-.85;c.arms[1].rotation.x=-.85;c.head.rotation.x=.23+Math.sin(t*.7)*.035;c.book.rotation.x=.14+Math.sin(t*.9)*.025}
  else if(act.kind==='lounge'||act.kind==='game'){c.sitting=true;c.body.position.y=-.04;c.legs.forEach(l=>l.rotation.x=-Math.PI/2.6);c.arms.forEach((a,i)=>a.rotation.x=act.kind==='game'?-.65+Math.sin(t*3+i)*.08:-.22);c.head.rotation.x=Math.sin(t*.6)*.05;c.controller.visible=act.kind==='game'}
 }
 let prev=performance.now(),last=0,lastArcadeTick=0,doorStates=doors.map(()=>({progress:0,hold:0})),doorProgress=doors.map(()=>0);const tmp=new Vector3();let socialEpoch='',socialRoster='',socialPlan={},idleElapsed=ROAM_DESK_SECONDS-8,lastShadow='',shadowAt=0;function loop(now){if(disposed)return;raf=requestAnimationFrame(loop);const dt=Math.min((now-prev)/1000,.06);prev=now;const t=now/1000;const positions=[owner.base.position,justus.base.position,samurai.base.position,...Object.values(chars).map(c=>c.base.position)];doorStates=advanceDoors(doorStates,positions.map(p=>[p.x,p.z]),dt);doorProgress=doorStates.map(d=>d.progress);desks.setDoor(doorProgress);if(firstPerson)updateFirstCamera();else controls.update();if(now-last>1000){setLighting(lightMode);updateClock();last=now};const allStates=getAgents(),states=allStates.filter(a=>!a.companion);if(motion)idleElapsed+=dt;const cycle=Math.floor(idleElapsed/ROAM_CYCLE_SECONDS),phase=idleElapsed%ROAM_CYCLE_SECONDS>=ROAM_DESK_SECONDS?'break':'desk',epoch=cycle+phase,roster=states.map(a=>a.id+':'+a.status).join(',');if(epoch!==socialEpoch||roster!==socialRoster){socialEpoch=epoch;socialRoster=roster;socialPlan=planOccasionalRoam(states,idleElapsed)}for(const a of states){const c=chars[a.id];if(!c)continue;let s=a.status;
  if(c.status!==s){c.status=s;c.path=[];c.social=null;c.socialKey=''}
  const act=motion?socialPlan[a.id]:null;const wantsBreak=!!act&&canRoam(a);
  const key=wantsBreak?'break:'+act.kind+act.x+act.z:'desk';
  if(c.socialKey!==key){c.socialKey=key;c.social=wantsBreak?act:null;c.path=wantsBreak?routeSocial(c,act):routeToDesk(c.base.position,c.d)}
  if(!motion){c.base.position.copy(c.d.seat);seat(c,s,0)}
  else if(c.path.length){const target=c.path[0],delta=tmp.copy(target).sub(c.base.position);const len=delta.length();if(len<.06){if(routeStepClear(target.x,target.z,doorProgress)){c.base.position.copy(target);c.path.shift()}}else{const angle=Math.atan2(-delta.x,-delta.z);c.base.rotation.y=angle;const next=c.base.position.clone().addScaledVector(delta,Math.min(dt*1.75/len,1));if(routeStepClear(next.x,next.z,doorProgress))c.base.position.copy(next)}stand(c,true,t)}
  else if(!wantsBreak&&c.base.position.distanceTo(c.d.seat)<.12){seat(c,s,t)}
  else if(c.social&&canRoam(a)&&Math.hypot(c.base.position.x-c.social.x,c.base.position.z-c.social.z)<.2){interact(c,c.social,t)}else{stand(c,false,t)}
  const el=labels()[a.id];if(el){el.dataset.activity=(motion&&c.social&&canRoam(a)&&!c.path.length&&Math.hypot(c.base.position.x-c.social.x,c.base.position.z-c.social.z)<.2)?c.social.label:'';tmp.copy(c.base.position);tmp.y=c.sitting?1.65:1.83;tmp.project(camera);const w=host.clientWidth,h=host.clientHeight;el.style.transform='translate('+((tmp.x+1)*.5*w)+'px,'+((1-tmp.y)*.5*h)+'px) translate(-50%,-100%)';el.style.display=(tmp.z<1&&tmp.x>=-1&&tmp.x<=1&&tmp.y>=-1&&tmp.y<=1)?'flex':'none'}
 }
 const ownerMoving=keys.size>0||ownerPath.length>0;
 if(keys.size){const [dx,dz]=walkingVector(keys,firstYaw,firstPerson);if(dx||dz){const v=new Vector3(dx,0,dz);const pos=owner.base.position.clone().addScaledVector(v,dt*2.4);pos.x=THREE.MathUtils.clamp(pos.x,-6.4,RANGE_OFFSET+RANGE_RIGHT-.25);pos.z=THREE.MathUtils.clamp(pos.z,-4.8,EXT_FRONT-.32);const avatarPoints=[justus,samurai,...Object.values(chars)].map(c=>[c.base.position.x,c.base.position.z]);const stop=(x,z)=>manualBlocked(x,z,doorProgress,avatarPoints,.20);if(!stop(pos.x,pos.z))owner.base.position.copy(pos);else{if(!stop(pos.x,owner.base.position.z))owner.base.position.x=pos.x;if(!stop(owner.base.position.x,pos.z))owner.base.position.z=pos.z}owner.base.rotation.y=firstPerson?firstYaw:Math.atan2(-v.x,-v.z)}}
 else if(ownerPath.length){const dst=ownerPath[0],v=dst.clone().sub(owner.base.position),len=v.length();if(len<.06){if(routeStepClear(dst.x,dst.z,doorProgress)){owner.base.position.copy(dst);ownerPath.shift()}}else{owner.base.rotation.y=Math.atan2(-v.x,-v.z);if(firstPerson)firstYaw=owner.base.rotation.y;const next=owner.base.position.clone().addScaledVector(v,Math.min(dt*1.85/len,1));if(routeStepClear(next.x,next.z,doorProgress))owner.base.position.copy(next)}}
 if(ownerDesk&&!ownerPath.length&&owner.base.position.distanceTo(ownerGoal)<.10){if(!ownerSitting&&firstPerson)firstYaw=desks.keith.yaw;ownerSitting=true;owner.base.position.copy(ownerGoal);owner.base.rotation.y=desks.keith.yaw;owner.body.position.y=-.11;owner.legs.forEach(l=>l.rotation.x=-Math.PI/2.45);owner.arms.forEach(a=>a.rotation.x=-.55)}else{ownerSitting=false;owner.body.position.y=ownerMoving?Math.abs(Math.sin(t*8))*.035:0;owner.legs.forEach((l,i)=>l.rotation.x=ownerMoving?Math.sin(t*9+i*Math.PI)*.48:0);owner.arms.forEach((a,i)=>a.rotation.x=ownerMoving?-Math.sin(t*9+i*Math.PI)*.35:0)}

 // Drive the decorative samurai independently of the owner avatar, with office collision and door sensors.
 let robotMoving=false;
 if(pilotRobot&&robotKeys.size){const [dx,dz]=walkingVector(robotKeys);const p=samurai.base.position;const occupants=[owner,justus,...Object.values(chars)].map(c=>[c.base.position.x,c.base.position.z]);const [x,z]=samuraiStep([p.x,p.z],dx,dz,doorProgress,occupants,dt);const delta=new Vector3(x-p.x,0,z-p.z);robotMoving=delta.lengthSq()>1e-7;
 if(dx||dz)samurai.base.rotation.y=Math.atan2(-dx,-dz);if(robotMoving){p.set(x,0,z);controls.target.add(delta);camera.position.add(delta);controls.update()}}
 samurai.animate(t,robotMoving,pilotRobot);host.dataset.robotPilot=pilotRobot?'on':'off';host.dataset.robotPosition=samurai.base.position.x.toFixed(2)+','+samurai.base.position.z.toFixed(2);host.dataset.robotWalking=robotMoving?'yes':'no';
 // Justus's visual companion uses the same navigable floor and door sensors.
 // His animated proximity never implies that an actual legal assignment is active.
 const jpos=justus.base.position,opos=owner.base.position;
 if(companionOn&&motion){
   companionClock-=dt;
   if(companionClock<=0){
    companionClock=.38;
    const occupied=Object.values(chars).map(c=>[c.base.position.x,c.base.position.z]);
    const route=companionRoute([jpos.x,jpos.z],[opos.x,opos.z],owner.base.rotation.y,occupied);
    if(route.length)companionPath=route.map(([x,z])=>vector(x,z));else if(jpos.distanceTo(opos)<1.55)companionPath=[];
   }
   if(companionPath.length){
     const target=companionPath[0],delta=target.clone().sub(jpos),len=delta.length();
     if(len<.055){if(routeStepClear(target.x,target.z,doorProgress)&&target.distanceTo(opos)>.66){jpos.copy(target);companionPath.shift()}}
     else{const next=jpos.clone().addScaledVector(delta,Math.min(1,dt*2.35/len));if(routeStepClear(next.x,next.z,doorProgress)&&next.distanceTo(opos)>.66){jpos.copy(next);justus.base.rotation.y=Math.atan2(-delta.x,-delta.z);justus.animate(t,true,motion,selected==='justus')}else justus.animate(t,false,motion,selected==='justus')}
   }else{justus.animate(t,false,motion,selected==='justus');justus.base.rotation.y=Math.atan2(jpos.x-opos.x,jpos.z-opos.z)}
 }else if(!companionOn){
   // Reception is the default parking station; Return uses the same door-aware scenic path.
   if(!motion){companionPath=[];jpos.copy(justusHome)}
   else if(jpos.distanceTo(justusHome)>.055){
    if(!companionPath.length)companionPath=walkRoute(jpos,justusHome);
    if(companionPath.length){
     const target=companionPath[0],delta=target.clone().sub(jpos),len=delta.length();
     if(len<.055){if(routeStepClear(target.x,target.z,doorProgress)){jpos.copy(target);companionPath.shift()}}
     else{const next=jpos.clone().addScaledVector(delta,Math.min(1,dt*2.35/len));if(routeStepClear(next.x,next.z,doorProgress)&&next.distanceTo(opos)>.66){jpos.copy(next);justus.base.rotation.y=Math.atan2(-delta.x,-delta.z)}}
    }
   }else{companionPath=[];justus.base.rotation.y=Math.PI}
   justus.animate(t,companionPath.length>0,motion,selected==='justus')
 }else{companionPath=[];justus.animate(t,false,motion,selected==='justus')}
 const atReception=jpos.distanceTo(justusHome)<.08;
 const jEl=labels().justus;if(jEl){jEl.dataset.activity=companionOn?(motion?'Hovering nearby · simulated':'Hovering in place · simulated'):(atReception?'At reception · simulated':'Returning to reception · simulated');tmp.copy(jpos);tmp.y=justus.body.position.y+.48;tmp.project(camera);jEl.style.transform='translate('+((tmp.x+1)*.5*host.clientWidth)+'px,'+((1-tmp.y)*.5*host.clientHeight)+'px) translate(-50%,-100%)';jEl.style.display=tmp.z<1&&Math.abs(tmp.x)<1&&Math.abs(tmp.y)<1?'flex':'none'}
 host.dataset.atlasPosition=chars.atlas.base.position.x.toFixed(2)+','+chars.atlas.base.position.z.toFixed(2);host.dataset.ownerPosition=opos.x.toFixed(2)+','+opos.z.toFixed(2);host.dataset.ownerWalking=ownerPath.length?'yes':'no';host.dataset.justusAvatar='floating-drone';host.dataset.justusLocation=atReception?'reception':companionOn?'following':'returning';host.dataset.justusHoverHeight=justus.body.position.y.toFixed(2);host.dataset.justusArea=roomAt(jpos.x,jpos.z);host.dataset.justusDistance=jpos.distanceTo(opos).toFixed(2);
 if(bow.visible&&!ownerMoving){owner.arms[0].rotation.x=-.72;owner.arms[0].rotation.z=-.13}else owner.arms[0].rotation.z=0;const newArea=roomAt(owner.base.position.x,owner.base.position.z);if(newArea!==area){area=newArea;host.dataset.area=area;onAreaChange(area)}gear.advance(area==='range'?now:Infinity);const fxOn=ribbons.advance(area==='range'?now:Infinity);host.dataset.arcadeEffect=fxOn?'active':'idle';if(area==='range'&&gear.kind()&&!ownerMoving){owner.arms[1].rotation.x=-.70;}const tokenPosition=rangeWing.updateArcade(dt,area==='range');if(area==='range'&&now-lastArcadeTick>60){onArcadeTick(tokenPosition);lastArcadeTick=now}if(firstPerson)updateFirstCamera();const oel=labels().owner;if(oel){tmp.copy(owner.base.position);tmp.y=ownerSitting?1.65:1.83;tmp.project(camera);oel.style.transform='translate('+((tmp.x+1)*.5*host.clientWidth)+'px,'+((1-tmp.y)*.5*host.clientHeight)+'px) translate(-50%,-100%)';oel.style.display=!firstPerson&&tmp.z<1&&Math.abs(tmp.x)<1&&Math.abs(tmp.y)<1?'flex':'none'}
 const gamer=Object.values(chars).some(c=>c.social?.kind==='game'&&c.sitting&&!c.path.length);desks.media.drawMedia(t,gamer,mediaMode);host.dataset.globeAngle=desks.media.animateGlobe(dt,motion).toFixed(3);
 const signature=shadowSignature(positions,doorProgress,lastLighting+'|'+firstPerson,ownerSitting+'|'+motion+'|'+Object.values(chars).map(c=>c.sitting+':'+c.status).join(','));
 const active=robotMoving||motion&&(ownerMoving||Object.values(chars).some(c=>c.path.length||c.status==='working'||(c.social&&!c.path.length))||companionPath.length);
 if(signature!==lastShadow||(active&&now-shadowAt>110)){renderer.shadowMap.needsUpdate=true;lastShadow=signature;shadowAt=now}
 host.dataset.shadowCache=active?'updating':'cached';
 quality.render(camera)}raf=requestAnimationFrame(loop);
 function zoom(f){if(camera.isOrthographicCamera){camera.zoom=THREE.MathUtils.clamp(camera.zoom/f,controls.minZoom,controls.maxZoom);camera.updateProjectionMatrix()}else camera.position.sub(controls.target).multiplyScalar(f).add(controls.target);controls.update()}
 function rotate(v){const off=camera.position.clone().sub(controls.target);off.applyAxisAngle(new Vector3(0,1,0),v);camera.position.copy(controls.target).add(off);controls.update()}
 return {zoom,rotate,setCompanion:v=>{companionOn=!!v;companionClock=0;companionPath=[]},setArmor:v=>ownerArmor.visible(!!v),setBow:v=>{bow.visible=!!v},setGear:k=>gear.select(k),getToken:()=>rangeWing.tokenPos(),setMatch:match=>rangeWing.updateScore(match),setChess:state=>rangeWing.chessSet.update(state),focusChess(){if(firstPerson)return;const x=RANGE_OFFSET-4.65;controls.minDistance=2.0;controls.target.set(x,.62,3.45);camera.position.set(x+.92,3.10,4.78);camera.zoom=5;camera.updateProjectionMatrix();controls.update()},arcadeHit:(hit,style,mode)=>{rangeWing.celebrate(hit,style);if(['handgun','rifle','heavy','precision','bow'].includes(style)){owner.base.updateMatrixWorld(true);const start=owner.base.position.clone();start.y=1.03;const destination=rangeWing.arcadeEndpoint(hit);ribbons.play(start,destination,style,mode)}},rotateDisplay:step=>rangeWing.rotateDisplay(step),moveDrone:(axis,step)=>rangeWing.moveDrone(axis,step),resetDrone:()=>rangeWing.resetDrone(),focusDisplay(kind){if(firstPerson)return;controls.minDistance=5.5;const loc=kind==='range'?[RANGE_OFFSET-4.65,1.7,-3.5]:kind==='turret'?[RANGE_OFFSET+3.65,1.8,2.36]:kind==='rack'?[RANGE_OFFSET+4.88,1.9,-1.55]:[RANGE_OFFSET,1.8,1.15];controls.target.set(...loc);camera.position.set(loc[0]+5,loc[1]+4,loc[2]+6);camera.zoom=3;camera.updateProjectionMatrix();controls.update()},costumeEffect:mode=>area==='range'&&gear.pulse(mode),inspectCostume(){if(firstPerson)return false;controls.minDistance=5.5;controls.target.set(owner.base.position.x,.85,owner.base.position.z);camera.position.set(owner.base.position.x+4.4,3.3,owner.base.position.z+4.4);camera.zoom=3;camera.updateProjectionMatrix();controls.update();return true},setRobotPilot,dockRobot,focusRobot,goToDesk,walkOwner,goToLounge,goToBathroom,goToGallery,goToAtlas,toggleMedia:()=>{mediaMode=mediaMode==='game'?'tv':'game';return mediaMode},setFirstPerson,setMoveKey,goToRange,goToOffice,reset(){if(firstPerson){firstYaw=owner.base.rotation.y;firstPitch=0;updateFirstCamera()}else{controls.minDistance=5.5;camera.position.set(...overviewHome);controls.target.set(...overviewFocus);camera.zoom=1;camera.updateProjectionMatrix();controls.update()}},setLighting,setMotion(v){motion=v;for(const c of Object.values(chars)){c.status=null;c.path=[];c.social=null;c.socialKey=''}},setSelected(v){selected=v},dispose(){disposed=true;cancelAnimationFrame(raf);ro.disconnect();window.removeEventListener('keydown',keydown);window.removeEventListener('keyup',keyup);window.removeEventListener('blur',blur);controls.dispose();renderer.domElement.removeEventListener('pointerdown',down);renderer.domElement.removeEventListener('pointerup',up);renderer.domElement.removeEventListener('pointermove',moveLook);renderer.domElement.removeEventListener('pointercancel',cancelLook);renderer.domElement.removeEventListener('webglcontextlost',lost);scene.traverse(o=>{if(o.isMesh)o.geometry.dispose()});quality.dispose();renderer.dispose();renderer.domElement.remove()}};
}
