import { moduleProgress, myModules, pendingActivities } from './asignaciones';
import { currentClient } from './cliente';
/** Start page of the demo (Apple-Inicio mockup): greeting, three widgets, the trainee's modules and what is due this week. */
export interface HomeActions {openSubject(id:string):void;openReading(id:string):void;openModules():void}
const chevron='<svg class="hm-chevron" viewBox="0 0 9 15" aria-hidden="true"><path d="m1.5 1.5 6 6-6 6"/></svg>';
const bolt='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>';
const el=<K extends keyof HTMLElementTagNameMap>(tag:K,cls?:string,text?:string)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
const longDate=(d:Date)=>d.toLocaleDateString('es-CO',{day:'numeric',month:'long'});
const shortDate=(d:Date)=>d.toLocaleDateString('es-CO',{day:'numeric',month:'short'}).replace('.','');
const dayDays=(review:Date,today:Date)=>Math.round((review.getTime()-today.getTime())/864e5);
function dueIn(review:Date,today:Date){const days=dayDays(review,today);return days<=0?'Hoy':days===1?'Mañana':`En ${days} días`;}
/** Colour of each assigned module, in order: square, bar and ring (`--u-*` tokens), and the darker tone for small text. */
const COLORS=[['--u-orange','--u-orange-ink'],['--u-blue','--u-link'],['--u-indigo','--u-indigo-ink']];
/** Demo minutes in the lab per weekday (Monday first); shown as «Datos de demostración». */
const WEEK=[12,0,18,6,12,0,0],DAYS=['L','M','M','J','V','S','D'];
const widget=(cls:string)=>el('div',`hm-widget ${cls}`);
function ring(done:number,total:number,color:string){
  const pct=total?done/total:0,len=2*Math.PI*34;
  return `<svg class="hm-ring" viewBox="0 0 80 80" role="img" aria-label="${done} de ${total} clases"><circle cx="40" cy="40" r="34" fill="none" stroke="var(${color})" stroke-opacity=".18" stroke-width="10"/><circle cx="40" cy="40" r="34" fill="none" stroke="var(${color})" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(pct*len).toFixed(1)} ${len.toFixed(1)}" transform="rotate(-90 40 40)"/></svg>`;
}
export function renderHome(host:HTMLElement,actions:HomeActions,role?:string){
  host.replaceChildren();
  const today=new Date();today.setHours(0,0,0,0);
  const client=currentClient(),profile=client.profiles.find(p=>p.role===role)??client.profiles[0],supervisor=role==='supervisora';
  const pending=pendingActivities(today),mods=myModules();
  const summary=!pending.length?'Estás al día con tus módulos.':`${supervisor?'Tu cuadrilla tiene':'Tienes'} ${pending.length} ${pending.length===1?'actividad pendiente':'actividades pendientes'}. Próxima revisión: ${longDate(pending[0].review)}.`;

  const head=el('div','hm-head'),title=el('div');
  title.append(el('div','hm-date',today.toLocaleDateString('es-CO',{weekday:'long',day:'numeric',month:'long'})),el('h1','',profile.greeting),el('p','hm-summary',summary));
  head.append(title);
  if(pending.length){const go=el('button','hm-cap','Continuar clase');go.type='button';go.onclick=()=>actions.openReading(pending[0].classId);head.append(go);}

  const widgets=el('div','hm-widgets');
  const first=mods[0],progress=first?moduleProgress(first.subjectId,today):null;
  const w1=widget('hm-progress');
  if(first&&progress){
    w1.append(el('div','hm-label',first.title));
    const body=el('div','hm-ring-row');body.innerHTML=ring(progress.done,progress.total,COLORS[0][0]);
    const num=el('div');num.innerHTML=`<div class="hm-big">${progress.done}<span>/${progress.total}</span></div><div class="hm-note">clases completadas</div>`;
    body.append(num);w1.append(body);w1.style.setProperty('--hm-ink',`var(${COLORS[0][1]})`);
  }
  const next=pending[0];
  const w2=el('button','hm-widget hm-practice');w2.type='button';w2.disabled=!next;
  const cap=el('span','hm-glass');cap.append(el('span','hm-glass-label',next?`Próxima práctica · ${dueIn(next.review,today).toLowerCase()}`:'Sin prácticas pendientes'),el('strong','',next?next.title:'Estás al día'));
  w2.append(cap);if(next)w2.onclick=()=>actions.openReading(next.classId);
  const w3=widget('hm-minutes'),total=WEEK.reduce((a,b)=>a+b,0),max=Math.max(...WEEK),todayIndex=(today.getDay()+6)%7;
  const top=el('div','hm-minutes-top');top.append(el('span','hm-label hm-blue','En laboratorio'),el('span','hm-note','Esta semana'));
  const big=el('div','hm-big');big.innerHTML=`${total} <span>min</span>`;
  const bars=el('div','hm-bars');bars.setAttribute('role','img');bars.setAttribute('aria-label',`Minutos en el laboratorio por día: ${WEEK.map((m,i)=>`${DAYS[i]} ${m}`).join(', ')}`);
  WEEK.forEach((m,i)=>{const b=el('span',i===todayIndex?'is-today':'');b.style.height=`${Math.max(8,Math.round(m/max*100))}%`;bars.append(b);});
  w3.append(top,big,bars);
  widgets.append(w1,w2,w3);

  const cols=el('div','hm-cols');
  const modules=el('section','hm-col');modules.append(el('h2','','Mis módulos'));const modList=el('ul','hm-group');
  mods.forEach((m,i)=>{
    const p=moduleProgress(m.subjectId,today),color=`var(${COLORS[i%COLORS.length][0]})`,nextClass=p.classes.find(c=>!c.done);
    const li=el('li'),b=el('button','hm-cell');b.type='button';b.onclick=()=>actions.openSubject(m.subjectId);b.style.setProperty('--hm-color',color);
    const icon=el('span','hm-icon');icon.innerHTML=bolt;
    const copy=el('span','hm-copy');copy.append(el('strong','',m.title),el('span','hm-sub',nextClass?`Siguiente: ${nextClass.title} · revisión ${shortDate(nextClass.review)}`:'Módulo completado'));
    const bar=el('span','hm-bar');bar.setAttribute('role','progressbar');bar.setAttribute('aria-label',`Clases completadas de ${m.title}`);bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax',String(p.total));bar.setAttribute('aria-valuenow',String(p.done));
    const fill=el('span');fill.style.width=`${p.total?Math.round(p.done/p.total*100):0}%`;bar.append(fill);copy.append(bar);
    b.append(icon,copy);b.insertAdjacentHTML('beforeend',chevron);li.append(b);modList.append(li);
  });
  modules.append(modList);

  const week=el('section','hm-col'),weekHead=el('div','hm-col-head');weekHead.append(el('h2','','Esta semana'));
  const all=el('button','hm-link','Ver todo');all.type='button';all.onclick=actions.openModules;weekHead.append(all);week.append(weekHead);
  const actList=el('ul','hm-group');
  pending.slice(0,6).forEach(a=>{
    const li=el('li'),b=el('button','hm-cell hm-act');b.type='button';b.onclick=()=>actions.openReading(a.classId);
    const date=el('span','hm-day');date.append(el('small',a.review.getTime()-today.getTime()<=2*864e5?'is-soon':'',a.review.toLocaleDateString('es-CO',{weekday:'short'}).replace('.','')),el('strong','',String(a.review.getDate())));
    const copy=el('span','hm-copy');copy.append(el('strong','',a.title),el('span','hm-sub',`${a.moduleTitle} · ${dueIn(a.review,today)}`));
    b.append(date,copy);li.append(b);actList.append(li);
  });
  if(!pending.length)actList.append(el('li','hm-empty','No tienes actividades pendientes.'));
  week.append(actList);
  cols.append(modules,week);
  host.append(head,widgets,cols);
}
