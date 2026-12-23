const W=1456, H=819, DEV=false;
const bg   =(src,o={})=>({src,bleed:true,fit:'cover',z:0,...o});
const edge =(src,o={})=>({src,bleed:true,top:true,fit:'fill',z:2,...o});   // top:true = di ATAS dot & isi halaman; top:false = di bawah (tingkat latar)
const slot =(src,x,y,w,h,o={})=>({src,x,y,w,h,slot:true,r:16,shadow:true,...o});
const at   =(src,x,y,w,h,o={})=>({src,x,y,w,h,...o});
const full =(src,o={})=>({src,x:0,y:0,w:W,h:H,...o});
const title=(txt,x,y,o={})=>({txt,x,y,size:40,font:'serif',...o});
const info =(x,y,rows,o={})=>({info:rows,x,y,size:14,w:340,gap:52,...o});
const proj =(p,c,r='Design Adaptations & Derivatives (digital assets)',t='Adobe Photoshop, Adobe Illustrator')=>
  [['doc','Project',p],['target','Client',c],['clock','My Role',r],['pen','Tools',t]];

const RED_EDGE=edge('t-poster');                                    // cahaya tepi merah
const POSTER=(f,x)=>slot(f,x,182,309,549,{r:18});                   // kartu poster 309x549
const KV=f=>slot(f,44,163,990,556);                                 // key visual
const KV_HEAD=title('Key Visual',42,105);
const DERIV=(t,y=88)=>title(t,40,y,{size:36,lh:1.05});

const PAGES={
  p01:{ /* COVER */ layers:[
     bg('latar-cover'), edge('t-poster'),
     full('Element-02', {z:-1}),
     full('Element-01', {z:-1}),
     , at('Element-03',0,0,W,H)
  ]},
  p02:{ /* ABOUT ME  (foto labib.jpg sudah ada; tambah elemen lain dengan lamp:true agar ikut lampu) */ layers:[
    at(100,100,200,null,{lamp:true,delay:.5}),
    
  ]},
  p03:{ /* PEMBATAS: POSTER FOLIO */ layers:[RED_EDGE
    , bg('bg'), 
    full('Element-01', {z:-1}),
     , at('tulisan-poster-folio',0,0,W,H)
  ]},
  p04:{ /* POSTER 1 */ layers:[RED_EDGE,
    , bg('bg'),  
    POSTER('poster-01',56),POSTER('poster-02',401),POSTER('poster-03',747),POSTER('poster-04',1092)]},
  p05:{ /* POSTER 2 */ layers:[RED_EDGE,
    , bg('bg'), 
    POSTER('poster-05',56),POSTER('poster-06',401),POSTER('poster-07',747),POSTER('poster-08',1092)]},
  p06:{ /* POSTER 3 */ layers:[RED_EDGE,
    , bg('bg'), 
    POSTER('poster-09',56),POSTER('poster-10',401),POSTER('poster-11',747),POSTER('poster-12',1092)]},

  p07:{ /* PEMBATAS: Project: Event Branding */ layers:[
      bg('Element-04'), edge('Element-08'),
      full('Element-09', {z:-1}),
      , at('tulisan-project-folio',0,0,W,H)
  ]},

  p08:{ /* PHILIPS — key visual */ layers:[KV_HEAD,KV('philips-kv'),
    bg('Element-04'), edge('Element-08'),
    info(1095,292,proj('Philips Retailer Gathering 2026','Philips Retailer Gathering 2026'))]},
  p09:{ /* PHILIPS — countdown */ layers:[DERIV('Derivative Design<br>Countdown Design',100),
    bg('Element-12'), edge('Element-08'),
    slot('philips-cd-2',180,216+50,305,537),slot('philips-cd-5',576,216+50,305,537),slot('philips-cd-tomorrow',972,216+50,305,537)]},
  p10:{ /* PHILIPS — countdown + welcome screen */ layers:[DERIV('Derivative Design<br>Countdown Design',100),
    bg('Element-04'), edge('Element-08'),
    slot('philips-cd-invit',180,216,305,537),slot('philips-welcome',623,297,638,451)]},

  p11:{ /* VIVO — key visual */ text:'#222', layers:[KV_HEAD,KV('vivo-kv'),
    bg('Element-14'), edge('Element-13'),
    info(1095,282,proj('Vivo Launching X300 Pro','Vivo'))]},
  p12:{ /* VIVO — invitation / hanging banner / teaser */ text:'#222', layers:[DERIV('Derivative Design',84),
    bg('Element-14'), edge('Element-13'),
    slot('vivo-invitation',225,163,298,529,{cap:'Invitation'}),
    slot('vivo-hanging',569,124,270,607,{cap:'Hanging Banner'}),
    slot('vivo-teaser',885,163,298,529,{cap:'Teaser'})]},

  p13:{ /* BRILIAN — key visual */ layers:[KV_HEAD,KV('bukber-kv'),
    bg('Element-16'), edge('Element-15'),
    info(1095,292,proj('Internal Event Brilian Indonesia','Brilian Indonesia','2D Designer & Committee'))]},
  p14:{ /* BRILIAN — poster */ layers:[title('Poster',112,100),
    bg('Element-16'), edge('Element-15'),
    slot('bukber-talent',113,173,382,538),slot('bukber-invite',540,133,345,614),slot('bukber-cast',924,173,381,538)]},
  p15:{ /* BRILIAN — winner design & backdrop */ layers:[title('Winner design & Backdrop',88,98,{size:38}),
    bg('Element-16'), edge('Element-15'),
    slot('bukber-win-male',89,164,393,279),   slot('bukber-win-female',505,164,394,279), slot('bukber-sign',922,164,446,279),
    slot('bukber-win-games',89,466,393,279),  slot('bukber-win-talent',505,466,394,279), slot('bukber-backdrop',922,466,446,279)]},

  p16:{ /* KOHLER — key visual */ layers:[KV_HEAD,KV('kohler-kv'),
    bg('Element-17'), 
    info(1095,287,proj('Where Design Minds Meet','Kohler'))]},
    
  p17:{ /* KOHLER — invitation (3 layout) */ layers:[DERIV('Derivative Design',84),
    bg('Element-17'), 
    slot('kohler-layout',225,163,298,529,{cap:'Invitation<br>Layouting'}),
    slot('kohler-confirm',569,138,270,580,{cap:'Invitation<br>(Confirmation Layout)'}),
    slot('kohler-speaker',885,163,298,529,{cap:'Invitation<br>with Speaker layout'})]},

  p18:{ /* BMW — key visual */ text:'#111', layers:[KV_HEAD,KV('bmw-kv'),
    bg('Element-18'), 
    info(1095,282,proj('BMW Make Life A Ride','BMW Motorrad'))]},
  p19:{ /* BMW — A board (6) */ text:'#111', layers:[DERIV('Derivative Design – A Board',84),
    bg('Element-18'), 
    slot('bmw-board-1',66,185,427,213,{r:12}),slot('bmw-board-2',514,185,427,213,{r:12}),slot('bmw-board-3',963,185,427,213,{r:12}),
    slot('bmw-board-4',66,421,427,213,{r:12}),slot('bmw-board-5',514,421,427,213,{r:12}),slot('bmw-board-6',963,421,427,213,{r:12})]},

  p20:{ /* PEMBATAS: Academic Projects */ layers:[
    bg('Element-04'), edge('Element-20'),
    full('Element-21', {z:-1}),
    , at('Element-22',0,0,W,H)
    ]},
  
  p21:{ /* AQUA SWEEPER — key visual */ layers:[slot('aqua-kv',44,165,990,553,{r:10}),
    bg('Element-19'), 
    info(1095,250,[['doc','Project','AQUA SWEEPER'],['target','Theme','Below The Water'],['clock','My Role','Artist & Game Designer'],
                   ['pen','Tools','Adobe Photoshop & Aseprite'],['book','Subject','Intelligent Game Development']],{gap:36})]},
  p22:{ /* AQUA SWEEPER — sprite & UI */ layers:[
    bg('Element-19'), 
    slot('aqua-cards',49,169,505,197,{panel:true,capIn:true,r:20,shadow:false,cap:'Weapon Upgrade Card'}),
    slot('aqua-bars',584,169,505,197,{panel:true,capIn:true,r:20,shadow:false,cap:'HP & EXP Bar'}),
    slot('aqua-icons',1124,169,283,481,{panel:true,capIn:true,r:20,shadow:false,cap:'Sprite Icon'}),
    slot('aqua-submarine',49,398,505,252,{panel:true,capIn:true,r:20,shadow:false,cap:'Submarine Character Spritesheet'}),
    slot('aqua-enemy',584,398,505,252,{panel:true,capIn:true,r:20,shadow:false,cap:'Enemy Character Spritesheet'})]},
  p23:{ /* THANK YOU */ layers:[
    bg('Element-19'), 
    , at('Element-23',0,0,W,H)
    , edge('Element-21'),
    ]},
};


/* =======================================================================
   GRUP HALAMAN — halaman dalam 1 grup tampil menyatu seperti 1 halaman panjang.
   Antar grup tetap patah (potong tegas).
     bg    = 1 gambar latar yang DIBENTANGKAN melintasi seluruh tinggi grup (gradasi halus paling cocok)
     edge  = cahaya tepi (1 file atau daftar ['a','b']) dibentangkan melintasi seluruh tinggi grup
     color = warna dasar polos (opsional)
   Untuk halaman yang ikut grup, bg(...) dan edge(...) di PAGES DIGANTI oleh bg/edge grup ini
   (supaya tidak ada sambungan). Mau tetap dipasang per-halaman? tambahkan {keep:true}: edge('x',{keep:true}).
   Mengubah isi grup: edit daftar pages. Halaman yang tidak ada di grup mana pun (p01, p02) berdiri sendiri.
   ======================================================================= */
const GROUPS=[
  {pages:['p03','p04','p05','p06'], bg:'bg',          edge:['t-poster']},   // Poster
  {pages:['p07','p08','p09','p10'], bg:'Element-04',  edge:'Element-08'},                // Event Branding + Philips
  {pages:['p11','p12'],             bg:'Element-14',  edge:'Element-13'},                // Vivo
  {pages:['p13','p14','p15'],       bg:'Element-16',  edge:'Element-15'},                // Brilian
  {pages:['p16','p17'],             bg:'Element-17'},                                     // Kohler
  {pages:['p18','p19'],             bg:'Element-18'},                                     // BMW
  {pages:['p20','p21','p22','p23'], bg:'Element-19',  edge:'Element-20'},                // Academic + Aqua + Thank You
];

/* =======================================================================
   ABOUT ME — orang + ikon aplikasi (dipakai saat tali lampu ditarik)
   Taruh file di assets/ dengan nama sama seperti nama layer-mu:
     profil.png  Photoshop-icon.png  Illustrator-icon.png  Canva-icon.png  Indesign-icon.png
   CARA EKSPOR dari Photoshop (supaya posisi asli terbaca otomatis):
     File > Export > Layers to Files  ->  HILANGKAN centang "Trim Layers"  ->  Run
     (tiap layer jadi PNG seukuran kanvas penuh; kode memotong & menaruhnya sendiri).
     Kalau diekspor terpotong rapat (Quick Export biasa), isi x,y (pusat ikon) / x,y,w,h (orang) di bawah.
   ANIMASI in (saat lampu nyala) & out (saat lampu mati), bebas dipasangkan:
     'rise' naik dari bawah | 'drop' turun dari atas | 'left' dari kiri | 'right' dari kanan
     'zoom' membesar/mengecil | 'spin' berputar | 'pop' membal | 'flip' membalik | 'fade' memudar
   delay = tunda masuk (detik), outDelay = tunda keluar, dur = lama (detik), speed = kecepatan orbit ikon itu (1 = normal)
   out:'reverse' = animasi keluar kebalikan persis dari animasi masuknya (naik masuk -> turun keluar)
   LAPISAN: ikon & orang selalu BERADA DI BELAKANG teks About (teks tidak pernah tertutup), ikon tidak transparan
   ORBIT: aspect = lonjong lingkaran (lebar/tinggi), period = detik per putaran, dir = 1 searah jarum jam / -1 berlawanan,
          scale = perbesar/perkecil lingkaran, scale = perbesar/perkecil lingkaran, center:{x,y} = pusat orbit (bawaan: tengah badan dari profil.png)
   ======================================================================= */
const ABOUT={
  person:{src:'profil', in:'rise', out:'reverse', delay:0, dur:1.1},   // out:'reverse' = kebalikan persis dari animasi masuk
  orbit:{aspect:2.2, period:30, dir:1, scale:1},          // center:{x:728,y:470},
  icons:[
    {src:'Photoshop-icon',   label:'Photoshop · 80%',   in:'left',  out:'spin',  delay:.30},
    {src:'Illustrator-icon', label:'Illustrator · 80%', in:'right', out:'zoom',  delay:.45},
    {src:'Canva-icon',       label:'Canva · 60%',       in:'pop',   out:'spin',  delay:.60},
    {src:'Indesign-icon',    label:'InDesign · 60%',    in:'drop',  out:'right', delay:.75},
  ]
};

/* ======================= MESIN — tidak perlu diubah ======================= */
const EXTS=['png','webp','jpg'], FONTS={serif:'"Bodoni Moda",serif',sans:'Montserrat,sans-serif',display:'Anton,sans-serif',poppins:'Poppins,sans-serif'};
const load=(src,ok,miss)=>{
  const list=/\.[a-z0-9]{3,4}$/i.test(src)?[src]:EXTS.map(e=>src+'.'+e);
  const t=i=>{ if(i>=list.length){miss&&miss();return}
    const im=new Image(); im.onload=()=>ok(im); im.onerror=()=>t(i+1); im.src='assets/'+list[i]; };
  t(0);
};
const em=px=>px/14.56+'em';                       /* 1 px kanvas = 1/14.56 em (1em = 1% lebar halaman) */
const box=(s,L,w,h)=>{s.left=(L.x||0)/W*100+'%';s.top=(L.y||0)/H*100+'%';if(w!=null)s.width=w/W*100+'%';if(h!=null)s.height=h/H*100+'%'};
const common=(el,L)=>{const s=el.style;s.zIndex=L.z??1;
  if(L.o!=null)s.opacity=L.o; if(L.blend)s.mixBlendMode=L.blend; if(L.rotate)s.rotate=L.rotate+'deg'; if(L.flip)s.scale='-1 1';
  if(L.delay!=null)s.setProperty('--d',L.delay+'s'); if(L.r!=null)s.borderRadius=em(L.r); if(L.shadow)s.boxShadow='0 .8em 2em rgba(0,0,0,.45)'};

const imgLayer=(L,im)=>{                           /* gambar bebas / latar */
  im.className='ly'; im.alt=L.alt||''; im.draggable=false; im.style.objectFit=L.fit||'fill'; common(im,L);
  if(!L.bleed){const sc=L.scale||1,nw=im.naturalWidth/sc,nh=im.naturalHeight/sc;
    const w=L.w??nw,h=L.h??(L.w!=null?L.w*im.naturalHeight/im.naturalWidth:nh); box(im.style,L,w,h)}
  return im};
const slotEl=(L,im)=>{                             /* gambar konten + keterangan + placeholder */
  const d=document.createElement('figure'); d.className='ly fg'+(L.panel?' panel':'')+(im?'':' miss'); d.dataset.n='assets/'+L.src;
  box(d.style,L,L.w,L.h); common(d,L);
  if(im){im.className='fi';im.alt=L.alt||(L.cap||L.src).replace(/<[^>]+>/g,' ');im.draggable=false;im.style.objectFit=L.fit||(L.panel?'contain':'cover');d.appendChild(im)}
  if(L.cap){const c=document.createElement('figcaption');c.className='cp'+(L.capIn?' in':'');c.innerHTML=L.cap;c.style.fontSize=em(L.capSize||26);d.appendChild(c)}
  return d};
const textEl=L=>{
  const d=document.createElement('div'); d.className='ly tx'; d.innerHTML=L.txt; box(d.style,L,L.w); common(d,L);
  Object.assign(d.style,{fontSize:em(L.size),fontFamily:FONTS[L.font]||L.font,lineHeight:L.lh||1.05,fontWeight:L.weight||400,textAlign:L.align||'left'});
  if(L.color)d.style.color=L.color; if(L.w==null)d.style.whiteSpace='nowrap'; return d};
const infoEl=L=>{
  const u=document.createElement('ul'); u.className='ly nf'; box(u.style,L,L.w); common(u,L);
  u.style.fontSize=em(L.size); u.style.gap=L.gap/L.size+'em';
  u.innerHTML=L.info.map(([i,l,v])=>`<li><svg><use href="#i-${i}"/></svg><div><b>${l}</b><span>${v}</span></div></li>`).join(''); return u};

/* ---------- grup halaman: 1 latar & 1 tepi sepanjang grup ---------- */
const GROUP_OF={};
GROUPS.forEach(g=>{
  const secs=g.pages.map(k=>document.querySelector(`.s[data-page=${k}]`)).filter(Boolean); if(!secs.length)return;
  g.pages.forEach(k=>GROUP_OF[k]=g);
  const grp=document.createElement('div'); grp.className='grp'; secs[0].before(grp); secs.forEach(x=>grp.appendChild(x));
  const lay=(cls,list)=>{ if(!list)return; const host=document.createElement('i'); host.className=cls; grp.insertBefore(host,grp.firstChild);
    if(cls==='gbg'&&g.color)host.style.background=g.color;
    [].concat(list).forEach(v=>{const L=typeof v==='string'?{src:v}:v;
      load(L.src,im=>{im.className='';im.alt='';im.draggable=false;if(L.o!=null)im.style.opacity=L.o;host.appendChild(im);
        console.info('[assets] grup',g.pages[0]+'-'+g.pages[g.pages.length-1],cls,'<-',im.src.split('/assets/')[1])},
        ()=>console.warn('[assets] grup',g.pages[0]+'-'+g.pages[g.pages.length-1],'tidak ditemukan: assets/'+L.src))})};
  lay('gedge',g.edge); lay('gbg',g.bg||g.color&&[]);
});

document.querySelectorAll('.s[data-page]').forEach(sec=>{
  const key=sec.dataset.page, P=PAGES[key], G=GROUP_OF[key]; if(!P)return;
  const st=sec.querySelector('.st'), bgEl=sec.querySelector('.bg');
  if(P.color)bgEl.style.background=P.color;
  if(P.text)sec.style.color=P.text;
  (P.hide||[]).forEach(q=>sec.querySelectorAll(q).forEach(e=>e.style.display='none'));
  (P.layers||[]).forEach(L=>{
    if(G&&L.bleed&&!L.keep&&(L.top?G.edge:(G.bg||G.color)))return;      /* sudah diganti latar/tepi grup */
    const host=L.bleed?(L.top?sec:bgEl):(L.lamp?(sec.querySelector('.ac')||st):st);
    if(L.txt!=null){host.appendChild(textEl(L));return}
    if(L.info){host.appendChild(infoEl(L));return}
    load(L.src,im=>{host.appendChild(L.slot?slotEl(L,im):imgLayer(L,im));console.info('[assets]',key,'<-',im.src.split('/assets/')[1])},()=>{
      if(L.slot){host.appendChild(slotEl(L,null));return}              /* slot konten: kotak berlabel */
      console.warn('[assets]',key,'tidak ditemukan: assets/'+L.src);
      if(DEV&&!L.bleed){const d=document.createElement('div');d.className='ly dev';d.textContent=L.src;
        box(d.style,L,L.w||200,L.h||120);host.appendChild(d)}
    });
  });
});

/* alat bantu koordinat: tambahkan ?grid di alamat */
if(location.search.includes('grid')){
  document.querySelectorAll('.st').forEach(e=>e.classList.add('grid'));
  const xy=document.createElement('div');xy.id='xy';xy.textContent='x,y';document.body.appendChild(xy);
  addEventListener('mousemove',e=>{const st=document.elementsFromPoint(e.clientX,e.clientY).map(n=>n.closest&&n.closest('.st')).find(Boolean);
    if(!st)return;const r=st.getBoundingClientRect();xy.textContent=`x ${Math.round((e.clientX-r.left)/r.width*W)}   y ${Math.round((e.clientY-r.top)/r.height*H)}`});
}

/* ===================== MESIN ABOUT ME: animasi masuk/keluar + orbit ikon ===================== */
(()=>{
  const sec=document.querySelector('.s.about'); if(!sec||typeof ABOUT==='undefined')return;
  const st=sec.querySelector('.st'), reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const PRE={rise:'translateY(12em) scale(.96)',drop:'translateY(-14em)',left:'translateX(-18em)',right:'translateX(18em)',
             zoom:'scale(.2)',spin:'rotate(-220deg) scale(.2)',pop:'scale(.15)',flip:'perspective(40em) rotateY(100deg) scale(.6)',fade:'none'};
  const EASE={pop:'cubic-bezier(.34,1.8,.5,1)',spin:'cubic-bezier(.2,.9,.3,1)'};
  const O=Object.assign({aspect:2.2,period:30,dir:1,scale:1},ABOUT.orbit||{});
  const abx=document.createElement('div'); abx.id='abx'; st.prepend(abx);
  const K=()=>st.clientWidth/W, P=src=>new Promise(r=>load(src,r,()=>r(null)));

  /* kotak pembatas bagian yang tidak transparan (untuk file seukuran kanvas penuh) */
  const bbox=im=>{try{
    const nw=im.naturalWidth,nh=im.naturalHeight,k=Math.min(1,512/nw),c=document.createElement('canvas');
    c.width=Math.max(1,nw*k|0);c.height=Math.max(1,nh*k|0);const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);
    const d=x.getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=-1,y1=-1;
    for(let y=0;y<c.height;y++)for(let X=0;X<c.width;X++)if(d[(y*c.width+X)*4+3]>10){if(X<x0)x0=X;if(X>x1)x1=X;if(y<y0)y0=y;if(y>y1)y1=y}
    return x1<0?null:{x:x0/k,y:y0/k,w:(x1-x0+1)/k,h:(y1-y0+1)/k};
  }catch(e){return null}};
  const isFull=(im,b)=>!!b&&Math.abs(im.naturalWidth/im.naturalHeight-W/H)<.05&&b.w<im.naturalWidth*.92;

  const run=(it,on)=>{const c=it.cfg; it.an&&it.an.cancel();
    if(reduce||!it.a.animate){it.a.style.opacity=on?1:0;return}
    const key=on?c.in:(c.out==='reverse'?c.in:c.out),from=PRE[key]??'none',d=(c.dur||.9)*1000;
    const kf=on?[{transform:from,opacity:0},{transform:'none',opacity:1}]:[{transform:'none',opacity:1},{transform:from,opacity:0}];
    it.an=it.a.animate(kf,{duration:on?d:d*.7,delay:((on?c.delay:c.outDelay)||0)*1000,easing:on?(EASE[key]||'cubic-bezier(.2,.8,.2,1)'):'cubic-bezier(.5,0,.9,.5)',fill:'both'});
  };

  (async()=>{
    const items=[], icons=[]; let C=ABOUT.orbit&&ABOUT.orbit.center||null;

    /* --- orang --- */
    const pim=await P(ABOUT.person.src);
    if(pim){
      const b=bbox(pim), pc=ABOUT.person, el=document.createElement('div'); el.className='orb-p';
      pim.className='orb-pimg'; pim.alt='Muhammad Labib'; pim.draggable=false;
      if(isFull(pim,b)){ C=C||{x:(b.x+b.w/2)*W/pim.naturalWidth,y:(b.y+b.h*.52)*H/pim.naturalHeight}; }
      else{const h=pc.h??H*.95,w=pc.w??h*pim.naturalWidth/pim.naturalHeight,x=pc.x??(W-w)/2,y=pc.y??H-h;
           box(el.style,{x,y},w,h); el.style.inset='auto'; el.style.left=x/W*100+'%'; el.style.top=y/H*100+'%'; C=C||{x:x+w/2,y:y+h*.52}}
      el.appendChild(pim); abx.appendChild(el); sec.querySelector('.me')?.remove();   /* labib.jpg lama tidak dipakai lagi */
      items.push({a:el,cfg:pc});
    }
    C=C||{x:W/2,y:H*.55};

    /* --- ikon --- */
    const loaded=await Promise.all(ABOUT.icons.map(c=>P(c.src)));
    loaded.forEach((im,i)=>{ if(!im)return; const c=ABOUT.icons[i], b=bbox(im); let cx,cy,w,spr;
      if(isFull(im,b)){const k=W/im.naturalWidth; cx=(b.x+b.w/2)*k; cy=(b.y+b.h/2)*(H/im.naturalHeight); w=b.w*k;
        spr=document.createElement('canvas'); spr.width=Math.round(b.w); spr.height=Math.round(b.h);
        spr.getContext('2d').drawImage(im,b.x,b.y,b.w,b.h,0,0,b.w,b.h)}
      else{w=c.w??im.naturalWidth/(c.scale||1); spr=im; spr.draggable=false;
        if(c.x!=null){cx=c.x;cy=c.y}else{const th=i*2*Math.PI/ABOUT.icons.length-Math.PI/2,r=150*O.scale; cx=C.x+r*O.aspect*Math.cos(th); cy=C.y+r*Math.sin(th)}}
      spr.className='orb-img'; spr.setAttribute('role','img'); spr.setAttribute('aria-label',c.label||c.src);
      const dx=cx-C.x,dy=cy-C.y,rho=(Math.hypot(dx/O.aspect,dy)||1)*O.scale;   /* tiap ikon mengorbit lewat posisi aslinya */
      const wrap=document.createElement('div'); wrap.className='orb-i'; wrap.style.width=w/W*100+'%';
      const a=document.createElement('div'); a.className='orb-a'; a.appendChild(spr);
      if(c.label){const t=document.createElement('span');t.className='orb-tip';t.textContent=c.label;a.appendChild(t)}
      wrap.appendChild(a); abx.appendChild(wrap);
      const it={a,w:wrap,spr,cfg:c,rho,th:Math.atan2(dy,dx/O.aspect),hover:false};
      wrap.addEventListener('pointerenter',()=>it.hover=true);
      wrap.addEventListener('pointerleave',()=>{it.hover=false;spr.style.setProperty('--rx','0deg');spr.style.setProperty('--ry','0deg')});
      wrap.addEventListener('pointermove',e=>{const r=wrap.getBoundingClientRect();
        spr.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*16+'deg');spr.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*16+'deg')});
      items.push(it); icons.push(it);
    });

    /* --- orbit --- */
    const place=()=>{const k=K(),mb=document.documentElement.classList.contains('mb'),ax=mb?.6:1;for(const it of icons){
      const x=C.x+it.rho*O.aspect*ax*Math.cos(it.th), y=C.y+it.rho*Math.sin(it.th), d=Math.sin(it.th);   /* d>0 = sisi depan */
      it.w.style.transform=`translate(${x*k}px,${y*k}px) translate(-50%,-50%) scale(${(mb?.82:1)+.16*d})`;
      it.w.style.zIndex=it.hover?4:(d>0?3:1)}};
    let raf=0,last=0,on=false,stopT;
    let sp=1;                                                           /* faktor kecepatan global: 0 = semua berhenti */
    const loop=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;
      sp=icons.some(i=>i.hover)?0:sp+(1-sp)*.1;                         /* ada yang di-hover -> berhenti seketika; lepas -> berputar lagi pelan-pelan */
      if(sp>.001)for(const it of icons)it.th+=O.dir*2*Math.PI/O.period*dt*(it.cfg.speed||1)*sp;
      place();raf=requestAnimationFrame(loop)};
    const start=()=>{if(!raf&&!reduce){last=performance.now();raf=requestAnimationFrame(loop)}}, stop=()=>{cancelAnimationFrame(raf);raf=0};
    document.addEventListener('pointerdown',e=>{if(!(e.target.closest&&e.target.closest('.orb-i')))icons.forEach(i=>i.hover=false)});
    icons.forEach(it=>it.w.addEventListener('pointercancel',()=>{it.hover=false}));
    place(); addEventListener('resize',place);

    /* --- ikut tali lampu: class "on" pada halaman About --- */
    const sync=()=>{const now=sec.classList.contains('on'); if(now===on)return; on=now; clearTimeout(stopT);
      items.forEach(it=>run(it,on)); if(on)start(); else stopT=setTimeout(stop,2200)};
    new MutationObserver(sync).observe(sec,{attributes:true,attributeFilter:['class']});
    if(sec.classList.contains('on')){on=false;sync()}
  })();
})();