import { crewRows } from './datos-ejemplo';
import './competencias.css';
const el=(tag:string,text='',cls='')=>{const e=document.createElement(tag);e.textContent=text;e.className=cls;return e;};
/** Competence map (Multi-Competencias mockup). Every level is a fixed demo value (decision D4): nothing is read from the saved practice results. */
const COMPS=['EPP','Cinco reglas','Verificar tensión','Puesta a tierra','Distancias','Pértiga','Alturas'];
/** 4 Domina, 3 Competente, 2 En desarrollo, 1 Brecha, 0 Sin evaluar. */
const LEVELS:Record<number,{label:string;mark:string}>={4:{label:'Domina',mark:''},3:{label:'Competente',mark:''},2:{label:'En desarrollo',mark:''},1:{label:'Brecha',mark:'!'},0:{label:'Sin evaluar',mark:'–'}};
const PEOPLE:{name:string;v:number[]}[]=[
  {name:'Andrés Rojas',v:[4,4,3,3,2,3,4]},
  {name:'Camila Torres',v:[4,4,4,4,2,4,3]},
  {name:'Valentina Díaz',v:[3,4,4,3,1,3,3]},
  {name:'Julián Pérez',v:[3,2,1,1,2,0,2]},
  {name:'Miguel Castro',v:[3,0,0,0,1,0,0]},
  {name:'Sofía Ramírez',v:[4,3,3,3,3,4,4]},
];
const TREND=[30,45,40,25,20,22];
const initials=(name:string)=>name.split(' ').map(w=>w[0]).join('');
export function renderCompetencias(host:HTMLElement){
  host.replaceChildren();
  const crew=crewRows(null),info=(name:string)=>crew.find(r=>r.name===name);
  const head=el('div','','cm-head'),title=el('div');title.append(el('div','Cuadrilla 07 · según las últimas prácticas y pruebas','cm-kicker'),el('h2','Mapa de competencias'));head.append(title);

  const map=el('section','','cm-card cm-map'),scroll=el('div','','cm-scroll'),grid=el('div','','cm-grid');
  const top=el('div','','cm-row cm-heads');top.append(el('span'));for(const c of COMPS)top.append(el('span',c,'cm-th'));grid.append(top);
  for(const p of PEOPLE){
    const row=el('div','',`cm-row${p.name==='Julián Pérez'?' is-focus':''}`),who=el('div','','cm-who');
    const avatar=el('span',initials(p.name),'cm-avatar');avatar.style.background=info(p.name)?.color??'#6e6e73';avatar.setAttribute('aria-hidden','true');
    const text=el('div');text.append(el('strong',p.name),el('small',info(p.name)?.role??''));who.append(avatar,text);row.append(who);
    p.v.forEach((level,j)=>{const cell=el('span',LEVELS[level].mark,`cm-cell lv${level}`);cell.setAttribute('role','img');cell.setAttribute('aria-label',`${p.name}, ${COMPS[j]}: ${LEVELS[level].label}`);cell.title=LEVELS[level].label;row.append(cell);});
    grid.append(row);
  }
  scroll.append(grid);
  const legend=el('div','','cm-legend');for(const k of [4,3,2,1,0]){const item=el('span');item.append(el('i','',`cm-swatch lv${k}`),document.createTextNode(LEVELS[k].label));legend.append(item);}
  const how=document.createElement('details');how.className='cm-how';how.open=true;
  const sum=el('summary','¿Cómo se calcula cada nivel?');sum.append(el('em','Propuesta · por confirmar'));how.append(sum);
  const parts=el('div','','cm-how-grid');
  for(const [k,t] of [['Fuentes.','Los dos últimos intentos de laboratorio y la última prueba técnica de cada competencia.'],['Qué pesa.','Errores críticos, orden del procedimiento, uso del EPP y tiempo, con los criterios que fija la empresa.'],['Vigencia.','Un nivel sin práctica en 6 meses baja a «en desarrollo» y genera un reentrenamiento sugerido.']]){const d=el('div');d.append(el('b',k),document.createTextNode(` ${t}`));parts.append(d);}
  how.append(parts);map.append(scroll,legend,how);

  const detail=el('aside','','cm-card cm-detail'),who=el('div','','cm-detail-who'),jAvatar=el('span','JP','cm-avatar cm-avatar-lg');jAvatar.style.background=info('Julián Pérez')?.color??'#c9620f';jAvatar.setAttribute('aria-hidden','true');
  const jText=el('div');jText.append(el('strong','Julián Pérez'),el('small','Auxiliar de redes · ingresó en septiembre'));who.append(jAvatar,jText);
  const gap=el('div','','cm-gap');gap.append(el('div','Brecha crítica','cm-gap-label'),el('strong','Verificación de ausencia de tensión'),el('p','En sus 2 últimas prácticas puso a tierra antes de verificar. Conviene cerrarla antes de asignarlo a una intervención con tensión.'));
  const trend=el('div','','cm-trend');trend.setAttribute('role','img');trend.setAttribute('aria-label','Evolución de Julián en verificar tensión: baja de 30 a 22 por ciento');
  TREND.forEach((h,i)=>{const b=el('span','',i>=4?'is-late':'');b.style.height=`${h}%`;trend.append(b);});
  const plan=el('ol','','cm-plan');
  for(const [t,warn] of [['Clase: Las cinco reglas de oro · 10 min',false],['Laboratorio guiado, 2 intentos',false],['Prueba técnica sin ayudas',true]] as const){const li=el('li'),n=el('span',String(plan.children.length+1),warn?'is-warn':'');li.append(n,el('span',t));plan.append(li);}
  detail.append(who,gap,el('div','Evolución en esta competencia','cm-label-up'),trend,el('div','Plan sugerido','cm-label-up'),plan);

  const body=el('div','','cm-body');body.append(map,detail);
  const risk=COMPS.map((t,j)=>{const n=PEOPLE.filter(p=>p.v[j]>0&&p.v[j]<=2).length;return {t,pct:Math.round(n/PEOPLE.length*100)};}).sort((a,b)=>b.pct-a.pct);
  const riskCard=el('section','','cm-card cm-risk');riskCard.append(el('h3','Dónde está el riesgo'),el('p','Porcentaje de la cuadrilla con brecha o en desarrollo, por competencia.'));
  const list=el('div','','cm-risk-grid');
  for(const k of risk){const item=el('div','','cm-risk-row');const bar=el('span','','cm-risk-bar'),fill=el('span','',k.pct>=50?'is-high':k.pct>=30?'is-mid':'');fill.style.width=`${k.pct}%`;bar.append(fill);item.append(el('span',k.t,'cm-risk-name'),bar,el('span',`${k.pct}%`,'cm-risk-pct'));list.append(item);}
  riskCard.append(list);
  host.append(head,body,riskCard);
}
