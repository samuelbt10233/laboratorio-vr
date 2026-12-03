import { Mesh, MeshBuilder, TransformNode, Vector3, type Scene } from '@babylonjs/core';
import { pbr } from './visual-kit';
/** A lineman in full protective equipment for the filmed scenes: hard hat, glasses, hi-vis vest with reflective bands, insulating gloves, tool belt and boots. He faces +z and points forward-up with the right arm while the left holds a checklist. Static decoration; stylised proportions of a 1.78 m adult. */
export function buildLineman(scene:Scene,parent:TransformNode,cast:(mesh:Mesh)=>Mesh):TransformNode{
  const root=new TransformNode('lineman',scene);root.parent=parent;
  const M={
    skin:pbr(scene,'lineman skin','#b98765',{rough:.6}),shirt:pbr(scene,'lineman shirt','#27405c',{rough:.8}),pants:pbr(scene,'lineman pants','#1f3148',{rough:.85}),
    vest:pbr(scene,'lineman vest','#cfe23a',{rough:.7}),band:pbr(scene,'lineman reflective band','#d9dcde',{metal:.6,rough:.3}),helmet:pbr(scene,'lineman helmet','#f4f4ee',{rough:.3}),
    glove:pbr(scene,'lineman gloves','#d4562a',{rough:.65}),boot:pbr(scene,'lineman boots','#4a3224',{rough:.5}),strap:pbr(scene,'lineman harness','#1a1d1f',{rough:.8}),
    lens:pbr(scene,'lineman glasses','#27323a',{rough:.05}),paper:pbr(scene,'lineman clipboard','#e9e6da',{rough:.8}),board:pbr(scene,'lineman board','#3b4a55',{rough:.5}),
  };
  const put=<T extends Mesh>(mesh:T,m:typeof M.skin,x:number,y:number,z:number)=>{mesh.parent=root;mesh.position.set(x,y,z);mesh.material=m;mesh.isPickable=false;cast(mesh);return mesh;};
  const sphere=(d:number,m:typeof M.skin,x:number,y:number,z:number)=>put(MeshBuilder.CreateSphere('lineman part',{diameter:d,segments:14},scene),m,x,y,z);
  const cyl=(d:number,h:number,m:typeof M.skin,x:number,y:number,z:number)=>put(MeshBuilder.CreateCylinder('lineman part',{diameter:d,height:h,tessellation:24},scene),m,x,y,z);
  const box=(w:number,h:number,d:number,m:typeof M.skin,x:number,y:number,z:number)=>put(MeshBuilder.CreateBox('lineman part',{width:w,height:h,depth:d},scene),m,x,y,z);
  /** A limb as a tube through the given points, with a ball at each joint so the bends look continuous. */
  const limb=(points:[number,number,number][],r:number,m:typeof M.skin)=>{
    const tube=MeshBuilder.CreateTube('lineman limb',{path:points.map(p=>new Vector3(...p)),radius:r,tessellation:14,cap:Mesh.CAP_ALL},scene);tube.parent=root;tube.material=m;tube.isPickable=false;cast(tube);
    for(const [x,y,z] of points)sphere(r*2,m,x,y,z);
  };
  // Legs and boots.
  for(const x of [-.115,.115]){limb([[x,.92,0],[x*1.1,.52,.02],[x*1.1,.12,0]],.098,M.pants);box(.15,.15,.32,M.boot,x*1.1,.075,.06);}
  // Torso: shirt, hi-vis vest with two reflective bands, harness straps and a tool belt with pouches.
  const torso=cyl(.43,.64,M.shirt,0,1.2,0);torso.scaling.z=.72;
  const vest=cyl(.455,.48,M.vest,0,1.2,0);vest.scaling.z=.74;
  for(const y of [1.08,1.3]){const band=cyl(.462,.04,M.band,0,y,0);band.scaling.z=.745;}
  for(const side of [-1,1]){const strap=box(.04,.52,.012,M.strap,side*.08,1.22,.16);strap.rotation.z=side*.28;}
  const belt=cyl(.45,.07,M.strap,0,.93,0);belt.scaling.z=.74;box(.11,.13,.08,M.strap,.23,.9,.04);box(.11,.13,.08,M.strap,-.23,.9,.04);
  // Head: neck, face, safety glasses and the hard hat with its brim.
  cyl(.11,.1,M.skin,0,1.52,0);const head=sphere(.24,M.skin,0,1.645,0);head.scaling.y=1.1;for(const x of [-.05,.05])sphere(.024,M.lens,x,1.655,.108);sphere(.03,M.skin,0,1.625,.12);
  box(.19,.032,.03,M.lens,0,1.66,.115);
  const hat=put(MeshBuilder.CreateSphere('lineman helmet',{diameter:.31,slice:.55,segments:20},scene),M.helmet,0,1.68,0);hat.scaling.y=.95;
  cyl(.38,.016,M.helmet,0,1.68,.03);
  // Left arm hangs and carries the checklist; right arm points forward-up at the pole.
  limb([[.25,1.42,0],[.3,1.15,.04],[.2,.95,.2]],.06,M.shirt);sphere(.13,M.glove,.2,.95,.21);
  const clip=box(.22,.3,.018,M.board,.17,1.0,.27);clip.rotation.x=-.6;const sheet=box(.19,.26,.006,M.paper,.17,1.0,.281);sheet.rotation.x=-.6;
  limb([[-.25,1.42,0],[-.37,1.26,.12],[-.22,1.46,.42]],.06,M.shirt);sphere(.13,M.glove,-.21,1.47,.45);
  const finger=put(MeshBuilder.CreateCylinder('lineman finger',{diameter:.03,height:.12,tessellation:10},scene),M.glove,-.2,1.5,.53);finger.rotation.x=1.1;
  return root;
}
