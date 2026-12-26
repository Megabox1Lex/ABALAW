// Decorative globe animation; respect the office animation toggle.
export function globeFrame(elapsed,delta,enabled=true){
 const t=elapsed+(enabled?Math.max(0,Math.min(.06,delta)):0);
 return {elapsed:t,angle:t*.38%(2*Math.PI),height:1.49+Math.sin(t*1.55)*.045};
}
