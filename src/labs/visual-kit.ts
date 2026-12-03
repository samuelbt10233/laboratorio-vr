import { Color3, Color4, DefaultRenderingPipeline, DynamicTexture, ImageProcessingConfiguration, Mesh, MeshBuilder, PBRMaterial, ReflectionProbe, RenderTargetTexture, SSAO2RenderingPipeline, StandardMaterial, Texture, TransformNode, VertexBuffer, type Camera, type Scene } from '@babylonjs/core';
/** Look shared by the laboratories that are filmed: physically based materials, a procedural sky that also lights them, and the camera's post-processing. No logic, no interaction. */
const hex=(value:string)=>Color3.FromHexString(value);
export const pbr=(scene:Scene,name:string,color:string,{metal=0,rough=.6}:{metal?:number;rough?:number}={})=>{
  const m=new PBRMaterial(name,scene);m.albedoColor=hex(color);m.metallic=metal;m.roughness=Math.min(1,Math.max(.05,rough));return m;
};
/** Height canvas -> tangent-space normal map, so the speckle becomes relief and not only colour. */
function normalMap(scene:Scene,name:string,height:CanvasRenderingContext2D,size:number,strength:number){
  const src=height.getImageData(0,0,size,size).data,texture=new DynamicTexture(name,{width:size,height:size},scene,true),ctx=texture.getContext() as CanvasRenderingContext2D,out=ctx.createImageData(size,size);
  const h=(x:number,y:number)=>src[(((y+size)%size)*size+((x+size)%size))*4]/255;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const dx=(h(x+1,y)-h(x-1,y))*strength,dy=(h(x,y+1)-h(x,y-1))*strength,len=Math.hypot(dx,dy,1),i=(y*size+x)*4;
    out.data[i]=(-dx/len*.5+.5)*255;out.data[i+1]=(dy/len*.5+.5)*255;out.data[i+2]=(1/len*.5+.5)*255;out.data[i+3]=255;
  }
  ctx.putImageData(out,0,0);texture.update();return texture;
}
export interface SurfaceOptions {base:string;specks:string[];/** Real size of the surface in metres and how many metres one texture tile covers. */size:[number,number];tile:number;rough?:number;relief?:number;/** Slabs per tile edge; 0 for none. */joints?:number;rand:()=>number}
/** Concrete, asphalt, grass: speckle, soft stains and optional slab joints, with matching relief. Tiles are square on the ground, which the old uniform scale did not give. */
export function surface(scene:Scene,name:string,o:SurfaceOptions){
  const N=512,color=new DynamicTexture(name,{width:N,height:N},scene,true),ctx=color.getContext() as CanvasRenderingContext2D;
  const bump=document.createElement('canvas');bump.width=bump.height=N;const bctx=bump.getContext('2d')!;
  ctx.fillStyle=o.base;ctx.fillRect(0,0,N,N);bctx.fillStyle='#808080';bctx.fillRect(0,0,N,N);
  // Large stains first, so they sit under the fine grain. Drawn twice across the edge to keep the tile seamless.
  for(let i=0;i<26;i++){const x=o.rand()*N,y=o.rand()*N,r=30+o.rand()*90;ctx.globalAlpha=.07+o.rand()*.08;ctx.fillStyle=o.specks[i%o.specks.length];for(const dx of [-N,0,N])for(const dy of [-N,0,N]){ctx.beginPath();ctx.arc(x+dx,y+dy,r,0,7);ctx.fill();}}
  for(let i=0;i<9000;i++){const x=o.rand()*N,y=o.rand()*N,s=1+o.rand()*3,v=o.rand();ctx.globalAlpha=.2+o.rand()*.4;ctx.fillStyle=o.specks[i%o.specks.length];ctx.fillRect(x,y,s,s);bctx.globalAlpha=.35;bctx.fillStyle=v>.5?'#ffffff':'#000000';bctx.fillRect(x,y,s,s);}
  ctx.globalAlpha=1;bctx.globalAlpha=1;
  if(o.joints){const step=N/o.joints;ctx.strokeStyle='rgba(60,58,52,.28)';ctx.lineWidth=2;bctx.strokeStyle='#202020';bctx.lineWidth=3;for(let i=0;i<=o.joints;i++){for(const c of [ctx,bctx]){c.beginPath();c.moveTo(i*step,0);c.lineTo(i*step,N);c.moveTo(0,i*step);c.lineTo(N,i*step);c.stroke();}}}
  color.update();
  const m=new PBRMaterial(name,scene);m.albedoTexture=color;m.metallic=0;m.roughness=o.rough??.92;
  const normal=normalMap(scene,name+' relief',bctx,N,o.relief??2.2);m.bumpTexture=normal;
  for(const t of [color,normal]){t.wrapU=t.wrapV=Texture.WRAP_ADDRESSMODE;t.uScale=o.size[0]/o.tile;t.vScale=o.size[1]/o.tile;(t as Texture).anisotropicFilteringLevel=8;}
  return m;
}
const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
/** Sky dome: vertex-colour gradient from ground haze to zenith. Fog does not touch it, so the horizon keeps its colour. */
export function createSky(scene:Scene,stops:{y:number;color:string}[],radius=150){
  const dome=MeshBuilder.CreateSphere('sky dome',{diameter:radius*2,segments:48},scene),pos=dome.getVerticesData(VertexBuffer.PositionKind)!,colors:number[]=[];
  const sorted=[...stops].sort((a,b)=>a.y-b.y).map(s=>({y:s.y,c:hex(s.color)}));
  for(let i=0;i<pos.length;i+=3){
    const y=pos[i+1]/radius;let lo=sorted[0],hi=sorted[sorted.length-1];
    for(let k=0;k<sorted.length-1;k++)if(y>=sorted[k].y&&y<=sorted[k+1].y){lo=sorted[k];hi=sorted[k+1];break;}
    const t=hi.y===lo.y?0:Math.min(1,Math.max(0,(y-lo.y)/(hi.y-lo.y)));
    colors.push(lerp(lo.c.r,hi.c.r,t),lerp(lo.c.g,hi.c.g,t),lerp(lo.c.b,hi.c.b,t),1);
  }
  dome.setVerticesData(VertexBuffer.ColorKind,colors);
  const m=new StandardMaterial('sky',scene);m.backFaceCulling=false;m.disableLighting=true;m.diffuseColor=Color3.Black();m.emissiveColor=Color3.White();m.specularColor=Color3.Black();m.fogEnabled=false;
  dome.material=m;dome.infiniteDistance=true;dome.isPickable=false;dome.applyFog=false;dome.renderingGroupId=0;
  return dome;
}
/** Turns what surrounds the scene (the sky and any meshes handed over) into the environment the PBR materials reflect. Rendered once, after the first frame. */
export function lightFromSurroundings(scene:Scene,meshes:Mesh[],at:{x:number;y:number;z:number},intensity=1){
  const probe=new ReflectionProbe('environment probe',256,scene,true,true);
  probe.renderList!.push(...meshes);probe.position.set(at.x,at.y,at.z);probe.refreshRate=RenderTargetTexture.REFRESHRATE_RENDER_ONCE;
  // The probe cannot sample itself while it renders: the materials only get the environment once the capture is done.
  scene.environmentIntensity=intensity;scene.onAfterRenderObservable.addOnce(()=>{scene.environmentTexture=probe.cubeTexture;});
  return probe;
}
export interface Cinematic {pipeline:DefaultRenderingPipeline;focus(distance:number,aperture?:number):void}
/** Film-like finish for the camera: tone mapping, soft bloom, contact shadows from ambient occlusion, grain, vignette and depth of field. */
export function applyCinematic(scene:Scene,camera:Camera,{occlusion=true,exposure=1.3}:{occlusion?:boolean;exposure?:number}={}):Cinematic{
  const pipeline=new DefaultRenderingPipeline('cinematic',true,scene,[camera]);
  pipeline.samples=4;pipeline.fxaaEnabled=false;
  pipeline.bloomEnabled=true;pipeline.bloomThreshold=.85;pipeline.bloomWeight=.28;pipeline.bloomKernel=64;pipeline.bloomScale=.5;
  pipeline.sharpenEnabled=true;pipeline.sharpen.edgeAmount=.18;
  pipeline.grainEnabled=true;pipeline.grain.intensity=5;pipeline.grain.animated=true;
  const ip=pipeline.imageProcessing;ip.toneMappingEnabled=true;ip.toneMappingType=ImageProcessingConfiguration.TONEMAPPING_ACES;ip.exposure=exposure;ip.contrast=1.18;
  ip.vignetteEnabled=true;ip.vignetteWeight=2.4;ip.vignetteStretch=.4;ip.vignetteColor=new Color4(.02,.03,.04,0);ip.vignetteBlendMode=ImageProcessingConfiguration.VIGNETTEMODE_MULTIPLY;
  pipeline.depthOfFieldEnabled=true;pipeline.depthOfFieldBlurLevel=1;pipeline.depthOfField.focalLength=50;pipeline.depthOfField.fStop=8;pipeline.depthOfField.focusDistance=9000;pipeline.depthOfField.lensSize=50;
  if(occlusion){const ssao=new SSAO2RenderingPipeline('contact shadows',scene,{ssaoRatio:.5,blurRatio:1},[camera]);ssao.radius=1.6;ssao.totalStrength=.9;ssao.base=.1;ssao.expensiveBlur=true;ssao.samples=16;ssao.maxZ=60;}
  return {pipeline,focus(distance,aperture=2.8){pipeline.depthOfField.focusDistance=distance*1000;pipeline.depthOfField.fStop=aperture;}};
}
/** Soft cumulus as camera-facing sprites scattered around the sky, seeded so every take shows the same clouds. Sprites, not a second dome: they sit in the depth buffer like any distant object and never cover the scene. */
export function createClouds(scene:Scene,seed=3,distance=140){
  let state=seed;const rand=()=>{state=(state*16807)%2147483647;return (state-1)/2147483646;};
  const root=new TransformNode('clouds',scene);
  const puff=(ctx:CanvasRenderingContext2D,x:number,y:number,rx:number,ry:number,alpha:number,color:string)=>{
    ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);const g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(${color},${alpha})`);g.addColorStop(.55,`rgba(${color},${alpha*.45})`);g.addColorStop(1,`rgba(${color},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,1,0,7);ctx.fill();ctx.restore();
  };
  // Three cloud shapes: a warm, flat-bottomed base and brighter tops built from overlapping puffs.
  const materials=[0,1,2].map(v=>{
    const W=1024,H=320,t=new DynamicTexture('cloud '+v,{width:W,height:H},scene,true),ctx=t.getContext() as CanvasRenderingContext2D;ctx.clearRect(0,0,W,H);
    puff(ctx,W/2,H*.68,W*.42,H*.16,.8,'226,204,176');
    for(let k=0;k<11;k++)puff(ctx,W*(.2+rand()*.6),H*(.42+rand()*.2),W*(.1+rand()*.12),H*(.14+rand()*.14),.95,'255,255,255');
    t.hasAlpha=true;t.update();
    const m=new StandardMaterial('cloud '+v,scene);m.diffuseTexture=t;m.useAlphaFromDiffuseTexture=true;m.emissiveColor=new Color3(.95,.95,.95);m.diffuseColor=Color3.Black();m.specularColor=Color3.Black();m.disableLighting=true;m.fogEnabled=false;m.backFaceCulling=false;return m;
  });
  for(let i=0;i<24;i++){
    const az=i/24*Math.PI*2+rand()*.3,el=(9+rand()*30)*Math.PI/180,w=60+rand()*70;
    const plane=MeshBuilder.CreatePlane('cloud',{width:w,height:w*.31},scene);plane.parent=root;plane.material=materials[i%3];plane.isPickable=false;plane.applyFog=false;
    plane.position.set(Math.sin(az)*Math.cos(el)*distance,Math.sin(el)*distance,Math.cos(az)*Math.cos(el)*distance);plane.billboardMode=Mesh.BILLBOARDMODE_ALL;
  }
  return root;
}
