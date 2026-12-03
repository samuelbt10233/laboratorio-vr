import './empresa.css';
const el=(tag:string,text='',cls='')=>{const e=document.createElement(tag);e.textContent=text;e.className=cls;return e;};
/** Introduction to electricity for non-technical areas (Multi-Intro mockup). Demo lessons: the screen only lists them. */
const NODES:[string,string][]=[
  ['Generación','<path d="M4 20V10l5 3V10l5 3V6l6 4v10z"/>'],
  ['Transmisión','<path d="M12 2 7 22M12 2l5 20M8 9h8M7 14h10"/>'],
  ['Distribución','<path d="M12 3v18M6 7h12M8 11h8"/>'],
  ['Usuario','<path d="M4 11 12 4l8 7v9H4z"/>'],
];
const LESSONS:[string,string][]=[
  ['Voltaje, corriente y potencia','Sin fórmulas · 5 min'],
  ['Por qué una red es peligrosa','Riesgos para el público · 4 min'],
  ['El medidor y la factura','Qué mide y cómo se lee · 6 min'],
  ['Cuando un usuario reporta un daño','Qué preguntar y a quién avisar · 5 min'],
];
const arrow='<svg class="in-arrow" viewBox="0 0 14 10" aria-hidden="true"><path d="M1 5h11M8 1l4 4-4 4"/></svg>';
export function renderIntroduccion(host:HTMLElement){
  host.replaceChildren();
  const head=el('div','','em-head'),title=el('div');title.append(el('div','Atención al usuario','em-kicker'),el('h2','Introducción a la electricidad'),el('p','Para áreas no técnicas: lo que conviene saber de la red sin entrar en fórmulas.','em-sub em-lede'));head.append(title);
  const wrap=el('div','','in-wrap');
  const first=el('section','','in-hero');first.setAttribute('aria-label','Lección 1 de 5');
  const top=el('div','','in-hero-top');top.append(el('span','Lección 1 de 5'),el('span','4 min'));
  const flow=el('div','','in-flow');flow.setAttribute('role','img');flow.setAttribute('aria-label','Generación, transmisión, distribución y usuario');
  NODES.forEach(([name,path],i)=>{
    if(i)flow.insertAdjacentHTML('beforeend',arrow);
    const node=el('div','',`in-node${name==='Distribución'?' is-on':''}`);node.innerHTML=`<span><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">${path}</svg></span>${name}`;flow.append(node);
  });
  const bar=el('div','','in-progress');bar.setAttribute('role','progressbar');bar.setAttribute('aria-label','Avance de la lección 1');bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');bar.setAttribute('aria-valuenow','60');bar.append(el('span'));
  first.append(top,el('h3','De la central hasta la casa del usuario'),flow,bar);
  const lessons=el('section','','in-lessons');lessons.append(el('h3','Lecciones'));
  const list=el('ul','','em-list em-surface');
  LESSONS.forEach(([t,d],i)=>{const li=el('li'),row=el('div','','in-lesson');row.append(el('span',String(i+2),'in-num'));const c=el('div','','in-lesson-copy');c.append(el('strong',t),el('span',d,'em-sub'));row.append(c);li.append(row);list.append(li);});
  lessons.append(list);
  wrap.append(first,lessons);
  host.append(head,wrap,el('p','Datos de demostración. Contenido didáctico de ejemplo; debe validarse con el RETIE y los procedimientos de cada empresa.','em-note'));
}
