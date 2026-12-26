import {WATCH_SEAT,GAME_SEAT} from './extension-layout.js';
// Pure decorative animation planner; agent status is never changed here.
export const IDLE_ACTIVITIES={
 chatLeft:{kind:'chat',x:-1.05,z:2.15,yaw:-Math.PI/2,label:'Chatting'},
 chatRight:{kind:'chat',x:.65,z:2.15,yaw:Math.PI/2,label:'Chatting'},
 coffee:{kind:'coffee',x:4.49,z:2.65,yaw:Math.PI,label:'Coffee break'},
 reading:{kind:'reading',x:3.90,z:-3.88,yaw:0,label:'Reading'},
 lounge:{kind:'lounge',...WATCH_SEAT,label:'Watching TV · simulated'},
 game:{kind:'game',...GAME_SEAT,label:'Playing video game · simulated'}
};
export function planIdle(agents,epoch=0){
 const idle=agents.filter(a=>!a.deskOnly&&(a.status==='idle'||a.status==='completed')).map(a=>a.id);
 if(!idle.length)return {};
 const shift=((epoch%idle.length)+idle.length)%idle.length;
 const ordered=idle.slice(shift).concat(idle.slice(0,shift));
 const result={};
 if(ordered.length>=2){result[ordered.shift()]={...IDLE_ACTIVITIES.chatLeft};result[ordered.shift()]={...IDLE_ACTIVITIES.chatRight}}
 const solo=[IDLE_ACTIVITIES.coffee,IDLE_ACTIVITIES.reading,IDLE_ACTIVITIES.lounge,IDLE_ACTIVITIES.game];
 ordered.forEach((id,i)=>result[id]={...solo[(i+epoch)%solo.length]});
 return result;
}

// Desk-first visual schedule, independent of verified status.
// At any time at most two idle/completed agents take a short decorative break.
export const DESK_CYCLE_SECONDS=100;
export const DESK_PERIOD_SECONDS=78;
export function planDeskFirst(agents,elapsed=0){
 const clock=Math.max(0,elapsed),epoch=Math.floor(clock/DESK_CYCLE_SECONDS);
 if(clock%DESK_CYCLE_SECONDS<DESK_PERIOD_SECONDS)return {};
 const idle=agents.filter(a=>!a.deskOnly&&(a.status==='idle'||a.status==='completed'));
 if(!idle.length)return {};
 const offset=(epoch*2)%idle.length;
 const group=idle.slice(offset).concat(idle.slice(0,offset)).slice(0,2);
 // Rotate between social chats and individual environment activities.
 if(group.length===2&&epoch%2===0){return {[group[0].id]:IDLE_ACTIVITIES.chatLeft,[group[1].id]:IDLE_ACTIVITIES.chatRight}}
 const solo=[IDLE_ACTIVITIES.coffee,IDLE_ACTIVITIES.reading,IDLE_ACTIVITIES.lounge,IDLE_ACTIVITIES.game];
 return Object.fromEntries(group.map((a,i)=>[a.id,{...solo[(epoch+i)%solo.length]}]));
}

// Decorative motion is deliberately separate from telemetry. Unknown avatars can take
// a generic stroll; their verified status remains Unknown and they do not act out work.
export const ROAM_CYCLE_SECONDS=70;
export const ROAM_DESK_SECONDS=45;
export function canRoam(agent){return !agent.companion&&['idle','completed','unknown'].includes(agent.status)}
export function planOccasionalRoam(agents,elapsed=0){
 const clock=Math.max(0,elapsed),epoch=Math.floor(clock/ROAM_CYCLE_SECONDS);
 if(clock%ROAM_CYCLE_SECONDS<ROAM_DESK_SECONDS)return {};
 const candidates=agents.filter(canRoam);if(!candidates.length)return {};
 const offset=(epoch*2)%candidates.length;
 const selected=candidates.slice(offset).concat(candidates.slice(0,offset)).slice(0,2);
 const spots=[{kind:'roam',x:-1.05,z:2.15,yaw:Math.PI/2,label:'Strolling · simulated'},{kind:'roam',x:1.85,z:1.70,yaw:0,label:'Strolling · simulated'},{kind:'roam',x:.4,z:7.1,yaw:Math.PI/2,label:'Strolling · simulated'}];
 const leisure=[IDLE_ACTIVITIES.coffee,IDLE_ACTIVITIES.reading,IDLE_ACTIVITIES.lounge,IDLE_ACTIVITIES.game];
 return Object.fromEntries(selected.map((a,i)=>[a.id,a.deskOnly?{kind:'roam',x:21.64,z:-2.40,yaw:0,label:'Stretching · simulated'}:a.status==='unknown'?spots[(epoch+i)%spots.length]:leisure[(epoch+i)%leisure.length]]));
}
