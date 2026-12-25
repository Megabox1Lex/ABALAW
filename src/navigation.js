// Shared world geometry: glass partitions and furniture are both collision surfaces.
export const partitions=[
 {x1:-1.68,z1:-5.40,x2:-1.68,z2:-.32,h:1.76}, // shared boardroom / partner side wall
 {x1:-1.68,z1:1.20,x2:-1.68,z2:1.64,h:1.45},
 {x1:-6.90,z1:1.64,x2:-5.25,z2:1.64,h:1.45},
 {x1:-4.72,z1:1.64,x2:-3.55,z2:1.64,h:1.45},
 {x1:2.38,z1:-5.40,x2:2.38,z2:-1.72,h:1.76}, // partner right wall
 {x1:-1.68,z1:-1.72,x2:-.92,z2:-1.72,h:2.18},
 {x1:1.02,z1:-1.72,x2:2.38,z2:-1.72,h:2.18},
 {x1:-2.85,z1:1.90,x2:-2.85,z2:3.35,h:1.47}, // reception side
 {x1:-2.85,z1:4.52,x2:-2.85,z2:5.39,h:1.47},
 {x1:2.75,z1:2.42,x2:2.75,z2:3.32,h:1.47}, // pantry side
 {x1:2.75,z1:4.52,x2:2.75,z2:5.39,h:1.47},
 {x1:2.75,z1:2.42,x2:3.97,z2:2.42,h:1.47},
 {x1:5.28,z1:2.42,x2:6.85,z2:2.42,h:1.47}
];
export const door={x:.05,z:-1.72,halfWidth:.97,height:2.18};
const wallRects=partitions.map(p=>({x1:Math.min(p.x1,p.x2)-.035,x2:Math.max(p.x1,p.x2)+.035,z1:Math.min(p.z1,p.z2)-.035,z2:Math.max(p.z1,p.z2)+.035}));
export const furniture=[
 {x1:-4.79,x2:-3.21,z1:-3.49,z2:1.39},
 {x1:-1.55,x2:1.55,z1:-4.36,z2:-3.34},
 {x1:3.25,x2:5.45,z1:-2.27,z2:-1.33},
 {x1:3.73,x2:6.43,z1:3.23,z2:4.21},
 {x1:-6.19,x2:-3.37,z1:2.34,z2:3.41},
 {x1:-6.25,x2:-5.40,z1:4.30,z2:5.20},
 {x1:-5.19,x2:-4.37,z1:4.39,z2:5.11},
 {x1:-4.16,x2:-3.31,z1:4.30,z2:5.20},
 {x1:2.99,x2:6.12,z1:-5.36,z2:-4.60}
];
export const obstacles=[...furniture,...wallRects];
// Agent seats are entered on purpose, but manual navigation treats the chairs as furniture.
export const chairCenters=[[-5.33,.23],[-5.33,-2.33],[-2.67,.23],[-2.67,-2.33],[4.35,-2.63],[0,-4.63],[-4.78,1.88],[4.42,4.81],[5.47,4.81]];
const inside=(r,x,z,pad)=>x>=r.x1-pad&&x<=r.x2+pad&&z>=r.z1-pad&&z<=r.z2+pad;
export function blocked(x,z,pad=.19){return x<-6.75+pad||x>6.75-pad||z<-5.28+pad||z>5.36-pad||obstacles.some(r=>inside(r,x,z,pad))}
export function doorBlocked(x,z,openness,pad=.19){
 if(Math.abs(z-door.z)>.065+pad||Math.abs(x-door.x)>door.halfWidth+pad)return false;
 return Math.abs(x-door.x)+pad>door.halfWidth*Math.max(0,Math.min(1,openness));
}
export function doorShouldOpen(points){return points.some(([x,z])=>Math.abs(x-door.x)<1.50&&Math.abs(z-door.z)<1.28)}
export function approachDoor(progress,open,dt){return Math.max(0,Math.min(1,progress+(open?1:-1)*Math.max(0,dt)*2.55))}
export function manualBlocked(x,z,openness,avatarPoints=[],pad=.20){
 return blocked(x,z,pad)||doorBlocked(x,z,openness,pad)||chairCenters.some(([cx,cz])=>Math.hypot(x-cx,z-cz)<.42+pad)||avatarPoints.some(([cx,cz])=>Math.hypot(x-cx,z-cz)<.54);
}
const step=.20,minX=-6.5,minZ=-5,nx=66,nz=52;
const cell=(i,j)=>[minX+i*step,minZ+j*step];
export function segmentClear(a,b,pad=.19){const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.065));for(let i=0;i<=n;i++){const t=i/n;if(blocked(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,pad))return false}return true}
function nearest(x,z){let best=null,dist=Infinity;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const p=cell(i,j);if(blocked(...p))continue;const d=(p[0]-x)**2+(p[1]-z)**2;if(d<dist){dist=d;best=[i,j]}}return best}
export function route(from,to){
 if(blocked(...to))return [];
 if(segmentClear(from,to))return [to];
 const a=nearest(...from),b=nearest(...to);if(!a||!b)return [];
 const key=(i,j)=>j*nx+i,start=key(...a),end=key(...b),q=[a],parents=new Map([[start,null]]);
 const dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 for(let n=0;n<q.length;n++){const [i,j]=q[n];if(key(i,j)===end)break;for(const [di,dj] of dirs){const x=i+di,z=j+dj,k=key(x,z);if(x<0||z<0||x>=nx||z>=nz||parents.has(k)||blocked(...cell(x,z)))continue;if(di&&dj&&(blocked(...cell(i+di,j))||blocked(...cell(i,j+dj))))continue;if(!segmentClear(cell(i,j),cell(x,z)))continue;parents.set(k,[i,j]);q.push([x,z])}}
 if(!parents.has(end))return [];
 let path=[b],cur=b;while(key(...cur)!==start){cur=parents.get(key(...cur));path.push(cur)}path.reverse();
 const points=path.map(a=>cell(...a));points.push(to);
 // Only shortcut sections whose entire collision-expanded line is clear.
 const simplified=[];let here=from,idx=0;
 while(idx<points.length){let far=points.length-1;while(far>idx&&!segmentClear(here,points[far]))far--;if(!segmentClear(here,points[far]))return [];simplified.push(points[far]);here=points[far];idx=far+1}
 return simplified;
}
