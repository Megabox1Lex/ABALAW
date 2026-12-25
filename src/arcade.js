// A self-contained, local, two-player timing arcade. The luminous disc is a
// game token, not a physical target model; no ballistics, targeting or hardware.
export const TURN_LIMIT=5;
export const newMatch=()=>({players:[{points:0,attempts:0,hits:0},{points:0,attempts:0,hits:0}],turn:0,finished:false,last:null});
export function tokenPosition(seconds){return Math.sin(seconds*1.55)}
export function tokenLit(position){return Math.abs(position)<.30}
export function playRound(state,position,style){
 if(state.finished)return state;
 const hit=tokenLit(position),turn=state.turn;
 const players=state.players.map((p,i)=>i===turn?{points:p.points+(hit?10:0),attempts:p.attempts+1,hits:p.hits+(hit?1:0)}:p);
 const finished=players.every(p=>p.attempts>=TURN_LIMIT);
 return {players,turn:finished?turn:1-turn,finished,last:{player:turn,hit,style}};
}
export function moveToy(position,axis,step){
 const bounds={x:[-6.05,6.05],y:[1.9,3.05],z:[-.8,4.65]};
 if(!Object.hasOwn(bounds,axis)||!Number.isFinite(step))return {...position};
 const [min,max]=bounds[axis];
 return {...position,[axis]:Math.max(min,Math.min(max,position[axis]+step))};
}

// Straight interpolation between two decorative artwork markers in the arcade.
export function ribbonPoint(from,to,progress){const t=Math.max(0,Math.min(1,progress));return from.map((v,i)=>v+(to[i]-v)*t)}
