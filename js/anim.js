/* =======================================================================
   ANIMASI HALAMAN — file terpisah dari assets.js, jadi PAGES-mu tidak tersentuh.
   Tulis aturan per halaman (p01-p23). Tiap aturan mencocokkan elemen lewat NAMA FILE gambar
   (tanpa ekstensi) atau selector CSS, lalu memberinya:
     in    animasi MASUK (jalan sekali tiap halaman muncul di layar)
     idle  animasi DIAM yang berulang terus setelah masuk
   OPSI ATURAN
     src:'Element-03'      cocokkan gambar ber-nama itu            sel:'.fg'   cocokkan elemen dengan selector CSS
                           (slot poster/KV = '.fg', judul = '.tx', blok info = '.nf')
     in:'zoom'             fade | rise | drop | left | right | zoom | zoomout | pop | spin | flip | blur | wipe
     idle:'float'          float | sway | pulse | drift | glow | spin
     dur:1.2               lama masuk (detik)            delay:.3     tunda masuk (detik)
     stagger:.12           tambahan tunda per elemen (untuk sel yang cocok banyak, mis. 4 poster berurutan)
     idleDur:5             lama 1 gerakan idle (detik)   ease:'...'   kurva gerak (CSS easing)
   ANIM_REPLAY=true  -> animasi diulang tiap halaman masuk layar lagi; false = hanya sekali.
   Gerakan dimatikan otomatis bila perangkat memakai pengaturan "kurangi gerakan".
   ======================================================================= */
const ANIM_REPLAY=true;
const ANIM={
  p01:[ /* COVER */
    {src:'Element-01', in:'fade', dur:1.8,            idle:'drift', idleDur:9},   // titik halftone: memudar, lalu bergeser pelan
    {src:'Element-02', in:'left', dur:1.1, delay:.5,  idle:'float', idleDur:5},   // toolbar Photoshop: masuk dari kiri, lalu melayang
    {src:'Element-03', in:'zoom', dur:1.2, delay:.25},                            // judul PORTFOLIO: membesar halus
  ],
  // p04:[ {sel:'.fg', in:'rise', stagger:.12} ],                                  // contoh: 4 poster naik satu per satu
};

/* ======================= MESIN — tidak perlu diubah ======================= */
(()=>{
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const E0='cubic-bezier(.2,.8,.2,1)';
  const IN={
    fade:o=>[{opacity:0},{opacity:o}],
    rise:o=>[{opacity:0,transform:'translateY(5em)'},{opacity:o,transform:'none'}],
    drop:o=>[{opacity:0,transform:'translateY(-5em)'},{opacity:o,transform:'none'}],
    left:o=>[{opacity:0,transform:'translateX(-9em)'},{opacity:o,transform:'none'}],
    right:o=>[{opacity:0,transform:'translateX(9em)'},{opacity:o,transform:'none'}],
    zoom:o=>[{opacity:0,transform:'scale(.82)'},{opacity:o,transform:'none'}],
    zoomout:o=>[{opacity:0,transform:'scale(1.2)'},{opacity:o,transform:'none'}],
    pop:o=>[{opacity:0,transform:'scale(.3)'},{opacity:o,transform:'none'}],
    spin:o=>[{opacity:0,transform:'rotate(-18deg) scale(.75)'},{opacity:o,transform:'none'}],
    flip:o=>[{opacity:0,transform:'perspective(50em) rotateY(75deg)'},{opacity:o,transform:'none'}],
    blur:o=>[{opacity:0,filter:'blur(1.4em)'},{opacity:o,filter:'blur(0)'}],
    wipe:o=>[{opacity:o,clipPath:'inset(0 100% 0 0)'},{opacity:o,clipPath:'inset(0 0 0 0)'}],
  };
  const IDLE={          /* memakai properti translate/rotate/scale terpisah agar tidak bentrok dengan animasi masuk */
    float:{kf:[{translate:'0 0'},{translate:'0 -1em'}]},
    sway:{kf:[{rotate:'-1.5deg'},{rotate:'1.5deg'}]},
    pulse:{kf:[{scale:1},{scale:1.04}]},
    drift:{kf:[{translate:'0 0'},{translate:'1.4em .9em'}]},
    glow:{kf:[{filter:'brightness(1)'},{filter:'brightness(1.25)'}]},
    spin:{kf:[{rotate:'0deg'},{rotate:'360deg'}],alt:false,ease:'linear',slow:8},
  };
  const base=s=>decodeURIComponent((s||'').split('?')[0].split('/').pop()).replace(/\.[a-z0-9]+$/i,'').toLowerCase();

  document.querySelectorAll('.s[data-page]').forEach(sec=>{
    const rules=ANIM[sec.dataset.page]; if(!rules||!rules.length)return;
    const regs=new Map(); let active=false;
    const target=el=>el.classList.contains('fi')?el.parentElement:el;       /* gambar di dalam slot -> animasikan slot-nya */

    const stop=r=>{r.a&&r.a.cancel();r.i&&r.i.cancel();r.a=r.i=null};
    const play=r=>{ stop(r); const ru=r.rule, k=ru.in?IN[ru.in]:null;
      if(ru.in&&!k){console.warn('[anim] animasi masuk tidak dikenal:',ru.in);return}
      const dur=(ru.dur||.9)*1000, dl=((ru.delay||0)+(ru.stagger||0)*r.idx)*1000;
      if(k)r.a=r.el.animate(k(r.o),{duration:dur,delay:dl,easing:ru.ease||(ru.in==='pop'?'cubic-bezier(.34,1.7,.5,1)':E0),fill:'both'});
      const id=ru.idle?IDLE[ru.idle]:null; if(ru.idle&&!id)console.warn('[anim] animasi idle tidak dikenal:',ru.idle);
      if(id){const T=(ru.idleDur||5)*1000*(id.slow||1);
        r.i=r.el.animate(id.kf,{duration:T,delay:dl+(k?dur:0),iterations:Infinity,direction:id.alt===false?'normal':'alternate',easing:id.ease||'ease-in-out'})}};
    const register=(el,rule,idx)=>{ if(regs.has(el))return;
      const o0=el.style.opacity, r={el,rule,idx,o:o0===''?1:+o0,a:null,i:null};
      if(rule.in)el.style.opacity='0';                                        /* sembunyi sampai giliran masuk */
      regs.set(el,r); if(active)play(r)};
    const scan=()=>rules.forEach(rule=>{ let els=[];
      if(rule.src){const k=String(rule.src).toLowerCase(); els=[...sec.querySelectorAll('img')].filter(i=>base(i.getAttribute('src'))===k).map(target)}
      if(rule.sel)els=els.concat([...sec.querySelectorAll(rule.sel)]);
      els.forEach((el,i)=>register(el,rule,i))});

    new IntersectionObserver(es=>es.forEach(e=>{
      if(e.intersectionRatio>=.35&&!active){active=true;regs.forEach(play)}
      else if(e.intersectionRatio===0&&active&&ANIM_REPLAY){active=false;regs.forEach(stop)}
    }),{threshold:[0,.35]}).observe(sec);
    new MutationObserver(scan).observe(sec,{childList:true,subtree:true});    /* gambar dimuat belakangan -> tetap ikut teranimasi */
    scan();
  });
})();
