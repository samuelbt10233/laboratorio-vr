import { readResult } from '../labs/cinco-reglas/result';
import { crewRows } from './datos-ejemplo';
import './supervisor.css';
const el=(tag:string,text='',cls='')=>{const e=document.createElement(tag);e.textContent=text;e.className=cls;return e;};
/** Demo practices completed per day over the last 30 days (oldest first); shown as «Datos de demostración». */
const DAILY=[0,1,0,0,1,2,0,0,1,0,2,1,0,0,1,3,0,2,0,0,2,3,0,1,0,0,2,0,0,0];
const shortDate=(d:Date)=>d.toLocaleDateString('es-CO',{day:'numeric',month:'short'}).replace('.','');
/** Supervisor panel (Apple-Supervisor mockup): certificate ring, attempts, frequent error, 30-day bars and the crew as a grouped list. */
export function renderSupervisor(host:HTMLElement){
  const rows=crewRows(readResult());host.replaceChildren();
  const withCert=rows.filter(r=>r.tone==='ok'||r.tone==='warn').length;
  const attempts=rows.reduce((n,r)=>n+(/^\d+$/.test(r.attempts)?Number(r.attempts):r.attempts==='Sin registro'?0:1),0),errors=rows.reduce((n,r)=>n+(/^\d+$/.test(r.errors)?Number(r.errors):0),0);

  const head=el('div','','supervisor-head'),title=el('div');
  title.append(el('div',`Cuadrilla 07 · ${rows.length} personas`,'supervisor-kicker'),el('h2','Mi cuadrilla'));
  const refresh=el('button','Actualizar resultados') as HTMLButtonElement;refresh.type='button';refresh.onclick=()=>renderSupervisor(host);head.append(title,refresh);

  const stats=el('div','','supervisor-stats');
  const len=2*Math.PI*32,ring=el('div','','sv-card sv-ring');
  ring.innerHTML=`<svg viewBox="0 0 80 80" role="img" aria-label="${withCert} de ${rows.length} con constancia"><circle cx="40" cy="40" r="32" fill="none" stroke="var(--u-green)" stroke-opacity=".18" stroke-width="12"/><circle cx="40" cy="40" r="32" fill="none" stroke="var(--u-green)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${(withCert/rows.length*len).toFixed(1)} ${len.toFixed(1)}" transform="rotate(-90 40 40)"/></svg><div><div class="sv-label sv-ok">Con constancia</div><div class="sv-big">${withCert}<span>/${rows.length}</span></div></div>`;
  const tries=el('div','','sv-card sv-tries');
  tries.innerHTML=`<div class="sv-label sv-link">Intentos de práctica</div><div class="sv-tries-row"><span class="sv-big">${attempts}</span><span>${errors} ${errors===1?'error explicado':'errores explicados'}</span></div>`;
  const frequent=el('div','','sv-card sv-frequent');
  frequent.append(el('div','Error más frecuente','sv-frequent-label'),el('div','Puesta a tierra antes de verificar la ausencia de tensión','sv-frequent-text'));
  stats.append(ring,tries,frequent);

  const days=el('div','','sv-card sv-days'),total=DAILY.reduce((a,b)=>a+b,0),today=new Date();
  const dayHead=el('div','','sv-days-head'),count=el('div');count.append(el('div','Prácticas completadas','sv-label-up'));const big=el('div','','sv-big sv-big-sm');big.innerHTML=`${total} <span>en 30 días</span>`;count.append(big);dayHead.append(count);
  const bars=el('div','','sv-bars');bars.setAttribute('role','img');bars.setAttribute('aria-label',`Prácticas completadas por día en los últimos 30 días: ${total} en total`);
  DAILY.forEach((n,i)=>{const b=el('span','',i===21?'is-peak':'');b.style.height=`${Math.max(3,Math.round(n/3*100))}%`;bars.append(b);});
  const ago=(n:number)=>{const d=new Date(today);d.setDate(d.getDate()-n);return shortDate(d);};
  const axis=el('div','','sv-axis');axis.append(el('span',ago(29)),el('span',ago(14)),el('span',ago(0)));
  days.append(dayHead,bars,axis);

  const list=el('ul','','sv-group');
  for(const row of rows){
    const li=el('li'),item=el('div','',`sv-row tone-${row.tone}`);
    const avatar=el('span',row.name.split(' ').map(w=>w[0]).join(''),'sv-avatar');avatar.style.background=row.color;avatar.setAttribute('aria-hidden','true');
    const copy=el('div','','sv-copy'),who=el('div');
    const meta=[row.role,/^\d+$/.test(row.attempts)?`${row.attempts} ${row.attempts==='1'?'intento':'intentos'}`:row.attempts==='Sin registro'?'sin intentos guardados':'último intento guardado',row.errors==='—'?'':`${row.errors} ${row.errors==='1'?'error':'errores'}`].filter(Boolean).join(' · ');
    who.append(el('strong',row.name),el('span',meta,'sv-meta'));
    if(row.detail!=='Datos de ejemplo')who.append(el('span',row.detail,'sv-meta sv-detail'));
    const bar=el('span','','sv-bar');bar.setAttribute('role','progressbar');bar.setAttribute('aria-label',`Avance de ${row.name}: ${row.progress}% · ${row.status}`);bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');bar.setAttribute('aria-valuenow',String(row.progress));
    const fill=el('span');fill.style.width=`${row.progress}%`;bar.append(fill);
    copy.append(who,bar,el('span',row.certificate,'sv-pill'));
    item.append(avatar,copy);li.append(item);list.append(li);
  }
  host.append(head,stats,days,el('h3','Las cinco reglas de oro','sv-title'),list,
    el('p','Datos de demostración. Las personas son ficticias y las constancias de ejemplo no acreditan competencias reales; Andrés refleja el último resultado de práctica guardado en este navegador.','supervisor-note'),
    el('p','Andrés muestra solo el último intento guardado; todavía no hay un historial de intentos ni sincronización entre dispositivos.','supervisor-note'));
}
