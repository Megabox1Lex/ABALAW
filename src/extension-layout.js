// Office-only expansion, coordinates in the existing virtual world.
export const BATH_FRONT=11.53;
export const EXT_FRONT=16.63;
export const GALLERY_ENTRY=[.35,11.95];
export const DINING_CENTER=[0,14.0];
export const DINING_CHAIRS=[...[-2.32,-1.16,0,1.16,2.32].flatMap(x=>[{x,z:12.91,yaw:Math.PI},{x,z:15.09,yaw:0}]),{x:-3.46,z:14,yaw:-Math.PI/2},{x:3.46,z:14,yaw:Math.PI/2}];
export const LOUNGE_ENTRY=[.4,7.1];
export const BATH_ENTRY=[-3.75,7.65];
export const WATCH_SEAT={x:3.25,z:9.4,yaw:0};
export const GAME_SEAT={x:5.25,z:9.4,yaw:0};
export const extensionFurniture=[
 {x1:2.83,x2:5.84,z1:9.68,z2:10.57}, // sofa base
 {x1:2.93,x2:5.65,z1:7.83,z2:8.60}, // table
 {x1:2.62,x2:5.94,z1:5.76,z2:6.24}, // media cabinet
 {x1:1.1,x2:1.92,z1:9.75,z2:10.59}, // armchair
 {x1:-6.48,x2:-4.70,z1:5.80,z2:6.62}, // vanity
 {x1:-6.48,x2:-5.55,z1:7.68,z2:8.53}, // toilet
 {x1:-6.70,x2:-6.36,z1:9.68,z2:11.24}, // shower wall fittings
 {x1:-4.09,x2:-3.03,z1:9.40,z2:11.45}, // freestanding bathtub and filler
 {x1:-6.36,x2:-5.43,z1:12.26,z2:15.48}, // left gallery window bench
 {x1:5.41,x2:6.44,z1:12.26,z2:15.48}, // right gallery window bench
 {x1:-2.96,x2:2.96,z1:13.34,z2:14.66}, // long dining table
 {x1:-6.73,x2:-2.95,z1:11.53,z2:11.86}, // framed artwork wall
 ...DINING_CHAIRS.map(c=>({x1:c.x-.38,x2:c.x+.38,z1:c.z-.40,z2:c.z+.40}))
];
