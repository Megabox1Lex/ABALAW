import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {AGENTS} from './status.js';
import {planIdle} from './idle.js';
import {clockAngles} from './clock.js';
import {route as routeXY,blocked} from './navigation.js';
const {BoxGeometry,MeshStandardMaterial,Mesh,Group,Vector3,Color}=THREE;
const materials=new Map();
function mat(color,roughness=.85){const k=color+roughness;if(!materials.has(k))materials.set(k,new MeshStandardMaterial({color,roughness}));return materials.get(k)}
function box(p,x,y,z,w,h,d,c){const m=new Mesh(new BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;p.add(m);return m}
function cyl(p,x,y,z,r1,r2,h,c,n=12){const m=new Mesh(new THREE.CylinderGeometry(r1,r2,h,n),mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;p.add(m);return m}
function sphere(p,x,y,z,r,c,s=1){const m=new Mesh(new THREE.SphereGeometry(r,12,8),mat(c));m.position.set(x,y,z);m.scale.y=s;m.castShadow=true;p.add(m);return m}
const wood='#69452c',dark='#3e2a20',cream='#ddc69c',brass='#c9a25d',green='#355b4b';
function group(p,x=0,y=0,z=0){const g=new Group();g.position.set(x,y,z);p.add(g);return g}
function lamp(p,x,y,z){cyl(p,x,y+.02,z,.135,.135,.04,brass);cyl(p,x,y+.18,z,.026,.026,.31,brass);cyl(p,x,y+.38,z,.09,.19,.19,'#f0d6a4',10)}
function books(p,x,y,z,w=1.3){for(let i=0;i<8;i++){const h=.22+(i%3)*.07;box(p,x-w/2+(i+.45)*w/8,y+h/2,z,w/9,h,.24,['#6d3838','#30483e','#c1a166','#795739','#3f5870','#7a5d4b'][i%6]);box(p,x-w/2+(i+.45)*w/8,y+h*.7,z+.126,w/10,.018,.006,'#d1b885')}}
function bookshelf(p,x,z,w=2.1){box(p,x,1.18,z,w,2.35,.38,dark);for(let j=0;j<5;j++){box(p,x,.18+j*.45,z+.05,w-.15,.08,.52,wood);books(p,x,.22+j*.45,z+.17,w-.21)}box(p,x,2.41,z,w+.16,.1,.53,wood);box(p,x-w/2+.05,1.2,z+.04,.10,2.35,.48,wood);box(p,x+w/2-.05,1.2,z+.04,.10,2.35,.48,wood)}
function laptop(p,x,y,z,yaw=0,scale=1){const g=group(p,x,y,z);g.rotation.y=yaw;g.scale.setScalar(scale);
 box(g,0,.026,0,.69,.055,.47,'#353b3d');box(g,0,.058,.08,.60,.016,.29,'#6a7271');for(let row=0;row<4;row++)for(let col=0;col<9;col++)box(g,-.25+col*.062,.069,.005+row*.044,.048,.006,.032,'#c2c5bd');box(g,0,.068,.178,.22,.008,.08,'#909997');
 const hinge=group(g,0,.06,-.215);hinge.rotation.x=-.18;box(hinge,0,.21,0,.69,.42,.049,'#313a3b');box(hinge,0,.21,.028,.615,.35,.012,'#264744');for(let i=0;i<4;i++)box(hinge,-.15+(i%2)*.025,.32-i*.065,.036,.29+(i%2)*.13,.025,.006,i%2?'#91ac92':'#e3ce9f');
}
function chair(p,x,z,color,yaw=0){const c=group(p,x,0,z);c.rotation.y=yaw;cyl(c,0,.065,0,.27,.27,.07,'#283730');cyl(c,0,.28,0,.06,.06,.35,'#38423a');box(c,0,.48,0,.57,.12,.53,color);box(c,0,.79,.27,.57,.55,.11,color);for(const q of [-.35,.35]){box(c,q,.65,0,.08,.10,.42,dark);box(c,q,.56,-.06,.05,.19,.05,dark)}return c}
function sign(p,text,x,y,z,w=1.6,h=.25,angle=0){const cn=document.createElement('canvas');cn.width=768;cn.height=160;const ctx=cn.getContext('2d');ctx.fillStyle='#392a21';ctx.fillRect(0,0,768,160);ctx.strokeStyle='#c9a25d';ctx.lineWidth=7;ctx.strokeRect(12,12,744,136);ctx.fillStyle='#f1d5a1';ctx.font='bold 52px Georgia';ctx.textAlign='center';ctx.fillText(text,384,99);const tex=new THREE.CanvasTexture(cn);tex.colorSpace=THREE.SRGBColorSpace;const m=new Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.y=angle;p.add(m);return m}
function partnerDesk(p){const g=group(p,0,0,-3.85);g.rotation.y=Math.PI;const wide=2.78;
 box(g,0,.86,0,wide,.14,.95,'#4d3021');box(g,0,.95,-.45,wide-.10,.05,.042,brass);box(g,0,.49,-.43,wide-.18,.62,.085,'#694522');box(g,0,.49,-.482,wide-.40,.46,.025,'#4c3022');
 for(const X of [-.95,.95]){box(g,X,.44,-.02,.58,.75,.64,dark);for(let i=0;i<3;i++){box(g,X,.24+i*.21,.31,.48,.18,.035,'#65422e');box(g,X,.24+i*.21,.335,.12,.035,.025,brass)}}laptop(g,-.22,.94,-.09,0,1.07);lamp(g,1.12,.94,-.22);box(g,-1.05,.97,-.02,.34,.06,.25,'#b28e53');box(g,-1.05,1.043,-.02,.31,.07,.22,'#7a3e3e');sign(g,'ATTY. KEITH',0,.72,-.493,1.20,.18,Math.PI);chair(g,0,.78,'#233a50',0);
 return {seat:new Vector3(0,0,-4.63),exit:new Vector3(1.92,0,-4.63),yaw:Math.PI};
}
function boardroom(p){const g=group(p,0,0,-.55);
 // One long conference table with a restrained inlaid centre strip.
 box(g,0,.84,0,6.65,.17,1.68,'#765032');box(g,0,.744,0,6.40,.06,1.43,'#503624');box(g,0,.936,0,6.30,.016,.085,'#c19b5f');for(const X of [-2.50,0,2.50]){box(g,X,.36,0,.24,.70,1.02,dark);box(g,X,.08,0,.60,.16,1.23,dark)}
 const stations=[
 {id:'iris',x:-1.75,z:-1.48,deskX:-1.75,deskZ:-.57,yaw:Math.PI,exit:[-1.75,-2.55]},
 {id:'themis',x:1.75,z:-1.48,deskX:1.75,deskZ:-.57,yaw:Math.PI,exit:[1.75,-2.55]},
 {id:'chronos',x:-1.75,z:1.48,deskX:-1.75,deskZ:.57,yaw:0,exit:[-1.75,1.55]},
 {id:'athena',x:1.75,z:1.48,deskX:1.75,deskZ:.57,yaw:0,exit:[1.75,1.55]},
 {id:'lex',x:3.94,z:0,deskX:2.93,deskZ:0,yaw:Math.PI/2,exit:[4.72,-.55]}
 ];const result={};
 for(const s of stations){const a=AGENTS.find(v=>v.id===s.id);chair(g,s.x,s.z,a.color,s.yaw);laptop(g,s.deskX,.94,s.deskZ,s.yaw,.87);const note=group(g,s.deskX,.955,s.deskZ);note.rotation.y=s.yaw;box(note,.47,0,.12,.21,.018,.25,'#f2e5c9');box(note,.47,.015,.1,.16,.005,.012,'#9d8e70');result[s.id]={seat:new Vector3(s.x,0,s.z-.55),exit:new Vector3(s.exit[0],0,s.exit[1]),yaw:s.yaw}}
 return result;
}
function coffee(p){const g=group(p,5.05,0,3.85);box(g,0,.49,0,2.15,.98,.65,wood);box(g,0,1.02,0,2.25,.1,.78,cream);for(let i=-3;i<=3;i++)box(g,i*.28,.50,.336,.055,.86,.035,brass);box(g,-.48,1.36,-.09,.68,.62,.52,'#344740');box(g,-.48,1.49,.19,.56,.22,.03,'#bbbec0');box(g,-.48,1.20,.21,.43,.08,.12,'#a4a5a1');cyl(g,-.48,1.13,.19,.08,.06,.14,'#f3e5cb');for(let i=0;i<3;i++)cyl(g,.38+i*.22,1.1,.09,.075,.065,.13,'#f0dcc0');cyl(g,-.65,.29,.99,.19,.16,.55,dark);cyl(g,-.65,.59,.99,.27,.27,.1,cream);cyl(g,.2,.29,.99,.19,.16,.55,dark);cyl(g,.2,.59,.99,.27,.27,.1,cream)}
function waitingArea(p){const g=group(p,-4.78,0,3.60);box(g,0,.015,.23,3.55,.035,2.73,'#829086');
 // Sofa, two individual visitor seats, and a reading table near the entrance.
 box(g,0,.34,-.75,2.68,.52,.80,'#dcc39f');box(g,0,.71,-1.09,2.70,.58,.18,'#b9a283');for(const x of [-1.23,1.23])box(g,x,.61,-.73,.22,.43,.80,'#c4a982');for(const x of [-.69,.69])box(g,x,.59,-.62,1.15,.13,.61,'#edddc3');
 for(const [x,rot] of [[-1.14,-Math.PI/3],[1.14,Math.PI/3]]){const c=group(g,x,0,.97);c.rotation.y=rot;box(c,0,.34,0,.79,.54,.72,'#c9b38e');box(c,0,.70,.33,.79,.64,.16,'#b6a07b');for(const q of [-.36,.36])box(c,q,.60,0,.12,.42,.65,'#b69d79');box(c,0,.64,-.04,.57,.13,.57,'#f0ddbc')}
 box(g,0,.20,.54,1.28,.36,.70,'#513824');box(g,0,.43,.54,1.40,.12,.82,'#8c633d');box(g,-.28,.51,.59,.31,.035,.24,'#d3b17e');box(g,.04,.52,.51,.30,.03,.24,'#425e52');cyl(g,.43,.55,.62,.10,.08,.17,'#f1e4ce');
 const placard=group(g,1.47,0,-1.03);box(placard,0,.40,0,.05,.8,.05,brass);box(placard,0,.82,0,1.34,.28,.08,'#3d2a21');sign(placard,'CLIENT WAITING',0,.82,.045,1.32,.26);
}
function logoTexture(){const c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d');x.clearRect(0,0,1024,256);x.fillStyle='#edcb8b';x.textAlign='center';x.font='bold 98px Georgia';x.fillText('ABALAW',512,118);x.font='bold 23px sans-serif';x.letterSpacing='4px';x.fillText('TEAM LEX  •  VIRTUAL OFFICE',512,174);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function buildRoom(p){
 box(p,0,-.28,0,14.2,.52,11.3,'#513824');
 for(let i=0;i<15;i++)for(let j=0;j<11;j++){const z=-5.0+j;box(p,-6.6+i*.94,-.013,z,.93,.045,.985,['#c69e68','#d2af7c','#bd925d','#d6b583'][((i*17+j*7)%4)])}
 box(p,0,1.75,-5.56,14.2,3.5,.18,'#bfb99e');box(p,-7.04,1.75,0,.17,3.5,11.2,'#c4bba1');box(p,0,.08,-5.43,14,.16,.10,wood);box(p,-6.93,.08,0,.10,.16,11.1,wood);
 // Back wall cabinetry plus a brass sign wall.
 bookshelf(p,-5.35,-5.19,2.55);bookshelf(p,-2.68,-5.19,2.28);bookshelf(p,2.7,-5.19,2.30);bookshelf(p,5.35,-5.19,2.56);
 box(p,0,2.67,-5.40,2.98,1.24,.095,'#423328');const logo=new Mesh(new THREE.PlaneGeometry(2.8,.7),new THREE.MeshBasicMaterial({map:logoTexture(),transparent:true}));logo.position.set(0,2.76,-5.337);p.add(logo);box(p,0,2.16,-5.30,1.5,.026,.02,brass);
 // Window recess: sky and office mullions on side wall.
 for(const z of [-2.8,.1]){box(p,-6.93,2.02,z,.063,1.68,2.3,wood);box(p,-6.89,2.02,z,.025,1.52,2.12,'#a8cbd0');box(p,-6.86,1.59,z,.025,.68,2.06,'#b9d2bf');box(p,-6.83,2.02,z,.07,1.64,.08,wood);box(p,-6.83,2.02,z,.07,.08,2.2,wood);box(p,-6.76,1.19,z,.36,.11,2.45,cream)}
 box(p,-6.92,1.05,3.67,.09,2.1,1.28,wood);sphere(p,-6.82,1.05,4.14,.05,brass);
 // Clock displayed on left near door
 const clock=group(p,-6.81,2.65,3.6);clock.rotation.z=-Math.PI/2;cyl(clock,0,0,0,.34,.34,.075,dark,48);cyl(clock,0,.039,0,.32,.32,.025,brass,48);cyl(clock,0,.053,0,.295,.295,.018,'#f3e2b9',48);
 for(let i=0;i<12;i++){const tick=group(clock,0,.067,0);tick.rotation.y=-i*Math.PI/6;box(tick,-.263,0,0,i%3===0?.051:.026,.010,i%3===0?.018:.011,dark)}
 const hourHand=group(clock,0,.08,0),minuteHand=group(clock,0,.093,0),secondHand=group(clock,0,.105,0);
 box(hourHand,-.072,0,0,.144,.014,.033,'#362922');box(minuteHand,-.104,0,0,.208,.010,.022,'#362922');box(secondHand,-.116,0,0,.232,.010,.011,'#a83d37');cyl(clock,0,.117,0,.025,.025,.018,brass,14);
 waitingArea(p);coffee(p);const result=boardroom(p);result.keith=partnerDesk(p);result.clock={hourHand,minuteHand,secondHand};return result;
}
function person(p,a){const base=group(p);const body=group(base);const skin=a.skin;const owl=a.id==='lex';
 const torso=box(body,0,.65,0,.43,.46,.27,a.color);box(body,0,.65,-.147,.17,.42,.025,owl?'#edc482':'#f5ebd4');if(!owl)box(body,0,.69,-.166,.045,.25,.02,a.id==='keith'?'#a72842':'#6b3e39');if(a.id==='keith'){for(const [x,rot] of [[-.11,.36],[.11,-.36]]){const lapel=box(body,x,.76,-.168,.095,.23,.021,'#192a40');lapel.rotation.z=rot}box(body,0,.51,-.17,.035,.035,.024,brass);}
 const head=group(body,0,1.08,0);box(head,0,.065,0,.43,.39,.40,skin);
 if(owl){box(head,0,.25,0,.50,.15,.40,'#be873c');for(const x of [-.17,.17]){const ear=box(head,x,.36,.02,.14,.18,.18,'#b67e33');ear.rotation.z=x>0?-.18:.18;box(head,x,.08,-.21,.235,.235,.06,'#f4d897');box(head,x,.07,-.25,.09,.09,.04,'#392f25');box(head,x,.16,-.26,.23,.025,.025,dark);box(head,x,-.035,-.26,.23,.025,.025,dark);box(head,x-.105,.065,-.26,.027,.20,.025,dark);box(head,x+.105,.065,-.26,.027,.20,.025,dark)}box(head,0,.015,-.275,.11,.09,.10,'#e5a534');box(head,0,.075,-.276,.12,.024,.024,dark)}
 else{const hair=a.id==='keith'?'#262424':['#263638','#4f2d27','#3c2822','#4c3430'][AGENTS.indexOf(a)-1]||'#262424';box(head,0,.24,.02,.45,.13,.43,hair);box(head,0,.09,.15,.45,.27,.14,hair);for(const x of [-.237,.237])box(head,x,.06,.01,.05,.18,.16,skin);for(const x of [-.11,.11])box(head,x,.07,-.211,.065,.07,.028,'#2d2925');box(head,0,-.025,-.212,.10,.021,.02,'#9b5c4e');if(a.id==='iris')for(const x of [-.25,.25])box(head,x,.09,0,.07,.22,.24,a.color);if(a.id==='themis'||a.id==='athena'){box(head,-.21,.02,.10,.11,.35,.35,hair);box(head,.21,.02,.10,.11,.35,.35,hair)}}
 const arms=[],legs=[];for(const x of [-.28,.28]){const arm=group(body,x,.80,0);box(arm,0,-.14,0,.13,.32,.15,a.color);box(arm,0,-.30,0,.125,.11,.14,skin);arms.push(arm)}
 for(const x of [-.13,.13]){const leg=group(body,x,.44,0);box(leg,0,-.16,0,.17,.34,.19,'#363c3a');box(leg,0,-.34,-.047,.20,.11,.28,dark);legs.push(leg)}
 const halo=cyl(base,0,.02,0,.38,.38,.025,a.color,24);halo.visible=false;
 const mug=group(arms[1],0,-.37,-.11);cyl(mug,0,0,0,.08,.065,.14,'#eee1ca',10);cyl(mug,0,.075,0,.06,.06,.012,'#664735',10);box(mug,.095,0,0,.05,.075,.035,'#eee1ca');mug.visible=false;
 const book=group(body,0,.65,-.29);const pageL=box(book,-.097,0,0,.185,.03,.25,'#f7e8c8'),pageR=box(book,.097,0,0,.185,.03,.25,'#f7e8c8');pageL.rotation.z=-.13;pageR.rotation.z=.13;for(let j=0;j<4;j++){box(book,-.095,.022,-.08+j*.048,.13,.007,.009,'#a09378');box(book,.095,.022,-.08+j*.048,.13,.007,.009,'#a09378')}book.visible=false;
 base.traverse(o=>{if(o.isMesh)o.userData.agentId=a.id});return {base,body,head,arms,legs,halo,mug,book}
}

function vector(x,z){return new Vector3(x,0,z)}
function walkRoute(from,to){return routeXY([from.x,from.z],[to.x,to.z]).map(([x,z])=>vector(x,z))}
function routeToDesk(pos,d){return [...walkRoute(pos,d.exit),d.seat.clone()]}
function routeFromDesk(d){return [d.exit.clone()]}
export function makeOffice(host,{onSelect,getAgents,labels}){
 const scene=new THREE.Scene(),room=group(scene);const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.17;host.appendChild(renderer.domElement);
 const camera=new THREE.PerspectiveCamera(36,1,.1,120);camera.position.set(15.2,15.8,17.8);const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,.45,0);controls.enableDamping=true;controls.dampingFactor=.08;controls.minDistance=12;controls.maxDistance=35;controls.maxPolarAngle=Math.PI/2.25;controls.minPolarAngle=.36;controls.enablePan=true;controls.update();
 const ambient=new THREE.HemisphereLight('#fff1d8','#6e6956',2.1);scene.add(ambient);const sun=new THREE.DirectionalLight('#ffe3ab',3.5);sun.position.set(-8,13,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:40});sun.shadow.bias=-.00018;scene.add(sun);const fill=new THREE.DirectionalLight('#d0e3ff',1.1);fill.position.set(9,8,-7);scene.add(fill);
 const desks=buildRoom(room);function updateClock(){const a=clockAngles();desks.clock.hourHand.rotation.y=a.hour;desks.clock.minuteHand.rotation.y=a.minute;desks.clock.secondHand.rotation.y=a.second}updateClock();const chars={};AGENTS.forEach((a,i)=>{let model=person(room,a),d=desks[a.id];model.base.position.copy(d.seat);chars[a.id]={...model,d,agent:a,status:null,sitting:false,path:[],social:null,socialKey:''}});
 const owner=person(room,{id:'keith',name:'Atty. Keith',color:'#233a50',skin:'#d8a780'});owner.base.position.set(1.84,0,-3.75);owner.base.rotation.y=Math.PI;let ownerDesk=false,ownerPath=[],ownerSitting=false;const keys=new Set();const ownerGoal=desks.keith.seat;function goToDesk(){ownerDesk=true;ownerPath=routeToDesk(owner.base.position,desks.keith)};function walkOwner(){ownerDesk=false;ownerPath=[];ownerSitting=false;owner.base.position.copy(desks.keith.exit);owner.base.rotation.y=Math.PI};function keydown(e){if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName))return;if(['w','a','s','d'].includes(e.key.toLowerCase())){e.preventDefault();keys.add(e.key.toLowerCase());if(ownerSitting)walkOwner();ownerDesk=false;ownerPath=[]}}function keyup(e){keys.delete(e.key.toLowerCase())};window.addEventListener('keydown',keydown);window.addEventListener('keyup',keyup);let selected='lex',motion=true,lightMode='auto',lastLighting='',raf=0,disposed=false;const ray=new THREE.Raycaster(),mouse=new THREE.Vector2(),pickables=[];for(const c of Object.values(chars))c.base.traverse(o=>{if(o.isMesh)pickables.push(o)});
 let clickStart;function down(e){clickStart=[e.clientX,e.clientY]}function up(e){if(!clickStart||Math.hypot(e.clientX-clickStart[0],e.clientY-clickStart[1])>6)return;const r=renderer.domElement.getBoundingClientRect();mouse.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mouse,camera);const hit=ray.intersectObjects(pickables,false)[0];if(hit?.object.userData.agentId)onSelect(hit.object.userData.agentId)}
 renderer.domElement.addEventListener('pointerdown',down);renderer.domElement.addEventListener('pointerup',up);
 function resize(){let w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w<h?48:36;camera.updateProjectionMatrix()}const ro=new ResizeObserver(resize);ro.observe(host);resize();
 function setLighting(mode){lightMode=mode;let hr=Number(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Manila',hour:'numeric',hourCycle:'h23'}).format(new Date()));let v=mode==='auto'?(hr<6||hr>=19?'night':hr>=17?'evening':'day'):mode;if(v===lastLighting)return;lastLighting=v;if(v==='day'){ambient.intensity=2.1;sun.intensity=3.5;sun.color.set('#ffe3ab');fill.intensity=1.1}else if(v==='evening'){ambient.intensity=1.6;sun.intensity=2.2;sun.color.set('#ffad65');fill.intensity=.8}else{ambient.intensity=.7;sun.intensity=.65;sun.color.set('#b8c9ed');fill.intensity=1.2}host.parentElement.dataset.light=v}
 function seat(c,status,time){c.mug.visible=false;c.book.visible=false;const isWorking=status==='working';c.sitting=true;c.body.position.y=-.11;c.body.rotation.y=0;c.base.rotation.y=c.d.yaw??0;for(let i=0;i<2;i++){c.legs[i].rotation.x=-Math.PI/2.45;c.arms[i].rotation.x=-(isWorking?1.00+Math.sin(time*12+i*2)*.10:.5)}c.head.rotation.x=isWorking?.11:0;c.halo.visible=c.agent.id===selected}
 function stand(c,moving,time){c.mug.visible=false;c.book.visible=false;c.sitting=false;c.body.position.y=moving?Math.abs(Math.sin(time*8))*.035:0;c.body.rotation.y=0;c.head.rotation.x=0;for(let i=0;i<2;i++){const s=moving?Math.sin(time*9+i*Math.PI)*.48:0;c.legs[i].rotation.x=s;c.arms[i].rotation.x=-s*.75}c.halo.visible=c.agent.id===selected}
 function routeSocial(c,activity){const atDesk=c.base.position.distanceTo(c.d.seat)<.2;const start=atDesk?c.d.exit:c.base.position;return [...(atDesk?routeFromDesk(c.d):[]),...walkRoute(start,vector(activity.x,activity.z))]}
 function interact(c,act,t){stand(c,false,t);c.base.rotation.y=act.yaw;
  if(act.kind==='chat'){const phase=t*2.4+c.agent.name.length;const speaking=Math.sin(phase)>0;c.head.rotation.x=Math.sin(t*2)*.07;c.head.rotation.y=Math.sin(t*1.7)*.09;c.arms[0].rotation.x=speaking?-.55-.3*Math.sin(t*4):-.12;c.arms[1].rotation.x=speaking?-.22:-.08}
  else if(act.kind==='coffee'){c.mug.visible=true;c.arms[1].rotation.x=-.6-.55*Math.max(0,Math.sin(t*1.45));c.head.rotation.x=Math.max(0,Math.sin(t*1.45))*.1}
  else if(act.kind==='reading'){c.book.visible=true;c.arms[0].rotation.x=-.85;c.arms[1].rotation.x=-.85;c.head.rotation.x=.23+Math.sin(t*.7)*.035;c.book.rotation.x=.14+Math.sin(t*.9)*.025}
  else if(act.kind==='lounge'){c.sitting=true;c.body.position.y=-.04;c.legs.forEach(l=>l.rotation.x=-Math.PI/2.6);c.arms.forEach(a=>a.rotation.x=-.22);c.head.rotation.x=Math.sin(t*.6)*.05}
 }
 let prev=performance.now(),last=0;const tmp=new Vector3();let socialEpoch=-1,socialRoster='',socialPlan={};function loop(now){if(disposed)return;raf=requestAnimationFrame(loop);const dt=Math.min((now-prev)/1000,.06);prev=now;const t=now/1000;controls.update();if(now-last>1000){setLighting(lightMode);updateClock();last=now};const states=getAgents();const epoch=Math.floor(t/24),roster=states.filter(a=>a.status==='idle'||a.status==='completed').map(a=>a.id).join(',');if(epoch!==socialEpoch||roster!==socialRoster){socialEpoch=epoch;socialRoster=roster;socialPlan=planIdle(states,epoch)}for(const a of states){const c=chars[a.id];if(!c)continue;let s=a.status;
  if(c.status!==s){c.status=s;c.path=[];c.social=null;c.socialKey='';if(s==='working'||s==='waiting'||s==='attention'){c.path=routeToDesk(c.base.position,c.d);if(c.base.position.distanceTo(c.d.seat)<.08)c.path=[]}}const act=socialPlan[a.id];if(act&&(s==='idle'||s==='completed')){const key=act.kind+act.x+act.z;if(c.socialKey!==key){c.socialKey=key;c.social=act;c.path=routeSocial(c,act)}}
  if(!motion){if(s==='working'||s==='waiting'||s==='attention'){c.base.position.copy(c.d.seat);seat(c,s,0)}else stand(c,false,0)}
  else if(c.path.length){const target=c.path[0],delta=tmp.copy(target).sub(c.base.position);const len=delta.length();if(len<.06){c.base.position.copy(target);c.path.shift()}else{const angle=Math.atan2(-delta.x,-delta.z);c.base.rotation.y=angle;c.base.position.addScaledVector(delta,Math.min(dt*1.75/len,1))}stand(c,true,t)}
  else if(['working','waiting','attention'].includes(s)){seat(c,s,t)}
  else if(c.social&&(s==='idle'||s==='completed')){interact(c,c.social,t)}else{stand(c,false,t)}
  const el=labels()[a.id];if(el){el.dataset.activity=(motion&&c.social&&['idle','completed'].includes(s)&&!c.path.length)?c.social.label:'';tmp.copy(c.base.position);tmp.y=c.sitting?1.65:1.83;tmp.project(camera);const w=host.clientWidth,h=host.clientHeight;el.style.transform='translate('+((tmp.x+1)*.5*w)+'px,'+((1-tmp.y)*.5*h)+'px) translate(-50%,-100%)';el.style.display=(tmp.z<1&&tmp.x>=-1&&tmp.x<=1&&tmp.y>=-1&&tmp.y<=1)?'flex':'none'}
 }
 const ownerMoving=keys.size>0||ownerPath.length>0;
 if(keys.size){const dx=Number(keys.has('d'))-Number(keys.has('a')),dz=Number(keys.has('s'))-Number(keys.has('w'));if(dx||dz){const v=new Vector3(dx,0,dz).normalize();const pos=owner.base.position.clone().addScaledVector(v,dt*2.4);pos.x=THREE.MathUtils.clamp(pos.x,-6.4,6.4);pos.z=THREE.MathUtils.clamp(pos.z,-4.8,5.1);const occupied=blocked(pos.x,pos.z,.16);if(!occupied)owner.base.position.copy(pos);owner.base.rotation.y=Math.atan2(-v.x,-v.z)}}
 else if(ownerPath.length){const dst=ownerPath[0],v=dst.clone().sub(owner.base.position),len=v.length();if(len<.06){owner.base.position.copy(dst);ownerPath.shift()}else{owner.base.rotation.y=Math.atan2(-v.x,-v.z);owner.base.position.addScaledVector(v,Math.min(dt*1.85/len,1))}}
 if(ownerDesk&&!ownerPath.length){ownerSitting=true;owner.base.position.copy(ownerGoal);owner.base.rotation.y=desks.keith.yaw;owner.body.position.y=-.11;owner.legs.forEach(l=>l.rotation.x=-Math.PI/2.45);owner.arms.forEach(a=>a.rotation.x=-.55)}else{ownerSitting=false;owner.body.position.y=ownerMoving?Math.abs(Math.sin(t*8))*.035:0;owner.legs.forEach((l,i)=>l.rotation.x=ownerMoving?Math.sin(t*9+i*Math.PI)*.48:0);owner.arms.forEach((a,i)=>a.rotation.x=ownerMoving?-Math.sin(t*9+i*Math.PI)*.35:0)}
 const oel=labels().owner;if(oel){tmp.copy(owner.base.position);tmp.y=ownerSitting?1.65:1.83;tmp.project(camera);oel.style.transform='translate('+((tmp.x+1)*.5*host.clientWidth)+'px,'+((1-tmp.y)*.5*host.clientHeight)+'px) translate(-50%,-100%)';oel.style.display=tmp.z<1&&Math.abs(tmp.x)<1&&Math.abs(tmp.y)<1?'flex':'none'}
 renderer.render(scene,camera)}raf=requestAnimationFrame(loop);
 function zoom(f){camera.position.sub(controls.target).multiplyScalar(f).add(controls.target);controls.update()}
 function rotate(v){const off=camera.position.clone().sub(controls.target);off.applyAxisAngle(new Vector3(0,1,0),v);camera.position.copy(controls.target).add(off);controls.update()}
 return {zoom,rotate,goToDesk,walkOwner,reset(){camera.position.set(15.2,15.8,17.8);controls.target.set(0,.45,0);controls.update()},setLighting,setMotion(v){motion=v;for(const c of Object.values(chars)){c.status=null;c.path=[];c.social=null;c.socialKey=''}},setSelected(v){selected=v},dispose(){disposed=true;cancelAnimationFrame(raf);ro.disconnect();window.removeEventListener('keydown',keydown);window.removeEventListener('keyup',keyup);controls.dispose();renderer.domElement.removeEventListener('pointerdown',down);renderer.domElement.removeEventListener('pointerup',up);room.traverse(o=>{if(o.isMesh)o.geometry.dispose()});renderer.dispose();renderer.domElement.remove()}};
}
