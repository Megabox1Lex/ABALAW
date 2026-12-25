const formatter=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Manila',hourCycle:'h23',hour:'2-digit',minute:'2-digit',second:'2-digit'});
export function manilaParts(date=new Date()){
 const p=Object.fromEntries(formatter.formatToParts(date).map(x=>[x.type,x.value]));
 return {hour:Number(p.hour),minute:Number(p.minute),second:Number(p.second)};
}
export function clockAngles(date=new Date()){
 const {hour,minute,second}=manilaParts(date);
 return {hour:-Math.PI*2*((hour%12)+minute/60+second/3600)/12,minute:-Math.PI*2*(minute+second/60)/60,second:-Math.PI*2*second/60};
}
export function displayManila(date=new Date()){
 const {hour,minute,second}=manilaParts(date);
 return (hour%12||12)+':'+String(minute).padStart(2,'0')+':'+String(second).padStart(2,'0')+(hour<12?' AM':' PM');
}
