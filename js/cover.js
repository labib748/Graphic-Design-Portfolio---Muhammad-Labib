/* =======================================================================
   COVER VERSI BARU (khusus halaman p01) — digambar dengan kode, tanpa aset gambar.
   COVER_V2=false  -> kembali ke desain dari asetmu (Element-01/02/03).
   Teks, kontak & warna diubah di blok T di bawah.
   ======================================================================= */
const COVER_V2=true;

(()=>{
  const sec=document.querySelector('.s[data-page=p01]'); if(!COVER_V2||!sec)return;
  const st=sec.querySelector('.st');

  /* ---------- TEKS, KONTAK & PENGATURAN (ubah di sini) ---------- */
  const T={
    eyebrow:'PORTFOLIO — 2026', first:'Muhammad', last:'Labib', role:'2D GRAPHIC DESIGNER',
    chips:['Poster Design','Branding','Key Visual'],
    rings:true,                                              // lingkaran berputar di belakang kartu (false = hilangkan)
    card:{ kicker:'MY SOCIAL MEDIA', title:['Let’s','Connect'], hint:'TAP TO OPEN' },
    back:{ kicker:'MY CONTACT', title:'Let’s talk', button:'Back' },
    /* GANTI dengan akun aslimu: i = ikon (ig | be | in | wa | ml), n = nama, v = tulisan yang tampil, u = tautan */
       contacts:[
      {i:'ig', n:'Instagram', v:'@amerta_2615',               u:'https://instagram.com/amerta_2615'},
      {i:'in', n:'LinkedIn',  v:'Muhammad Labib',             u:'https://www.linkedin.com/in/muhammad-labib-4a1134288/'},
      {i:'wa', n:'WhatsApp',  v:'+62 831-0210-0348',          u:'https://wa.me/6283102100348'},
      {i:'ml', n:'Email',     v:'muhammadlabib748@gmail.com', u:'mailto:muhammadlabib748@gmail.com'},
    ],
  };

  const E=px=>`calc(var(--u)*${(px/14.56).toFixed(4)})`;        /* px kanvas 1456x819 -> ikut skala halaman (var(--u) = 1% lebar halaman) */
  const IC={
    ig:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".9" fill="currentColor" stroke="none"/>',
    be:'<text x="12" y="16.2" text-anchor="middle" font-size="11.5" font-weight="800" font-family="Montserrat,sans-serif" fill="currentColor" stroke="none">Bē</text>',
    in:'<text x="12" y="16.2" text-anchor="middle" font-size="12" font-weight="800" font-family="Montserrat,sans-serif" fill="currentColor" stroke="none">in</text>',
    wa:'<path d="M4 20l1.3-3.9A8.2 8.2 0 1 1 8.2 19z"/><path d="M9.2 9.3c.3 2.5 2.5 4.6 5.4 5.4l1-1.3-1.9-1-.8.8c-.9-.4-1.7-1.2-2.1-2.1l.8-.8-1-1.9z" fill="currentColor" stroke="none"/>',
    ml:'<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="M4.2 7.2l7.8 5.8 7.8-5.8"/>',
    go:'<path d="M7 17L17 7M9 7h8v8"/>', rot:'<path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v4h-4"/>',
  };
  const svg=(k,cls='ic')=>`<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;

  /* ---------- gaya ---------- */
  const noise="<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 .9 0 0 0 -.3'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='.16'/></svg>";
  const css=`
  .s.cv2 .bg,.s.cv2 .ly{display:none!important}
  .s.cv2{background:url("data:image/svg+xml,${noise.replace(/"/g,"'")}"),
    radial-gradient(ellipse 55% 78% at 75% 60%,rgba(224,24,63,.52),rgba(224,24,63,0) 64%),
    radial-gradient(ellipse 42% 58% at 4% 2%,rgba(130,14,44,.55),rgba(130,14,44,0) 62%),
    radial-gradient(ellipse 30% 42% at 98% 102%,rgba(255,77,109,.25),rgba(255,77,109,0) 60%),#07030a}
  .cv{position:absolute;inset:0;pointer-events:none;--mx:0;--my:0;color:#fff;font-family:Montserrat,sans-serif}
  .cv .px{position:absolute;inset:0;translate:calc(var(--mx)*var(--d)*1px) calc(var(--my)*var(--d)*1px);transition:translate .4s ease-out}
  .cv svg.bgs{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cv .abs{position:absolute;white-space:nowrap}
  /* --- keadaan awal (tersembunyi) --- */
  .cv .dr{stroke-dasharray:1;stroke-dashoffset:1}
  .cv .ln{display:block;overflow:hidden;padding:.05em 0 .12em}
  .cv .ln>span{display:block;transform:translateY(115%)}
  .cv .fu,.cv .ring,.cv .card{opacity:0}
  .cv .eb i{display:block;height:1px;width:${E(78)};background:linear-gradient(90deg,#ff5a78,transparent);transform:scaleX(0);transform-origin:left}
  .cv .ring{transform-box:fill-box;transform-origin:center}
  /* --- masuk (jalan tiap halaman muncul di layar) --- */
  .cv.play .frame,.cv.play .mk{animation:cvdraw 1.6s cubic-bezier(.6,0,.2,1) .05s both}
  .cv.play .ln>span{animation:cvup 1.15s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(.4s + var(--i)*.15s)}
  .cv.play .eb i{animation:cvx 1.1s cubic-bezier(.2,.8,.2,1) .6s both}
  .cv.play .fu{animation:cvfu .95s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(.35s + var(--i)*.11s)}
  .cv.play .ring{animation:cvring 1.5s cubic-bezier(.2,.8,.2,1) both,var(--sp,cvspin) 90s linear 1.8s infinite;animation-delay:calc(.15s + var(--i)*.16s),1.8s}
  .cv.play .card{animation:cvcard 1.45s cubic-bezier(.22,1.15,.3,1) both;animation-delay:calc(.65s + var(--i)*.17s)}
  .cv.play .fl{animation:cvfloat 6.5s ease-in-out 2.4s infinite alternate}
  .cv.play .f2{animation-duration:8s;animation-delay:3s}.cv.play .f3{animation-duration:7.2s;animation-delay:3.5s}
  .cv.play .dot{animation:cvscroll 2.2s ease-in-out 2.4s infinite}
  @keyframes cvdraw{to{stroke-dashoffset:0}}
  @keyframes cvup{from{transform:translateY(115%)}to{transform:none}}
  @keyframes cvx{to{transform:none}}
  @keyframes cvfu{from{opacity:0;transform:translateY(1.4em)}to{opacity:1;transform:none}}
  @keyframes cvring{from{opacity:0;transform:scale(.55) rotate(-40deg)}to{opacity:1;transform:none}}
  @keyframes cvspin{to{transform:rotate(360deg)}}
  @keyframes cvspinr{to{transform:rotate(-360deg)}}
  @keyframes cvcard{from{opacity:0;transform:rotate(0deg) translate(0,0) scale(.72)}to{opacity:1;transform:rotate(var(--r)) translate(var(--tx),var(--ty)) scale(1)}}
  @keyframes cvfloat{from{transform:translateY(${E(-7)})}to{transform:translateY(${E(9)})}}
  @keyframes cvscroll{0%{transform:translateY(0);opacity:0}25%{opacity:1}75%{opacity:1}100%{transform:translateY(${E(34)});opacity:0}}
  /* --- tipografi kiri --- */
  .cv .name{font-family:Montserrat,sans-serif;font-weight:800;line-height:1;letter-spacing:-.03em;margin:0}
  .cv .name .l2>span{background:linear-gradient(95deg,#ff6a86 5%,#e0183f 55%,#a3123a);-webkit-background-clip:text;background-clip:text;color:transparent}
  .cv .chip{display:inline-block;border:1px solid rgba(255,255,255,.3);border-radius:99px;font-weight:600;color:rgba(255,255,255,.92);background:rgba(255,255,255,.04)}
  .cv a.sc{pointer-events:auto;text-decoration:none;color:rgba(255,255,255,.75);display:flex;align-items:center;gap:1.1em}
  .cv .rail{position:relative;display:block;width:1px;height:${E(48)};background:rgba(255,255,255,.22);overflow:visible}
  .cv .dot{position:absolute;left:-2px;top:0;width:5px;height:5px;border-radius:50%;background:#ff4d6d;box-shadow:0 0 .8em #ff4d6d;opacity:0}
  /* --- kartu --- */
  .cv .fl,.cv .card{position:absolute}
  .cv .fl{left:${E(1060)};top:${E(440)};width:0;height:0}
  .cv .card{left:calc(var(--w)/-2);top:calc(var(--h)/-2);width:var(--w);height:var(--h)}
  .cv .face{position:absolute;inset:0;border-radius:var(--rd);border:1px solid rgba(255,255,255,.2);overflow:hidden;box-shadow:0 ${E(26)} ${E(60)} rgba(0,0,0,.5)}
  .cv .sd .face{background:var(--bgc)}
  .cv .sd svg{position:absolute;inset:0;width:100%;height:100%}
  .cv .hv{position:absolute;inset:0;perspective:${E(1500)};transition:transform .35s cubic-bezier(.2,.8,.2,1);pointer-events:auto;cursor:pointer}
  .cv .hv:hover{transform:scale(1.035)}
  .cv .flp{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .85s cubic-bezier(.3,1.15,.4,1)}
  .cv .hv.flipped .flp{transform:rotateY(180deg)}
  .cv .front,.cv .back{-webkit-backface-visibility:hidden;backface-visibility:hidden}
  .cv .front{background:linear-gradient(150deg,#ff4d6d,#d8143c 52%,#6e0c26);padding:${E(26)};display:flex;flex-direction:column;outline:none}
  .cv .front:focus-visible{box-shadow:0 0 0 3px #ffd2da,0 ${E(26)} ${E(60)} rgba(0,0,0,.5)}
  .cv .front::after{content:"";position:absolute;right:${E(-80)};top:${E(-80)};width:${E(210)};height:${E(210)};border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.28),rgba(255,255,255,0) 68%);pointer-events:none}
  .cv .kick{font:600 ${E(11)}/1 Montserrat;letter-spacing:.3em;color:rgba(255,255,255,.82)}
  .cv .ttl{font:800 ${E(46)}/1.02 Montserrat;letter-spacing:-.03em;margin-top:${E(18)}}
  .cv .icons{display:flex;gap:${E(10)};margin-top:auto}
  .cv .icons span{width:${E(40)};height:${E(40)};border-radius:50%;background:rgba(255,255,255,.17);border:1px solid rgba(255,255,255,.38);display:grid;place-items:center}
  .cv .icons .ic{width:${E(20)};height:${E(20)}}
  .cv .hint{display:flex;align-items:center;gap:${E(10)};margin-top:${E(22)};font:600 ${E(11)}/1 Montserrat;letter-spacing:.28em;color:#fff}
  .cv .hint .ic{width:${E(16)};height:${E(16)};animation:cvnudge 2.6s ease-in-out infinite}
  @keyframes cvnudge{0%,70%,100%{transform:none}85%{transform:rotate(180deg)}}
  .cv .ic{fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
  .cv .back{transform:rotateY(180deg);background:linear-gradient(165deg,#2c0c18,#12050a);padding:${E(22)};display:flex;flex-direction:column;min-width:0}
  .cv .back .ttl{font-size:${E(22)};margin-top:${E(8)}}
  .cv .rows{display:grid;gap:${E(6)};margin-top:${E(13)};min-width:0}
  .cv .rows a{display:flex;align-items:center;gap:${E(10)};padding:${E(7)} ${E(10)};border-radius:${E(11)};min-width:0;text-decoration:none;color:#fff;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);transition:background .2s,border-color .2s,transform .2s}
  .cv .rows a:hover,.cv .rows a:focus-visible{background:rgba(224,24,63,.28);border-color:rgba(255,90,120,.7);transform:translateX(${E(3)});outline:none}
  .cv .rows .ib{flex:none;width:${E(30)};height:${E(30)};border-radius:50%;background:linear-gradient(145deg,#ff4d6d,#c4123a);display:grid;place-items:center}
  .cv .rows .ib .ic{width:${E(17)};height:${E(17)}}
  .cv .rows a>span:nth-child(2){min-width:0;flex:1;overflow:hidden}
  .cv .rows b{display:block;font:600 ${E(9)}/1 Montserrat;letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.55)}
  .cv .rows i{display:block;font:600 ${E(12.5)}/1.15 Montserrat;font-style:normal;margin-top:${E(4)};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .cv .rows .go{flex:none;width:${E(14)};height:${E(14)};opacity:.55}
  .cv .bk{margin-top:auto;align-self:flex-start;background:none;border:0;color:rgba(255,255,255,.7);font:600 ${E(11)}/1 Montserrat;letter-spacing:.24em;text-transform:uppercase;cursor:pointer;padding:${E(6)} 0;display:flex;align-items:center;gap:${E(8)}}
  .cv .bk:hover,.cv .bk:focus-visible{color:#ff5a78;outline:none}
  .cv .bk .ic{width:${E(14)};height:${E(14)}}
  @media(prefers-reduced-motion:reduce){
    .cv *{animation:none!important;transition:none!important}
    .cv .dr{stroke-dashoffset:0}.cv .ln>span,.cv .eb i{transform:none}
    .cv .fu,.cv .ring{opacity:1}
    .cv .card{opacity:1;transform:rotate(var(--r)) translate(var(--tx),var(--ty))}
  }`;
  const style=document.createElement('style'); style.textContent=css; document.head.appendChild(style);

  /* ---------- isi ---------- */
  const C={x:1060,y:440};
  const sideSvg=(inner)=>`<svg viewBox="0 0 236 330" aria-hidden="true">${inner}</svg>`;
  const rings=T.rings?`<div class="px c-rg" style="--d:10"><svg class="bgs" viewBox="0 0 1456 819" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <g transform="translate(${C.x} ${C.y})" fill="none">
      <circle class="ring" style="--i:0;--sp:cvspin" r="300" stroke="rgba(255,255,255,.13)" stroke-width="9" stroke-dasharray="1.2 16"/>
      <circle class="ring" style="--i:1;--sp:cvspinr" r="248" stroke="rgba(255,255,255,.2)" stroke-width="1.2" stroke-dasharray="2 9"/>
      <circle class="ring" style="--i:2;--sp:cvspin" r="196" stroke="rgba(255,77,109,.7)" stroke-width="1.4" stroke-dasharray="330 70 120 70"/>
    </g></svg></div>`:'';
  const art=`
  <div class="px c-fr" style="--d:-5"><svg class="bgs" viewBox="0 0 1456 819" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <rect class="frame dr" pathLength="1" x="36" y="100" width="1384" height="683" fill="none" stroke="rgba(255,255,255,.17)"/>
    <path class="mk dr" pathLength="1" d="M28 100h16M36 92v16M1412 100h16M1420 92v16M28 783h16M36 775v16M1412 783h16M1420 775v16" fill="none" stroke="#ff5a78" stroke-width="1.4"/>
  </svg></div>
  ${rings}
  <div class="px c-cd" style="--d:22">
    <!-- kartu kanan (belakang) -->
    <div class="fl f3"><div class="card sd" style="--i:0;--w:${E(236)};--h:${E(330)};--rd:${E(22)};--r:12deg;--tx:${E(112)};--ty:${E(-10)};--bgc:linear-gradient(160deg,#8a1233,#2a0814)"><div class="face">${sideSvg(`
      <circle cx="118" cy="150" r="66" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2"/><circle cx="118" cy="150" r="40" fill="rgba(255,255,255,.14)"/>
      <rect x="30" y="256" width="120" height="8" rx="4" fill="rgba(255,255,255,.28)"/><rect x="30" y="274" width="76" height="8" rx="4" fill="rgba(255,255,255,.16)"/>`)}</div></div></div>
    <!-- kartu kiri (belakang) -->
    <div class="fl f2"><div class="card sd" style="--i:1;--w:${E(236)};--h:${E(330)};--rd:${E(22)};--r:-11deg;--tx:${E(-112)};--ty:${E(20)};--bgc:linear-gradient(150deg,#3a0d1b,#120509)"><div class="face">${sideSvg(`
      <path d="M118 84 L186 202 H50 Z" fill="#e0183f"/><path d="M118 84 L186 202 H50 Z" fill="none" stroke="rgba(255,255,255,.5)" transform="translate(12 12)"/>
      <rect x="30" y="256" width="120" height="8" rx="4" fill="rgba(255,255,255,.28)"/><rect x="30" y="274" width="76" height="8" rx="4" fill="rgba(255,255,255,.16)"/>`)}</div></div></div>
    <!-- kartu tengah (fokus): klik untuk membalik -->
    <div class="fl"><div class="card" style="--i:2;--w:${E(276)};--h:${E(388)};--rd:${E(24)};--r:0deg;--tx:0px;--ty:0px"><div class="hv" id="cvcard">
      <div class="flp">
        <div class="face front" role="button" tabindex="0" aria-expanded="false" aria-label="${T.card.kicker}. Press to open my contacts">
          <div class="kick">${T.card.kicker}</div>
          <div class="ttl">${T.card.title.join('<br>')}</div>
          <div class="icons">${T.contacts.slice(0,4).map(c=>`<span>${svg(c.i)}</span>`).join('')}</div>
          <div class="hint">${svg('rot')}${T.card.hint}</div>
        </div>
        <div class="face back">
          <div class="kick" style="color:#ff5a78">${T.back.kicker}</div>
          <div class="ttl">${T.back.title}</div>
          <div class="rows">${T.contacts.map(c=>`<a href="${c.u}" ${/^https?:/.test(c.u)?'target="_blank" rel="noopener"':''}><span class="ib">${svg(c.i)}</span><span><b>${c.n}</b><i>${c.v.replace('@','<wbr>@')}</i></span>${svg('go','ic go')}</a>`).join('')}</div>
          <button class="bk" type="button">${svg('rot')}${T.back.button}</button>
        </div>
      </div></div></div></div>
  </div>
  <div class="px c-tx" style="--d:7">
    <div class="abs eb" style="left:${E(120)};top:${E(228)};display:flex;align-items:center;gap:${E(22)};font:600 ${E(17)}/1 Montserrat;letter-spacing:.42em;color:#ff5a78"><span class="fu" style="--i:1">${T.eyebrow}</span><i></i></div>
    <h2 class="abs name" aria-hidden="true" style="left:${E(116)};top:${E(262)};font-size:${E(96)}"><span class="ln"><span style="--i:0">${T.first}</span></span><span class="ln l2"><span style="--i:1">${T.last}</span></span></h2>
    <div class="abs fu c-rl" style="--i:4;left:${E(120)};top:${E(486)};font:600 ${E(17)}/1 Montserrat;letter-spacing:.5em;color:rgba(255,255,255,.88)">${T.role}</div>
    <div class="abs c-ch" style="left:${E(120)};top:${E(538)};display:flex;gap:${E(14)}">${T.chips.map((c,i)=>`<span class="chip fu" style="--i:${5+i};font-size:${E(13)};padding:${E(11)} ${E(22)}">${c}</span>`).join('')}</div>
    <a class="abs sc fu" href="#about" aria-label="Scroll to About Me" style="--i:9;left:${E(120)};top:${E(706)};font:600 ${E(11)}/1 Montserrat;letter-spacing:.4em"><span class="rail"><span class="dot"></span></span>SCROLL</a>
  </div>`;
  const cv=document.createElement('div'); cv.className='cv'; cv.innerHTML=art; st.prepend(cv); sec.classList.add('cv2');

  /* ---------- kartu tengah: klik = berbalik ---------- */
  const hv=cv.querySelector('#cvcard'), front=hv.querySelector('.front'), back=hv.querySelector('.back');
  const flip=v=>{hv.classList.toggle('flipped',v);front.inert=v;back.inert=!v;front.setAttribute('aria-expanded',v)};
  flip(false);
  front.addEventListener('click',()=>flip(true));
  front.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip(true)}});
  back.addEventListener('click',e=>{if(!e.target.closest('a'))flip(false)});
  hv.addEventListener('keydown',e=>{if(e.key==='Escape'&&hv.classList.contains('flipped')){flip(false);front.focus()}});

  /* ---------- jalankan animasi saat halaman terlihat; ulangi tiap masuk lagi ---------- */
  new IntersectionObserver(es=>es.forEach(e=>{
    if(e.intersectionRatio>=.25)cv.classList.add('play'); else if(e.intersectionRatio===0){cv.classList.remove('play');flip(false)}
  }),{threshold:[0,.25]}).observe(sec);

  /* ---------- parallax halus mengikuti kursor ---------- */
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)
    addEventListener('pointermove',e=>{const r=st.getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight)return;
      const cl=v=>Math.max(-1,Math.min(1,v));
      cv.style.setProperty('--mx',cl(((e.clientX-r.left)/r.width-.5)*2)); cv.style.setProperty('--my',cl(((e.clientY-r.top)/r.height-.5)*2))},{passive:true});
})();