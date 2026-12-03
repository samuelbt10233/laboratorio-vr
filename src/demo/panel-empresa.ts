import './empresa.css';
const el=(tag:string,text='',cls='')=>{const e=document.createElement(tag);e.textContent=text;e.className=cls;return e;};
export interface CompanyActions {openSelection():void;openMap():void}
/** Demo sessions per hour of the day over the last 30 days; evenings and early mornings are outside working hours. */
const HOURS=[2,1,1,0,1,3,8,14,18,16,15,13,9,12,15,17,14,11,9,10,8,6,4,3];
const ALERTS:[string,string,string,'red'|'orange'|'yellow'|'blue'][]=[
  ['Distancias mínimas de seguridad','Cuadrilla 07 · 5 de 6 personas','Reentrenar','red'],
  ['Verificación de ausencia de tensión','Julián Pérez · 2 errores seguidos','Reentrenar','orange'],
  ['Inspección de guantes dieléctricos','Cuadrilla 11 · constancias por vencer','Programar','yellow'],
  ['Trabajo en alturas','6 personas nuevas sin práctica','Asignar','blue'],
];
const ring='<svg class="em-ring" viewBox="0 0 80 80" role="img" aria-label="84 por ciento al día"><circle cx="40" cy="40" r="32" fill="none" stroke="var(--u-blue)" stroke-opacity=".16" stroke-width="12"/><circle cx="40" cy="40" r="32" fill="none" stroke="var(--u-blue)" stroke-width="12" stroke-linecap="round" stroke-dasharray="168.8 201" transform="rotate(-90 40 40)"/></svg>';
const triangle='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/></svg>';
/** Company summary (Multi-Panel mockup): the four solutions, early alerts and practice by hour. All figures are demo data. */
export function renderPanelEmpresa(host:HTMLElement,actions:CompanyActions){
  host.replaceChildren();
  const head=el('div','','em-head'),title=el('div');title.append(el('div','ESSA · Diciembre 2026','em-kicker'),el('h2','Resumen'));head.append(title);

  const cards=el('div','','em-cards');
  const card=(color:string,label:string,sub:string,inner:string,note:string,onClick?:()=>void)=>{
    const c=el(onClick?'button':'div','',`em-card em-solution${onClick?' is-link':''}`);if(onClick){(c as HTMLButtonElement).type='button';c.onclick=onClick;}
    c.style.setProperty('--em-ink',`var(${color})`);
    c.innerHTML=`<div class="em-card-top"><span class="em-label">${label}</span><span class="em-sub">${sub}</span></div>${inner}<div class="em-sub em-foot">${note}</div>`;cards.append(c);
  };
  card('--u-link','Capacitación','Al día',`<div class="em-ring-row">${ring}<div><div class="em-big">126</div><div class="em-sub">de 150 personas</div></div></div>`,'18 inducciones de personal nuevo en curso');
  card('--m-ok','Selección','2 vacantes',`<div><div class="em-big">14</div><div class="em-sub">candidatos en prueba práctica</div></div>`,'<span class="em-stages" aria-hidden="true"><span style="flex:5;background:var(--u-green)"></span><span style="flex:6;background:rgba(52,199,89,.45)"></span><span style="flex:3;background:rgba(120,120,128,.2)"></span></span>',actions.openSelection);
  card('--u-orange-ink','Pruebas técnicas','Ronda 15 dic',`<div><div class="em-big">38</div><div class="em-sub">personas por evaluar</div></div>`,'Maniobra, puesta a tierra y trabajo en alturas');
  card('--u-cyan-ink','Introducción','No técnicos',`<div><div class="em-big">24</div><div class="em-sub">personas de áreas administrativas</div></div>`,'Atención al usuario, compras y gestión humana');

  const row=el('div','','em-row2');
  const alerts=el('section','','em-card em-alerts'),ah=el('div','','em-alerts-head');ah.append(el('h3','Alertas tempranas'));
  const map=el('button','Ver mapa','em-link');(map as HTMLButtonElement).type='button';map.onclick=actions.openMap;ah.append(map);
  alerts.append(ah,el('p','Brechas que conviene cerrar antes de la próxima intervención.','em-sub em-lead'));
  const list=el('ul','','em-list');
  for(const [t,who,act,tone] of ALERTS){
    const li=el('li'),b=el('button','',`em-alert tone-${tone}`);(b as HTMLButtonElement).type='button';b.onclick=actions.openMap;
    const icon=el('span','','em-alert-icon');icon.innerHTML=triangle;const copy=el('span','','em-alert-copy');copy.append(el('strong',t),el('span',who,'em-sub'));
    b.append(icon,copy,el('span',act,'em-pill'));li.append(b);list.append(li);
  }
  alerts.append(list);

  const hours=el('section','','em-card em-hours');hours.append(el('h3','Práctica a toda hora'),el('p','Sesiones por hora del día, últimos 30 días.','em-sub em-lead'));
  const bars=el('div','','em-bars');bars.setAttribute('role','img');bars.setAttribute('aria-label','Sesiones por hora del día: el pico está entre las 7 y las 17 h; la parte morada es fuera del horario laboral');
  HOURS.forEach((n,i)=>{const b=el('span','',i<7||i>17?'is-off':'');b.style.height=`${Math.max(3,Math.round(n/18*100))}%`;bars.append(b);});
  const axis=el('div','','em-axis');for(const h of ['00 h','06 h','12 h','18 h','23 h'])axis.append(el('span',h));
  const facts=el('div','','em-facts');for(const [k,v] of [['Fuera del horario laboral','31 %'],['Desde gafas VR','22 %']]){const f=el('div');f.append(el('div',k,'em-sub'),el('strong',v));facts.append(f);}
  hours.append(bars,axis,facts);
  row.append(alerts,hours);
  host.append(head,cards,row,el('p','Datos de demostración: las cifras del resumen son de ejemplo y no corresponden a la operación real de ninguna empresa.','em-note'));
}
