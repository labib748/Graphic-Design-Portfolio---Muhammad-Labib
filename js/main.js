const $=s=>document.querySelector(s), A='assets/';
const miss="this.parentNode.classList.add('miss');this.remove()";
const out=[];
/* KERANGKA 23 HALAMAN (p01-p23). Latar & isi tiap halaman diatur di js/assets.js */
const sec=(cls,inner,id='',nav='')=>out.push(`<section class="s ${cls}" ${id?`id="${id}"`:''} data-page="p${String(out.length+1).padStart(2,'0')}" data-nav="${nav}"><i class="bg" aria-hidden="true"></i><div class="st">${inner}</div></section>`);
const hid='style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap"';

sec('cover','<h1 '+hid+'>Portfolio 2026 — Muhammad Labib</h1>','top','top');   // p01 cover
/* 2. ABOUT ME — lamp */
sec('about t-about',`
<div class="glow"></div><div class="cone"></div>
<svg id="lamp" viewBox="0 0 120 200" role="group" aria-label="Lamp"><defs>
<linearGradient id="gOff" x1="0" x2="1"><stop offset="0" stop-color="#4a4a52"/><stop offset=".5" stop-color="#2a2a30"/><stop offset="1" stop-color="#18181c"/></linearGradient>
<linearGradient id="gOn" x1="0" x2="1"><stop offset="0" stop-color="#b3203f"/><stop offset=".5" stop-color="#7a1230"/><stop offset="1" stop-color="#3f0818"/></linearGradient>
<linearGradient id="gMt" x1="0" x2="1"><stop offset="0" stop-color="#7a6a3c"/><stop offset=".5" stop-color="#ecd68f"/><stop offset="1" stop-color="#6e5d30"/></linearGradient>
<radialGradient id="gHalo"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset=".4" stop-color="#ffc858" stop-opacity=".4"/><stop offset="1" stop-color="#ffc858" stop-opacity="0"/></radialGradient>
<radialGradient id="gRim"><stop offset="0" stop-color="#fff6cf"/><stop offset="1" stop-color="#e2a94a"/></radialGradient></defs>
<circle class="halo" cx="60" cy="74" r="48" fill="url(#gHalo)"/>
<rect x="52" y="0" width="16" height="4" rx="2" fill="#2b2b30"/><path d="M60 4V21" stroke="#8a8a92" stroke-width="1.6"/>
<rect x="53.5" y="20" width="13" height="9" rx="2.5" fill="url(#gMt)"/>
<path d="M60 27C40 27 27 44 20 67H100C93 44 80 27 60 27Z" fill="url(#gOff)"/>
<path class="on1" d="M60 27C40 27 27 44 20 67H100C93 44 80 27 60 27Z" fill="url(#gOn)"/>
<path d="M60 31C47 33 38 45 33 62" stroke="#fff" stroke-opacity=".2" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<ellipse cx="60" cy="67" rx="40" ry="5" fill="#0e0e11"/><ellipse class="on1" cx="60" cy="67" rx="40" ry="5" fill="url(#gRim)"/>
<circle class="bulb" cx="60" cy="69" r="7.5"/><circle cx="60" cy="76" r="2.3" fill="url(#gMt)"/>
<line id="cl" x1="60" y1="76" x2="60" y2="108" stroke="#b8923c" stroke-width="1.4" stroke-linecap="round"/>
<line id="cl2" x1="60" y1="76" x2="60" y2="108" stroke="#f3dd9a" stroke-width="1.4" stroke-dasharray="1.3 1.3" opacity=".85"/>
<g id="pull" tabindex="0" role="button" aria-pressed="false" aria-label="Pull the lamp cord to show or hide About Me" transform="translate(60 108)">
<circle class="hit" r="26" cy="8"/><circle class="glow" r="11" cy="8"/><circle class="ring" r="13" cy="8"/>
<circle r="1.7" fill="url(#gMt)"/><rect x="-3.3" y="1.8" width="6.6" height="12.5" rx="3.2" fill="url(#gMt)" stroke="#6e5424" stroke-width=".4"/>
<path d="M-1.4 4.2v7" stroke="#fff6cf" stroke-opacity=".5" stroke-width=".9" stroke-linecap="round"/></g></svg>
<span id="hint" aria-hidden="true"><b>↓</b> Pull to light up</span>
<div class="ac" id="ac" inert>
 <div class="me" style="--d:.1s" data-n="${A}labib.jpg"><img src="${A}labib.jpg" alt="Muhammad Labib" onerror="${miss}"></div>
 <h2 class="h l" style="--d:.2s">Profile</h2>
 <p class="l" style="--d:.3s">My name Muhammad Labib, but you can call me Labib. I come from Cirebon. I am a 2D graphic designer with a strong passion for visual creativity and design. I enjoy creating visually appealing designs, especially in digital media, and I am always eager to learn new techniques to improve my skills.</p>
 <h2 class="h r" style="--d:.2s">Experience</h2>
 <div class="t r" style="--d:.3s"><b>Intermediate Multimedia Designer</b>Vocational School Graduate Academy<br>Digital Talent Scholarship 2025
  <small><b>Internship at Brillian Indonesia (event organizer)</b>2D Creative Division<br>19 Februari - 19 Agustus 2026</small></div>
 <h2 class="h l" style="top:55.5%;--d:.4s">Education</h2>
 <div class="e l" style="--d:.5s"><b>SMK NU Kaplongan, Indramayu</b>Multimedia Department<br>2020–2023</div>
 <div class="e l" style="--d:.55s"><b>Politeknik Negeri Media Kreatif, Jakarta</b>Multimedia Engineering Technology Study Program<br>2023-2027</div>
 <h2 class="h r" style="top:55.5%;--d:.4s">Skills</h2>
 <div class="sks" style="--d:.6s"><div class="sk" style="--v:80"><b>Ps</b><i>80%</i></div><div class="sk" style="--v:80"><b>Ai</b><i>80%</i></div><div class="sk" style="--v:60"><b>Id</b><i>60%</i></div><div class="sk" style="--v:60"><b>Canva</b><i>60%</i></div></div>
</div>`,'about','about');

sec('','','poster','poster');                          // p03 pembatas Poster
for(let i=0;i<3;i++)sec('','','','poster');            // p04-p06 poster
sec('','','events','events');                          // p07 pembatas Event Branding
for(let i=0;i<12;i++)sec('','','','events');           // p08-p19 Philips, Vivo, Brilian, Kohler, BMW
sec('','','academic','academic');                      // p20 pembatas Academic Projects
sec('','','','academic');sec('','','','academic');     // p21-p22 Aqua Sweeper
sec('','','','');                                      // p23 Thank You

$('#app').innerHTML=out.join('');

/* nav highlight */
const links=[...document.querySelectorAll('#nav a')];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const k=e.target.dataset.nav;links.forEach(a=>a.classList.toggle('on',a.hash==='#'+k))}}),{rootMargin:'-45% 0px -45% 0px',threshold:0});
document.querySelectorAll('.s').forEach(s=>io.observe(s));

/* lamp: tali menyatu dengan lampu (SVG). Tarik = ujung tali mengikuti kursor, lepas = memantul kembali. Lampu diam. */
const ab=$('.about'),ac=$('#ac'),lamp=$('#lamp'),pull=$('#pull'),cl=$('#cl'),cl2=$('#cl2');
const AN={x:60,y:76}, REST={x:60,y:108}, MAXL=118, THR=14, calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let end={...REST}, vel={x:0,y:0}, drag=false, moved=false, raf=0;
const draw=()=>{const dx=end.x-AN.x,dy=end.y-AN.y;
  for(const l of [cl,cl2]){l.setAttribute('x2',end.x);l.setAttribute('y2',end.y)}
  pull.setAttribute('transform',`translate(${end.x} ${end.y}) rotate(${-Math.atan2(dx,dy)*180/Math.PI||0})`);
  pull.classList.toggle('rdy',drag&&end.y-REST.y>THR)};
const spring=()=>{cancelAnimationFrame(raf);if(calm){end={...REST};vel={x:0,y:0};draw();return}
  let t0=performance.now();
  const step=t=>{const dt=Math.min(.032,(t-t0)/1000);t0=t;
    for(const k of ['x','y']){vel[k]+=(-230*(end[k]-REST[k])-12*vel[k])*dt;end[k]+=vel[k]*dt}
    draw();
    if(Math.abs(end.x-REST.x)+Math.abs(end.y-REST.y)+Math.abs(vel.x)+Math.abs(vel.y)>.05)raf=requestAnimationFrame(step);
    else{end={...REST};vel={x:0,y:0};draw()}};
  raf=requestAnimationFrame(step)};
const set=()=>{const v=!ab.classList.contains('on');ab.classList.toggle('on',v);pull.setAttribute('aria-pressed',v);ac.inert=!v};
const tug=()=>{vel={x:0,y:240};spring()};
const pt=e=>{const r=lamp.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*120,y:(e.clientY-r.top)/r.height*200}};
pull.addEventListener('pointerdown',e=>{drag=true;moved=false;cancelAnimationFrame(raf);vel={x:0,y:0};pull.setPointerCapture(e.pointerId);pull.classList.add('drag');e.preventDefault()});
pull.addEventListener('pointermove',e=>{if(!drag)return;const p=pt(e);let vx=p.x-AN.x,vy=Math.max(p.y-AN.y-8,16);
  const L=Math.hypot(vx,vy);if(L>MAXL){vx*=MAXL/L;vy*=MAXL/L}
  moved=moved||Math.hypot(vx,vy-(REST.y-AN.y))>3;end={x:AN.x+vx,y:AN.y+vy};draw()});
pull.addEventListener('pointerup',()=>{if(!drag)return;drag=false;pull.classList.remove('drag');
  if(end.y-REST.y>THR){set();spring()}else if(!moved){set();tug()}else spring()});
pull.addEventListener('pointercancel',()=>{drag=false;pull.classList.remove('drag');spring()});
pull.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();set();tug()}});
pull.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
draw();
