'use strict';
const $ = (id) => document.getElementById(id);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const safeStorage = {
  get(key, fallback) { try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* La web funciona sin almacenamiento. */ } }
};

// Regalos: actividades que se realizan durante el ciclo de SMR.
const gifts = {
  hardware: { tag:'HARDWARE · REGALO 01', title:'Montamos ordenadores', description:'Aprendemos qué hace cada componente de un ordenador y cómo elegir piezas compatibles para montar un equipo según nuestras necesidades.', list:['Identificamos la placa base, el procesador, la memoria RAM y la fuente de alimentación.','Comparamos discos SSD, tarjetas gráficas y sistemas de refrigeración.','Diseñamos presupuestos y montamos configuraciones de equipos.'], example:'Ejemplo: elegir los componentes de un ordenador de alto rendimiento sin superar el presupuesto.' },
  sistemas: { tag:'SISTEMAS OPERATIVOS · REGALO 02', title:'Un PC, dos mundos', description:'Utilizamos máquinas virtuales para aprender a instalar y administrar distintos sistemas operativos sin modificar nuestro ordenador principal.', list:['Creamos máquinas virtuales con VirtualBox e instalamos Windows y Debian.','Preparamos y redimensionamos particiones de disco.','Configuramos GRUB para elegir entre Windows y Linux al iniciar.'], example:'Ejemplo: una máquina virtual con Windows 10 y Debian 13 en el mismo disco virtual, con menú de arranque GRUB.' },
  redes: { tag:'REDES LOCALES · REGALO 03', title:'Conectamos el mundo', description:'Estudiamos cómo se comunican los dispositivos para compartir archivos, impresoras, servicios y acceso a Internet.', list:['Distinguimos redes PAN, LAN, WLAN, MAN y WAN.','Identificamos routers, switches, puntos de acceso y medios de transmisión.','Aprendemos la función de las direcciones IP y de servicios como DNS y DHCP.'], example:'Ejemplo: diseñar una red local para que los ordenadores de un aula puedan comunicarse y compartir recursos.' },
  web: { tag:'APLICACIONES WEB · REGALO 04', title:'Convertimos ideas en webs', description:'Creamos nuestras propias páginas y aplicaciones web, desde una estructura básica hasta proyectos que reaccionan a las acciones del usuario.', list:['Organizamos el contenido con HTML y damos estilo con CSS.','Creamos formularios, imágenes, enlaces y menús.','Usamos JavaScript para añadir interactividad y publicamos proyectos estáticos en GitHub Pages.'], example:'Ejemplo: esta misma felicitación navideña, que puedes explorar desde el navegador.' },
  seguridad: { tag:'SEGURIDAD INFORMÁTICA · REGALO 05', title:'Protegemos los datos', description:'Conocemos las amenazas y adquirimos hábitos para proteger equipos, cuentas e información personal.', list:['Aprendemos a reconocer malware, phishing y archivos sospechosos.','Utilizamos contraseñas únicas y autenticación en dos pasos cuando está disponible.','Practicamos la actualización de sistemas y la realización de copias de seguridad.'], example:'Ejemplo: investigar malware histórico y explicar cómo evitar infecciones en los equipos.' },
  robotica: { tag:'PROGRAMACIÓN Y ROBÓTICA · REGALO 06', title:'Hacemos que se mueva', description:'Combinamos programación con electrónica para que un dispositivo detecte su entorno y responda automáticamente.', list:['Programamos Arduino para medir distancias con un sensor ultrasónico.','Utilizamos mBlock y el robot mBot2 para seguir líneas.','Usamos variables, condiciones y bucles para detectar obstáculos y cambiar de dirección.'], example:'Ejemplo: un robot que sigue una línea, se detiene ante un obstáculo y gira al detectar un color.' }
};
const storedGifts = safeStorage.get('navidadSMR-regalos', []);
let opened = new Set((Array.isArray(storedGifts) ? storedGifts : []).filter(key => Object.prototype.hasOwnProperty.call(gifts,key)));
const giftDialog = $('gift-dialog');
let lastGift = null;
function updateProgress() {
  document.querySelectorAll('.gift').forEach(button => {
    const done = opened.has(button.dataset.gift);
    button.classList.toggle('is-open', done);
    button.querySelector('.gift-open').textContent = done ? '✓' : '↗';
    button.setAttribute('aria-label', button.querySelector('strong').textContent + (done ? ', regalo descubierto' : ', abrir regalo'));
  });
  $('progress-text').textContent = `${opened.size} / ${Object.keys(gifts).length}`;
  $('progress-bar').setAttribute('aria-valuenow', opened.size);
  $('progress-fill').style.width = `${opened.size / Object.keys(gifts).length * 100}%`;
  $('unlock').textContent = opened.size === 6 ? '✦ ¡Misión completada! Has encendido el espíritu navideño de SMR. ¡Feliz Navidad!' : '✦ Descubre los seis regalos para desbloquear una sorpresa navideña.';
}
function openGift(button) {
  lastGift = button;
  const key = button.dataset.gift, gift = gifts[key], wasComplete = opened.size === 6;
  $('dialog-photo').src = button.querySelector('img').src;
  $('dialog-badge').textContent = gift.tag;
  $('dialog-title').textContent = gift.title;
  $('dialog-description').textContent = gift.description;
  $('dialog-list').replaceChildren(...gift.list.map(item => { const li=document.createElement('li'); li.textContent=item; return li; }));
  $('dialog-example').textContent = gift.example;
  opened.add(key);
  safeStorage.set('navidadSMR-regalos', [...opened]);
  updateProgress();
  giftDialog.showModal();
  if (!wasComplete && opened.size === 6) { giftDialog.addEventListener('close', () => launchConfetti(140), {once:true}); }
}
document.querySelectorAll('.gift').forEach(button=>button.addEventListener('click',()=>openGift(button)));
$('close-dialog').addEventListener('click',()=>giftDialog.close());
$('dialog-done').addEventListener('click',()=>giftDialog.close());
giftDialog.addEventListener('click',e=> { if (e.target===giftDialog) giftDialog.close(); });
giftDialog.addEventListener('close',()=>lastGift?.focus());
updateProgress();

// Minijuego con corrección inmediata y puntuación.
const questions = [
  { question:'¿Qué componente guarda temporalmente los datos que está utilizando el procesador?', answers:['Memoria RAM','Fuente de alimentación','Tarjeta de red'], correct:0, explanation:'La RAM almacena temporalmente los datos y programas en uso.' },
  { question:'¿Qué gestor nos permite elegir Windows o Debian al arrancar?', answers:['DNS','GRUB','HTML'], correct:1, explanation:'GRUB muestra un menú de arranque con los sistemas instalados.' },
  { question:'¿Qué lenguaje usamos para dar estilo a una página web?', answers:['HTML','JavaScript','CSS'], correct:2, explanation:'CSS define la presentación visual: colores, tamaños, distribución y animaciones.' }
];
let current=0, score=0, answered=false, finished=false;
function renderQuiz() {
  answered=false;
  $('quiz-counter').textContent=`PREGUNTA ${current+1} DE ${questions.length}`;
  $('quiz-score').textContent=`${score} ${score===1?'acierto':'aciertos'}`;
  document.querySelectorAll('.quiz-progress i').forEach((el,i)=>{el.className=i<current?'complete':i===current?'active':'';});
  const q=questions[current]; $('question').textContent=q.question;
  $('feedback').textContent='Selecciona una respuesta.';
  $('answers').replaceChildren(...q.answers.map((answer,i)=>{
    const b=document.createElement('button'); b.type='button'; b.className='answer'; b.textContent=`${String.fromCharCode(65+i)}. ${answer}`; b.addEventListener('click',()=>chooseAnswer(i)); return b;
  }));
  $('quiz-next').disabled=true;
  $('quiz-next').textContent=current===questions.length-1?'Ver resultado →':'Siguiente pregunta →';
}
function chooseAnswer(i) {
  if(answered||finished)return;
  answered=true; const q=questions[current]; const correct=i===q.correct;
  if(correct) score++;
  [...$('answers').children].forEach((b,index)=>{b.disabled=true;if(index===q.correct)b.classList.add('correct');if(index===i&&!correct)b.classList.add('wrong');});
  $('feedback').textContent=(correct?'¡Correcto! ':'No pasa nada. ')+q.explanation;
  $('quiz-score').textContent=`${score} ${score===1?'acierto':'aciertos'}`;
  $('quiz-next').disabled=false; $('quiz-next').focus();
}
$('quiz-next').addEventListener('click',()=>{
  if(finished){current=0;score=0;finished=false;renderQuiz();$('answers').firstElementChild?.focus();return;}
  if(!answered)return;
  if(current<questions.length-1){current++;renderQuiz();$('answers').firstElementChild?.focus();return;}
  finished=true;
  $('quiz-counter').textContent='MISIÓN FINALIZADA';
  document.querySelectorAll('.quiz-progress i').forEach(el=>el.className='complete');
  $('question').textContent=score===3?'¡Elfo informático certificado!':score>=2?'¡Taller digital en marcha!':'¡Sigue practicando, elfo aprendiz!';
  $('answers').replaceChildren(); const result=document.createElement('p');result.textContent=`Has conseguido ${score} de ${questions.length} aciertos.`;result.style.fontSize='24px';result.style.color='#ffcb77';result.style.fontWeight='700';$('answers').append(result);
  $('feedback').textContent=score===3?'¡Has superado el reto! Feliz Navidad y que sigas aprendiendo.':'Puedes volver a intentarlo y repasar los regalos de SMR.';
  $('quiz-next').textContent='Volver a jugar ↻'; if(score===3) launchConfetti(100);
});
renderQuiz();

// Felicitación personalizada: no envía ni guarda los nombres introducidos.
$('greet-form').addEventListener('submit',e=>{
  e.preventDefault(); const name=$('person').value.trim();
  $('personal-greeting').hidden=false;
  $('personal-greeting').textContent=name?`¡Feliz Navidad, ${name}! Que 2027 venga cargado de ilusión, salud y proyectos por crear. Con cariño, 1.º SMR. 🎄`:'¡Feliz Navidad y próspero 2027! Con cariño, 1.º SMR. 🎄';
  launchConfetti(130);
});

// Cuenta atrás para Navidad. Del 25 de diciembre al 6 de enero se felicitan las fiestas.
function countdown(){
  const now=new Date(), year=now.getFullYear();
  const christmas=new Date(year,11,25), end=new Date(year+1,0,7);
  if(now>=christmas&&now<end || now.getMonth()===0&&now.getDate()<=6){ ['days','hours','minutes'].forEach(id=>$(id).textContent='00');$('countdown-note').textContent='¡Felices fiestas!';return; }
  const ms=Math.max(0,christmas-now), mins=Math.floor(ms/60000);
  $('days').textContent=String(Math.floor(mins/1440)).padStart(2,'0');
  $('hours').textContent=String(Math.floor(mins/60)%24).padStart(2,'0');
  $('minutes').textContent=String(mins%60).padStart(2,'0');
}
countdown(); setInterval(countdown,15000);

// Los efectos visuales se dibujan en Canvas, sin librerías ni recursos externos.
function rng(seed){return()=>{ seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};}
const tree=$('tree'), tctx=tree.getContext('2d');
let lightsOn=!reducedMotion;
let treeFrame=0;
const rand=rng(111), points=[], traces=[], ambient=[];
const colorPalette=['#ffcf78','#8ff5a9','#fa795d','#f6f7ce'];
for(let layer=0;layer<10;layer++){
  const y=178+layer*44, half=37+layer*30;
  const num=5+layer;
  for(let i=0;i<num;i++){
    const norm=(i/(num-1))*2-1;
    const x=400+norm*half+(rand()-.5)*17, yy=y+Math.abs(norm)*21+(rand()-.5)*16;
    points.push({x,y:yy,r:2.5+rand()*3.8,c:colorPalette[Math.floor(rand()*colorPalette.length)],phase:rand()*Math.PI*2,layer});
  }
  for(let i=0;i<5+layer;i++){
    const sign=i%2===0?-1:1, reach=half*(.25+rand()*.77), startY=y-25-rand()*18, endY=y+15+rand()*14;
    traces.push({x:400+sign*reach,y:endY,startY,elbow:400+sign*reach*.52,layer,alpha:.35+rand()*.4});
  }
}
for(let i=0;i<130;i++)ambient.push({x:65+rand()*670,y:80+rand()*570,r:.6+rand()*1.7,a:.09+rand()*.34});
function starPath(ctx,x,y,r){ctx.beginPath();for(let i=0;i<10;i++){let a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.42:r;let px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.closePath();}
function drawTree(time=0){
  if(!tctx)return; const ctx=tctx,w=800,h=800;ctx.clearRect(0,0,w,h);
  let glow=ctx.createRadialGradient(400,370,15,400,370,365);glow.addColorStop(0,lightsOn?'rgba(75,170,102,.25)':'rgba(34,80,54,.07)');glow.addColorStop(1,'rgba(14,32,22,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
  // Partículas dispersas, órbitas y base luminosa.
  ambient.forEach(p=>{ctx.globalAlpha=p.a*(lightsOn?1:.4);ctx.fillStyle='#ffdc9c';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();});ctx.globalAlpha=1;
  ctx.save();ctx.translate(400,650);ctx.scale(1,.28);
  for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(0,0,265-i*35,0,Math.PI*2);ctx.lineWidth=2;ctx.strokeStyle=`rgba(133,222,147,${lightsOn?.25-i*.04:.08})`;ctx.stroke();}ctx.restore();
  // Silueta de ramas superpuestas y trazas de circuito.
  for(let tier=3;tier>=0;tier--){let y=148+tier*98, half=106+tier*48, bottom=y+186;
    let grad=ctx.createLinearGradient(400-half,0,400+half,0);grad.addColorStop(0,'rgba(35,91,55,.63)');grad.addColorStop(.5,'rgba(48,121,68,.49)');grad.addColorStop(1,'rgba(22,70,42,.61)');ctx.fillStyle=grad;
    ctx.beginPath();ctx.moveTo(400,y);ctx.lineTo(400+half,bottom);ctx.quadraticCurveTo(400,bottom+20,400-half,bottom);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(114,197,122,.24)';ctx.lineWidth=2;ctx.stroke();
  }
  ctx.lineWidth=3.1;ctx.strokeStyle=lightsOn?'#55b875':'#326347';ctx.shadowBlur=lightsOn?11:0;ctx.shadowColor='#69d58e';ctx.beginPath();ctx.moveTo(400,136);ctx.lineTo(400,645);ctx.stroke();ctx.shadowBlur=0;
  traces.forEach((p,i)=>{ctx.beginPath();ctx.moveTo(400,p.startY);ctx.lineTo(400+(p.elbow-400)*.55,p.startY);ctx.lineTo(p.elbow,p.startY+19);ctx.lineTo(p.elbow,p.y-17);ctx.lineTo(p.x,p.y);ctx.lineWidth=i%5===0?2.7:1.55;ctx.strokeStyle=`rgba(116,${175+i%60},126,${p.alpha*(lightsOn?1:.25)})`;ctx.stroke();ctx.fillStyle=lightsOn?'#8fdbab':'#41664e';ctx.fillRect(p.x-2,p.y-2,4,4);});
  // Cintas de luz redondeadas, alternando rojo y dorado.
  for(let band=0;band<4;band++){
    const y=240+band*97, width=82+band*55;
    ctx.beginPath(); ctx.moveTo(400-width,y+13);ctx.bezierCurveTo(400-width*.43,y+58,400+width*.42,y-12,400+width,y+22);
    ctx.lineWidth=lightsOn?4:2;ctx.strokeStyle=lightsOn?(band%2?'#f88862':'#ffd584'):'#43684b';ctx.shadowBlur=lightsOn?18:0;ctx.shadowColor=band%2?'#ff785e':'#ffce7b';ctx.stroke();ctx.shadowBlur=0;
  }
  points.forEach(p=>{let pulse=.75+.25*Math.sin(time/700+p.phase);let alpha=lightsOn?Math.max(.63,pulse):.19;ctx.globalAlpha=alpha;ctx.shadowBlur=lightsOn?15:0;ctx.shadowColor=p.c;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;ctx.globalAlpha=alpha*.85;ctx.fillStyle='#fff9dc';ctx.beginPath();ctx.arc(p.x-p.r*.2,p.y-p.r*.25,p.r*.35,0,Math.PI*2);ctx.fill();});ctx.globalAlpha=1;
  // Tronco con pistas electrónicas, estrella y destellos.
  ctx.fillStyle='#153927';ctx.strokeStyle='#7fa575';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(374,610,52,54,9);ctx.fill();ctx.stroke();ctx.strokeStyle=lightsOn?'#9ae6a1':'#43684b';for(let j=0;j<3;j++){ctx.beginPath();ctx.moveTo(385+j*15,620);ctx.lineTo(385+j*15,655);ctx.stroke();}
  let halo=ctx.createRadialGradient(400,116,2,400,116,91);halo.addColorStop(0,lightsOn?'rgba(255,215,120,.65)':'rgba(180,151,78,.15)');halo.addColorStop(1,'rgba(255,210,120,0)');ctx.fillStyle=halo;ctx.fillRect(307,23,186,186);
  starPath(ctx,400,116,49);ctx.fillStyle=lightsOn?'#fff1ac':'#8c825e';ctx.shadowBlur=lightsOn?30:0;ctx.shadowColor='#ffd47f';ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#ffe2a3';ctx.lineWidth=1.5;ctx.stroke();
  // Paquetes bajo el árbol, diseñados como módulos de hardware.
  const packages=[{x:230,y:618,w:100,h:55,c:'#9f4432',r:'#f9c977'},{x:462,y:629,w:87,h:48,c:'#88602c',r:'#fcdf9d'},{x:548,y:599,w:52,h:60,c:'#37664b',r:'#90d9a1'},{x:308,y:644,w:67,h:37,c:'#39734e',r:'#b8e3b2'}];
  packages.forEach(p=>{ctx.shadowBlur=12;ctx.shadowColor='#07110b';ctx.fillStyle=p.c;ctx.beginPath();ctx.roundRect(p.x,p.y,p.w,p.h,5);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle=p.r;ctx.fillRect(p.x+p.w*.45,p.y,p.w*.1,p.h);ctx.fillRect(p.x,p.y+p.h*.25,p.w,p.h*.09);ctx.strokeStyle=p.r;ctx.lineWidth=3;let mid=p.x+p.w/2;ctx.beginPath();ctx.moveTo(mid,p.y);ctx.bezierCurveTo(mid-30,p.y-29,mid-33,p.y-4,mid,p.y);ctx.bezierCurveTo(mid+30,p.y-29,mid+33,p.y-4,mid,p.y);ctx.stroke();});
}
function animateTree(time){drawTree(time);if(lightsOn&&!reducedMotion)treeFrame=requestAnimationFrame(animateTree);}
function applyTree(){cancelAnimationFrame(treeFrame);drawTree(0);if(lightsOn&&!reducedMotion)treeFrame=requestAnimationFrame(animateTree);$('tree-toggle').setAttribute('aria-pressed',String(lightsOn));$('tree-toggle').textContent=lightsOn?'✦ Apagar luces':'✦ Encender luces';}
$('tree-toggle').addEventListener('click',()=>{lightsOn=!lightsOn;applyTree();});applyTree();

// Nieve y confeti controlables: se respeta la preferencia de movimiento reducido.
const snow=$('snow'), sctx=snow.getContext('2d'), conf=$('confetti'), cctx=conf.getContext('2d');
let snowOn=safeStorage.get('navidadSMR-nieve',!reducedMotion), flakes=[], snowFrame=0, confFrame=0;
function fit(canvas){let dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.floor(innerWidth*dpr);canvas.height=Math.floor(innerHeight*dpr);canvas.getContext('2d').setTransform(dpr,0,0,dpr,0,0);}
function initFlakes(){const count=Math.min(80,Math.floor(innerWidth/15));flakes=Array.from({length:count},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:.8+Math.random()*1.9,s:.35+Math.random()*.8,a:.2+Math.random()*.55,drift:Math.random()*2-1}));}
function snowLoop(){sctx.clearRect(0,0,innerWidth,innerHeight);for(const f of flakes){f.y+=f.s;f.x+=f.drift*.25;if(f.y>innerHeight+6)f.y=-6;if(f.x<0)f.x=innerWidth;if(f.x>innerWidth)f.x=0;sctx.fillStyle=`rgba(236,255,234,${f.a})`;sctx.beginPath();sctx.arc(f.x,f.y,f.r,0,Math.PI*2);sctx.fill();}if(snowOn)snowFrame=requestAnimationFrame(snowLoop);}
function applySnow(){cancelAnimationFrame(snowFrame);sctx.clearRect(0,0,innerWidth,innerHeight);if(snowOn)snowFrame=requestAnimationFrame(snowLoop);$('snow-toggle').setAttribute('aria-pressed',String(snowOn));$('snow-label').textContent=snowOn?'Nieve ON':'Nieve OFF';}
$('snow-toggle').addEventListener('click',()=>{snowOn=!snowOn;safeStorage.set('navidadSMR-nieve',snowOn);applySnow();});
fit(snow);fit(conf);initFlakes();applySnow();window.addEventListener('resize',()=>{fit(snow);fit(conf);initFlakes();});
function launchConfetti(count){if(reducedMotion)return;cancelAnimationFrame(confFrame);const colors=['#ffcb77','#89e3aa','#e46d58','#fff8e6'];const bits=Array.from({length:count},()=>({x:innerWidth/2,y:innerHeight*.34,vx:(Math.random()-.5)*17,vy:-5-Math.random()*12,angle:Math.random()*6.28,turn:(Math.random()-.5)*.24,color:colors[Math.floor(Math.random()*4)],size:4+Math.random()*6}));let frame=0;function loop(){cctx.clearRect(0,0,innerWidth,innerHeight);for(const b of bits){b.x+=b.vx;b.y+=b.vy;b.vy+=.19;b.vx*=.995;b.angle+=b.turn;cctx.save();cctx.translate(b.x,b.y);cctx.rotate(b.angle);cctx.fillStyle=b.color;cctx.fillRect(-b.size/2,-b.size/2,b.size,b.size*.65);cctx.restore();}if(++frame<210)confFrame=requestAnimationFrame(loop);else cctx.clearRect(0,0,innerWidth,innerHeight);}loop();}
