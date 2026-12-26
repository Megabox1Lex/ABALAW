import React,{useEffect,useState,useRef,useMemo} from 'react';
import {createRoot} from 'react-dom/client';
import {createClient} from '@supabase/supabase-js';
import {SUPABASE_URL,SUPABASE_KEY} from './config';
import {LABELS,deriveRows} from './status';
import {displayManila} from './clock';
import {makeOffice} from './office';
import {newChessGame,chessSnapshot,selectChessSquare,PIECE_NAMES,PIECE_ICONS} from './chess-game';
import {newMatch,playRound,tokenLit,TURN_LIMIT} from './arcade';
import './style.css';
const db=createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
const manilaTime=()=>displayManila(new Date());
function Stamp({value}){return value?new Intl.DateTimeFormat('en-PH',{timeZone:'Asia/Manila',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}).format(new Date(value)):'Not verified';}
const EQUIPMENT={handgun:'Handgun',rifle:'Rifle',heavy:'Heavy rifle',precision:'Precision rifle',sword:'Sword',blade:'Energy blade'};
function Office(){
 const [rows,setRows]=useState([]),[connection,setConnection]=useState('Connecting…'),[selected,setSelected]=useState('lex'),[lighting,setLighting]=useState('auto'),[panel,setPanel]=useState(true),[firstPerson,setFirstPerson]=useState(false),[area,setArea]=useState('office'),[armor,setArmor]=useState(false),[costumePulse,setCostumePulse]=useState(false),[webgl,setWebgl]=useState(true),[tick,setTick]=useState(Date.now()),[motion,setMotion]=useState(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 const [mediaMode,setMediaMode]=useState('auto');
 const [arcadeTab,setArcadeTab]=useState('range'),[match,setMatch]=useState(newMatch),[token,setToken]=useState(0),[bow,setBow]=useState(false),[shotStyle,setShotStyle]=useState('handgun'),[arcadeOpen,setArcadeOpen]=useState(true),[gear,setGear]=useState('handgun'),[fireMode,setFireMode]=useState('single'),[practice,setPractice]=useState(false),[shotOutcome,setShotOutcome]=useState(null),[pulseMode,setPulseMode]=useState('single'),[followJustus,setFollowJustus]=useState(false);
 const matchRef=useRef(match);matchRef.current=match;
 const chessGame=useRef(null),chessSelected=useRef(null),promotionRef=useRef('q');
 if(!chessGame.current)chessGame.current=newChessGame();
 const [chessState,setChessState]=useState(()=>chessSnapshot(chessGame.current)),[promotion,setPromotion]=useState('q');
 promotionRef.current=promotion;
 function chessClick(square){chessSelected.current=selectChessSquare(chessGame.current,chessSelected.current,square,promotionRef.current);setChessState(chessSnapshot(chessGame.current,chessSelected.current))}
 function resetChess(){chessGame.current=newChessGame();chessSelected.current=null;setChessState(chessSnapshot(chessGame.current))}
 function undoChess(){chessGame.current.undo();chessSelected.current=null;setChessState(chessSnapshot(chessGame.current))}

 const host=useRef(null),scene=useRef(null),labels=useRef({}),agentState=useRef([]),pulseTimeout=useRef(null);
 const agents=useMemo(()=>deriveRows(rows,'live',tick),[rows,tick]);agentState.current=agents;
 const current=agents.find(a=>a.id===selected)||agents[0];
 useEffect(()=>{const t=setInterval(()=>setTick(Date.now()),1000);return()=>clearInterval(t)},[]);
 useEffect(()=>{let cancelled=false,subscribed=false,sequence=0;
  const refresh=async()=>{const n=++sequence;const {data,error}=await db.from('team_lex_presence').select('id,status,last_verified_at,expires_at');if(cancelled||n!==sequence)return;if(error){setRows([]);setConnection('Unavailable');}else{setRows(data||[]);setConnection(subscribed?'Live feed connected':'Polling status');setTick(Date.now())}};
  refresh();const ch=db.channel('team-lex-public-presence').on('postgres_changes',{event:'*',schema:'public',table:'team_lex_presence'},()=>refresh()).subscribe(s=>{if(cancelled)return;subscribed=s==='SUBSCRIBED';if(subscribed)refresh();else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT'||s==='CLOSED'){setConnection('Reconnecting…');refresh()}});
  const t=setInterval(refresh,30000);return()=>{cancelled=true;clearInterval(t);db.removeChannel(ch)}},[]);
 useEffect(()=>{try{scene.current=makeOffice(host.current,{onSelect:setSelected,getAgents:()=>agentState.current,labels:()=>labels.current,onAreaChange:setArea,onArcadeTick:setToken,onGearSelect:k=>{chooseGear(k);setArcadeTab('range')},onChessSquare:square=>{setArcadeOpen(true);setArcadeTab('chess');chessClick(square)}});scene.current.setMatch(matchRef.current);scene.current.setChess(chessSnapshot(chessGame.current));}catch(e){console.warn('3D unavailable',e);setWebgl(false)}return()=>{scene.current?.dispose();scene.current=null}},[]);
 useEffect(()=>{scene.current?.setLighting(lighting)},[lighting]);useEffect(()=>{scene.current?.setMotion(motion)},[motion]);useEffect(()=>{scene.current?.setSelected(selected)},[selected]);useEffect(()=>{scene.current?.setFirstPerson(firstPerson)},[firstPerson]);useEffect(()=>{scene.current?.setArmor(armor)},[armor]);useEffect(()=>{scene.current?.setBow(area==='range'&&bow);scene.current?.setGear(area==='range'&&!bow?gear:'')},[bow,gear,area]);
 useEffect(()=>{scene.current?.setChess(chessState)},[chessState]);useEffect(()=>{scene.current?.setCompanion(followJustus)},[followJustus]);
 const count=s=>agents.filter(a=>a.status===s).length;
 useEffect(()=>()=>clearTimeout(pulseTimeout.current),[]);
 useEffect(()=>{if(area!=='range'){clearTimeout(pulseTimeout.current);setCostumePulse(false);setBow(false)}},[area]);
 const swordMode=gear==='sword'||gear==='blade';
 function chooseGear(k){setBow(false);setGear(k);if(k==='sword'||k==='blade')setFireMode('single')}
 function showCostumeEffect(style=gear){
  if(!scene.current||area!=='range'||costumePulse||(!practice&&matchRef.current.finished))return;
  if(style!=='bow'&&!scene.current.costumeEffect(swordMode?'single':fireMode))return;
  if(style==='bow'&&!bow)return;

  const result=playRound(practice?newMatch():matchRef.current,token,style);
  if(!practice){matchRef.current=result;setMatch(result);scene.current.setMatch(result)}
  setShotOutcome(result.last.hit);const currentMode=style==='bow'||swordMode?'single':fireMode;setPulseMode(currentMode);scene.current.arcadeHit(result.last.hit,style,currentMode);

  setShotStyle(style);setCostumePulse(true);clearTimeout(pulseTimeout.current);pulseTimeout.current=setTimeout(()=>setCostumePulse(false),1060)
 }
 function resetMatch(){const fresh=newMatch();matchRef.current=fresh;setMatch(fresh);scene.current?.setMatch(fresh);clearTimeout(pulseTimeout.current);setCostumePulse(false)}

 return <main><header><div className="brand"><div className="mark">🦉</div><div><div className="brand-title">TEAM LEX <span>OFFICE</span></div><div className="subtitle">Arroz Balbin &amp; Associates • Virtual workspace</div></div></div><div className="head-right"><span className={'connection '+(connection==='Live feed connected'?'ok':'')}>{connection.toUpperCase()}</span><span className="clock">{manilaTime()} PHT</span><button className="ghost" onClick={()=>setPanel(v=>!v)}>{panel?'Hide directory':'Show directory'}</button></div></header>
 <section className="layout"><div className="stage" data-area={area}><div className="scene" ref={host}/><div className="labels">{agents.map(a=><button key={a.id} ref={el=>labels.current[a.id]=el} className={'bubble '+a.status+(selected===a.id?' selected':'')} onClick={()=>setSelected(a.id)}><b>{a.name}</b><span>{LABELS[a.status]}</span></button>)}<div ref={el=>labels.current.owner=el} className="bubble owner-bubble"><b>Atty. Keith</b><span>{armor?'Tactical supersoldier':'Managing Partner'}</span></div></div>
 {!webgl&&<div className="fallback"><div className="fallback-title">WebGL 2 unavailable</div><p>Enable hardware acceleration for the 3D room. Live status is still available below.</p><div className="floorplan">{agents.map(a=><button key={a.id} onClick={()=>setSelected(a.id)}><span>▣</span><b>{a.name}</b><small>{LABELS[a.status]}</small></button>)}</div></div>}

 <button className="view-toggle" disabled={!webgl} aria-pressed={firstPerson} onClick={()=>setFirstPerson(v=>!v)}>{firstPerson?'▣ Overview':'◉ First person'}</button>
 <button className="level-toggle" disabled={!webgl} onClick={()=>area==='office'?scene.current?.goToRange():scene.current?.goToOffice()}>{area==='office'?'→ Walk to range':'← Walk to office'}</button>
 <button className="companion-toggle" title="Toggle Justus between reception and following you" disabled={!webgl} aria-pressed={followJustus} onClick={()=>setFollowJustus(v=>!v)}>{followJustus?'Justus: Follow':'Justus: Reception'}</button>
 <div className="extension-controls"><button disabled={!webgl} onClick={()=>scene.current?.goToLounge()}>Lounge</button><button disabled={!webgl} onClick={()=>scene.current?.goToBathroom()}>Bathroom</button><button disabled={!webgl} onClick={()=>setMediaMode(scene.current?.toggleMedia()||'auto')} title="Switch lounge TV between scenic channel and game demo">{mediaMode==='game'?'TV channel':'TV / Game'}</button></div>

 {area==='range'&&<div className="level-caption">ARMORY <span>Arcade · interactive virtual exhibits</span></div>}

 {(area==='range'||armor)&&<button className="armor-toggle" disabled={!webgl} aria-pressed={armor} onClick={()=>setArmor(v=>!v)}>{armor?'Remove tactical suit':'Wear tactical suit'}</button>}
 {area==='range'&&armor&&<div className="costume-controls"><button disabled={!webgl||firstPerson} onClick={()=>scene.current?.inspectCostume()}>Inspect suit</button><small>Tactical costume</small></div>}
 {area==='range'&&<div className={'arcade-panel'+(!arcadeOpen?' collapsed':'')+(arcadeTab==='chess'&&arcadeOpen?' chess-open':'')}>
 <button className="arcade-heading" aria-expanded={arcadeOpen} onClick={()=>setArcadeOpen(v=>!v)}><span>ARCADE &amp; EXHIBITS</span><span>{arcadeOpen?'−':'+'}</span></button>
 {arcadeOpen&&<><div className="arcade-tabs">{[['range','Range'],['rack','Gear'],['turret','Turret'],['drone','Drone'],['chess','Chess']].map(([id,label])=><button key={id} aria-pressed={arcadeTab===id} onClick={()=>setArcadeTab(id)}>{label}</button>)}</div>
 {arcadeTab==='range'&&<div className="arcade-body">
 <div className="arcade-scores">{match.players.map((p,i)=><div key={i} className={i===match.turn&&!match.finished?'turn':''}><span>PLAYER {i+1}{i===match.turn&&!match.finished?' • TURN':''}</span><strong>{String(p.points).padStart(2,'0')}</strong><small>{p.attempts}/{TURN_LIMIT} tries · {p.hits} hits</small></div>)}</div>
 <div className="arcade-track" aria-label="Moving arcade target"><div className="arcade-zone"/><i className={tokenLit(token)?'lit':''} style={{left:((token+1)*.5*100)+'%'}}/></div>
 <div className="arcade-indicator" data-lit={tokenLit(token)}>{tokenLit(token)?'GLOW! Play now':'Wait for the green glow'}</div>
 <label className="arcade-select">Equipment <select value={bow?'bow':gear} onChange={e=>{if(e.target.value==='bow')setBow(true);else chooseGear(e.target.value)}}>{Object.entries(EQUIPMENT).map(([id,label])=><option key={id} value={id}>{label}</option>)}<option value="bow">Bow and arrow</option></select></label>
 {!bow&&!swordMode&&<div className="arcade-actions"><button aria-pressed={fireMode==='single'} onClick={()=>setFireMode('single')}>Single shot</button><button aria-pressed={fireMode==='auto'} onClick={()=>setFireMode('auto')}>Full auto</button></div>}
 <div className="arcade-actions"><button className="primary-arcade" disabled={costumePulse||(!practice&&match.finished)} onClick={()=>showCostumeEffect(bow?'bow':gear)}>{bow?'Shoot arrow':swordMode?'Swing':fireMode==='auto'?'Fire (auto)':'Fire (single)'}</button><button disabled={firstPerson} onClick={()=>scene.current?.focusDisplay('range')}>View range</button></div>
 <div className="arcade-result" aria-live="polite">{practice?'Practice • no score':match.finished?(match.players[0].points===match.players[1].points?'Draw!':('Player '+(match.players[0].points>match.players[1].points?1:2)+' wins!')):match.last?'Player '+(match.last.player+1)+': '+(match.last.hit?'HIT +10':'MISS'):'Two players • five attempts each'}</div>
 <div className="arcade-actions"><button className="arcade-reset" onClick={resetMatch}>New match</button><button aria-pressed={practice} onClick={()=>setPractice(v=>!v)}>{practice?'Practice ON':'Practice OFF'}</button></div><small>Local arcade game. Auto displays repeated light pulses; one scored turn.</small>
 </div>}
 {arcadeTab==='rack'&&<div className="arcade-body"><div className="arcade-kicker">EQUIPMENT WALL</div><p>Select a virtual costume prop, then play the timing game in Range.</p><div className="gear-options">{Object.entries(EQUIPMENT).map(([id,label])=><button key={id} aria-pressed={!bow&&gear===id} onClick={()=>chooseGear(id)}>{label}</button>)}<button aria-pressed={bow} onClick={()=>setBow(true)}>Bow and arrow</button></div><div className="arcade-actions"><button disabled={firstPerson} onClick={()=>scene.current?.focusDisplay('rack')}>View wall</button><button onClick={()=>setArcadeTab('range')}>Play range</button></div><small>Nonphysical arcade props.</small></div>}
 {arcadeTab==='chess'&&<div className="arcade-body chess-panel">
 <div className="chess-title"><div><div className="arcade-kicker">CHESS LOUNGE</div><div className="chess-status" aria-live="polite">{chessState.status}</div></div><span className={'chess-turn '+(chessState.turn==='w'?'white':'black')}>♚</span></div>
 <div className="chess-grid" aria-label="Chessboard">
 {chessState.squares.map(({square,r,c,piece})=><button key={square} className={'chess-square '+((r+c)%2?'dark':'light')+(chessState.selected===square?' selected':'')+(chessState.legal.includes(square)?' legal':'')+(chessState.last.includes(square)?' last':'')} aria-label={square+(piece?' '+(piece.color==='w'?'white':'black')+' '+PIECE_NAMES[piece.type]:' empty')} aria-pressed={chessState.selected===square} onClick={()=>chessClick(square)}>
 {c===0&&<small className="rank-label">{8-r}</small>}{r===7&&<small className="file-label">{square[0]}</small>}
 {piece&&<span className={'chess-piece '+(piece.color==='w'?'white':'black')}>{PIECE_ICONS[piece.type]}</span>}
 {chessState.legal.includes(square)&&!piece&&<i className="chess-dot" aria-hidden="true"/>}</button>)}
 </div>
 <div className="chess-help">Tap a piece, then a highlighted square. Play locally with a friend.</div>
 <label className="arcade-select">Promote to <select value={promotion} onChange={e=>setPromotion(e.target.value)}><option value="q">Queen</option><option value="r">Rook</option><option value="b">Bishop</option><option value="n">Knight</option></select></label>
 <div className="chess-history" aria-label="Move history">{chessState.history.length?chessState.history.map((m,i)=><span key={i}>{i%2===0?<b>{Math.floor(i/2)+1}.</b>:null}{m}</span>):<span>No moves yet</span>}</div>
 <div className="arcade-actions"><button onClick={undoChess} disabled={!chessState.history.length}>Undo move</button><button onClick={resetChess}>New game</button></div>
 <button disabled={firstPerson} onClick={()=>scene.current?.focusChess()}>View 3D chess set</button>
 </div>}
 {arcadeTab==='turret'&&<div className="arcade-body"><div className="arcade-kicker">ROOFTOP DISPLAY</div><p>Rotate the sci-fi display turret on the vehicle.</p><div className="arcade-actions"><button onClick={()=>scene.current?.rotateDisplay(-.45)} aria-label="Rotate display turret left">↶ Left</button><button onClick={()=>scene.current?.rotateDisplay(.45)} aria-label="Rotate display turret right">Right ↷</button></div><button disabled={firstPerson} onClick={()=>scene.current?.focusDisplay('turret')}>View vehicle</button><small>Animated display only.</small></div>}
 {arcadeTab==='drone'&&<div className="arcade-body"><div className="arcade-kicker">UNARMED TOY DRONE</div><p>Fly the virtual camera toy around the wing.</p><div className="drone-directions">{[['z',-.45,'↑','Drone forward'],['x',-.45,'←','Drone left'],['z',.45,'↓','Drone back'],['x',.45,'→','Drone right'],['y',.25,'⇧','Drone up'],['y',-.25,'⇩','Drone down']].map(([axis,step,icon,label])=><button key={label} aria-label={label} onClick={()=>scene.current?.moveDrone(axis,step)}>{icon}</button>)}</div><div className="arcade-actions"><button onClick={()=>scene.current?.resetDrone()}>Return toy</button><button disabled={firstPerson} onClick={()=>scene.current?.focusDisplay('drone')}>View drone</button></div><small>Virtual scene controls, not real flight controls.</small></div>}
 </>}
 </div>}
 {costumePulse&&area==='range'&&<div className={'costume-effect'+(firstPerson?' first':'')} role="status">{shotOutcome?(practice?'✧ HIT':'✧ HIT +10'):'MISS'} · {shotStyle==='bow'?'Arrow':EQUIPMENT[shotStyle]}</div>}{costumePulse&&area==='range'&&firstPerson&&<div className={'energy-screen'+(shotStyle==='bow'?' arrow-screen':(shotStyle==='sword'||shotStyle==='blade')?' sword-screen':pulseMode==='auto'?' auto-screen':'')} aria-hidden="true"><i/><i/><i/><i/></div>}
 {firstPerson&&<div className="walking-controls" aria-label="First person movement">{[['w','↑','Forward'],['a','←','Left'],['s','↓','Back'],['d','→','Right']].map(([key,arrow,name])=><button key={key} aria-label={name} onPointerDown={e=>{e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);scene.current?.setMoveKey(key,true)}} onPointerUp={()=>scene.current?.setMoveKey(key,false)} onPointerCancel={()=>scene.current?.setMoveKey(key,false)} onLostPointerCapture={()=>scene.current?.setMoveKey(key,false)}>{arrow}</button>)}<small>Drag to look · hold arrows to walk</small></div>}
 <div className="toolbar"><label>Room light <select value={lighting} onChange={e=>setLighting(e.target.value)}><option value="auto">Manila time</option><option value="day">Daytime</option><option value="evening">Evening</option><option value="night">Nighttime</option></select></label><div className="controls"><button disabled={!webgl||firstPerson} aria-label="Zoom in" onClick={()=>scene.current?.zoom(.85)}>+</button><button disabled={!webgl||firstPerson} aria-label="Zoom out" onClick={()=>scene.current?.zoom(1.18)}>−</button><button disabled={!webgl||firstPerson} aria-label="Rotate left" onClick={()=>scene.current?.rotate(-.3)}>↶</button><button disabled={!webgl||firstPerson} aria-label="Rotate right" onClick={()=>scene.current?.rotate(.3)}>↷</button><button disabled={!webgl} aria-label="Reset camera" onClick={()=>scene.current?.reset()}>⌂</button></div><label className="motion"><input type="checkbox" checked={motion} onChange={e=>setMotion(e.target.checked)}/> Animations</label></div>
 <div className="hint">Verified activity only • Expired or unavailable status shows Unknown. <span>{firstPerson?'Drag to look · WASD to walk':'Drag to orbit · Scroll to zoom'}</span></div></div>
 {panel&&<aside><div className="aside-head"><div className="eyebrow">PERSONNEL</div><h2>Agent directory</h2><p>{count('working')} working · {count('idle')} idle · {count('unknown')} unknown{count('completed')?' · '+count('completed')+' completed':''}</p></div><div className="list">{agents.map(a=><button key={a.id} className={'agent-row '+(selected===a.id?'active':'')} onClick={()=>setSelected(a.id)}><span className="avatar" style={{background:a.color}}>{a.id==='lex'?'🦉':a.id==='justus'?'🛸':a.name[0]}</span><span className="agent-info"><b>{a.name}</b><small>{a.role}</small></span><span className={'pill '+a.status}><i/>{LABELS[a.status]}</span></button>)}</div>
 <section className="detail"><div className="eyebrow">SELECTED AGENT</div><h3>{current.name} <span className={'pill '+current.status}><i/>{LABELS[current.status]}</span></h3><p>{current.status==='working'?'Verified assignment in progress':current.status==='idle'?'No active assignment observed':current.status==='completed'?'Most recently completed an assignment':current.status==='waiting'?'Waiting on the next step':current.status==='attention'?'Needs attention':'Status has not been verified recently.'}</p><small>Last verified: <Stamp value={current.last}/></small>{current.id==='justus'&&<p>Specialized Philippine-law AI co-counsel: litigation strategy, evidence and pleading review. Reception and companion hovering animations are simulated; work remains subject to your professional judgment.</p>}</section>
 <section className="auth"><div className="eyebrow">REAL-TIME PRESENCE</div><p>Public read-only status. No login required.</p><p>Only status and its verification time are shared. Client matters, task contents, correspondence and credentials stay private. Idle conversations and Justus’s companion animation are simulated; they do not represent actual agent messages or work.</p><div className="owner-card"><div className="eyebrow">YOUR AVATAR</div><div className="owner-title">Atty. Keith <small>Managing Partner</small></div><p>Move with W A S D, or return to your executive desk.</p><div className="owner-buttons"><button disabled={!webgl} onClick={()=>scene.current?.goToDesk()}>Go to my desk</button><button disabled={!webgl} onClick={()=>scene.current?.walkOwner()}>Stand up</button></div></div><div className="login-state">{connection==='Unavailable'?'Status feed unavailable. Agent observations are unknown.':connection==='Reconnecting…'?'Reconnecting to the status feed.':connection==='Live feed connected'?(count('unknown')===agents.length?'Connected, but no current verified observations.':'Receiving status changes from Supabase.'):connection==='Polling status'?(count('unknown')===agents.length?'Polling; no current verified observations.':'Checking the database periodically.'):'Attempting to connect.'}</div></section></aside>}</section><footer><span>TEAM LEX • Executive Workspace</span><span>Real status updates only. No confidential task data.</span></footer></main>
}
createRoot(document.getElementById('root')).render(<Office/>);
