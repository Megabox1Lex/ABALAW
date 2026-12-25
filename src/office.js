import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {AGENTS} from './status.js';
const {BoxGeometry,MeshStandardMaterial,Mesh,Group,Vector3,Color}=THREE;
const materials=new Map();
function mat(color,roughness=.85){const k=color+roughness;if(!materials.has(k))materials.set(k,new MeshStandardMaterial({color,roughness}));return materials.get(k)}
function box(p,x,y,z,w,h,d,c){const m=new Mesh(new BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;p.add(m);return m}
function cyl(p,x,y,z,r1,r2,h,c,n=12){const m=new Mesh(new THREE.CylinderGeometry(r1,r2,h,n),mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;p.add(m);return m}
function sphere(p,x,y,z,r,c,s=1){const m=new Mesh(new THREE.SphereGeometry(r,12,8),mat(c));m.position.set(x,y,z);m.scale.y=s;m.castShadow=true;p.add(m);return m}
const wood='#69452c',dark='#3e2a20',cream='#ddc69c',brass='#c9a25d',green='#355b4b';
function group(p,x=0,y=0,z=0){const g=new Group();g.position.set(x,y,z);p.add(g);return g}
function plant(p,x,z,scale=1){const g=group(p,x,0,z);g.scale.setScalar(scale);cyl(g,0,.22,0,.24,.19,.44,'#bd754e',8);cyl(g,0,.45,0,.22,.22,.05,'#4b3828',8);cyl(g,0,.69,0,.035,.05,.5,'#53734b',6);for(let i=0;i<8;i++){const a=i*Math.PI/4;const l=box(g,Math.cos(a)*.19,.66+(i%3)*.13,Math.sin(a)*.19,.34,.08,.18,['#517c4a','#739258','#355c3e'][i%3]);l.rotation.y=-a;l.rotation.z=i%2?.4:-.3}}
function lamp(p,x,y,z){cyl(p,x,y+.02,z,.135,.135,.04,brass);cyl(p,x,y+.18,z,.026,.026,.31,brass);cyl(p,x,y+.38,z,.09,.19,.19,'#f0d6a4',10)}
function books(p,x,y,z,w=1.3){for(let i=0;i<8;i++){const h=.22+(i%3)*.07;box(p,x-w/2+(i+.45)*w/8,y+h/2,z,w/9,h,.24,['#6d3838','#30483e','#c1a166','#795739','#3f5870','#7a5d4b'][i%6]);box(p,x-w/2+(i+.45)*w/8,y+h*.7,z+.126,w/10,.018,.006,'#d1b885')}}
function bookshelf(p,x,z,w=2.1){box(p,x,1.18,z,w,2.35,.38,dark);for(let j=0;j<5;j++){box(p,x,.18+j*.45,z+.05,w-.15,.08,.52,wood);books(p,x,.22+j*.45,z+.17,w-.21)}box(p,x,2.41,z,w+.16,.1,.53,wood);box(p,x-w/2+.05,1.2,z+.04,.10,2.35,.48,wood);box(p,x+w/2-.05,1.2,z+.04,.10,2.35,.48,wood)}
function desk(p,agent){const [x,z]=agent.desk;const g=group(p,x,0,z);const wide=agent.id==='lex'?2.55:2.05;box(g,0,.86,0,wide,.14,.95,'#8c5d36');box(g,0,.78,-.34,wide-.13,.12,.1,dark);for(const X of [-wide/2+.13,wide/2-.13])for(const Z of [-.35,.35])box(g,X,.39,Z,.13,.78,.13,dark);box(g,0,.48,-.42,wide-.24,.5,.08,'#63412a');
 const screen=group(g,-.28,.96,-.12);box(screen,0,.14,0,.11,.20,.10,'#263a36');box(screen,0,.035,.04,.35,.06,.23,'#263a36');box(screen,0,.40,-.03,.88,.51,.09,'#182b2c');box(screen,0,.40,.02,.79,.42,.025,'#274b44');for(let i=0;i<4;i++)box(screen,-.20+(i%2)*.06,.51-i*.078,.04,.32+(i%2)*.15,.028,.009,i%2?'#89bda0':'#d1c995');box(g,-.28,.961,.18,.66,.034,.18,'#37423c');for(let i=0;i<6;i++)box(g,-.54+i*.095,.982,.18,.06,.008,.13,'#b9b298');box(g,.24,.966,.19,.11,.04,.16,'#4a5047');lamp(g,wide/2-.22,.94,-.24);
 box(g,-wide/2+.25,.96,-.22,.36,.05,.26,'#8b4a42');box(g,-wide/2+.25,1.02,-.20,.31,.05,.25,'#e0c68b');box(g,.51,.96,.14,.31,.04,.25,'#f3e8ce');for(let i=0;i<4;i++)box(g,.51,.984,.065+i*.04,.24,.004,.008,'#796d55');
 // Chair faces the desk.
 const chair=group(g,0,0,.78);cyl(chair,0,.08,0,.27,.27,.07,'#283730');cyl(chair,0,.28,0,.06,.06,.35,'#38423a');box(chair,0,.48,0,.57,.12,.53,agent.color);box(chair,0,.79,.27,.57,.55,.11,agent.color);for(const q of [-.35,.35]){box(chair,q,.65,0,.08,.10,.42,dark);box(chair,q,.56,-.06,.05,.19,.05,dark)}
 return {seat:new Vector3(x,0,z+.76),exit:new Vector3(x,0,z+1.55)}
}
function coffee(p){const g=group(p,5.05,0,3.85);box(g,0,.49,0,2.15,.98,.65,wood);box(g,0,1.02,0,2.25,.1,.78,cream);for(let i=-3;i<=3;i++)box(g,i*.28,.50,.336,.055,.86,.035,brass);box(g,-.48,1.36,-.09,.68,.62,.52,'#344740');box(g,-.48,1.49,.19,.56,.22,.03,'#bbbec0');box(g,-.48,1.20,.21,.43,.08,.12,'#a4a5a1');cyl(g,-.48,1.13,.19,.08,.06,.14,'#f3e5cb');for(let i=0;i<3;i++)cyl(g,.38+i*.22,1.1,.09,.075,.065,.13,'#f0dcc0');cyl(g,-.65,.29,.99,.19,.16,.55,dark);cyl(g,-.65,.59,.99,.27,.27,.1,cream);cyl(g,.2,.29,.99,.19,.16,.55,dark);cyl(g,.2,.59,.99,.27,.27,.1,cream)}
function lounge(p){const g=group(p,0,0,3.58);box(g,0,.015,0,3.55,.035,2.07,'#708c66');box(g,0,.34,-.32,2.42,.52,.78,'#e2c49a');box(g,0,.72,-.66,2.45,.62,.18,'#bea483');for(const x of [-1.14,1.14])box(g,x,.63,-.30,.22,.43,.78,'#c7ab83');for(const x of [-.64,.64])box(g,x,.61,-.2,1.01,.12,.62,'#f1d8b1');box(g,-.79,.78,-.52,.36,.37,.18,'#ae6d51');box(g,.79,.78,-.52,.37,.37,.18,'#688b6d');cyl(g,0,.18,.74,.32,.35,.35,dark);cyl(g,0,.42,.74,.55,.55,.11,'#8c633d');cyl(g,0,.58,.74,.09,.07,.22,'#f0dfbc');for(let j=0;j<5;j++)sphere(g,.08*Math.cos(j),.73,.74+.09*Math.sin(j),.09,'#fff0cb')}
function logoTexture(){const c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d');x.clearRect(0,0,1024,256);x.fillStyle='#edcb8b';x.textAlign='center';x.font='bold 98px Georgia';x.fillText('ABALAW',512,118);x.font='bold 23px sans-serif';x.letterSpacing='4px';x.fillText('TEAM LEX  •  VIRTUAL OFFICE',512,174);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function buildRoom(p){
 box(p,0,-.28,0,14.2,.52,11.3,'#513824');
 for(let i=0;i<15;i++)for(let j=0;j<11;j++){const z=-5.0+j;box(p,-6.6+i*.94,-.013,z,.93,.045,.985,['#c69e68','#d2af7c','#bd925d','#d6b583'][((i*17+j*7)%4)])}
 box(p,0,1.75,-5.56,14.2,3.5,.18,'#bfb99e');box(p,-7.04,1.75,0,.17,3.5,11.2,'#c4bba1');box(p,0,.08,-5.43,14,.16,.10,wood);box(p,-6.93,.08,0,.10,.16,11.1,wood);
 // Back wall cabinetry plus a brass sign wall.
 bookshelf(p,-5.35,-5.19,2.55);bookshelf(p,-2.68,-5.19,2.28);bookshelf(p,2.7,-5.19,2.30);bookshelf(p,5.35,-5.19,2.56);
 box(p,0,2.22,-5.40,2.98,1.42,.095,'#423328');const logo=new Mesh(new THREE.PlaneGeometry(2.8,.7),new THREE.MeshBasicMaterial({map:logoTexture(),transparent:true}));logo.position.set(0,2.33,-5.337);p.add(logo);box(p,0,1.65,-5.30,1.5,.026,.02,brass);
 // Window recess: sky and office mullions on side wall.
 for(const z of [-2.8,.1]){box(p,-6.93,2.02,z,.063,1.68,2.3,wood);box(p,-6.89,2.02,z,.025,1.52,2.12,'#a8cbd0');box(p,-6.86,1.59,z,.025,.68,2.06,'#b9d2bf');box(p,-6.83,2.02,z,.07,1.64,.08,wood);box(p,-6.83,2.02,z,.07,.08,2.2,wood);box(p,-6.76,1.19,z,.36,.11,2.45,cream)}
 box(p,-6.92,1.05,3.67,.09,2.1,1.28,wood);sphere(p,-6.82,1.05,4.14,.05,brass);
 // Clock displayed on left near door
 const clock=group(p,-6.81,2.65,3.6);clock.rotation.z=-Math.PI/2;cyl(clock,0,0,0,.27,.27,.07,dark,24);cyl(clock,0,.045,0,.235,.235,.025,'#f3e2b9',24);box(clock,0,.062,-.065,.021,.018,.15,dark);box(clock,.075,.064,0,.15,.018,.019,dark);
 plant(p,-6.32,4.7,1.1);plant(p,6.25,-4.88,1.05);plant(p,6.25,1.9,1);plant(p,-6.35,-.7,.8);plant(p,2.1,-4.62,.75);
 lounge(p);coffee(p);
 // Small side credenza and reading board
 box(p,-4.95,.48,4.49,2.4,.96,.65,dark);box(p,-4.95,1.01,4.49,2.56,.12,.73,wood);books(p,-5.14,1.07,4.45,1.35);lamp(p,-4.0,1.08,4.42);
 const result={};for(const a of AGENTS)result[a.id]=desk(p,a);return result;
}
function person(p,a){const base=group(p);const body=group(base);const skin=a.skin;const owl=a.id==='lex';
 const torso=box(body,0,.65,0,.43,.46,.27,a.color);box(body,0,.65,-.147,.17,.42,.025,owl?'#edc482':'#f5ebd4');if(!owl)box(body,0,.69,-.166,.045,.25,.02,'#6b3e39');
 const head=group(body,0,1.08,0);box(head,0,.065,0,.43,.39,.40,skin);
 if(owl){box(head,0,.25,0,.50,.15,.40,'#be873c');for(const x of [-.17,.17]){const ear=box(head,x,.36,.02,.14,.18,.18,'#b67e33');ear.rotation.z=x>0?-.18:.18;box(head,x,.08,-.21,.235,.235,.06,'#f4d897');box(head,x,.07,-.25,.09,.09,.04,'#392f25');box(head,x,.16,-.26,.23,.025,.025,dark);box(head,x,-.035,-.26,.23,.025,.025,dark);box(head,x-.105,.065,-.26,.027,.20,.025,dark);box(head,x+.105,.065,-.26,.027,.20,.025,dark)}box(head,0,.015,-.275,.11,.09,.10,'#e5a534');box(head,0,.075,-.276,.12,.024,.024,dark)}
 else{const hair=['#263638','#4f2d27','#3c2822','#4c3430'][AGENTS.indexOf(a)-1];box(head,0,.24,.02,.45,.13,.43,hair);box(head,0,.09,.15,.45,.27,.14,hair);for(const x of [-.237,.237])box(head,x,.06,.01,.05,.18,.16,skin);for(const x of [-.11,.11])box(head,x,.07,-.211,.065,.07,.028,'#2d2925');box(head,0,-.025,-.212,.10,.021,.02,'#9b5c4e');if(a.id==='iris')for(const x of [-.25,.25])box(head,x,.09,0,.07,.22,.24,a.color);if(a.id==='themis'||a.id==='athena'){box(head,-.21,.02,.10,.11,.35,.35,hair);box(head,.21,.02,.10,.11,.35,.35,hair)}}
 const arms=[],legs=[];for(const x of [-.28,.28]){const arm=group(body,x,.80,0);box(arm,0,-.14,0,.13,.32,.15,a.color);box(arm,0,-.30,0,.125,.11,.14,skin);arms.push(arm)}
 for(const x of [-.13,.13]){const leg=group(body,x,.44,0);box(leg,0,-.16,0,.17,.34,.19,'#363c3a');box(leg,0,-.34,-.047,.20,.11,.28,dark);legs.push(leg)}
 const halo=cyl(base,0,.02,0,.38,.38,.025,a.color,24);halo.visible=false;
 base.traverse(o=>{if(o.isMesh)o.userData.agentId=a.id});return {base,body,head,arms,legs,halo}
}
const zones=[[-2.55,2.0],[-2.55,4.65],[2.55,4.65],[2.55,2.0],[-2.1,1.75],[2.1,1.75]];
function vector(x,z){return new Vector3(x,0,z)}
function routeToDesk(pos,d,deskX){const side=deskX<0?-1:1;const lane=deskX===0?0:side*2.35;const pts=[];if(pos.z>2.5)pts.push(vector(lane,2.1));pts.push(vector(lane,d.exit.z));pts.push(d.exit.clone());pts.push(d.seat.clone());return pts}
function routeFromDesk(d,deskX){const side=deskX<0?-1:1;return [d.exit.clone(),vector(deskX===0?0:side*2.35,d.exit.z),vector(side*2.35,1.95)]}
export function makeOffice(host,{onSelect,getAgents,labels}){
 const scene=new THREE.Scene(),room=group(scene);const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.17;host.appendChild(renderer.domElement);
 const camera=new THREE.PerspectiveCamera(36,1,.1,120);camera.position.set(15.2,15.8,17.8);const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,.45,0);controls.enableDamping=true;controls.dampingFactor=.08;controls.minDistance=12;controls.maxDistance=35;controls.maxPolarAngle=Math.PI/2.25;controls.minPolarAngle=.36;controls.enablePan=true;controls.update();
 const ambient=new THREE.HemisphereLight('#fff1d8','#6e6956',2.1);scene.add(ambient);const sun=new THREE.DirectionalLight('#ffe3ab',3.5);sun.position.set(-8,13,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:40});sun.shadow.bias=-.00018;scene.add(sun);const fill=new THREE.DirectionalLight('#d0e3ff',1.1);fill.position.set(9,8,-7);scene.add(fill);
 const desks=buildRoom(room);const chars={};AGENTS.forEach((a,i)=>{let model=person(room,a),d=desks[a.id];model.base.position.copy(d.seat);chars[a.id]={...model,d,agent:a,status:null,sitting:false,path:[],wander:i,next:0}});
 let selected='lex',motion=true,lightMode='auto',lastLighting='',raf=0,disposed=false;const ray=new THREE.Raycaster(),mouse=new THREE.Vector2(),pickables=[];for(const c of Object.values(chars))c.base.traverse(o=>{if(o.isMesh)pickables.push(o)});
 let clickStart;function down(e){clickStart=[e.clientX,e.clientY]}function up(e){if(!clickStart||Math.hypot(e.clientX-clickStart[0],e.clientY-clickStart[1])>6)return;const r=renderer.domElement.getBoundingClientRect();mouse.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mouse,camera);const hit=ray.intersectObjects(pickables,false)[0];if(hit?.object.userData.agentId)onSelect(hit.object.userData.agentId)}
 renderer.domElement.addEventListener('pointerdown',down);renderer.domElement.addEventListener('pointerup',up);
 function resize(){let w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w<h?48:36;camera.updateProjectionMatrix()}const ro=new ResizeObserver(resize);ro.observe(host);resize();
 function setLighting(mode){lightMode=mode;let hr=Number(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Manila',hour:'numeric',hourCycle:'h23'}).format(new Date()));let v=mode==='auto'?(hr<6||hr>=19?'night':hr>=17?'evening':'day'):mode;if(v===lastLighting)return;lastLighting=v;if(v==='day'){ambient.intensity=2.1;sun.intensity=3.5;sun.color.set('#ffe3ab');fill.intensity=1.1}else if(v==='evening'){ambient.intensity=1.6;sun.intensity=2.2;sun.color.set('#ffad65');fill.intensity=.8}else{ambient.intensity=.7;sun.intensity=.65;sun.color.set('#b8c9ed');fill.intensity=1.2}host.parentElement.dataset.light=v}
 function seat(c,status,time){const isWorking=status==='working';c.sitting=true;c.body.position.y=-.11;c.body.rotation.y=0;c.base.rotation.y=0;for(let i=0;i<2;i++){c.legs[i].rotation.x=-Math.PI/2.45;c.arms[i].rotation.x=-(isWorking?1.00+Math.sin(time*12+i*2)*.10:.5)}c.head.rotation.x=isWorking?.11:0;c.halo.visible=c.agent.id===selected}
 function stand(c,moving,time){c.sitting=false;c.body.position.y=moving?Math.abs(Math.sin(time*8))*.035:0;c.body.rotation.y=0;c.head.rotation.x=0;for(let i=0;i<2;i++){const s=moving?Math.sin(time*9+i*Math.PI)*.48:0;c.legs[i].rotation.x=s;c.arms[i].rotation.x=-s*.75}c.halo.visible=c.agent.id===selected}
 let prev=performance.now(),last=0;const tmp=new Vector3();function loop(now){if(disposed)return;raf=requestAnimationFrame(loop);const dt=Math.min((now-prev)/1000,.06);prev=now;const t=now/1000;controls.update();if(now-last>1000){setLighting(lightMode);last=now};const states=getAgents();for(const a of states){const c=chars[a.id];if(!c)continue;let s=a.status;
  if(c.status!==s){c.status=s;c.path=[];if(s==='working'||s==='waiting'||s==='attention'){c.path=routeToDesk(c.base.position,c.d,c.agent.desk[0]);if(c.base.position.distanceTo(c.d.seat)<.08)c.path=[]}else if(s==='idle'||s==='completed'){c.path=c.base.position.distanceTo(c.d.seat)<.2?routeFromDesk(c.d,c.agent.desk[0]):[vector(...zones[c.wander++%zones.length])];c.next=t+2}else{c.path=[];c.next=t}}
  if(!motion){if(s==='working'||s==='waiting'||s==='attention'){c.base.position.copy(c.d.seat);seat(c,s,0)}else stand(c,false,0)}
  else if(c.path.length){const target=c.path[0],delta=tmp.copy(target).sub(c.base.position);const len=delta.length();if(len<.06){c.base.position.copy(target);c.path.shift()}else{const angle=Math.atan2(-delta.x,-delta.z);c.base.rotation.y=angle;c.base.position.addScaledVector(delta,Math.min(dt*1.75/len,1))}stand(c,true,t)}
  else if(['working','waiting','attention'].includes(s)){seat(c,s,t)}
  else{stand(c,false,t);if(['idle','completed'].includes(s)&&t>c.next){c.path=[vector(...zones[c.wander++%zones.length])];c.next=t+5+(c.wander%3)}}
  const el=labels()[a.id];if(el){tmp.copy(c.base.position);tmp.y=c.sitting?1.65:1.83;tmp.project(camera);const w=host.clientWidth,h=host.clientHeight;el.style.transform='translate('+((tmp.x+1)*.5*w)+'px,'+((1-tmp.y)*.5*h)+'px) translate(-50%,-100%)';el.style.display=(tmp.z<1&&tmp.x>=-1&&tmp.x<=1&&tmp.y>=-1&&tmp.y<=1)?'flex':'none'}
 }renderer.render(scene,camera)}raf=requestAnimationFrame(loop);
 function zoom(f){camera.position.sub(controls.target).multiplyScalar(f).add(controls.target);controls.update()}
 function rotate(v){const off=camera.position.clone().sub(controls.target);off.applyAxisAngle(new Vector3(0,1,0),v);camera.position.copy(controls.target).add(off);controls.update()}
 return {zoom,rotate,reset(){camera.position.set(15.2,15.8,17.8);controls.target.set(0,.45,0);controls.update()},setLighting,setMotion(v){motion=v;for(const c of Object.values(chars)){c.status=null;c.path=[]}},setSelected(v){selected=v},dispose(){disposed=true;cancelAnimationFrame(raf);ro.disconnect();controls.dispose();renderer.domElement.removeEventListener('pointerdown',down);renderer.domElement.removeEventListener('pointerup',up);room.traverse(o=>{if(o.isMesh)o.geometry.dispose()});renderer.dispose();renderer.domElement.remove()}};
}
