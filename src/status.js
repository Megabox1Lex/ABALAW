export const AGENTS = [
  {id:'lex',name:'Lex',role:'Office manager',color:'#db9c4c',desk:[3.94,-.55],skin:'#efbd76'},
  {id:'iris',name:'Iris',role:'Correspondence',color:'#5c9ac5',desk:[-1.75,-2.03],skin:'#e8bd92'},
  {id:'themis',name:'Themis',role:'Legal research',color:'#b65b6e',desk:[1.75,-2.03],skin:'#e5b58b'},
  {id:'chronos',name:'Chronos',role:'Scheduling',color:'#739a67',desk:[-1.75,.93],skin:'#e9c69b'},
  {id:'athena',name:'Athena',role:'Teaching & coaching',color:'#9d82c5',desk:[1.75,.93],skin:'#e9bfa3'},
  {id:'justus',name:'Justus',role:'PH-law AI co-counsel',color:'#b7a16a',skin:'#d9aa83',companion:true},
  {id:'atlas',name:'Atlas',role:'News & current affairs',color:'#559f9e',skin:'#d4ad8b',deskOnly:true}
];
export const LABELS={working:'Working',waiting:'Waiting',attention:'Needs attention',completed:'Completed',idle:'Idle',unknown:'Unknown'};
export function effective(row,now=Date.now()){
  if(!row || !Object.hasOwn(LABELS,row.status) || !row.last_verified_at || !row.expires_at) return 'unknown';
  const t=Date.parse(row.last_verified_at),expiry=Date.parse(row.expires_at);
  if(!Number.isFinite(t)||!Number.isFinite(expiry)||t>now+60000||expiry<=now) return 'unknown';
  return row.status;
}
export function deriveRows(rows,mode,now=Date.now()){
  return AGENTS.map(a=>{const row=rows.find(r=>r.id===a.id);return {...a,status:effective(row,now),last:row?.last_verified_at??null}});
}
