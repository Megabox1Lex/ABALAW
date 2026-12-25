// A visual concierge character only. This routine never reads, writes, or fabricates real agent status.
export const SECRETARY_STOPS=[
 {point:[-4.78,2.13],kind:'desk',label:'At reception',yaw:Math.PI,dwell:95},
 {point:[-4.78,3.78],kind:'greet',label:'Greeting visitors',yaw:Math.PI,dwell:6},
 {point:[-2.72,-3.93],kind:'deliver',label:'Boardroom assistance',yaw:-Math.PI/2,dwell:5},
 {point:[.05,-2.68],kind:'deliver',label:'Partner assistance',yaw:0,dwell:5},
 {point:[4.35,-.83],kind:'deliver',label:'Lex assistance',yaw:0,dwell:5}
];
export function secretaryNext(i){return (i+1)%SECRETARY_STOPS.length}
