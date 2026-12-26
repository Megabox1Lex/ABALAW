import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';

// Small generated light studio for physically based surface reflections.
// Bloom is intentionally restrained and only emitted highlights cross its threshold.
export function createQuality(renderer,scene,camera,mode='high'){
 const direct={mode:'performance',resize(){},render(cam){renderer.render(scene,cam)},dispose(){}};
 if(mode!=='high')return direct;
 let pmrem,room,env,composer,bloom,output;
 try{
  pmrem=new THREE.PMREMGenerator(renderer);room=new RoomEnvironment();env=pmrem.fromScene(room,.07);room.dispose();pmrem.dispose();
  scene.environment=env.texture;scene.environmentIntensity=.32;
  composer=new EffectComposer(renderer);const pass=new RenderPass(scene,camera);composer.addPass(pass);
  bloom=new UnrealBloomPass(new THREE.Vector2(320,240),.085,.24,1.85);composer.addPass(bloom);output=new OutputPass();composer.addPass(output);
  return {mode:'high',resize(w,h){composer.setSize(w,h)},render(cam){pass.camera=cam;composer.render()},dispose(){composer.dispose();bloom.dispose();output.dispose();env.dispose()}};
 }catch(error){
  console.warn('Cinematic graphics unavailable; using direct WebGL rendering',error);
  scene.environment=null;composer?.dispose();bloom?.dispose();output?.dispose();room?.dispose();pmrem?.dispose();env?.dispose();return direct;
 }
}
let contactMap;
export function contactShadow(parent,width,depth,x=0,z=0,opacity=.32){
 if(!contactMap){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),s=g.createRadialGradient(64,64,5,64,64,64);s.addColorStop(0,'rgba(12,13,13,.92)');s.addColorStop(.45,'rgba(12,13,13,.55)');s.addColorStop(1,'rgba(12,13,13,0)');g.fillStyle=s;g.fillRect(0,0,128,128);contactMap=new THREE.CanvasTexture(c)}
 const mat=new THREE.MeshBasicMaterial({map:contactMap,transparent:true,opacity,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,toneMapped:false});
 const shadow=new THREE.Mesh(new THREE.PlaneGeometry(width,depth),mat);shadow.rotation.x=-Math.PI/2;shadow.position.set(x,.066,z);shadow.renderOrder=1;parent.add(shadow);return shadow;
}
export function shadowSignature(positions,doorProgress,lighting,active){
 // Quantized positions avoid re-rendering an unchanged shadow for tiny visual motions.
 return positions.map(p=>[p.x,p.z].map(v=>Math.round(v*40)).join(':')).join('|')+'|'+doorProgress.map(v=>Math.round(v*30)).join(',')+'|'+lighting+'|'+active;
}
