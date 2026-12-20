// Silvia Navarro Fisioterapia — prototipo (datos de ejemplo en localStorage)
{
const K='silvia-fisio-demo-v6';
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parse=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const today=new Date();today.setHours(0,0,0,0);const T=ymd(today);
const toMin=t=>{const[h,m]=t.split(':').map(Number);return h*60+m};
const fromMin=m=>`${pad(Math.floor(m/60))}:${pad(m%60)}`;
const DIAS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],DC=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
const ORD=[1,2,3,4,5,6,0];
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const fL=s=>{const d=parse(s);return `${DIAS[d.getDay()]} ${d.getDate()} de ${MES[d.getMonth()]}`};
const fS=s=>{const d=parse(s);return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()}`};
const fTs=t=>{const d=new Date(t);return `${pad(d.getDate())}/${pad(d.getMonth()+1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,10);
const age=b=>{if(!b)return'';const d=parse(b);let a=today.getFullYear()-d.getFullYear();const m=today.getMonth()-d.getMonth();if(m<0||(m===0&&today.getDate()<d.getDate()))a--;return a};
const monday=d=>{const x=new Date(d);x.setDate(x.getDate()-((x.getDay()+6)%7));x.setHours(0,0,0,0);return x};
const normTel=s=>String(s||'').replace(/\D/g,'').slice(-9);
const first=n=>String(n).split(' ')[0];
const $=id=>document.getElementById(id);

const SERV=[
 {id:'ciat',slug:'ciatica',name:'Ciatalgias',title:'Ciática (ciatalgia)',txt:'Alivio del dolor que baja por la pierna con terapia manual, ejercicio y pautas para el día a día.',ic:'<circle cx="12" cy="4" r="2"/><path d="M12 6.5v6.5l-2 8M12 13l2 8M8 9.5l4-1 4 1"/><path d="M13.2 14.5l1 3.5" stroke-dasharray="1.2 1.8"/>',
  lead:'Ese dolor que empieza en la zona lumbar o el glúteo y baja por la pierna. Te ayudamos a entender de dónde viene y a recuperar tu día a día.',
  que:['La ciatalgia es el dolor que sigue el recorrido del nervio ciático, desde la parte baja de la espalda y el glúteo hacia la pierna, a veces hasta el pie.','Suele aparecer cuando el nervio está irritado o comprimido, por ejemplo por una protrusión o hernia discal o por tensión de la musculatura profunda del glúteo. Cada caso es distinto, por eso empezamos siempre por una valoración.'],
  sx:['Dolor que baja por el glúteo y la pierna','Hormigueo o sensación de corriente','Empeora al estar mucho rato sentado','Rigidez al levantarse por la mañana','Dolor al toser o estornudar'],
  steps:[['Valoración','Historia, exploración de movilidad, fuerza y sensibilidad para saber qué está irritando el nervio.'],['Alivio del dolor','Terapia manual y técnicas de movilización neural adaptadas a cómo estés ese día.'],['Ejercicio terapéutico','Ejercicios progresivos para ganar movilidad y fuerza en la zona lumbar, cadera y pierna.'],['Pautas para casa','Cómo sentarte, moverte y dormir, y qué ejercicios hacer entre sesiones.']],
  alert:'Si notas pérdida de fuerza importante en la pierna, adormecimiento en la zona genital o cambios al orinar, acude a urgencias.',
  faq:[['¿Necesito una resonancia para venir?','No es imprescindible. Si ya tienes informes o pruebas, tráelos a la primera visita.'],['¿Cuántas sesiones necesitaré?','Depende de cada caso. En la valoración te explicamos el plan y cómo iremos revisando tu evolución.'],['¿Es mejor hacer reposo?','En general se recomienda mantenerse activo dentro de lo que el dolor permita. Te diremos qué te conviene a ti.']]},
 {id:'lumb',slug:'lumbalgia',name:'Lumbalgias',title:'Lumbalgia',txt:'Tratamiento del dolor lumbar agudo o crónico para recuperar movilidad y seguridad al moverte.',ic:'<path d="M12 2v20"/><rect x="9" y="3.5" width="6" height="3" rx="1"/><rect x="9" y="8.5" width="6" height="3" rx="1"/><rect x="9" y="13.5" width="6" height="3" rx="1"/><rect x="9" y="18.5" width="6" height="2.5" rx="1"/>',
  lead:'El dolor en la parte baja de la espalda es de lo más habitual. Con un buen plan, la mayoría de personas mejora y vuelve a moverse con confianza.',
  que:['La lumbalgia es el dolor en la zona baja de la espalda, entre las costillas y los glúteos. Puede aparecer de golpe tras un esfuerzo (aguda) o mantenerse en el tiempo (crónica, más de tres meses).','En muchos casos no hay una única causa clara: influyen la carga, la postura mantenida, el sedentarismo, el estrés o el descanso. Por eso el tratamiento combina alivio del dolor con movimiento.'],
  sx:['Dolor o rigidez en la zona lumbar','Dificultad para agacharte o girarte','Dolor al levantarte tras estar sentado','Molestias que aumentan al final del día','Sensación de “espalda bloqueada”'],
  steps:[['Valoración','Analizamos cómo te mueves, qué te duele y qué actividades te cuestan.'],['Terapia manual','Movilizaciones y técnicas de tejido blando para reducir el dolor y la rigidez.'],['Ejercicio y control','Ejercicios de movilidad, fuerza y control del tronco adaptados a tu nivel.'],['Prevención','Pautas para el trabajo, el deporte y el día a día para evitar recaídas.']],
  alert:'Si el dolor lumbar viene con fiebre, pérdida de peso sin motivo, tras un golpe fuerte o con pérdida de fuerza, consulta primero con tu médico.',
  faq:[['¿Me puedo mover con lumbalgia?','Sí, en general moverse ayuda. Te indicaremos qué movimientos hacer y cuáles evitar al principio.'],['¿Sirve si llevo años con dolor?','También tratamos dolor lumbar crónico, con un plan más centrado en ejercicio y hábitos.'],['¿Tengo que traer algo?','Ropa cómoda y, si los tienes, informes o pruebas previas.']]},
 {id:'musc',slug:'problemas-musculares',name:'Problemas musculares',title:'Problemas musculares',txt:'Contracturas, sobrecargas y tensión cervical. Masaje terapéutico y liberación miofascial.',ic:'<path d="M4 19c1.5-5.5 4.5-8 8-8 1.8 0 3-1.6 3-4h3.5c0 4-1.8 7-4.5 8 .8 2.4-.5 4-3 4z"/>',
  lead:'Contracturas, sobrecargas, cuello y hombros cargados. Soltamos la tensión y trabajamos para que no vuelva.',
  que:['Los problemas musculares más frecuentes son las contracturas, las sobrecargas y el dolor miofascial: zonas del músculo tensas y doloridas que limitan el movimiento.','Suelen aparecer por posturas mantenidas, esfuerzos repetidos, estrés o falta de descanso. El cuello, los hombros y la espalda son las zonas que más se cargan.'],
  sx:['Tensión en cuello y hombros','Puntos dolorosos al presionar','Dolor de cabeza de origen cervical','Rigidez al girar el cuello','Cansancio muscular persistente'],
  steps:[['Valoración','Localizamos las zonas de tensión y lo que las está provocando.'],['Masaje terapéutico','Técnicas manuales y liberación miofascial para relajar el músculo.'],['Estiramiento y ejercicio','Ejercicios sencillos para mantener el músculo sano entre sesiones.'],['Hábitos','Consejos de postura, pausas y ergonomía para el trabajo y el hogar.']],
  alert:'',
  faq:[['¿Duele el masaje?','Puede molestar en zonas muy cargadas, pero siempre se adapta a lo que toleres.'],['¿Cada cuánto conviene venir?','Depende de tu caso; lo hablamos en la primera sesión.'],['¿Sirve para el dolor de cabeza?','Si tiene origen cervical o muscular, el tratamiento puede ayudar. Si es nuevo o intenso, consulta también con tu médico.']]},
 {id:'dep',slug:'lesiones-deportivas',name:'Lesiones deportivas',title:'Lesiones deportivas',txt:'Esguinces, roturas fibrilares y tendinopatías. Readaptación para volver a entrenar con garantías.',ic:'<circle cx="15" cy="4" r="2"/><path d="M13.5 7l-3 5 4 2.2V21M10.5 12l-4 3M13.5 7l3.5 3 3-1"/>',
  lead:'Esguinces, roturas, tendinopatías y sobrecargas. Te acompañamos desde la lesión hasta que vuelves a entrenar.',
  que:['Las lesiones deportivas más habituales son los esguinces (sobre todo de tobillo), las roturas fibrilares, las tendinopatías y las sobrecargas por exceso de entrenamiento.','El objetivo no es solo que deje de doler, sino que vuelvas a tu deporte con fuerza y confianza, y reducir el riesgo de volver a lesionarte.'],
  sx:['Dolor tras un gesto o un golpe','Inflamación o hematoma','Dolor al apoyar, correr o saltar','Pérdida de fuerza o de movilidad','Molestias que vuelven al entrenar'],
  steps:[['Valoración','Vemos qué estructura está lesionada y en qué fase está.'],['Control del dolor','Terapia manual y cargas adaptadas para proteger sin inmovilizar de más.'],['Fuerza y movilidad','Ejercicio progresivo para recuperar la función de la zona.'],['Vuelta al deporte','Readaptación al gesto deportivo y criterios claros para volver a competir.']],
  alert:'Si hay deformidad, no puedes apoyar nada o el dolor es muy intenso tras un golpe, acude primero a urgencias para descartar fractura.',
  faq:[['¿Cuándo empiezo la fisioterapia tras la lesión?','Cuanto antes mejor en la mayoría de casos; te indicaremos qué hacer en cada fase.'],['¿Puedo seguir entrenando?','Muchas veces sí, adaptando la carga. Lo vemos en la valoración.'],['¿Trabajáis con deportistas de cualquier nivel?','Sí, desde quien empieza a correr hasta deportistas que compiten.']]},
 {id:'dren',slug:'drenaje-linfatico',name:'Drenaje linfático',title:'Drenaje linfático manual',txt:'Técnica manual suave que favorece la circulación y reduce la retención de líquidos.',ic:'<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/>',
  lead:'Una técnica manual suave y rítmica que ayuda a tu cuerpo a eliminar el exceso de líquidos.',
  que:['El drenaje linfático manual es una técnica de masaje muy suave, con movimientos lentos y rítmicos, que estimula el sistema linfático para favorecer la eliminación de líquidos.','Se utiliza para la retención de líquidos y la sensación de piernas cansadas, y también tras algunas cirugías o en casos de linfedema, en estos últimos siempre con indicación médica.'],
  sx:['Retención de líquidos','Piernas cansadas o pesadas','Hinchazón tras una cirugía (con indicación médica)','Linfedema (coordinado con tu médico)','Sensación de hinchazón en tobillos'],
  steps:[['Valoración','Revisamos tu historia y comprobamos que no haya contraindicaciones.'],['Sesión de drenaje','Maniobras suaves y rítmicas siguiendo el recorrido linfático.'],['Recomendaciones','Pautas de movimiento, hidratación y, si procede, prendas de compresión.'],['Seguimiento','Ajustamos la frecuencia de las sesiones según tu respuesta.']],
  alert:'No está indicado con infecciones agudas, trombosis o problemas cardiacos sin controlar. Si tienes dudas, coméntalo con tu médico antes de reservar.',
  faq:[['¿Es doloroso?','No, es una técnica muy suave y relajante.'],['¿Sirve después de una operación?','En muchos casos sí, siempre que tu médico lo indique.'],['¿Cuánto dura el efecto?','Depende del motivo; lo valoramos contigo para marcar la frecuencia adecuada.']]}
];
const svcName=id=>(SERV.find(s=>s.id===id)||{}).name||'Fisioterapia';
const ICON=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

// Ilustraciones para los huecos sin foto (se sustituyen por fotos reales desde el panel)
const ART={
 hero:'<img class="vit" src="img/vitruvio.webp" alt="Hombre de Vitruvio, de Leonardo da Vinci">',
 blog:'<svg class="art" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><rect x="40" y="40" width="120" height="120" rx="10"/><path d="M62 80h76M62 104h76M62 128h46"/></svg>',
 silvia:'<svg class="art" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="100" cy="72" r="34"/><path d="M36 186c6-40 32-62 64-62s58 22 64 62"/></svg>',
 ciat:'<svg class="art" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><circle cx="100" cy="30" r="14"/><path d="M100 44v62M100 106l-18 80M100 106l18 80"/><path d="M100 104c-6 20-12 50-16 76" stroke-dasharray="4 7" opacity=".7"/><path d="M70 62l30 8 30-8"/></svg>',
 lumb:'<svg class="art" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M100 20c-10 30-14 60-6 90s10 50 6 70"/>'+[0,1,2,3,4,5,6].map(i=>`<rect x="${82-(i>3?6:0)}" y="${28+i*21}" width="36" height="14" rx="5"/>`).join('')+'<circle cx="100" cy="134" r="30" opacity=".4"/></svg>',
 musc:'<svg class="art" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M40 120c20-40 60-60 120-50"/><path d="M50 150c30-30 70-40 110-30"/><path d="M70 40c10 10 18 24 22 42M100 30c10 12 16 28 18 46M130 34c8 12 12 26 12 40"/></svg>',
 dep:'<svg class="art" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="120" cy="34" r="14"/><path d="M112 50l-14 46 34 18 4 50M98 96l-34 30-20-6M112 58l34 22 26-10M108 64l-34 4-14 22"/><path d="M30 186h150" opacity=".5"/></svg>',
 dren:'<svg class="art" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M70 20c-8 60-8 110 6 170M130 20c8 60 8 110-6 170"/><path d="M84 60c10 8 22 8 32 0M84 100c10 8 22 8 32 0M84 140c10 8 22 8 32 0"/></svg>'
};

// ---------- Datos ----------
const defCfg=()=>{const w={};[0,1,2,3,4,5,6].forEach(d=>w[d]={on:d>=1&&d<=5,r:d===6?[['10:00','14:00']]:[['09:00','14:00'],['16:00','20:00']]});return{dur:30,week:w}};
function slotsWith(cfg,ds){const d=cfg.week[parse(ds).getDay()];if(!d||!d.on)return[];const o=[];d.r.forEach(([a,b])=>{if(!a||!b)return;for(let m=toMin(a);m+cfg.dur<=toMin(b);m+=cfg.dur)o.push(fromMin(m))});return[...new Set(o)].sort()}
function seed(){
 const cfg=defCfg();
 const P=[['María García','1990-03-14','600 112 401','maria.garcia@correo.es'],['Luis Pérez','1978-07-02','600 112 402','luis.perez@correo.es'],['Ana Romero','1985-11-23','600 112 403','ana.romero@correo.es'],['Laura Martín','1996-05-09','600 112 404','laura.martin@correo.es'],['José Ruiz','1962-01-30','600 112 405','jose.ruiz@correo.es'],['Carmen Domínguez','1971-09-17','600 112 406','carmen.d@correo.es'],['Pablo Moreno','2001-04-11','600 112 407','pablo.moreno@correo.es'],['Rocío Sánchez','1988-12-03','600 112 408','rocio.s@correo.es'],['Manuel Jiménez','1955-06-21','600 112 409','manuel.j@correo.es'],['Lucía Gómez','1993-08-28','600 112 410','lucia.gomez@correo.es']];
 const patients=P.map(([name,birth,phone,email],i)=>({id:'p'+i,name,birth,phone,email,wa:true,notes:[],docs:[]}));
 const fest=[];[0,1].forEach(k=>{const y=today.getFullYear()+k;[`${y}-01-01`,`${y}-01-06`,`${y}-12-25`].forEach(d=>fest.push(d))});
 let r=11;const rnd=()=>(r=(r*9301+49297)%233280)/233280;
 const appts=[];const m0=monday(today);
 for(let w=-4;w<=1;w++)for(let d=0;d<5;d++){const ds=ymd(addD(m0,w*7+d));if(fest.includes(ds))continue;slotsWith(cfg,ds).forEach(t=>{if(rnd()<.3){const p=patients[Math.floor(rnd()*patients.length)];const past=ds<T;appts.push({id:uid(),pid:p.id,date:ds,time:t,svc:SERV[Math.floor(rnd()*SERV.length)].id,pro:rnd()<.68?'s':'c',status:past?'realizada':(rnd()<.6?'confirmada':'reservada')})}})}
 const nt=['Sesión de fisioterapia|Terapia manual y ejercicios de movilidad. Buena tolerancia.','Sesión de seguimiento|Mejora del dolor respecto a la sesión anterior. Se pautan ejercicios en casa.','Sesión de fisioterapia|Masaje terapéutico y estiramientos. Recomendaciones posturales.'];
 appts.filter(a=>a.status==='realizada').forEach((a,i)=>{const p=patients.find(x=>x.id===a.pid);const[t,x]=nt[i%3].split('|');p.notes.push({id:uid(),date:a.date,title:t,text:x,by:a.pro})});
 patients.forEach(p=>{p.notes.sort((a,b)=>a.date.localeCompare(b.date));if(p.notes[0])p.notes[0]={...p.notes[0],title:'Valoración inicial',text:'Antecedentes, exploración y plan terapéutico.'}});
 return{cfg,pros:{s:'Silvia Navarro',c:'Colaborador'},patients,appts,
  wait:[{id:uid(),pid:'p3',svc:'musc',when:'Viernes por la mañana'},{id:uid(),pid:'p6',svc:'dep',when:'Tardes, cualquier día'}],
  blocks:[...fest.map(d=>({id:uid(),from:d,to:d,pro:'all',reason:'Festivo'})),{id:uid(),from:ymd(addD(today,24)),to:ymd(addD(today,28)),pro:'s',reason:'Vacaciones'}],
  auto:{conf:true,rem:true,wait:true},blog:[
  {id:'b1',slug:'ciatica-cuando-acudir-al-fisioterapeuta',pub:true,date:ymd(addD(today,-6)),title:'Ciática: qué es y cuándo acudir al fisioterapeuta',excerpt:'Por qué duele la pierna si el problema está en la espalda, y qué puedes hacer desde el primer día.',body:'La ciática es el dolor que sigue el recorrido del nervio ciático, desde la zona lumbar o el glúteo hacia la pierna. Muchas personas se sorprenden de que les duela la pierna cuando el origen está en la espalda.\n\n## ¿Por qué aparece?\n\nLo más habitual es que el nervio se irrite por una protrusión o hernia discal, aunque también puede influir la musculatura profunda del glúteo. Cada caso es diferente.\n\n## Qué puedes hacer\n\nMantenerte activo dentro de lo que el dolor permita suele ayudar más que el reposo absoluto. Evita estar mucho tiempo en la misma postura y alterna sentado, de pie y caminando.\n\n## Cuándo pedir cita\n\nSi el dolor dura más de unos días, te despierta por la noche o te impide hacer vida normal, una valoración te ayudará a saber qué está pasando y cómo tratarlo. Si notas pérdida de fuerza importante o cambios al orinar, acude a urgencias.'},
  {id:'b2',slug:'cuidar-la-espalda-si-trabajas-sentado',pub:true,date:ymd(addD(today,-15)),title:'5 hábitos para cuidar tu espalda si trabajas sentado',excerpt:'Pequeños cambios en tu jornada que marcan la diferencia en la zona lumbar y el cuello.',body:'Pasar muchas horas sentado no es malo por sí mismo, lo que cansa a la espalda es estar mucho tiempo sin moverse.\n\n## 1. Levántate cada 30-45 minutos\n\nUn paseo corto, ir a por agua o hacer una llamada de pie ya ayuda.\n\n## 2. Pantalla a la altura de los ojos\n\nAsí evitas adelantar la cabeza y cargar el cuello.\n\n## 3. Apoya bien los pies\n\nPies apoyados en el suelo o en un reposapiés, y la espalda apoyada en el respaldo.\n\n## 4. Muévete al final del día\n\nCaminar, nadar o hacer ejercicio de fuerza compensa las horas de silla.\n\n## 5. No esperes a que duela mucho\n\nSi las molestias se repiten, consúltalo: es más fácil corregirlas al principio.'},
  {id:'b3',slug:'drenaje-linfatico-para-que-sirve',pub:true,date:ymd(addD(today,-27)),title:'Drenaje linfático manual: para qué sirve y para quién es',excerpt:'Una técnica suave que ayuda con la retención de líquidos y las piernas cansadas.',body:'El drenaje linfático manual es una técnica de masaje muy suave y rítmica que estimula el sistema linfático para favorecer la eliminación de líquidos.\n\n## ¿Para quién está indicado?\n\nPara personas con retención de líquidos o sensación de piernas pesadas, y también tras algunas cirugías o en casos de linfedema, en estos casos siempre con indicación médica.\n\n## ¿Cuándo no se recomienda?\n\nNo está indicado si hay una infección aguda, una trombosis o problemas cardiacos sin controlar. Ante la duda, consúltalo con tu médico.\n\n## ¿Cómo es una sesión?\n\nEs una sesión relajante, sin dolor. Al terminar te daremos pautas de movimiento e hidratación para mantener el efecto.'}
 ],msgs:[],photos:{},gcal:{on:false,email:'',ev:[]},
  log:[{ts:Date.now()-3600e3*20,who:'s',act:'Inició sesión'},{ts:Date.now()-3600e3*19,who:'s',act:'Consultó la ficha de María García'},{ts:Date.now()-3600e3*5,who:'c',act:'Añadió nota clínica a Luis Pérez'}]};
}
let S;try{S=JSON.parse(localStorage.getItem(K))}catch(e){}
if(!S&&window.claude?.hot?.data?.S)S=window.claude.hot.data.S;
if(!S)S=seed();
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
window.claude?.hot?.snapshot?.(()=>({S}));
const slotsOf=ds=>slotsWith(S.cfg,ds);
const pat=id=>S.patients.find(p=>p.id===id);
const live=a=>a.status!=='cancelada';
const blocked=(ds,pro)=>S.blocks.some(b=>(b.pro===pro||b.pro==='all')&&ds>=b.from&&ds<=b.to);
const closed=ds=>!slotsOf(ds).length||(blocked(ds,'s')&&blocked(ds,'c'));
const freePro=(ds,t,skip)=>['s','c'].find(p=>!blocked(ds,p)&&!S.appts.some(a=>a!==skip&&live(a)&&a.date===ds&&a.time===t&&a.pro===p));
const pastSlot=(ds,t)=>{const d=parse(ds);d.setHours(0,toMin(t));return d<new Date()};
const log=act=>{S.log.unshift({ts:Date.now(),who:U,act});S.log=S.log.slice(0,300)};
const msg=(ch,to,text,btn)=>{S.msgs.unshift({id:uid(),ts:Date.now(),ch,to,text,btn});S.msgs=S.msgs.slice(0,100)};
const gsync=(a,kind)=>{if(!S.gcal.on)return;const p=pat(a.pid);S.gcal.ev.unshift({ts:Date.now(),kind,text:`${p?p.name:''} · ${fS(a.date)} ${a.time}`});S.gcal.ev=S.gcal.ev.slice(0,40)};
const T_CONF=(p,a)=>`Asunto: Tu cita de fisioterapia está reservada\n\nHola, ${first(p.name)}. Tu cita está reservada para el ${fL(a.date)} a las ${a.time} h.\nDos días antes te enviaremos un recordatorio para que la confirmes. Puedes consultarla o pedir cambios desde el enlace seguro de este correo.`;
const T_REMM=(p,a)=>`Asunto: Recordatorio: tu cita es el ${fL(a.date)}\n\nHola, ${first(p.name)}. Te recordamos tu cita de fisioterapia el ${fL(a.date)} a las ${a.time} h.\nConfirma tu asistencia o cámbiala desde el enlace seguro de este correo.`;
const T_REM=(p,a)=>`Hola, ${first(p.name)}. Te recordamos tu cita de fisioterapia el ${fL(a.date)} a las ${a.time} h.\nPor favor, confirma tu asistencia.`;
const remind=a=>{const p=pat(a.pid);if(!p)return;if(p.wa!==false)msg('wa',p.name,T_REM(p,a),'CONFIRMAR CITA · CAMBIAR O CANCELAR');if(p.email)msg('email',p.name,T_REMM(p,a),'CONFIRMAR CITA');a.rem=Date.now()};
// Simula la tarea programada: recordatorio automático a las citas de los próximos 2 días
const autoRemind=()=>{if(!S.auto.rem)return 0;const lim=ymd(addD(today,2));let n=0;S.appts.forEach(a=>{if(live(a)&&a.status==='reservada'&&!a.rem&&a.date>=T&&a.date<=lim&&!pastSlot(a.date,a.time)){remind(a);n++}});if(n)save();return n};
const T_WAIT=(p,a)=>`Hola, ${first(p.name)}. Ha quedado libre una cita que encaja con tu disponibilidad: ${fL(a.date)} a las ${a.time} h.\nPuedes reservarla mientras siga disponible.`;
function hoursText(){const g=[];ORD.forEach(d=>{const w=S.cfg.week[d];if(!w.on)return;const k=w.r.filter(x=>x[0]&&x[1]).map(([a,b])=>`${a}–${b}`).join(' y ');const l=g[g.length-1];if(l&&l.k===k&&ORD.indexOf(l.e)+1===ORD.indexOf(d))l.e=d;else g.push({s:d,e:d,k})});return g.map(x=>`${DC[x.s]}${x.s!==x.e?'–'+DC[x.e]:''} · ${x.k}`).join('<br>')||'Consultar'}

// ---------- Fotos ----------
// Fotos por defecto (se pueden sustituir desde el panel → Fotos de la web)
const DEFPH={ciat:'img/tratamientos/ciatica.jpg',lumb:'img/tratamientos/lumbalgia.jpg',musc:'img/tratamientos/problemas-musculares.jpg',dep:'img/tratamientos/lesiones-deportivas.jpg',dren:'img/tratamientos/drenaje-linfatico.jpg','blog-b1':'img/tratamientos/ciatica.jpg','blog-b2':'img/tratamientos/lumbalgia.jpg','blog-b3':'img/tratamientos/drenaje-linfatico.jpg'};
function paintPhotos(){document.querySelectorAll('[data-photo]').forEach(el=>{const k=el.dataset.photo,src=S.photos[k]||DEFPH[k];el.querySelectorAll(':scope>img,:scope>.art,:scope>.tag').forEach(n=>n.remove());el.insertAdjacentHTML('afterbegin',src?`<img alt="" src="${esc(src)}">`:(ART[k]||ART[k.split('-')[0]]||(k.startsWith('blog-')?ART.blog:'')||'')+(el.closest('#pub')&&k!=='hero'?'<span class="tag">Foto pendiente</span>':''))})}

// ---------- Web pública ----------
const svcBySlug=s=>SERV.find(x=>x.slug===s);
const posts=()=>S.blog.filter(b=>b.pub).sort((a,b)=>b.date.localeCompare(a.date));
const postBySlug=s=>S.blog.find(b=>b.slug===s&&b.pub);
const fD=s=>{const d=parse(s);return `${d.getDate()} ${MES[d.getMonth()].slice(0,3)} ${d.getFullYear()}`};
const paras=t=>String(t||'').split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean).map(x=>x.startsWith('## ')?`<h2>${esc(x.slice(3))}</h2>`:`<p>${esc(x).replace(/\n/g,'<br>')}</p>`).join('');
const bcard=b=>`<a class="bc" href="#${esc(b.slug)}"><div class="ph" data-photo="blog-${esc(b.id)}"></div><div class="tx"><time>${fD(b.date)}</time><h3>${esc(b.title)}</h3><p>${esc(b.excerpt)}</p><div class="ft">Leer artículo →</div></div></a>`;
function renderPubStatic(){
 $('icons').innerHTML=SERV.map(s=>`<a href="#${s.slug}">${ICON(s.ic)}${s.name}</a>`).join('')+`<a href="#reservar">${ICON('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>')}Reservar cita</a>`;
 $('trs').innerHTML=SERV.map(s=>`<a class="tc" href="#${s.slug}"><div class="ph" data-photo="${s.id}"></div><div class="tx"><h3>${s.name}</h3><p>${s.txt}</p><div class="ft">Ver tratamiento <span aria-hidden="true">→</span></div></div></a>`).join('');
 $('ftr').innerHTML=SERV.map(s=>`<li><a href="#${s.slug}">${s.name}</a></li>`).join('');
 $('hrs').innerHTML=hoursText();
 const ps=posts();
 $('bhome').innerHTML=ps.slice(0,3).map(bcard).join('')||'<p class="tiny">Pronto publicaremos los primeros artículos.</p>';
 $('fblog').innerHTML=ps.slice(0,2).map(b=>`<a href="#${esc(b.slug)}"><div class="ph" data-photo="blog-${esc(b.id)}"></div><span>${esc(b.title)}<small>${fD(b.date)}</small></span></a>`).join('');
}
function renderTreat(s){
 const others=SERV.filter(x=>x!==s);
 $('tpage').innerHTML=`<div class="w"><p class="crumb"><a href="#inicio">Inicio</a> › <a href="#tratamientos">Tratamientos</a> › ${s.name}</p>
 <div class="thero"><div><h1>${s.title}</h1><p class="lead">${s.lead}</p><div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="#reservar" data-act="pick" data-s="${s.id}">${ICON('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>')}Reservar cita</a><button type="button" class="btn g" data-act="goto" data-id="como-${s.slug}">Cómo lo tratamos</button></div></div><div class="ph" data-photo="${s.id}"></div></div>
 <div class="tbody"><div>
  <h2>¿Qué es?</h2>${s.que.map(x=>`<p>${x}</p>`).join('')}
  <h2>Síntomas habituales</h2><ul class="sx">${s.sx.map(x=>`<li>${x}</li>`).join('')}</ul>
  ${s.alert?`<div class="alert"><b>Importante.</b> ${s.alert}</div>`:''}
  <h2 id="como-${s.slug}">Cómo lo tratamos</h2><div class="st">${s.steps.map(([t,d])=>`<div><span><b>${t}</b><p>${d}</p></span></div>`).join('')}</div>
  ${S.photos[s.id+'-2']||S.photos[s.id+'-3']?`<div class="gal">${[2,3].filter(n=>S.photos[s.id+'-'+n]).map(n=>`<div class="ph" data-photo="${s.id}-${n}"></div>`).join('')}</div>`:''}
  <h2>Preguntas frecuentes</h2>${s.faq.map(([q,a])=>`<details class="fq"><summary>${q}</summary><p>${a}</p></details>`).join('')}
  <p class="note">Información orientativa. En la primera visita valoramos tu caso concreto. Texto de ejemplo pendiente de revisión por Silvia.</p>
 </div>
 <aside class="side"><h3>Reserva tu cita</h3><p>Elige día y hora en el calendario y recibe la confirmación por email al momento.</p><a class="btn wh" href="#reservar" data-act="pick" data-s="${s.id}">Reservar ${s.name.toLowerCase()}</a>
  <div class="more"><h4 style="color:#9fb0c0">Otros tratamientos</h4><ul>${others.map(o=>`<li><a href="#${o.slug}">${o.name} →</a></li>`).join('')}</ul></div></aside>
 </div></div>`;
}
function renderBlogList(){
 $('bpage').innerHTML=`<div class="w"><p class="crumb"><a href="#inicio">Inicio</a> › Blog</p><div class="sh" style="margin-top:18px"><div><h1 style="font-size:clamp(34px,4.6vw,52px)">Blog</h1><p>Consejos de fisioterapia para cuidarte entre sesión y sesión.</p></div></div><div class="bcards" style="padding-bottom:72px">${posts().map(bcard).join('')||'<p class="tiny">Todavía no hay artículos.</p>'}</div></div>`;
}
function renderPost(b){
 const more=posts().filter(x=>x!==b).slice(0,2);
 $('bpage').innerHTML=`<div class="w"><article class="art2"><p class="crumb" style="padding-top:16px"><a href="#inicio">Inicio</a> › <a href="#blog">Blog</a></p><time class="tiny">${fD(b.date)}</time><h1>${esc(b.title)}</h1><p style="color:var(--mute)">${esc(b.excerpt)}</p><div class="ph" data-photo="blog-${esc(b.id)}"></div>${paras(b.body)}
 <div class="side" style="position:static;margin-top:34px"><h3>¿Te identificas con esto?</h3><p>Reserva una valoración y vemos tu caso.</p><a class="btn wh" href="#reservar">Reservar cita</a></div>
 ${more.length?`<h2>Más artículos</h2><div class="bcards">${more.map(bcard).join('')}</div>`:''}</article></div>`;
}
const bk={svc:'',date:'',time:'',done:null,wait:false,mon:''};
const slotsFor=ds=>slotsOf(ds).map(t=>({t,ok:!pastSlot(ds,t)&&!!freePro(ds,t)}));
const hasFree=ds=>ds>=T&&!closed(ds)&&slotsFor(ds).some(s=>s.ok);
const MAXM=3;
function firstFree(){for(let i=0;i<92;i++){const ds=ymd(addD(today,i));if(hasFree(ds))return ds}return''}
function calHTML(){
 const base=new Date(today.getFullYear(),today.getMonth(),1);
 if(!bk.mon)bk.mon=ymd(bk.date?new Date(parse(bk.date).getFullYear(),parse(bk.date).getMonth(),1):base);
 const m=parse(bk.mon),off=(m.getDay()+6)%7,nd=new Date(m.getFullYear(),m.getMonth()+1,0).getDate();
 const idx=(m.getFullYear()-base.getFullYear())*12+m.getMonth()-base.getMonth();
 let cells='';for(let i=0;i<off;i++)cells+='<span></span>';
 for(let d=1;d<=nd;d++){const ds=ymd(new Date(m.getFullYear(),m.getMonth(),d)),av=hasFree(ds);
  cells+=`<button type="button" class="d ${av?'av':''} ${bk.date===ds?'sel':''} ${ds===T?'td':''}" ${av?`data-act="day" data-d="${ds}"`:'disabled'} aria-label="${esc(fL(ds))}${av?'':' sin huecos'}" aria-pressed="${bk.date===ds}">${d}</button>`}
 return `<div class="cal"><div class="ch"><button type="button" data-act="mon" data-n="-1" ${idx<=0?'disabled':''} aria-label="Mes anterior">‹</button><b>${MES[m.getMonth()]} ${m.getFullYear()}</b><button type="button" data-act="mon" data-n="1" ${idx>=MAXM-1?'disabled':''} aria-label="Mes siguiente">›</button></div>
 <div class="gd">${['L','M','X','J','V','S','D'].map(x=>`<span class="wd">${x}</span>`).join('')}${cells}</div><div class="lg3"><span><i></i>Días con citas libres</span><span>Toca un día para ver las horas</span></div></div>`;
}
function renderBk(){
 const f=$('bkf');
 if(bk.done){const{p,a,linked}=bk.done;f.innerHTML=`<div class="ok"><div class="ci"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12l5 5 9-10"/></svg></div><h3>${bk.wait?'Estás en la lista de espera':'Cita reservada'}</h3><p class="tiny" style="margin-top:6px">${bk.wait?`Te avisaremos cuando se libere un hueco de ${esc(svcName(a.svc))}.`:`${esc(svcName(a.svc))} · ${esc(fL(a.date))} · ${a.time} h`}</p>${bk.wait?'':`<div class="mail"><div class="tiny">Email que recibe el paciente</div>${esc(T_CONF(p,a)).replace(/\n/g,'<br>')}</div><p class="tiny" style="margin-top:10px">Dos días antes te llegará un recordatorio por ${p.wa===false?'email':'WhatsApp y email'} para confirmarla.</p>`}<p class="tiny" style="margin-top:6px">${linked?'Ya tenías ficha: la cita se ha añadido a tu historial.':'Se ha creado tu ficha de paciente automáticamente.'}</p><button type="button" class="btn g" style="margin-top:18px" data-act="bkreset">Hacer otra reserva</button></div>`;return}
 if(!bk.date||bk.date<T||closed(bk.date)){bk.date=firstFree();bk.mon=''}
 const sl=bk.date?slotsFor(bk.date).filter(s=>s.ok):[];
 f.innerHTML=`<h3>Reserva tu cita</h3><p class="tiny">Confirmación por email al momento</p>
 <div class="k">1. Tratamiento</div><div class="chips">${SERV.map(s=>`<button type="button" class="chip" aria-pressed="${bk.svc===s.id}" data-act="svc" data-s="${s.id}">${s.name}</button>`).join('')}</div>
 <div class="k">2. Día</div>${calHTML()}
 <div class="k">3. Hora${bk.date?` · ${esc(fL(bk.date))}`:''}</div>${sl.length?`<div class="chips tm">${sl.map(s=>`<button type="button" class="chip" aria-pressed="${bk.time===s.t}" data-act="time" data-t="${s.t}">${s.t}</button>`).join('')}</div>`:'<p class="tiny">No quedan horas libres ese día. Elige otro o apúntate a la lista de espera.</p>'}
 <div class="k">4. Tus datos</div>
 <div class="g2"><div><label for="b_n">Nombre y apellidos</label><input id="b_n" autocomplete="name" required></div><div><label for="b_t">Móvil</label><input id="b_t" type="tel" autocomplete="tel" inputmode="tel" required></div>
 <div><label for="b_e">Email</label><input id="b_e" type="email" autocomplete="email" required></div><div><label for="b_b">Fecha de nacimiento</label><input id="b_b" type="date" required></div></div>
 <label class="ck"><input type="checkbox" id="b_wa" checked>Quiero recibir el recordatorio de mi cita también por WhatsApp.</label>
 <p class="tiny" id="b_err" style="color:var(--warn);margin-top:12px" hidden></p>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px"><button class="btn" type="submit" style="flex:1 1 200px">Confirmar reserva</button><button class="btn g" type="button" data-act="bkwait">Lista de espera</button></div>
 <p class="tiny" style="margin-top:14px">Tus datos solo se usan para gestionar la cita. Los avisos no incluyen información clínica.</p>`;
 restore();
}
const fields=['b_n','b_t','b_e','b_b'];const draft={};
const restore=()=>fields.forEach(i=>{if($(i)&&draft[i])$(i).value=draft[i]});
document.addEventListener('input',e=>{if(fields.includes(e.target.id))draft[e.target.id]=e.target.value});
function readBk(needTime){
 const v=Object.fromEntries(fields.map(i=>[i,($(i).value||'').trim()]));let er='';
 if(!bk.svc)er='Elige un tratamiento.';else if(needTime&&!bk.time)er='Elige día y hora.';else if(!v.b_n||normTel(v.b_t).length<9||!/\S+@\S+\.\S+/.test(v.b_e)||!v.b_b)er='Completa nombre, móvil, email y fecha de nacimiento.';
 if(er){$('b_err').textContent=er;$('b_err').hidden=false;return null}
 // Vincula a ficha existente: mismo móvil + misma fecha de nacimiento
 let p=S.patients.find(x=>normTel(x.phone)===normTel(v.b_t)&&x.birth===v.b_b),linked=!!p;
 if(!p){p={id:'p'+uid(),name:v.b_n,birth:v.b_b,phone:v.b_t,email:v.b_e,notes:[],docs:[]};S.patients.push(p)}
 p.wa=$('b_wa').checked;
 return{p,linked};
}
$('bkf').addEventListener('submit',e=>{e.preventDefault();const r=readBk(true);if(!r)return;
 const pr=freePro(bk.date,bk.time);if(!pr){$('b_err').textContent='Ese hueco acaba de ocuparse. Elige otra hora.';$('b_err').hidden=false;return}
 const a={id:uid(),pid:r.p.id,date:bk.date,time:bk.time,svc:bk.svc,pro:pr,status:'reservada',web:true};S.appts.push(a);
 if(S.auto.conf)msg('email',r.p.name,T_CONF(r.p,a));gsync(a,'Creada');
 bk.done={...r,a};bk.wait=false;fields.forEach(i=>delete draft[i]);save();renderBk();});

// ---------- Panel ----------
const W0=(today.getDay()===0||today.getDay()===6)?1:0;
let U=null,tab='agenda',wk=W0,fPro='all',sel=null,q='',hEdit=null;
const TABS=[['agenda','Agenda'],['pacientes','Pacientes'],['horario','Horario y vacaciones'],['espera','Lista de espera'],['mensajes','Mensajes'],['google','Google Calendar'],['blog','Blog'],['web','Fotos de la web'],['ajustes','Ajustes'],['registro','Registro de accesos']];
const can=t=>U==='s'||['agenda','pacientes'].includes(t);
function renderPanel(){
 $('login').hidden=!!U;$('app').hidden=!U;if(!U)return;
 if(U==='s')autoRemind();
 $('who').textContent=S.pros[U]+(U==='s'?' · Administradora':' · Profesional');
 $('tabs').innerHTML=TABS.filter(([k])=>can(k)).map(([k,l])=>`<button data-act="tab" data-t="${k}" aria-current="${tab===k}">${l}</button>`).join('');
 ({agenda:vAgenda,pacientes:vPac,horario:vHor,blog:vBlog,espera:vWait,mensajes:vMsg,google:vG,web:vWeb,ajustes:vAj,registro:vLog})[tab]();
}
const myAppts=()=>S.appts.filter(a=>U==='s'||a.pro===U);
function vAgenda(){
 const m=addD(monday(today),wk*7);
 const all=ORD.map(d=>ymd(addD(m,(d+6)%7)));
 const ds=all.filter(d=>slotsOf(d).length||S.appts.some(a=>a.date===d&&live(a)));
 const rows=[...new Set(ds.flatMap(d=>[...slotsOf(d),...S.appts.filter(a=>a.date===d&&live(a)).map(a=>a.time)]))].sort();
 const tod=myAppts().filter(a=>a.date===T&&live(a));
 const pend=myAppts().filter(a=>a.status==='reservada'&&a.date>=T);
 const visible=a=>live(a)&&(fPro==='all'||a.pro===fPro);
 $('view').innerHTML=`<div class="ttl"><h2>Agenda</h2><div class="sp">
  ${U==='s'?`<select id="fpro" style="width:auto;min-height:40px" aria-label="Profesional"><option value="all">Todos</option><option value="s" ${fPro==='s'?'selected':''}>${esc(S.pros.s)}</option><option value="c" ${fPro==='c'?'selected':''}>${esc(S.pros.c)}</option></select>`:''}
  <button class="btn q s" data-act="wk" data-n="-1" aria-label="Semana anterior">‹</button><button class="btn q s" data-act="wk" data-n="0">Actual</button><button class="btn q s" data-act="wk" data-n="1" aria-label="Semana siguiente">›</button></div></div>
 <div class="kp"><div><b>${tod.length}</b><span>citas hoy</span></div><div><b>${pend.length}</b><span>sin confirmar</span></div><div><b>${S.wait.length}</b><span>en lista de espera</span></div><div><b>${S.patients.length}</b><span>pacientes</span></div></div>
 <p class="demo">Semana del ${parse(all[0]).getDate()} de ${MES[parse(all[0]).getMonth()]} al ${parse(all[6]).getDate()} de ${MES[parse(all[6]).getMonth()]} · citas de ${S.cfg.dur} min · datos de ejemplo</p>
 ${ds.length?`<div class="wk"><div class="grid" style="grid-template-columns:56px repeat(${ds.length},minmax(118px,1fr));min-width:${56+ds.length*124}px"><div></div>${ds.map(d=>`<div class="h ${d===T?'t':''}">${DC[parse(d).getDay()]} ${parse(d).getDate()}${closed(d)?' · cerrado':''}</div>`).join('')}
 ${rows.map(t=>`<div class="tm">${t}</div>`+ds.map(d=>{
   const as=S.appts.filter(a=>a.date===d&&a.time===t&&live(a));
   const off=!slotsOf(d).includes(t)||(blocked(d,'s')&&blocked(d,'c'));
   const mine=as.filter(a=>U==='s'?visible(a):a.pro===U);
   const others=U==='s'?0:as.length-mine.length;
   return `<div class="cell ${off?'off':''}" ${off?'':`data-act="new" data-d="${d}" data-t="${t}"`}>${mine.map(a=>{const p=pat(a.pid);return`<button class="ap ${a.pro} ${a.status==='reservada'?'res':''} ${a.status==='realizada'?'done':''}" data-act="ap" data-id="${a.id}"><b>${esc(p?p.name:'—')}</b><span>${esc(svcName(a.svc))}</span></button>`}).join('')}${others?'<div class="ap busy">Ocupado</div>':''}</div>`}).join('')).join('')}
 </div></div>`:'<div class="box">No hay días de consulta esta semana.</div>'}
 <div class="lg"><span><i style="background:var(--acs)"></i>${esc(S.pros.s)}</span><span><i style="background:light-dark(#f1f1f1,#222)"></i>${esc(S.pros.c)}</span><span><i style="box-shadow:inset 3px 0 0 #e0a100;background:var(--alt)"></i>Pendiente de confirmar</span><span>Rayado: fuera de horario o cerrado</span>${U==='s'?'<span>Toca un hueco libre para crear una cita</span>':''}</div>`;
 const fp=$('fpro');if(fp)fp.onchange=()=>{fPro=fp.value;renderPanel()};
}
const visPats=()=>U==='s'?S.patients:S.patients.filter(p=>S.appts.some(a=>a.pid===p.id&&a.pro===U));
function vPac(){
 const ps=visPats().filter(p=>(p.name+p.phone).toLowerCase().includes(q.toLowerCase())).sort((a,b)=>a.name.localeCompare(b.name));
 if(!sel||!ps.find(p=>p.id===sel))sel=null;
 const p=sel&&pat(sel);
 $('view').innerHTML=`<div class="ttl"><h2>Pacientes</h2><div class="sp">${U==='s'?'<button class="btn s" data-act="newpat">Nuevo paciente</button>':''}</div></div>
 <div class="pt"><div class="box"><input id="q" type="search" placeholder="Buscar por nombre o móvil" value="${esc(q)}" aria-label="Buscar paciente"><div class="pl">${ps.map(x=>`<button data-act="sel" data-id="${x.id}" aria-current="${x.id===sel}"><span>${esc(x.name)}</span><small>${age(x.birth)} años</small></button>`).join('')||'<p class="tiny" style="padding:12px">Sin resultados</p>'}</div></div>
 <div>${p?ficha(p):'<div class="box" style="text-align:center;padding:60px 20px"><h3>Elige un paciente</h3><p class="tiny" style="margin-top:6px">Verás su historia clínica, citas y documentos.</p></div>'}</div></div>`;
 const qi=$('q');qi.oninput=()=>{q=qi.value;const pos=qi.selectionStart;vPac();const n=$('q');n.focus();n.setSelectionRange(pos,pos)};
 const nf=$('nf');if(nf)nf.onsubmit=e=>{e.preventDefault();const t=$('n_x').value.trim();if(!t)return;
  const files=[...($('n_f').files||[])].map(f=>({name:f.name,size:f.size}));
  p.notes.push({id:uid(),date:$('n_d').value||T,title:$('n_t').value,text:t,by:U,files});p.notes.sort((a,b)=>a.date.localeCompare(b.date));
  log(`Añadió nota clínica a ${p.name}`);save();vPac()};
}
function ficha(p){
 const as=S.appts.filter(a=>a.pid===p.id).sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time));
 const next=as.filter(a=>live(a)&&a.status!=='realizada'&&a.date>=T).pop();
 const done=as.filter(a=>a.status==='realizada').length;
 return `<div class="fh"><h3>${esc(p.name)}</h3><p>${age(p.birth)} años · ${done} sesiones · Próxima cita: ${next?fS(next.date).slice(0,5)+' '+next.time:'sin cita'}</p><p>${esc(p.phone)} · ${esc(p.email)} · Nacimiento ${p.birth?fS(p.birth):''} · WhatsApp ${p.wa===false?'no autorizado':'autorizado'}</p></div>
 <div class="two"><div class="box"><h3 style="margin-bottom:14px">Historia clínica</h3><div class="tl">${p.notes.slice().reverse().map(n=>`<div class="n"><div class="d">${fS(n.date)}</div><b>${esc(n.title)}</b><p>${esc(n.text)}</p>${(n.files||[]).map(f=>`<div class="tiny">Adjunto: ${esc(f.name)}</div>`).join('')}<div class="tiny">${esc(S.pros[n.by]||'')}</div></div>`).join('')||'<p class="tiny">Sin notas todavía.</p>'}</div></div>
 <div style="display:grid;gap:16px"><form class="box" id="nf"><h3>Añadir nota</h3>
  <div class="g2"><div><label for="n_d">Fecha</label><input id="n_d" type="date" value="${T}"></div><div><label for="n_t">Tipo</label><select id="n_t"><option>Sesión de fisioterapia</option><option>Sesión de seguimiento</option><option>Valoración inicial</option><option>Alta</option></select></div></div>
  <label for="n_x">Tratamiento y evolución</label><textarea id="n_x" placeholder="Exploración, técnicas aplicadas, evolución, pautas…"></textarea>
  <label for="n_f">Documentos (informes, pruebas)</label><input id="n_f" type="file" multiple>
  <button class="btn" style="margin-top:16px">Guardar nota</button><p class="tiny" style="margin-top:8px">Cada nota queda fechada y registrada con su autor.</p></form>
 <div class="box"><h3 style="margin-bottom:6px">Citas</h3>${as.slice(0,8).map(a=>`<div class="row"><span>${fS(a.date)} · ${a.time}<br><small class="tiny">${esc(svcName(a.svc))} · ${esc(S.pros[a.pro])}</small></span>${pill(a.status)}</div>`).join('')||'<p class="tiny">Sin citas</p>'}</div></div></div>`;
}
const pill=s=>`<span class="pill ${s==='confirmada'||s==='realizada'?'ok':s==='reservada'?'w':'x'}">${{reservada:'Sin confirmar',confirmada:'Confirmada',realizada:'Realizada',cancelada:'Cancelada'}[s]}</span>`;

// Horario y vacaciones
function vHor(){
 if(!hEdit)hEdit=JSON.parse(JSON.stringify(S.cfg));
 const c=hEdit;
 const rg=(d,i)=>{const r=c.week[d].r[i]||['',''];return`<input type="time" step="900" id="h_${d}_${i}_a" value="${r[0]}" aria-label="${DIAS[d]} tramo ${i+1} desde"><span>a</span><input type="time" step="900" id="h_${d}_${i}_b" value="${r[1]}" aria-label="${DIAS[d]} tramo ${i+1} hasta">`};
 const fut=S.blocks.filter(b=>b.to>=T).sort((a,b)=>a.from.localeCompare(b.from));
 $('view').innerHTML=`<div class="ttl"><h2>Horario y vacaciones</h2></div>
 <div class="two"><div class="box"><h3>Horario de citas</h3><p class="tiny" style="margin:6px 0 14px">Lo que pongas aquí es lo que ven los pacientes al reservar. Deja el segundo tramo vacío si ese día no hay tarde.</p>
  <div class="k" style="font-size:14px;font-weight:600;margin-bottom:8px">Duración de cada cita</div>
  <div class="seg">${[15,20,30,45,60].map(n=>`<button data-act="dur" data-n="${n}" aria-pressed="${c.dur===n}">${n} min</button>`).join('')}</div>
  <div class="hrs" style="margin-top:16px">${ORD.map(d=>`<div class="hd ${c.week[d].on?'':'off'}"><b>${DIAS[d][0].toUpperCase()+DIAS[d].slice(1)}</b><input type="checkbox" class="tg" data-act="dayon" data-d="${d}" ${c.week[d].on?'checked':''} aria-label="Abrir ${DIAS[d]}"><div class="rg">${rg(d,0)}<span style="width:8px"></span>${rg(d,1)}</div></div>`).join('')}</div>
  <p class="tiny" id="h_msg" style="margin-top:10px"></p>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn" data-act="hsave">Guardar horario</button><button class="btn q" data-act="hreset">Deshacer cambios</button></div>
  <p class="tiny" style="margin-top:12px">Las citas ya dadas se mantienen aunque cambies el horario.</p></div>
 <div style="display:grid;gap:16px"><form class="box" id="bf"><h3>Añadir vacaciones o cierre</h3><p class="tiny" style="margin-top:6px">Esos días no se podrá reservar online.</p>
  <div class="g2"><div><label for="bl_f">Desde</label><input id="bl_f" type="date" required></div><div><label for="bl_t">Hasta</label><input id="bl_t" type="date" required></div></div>
  <div class="g2"><div><label for="bl_p">Quién</label><select id="bl_p"><option value="all">Todo el centro</option><option value="s">${esc(S.pros.s)}</option><option value="c">${esc(S.pros.c)}</option></select></div><div><label for="bl_r">Motivo</label><input id="bl_r" placeholder="Vacaciones, festivo, formación…"></div></div>
  <p class="tiny" id="bl_msg" style="margin-top:10px"></p><button class="btn" style="margin-top:12px">Añadir</button></form>
 <div class="box"><h3 style="margin-bottom:6px">Próximos cierres</h3>${fut.map(b=>{const n=S.appts.filter(a=>live(a)&&a.date>=b.from&&a.date<=b.to&&(b.pro==='all'||a.pro===b.pro)).length;return`<div class="row"><span>${fS(b.from)}${b.to!==b.from?' – '+fS(b.to):''}<br><small class="tiny">${esc(b.reason)} · ${b.pro==='all'?'Todo el centro':esc(S.pros[b.pro])}${n?` · <b style="color:var(--warn)">${n} cita${n>1?'s':''} que mover</b>`:''}</small></span><button class="btn q s" data-act="bdel" data-id="${b.id}">Quitar</button></div>`}).join('')||'<p class="tiny">Sin cierres previstos.</p>'}</div></div></div>`;
 $('bf').onsubmit=e=>{e.preventDefault();const f=$('bl_f').value,t=$('bl_t').value||f;if(!f||t<f){$('bl_msg').textContent='Revisa las fechas.';return}
  S.blocks.push({id:uid(),from:f,to:t,pro:$('bl_p').value,reason:$('bl_r').value.trim()||'Cierre'});log(`Añadió cierre ${fS(f)}–${fS(t)}`);save();vHor();renderPubStatic()};
}
function readH(){ORD.forEach(d=>{[0,1].forEach(i=>{const a=$(`h_${d}_${i}_a`)?.value||'',b=$(`h_${d}_${i}_b`)?.value||'';hEdit.week[d].r[i]=[a,b]});hEdit.week[d].r=hEdit.week[d].r.filter((x,i)=>i===0||x[0]||x[1])})}

function vWait(){
 $('view').innerHTML=`<div class="ttl"><h2>Lista de espera</h2></div>
 <div class="two"><div class="box">${S.wait.map(w=>{const p=pat(w.pid);return`<div class="row"><span><b>${esc(p?p.name:'')}</b><br><small class="tiny">${esc(svcName(w.svc))} · ${esc(w.when)}</small></span><span style="display:flex;gap:8px"><button class="btn s" data-act="offer" data-id="${w.id}">Ofrecer hueco</button><button class="btn q s" data-act="wdel" data-id="${w.id}">Quitar</button></span></div>`}).join('')||'<p class="tiny">Nadie en espera.</p>'}</div>
 <form class="box" id="wf"><h3>Añadir a la lista</h3><label for="w_p">Paciente</label><select id="w_p">${S.patients.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select>
 <label for="w_s">Tratamiento</label><select id="w_s">${SERV.map(s=>`<option value="${s.id}">${s.name}</option>`).join('')}</select>
 <label for="w_w">Disponibilidad</label><input id="w_w" placeholder="Ej.: martes y jueves por la tarde"><button class="btn" style="margin-top:16px">Añadir</button>
 <p class="tiny" style="margin-top:10px">Cuando se cancela una cita, el panel propone avisar a quien encaje.</p></form></div>`;
 $('wf').onsubmit=e=>{e.preventDefault();S.wait.push({id:uid(),pid:$('w_p').value,svc:$('w_s').value,when:$('w_w').value.trim()||'Cualquier hueco'});save();vWait()};
}
const nextFree=()=>{for(let i=0;i<45;i++){const ds=ymd(addD(today,i));for(const t of slotsOf(ds))if(!pastSlot(ds,t)&&freePro(ds,t))return{date:ds,time:t}}};
function bubble(m){return `<div style="margin-bottom:14px"><div class="tiny" style="margin-bottom:6px">${m.ch==='wa'?'WhatsApp':'Email'} · ${esc(m.to)} · ${fTs(m.ts)}</div><div class="wa" style="${m.ch==='email'?'background:var(--alt);border-radius:16px':''}">${esc(m.text)}${m.btn?`<span class="b">${esc(m.btn)}</span>`:''}</div></div>`}
function vMsg(){
 const lim=ymd(addD(today,2));
 const up=S.appts.filter(a=>a.status==='reservada'&&a.date>=T&&a.date<=lim).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
 const A=[['conf','Confirmación por email','Al reservar, el paciente recibe un email con enlace para gestionar su cita.'],['rem','Recordatorio 2 días antes','Por WhatsApp (a quien lo ha autorizado) y por email, con botón para confirmar, cambiar o cancelar. Se envía solo.'],['wait','Aviso de lista de espera','Al liberarse un hueco, se propone avisar a quien encaje.']];
 $('view').innerHTML=`<div class="ttl"><h2>Mensajes</h2></div>
 <div class="two"><div style="display:grid;gap:16px"><div class="box"><h3 style="margin-bottom:6px">Automatizaciones</h3>${A.map(([k,t,d])=>`<div class="sw"><span><b>${t}</b><br><small class="tiny">${d}</small></span><input type="checkbox" class="tg" id="au_${k}" data-act="auto" data-k="${k}" ${S.auto[k]?'checked':''} aria-label="${t}"></div>`).join('')}<p class="tiny" style="margin-top:10px">Los avisos nunca incluyen diagnósticos ni información clínica.</p></div>
 <div class="box"><h3 style="margin-bottom:6px">Citas de los próximos 2 días sin confirmar</h3>${up.map(a=>{const p=pat(a.pid);return`<div class="row"><span>${esc(p.name)}<br><small class="tiny">${esc(fL(a.date))} · ${a.time}${a.rem?' · recordatorio enviado '+fTs(a.rem):''}${p.wa===false?' · solo email':''}</small></span><span style="display:flex;gap:8px"><button class="btn s" data-act="rem" data-id="${a.id}">${a.rem?'Reenviar':'Enviar'}</button><button class="btn q s" data-act="conf" data-id="${a.id}">Marcar confirmada</button></span></div>`}).join('')||'<p class="tiny">No hay citas sin confirmar en las próximas 48 h.</p>'}</div></div>
 <div class="box"><h3 style="margin-bottom:14px">Enviados</h3>${S.msgs.map(bubble).join('')||'<p class="tiny">Aún no se ha enviado nada. Prueba a reservar desde la web o a enviar un recordatorio.</p>'}<p class="tiny">En el prototipo el envío es simulado.</p></div></div>`;
}
// Google Calendar
const icsEsc=s=>String(s).replace(/\\/g,'\\\\').replace(/([,;])/g,'\\$1').replace(/\n/g,'\\n');
function ics(){
 const st=new Date(),z=`${st.getUTCFullYear()}${pad(st.getUTCMonth()+1)}${pad(st.getUTCDate())}T${pad(st.getUTCHours())}${pad(st.getUTCMinutes())}00Z`;
 const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Silvia Navarro Fisioterapia//Citas//ES','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:Citas fisioterapia','X-WR-TIMEZONE:Europe/Madrid'];
 S.appts.filter(a=>live(a)&&a.date>=T).forEach(a=>{const p=pat(a.pid)||{};const d=a.date.replace(/-/g,''),e=toMin(a.time)+S.cfg.dur;
  L.push('BEGIN:VEVENT',`UID:${a.id}@silviafisio`,`DTSTAMP:${z}`,`DTSTART;TZID=Europe/Madrid:${d}T${a.time.replace(':','')}00`,`DTEND;TZID=Europe/Madrid:${d}T${pad(Math.floor(e/60))}${pad(e%60)}00`,`SUMMARY:${icsEsc((p.name||'')+' · '+svcName(a.svc))}`,`DESCRIPTION:${icsEsc('Profesional: '+S.pros[a.pro]+'\nMóvil: '+(p.phone||'')+'\nEstado: '+a.status)}`,`STATUS:${a.status==='reservada'?'TENTATIVE':'CONFIRMED'}`,'END:VEVENT')});
 L.push('END:VCALENDAR');return L.join('\r\n');
}
function vG(){
 const g=S.gcal,n=S.appts.filter(a=>live(a)&&a.date>=T).length;
 $('view').innerHTML=`<div class="ttl"><h2>Google Calendar</h2></div>
 <div class="two"><div style="display:grid;gap:16px"><div class="box"><div class="gc"><div class="lg2"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--ac)" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M8 14h3M8 17h6"/></svg></div><div><h3>${g.on?'Conectado':'Sincronizar con Google Calendar'}</h3><p class="tiny">${g.on?esc(g.email):'Cada cita que se crea, se mueve o se cancela aparece al momento en el calendario de Silvia.'}</p></div></div>
  ${g.on?`<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button class="btn q" data-act="gsyncall">Volver a sincronizar todo</button><button class="btn r" data-act="goff">Desconectar</button></div>`:`<label for="g_e">Cuenta de Google</label><input id="g_e" type="email" placeholder="silvia@gmail.com" value="${esc(g.email)}"><button class="btn" style="margin-top:14px" data-act="gon">Conectar con Google</button>`}
  <p class="tiny" style="margin-top:12px">Prototipo: la conexión es simulada. En la versión real se autoriza con la cuenta de Google de Silvia y las citas se escriben en un calendario propio, «Citas fisioterapia», con nombre del paciente y tratamiento, sin datos clínicos.</p></div>
 <div class="box"><h3>Exportar ahora</h3><p class="tiny" style="margin:6px 0 14px">Descarga las ${n} citas próximas en un archivo .ics e impórtalo en Google Calendar (Configuración → Importar y exportar).</p><button class="btn g" data-act="icsdl">Descargar citas (.ics)</button><p class="tiny" id="ics_msg" style="margin-top:10px"></p></div></div>
 <div class="box"><h3 style="margin-bottom:10px">Actividad de sincronización</h3>${g.ev.map(e=>`<div class="ev"><span class="tiny">${fTs(e.ts)}</span><span><b>${esc(e.kind)}</b> · ${esc(e.text)}</span></div>`).join('')||'<p class="tiny">Conecta la cuenta y prueba a crear, mover o cancelar una cita.</p>'}</div></div>`;
}
let bEd=null;
function vBlog(){
 const list=S.blog.slice().sort((a,b)=>b.date.localeCompare(a.date));
 const e=bEd&&(bEd==='new'?{id:'',title:'',excerpt:'',body:'',date:T,pub:true}:S.blog.find(x=>x.id===bEd));
 $('view').innerHTML=`<div class="ttl"><h2>Blog</h2><div class="sp"><button class="btn s" data-act="bnew">Nuevo artículo</button></div></div>
 <div class="two"><div class="box">${list.map(b=>`<div class="row"><span><b>${esc(b.title)}</b><br><small class="tiny">${fS(b.date)} · ${b.pub?'Publicado':'Borrador'}</small></span><span style="display:flex;gap:8px"><button class="btn q s" data-act="bedit" data-id="${b.id}">Editar</button>${b.pub?`<a class="btn q s" href="#${esc(b.slug)}">Ver</a>`:''}</span></div>`).join('')||'<p class="tiny">Sin artículos.</p>'}</div>
 ${e?`<form class="box" id="bfm"><h3>${e.id?'Editar artículo':'Nuevo artículo'}</h3>
  <label for="bt_t">Título</label><input id="bt_t" value="${esc(e.title)}" required>
  <div class="g2"><div><label for="bt_d">Fecha</label><input id="bt_d" type="date" value="${e.date}"></div><div><label for="bt_p">Estado</label><select id="bt_p"><option value="1" ${e.pub?'selected':''}>Publicado</option><option value="0" ${e.pub?'':'selected'}>Borrador</option></select></div></div>
  <label for="bt_x">Resumen (sale en la tarjeta)</label><textarea id="bt_x" style="min-height:70px">${esc(e.excerpt)}</textarea>
  <label for="bt_b">Texto</label><textarea id="bt_b" style="min-height:260px">${esc(e.body)}</textarea><p class="tiny">Separa párrafos con una línea en blanco. Para un subtítulo, empieza la línea con «## ».</p>
  <label for="bt_i">Imagen</label>${e.id?`<div class="ph" data-photo="blog-${esc(e.id)}" style="aspect-ratio:16/9;border-radius:12px;margin-bottom:8px"></div>`:''}<input id="bt_i" type="file" accept="image/*">
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button class="btn">Guardar</button><button class="btn q" type="button" data-act="bcancel">Cerrar</button>${e.id?`<button class="btn r" type="button" data-act="bdelpost" data-id="${e.id}">Borrar</button>`:''}</div></form>`:'<div class="box" style="text-align:center;padding:50px 20px"><h3>Elige un artículo o crea uno nuevo</h3><p class="tiny" style="margin-top:6px">Los 3 últimos salen en la portada y los 2 últimos en el pie de la web.</p></div>'}</div>`;
 paintPhotos();
 const fm=$('bfm');if(fm)fm.onsubmit=ev=>{ev.preventDefault();const t=$('bt_t').value.trim();if(!t)return;
  let b=e.id?S.blog.find(x=>x.id===e.id):null;if(!b){b={id:'b'+uid()};S.blog.push(b)}
  const slug=t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||b.id;
  const taken=new Set([...SERV.map(s=>s.slug),'inicio','tratamientos','reservar','blog','quien-soy','contacto','panel',...S.blog.filter(x=>x!==b).map(x=>x.slug)]);
  Object.assign(b,{title:t,date:$('bt_d').value||T,pub:$('bt_p').value==='1',excerpt:$('bt_x').value.trim(),body:$('bt_b').value,slug:taken.has(slug)?slug+'-'+b.id:slug});
  const f=$('bt_i').files[0];const done=()=>{log(`Guardó el artículo «${t}»`);save();bEd=b.id;renderPubStatic();vBlog()};
  if(f)loadImg(f,u=>{S.photos['blog-'+b.id]=u;done()});else done()};
}
const loadImg=(f,cb)=>{const img=new Image(),rd=new FileReader();rd.onload=()=>{img.onload=()=>{const sc=Math.min(1,1600/img.width),c=document.createElement('canvas');c.width=img.width*sc;c.height=img.height*sc;c.getContext('2d').drawImage(img,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.82))};img.src=rd.result};rd.readAsDataURL(f)};
function vWeb(){
 const K2=[['silvia','Foto de Silvia'],...SERV.flatMap(s=>[[s.id,s.name+' · principal'],[s.id+'-2',s.name+' · foto 2'],[s.id+'-3',s.name+' · foto 3']]),['hero','Portada (si no, sale el Vitruvio)']];
 $('view').innerHTML=`<div class="ttl"><h2>Fotos de la web</h2></div><div class="box"><p class="tiny">Sube fotos de cada tratamiento (la principal sale en la tarjeta y arriba de su página; la 2 y la 3, en la galería), de Silvia y de la portada. Se colocan en la web al momento. Mejor en horizontal y con buena luz.</p>
 <div class="phs">${K2.map(([k,l])=>`<div><div class="ph" data-photo="${k}"></div><label for="ph_${k}">${l}</label><input id="ph_${k}" type="file" accept="image/*" data-ph="${k}" style="min-height:40px;font-size:13px;padding:6px">${S.photos[k]?`<button class="btn q s" style="margin-top:6px" data-act="phdel" data-k="${k}">Quitar</button>`:''}</div>`).join('')}</div></div>`;
 paintPhotos();
 document.querySelectorAll('[data-ph]').forEach(inp=>inp.onchange=()=>{const f=inp.files[0];if(!f)return;loadImg(f,u=>{S.photos[inp.dataset.ph]=u;save();vWeb()})});
}
function vAj(){
 $('view').innerHTML=`<div class="ttl"><h2>Ajustes</h2></div><div class="two">
 <form class="box" id="pf"><h3>Profesionales</h3><label for="pr_s">Administradora</label><input id="pr_s" value="${esc(S.pros.s)}"><label for="pr_c">Segundo profesional</label><input id="pr_c" value="${esc(S.pros.c)}"><p class="tiny" style="margin-top:8px">Solo ve sus citas y las fichas de sus pacientes. No accede a horario, ajustes, mensajes ni registro.</p><button class="btn" style="margin-top:14px">Guardar</button></form>
 <div class="box"><h3>Seguridad</h3><p class="tiny" style="margin-top:8px">Acceso protegido · Permisos por profesional · Copias de seguridad · Registro de accesos a datos clínicos.</p><button class="btn r s" style="margin-top:14px" data-act="reset">Restablecer datos de ejemplo</button></div></div>`;
 $('pf').onsubmit=e=>{e.preventDefault();S.pros.s=$('pr_s').value.trim()||S.pros.s;S.pros.c=$('pr_c').value.trim()||S.pros.c;log('Cambió los datos de profesionales');save();renderPanel()};
}
function vLog(){
 $('view').innerHTML=`<div class="ttl"><h2>Registro de accesos</h2></div><div class="box"><p class="tiny" style="margin-bottom:10px">Quién consulta o modifica información clínica, y cuándo.</p><table class="stack"><thead><tr><th>Fecha</th><th>Profesional</th><th>Acción</th></tr></thead><tbody>${S.log.map(l=>`<tr><td>${fTs(l.ts)}</td><td>${esc(S.pros[l.who])}</td><td>${esc(l.act)}</td></tr>`).join('')}</tbody></table></div>`;
}

// ---------- Modales ----------
const open=h=>{$('dlg').innerHTML=h;$('ov').hidden=false;const f=$('dlg').querySelector('input,select,button');f&&f.focus()};
const close=()=>{$('ov').hidden=true;$('dlg').innerHTML=''};
$('ov').addEventListener('click',e=>{if(e.target.id==='ov')close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('ov').hidden)close()});
const timeOpts=(d,cur)=>[...new Set([...slotsOf(d),cur])].filter(Boolean).sort().map(t=>`<option ${t===cur?'selected':''}>${t}</option>`).join('');
function apModal(a){
 const p=pat(a.pid),adm=U==='s';
 open(`<h3>${esc(p.name)}</h3><p class="tiny">${esc(svcName(a.svc))} · ${esc(fL(a.date))} · ${a.time} h ${a.web?'· reservada desde la web':''}</p><div style="margin-top:10px">${pill(a.status)}</div>
 ${adm?`<div class="g2"><div><label for="m_d">Día</label><input id="m_d" type="date" value="${a.date}"></div><div><label for="m_t">Hora</label><select id="m_t">${timeOpts(a.date,a.time)}</select></div>
 <div><label for="m_p">Profesional</label><select id="m_p"><option value="s" ${a.pro==='s'?'selected':''}>${esc(S.pros.s)}</option><option value="c" ${a.pro==='c'?'selected':''}>${esc(S.pros.c)}</option></select></div>
 <div><label for="m_s">Estado</label><select id="m_s">${['reservada','confirmada','realizada'].map(s=>`<option value="${s}" ${a.status===s?'selected':''}>${{reservada:'Sin confirmar',confirmada:'Confirmada',realizada:'Realizada'}[s]}</option>`).join('')}</select></div></div>`:''}
 <p class="tiny" id="m_err" style="color:var(--warn);margin-top:10px" hidden></p>
 <div class="ft">${adm?`<button class="btn" data-act="msave" data-id="${a.id}">Guardar</button>`:`<button class="btn" data-act="mdone" data-id="${a.id}">Marcar realizada</button>`}<button class="btn q" data-act="ficha" data-id="${p.id}">Ver ficha</button>${adm?`<button class="btn r" data-act="mcancel" data-id="${a.id}">Cancelar cita</button>`:''}</div>`);
 const md=$('m_d');if(md)md.onchange=()=>{$('m_t').innerHTML=timeOpts(md.value,a.time)};
}
function newModal(d,t){
 if(U!=='s')return;
 const pr=freePro(d,t);if(!pr){open(`<h3>Hueco completo</h3><p class="tiny">No queda profesional libre el ${esc(fL(d))} a las ${t}.</p><div class="ft"><button class="btn q" data-act="close">Cerrar</button></div>`);return}
 open(`<h3>Nueva cita</h3><p class="tiny">${esc(fL(d))} · ${t} h · ${S.cfg.dur} min</p>
 <label for="c_p">Paciente</label><select id="c_p"><option value="">— Paciente nuevo —</option>${S.patients.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select>
 <div id="c_new" class="g2"><div><label for="c_n">Nombre</label><input id="c_n"></div><div><label for="c_t">Móvil</label><input id="c_t" type="tel"></div><div><label for="c_e">Email</label><input id="c_e" type="email"></div><div><label for="c_b">Nacimiento</label><input id="c_b" type="date"></div></div>
 <div class="g2"><div><label for="c_s">Tratamiento</label><select id="c_s">${SERV.map(s=>`<option value="${s.id}">${s.name}</option>`).join('')}</select></div><div><label for="c_r">Profesional</label><select id="c_r">${['s','c'].filter(x=>!blocked(d,x)&&!S.appts.some(a=>live(a)&&a.date===d&&a.time===t&&a.pro===x)).map(x=>`<option value="${x}" ${x===pr?'selected':''}>${esc(S.pros[x])}</option>`).join('')}</select></div></div>
 <p class="tiny" id="c_err" style="color:var(--warn);margin-top:10px" hidden></p>
 <div class="ft"><button class="btn" data-act="create" data-d="${d}" data-t="${t}">Crear cita</button><button class="btn q" data-act="close">Cancelar</button></div>`);
 $('c_p').onchange=()=>{$('c_new').hidden=!!$('c_p').value};
}
function offerModal(slot,list){
 open(`<h3>Hueco liberado</h3><p class="tiny">${esc(fL(slot.date))} · ${slot.time} h</p>${list.length?`<p style="margin-top:14px">Personas en lista de espera:</p>${list.map(w=>{const p=pat(w.pid);return`<div class="row"><span>${esc(p.name)}<br><small class="tiny">${esc(svcName(w.svc))} · ${esc(w.when)}</small></span><button class="btn s" data-act="send-offer" data-id="${w.id}" data-d="${slot.date}" data-t="${slot.time}">Avisar por WhatsApp</button></div>`}).join('')}`:'<p class="tiny" style="margin-top:14px">No hay nadie en lista de espera.</p>'}<div class="ft"><button class="btn q" data-act="close">Cerrar</button></div>`);
}

// ---------- Eventos ----------
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;const A=b.dataset.act,id=b.dataset.id;
 const ap=id&&S.appts.find(a=>a.id===id);
 switch(A){
 case'pick':bk.svc=b.dataset.s;bk.done=null;renderBk();break;
 case'goto':document.getElementById(id)?.scrollIntoView({behavior:'smooth'});break;
 case'mon':{const m=parse(bk.mon);bk.mon=ymd(new Date(m.getFullYear(),m.getMonth()+Number(b.dataset.n),1));renderBk();break}
 case'bnew':bEd='new';vBlog();break;
 case'bedit':bEd=id;vBlog();break;
 case'bcancel':bEd=null;vBlog();break;
 case'bdelpost':S.blog=S.blog.filter(x=>x.id!==id);delete S.photos['blog-'+id];bEd=null;log('Borró un artículo del blog');save();renderPubStatic();vBlog();break;
 case'svc':bk.svc=b.dataset.s;renderBk();break;
 case'day':bk.date=b.dataset.d;bk.time='';renderBk();break;
 case'time':bk.time=b.dataset.t;renderBk();break;
 case'bkreset':bk.done=null;bk.time='';bk.wait=false;renderBk();break;
 case'bkwait':{const r=readBk(false);if(!r)break;S.wait.push({id:uid(),pid:r.p.id,svc:bk.svc,when:`Desde web · preferencia ${fL(bk.date)}`});bk.wait=true;bk.done={...r,a:{svc:bk.svc,date:bk.date,time:''}};fields.forEach(i=>delete draft[i]);save();renderBk();break}
 case'login':U=b.dataset.u;tab='agenda';fPro='all';hEdit=null;log('Inició sesión');save();renderPanel();break;
 case'logout':U=null;sel=null;renderPanel();break;
 case'tab':if(tab==='horario'&&b.dataset.t!=='horario')hEdit=null;tab=b.dataset.t;renderPanel();break;
 case'wk':wk=b.dataset.n==='0'?W0:wk+Number(b.dataset.n);vAgenda();break;
 case'new':if(e.target.closest('.ap'))break;newModal(b.dataset.d,b.dataset.t);break;
 case'ap':e.stopPropagation();apModal(ap);break;
 case'close':close();break;
 case'ficha':close();sel=id;tab='pacientes';log(`Consultó la ficha de ${pat(id).name}`);save();renderPanel();break;
 case'sel':sel=id;log(`Consultó la ficha de ${pat(id).name}`);save();vPac();break;
 case'msave':{const d=$('m_d').value,t=$('m_t').value,p=$('m_p').value;
  if((d!==ap.date||t!==ap.time||p!==ap.pro)&&(blocked(d,p)||S.appts.some(a=>a!==ap&&live(a)&&a.date===d&&a.time===t&&a.pro===p))){$('m_err').textContent=`${S.pros[p]} no está libre ese día y hora.`;$('m_err').hidden=false;break}
  const moved=d!==ap.date||t!==ap.time,old={date:ap.date,time:ap.time};Object.assign(ap,{date:d,time:t,pro:p,status:$('m_s').value});if(moved)delete ap.rem;log(`Modificó la cita de ${pat(ap.pid).name}`);gsync(ap,'Actualizada');save();close();vAgenda();
  if(moved&&S.auto.wait&&old.date>=T&&S.wait.length)offerModal(old,S.wait);break}
 case'mdone':ap.status='realizada';log(`Marcó realizada la cita de ${pat(ap.pid).name}`);gsync(ap,'Actualizada');save();close();vAgenda();break;
 case'mcancel':ap.status='cancelada';log(`Canceló la cita de ${pat(ap.pid).name}`);gsync(ap,'Eliminada');save();close();vAgenda();if(S.auto.wait)offerModal(ap,S.wait.filter(w=>w.pid!==ap.pid));break;
 case'create':{const d=b.dataset.d,t=b.dataset.t;let pid=$('c_p').value;const er=m=>{$('c_err').textContent=m;$('c_err').hidden=false};
  if(!pid){const n=$('c_n').value.trim(),tl=$('c_t').value.trim();if(!n||normTel(tl).length<9){er('Indica al menos nombre y móvil.');break}const ex=S.patients.find(x=>normTel(x.phone)===normTel(tl)&&x.birth===$('c_b').value);if(ex)pid=ex.id;else{const np={id:'p'+uid(),name:n,phone:tl,email:$('c_e').value.trim(),birth:$('c_b').value,notes:[],docs:[]};S.patients.push(np);pid=np.id}}
  const pr=$('c_r').value;if(!pr){er('No hay profesional libre.');break}const a={id:uid(),pid,date:d,time:t,svc:$('c_s').value,pro:pr,status:'confirmada'};S.appts.push(a);log(`Creó cita para ${pat(pid).name}`);if(S.auto.conf)msg('email',pat(pid).name,T_CONF(pat(pid),a));gsync(a,'Creada');save();close();vAgenda();break}
 case'offer':{const w=S.wait.find(x=>x.id===id),s=nextFree();if(!s){open('<h3>Sin huecos</h3><p class="tiny">No hay huecos libres en las próximas semanas.</p><div class="ft"><button class="btn q" data-act="close">Cerrar</button></div>');break}offerModal(s,[w]);break}
 case'send-offer':{const w=S.wait.find(x=>x.id===id),p=pat(w.pid);msg('wa',p.name,T_WAIT(p,{date:b.dataset.d,time:b.dataset.t}),'RESERVAR HUECO');log(`Avisó a ${p.name} de un hueco libre`);save();b.textContent='Enviado';b.disabled=true;b.classList.add('q');break}
 case'wdel':S.wait=S.wait.filter(x=>x.id!==id);save();vWait();break;
 case'rem':remind(ap);save();vMsg();break;
 case'conf':ap.status='confirmada';gsync(ap,'Actualizada');save();vMsg();break;
 case'bdel':S.blocks=S.blocks.filter(x=>x.id!==id);log('Quitó un cierre');save();vHor();break;
 case'dur':readH();hEdit.dur=Number(b.dataset.n);vHor();break;
 case'dayon':readH();hEdit.week[b.dataset.d].on=b.checked;if(b.checked&&!hEdit.week[b.dataset.d].r[0][0])hEdit.week[b.dataset.d].r=[['09:00','14:00']];vHor();break;
 case'hreset':hEdit=null;vHor();break;
 case'hsave':{readH();const bad=ORD.find(d=>hEdit.week[d].on&&(!hEdit.week[d].r.some(([a,c])=>a&&c&&toMin(c)-toMin(a)>=hEdit.dur)||hEdit.week[d].r.some(([a,c])=>(a||c)&&(!a||!c||toMin(c)<=toMin(a)))));
  if(bad!==undefined){$('h_msg').textContent=`Revisa el ${DIAS[bad]}: cada tramo necesita hora de inicio y fin, y caber al menos una cita.`;$('h_msg').style.color='var(--warn)';break}
  S.cfg=JSON.parse(JSON.stringify(hEdit));log('Cambió el horario de citas');save();renderPubStatic();paintPhotos();vHor();$('h_msg').textContent='Horario guardado. La web ya muestra los nuevos huecos.';$('h_msg').style.color='var(--ac)';break}
 case'gon':{const em=$('g_e').value.trim();if(!/\S+@\S+\.\S+/.test(em)){$('g_e').focus();break}S.gcal={on:true,email:em,ev:[{ts:Date.now(),kind:'Conectado',text:`${S.appts.filter(a=>live(a)&&a.date>=T).length} citas copiadas al calendario`}]};log('Conectó Google Calendar');save();vG();break}
 case'goff':S.gcal.on=false;S.gcal.ev.unshift({ts:Date.now(),kind:'Desconectado',text:S.gcal.email});log('Desconectó Google Calendar');save();vG();break;
 case'gsyncall':S.gcal.ev.unshift({ts:Date.now(),kind:'Sincronizado',text:`${S.appts.filter(a=>live(a)&&a.date>=T).length} citas`});save();vG();break;
 case'icsdl':{try{const u=URL.createObjectURL(new Blob([ics()],{type:'text/calendar'})),l=document.createElement('a');l.href=u;l.download='citas-fisioterapia.ics';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);$('ics_msg').textContent='Archivo generado. Si no se descarga aquí, prueba desde la web publicada.'}catch(err){$('ics_msg').textContent='Este visor no permite descargas; prueba desde la web publicada.'}break}
 case'phdel':delete S.photos[b.dataset.k];save();vWeb();paintPhotos();break;
 case'newpat':open(`<h3>Nuevo paciente</h3><div class="g2"><div><label for="np_n">Nombre</label><input id="np_n"></div><div><label for="np_t">Móvil</label><input id="np_t" type="tel"></div><div><label for="np_e">Email</label><input id="np_e" type="email"></div><div><label for="np_b">Nacimiento</label><input id="np_b" type="date"></div></div><div class="ft"><button class="btn" data-act="np">Crear ficha</button><button class="btn q" data-act="close">Cancelar</button></div>`);break;
 case'np':{const n=$('np_n').value.trim();if(!n)break;const p={id:'p'+uid(),name:n,phone:$('np_t').value.trim(),email:$('np_e').value.trim(),birth:$('np_b').value,notes:[],docs:[]};S.patients.push(p);sel=p.id;log(`Creó la ficha de ${n}`);save();close();vPac();break}
 case'reset':S=seed();save();bk.done=null;hEdit=null;renderPubStatic();renderPanel();paintPhotos();renderBk();break;
 }
});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.act==='auto'){S.auto[t.dataset.k]=t.checked;save()}});

// ---------- Rutas ----------
function route(){
 const h=decodeURIComponent(location.hash.slice(1));const panel=h==='panel';$('pub').hidden=panel;$('pan').hidden=!panel;
 if(panel){renderPanel();return}
 const s=svcBySlug(h),b=postBySlug(h),isBlog=h==='blog'||!!b;
 $('home').hidden=!!s||isBlog;$('tpage').hidden=!s;$('bpage').hidden=!isBlog;
 if(s)renderTreat(s);else if(h==='blog')renderBlogList();else if(b)renderPost(b);
 const nk=s?'trat':isBlog?'blog':({tratamientos:'trat',reservar:'res','quien-soy':'qs',contacto:'ct'})[h]||'home';
 document.querySelectorAll('#mainnav a').forEach(a=>a.classList.toggle('on',a.dataset.n===nk));
 paintPhotos();renderBk();
 if(s||isBlog||!h||h==='inicio')scrollTo(0,0);else{const el=document.getElementById(h);if(el)el.scrollIntoView()}
}
renderPubStatic();
addEventListener('hashchange',route);route();
}
