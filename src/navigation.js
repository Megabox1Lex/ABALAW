// Grid routing within the room, avoiding the board table, executive desk and waiting furniture.
export const obstacles=[
 {x1:-4.79,x2:-3.21,z1:-3.49,z2:1.39}, // boardroom table on left
 {x1:-1.55,x2:1.55,z1:-4.36,z2:-3.34}, // partner desk
 {x1:3.25,x2:5.45,z1:-2.27,z2:-1.33}, // Lex's desk
 {x1:3.73,x2:6.43,z1:3.23,z2:4.21}, // pantry
 {x1:6.28,x2:6.89,z1:2.74,z2:3.38}, // refrigerator
 {x1:-1.16,x2:1.66,z1:3.22,z2:4.28}, // reception
 {x1:-6.10,x2:-3.38,z1:2.36,z2:3.32},
 {x1:-5.45,x2:-4.15,z1:3.75,z2:4.60},
 {x1:-6.35,x2:-5.50,z1:4.08,z2:5.00},
 {x1:-3.95,x2:-3.08,z1:4.08,z2:5.00},
 {x1:2.99,x2:6.12,z1:-5.36,z2:-4.60} // credenza
];
export function blocked(x,z,pad=.19){return obstacles.some(r=>x>=r.x1-pad&&x<=r.x2+pad&&z>=r.z1-pad&&z<=r.z2+pad)}
const step=.28,minX=-6.40,minZ=-4.85,nx=47,nz=36;
const cell=(i,j)=>[minX+i*step,minZ+j*step];
function nearest(x,z){let best=null,dist=Infinity;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const p=cell(i,j);if(blocked(...p))continue;const d=(p[0]-x)**2+(p[1]-z)**2;if(d<dist){dist=d;best=[i,j]}}return best}
export function route(from,to){
 if(Math.hypot(from[0]-to[0],from[1]-to[1])<.10)return [to];
 const a=nearest(...from),b=nearest(...to);if(!a||!b)return [to];
 const key=(i,j)=>j*nx+i,start=key(...a),end=key(...b),q=[a],parents=new Map([[start,null]]);
 const dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 for(let n=0;n<q.length;n++){const [i,j]=q[n];if(key(i,j)===end)break;for(const [di,dj] of dirs){const x=i+di,z=j+dj,k=key(x,z);if(x<0||z<0||x>=nx||z>=nz||parents.has(k)||blocked(...cell(x,z)))continue;if(di&&dj&&(blocked(...cell(i+di,j))||blocked(...cell(i,j+dj))))continue;parents.set(k,[i,j]);q.push([x,z])}}
 if(!parents.has(end))return [to];
 let path=[b],cur=b;while(key(...cur)!==start){cur=parents.get(key(...cur));path.push(cur)}path.reverse();
 const simplified=[];for(let i=0;i<path.length;i++){if(i===0||i===path.length-1||path[i][0]-path[i-1][0]!==path[i+1][0]-path[i][0]||path[i][1]-path[i-1][1]!==path[i+1][1]-path[i][1])simplified.push(cell(...path[i]))}
 if(simplified.length&&Math.hypot(simplified[0][0]-from[0],simplified[0][1]-from[1])<.22)simplified.shift();
 simplified.push(to);return simplified;
}
