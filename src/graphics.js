// Browser-local WebGL capability selection. No device information is sent anywhere.
export function graphicsMode(search='',compact=false){
 const override=new URLSearchParams(search).get('graphics');
 return override==='performance'||override==='high'?override:compact?'performance':'high';
}
export function selectWebGLContext(createCanvas,mode){
 const attempts=[
  {powerPreference:'high-performance',antialias:mode==='high'},
  {powerPreference:'default',antialias:false},
  {powerPreference:'low-power',antialias:false}
 ];
 for(let i=0;i<attempts.length;i++){
  const canvas=createCanvas();
  const attributes={...attempts[i],alpha:true,depth:true,stencil:false,preserveDrawingBuffer:false,failIfMajorPerformanceCaveat:false};
  try{
   const context=canvas.getContext('webgl2',attributes);
   if(context&&!context.isContextLost())return {canvas,context,attributes,mode:i===0?mode:'performance'};
  }catch{/* blocked or unavailable adapter: try browser defaults on a fresh canvas */}
 }
 throw new Error('WebGL 2 context unavailable');
}
export function supportsCinematic(mode,context){return mode==='high'&&!!context.getExtension('EXT_color_buffer_float')}
export function graphicsURL(href,mode){
 const u=new URL(href);u.searchParams.set('graphics',mode==='high'?'high':'performance');return u.toString();
}
