// Pure decorative animation planner; agent status is never changed here.
export const IDLE_ACTIVITIES={
 chatLeft:{kind:'chat',x:-1.05,z:2.15,yaw:-Math.PI/2,label:'Chatting'},
 chatRight:{kind:'chat',x:.65,z:2.15,yaw:Math.PI/2,label:'Chatting'},
 coffee:{kind:'coffee',x:4.49,z:2.65,yaw:Math.PI,label:'Coffee break'},
 reading:{kind:'reading',x:3.90,z:-3.88,yaw:0,label:'Reading'},
 lounge:{kind:'lounge',x:4.42,z:4.81,yaw:Math.PI,label:'Relaxing'}
};
export function planIdle(agents,epoch=0){
 const idle=agents.filter(a=>a.status==='idle'||a.status==='completed').map(a=>a.id);
 if(!idle.length)return {};
 const shift=((epoch%idle.length)+idle.length)%idle.length;
 const ordered=idle.slice(shift).concat(idle.slice(0,shift));
 const result={};
 if(ordered.length>=2){result[ordered.shift()]={...IDLE_ACTIVITIES.chatLeft};result[ordered.shift()]={...IDLE_ACTIVITIES.chatRight}}
 const solo=[IDLE_ACTIVITIES.coffee,IDLE_ACTIVITIES.reading,IDLE_ACTIVITIES.lounge];
 ordered.forEach((id,i)=>result[id]={...solo[(i+epoch)%solo.length]});
 return result;
}
