export const AGENTS = [
  {id:'lex',name:'Lex',role:'Office manager',color:'#db9c4c',desk:[0,-3.75],skin:'#efbd76'},
  {id:'iris',name:'Iris',role:'Correspondence',color:'#5c9ac5',desk:[-4.45,-3.1],skin:'#e8bd92'},
  {id:'themis',name:'Themis',role:'Legal research',color:'#b65b6e',desk:[4.45,-3.1],skin:'#e5b58b'},
  {id:'chronos',name:'Chronos',role:'Scheduling',color:'#739a67',desk:[-4.45,.65],skin:'#e9c69b'},
  {id:'athena',name:'Athena',role:'Teaching & coaching',color:'#9d82c5',desk:[4.45,.65],skin:'#e9bfa3'}
];
export const LABELS={working:'Working',waiting:'Waiting',attention:'Needs attention',completed:'Completed',idle:'Idle',unknown:'Unknown'};
export const DEMO = {lex:'working',iris:'working',themis:'working',chronos:'idle',athena:'idle'};
export function effective(row,now=Date.now()){
  if(!row || !Object.hasOwn(LABELS,row.status) || !row.last_verified_at || !row.expires_at) return 'unknown';
  const t=Date.parse(row.last_verified_at),expiry=Date.parse(row.expires_at);
  if(!Number.isFinite(t)||!Number.isFinite(expiry)||t>now+60000||expiry<=now) return 'unknown';
  return row.status;
}
export function deriveRows(rows,mode,now=Date.now()){
  return AGENTS.map(a=>{const row=rows.find(r=>r.id===a.id);return {...a,status:mode==='demo'?DEMO[a.id]:effective(row,now),category:mode==='demo'?(DEMO[a.id]==='working'?'Sample task':null):row?.task_category??null,last:mode==='demo'?null:row?.last_verified_at??null}});
}
