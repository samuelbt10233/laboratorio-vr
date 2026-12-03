/** Builds the repetitive parts of the landing from small data tables. No framework and no 3D engine: this page stays light. */
const $=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T;
const h=(tag:string,cls='',html='')=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html)e.innerHTML=html;return e;};

// Sessions per hour, practice never waits for a shift.
$('hours').append(...Array.from({length:24},(_,i)=>{const s=h('span');s.style.background=`rgba(100,210,255,${0.35+(i%5)*0.12})`;s.style.setProperty('--i',String(i%5));return s;}));
const HEAT=['#30d158','#30d158','#30d158','#ffd60a','#30d158','#ff9f0a','#30d158','#ffd60a','#30d158','#30d158','#ff453a','#30d158','#30d158','#30d158','#ffd60a','#30d158','#30d158','#30d158','#30d158','#ff9f0a','#30d158','#30d158','#ffd60a','#30d158'];
$('heat').append(...HEAT.map(c=>{const s=h('span');s.style.background=c;return s;}));
const TREND=[38,44,41,52,58,63,71,80];
$('trend').append(...TREND.map((v,i)=>{const s=h('span');s.style.height=`${v}%`;s.style.background=i===TREND.length-1?'#bf5af2':'rgba(191,90,242,.35)';return s;}));

// Live crew in the product window.
const LIVE:[string,string,string,string,string][]=[
  ['AR','Andrés Rojas','Practicando · Distancias mínimas','#2f7fd8','#34c759'],
  ['CT','Camila Torres','Al día · constancia vigente','#7c5fe0','#34c759'],
  ['JP','Julián Pérez','Brecha · verificación de tensión','#c9620f','#ff383c'],
  ['MC','Miguel Castro','Inducción pendiente · vence 9 dic','#6e6e73','#ffcc00'],
  ['SR','Sofía Ramírez','Practicando · Trabajo en alturas','#d6336c','#34c759'],
];
$('live').append(...LIVE.map(([ini,name,now,av,dot])=>{const li=h('li',ini==='JP'?'is-focus':'',`<span class="av" style="background:${av}">${ini}</span><div><strong>${name}</strong><span>${now}</span></div><i class="dot" style="background:${dot}"></i>`);return li;}));

// Competence map preview: the same fixed levels as the demo's map.
const COLS=['EPP','Cinco reglas','Verificar tensión','Puesta a tierra','Distancias','Pértiga','Alturas'];
const LEVEL:Record<number,[string,string]>={4:['#30d158','Domina'],3:['rgba(48,209,88,.4)','Competente'],2:['#ffd60a','En desarrollo'],1:['#ff453a','Brecha'],0:['#3a3a3c','Sin evaluar']};
const ROWS:[string,string,string,number[]][]=[
  ['AR','Andrés Rojas','#2f7fd8',[4,4,3,3,2,3,4]],['CT','Camila Torres','#7c5fe0',[4,4,4,4,2,4,3]],['VD','Valentina Díaz','#00808a',[3,4,4,3,1,3,3]],
  ['JP','Julián Pérez','#c9620f',[3,2,1,1,2,0,2]],['MC','Miguel Castro','#6e6e73',[3,0,0,0,1,0,0]],
];
const map=$('map');
map.append(h('div','map-row map-head','<span></span>'+COLS.map(c=>`<span>${c}</span>`).join('')));
for(const [ini,name,av,v] of ROWS){
  const row=h('div','map-row',`<span class="who"><span class="av av-s" style="background:${av}">${ini}</span>${name}</span>`);
  v.forEach((x,j)=>{const c=h('span',`cell${j===4?' ring':''}`);c.style.background=LEVEL[x][0];c.title=LEVEL[x][1];row.append(c);});
  map.append(row);
}
$('legend').append(...[4,3,2,1,0].map(k=>h('li','',`<i style="background:${LEVEL[k][0]}"></i>${LEVEL[k][1]}`)));
const STEPS:[string,string,string,string][]=[
  ['1','Se practica','Clases, laboratorios 3D y VR, y pruebas técnicas, cada una ligada a competencias definidas con tu empresa.','#0a84ff'],
  ['2','Se registra','Orden de los pasos, errores críticos y leves, tiempo, uso del EPP y de las herramientas, en cada intento.','#5e5ce6'],
  ['3','Se clasifica','Cada competencia queda en un nivel, de «sin evaluar» a «domina», según los criterios que fija tu empresa.','#30d158'],
  ['4','Se actúa','Las brechas generan alertas y planes de reentrenamiento sugeridos que la persona a cargo aprueba.','#ff9f0a'],
];
$('steps').append(...STEPS.map(([n,t,d,c])=>h('article','cell-d',`<span class="num" style="background:${c}">${n}</span><h4>${t}</h4><p>${d}</p>`)));
const QS:[string,string,string][]=[
  ['¿Quién está listo para un trabajo con red energizada?','Personas con nivel «domina» en las competencias críticas de esa tarea.','#30d158'],
  ['¿A quién reentreno primero?','Brechas ordenadas por riesgo y por la cercanía de su próxima intervención.','#ff453a'],
  ['¿Cuál es la competencia más débil de la empresa?','El porcentaje con brecha, por competencia y por sede.','#ff9f0a'],
  ['¿Funcionó el reentrenamiento?','Compara el mapa antes y después de una ruta asignada.','#0a84ff'],
  ['¿Cómo armo una cuadrilla equilibrada?','Combina personas cuyas fortalezas cubran las brechas de las otras.','#bf5af2'],
  ['¿Qué le falta a un nuevo ingreso?','Su mapa desde la prueba de selección muestra la inducción que necesita.','#64d2ff'],
];
$('qs').append(...QS.map(([q,a,c])=>h('div','q',`<i style="background:${c}"></i><div><strong>${q}</strong><span>${a}</span></div>`)));

// Areas of the company that take the introduction.
const AREAS:[string,string,string,string,string][]=[
  ['AU','Atención al usuario','#00808a','Cómo llega la energía, por qué ocurre un corte y qué riesgos corre el público.','Explica con claridad y reporta los daños con la información que necesita la cuadrilla.'],
  ['CF','Comercial y facturación','#0071e3','Qué mide un medidor, cómo se lee el consumo y de dónde salen los reclamos más comunes.','Resuelve reclamos con argumentos técnicos correctos.'],
  ['CL','Compras y logística','#5e5ce6','Para qué sirve cada equipo, herramienta y elemento de protección que se adquiere.','Compra lo que el campo realmente necesita y entiende por qué una especificación importa.'],
  ['GH','Gestión humana','#1f7a35','Qué hace cada cargo técnico y a qué riesgos se expone.','Perfiles y procesos de selección más acertados para el personal de campo.'],
  ['CO','Comunicaciones','#c93400','Conceptos básicos de seguridad eléctrica y de la operación de la red.','Mensajes al público precisos sobre cortes, mantenimientos y prevención.'],
  ['DI','Directivos y coordinadores','#9b3fc4','El panorama de la operación y de los riesgos del trabajo eléctrico.','Decisiones de inversión y prioridades con contexto técnico.'],
];
$('areas').append(...AREAS.map(([k,t,c,learn,impact])=>h('article','area',`<div class="area-top"><span class="num" style="background:${c}">${k}</span><strong>${t}</strong></div><p class="area-k">Aprende</p><p>${learn}</p><p class="area-k">Impacto</p><p>${impact}</p>`)));

// Cycle.
const CYCLE:[string,string,string,string,string][]=[
  ['1','Selección','Contrata con evidencia','Prueba práctica para candidatos y comparación por competencia.','#1f7a35'],
  ['2','Capacitación','Forma desde el primer día','Inducción normativa con clases breves y laboratorios.','#0066cc'],
  ['3','Pruebas','Mide lo que importa','Evaluaciones periódicas con registro de pasos, errores y tiempos.','#c93400'],
  ['4','Mejora','Cierra las brechas','Reentrenamiento asignado antes de la próxima intervención.','#9b3fc4'],
];
$('cycle').append(...CYCLE.map(([n,k,t,d,c])=>h('li','step',`<div class="step-top"><span class="num" style="background:${c}">${n}</span><span style="color:${c}">${k}</span></div><strong>${t}</strong><p>${d}</p>`)));
