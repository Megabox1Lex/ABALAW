// Decorative 3D lounge robot. All controls operate only on the virtual avatar.
import * as THREE from 'three';
import {manualBlocked} from './navigation.js';
import {RANGE_PORTAL} from './basement.js';
import {finishedBox} from './procedural.js';
export const SAMURAI_HOME=[1.95,7.35];
export const SAMURAI_SPEED=1.85;
export function samuraiStep(position,dx,dz,doorProgress,occupants=[],dt=.06){
 const n=Math.hypot(dx,dz);if(!n)return position.slice();
 const step=SAMURAI_SPEED*Math.min(Math.max(dt,0),.06)/Math.max(1,n);
 const x=position[0]+dx*step,z=position[1]+dz*step;
 const stop=(a,b)=>a>RANGE_PORTAL.x-.38||manualBlocked(a,b,doorProgress,occupants,.28);
 let out=position.slice();
 if(!stop(x,z))return [x,z];
 if(!stop(x,out[1]))out[0]=x;
 if(!stop(out[0],z))out[1]=z;
 return out;
}

export function buildSamurai(parent){
 const root=new THREE.Group();root.name='Kurogane • lounge samurai';parent.add(root);root.position.set(SAMURAI_HOME[0],0,SAMURAI_HOME[1]);root.rotation.y=Math.PI*.79;
 const body=new THREE.Group();root.add(body);
 const steel=new THREE.MeshStandardMaterial({color:'#273441',metalness:.83,roughness:.28});
 const black=new THREE.MeshStandardMaterial({color:'#111923',metalness:.66,roughness:.46});
 const gold=new THREE.MeshStandardMaterial({color:'#c9a564',metalness:.87,roughness:.27});
 const crimson=new THREE.MeshStandardMaterial({color:'#7f2338',metalness:.45,roughness:.45});
 const light=new THREE.MeshStandardMaterial({color:'#6fead2',emissive:'#58fabd',emissiveIntensity:1.18,metalness:.25,roughness:.25});
 function g(p,x=0,y=0,z=0){const o=new THREE.Group();p.add(o);o.position.set(x,y,z);return o}
 function mesh(p,geo,m,x,y,z){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o}
 function b(p,x,y,z,w,h,d,m){return mesh(p,new THREE.BoxGeometry(w,h,d),m,x,y,z)}
 function ring(p,x,y,z,r,t,m){return mesh(p,new THREE.TorusGeometry(r,t,8,32),m,x,y,z)}
 function cyl(p,x,y,z,r1,r2,h,m,n=20){return mesh(p,new THREE.CylinderGeometry(r1,r2,h,n),m,x,y,z)}
 function ball(p,x,y,z,r,m){return mesh(p,new THREE.SphereGeometry(r,16,12),m,x,y,z)}
 function panel(p,x,y,z,w,h,d,mat,bevel=.025){const a=finishedBox(p,x,y,z,w,h,d,'#fff','metal',bevel);a.material=mat;return a}
 // segmented cuirass, contrasting burgundy lacing and gold insignia
 panel(body,0,1.23,0,.52,.55,.33,steel,.055);
 panel(body,0,1.46,-.02,.59,.15,.36,black,.032);
 panel(body,0,1.28,-.20,.38,.22,.10,steel,.033);
 for(let i=0;i<3;i++){
  panel(body,0,1.08-i*.083,-.14,.43+i*.025,.075,.20,steel,.014);
  b(body,0,1.08-i*.083,-.246,.36,.017,.014,crimson);
 }
 const crest=ring(body,0,1.32,-.267,.082,.013,gold);crest.rotation.y=Math.PI;
 b(body,0,1.32,-.285,.035,.075,.018,light);
 panel(body,0,.87,0,.49,.12,.35,crimson,.025);
 panel(body,0,.87,-.19,.14,.12,.045,gold,.012);
 for(const side of [-1,1]){
  const thighGuard=g(body,side*.22,.81,-.05);thighGuard.rotation.z=side*.10;
  for(let i=0;i<3;i++){panel(thighGuard,0,-i*.095,0,.19,.10,.19,steel,.015);b(thighGuard,0,-i*.095+.03,-.102,.16,.017,.013,gold)}
 }
 // articulated leg and arm groups (virtual animation, no real actuator data)
 const arms=[],legs=[];
 for(const side of [-1,1]){
  const leg=g(body,side*.14,.81,0);legs.push(leg);
  ball(leg,0,-.04,0,.10,black);panel(leg,0,-.18,0,.20,.32,.20,steel,.04);
  ball(leg,0,-.36,0,.095,black);panel(leg,0,-.37,-.085,.19,.14,.085,gold,.025);
  panel(leg,0,-.54,.005,.20,.32,.19,steel,.035);b(leg,0,-.52,-.10,.04,.23,.02,crimson);
  panel(leg,0,-.746,-.055,.25,.12,.33,black,.039);b(leg,0,-.735,-.212,.18,.03,.014,gold);
  const arm=g(body,side*.36,1.43,0);arms.push(arm);
  ball(arm,0,0,0,.13,black);
  const shoulder=g(arm,side*.045,.05,0);shoulder.rotation.z=side*.15;
  for(let i=0;i<3;i++){panel(shoulder,side*i*.018,-i*.092,0,.24,.10,.36,steel,.022);b(shoulder,side*i*.018,-i*.092+.034,-.185,.21,.018,.012,gold)}
  panel(arm,0,-.23,0,.17,.24,.17,black,.024);ball(arm,0,-.36,0,.083,gold);
  panel(arm,0,-.48,0,.19,.25,.21,steel,.032);b(arm,0,-.46,-.113,.11,.025,.012,crimson);
  panel(arm,0,-.64,0,.15,.15,.16,black,.03);for(let i=0;i<3;i++)b(arm,-.045+i*.045,-.67,-.084,.021,.054,.024,steel);
 }
 // Kabuto-inspired helmet: faceted crown, flared neck plates, gold crescent and glowing visor.
 const head=g(body,0,1.70,0);cyl(head,0,-.13,0,.105,.11,.12,black);
 const helmet=ball(head,0,.10,0,.235,steel);helmet.scale.set(1.08,.98,.91);
 panel(head,0,-.025,-.143,.39,.20,.18,black,.033);
 panel(head,0,.055,-.236,.34,.075,.025,light,.012);
 b(head,0,.055,-.253,.045,.08,.018,black);
 panel(head,0,-.094,-.205,.26,.105,.105,steel,.026);
 for(const side of [-1,1]){
  const plate=g(head,side*.22,-.03,.045);plate.rotation.z=side*.20;
  for(let i=0;i<3;i++){panel(plate,side*i*.02,-i*.083,0,.13,.085,.29,steel,.018);b(plate,side*i*.02,-i*.083+.023,-.15,.115,.014,.011,crimson)}
 }
 const crestCurve=new THREE.CatmullRomCurve3([[-.27,.30,-.13],[-.19,.22,-.20],[0,.175,-.23],[.19,.22,-.20],[.27,.30,-.13]].map(v=>new THREE.Vector3(...v)));
 mesh(head,new THREE.TubeGeometry(crestCurve,28,.026,10,false),gold,0,0,0);
 const central=cyl(head,0,.24,-.22,.047,.068,.07,gold,16);central.rotation.x=Math.PI/2;
 // Tiny dorsal status light, also visible when walking away.
 panel(body,0,1.30,.19,.24,.20,.09,black,.025);
 b(body,0,1.33,.245,.15,.03,.015,light);
 function animate(t,walking,piloting){
  const phase=t*9;body.position.y=walking?Math.abs(Math.sin(phase))*.032:0;
  legs.forEach((leg,i)=>leg.rotation.x=walking?Math.sin(phase+i*Math.PI)*.31:0);
  arms.forEach((arm,i)=>arm.rotation.x=walking?-Math.sin(phase+i*Math.PI)*.25:0);
  head.rotation.y=walking?0:Math.sin(t*.9)*.09;
  light.emissiveIntensity=piloting?1.65:.85;
 }
 return {base:root,animate};
}
