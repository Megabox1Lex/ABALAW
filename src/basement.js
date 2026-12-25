// Scene-only boundaries in abstract virtual units; the lower level is decorative and has no shooting mechanics.
export const BASEMENT_SPAWN=[-5.55,3.70];
export const BASEMENT_EXIT=[-5.55,3.70];
// Collision boxes correspond to display furnishings in the virtual armory.
export const basementObstacles=[
 {x1:-6.70,x2:6.70,z1:-5.35,z2:-4.65},
 {x1:-2.87,x2:-.70,z1:-5.29,z2:-4.20},
 {x1:-.39,x2:5.58,z1:-5.21,z2:-4.23},
 {x1:1.58,x2:5.72,z1:1.13,z2:3.59},
 {x1:-2.94,x2:-1.16,z1:2.96,z2:4.74}
];
export function basementBlocked(x,z,pad=.20){return x<-6.65+pad||x>6.65-pad||z<-5.15+pad||z>5.30-pad||basementObstacles.some(r=>x>=r.x1-pad&&x<=r.x2+pad&&z>=r.z1-pad&&z<=r.z2+pad)}
export const LEVELS=['office','range'];
export function validLevel(level){return LEVELS.includes(level)?level:'office'}

// World-space placement of the decorative armory wing, adjacent to the office.
export const RANGE_OFFSET=14.04;
export const RANGE_ENTRY=[RANGE_OFFSET-5.35,2.15];
export const OFFICE_ENTRY=[5.80,1.30];
export const RANGE_PORTAL={x:7.02,z:1.08,halfWidth:1.02};
