import {blocked,segmentClear,route} from './navigation.js';
import {roomAt} from './basement.js';
// Decorative companion navigation only; independent of actual assignment status.
export const JUSTUS_RECEPTION=[-4.78,2.13];
const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export function companionRoute(from,owner,yaw,occupied=[]){
 if(blocked(...from))return [];
 if(d(from,owner)>.72&&d(from,owner)<1.45&&segmentClear(from,owner)&&roomAt(...from)===roomAt(...owner))return [];
 const candidates=[];
 for(const radius of [1.12,1.46,1.85])for(const angle of [0,Math.PI/3,-Math.PI/3,2*Math.PI/3,-2*Math.PI/3,Math.PI]){
  const p=[owner[0]+Math.sin(yaw+angle)*radius,owner[1]+Math.cos(yaw+angle)*radius];
  if(!blocked(...p,.24)&&!occupied.some(q=>d(q,p)<.56)&&roomAt(...p)===roomAt(...owner))candidates.push(p)
 }
 for(const p of candidates)if(segmentClear(from,p))return [p];
 for(const p of candidates.slice(0,8)){const result=route(from,p);if(result.length)return result}
 return [];
}
