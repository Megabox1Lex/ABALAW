// Scene-only boundaries in abstract virtual units; the lower level is decorative and has no shooting mechanics.
export const BASEMENT_SPAWN=[-5.55,3.70];
export const BASEMENT_EXIT=[-5.55,3.70];
export const basementObstacles=[
 {x1:-6.75,x2:-5.9,z1:-4.65,z2:-.9},
 {x1:-3.45,x2:-3.2,z1:-4.65,z2:.3},
 {x1:-.15,x2:.1,z1:-4.65,z2:.3},
 {x1:3.15,x2:3.4,z1:-4.65,z2:.3},
 {x1:-6.70,x2:6.70,z1:-5.35,z2:-4.65},
 {x1:3.6,x2:6.35,z1:3.25,z2:4.2},
 {x1:4.00,x2:5.4,z1:4.50,z2:5.15},
 {x1:-6.40,x2:-4.4,z1:4.7,z2:5.25}
];
export function basementBlocked(x,z,pad=.20){return x<-6.65+pad||x>6.65-pad||z<-5.15+pad||z>5.30-pad||basementObstacles.some(r=>x>=r.x1-pad&&x<=r.x2+pad&&z>=r.z1-pad&&z<=r.z2+pad)}
export const LEVELS=['office','range'];
export function validLevel(level){return LEVELS.includes(level)?level:'office'}
