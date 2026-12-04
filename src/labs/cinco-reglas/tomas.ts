import { Vector3, type ArcRotateCamera } from '@babylonjs/core';
/** Guided shots for the sales video and the brochure stills: fixed framings of the pole scene, reached by a slow dolly. No scene logic. */
export interface Shot {key:string;name:string;target:[number,number,number];alpha:number;beta:number;radius:number;fov:number;/** Distance in focus, in metres, and lens aperture. */focus:number;fStop:number}
const Q=-Math.PI/2;
export const shots:Shot[]=[
  {key:'1',name:'general',target:[0,4.6,6],alpha:Q-.38,beta:1.34,radius:15.5,fov:.95,focus:15.5,fStop:5.6},
  {key:'2',name:'poste',target:[0,7.4,5.8],alpha:Q+.42,beta:1.43,radius:6.8,fov:.9,focus:6.8,fStop:2.8},
  {key:'3',name:'cortacircuitos',target:[0,7.85,5.8],alpha:Q-.62,beta:1.5,radius:3.7,fov:.8,focus:3.7,fStop:2},
  {key:'4',name:'equipos',target:[.5,.18,3.7],alpha:Q+.62,beta:1.22,radius:3.4,fov:.85,focus:3.4,fStop:2.4},
  {key:'5',name:'arco',target:[0,9,6],alpha:Q+.6,beta:1.5,radius:6.5,fov:.85,focus:6.5,fStop:2.8},
  {key:'6',name:'camion',target:[4.6,1.5,11.2],alpha:Q+1.0,beta:1.4,radius:11.5,fov:.85,focus:11.5,fStop:3.5},
  {key:'7',name:'liniero',target:[-2.6,1.15,5.1],alpha:Q+.05,beta:1.46,radius:3.4,fov:.8,focus:3.4,fStop:2.2},
];
const ease=(t:number)=>t*t*(3-2*t);
const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
/** Moves the camera between shots with an eased dolly and a barely perceptible hand-held sway. */
export function createDirector(camera:ArcRotateCamera,onLens:(focus:number,fStop:number)=>void){
  let from:Shot|null=null,to:Shot|null=null,t=1,seconds=3,clock=0;
  const current=():Shot=>({key:'',name:'',target:[camera.target.x,camera.target.y,camera.target.z],alpha:camera.alpha,beta:camera.beta,radius:camera.radius,fov:camera.fov,focus:to?.focus??10,fStop:to?.fStop??4});
  const apply=(a:Shot,b:Shot,k:number)=>{
    camera.setTarget(new Vector3(lerp(a.target[0],b.target[0],k),lerp(a.target[1],b.target[1],k),lerp(a.target[2],b.target[2],k)));
    camera.alpha=lerp(a.alpha,b.alpha,k);camera.beta=lerp(a.beta,b.beta,k);camera.radius=lerp(a.radius,b.radius,k);camera.fov=lerp(a.fov,b.fov,k);
    onLens(lerp(a.focus,b.focus,k),lerp(a.fStop,b.fStop,k));
  };
  return {
    /** `time` of 0 cuts straight to the shot, which is what the still captures use. */
    go(name:string,time=3){const next=shots.find(s=>s.name===name||s.key===name);if(!next)return false;from=current();to=next;seconds=time;t=time>0?0:1;if(!time)apply(next,next,1);return true;},
    tick(dt:number){
      clock+=dt;if(!to||t>=1)return;
      t=Math.min(1,t+dt/seconds);apply(from!,to,ease(t));
      camera.alpha+=Math.sin(clock*.45)*.0012;camera.beta+=Math.sin(clock*.31)*.0008;
    },
  };
}
