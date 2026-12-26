import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

// Seeded generation keeps the architectural finishes consistent between reloads.
export function seeded(seed=137){
 let s=seed>>>0;
 return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
}
export function spineLayout(width,seed=41){
 const random=seeded(seed),out=[];let x=-width/2+.025;
 const shades=['#703d38','#293f42','#786040','#324b3b','#514154','#a58b62','#304052'];
 while(x<width/2-.082){
   const w=Math.min(.065+random()*.077,width/2-x-.018),h=.20+random()*.155;
   if(w<.038)break;
   out.push({x:x+w/2,w,h,depth:.19+random()*.047,color:shades[Math.floor(random()*shades.length)],bands:random()>.46?2:1});
   x+=w+.012+random()*.012;
 }
 return out;
}
const texCache=new Map(),materialCache=new Map();
function finishTexture(kind){
 if(texCache.has(kind))return texCache.get(kind);
 const c=document.createElement('canvas');c.width=c.height=512;const ctx=c.getContext('2d'),r=seeded(kind==='walnut'?873:kind==='leather'?329:kind==='stone'?772:119);
 const im=ctx.createImageData(512,512);
 for(let y=0;y<512;y++)for(let x=0;x<512;x++){
   let v=236;
   if(kind==='walnut'){
     const t=x+4*Math.sin(y*.028)+2*Math.sin(y*.081+x*.014);
     v=222+13*Math.sin(t*.21)+7*Math.sin(t*.82)+5*Math.sin(t*2.73)+r()*12;
   }else if(kind==='leather'){
     v=235+(r()-.5)*25+4*Math.sin(x*1.6)*Math.sin(y*1.46);
   }else if(kind==='carpet'){
     v=224+((x%4===0||y%4===0)?-6:6)+r()*14+3*Math.cos((x+y)*Math.PI/8);
   }else{
     const wave=Math.sin(x*.022+y*.013+1.3*Math.sin(y*.042)+.62*Math.cos(x*.059));
     v=241-31*Math.exp(-Math.abs(wave)*21)+r()*9;
   }
   const i=(y*512+x)*4;im.data[i]=im.data[i+1]=im.data[i+2]=Math.max(0,Math.min(255,v));im.data[i+3]=255;
 }
 ctx.putImageData(im,0,0);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;t.wrapS=t.wrapT=THREE.RepeatWrapping;
 texCache.set(kind,t);return t;
}
function finish(kind,color){
 const k=kind+color;if(materialCache.has(k))return materialCache.get(k);
 const settings={walnut:[.42,.02,.09],leather:[.72,0,.055],carpet:[.95,0,.038],stone:[.31,.05,.06]};
 const [roughness,metalness,bumpScale]=settings[kind];
 const map=finishTexture(kind);const material=new THREE.MeshStandardMaterial({color,map,bumpMap:map,roughness,metalness,bumpScale});
 materialCache.set(k,material);return material;
}
export function finishedBox(parent,x,y,z,w,h,d,color,kind='walnut',radius=.035){
 const geo=new RoundedBoxGeometry(w,h,d,2,Math.min(radius,w*.46,h*.46,d*.46));
 const mesh=new THREE.Mesh(geo,finish(kind,color));mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
export function finishedCylinder(parent,x,y,z,r,h,color,kind='stone'){
 const mesh=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,48),finish(kind,color));mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
// Batch generated repetitions into one inexpensive draw call, with a distinct material per family.
export function batchBoxes(parent,parts,{color='#ffffff',roughness=.84,metalness=0}={}){
 if(!parts.length)return null;
 const material=new THREE.MeshStandardMaterial({color,roughness,metalness});
 const mesh=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),material,parts.length);
 const dummy=new THREE.Object3D();
 for(let i=0;i<parts.length;i++){
   const p=parts[i];dummy.position.set(...p.pos);dummy.scale.set(...p.size);dummy.rotation.set(0,0,0);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);
   if(p.color)mesh.setColorAt(i,new THREE.Color(p.color));
 }
 mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
export function legalBooks(parent,x,y,z,w,seed){
 const spines=spineLayout(w,seed),volumes=[],bands=[],pages=[];
 for(const v of spines){
  volumes.push({pos:[x+v.x,y+v.h/2,z],size:[v.w,v.h,v.depth],color:v.color});
  pages.push({pos:[x+v.x,y+v.h-.012,z],size:[v.w*.73,.014,v.depth*.83],color:'#d9cdb8'});
  for(let n=0;n<v.bands;n++)bands.push({pos:[x+v.x,y+v.h*(.78-n*.24),z+v.depth/2+.003],size:[v.w*.76,.011,.006],color:'#c9ad73'});
 }
 batchBoxes(parent,volumes);batchBoxes(parent,pages);batchBoxes(parent,bands,{roughness:.43,metalness:.25});
}
export function flutedPanels(parent,x,y,z,w,h,count,color='#806144'){
 const detail=[];const pitch=w/count;
 for(let i=0;i<count;i++)detail.push({pos:[x-w/2+pitch*(i+.5),y,z],size:[pitch*.58,h,.032],color:i%4===0?'#95764f':color});
 return batchBoxes(parent,detail,{roughness:.53});
}
