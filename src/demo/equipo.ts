import './empresa.css';
const el=(tag:string,text='',cls='')=>{const e=document.createElement(tag);e.textContent=text;e.className=cls;return e;};
/** Team lab mock-up (Multi-Equipo mockup). It does not exist yet: a fixed picture, labelled «Concepto · Próximamente», with controls that do nothing. */
const TEAM:[string,string,string,string,string,boolean][]=[
  ['AR','Andrés Rojas','Operador en la canasta','Meta Quest · Bucaramanga','#2f7fd8',true],
  ['CT','Camila Torres','Verificadora en tierra','Computador · Barrancabermeja','#7c5fe0',false],
  ['LG','Laura Gómez','Supervisora y observadora','Computador · Oficina central','#c9620f',false],
];
const STEPS:[string,string,'done'|'now'|'next'][]=[
  ['Revisión del EPP de todos','LG','done'],['Delimitar la zona','CT','done'],['Verificar ausencia de tensión','CT','now'],
  ['Puesta a tierra','AR','next'],['Maniobra desde la canasta','AR','next'],['Cierre y liberación','LG','next'],
];
const COLORS:Record<string,string>={AR:'#2f7fd8',CT:'#7c5fe0',LG:'#c9620f'};
const icon=(path:string)=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">${path}</svg>`;
const mic=icon('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>');
export function renderEquipo(host:HTMLElement,actions:{exit():void}){
  host.replaceChildren();
  const stage=el('div','','eq-stage');
  const head=el('header','','eq-head'),left=el('div','','eq-left');
  const back=el('button','','eq-round eq-glass') as HTMLButtonElement;back.type='button';back.setAttribute('aria-label','Salir de la maqueta');back.innerHTML='<svg viewBox="0 0 10 17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M8.5 1.5 2 8.5l6.5 7"/></svg>';back.onclick=actions.exit;
  const name=el('div','','eq-glass eq-title');name.append(el('strong','Trabajo en canasta con observador'),el('span','Sesión en equipo · Cuadrilla 07 · 12:40'));
  left.append(back,name);head.append(left,el('span','Concepto · Próximamente','eq-glass eq-tag'));

  const mid=el('div','','eq-mid');
  const team=el('section','','eq-glass eq-panel eq-team');team.append(el('h3','En la sesión'));
  const tl=el('ul','','eq-members');
  TEAM.forEach(([ini,n,role,dev,color,vr],i)=>{
    const li=el('li','',i===0?'is-speaking':''),av=el('span',ini,'eq-avatar');av.style.background=color;av.setAttribute('aria-hidden','true');
    const c=el('div');c.append(el('strong',n),el('span',role),el('small',`${vr?'Gafas VR':'PC'} · ${dev}`));
    const m=el('span','','eq-mic');m.innerHTML=mic;m.setAttribute('role','img');m.setAttribute('aria-label',i===0?'Hablando':'Micrófono activo');
    li.append(av,c,m);tl.append(li);
  });
  team.append(tl);
  const steps=el('section','','eq-glass eq-panel eq-steps'),sh=el('div','','eq-steps-head');sh.append(el('h3','Maniobra en equipo'),el('span','3 de 6'));
  const ol=el('ol');
  STEPS.forEach(([t,who,state],i)=>{
    const li=el('li','',`is-${state}`),n=el('span',state==='done'?'✓':String(i+1),'eq-step-n'),w=el('span',who,'eq-who');w.style.background=COLORS[who];w.setAttribute('aria-hidden','true');
    li.append(n,el('span',t,'eq-step-t'),w);ol.append(li);
  });
  const note=el('p','','eq-callout');note.append(el('b','Camila'),document.createTextNode(' confirma por voz la verificación antes de que Andrés instale la puesta a tierra.'));
  steps.append(sh,ol,note);
  mid.append(team,steps);

  const bar=el('nav','','eq-glass eq-controls');bar.setAttribute('aria-label','Controles de la sesión (maqueta)');
  for(const [label,svg] of [['Silenciar micrófono',mic],['Señalar un punto',icon('<path d="M5 3l14 7-6 2-2 6z"/>')],['Pausar para todos','<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>']]){
    const b=el('button','','eq-round eq-ctl') as HTMLButtonElement;b.type='button';b.disabled=true;b.setAttribute('aria-label',`${label} (aún no disponible)`);b.innerHTML=svg;bar.append(b);
  }
  const end=el('button','Terminar sesión','eq-end') as HTMLButtonElement;end.type='button';end.onclick=actions.exit;bar.append(end);
  stage.append(head,mid,bar);
  host.append(stage,el('p','Maqueta fija, sin funcionalidad: las prácticas en equipo entre varios técnicos, desde PC o gafas, están en desarrollo. Personas y datos ficticios.','em-note'));
}
