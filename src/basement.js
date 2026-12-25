// Scene-only boundaries in abstract virtual units; the lower level is decorative and has no shooting mechanics.
export const BASEMENT_SPAWN=[-5.55,3.70];
export const BASEMENT_EXIT=[-5.55,3.70];
// Collision boxes correspond to display furnishings in the virtual armory.
export const basementObstacles=[
 {x1:-6.70,x2:6.70,z1:-5.35,z2:-4.65},
 {x1:-2.87,x2:-.70,z1:-5.29,z2:-4.20}, // display cabinets
 {x1:-.39,x2:5.58,z1:-5.21,z2:-4.23}, // console
 {x1:-3.25,x2:-3.11,z1:-5.36,z2:-.28}, // display divider
 {x1:-.62,x2:-.48,z1:-5.36,z2:-1.72}, // command room left
 {x1:-.55,x2:1.18,z1:-1.79,z2:-1.65}, // front with open door
 {x1:3.10,x2:6.68,z1:-1.79,z2:-1.33},
 {x1:6.61,x2:6.75,z1:-5.36,z2:-1.72},
 ...[1.02,2.60,4.18].map(x=>({x1:x-.37,x2:x+.37,z1:-3.66,z2:-2.86})), // chairs
 {x1:1.51,x2:5.79,z1:1.02,z2:3.70}, // static vehicle sculpture
 {x1:-2.94,x2:-1.16,z1:2.96,z2:4.74}, // costume pedestal
 {x1:-.82,x2:-.16,z1:3.68,z2:4.23}, // precision arcade stand
 {x1:-6.15,x2:-3.91,z1:4.15,z2:5.06}, // sofa
 {x1:-3.86,x2:-3.10,z1:3.30,z2:4.14}, // lounge chair
 {x1:-5.09,x2:-4.21,z1:3.01,z2:3.89} // table
];
export function basementBlocked(x,z,pad=.20){return x<-6.65+pad||x>6.65-pad||z<-5.15+pad||z>5.30-pad||basementObstacles.some(r=>x>=r.x1-pad&&x<=r.x2+pad&&z>=r.z1-pad&&z<=r.z2+pad)}
export const LEVELS=['office','range'];
export function validLevel(level){return LEVELS.includes(level)?level:'office'}

// World-space placement of the decorative armory wing, adjacent to the office.
export const RANGE_OFFSET=14.04;
export const RANGE_ENTRY=[RANGE_OFFSET-5.35,2.15];
export const OFFICE_ENTRY=[5.80,1.30];
export const RANGE_PORTAL={x:7.02,z:1.08,halfWidth:1.02};

// Additional visual rooms on the same virtual floor.
export const ROOF_Z=5.53;
export const ROOF_END=16.58;
export const GARDEN_PORTAL={x:-1.70,z:ROOF_Z,halfWidth:1.05};
export const HANGAR_PORTAL={x:RANGE_OFFSET+.10,z:ROOF_Z,halfWidth:1.08};
export const ROOF_PORTAL={x:RANGE_PORTAL.x,z:11.05,halfWidth:1.05};
export const GARDEN_ENTRY=[-1.70,7.18];
export const HANGAR_ENTRY=[RANGE_OFFSET+.10,7.18];
export function roomAt(x,z){return z>ROOF_Z?(x>RANGE_PORTAL.x?'hangar':'garden'):(x>RANGE_PORTAL.x?'range':'office')}
export const roofObstacles=[
 {x1:-6.3,x2:-3.8,z1:6.1,z2:9.0}, // flower and tree beds
 {x1:3.6,x2:6.3,z1:6.15,z2:9.0},
 {x1:-6.3,x2:-3.8,z1:13.3,z2:15.9},
 {x1:3.6,x2:6.3,z1:13.3,z2:15.9},
 {x1:-1.25,x2:1.25,z1:10.45,z2:12.95}, // fountain
 {x1:-6.1,x2:-4.20,z1:10.0,z2:12.25}, // shaded seats
 {x1:4.15,x2:6.0,z1:10.0,z2:10.55},
 {x1:4.15,x2:6.0,z1:12.2,z2:12.85},
 {x1:RANGE_OFFSET-2.3,x2:RANGE_OFFSET+3.35,z1:9.2,z2:13.70}, // raised arcade robot platforms
 {x1:RANGE_OFFSET+4.25,x2:RANGE_OFFSET+6.15,z1:14.65,z2:15.15}, // divider
 {x1:RANGE_OFFSET-5.95,x2:RANGE_OFFSET-3.65,z1:14.65,z2:15.15},
 {x1:RANGE_OFFSET-5.60,x2:RANGE_OFFSET-3.60,z1:8.98,z2:9.42},
 {x1:RANGE_OFFSET+3.65,x2:RANGE_OFFSET+5.65,z1:8.98,z2:9.42}
];
