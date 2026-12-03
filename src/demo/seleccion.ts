import './empresa.css';
const el=(tag:string,text='',cls='')=>{const e=document.createElement(tag);e.textContent=text;e.className=cls;return e;};
/** Candidate selection (Multi-Seleccion mockup): fictitious candidates ranked by practical score and the detail of the first one. */
const STAGES:[string,string,boolean][]=[['Postulados','14',false],['Prueba práctica','9',true],['Entrevista','3',false],['Oferta','1',false]];
const CANDIDATES:[string,string,string,string,string][]=[
  ['Paola Rincón','6 años · redes aéreas','92','Recomendada','#1f7a35'],
  ['Daniel Mejía','4 años · mantenimiento','87','Recomendado','#2f7fd8'],
  ['Luisa Ortega','2 años · subestaciones','74','Revisar','#7c5fe0'],
  ['Kevin Ardila','8 años · redes aéreas','61','1 error crítico','#c9620f'],
  ['Jorge Patiño','Recién egresado','58','Revisar','#00808a'],
  ['Ana Niño','3 años · alumbrado','—','Prueba pendiente','#6e6e73'],
];
const SKILLS:[string,number,number][]=[['Orden del procedimiento',95,72],['Verificación de tensión',100,68],['Uso de la pértiga',88,70],['Uso del EPP',90,80],['Gestión del tiempo',82,75]];
const LOG:[string,string,string,string][]=[
  ['Inspeccionó guantes y casco','0:42','Detectó y descartó un guante con fisura.','ok'],
  ['Delimitó la zona de trabajo','1:30','Conos y señalización antes de acercarse al poste.','ok'],
  ['Verificó ausencia de tensión','3:05','Probó el detector antes y después de medir.','ok'],
  ['Dudó con la pértiga','5:20','Corrigió el ángulo sin cometer error.','warn'],
  ['Completó la maniobra','9:15','Sin errores críticos.','done'],
];
const initials=(n:string)=>n.split(' ').map(w=>w[0]).join('');
export function renderSeleccion(host:HTMLElement){
  host.replaceChildren();
  const head=el('div','','em-head em-head-wide'),title=el('div');title.append(el('div','Vacante · Bucaramanga · cierra 19 dic','em-kicker'),el('h2','Liniero de redes de distribución'));
  const stages=el('ul','','em-stages-list');for(const [t,n,on] of STAGES){const li=el('li','',on?'is-on':'');li.append(document.createTextNode(t),el('span',n));stages.append(li);}
  head.append(title,stages);

  const listSection=el('section','','em-col'),lh=el('div','','em-col-head');lh.append(el('h3','Prueba práctica'),el('span','Maniobra de cortacircuitos','em-sub'));
  const group=el('ul','','em-list em-surface');
  CANDIDATES.forEach(([name,exp,score,state,color],i)=>{
    const li=el('li'),row=el('div','',`em-cand${i===0?' is-first':''}`);
    const av=el('span',initials(name),'em-avatar');av.style.background=color;av.setAttribute('aria-hidden','true');
    const copy=el('div','','em-cand-copy');copy.append(el('strong',name),el('span',exp,'em-sub'));
    const n=Number.parseInt(score,10),sc=el('div','','em-score');sc.append(el('strong',score,Number.isNaN(n)?'is-none':n>=85?'is-high':n>=70?'':'is-low'),el('span',state,'em-sub'));
    row.append(av,copy,sc);li.append(row);group.append(li);
  });
  listSection.append(lh,group);

  const detail=el('section','','em-detail-col');
  const main=el('div','','em-card'),top=el('div','','em-cand-head'),who=el('div','','em-cand-who');
  const bigAv=el('span','PR','em-avatar em-avatar-lg');bigAv.style.background='#1f7a35';bigAv.setAttribute('aria-hidden','true');
  const wt=el('div');wt.append(el('strong','Paola Rincón','em-name'),el('span','6 años en redes aéreas · técnica en electricidad','em-sub'));who.append(bigAv,wt);top.append(who);
  const stats=el('div','','em-stats');
  for(const [k,v,ok] of [['Puntaje práctico','92',true],['Examen teórico','78',false],['Tiempo','9:15 min',false],['Errores críticos','0',false]] as const){const s=el('div');s.append(el('span',k,'em-sub'),el('strong',v,ok?'is-high':''));stats.append(s);}
  main.append(top,stats);

  const two=el('div','','em-two');
  const skills=el('div','','em-card');skills.append(el('div','Por competencia','em-label-up'));
  const sk=el('div','','em-skills');
  for(const [t,v,avg] of SKILLS){const d=el('div'),line=el('div','','em-skill-line');line.append(el('span',t),el('b',String(v)));const bar=el('div','','em-skill-bar'),fill=el('span','',v>=85?'':'is-mid');fill.style.width=`${v}%`;const mark=el('i');mark.style.left=`${avg}%`;bar.append(fill,mark);d.append(line,bar);sk.append(d);}
  skills.append(sk,el('div','La marca negra es el promedio de los candidatos de esta vacante.','em-sub em-foot'));
  const log=el('div','','em-card');log.append(el('div','Lo que vio la prueba','em-label-up'));
  const ol=el('ol','','em-log');
  for(const [t,time,d,tone] of LOG){const li=el('li','',`tone-${tone}`);li.append(el('span','','em-dot'));const c=el('div'),l=el('div','','em-log-line');l.append(el('strong',t),el('span',time,'em-sub'));c.append(l,el('div',d,'em-sub'));li.append(c);ol.append(li);}
  log.append(ol);two.append(skills,log);
  detail.append(main,two,el('p','La prueba aporta evidencia; la decisión de contratación la toma el equipo de selección.','em-note em-note-flush'));

  const body=el('div','','em-body');body.append(listSection,detail);
  host.append(head,body,el('p','Datos de demostración · candidatos ficticios. Ninguna persona real aparece en esta pantalla.','em-note'));
}
