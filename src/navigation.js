import {EXT_FRONT,BATH_FRONT,extensionFurniture} from './extension-layout.js';
import {RANGE_OFFSET,RANGE_PORTAL,RANGE_RIGHT,basementObstacles,FRONT_EDGE} from './basement.js';
// Shared world geometry: glass partitions and furniture are both collision surfaces.
export const CEILING=3.50;
const wall=(x1,z1,x2,z2,privacy=false)=>({x1,z1,x2,z2,h:CEILING,privacy});
export const partitions=[
 wall(-1.68,-5.40,-1.68,-.42), // boardroom / partner shared wall
 wall(-1.68,1.32,-1.68,1.64),
 wall(-6.90,1.64,-1.68,1.64), // boardroom front / reception back
 wall(2.38,-5.40,2.38,-.40), // shared manager / partner wall
 wall(-1.68,-.40,-.91,-.40),
 wall(1.01,-.40,2.38,-.40),
 wall(2.38,-.40,3.38,-.40), // Lex's office front
 wall(5.30,-.40,6.85,-.40),
 wall(6.85,-5.40,6.85,-.40),
 wall(-2.85,1.64,-2.85,3.28), // reception right
 wall(-2.85,4.76,-2.85,5.39),
 wall(-6.90,5.39,-2.85,5.39),
 wall(2.75,2.42,2.75,3.24), // coffee room left
 wall(2.75,4.76,2.75,5.39),
 wall(2.75,2.42,3.86,2.42),
 wall(5.42,2.42,6.85,2.42),
 wall(6.85,2.42,6.85,5.39),
 wall(2.75,5.39,6.85,5.39),
 wall(-6.90,FRONT_EDGE,-2.85,FRONT_EDGE,true),
 wall(-2.85,FRONT_EDGE,-.95,FRONT_EDGE),
 wall(1.75,FRONT_EDGE,RANGE_PORTAL.x,FRONT_EDGE),
 // The front extension is limited to the executive half, with a private bathroom.
 wall(-6.90,FRONT_EDGE,-6.90,BATH_FRONT,true),
 wall(-6.90,BATH_FRONT,-6.90,EXT_FRONT),
 wall(-6.90,BATH_FRONT,-2.85,BATH_FRONT,true),
 // Frameless full-height lounge/gallery divider with a wide automatic entrance.
 wall(-2.85,BATH_FRONT,-.85,BATH_FRONT),
 wall(1.55,BATH_FRONT,RANGE_PORTAL.x,BATH_FRONT),
 wall(-6.90,EXT_FRONT,RANGE_PORTAL.x,EXT_FRONT),
 wall(RANGE_PORTAL.x,FRONT_EDGE,RANGE_PORTAL.x,EXT_FRONT),
 wall(-2.85,FRONT_EDGE,-2.85,6.80,true),
 wall(-2.85,8.50,-2.85,BATH_FRONT,true),
 wall(-6.90,9.35,-6.28,9.35),
 wall(-4.68,9.35,-4.28,9.35),
 wall(-4.28,9.35,-4.28,BATH_FRONT),
 wall(RANGE_PORTAL.x,FRONT_EDGE,RANGE_OFFSET+RANGE_RIGHT+.20,FRONT_EDGE)

];
export const doors=[
 {id:'partner',label:'MANAGING PARTNER',x:.05,z:-.40,axis:'x',halfWidth:.96,height:2.42},
 {id:'boardroom',label:'BOARDROOM',x:-1.68,z:.45,axis:'z',halfWidth:.87,height:2.42},
 {id:'lex',label:'LEX • OFFICE MANAGER',x:4.34,z:-.40,axis:'x',halfWidth:.96,height:2.42},
 {id:'reception',label:'RECEPTION',x:-2.85,z:4.02,axis:'z',halfWidth:.74,height:2.42},
 {id:'coffee-side',label:'PANTRY',x:2.75,z:4.00,axis:'z',halfWidth:.76,height:2.42},
 {id:'coffee-front',label:'COFFEE BAR',x:4.64,z:2.42,axis:'x',halfWidth:.78,height:2.42},
 {id:'main',label:'',x:-6.91,z:3.72,axis:'z',halfWidth:.74,height:2.27,exterior:true},
 {id:'range-entry',label:'RANGE WING',x:RANGE_PORTAL.x,z:RANGE_PORTAL.z,axis:'z',halfWidth:RANGE_PORTAL.halfWidth,height:2.42,decorativeMetal:true},
 {id:'lounge',label:'EXECUTIVE LOUNGE',x:.40,z:FRONT_EDGE,axis:'x',halfWidth:1.35,height:2.42},
 {id:'gallery',label:'EXECUTIVE GALLERY',x:.35,z:BATH_FRONT,axis:'x',halfWidth:1.20,height:2.42},
 {id:'bathroom',label:'PRIVATE BATH',x:-2.85,z:7.65,axis:'z',halfWidth:.85,height:2.42,privacy:true},
 {id:'shower',label:'',x:-5.48,z:9.35,axis:'x',halfWidth:.80,height:2.42},
 {id:'command-room',label:'COMMAND ROOM',x:RANGE_OFFSET+2.14,z:-1.72,axis:'x',halfWidth:.96,height:2.42},
 {id:'newsroom',label:'ATLAS • NEWSROOM',x:RANGE_OFFSET+9.35,z:-1.72,axis:'x',halfWidth:.93,height:2.42},

];
export const door=doors[0]; // compatibility for the principal entrance
const wallRects=partitions.map(p=>({x1:Math.min(p.x1,p.x2)-.035,x2:Math.max(p.x1,p.x2)+.035,z1:Math.min(p.z1,p.z2)-.035,z2:Math.max(p.z1,p.z2)+.035}));
export const furniture=[
 {x1:-4.79,x2:-3.21,z1:-3.49,z2:1.39},
 {x1:-1.55,x2:1.55,z1:-4.36,z2:-3.34},
 {x1:3.25,x2:5.45,z1:-2.27,z2:-1.33},
 {x1:3.73,x2:6.43,z1:3.23,z2:4.21},
 {x1:-5.77,x2:-3.79,z1:2.46,z2:3.30},
 {x1:-6.25,x2:-5.40,z1:4.30,z2:5.20},
 {x1:-5.19,x2:-4.37,z1:4.39,z2:5.11},
 {x1:-4.16,x2:-3.31,z1:4.30,z2:5.20},
 {x1:2.99,x2:6.12,z1:-5.36,z2:-4.60},
 {x1:-.32,x2:1.02,z1:2.88,z2:4.22} // circular common-area table
];
const sharedWall=[
 {x1:RANGE_PORTAL.x-.10,x2:RANGE_PORTAL.x+.10,z1:-5.40,z2:RANGE_PORTAL.z-RANGE_PORTAL.halfWidth},
 {x1:RANGE_PORTAL.x-.10,x2:RANGE_PORTAL.x+.10,z1:RANGE_PORTAL.z+RANGE_PORTAL.halfWidth,z2:5.40}
];
const rangeFurniture=basementObstacles.map(r=>({...r,x1:r.x1+RANGE_OFFSET,x2:r.x2+RANGE_OFFSET}));
export const obstacles=[...furniture,...extensionFurniture,...wallRects,...sharedWall,...rangeFurniture];
// Agent seats are entered on purpose, but manual navigation treats the chairs as furniture.
export const chairCenters=[[-5.33,.23],[-5.33,-2.33],[-2.67,.23],[-2.67,-2.33],[4.35,-2.63],[0,-4.63],[-4.78,2.13],[4.42,4.81],[5.47,4.81]];
const inside=(r,x,z,pad)=>x>=r.x1-pad&&x<=r.x2+pad&&z>=r.z1-pad&&z<=r.z2+pad;
export function blocked(x,z,pad=.19){return x<-6.75+pad||x>RANGE_OFFSET+RANGE_RIGHT-pad||z<-5.28+pad||z>(x<RANGE_PORTAL.x?EXT_FRONT:FRONT_EDGE)-.16-pad||obstacles.some(r=>inside(r,x,z,pad))}
function localDoor(d,x,z){return d.axis==='z'?[z-d.z,x-d.x]:[x-d.x,z-d.z]}
export function doorBlocked(x,z,openness,pad=.19,d=door){
 const [along,normal]=localDoor(d,x,z);
 if(Math.abs(normal)>.065+pad||Math.abs(along)>d.halfWidth+pad)return false;
 return Math.abs(along)+pad>d.halfWidth*Math.max(0,Math.min(1,openness));
}
export function doorsBlocked(x,z,progress,pad=.19){return doors.some((d,i)=>doorBlocked(x,z,progress[i]??0,pad,d))}
export function doorShouldOpen(points,d=door){return points.some(([x,z])=>{const [along,normal]=localDoor(d,x,z);return Math.abs(along)<d.halfWidth+.36&&Math.abs(normal)<.95})}
export function approachDoor(progress,open,dt){return Math.max(0,Math.min(1,progress+(open?1:-1)*Math.max(0,dt)*2.75))}
export function advanceDoors(states,points,dt){return doors.map((d,i)=>{const prev=states[i]||{hold:0,progress:0};const hold=doorShouldOpen(points,d)?1.2:Math.max(0,prev.hold-dt);return {hold,progress:approachDoor(prev.progress,hold>0,dt)}})}
export function manualBlocked(x,z,openness,avatarPoints=[],pad=.20){
 const movingDoor=Array.isArray(openness)?doorsBlocked(x,z,openness,pad):doorBlocked(x,z,openness,pad);
 return blocked(x,z,pad)||movingDoor||chairCenters.some(([cx,cz])=>Math.hypot(x-cx,z-cz)<.42+pad)||avatarPoints.some(([cx,cz])=>Math.hypot(x-cx,z-cz)<.54);
}
const step=.20,minX=-6.5,minZ=-5,nx=Math.ceil((RANGE_OFFSET+RANGE_RIGHT-minX)/step)+1,nz=Math.ceil((EXT_FRONT-minZ)/step)+1;
const cell=(i,j)=>[minX+i*step,minZ+j*step];
export function segmentClear(a,b,pad=.19){const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.065));for(let i=0;i<=n;i++){const t=i/n;if(blocked(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,pad))return false}return true}
const gridFree=new Map();function free(i,j){const k=j*nx+i;if(!gridFree.has(k))gridFree.set(k,!blocked(...cell(i,j)));return gridFree.get(k)}
function nearest(x,z){let best=null,dist=Infinity;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){if(!free(i,j))continue;const p=cell(i,j),d=(p[0]-x)**2+(p[1]-z)**2;if(d<dist&&segmentClear([x,z],p)){dist=d;best=[i,j]}}return best}

export function route(from,to){
 if(blocked(...from)||blocked(...to))return [];
 if(segmentClear(from,to))return [to];
 const a=nearest(...from),b=nearest(...to);if(!a||!b)return [];
 const key=(i,j)=>j*nx+i,start=key(...a),end=key(...b),q=[a],parents=new Map([[start,null]]);
 const dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 for(let n=0;n<q.length;n++){const [i,j]=q[n];if(key(i,j)===end)break;for(const [di,dj] of dirs){const x=i+di,z=j+dj,k=key(x,z);if(x<0||z<0||x>=nx||z>=nz||parents.has(k)||!free(x,z))continue;if(di&&dj&&(!free(i+di,j)||!free(i,j+dj)))continue;if(!segmentClear(cell(i,j),cell(x,z)))continue;parents.set(k,[i,j]);q.push([x,z])}}
 if(!parents.has(end))return [];
 let path=[b],cur=b;while(key(...cur)!==start){cur=parents.get(key(...cur));path.push(cur)}path.reverse();
 const points=path.map(a=>cell(...a));points.push(to);
 // Only shortcut sections whose entire collision-expanded line is clear.
 const simplified=[];let here=from,idx=0;
 while(idx<points.length){let far=points.length-1;while(far>idx&&!segmentClear(here,points[far]))far--;if(!segmentClear(here,points[far]))return [];simplified.push(points[far]);here=points[far];idx=far+1}
 return simplified;
}

export function routeStepClear(x,z,progress,pad=.16){return !blocked(x,z,pad)&&!doorsBlocked(x,z,progress,pad)}
