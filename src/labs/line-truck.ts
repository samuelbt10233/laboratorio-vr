import { Color3, DynamicTexture, Mesh, MeshBuilder, PBRMaterial, StandardMaterial, TransformNode, Vector3, type Scene } from '@babylonjs/core';
import { pbr } from './visual-kit';
/** A utility-company bucket truck for the filmed scenes: cab-over cab, equipment body with lockers, deployed outriggers and an aerial boom with its basket. Front is +x, wheels on y=0, width along z. Decoration only. */
export interface LineTruck {root:TransformNode;/** Amber warning light; the scene pulses its emissive colour. */beacon:PBRMaterial}
export function buildLineTruck(scene:Scene,parent:TransformNode,cast:(mesh:Mesh)=>Mesh):LineTruck{
  const root=new TransformNode('truck',scene);root.parent=parent;
  const M={
    paint:pbr(scene,'truck paint','#eceeea',{rough:.26}),orange:pbr(scene,'truck orange','#e0702a',{rough:.35}),dark:pbr(scene,'truck dark','#23282b',{rough:.55}),
    rubber:pbr(scene,'truck tyre','#17191a',{rough:.9}),chrome:pbr(scene,'truck chrome','#c7ced1',{metal:1,rough:.18}),steel:pbr(scene,'truck steel','#8d979a',{metal:.85,rough:.4}),
    glass:pbr(scene,'truck glass','#1d2a33',{rough:.05}),fibre:pbr(scene,'truck fibreglass','#f1f0e8',{rough:.4}),liner:pbr(scene,'basket liner','#e8a02a',{rough:.5}),
    yellow:pbr(scene,'truck yellow','#e6b422',{rough:.4}),red:pbr(scene,'truck tail','#a8221b',{rough:.2}),
  };
  const lamp=(name:string,color:string)=>{const m=pbr(scene,name,color,{rough:.2});m.emissiveColor=Color3.FromHexString(color).scale(.9);return m;};
  const headlamp=lamp('truck headlamp','#fff4d6'),amber=lamp('truck amber','#e8941e');
  const place=<T extends Mesh>(mesh:T,m:PBRMaterial,x:number,y:number,z:number,shadow=false,at:TransformNode=root)=>{mesh.parent=at;mesh.position.set(x,y,z);mesh.material=m;mesh.isPickable=false;if(shadow)cast(mesh);return mesh;};
  const box=(name:string,m:PBRMaterial,w:number,h:number,d:number,x:number,y:number,z:number,shadow=false,at?:TransformNode)=>place(MeshBuilder.CreateBox(name,{width:w,height:h,depth:d},scene),m,x,y,z,shadow,at);
  /** Cylinder along y; `axis` turns it to lie along x or z. */
  const cyl=(name:string,m:PBRMaterial,d:number,h:number,x:number,y:number,z:number,axis:'y'|'x'|'z'='y',shadow=false,at?:TransformNode,top=d)=>{
    const c=place(MeshBuilder.CreateCylinder(name,{diameterBottom:d,diameterTop:top,height:h,tessellation:24},scene),m,x,y,z,shadow,at);if(axis==='x')c.rotation.z=Math.PI/2;if(axis==='z')c.rotation.x=Math.PI/2;return c;};
  const decal=(name:string,w:number,h:number,draw:(ctx:CanvasRenderingContext2D)=>void,px=512,py=128)=>{
    const t=new DynamicTexture(name,{width:px,height:Math.round(px*h/w)||py},scene,true);draw(t.getContext() as CanvasRenderingContext2D);t.update();t.hasAlpha=true;
    const m=new StandardMaterial(name,scene);m.diffuseTexture=t;m.useAlphaFromDiffuseTexture=true;m.specularColor=Color3.Black();m.emissiveColor=new Color3(.25,.25,.25);return m;};
  const sign=(name:string,w:number,h:number,x:number,y:number,z:number,turn:number,draw:(ctx:CanvasRenderingContext2D,px:number,py:number)=>void)=>{
    const p=MeshBuilder.CreatePlane(name,{width:w,height:h},scene);p.parent=root;p.position.set(x,y,z);p.rotation.y=turn;p.isPickable=false;
    const px=512,py=Math.round(px*h/w),m=decal(name,w,h,ctx=>draw(ctx,px,py));p.material=m;return p;};

  // Chassis: frame rails, fuel tank, axles and the wheel wells that sit dark behind each tyre.
  for(const z of [-.55,.55])box('frame rail',M.dark,6.5,.2,.14,-.1,.62,z);
  box('cross member',M.dark,.2,.2,1.3,-1.6,.62,0);cyl('fuel tank',M.steel,.46,.7,.4,.5,-.75,'z');
  for(const x of [2.15,-2.0])cyl('axle',M.dark,.14,2.0,x,.5,0,'z');
  // Cab: nearly vertical front (cab-over), rounded where roof and hood meet it.
  box('cab',M.paint,1.55,1.75,2.2,1.75,1.66,0,true);box('cab front',M.paint,.55,.85,2.2,2.95,1.22,0,true);
  cyl('cab roof edge',M.paint,.36,2.2,2.55,2.4,0,'z',true);cyl('cab hood edge',M.paint,.2,2.2,3.2,1.62,0,'z',true);
  box('cab roof',M.paint,1.6,.08,2.2,1.65,2.54,0,true);
  box('windscreen',M.glass,.04,.88,1.9,2.77,2.02,0);box('windscreen pillar',M.dark,.05,.92,.06,2.775,2.02,.97);box('windscreen pillar',M.dark,.05,.92,.06,2.775,2.02,-.97);
  for(const z of [-1.11,1.11]){
    box('side window',M.glass,.95,.7,.03,1.95,2.0,z);box('door seam',M.dark,.025,1.45,.03,1.2,1.62,z);box('door seam',M.dark,.025,1.45,.03,2.45,1.62,z);
    box('door handle',M.chrome,.22,.04,.05,1.35,1.55,z+Math.sign(z)*.03);box('step',M.steel,.8,.05,.28,1.85,.68,z+Math.sign(z)*.12);
    box('mirror arm',M.dark,.04,.04,.3,2.95,2.1,z+Math.sign(z)*.14);box('mirror',M.dark,.1,.4,.06,2.95,1.98,z+Math.sign(z)*.3);
  }
  // Front: grille with slats, headlamps, bumper and plate.
  box('grille',M.dark,.04,.38,1.2,3.235,1.1,0);for(let i=0;i<4;i++)box('grille slat',M.chrome,.05,.025,1.2,3.245,.98+i*.09,0);
  for(const z of [-.85,.85]){cyl('headlamp',headlamp,.3,.05,3.245,1.14,z,'x');cyl('indicator',amber,.12,.05,3.245,.88,z*1.05,'x');}
  box('bumper',M.chrome,.22,.22,2.3,3.32,.7,0,true);
  sign('plate',.5,.24,3.445,.7,0,-Math.PI/2,(ctx,px,py)=>{ctx.fillStyle='#f2c230';ctx.fillRect(0,0,px,py);ctx.fillStyle='#16191a';ctx.font=`bold ${py*.55}px sans-serif`;ctx.textAlign='center';ctx.fillText('KLM 214',px/2,py*.7);});
  // Light bar on the cab roof; the middle lens is the beacon the scene pulses.
  box('light bar',M.dark,.22,.1,1.3,1.55,2.63,0);for(const z of [-.45,.45])box('light lens',amber,.2,.08,.35,1.55,2.64,z);
  // Equipment body: panel doors with seams and handles, a step plate and a tool rack.
  box('body',M.paint,4.5,1.35,2.2,-1.45,1.55,0,true);box('body floor',M.dark,4.5,.1,1.9,-1.45,.9,0);
  for(const z of [-1.11,1.11]){
    for(let i=0;i<5;i++){const x=-3.4+i*.9;box('locker seam',M.dark,.02,1.15,.03,x,1.55,z);box('locker handle',M.chrome,.2,.035,.04,x+.45,1.65,z+Math.sign(z)*.03);}
    box('locker seam',M.dark,4.5,.02,.03,-1.45,1.0,z);box('rear step',M.steel,4.4,.04,.3,-1.4,.86,z+Math.sign(z)*.14);
  }
  box('body stripe',M.orange,6.75,.17,2.23,-.1,1.12,0);
  box('rack bed',M.dark,4.2,.05,1.7,-1.45,2.25,0);for(const x of [-3.2,-2.1,-1.0,.1])box('rack bar',M.steel,.05,.18,1.86,x,2.35,0);for(const z of [-.9,.9])box('rack rail',M.steel,4.2,.04,.04,-1.45,2.44,z);
  sign('unit number',1.4,.34,-1.45,1.52,1.115,Math.PI,(ctx,px,py)=>{ctx.fillStyle='#16191a';ctx.font=`bold ${py*.62}px sans-serif`;ctx.textAlign='center';ctx.fillText('CUADRILLA 03',px/2,py*.72);});
  sign('unit number',1.4,.34,-1.45,1.52,-1.115,0,(ctx,px,py)=>{ctx.fillStyle='#16191a';ctx.font=`bold ${py*.62}px sans-serif`;ctx.textAlign='center';ctx.fillText('CUADRILLA 03',px/2,py*.72);});
  // Rear: tail lamps, reflective chevrons, bumper and the amber beacon on the body.
  for(const z of [-.9,.9]){box('tail lamp',M.red,.04,.22,.3,-3.72,1.0,z);box('rear indicator',amber,.04,.14,.3,-3.72,1.28,z);}
  box('rear bumper',M.steel,.2,.2,2.3,-3.8,.72,0);
  sign('chevrons',2.1,.45,-3.73,1.7,0,Math.PI/2,(ctx,px,py)=>{ctx.fillStyle='#d23c2c';ctx.fillRect(0,0,px,py);ctx.fillStyle='#f4f4ee';for(let x=-py;x<px;x+=py*.9){ctx.beginPath();ctx.moveTo(x,py);ctx.lineTo(x+py*.45,py);ctx.lineTo(x+py*.9,0);ctx.lineTo(x+py*.45,0);ctx.closePath();ctx.fill();}});
  const beacon=lamp('truck beacon','#e8941e');cyl('beacon base',M.dark,.26,.05,-3.3,2.5,.7);cyl('beacon',beacon,.2,.14,-3.3,2.6,.7);
  // Wheels: single front, dual rear; tyre, rim, hub and lug nuts, with a mud flap behind each rear pair.
  const wheel=(x:number,z:number)=>{
    const out=Math.sign(z),w=new TransformNode('wheel',scene);w.parent=root;w.position.set(x,.5,z);
    cyl('tyre',M.rubber,1.0,.34,0,0,0,'z',true,w);cyl('tyre sidewall',M.rubber,.86,.37,0,0,0,'z',false,w);
    cyl('rim',M.chrome,.62,.36,0,0,.0,'z',false,w);cyl('hub',M.steel,.26,.4,0,0,0,'z',false,w);
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2;cyl('lug nut',M.chrome,.04,.4,Math.cos(a)*.15,Math.sin(a)*.15,0,'z',false,w);}
    cyl('wheel well',M.dark,1.22,.03,0,0,-out*.2,'z',false,w);
  };
  for(const z of [-.98,.98])wheel(2.15,z);
  for(const z of [-1.02,-.62,.62,1.02])wheel(-2.0,z);
  for(const z of [-1.0,1.0])box('mud flap',M.rubber,.03,.4,.5,-2.55,.38,z);
  // Outriggers deployed on the street: beam, leg and pad on each side.
  for(const side of [-1,1]){
    box('outrigger beam',M.steel,.18,.18,.8,-1.1,.78,side*1.38);cyl('outrigger leg',M.chrome,.1,.62,-1.1,.45,side*1.74);box('outrigger pad',M.yellow,.5,.04,.5,-1.1,.02,side*1.74);
  }
  // Aerial device: turret, two boom sections, hydraulic ram and a fibreglass basket with an orange liner.
  cyl('turret',M.steel,.72,.34,-2.7,2.6,0,'y',true);cyl('turret ring',M.dark,.82,.06,-2.7,2.45,0);
  const boom=new TransformNode('boom',scene);boom.parent=root;boom.position.set(-2.7,2.85,0);boom.rotation.z=.07;
  box('lower boom',M.fibre,3.0,.3,.36,1.55,0,0,true,boom);box('upper boom',M.orange,2.6,.22,.28,3.35,.02,0,true,boom);box('boom collar',M.steel,.16,.34,.4,3.0,0,0,false,boom);
  const ram=cyl('hydraulic ram',M.chrome,.09,1.5,.6,-.15,.28,'x',false,boom);ram.rotation.z=Math.PI/2+.22;cyl('ram body',M.dark,.14,.8,.2,-.35,.28,'x',false,boom).rotation.z=Math.PI/2+.22;
  const basket=new TransformNode('basket',scene);basket.parent=boom;basket.position.set(4.8,-.28,0);basket.rotation.z=-.07;
  box('basket floor',M.fibre,.9,.07,.8,0,-.02,0,true,basket);
  for(const [w,d,x,z] of [[.9,.05,0,.4],[.9,.05,0,-.4],[.05,.8,.45,0],[.05,.8,-.45,0]] as const){box('basket wall',M.fibre,w,.62,d,x,.31,z,true,basket);box('basket liner',M.liner,w,.06,d,x,.65,z,false,basket);}
  box('basket arm',M.steel,.3,.1,.14,-.55,.18,0,false,basket);
  return {root,beacon};
}
