/* =======================================================================
   PENUTUP INTERAKTIF (halaman p23 / Thank You) — "Leave your mark"
   • Gerakkan kursor  -> jejak tinta bercahaya yang pelan-pelan memudar
   • Klik             -> percikan; saat halaman tiba ada ledakan kecil di belakang tulisan
   • Tombol           -> Back to top, dan Let's talk (menggulir ke cover & membuka kartu kontak)
   FINALE=false -> matikan semuanya. Teks & warna ada di blok T di bawah.
   ======================================================================= */
const FINALE=true;

(()=>{
  const sec=document.querySelector('.s[data-page=p23]'); if(!FINALE||!sec)return;
  const st=sec.querySelector('.st');
  const T={ hint:'THE NEXT CHAPTER STARTS HERE', top:'Back to top', talk:'Let’s talk',
            y:600,                                           // tinggi blok petunjuk+tombol (px kanvas 1456x819)
            life:1500,                                       // lama jejak sebelum hilang (ms)
            colors:['#0077ff','#0041ce','#ffd166','#ff6868'] // warna percikan
          };
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const E=px=>`calc(var(--u)*${(px/14.56).toFixed(4)})`;

  /* ---------- gaya ---------- */
  const style=document.createElement('style'); style.textContent=`
  .fcv{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
  .fin{position:absolute;left:0;right:0;top:${E(T.y)};display:flex;flex-direction:column;align-items:center;gap:${E(22)};
    opacity:0;transform:translateY(${E(22)});transition:opacity .9s cubic-bezier(.2,.8,.2,1),transform .9s cubic-bezier(.2,.8,.2,1);color:#fff;font-family:Montserrat,sans-serif}
  .fin.in{opacity:1;transform:none}
  .fin .fh{margin:0;font:600 ${E(13)}/1 Montserrat,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:rgba(255,255,255,.8);transition:opacity .6s}
  .fin .fh::before{content:"";display:inline-block;width:.6em;height:.6em;border-radius:50%;background:#ff4d6d;margin-right:1.1em;box-shadow:0 0 .9em #ff4d6d;animation:finpulse 1.8s ease-in-out infinite}
  .fin.drawn .fh{opacity:.35}
  @keyframes finpulse{50%{transform:scale(1.6);opacity:.5}}
  .fin .fb{display:flex;gap:${E(16)}}
  .fin button{pointer-events:auto;cursor:pointer;font:600 ${E(13)}/1 Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#fff;
    padding:${E(15)} ${E(30)};border-radius:99px;border:1px solid rgba(255,255,255,.45);background:rgba(255,255,255,.09);backdrop-filter:blur(6px);
    transition:transform .25s cubic-bezier(.2,.8,.2,1),background .25s,border-color .25s,box-shadow .25s;will-change:transform}
  .fin button:hover,.fin button:focus-visible{background:rgba(255,255,255,.2);border-color:#fff;outline:none;box-shadow:0 0 ${E(26)} rgba(255,255,255,.25)}
  .fin button.pri{background:linear-gradient(135deg,#ff4d6d,#d8143c);border-color:transparent;box-shadow:0 ${E(10)} ${E(30)} rgba(216,20,60,.45)}
  .fin button.pri:hover,.fin button.pri:focus-visible{box-shadow:0 ${E(12)} ${E(40)} rgba(255,77,109,.7);background:linear-gradient(135deg,#ff6a86,#e0183f)}
  @media(prefers-reduced-motion:reduce){.fin{transition:none;opacity:1;transform:none}.fin .fh::before{animation:none}}`;
  document.head.appendChild(style);

  /* ---------- isi ---------- */
  const ui=document.createElement('div'); ui.className='fin';
  ui.innerHTML=`<p class="fh">${T.hint}</p><div class="fb"><button type="button" data-a="top">↑&nbsp; ${T.top}</button><button type="button" class="pri" data-a="talk">${T.talk}&nbsp; →</button></div>`;
  st.appendChild(ui);
  const cv=document.createElement('canvas'); cv.className='fcv'; cv.setAttribute('aria-hidden','true'); sec.insertBefore(cv,st);   /* di bawah tulisan & tombol */

  /* ---------- tombol ---------- */
  const goTop=()=>{const t=document.getElementById('top'); t?t.scrollIntoView({behavior:'smooth'}):scrollTo({top:0,behavior:'smooth'})};
  ui.addEventListener('click',e=>{const b=e.target.closest('button'); if(!b)return;
    if(b.dataset.a==='top')goTop();
    else{ goTop();                                                         /* ke cover, lalu buka kartu kontak begitu cover terlihat */
      const cover=document.querySelector('.s[data-page=p01]'), front=document.querySelector('#cvcard .front'); if(!cover||!front)return;
      const io=new IntersectionObserver(es=>{if(es[0].intersectionRatio>=.6){io.disconnect();setTimeout(()=>front.click(),650)}},{threshold:[.6]}); io.observe(cover)}});

  /* tombol sedikit "tertarik" ke kursor */
  if(!reduce)ui.addEventListener('pointermove',e=>{ui.querySelectorAll('button').forEach(b=>{const r=b.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
    const d=Math.hypot(dx,dy); b.style.transform=d<110?`translate(${dx*.22}px,${dy*.3}px)`:'';})});
  ui.addEventListener('pointerleave',()=>ui.querySelectorAll('button').forEach(b=>b.style.transform=''));

  /* ---------- kanvas: jejak tinta + percikan ---------- */
  const ctx=cv.getContext('2d'); let w=0,h=0; const pts=[], sparks=[]; let raf=0;
  const fit=()=>{const r=sec.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2); w=r.width;h=r.height; cv.width=Math.max(1,w*d);cv.height=Math.max(1,h*d);ctx.setTransform(d,0,0,d,0,0)};
  new ResizeObserver(fit).observe(sec); fit();
  const rel=e=>{const r=sec.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};

  const burst=(x,y,n=26,power=1)=>{ if(reduce)return;
    for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=(90+Math.random()*300)*power;
      sparks.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,life:0,max:600+Math.random()*700,r:2+Math.random()*4,c:T.colors[i%T.colors.length]})}
    kick()};

  const draw=t=>{
    ctx.clearRect(0,0,w,h); ctx.globalCompositeOperation='lighter'; ctx.lineCap='butt'; ctx.lineJoin='round';       /* butt: potongan garis tidak saling menumpuk -> tidak ada manik-manik */
    while(pts.length&&(pts[0]===null||t-pts[0].t>T.life))pts.shift();
    for(let i=2;i<pts.length;i++){const a=pts[i-2],b=pts[i-1],c=pts[i]; if(!a||!b||!c)continue;
      const k=1-(t-c.t)/T.life; if(k<=0)continue; const sp=Math.min(Math.hypot(c.x-b.x,c.y-b.y),46);
      const m1={x:(a.x+b.x)/2,y:(a.y+b.y)/2},m2={x:(b.x+c.x)/2,y:(b.y+c.y)/2};
      ctx.beginPath();ctx.moveTo(m1.x,m1.y);ctx.quadraticCurveTo(b.x,b.y,m2.x,m2.y);
      ctx.strokeStyle=`rgba(255,77,109,${.28*k})`;ctx.lineWidth=(10+sp*.25)*k;ctx.stroke();            /* cahaya lebar */
      ctx.strokeStyle=`rgba(255,${150+Math.round(105*k)},${170+Math.round(85*k)},${.9*k})`;ctx.lineWidth=(2+sp*.09)*k+.6;ctx.stroke();  /* inti terang */}
    for(let i=sparks.length-1;i>=0;i--){const s=sparks[i]; s.life+=16.7; if(s.life>=s.max){sparks.splice(i,1);continue}
      s.vy+=420*.0167; s.vx*=.985; s.x+=s.vx*.0167; s.y+=s.vy*.0167; const k=1-s.life/s.max;
      ctx.globalAlpha=k; ctx.fillStyle=s.c; ctx.beginPath(); ctx.arc(s.x,s.y,s.r*(.4+k*.6),0,6.283); ctx.fill()}
    ctx.globalAlpha=1;
    raf=(pts.length||sparks.length)?requestAnimationFrame(draw):0; if(!raf)ctx.clearRect(0,0,w,h)};
  const kick=()=>{if(!raf)raf=requestAnimationFrame(draw)};

  if(!reduce){
    sec.addEventListener('pointermove',e=>{ if(e.pointerType==='touch')return; const p=rel(e); pts.push({x:p.x,y:p.y,t:performance.now()}); ui.classList.add('drawn'); kick()},{passive:true});
    sec.addEventListener('pointerleave',()=>{pts.push(null)});
    sec.addEventListener('pointerdown',e=>{ if(e.target.closest('button,a'))return; const p=rel(e); burst(p.x,p.y,22)});
  }

  /* ---------- saat halaman tiba: tampilkan UI + ledakan kecil di belakang tulisan; ulangi tiap masuk lagi ---------- */
  let arrived=false;
  new IntersectionObserver(es=>es.forEach(e=>{
    if(e.intersectionRatio>=.55&&!arrived){arrived=true; ui.classList.add('in');
      setTimeout(()=>{const r=st.getBoundingClientRect(),s=sec.getBoundingClientRect(); burst(r.left-s.left+r.width/2,r.top-s.top+r.height*.5,80,1.45)},350)}
    else if(e.intersectionRatio===0){arrived=false; ui.classList.remove('in','drawn'); pts.length=0}
  }),{threshold:[0,.55]}).observe(sec);
})();
