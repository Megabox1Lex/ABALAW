// First-person camera orientation and walking controls shared with tests.
export function lookVector(yaw,pitch=0){return [-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)]}
export function walkingVector(keys,yaw=0,relative=false){
 const x=Number(keys.has('d'))-Number(keys.has('a')),z=Number(keys.has('s'))-Number(keys.has('w'));
 const length=Math.hypot(x,z);if(!length)return [0,0];const dx=x/length,dz=z/length;
 return relative?[dx*Math.cos(yaw)+dz*Math.sin(yaw),-dx*Math.sin(yaw)+dz*Math.cos(yaw)]:[dx,dz];
}
export function dragLook(yaw,pitch,dx,dy){return [yaw-dx*.006,Math.max(-.72,Math.min(.72,pitch-dy*.005))]}
