/* =======================================================================
   TATA LETAK HP (<= 820px) — dibangun otomatis dari PAGES (assets.js)
   Desktop (> 820px) tetap tidak tersentuh.
   ======================================================================= */
(()=>{
  if(typeof PAGES==='undefined')return;
  const mq=matchMedia('(max-width:820px)');
  const EX=['png','webp','jpg'];
  const W0=typeof W!=='undefined'?W:1456;
  const H0=typeof H!=='undefined'?H:819;
  const root=document.documentElement;
  let built=false;

  const setImg=(img,src,onMiss)=>{
    const list=/\.[a-z0-9]{3,4}$/i.test(src)?[src]:EX.map(e=>src+'.'+e);
    let idx=0;
    img.loading='lazy';
    img.decoding='async';
    img.draggable=false;
    img.onerror=()=>{
      idx++;
      if(idx<list.length)img.src='assets/'+list[idx];
      else{img.onerror=null;onMiss&&onMiss()}
    };
    img.src='assets/'+list[0];
  };

  const build=()=>{
    if(built)return; built=true;
    document.querySelectorAll('.s[data-page]').forEach(sec=>{
      const key=sec.dataset.page;
      if(key==='p01'||key==='p02')return;
      const P=PAGES[key]; if(!P)return;

      const mob=document.createElement('div');
      mob.className='mob';
      let grid=null, hasContent=false, hasTitle=false;

      const flushGrid=()=>{
        if(!grid)return;
        // Tandai item portrait yang sendirian di barisnya agar tampil rapi di tengah
        const kids=[...grid.children];
        let run=[];
        const finishRun=()=>{
          if(run.length===1)run[0].classList.add('m-solo');
          else if(run.length>=3&&run.length%2===1)run[run.length-1].classList.add('m-odd-last');
          run=[];
        };
        kids.forEach(k=>{
          if(k.classList.contains('m-wide'))finishRun();
          else run.push(k);
        });
        finishRun();
        grid=null;
      };

      const ensureGrid=()=>{
        if(!grid){
          grid=document.createElement('div');
          grid.className='m-grid';
          mob.appendChild(grid);
        }
        return grid;
      };

      (P.layers||[]).forEach(L=>{
        if(!L||L.bleed)return;

        if(L.txt!=null){
          flushGrid(); hasContent=true;
          const h=document.createElement('h2');
          h.className='m-h';
          h.innerHTML=L.txt;
          if(L.color)h.style.color=L.color;
          mob.appendChild(h);
          return;
        }

        if(L.info){
          flushGrid(); hasContent=true;
          const ul=document.createElement('ul');
          ul.className='m-info';
          ul.innerHTML=L.info.map(([ic,lb,vl])=>
            `<li><svg aria-hidden="true"><use href="#i-${ic}"/></svg><div><b>${lb}</b><span>${vl}</span></div></li>`
          ).join('');
          mob.appendChild(ul);
          return;
        }

        if(L.slot){
          hasContent=true;
          const g=ensureGrid();
          const fig=document.createElement('figure');
          const wide=(L.w/L.h>=1.6)||(L.w>=600);
          fig.className='m-slot'+(wide?' m-wide':'')+(L.panel?' m-panel':'')+(L.shadow?' m-shadow':'');

          const box=document.createElement('div');
          box.className='m-box';
          box.style.aspectRatio=`${L.w}/${L.h}`;

          const im=document.createElement('img');
          im.alt=L.alt||(L.cap||L.src).replace(/<[^>]+>/g,' ');
          if(L.fit)im.style.objectFit=L.fit;
          setImg(im,L.src,()=>{
            im.remove();
            box.classList.add('miss');
            box.dataset.n='assets/'+L.src;
          });
          box.appendChild(im);
          fig.appendChild(box);

          if(L.cap){
            const cap=document.createElement('figcaption');
            cap.className='m-cap'+(L.capIn?' m-cap-in':'');
            cap.innerHTML=L.cap;
            fig.appendChild(cap);
          }

          g.appendChild(fig);
          return;
        }

        // Judul full-canvas (pembatas Poster Folio, Project: Event Branding, Academic Projects, Thank You)
        if(L.x===0&&L.y===0&&L.w===W0&&L.h===H0&&(L.z??1)>=0){
          flushGrid(); hasTitle=true;
          const wrap=document.createElement('div');
          wrap.className='m-title';
          const im=document.createElement('img');
          im.alt=L.alt||'';
          setImg(im,L.src,()=>wrap.remove());
          wrap.appendChild(im);
          mob.appendChild(wrap);
        }
      });

      flushGrid();
      if(hasTitle&&!hasContent&&key!=='p23'){
        mob.classList.add('m-div');
        sec.classList.add('s-div');
      }
      sec.appendChild(mob);
    });
  };

  const abSec=document.querySelector('.s.about');
  const abSt=abSec&&abSec.querySelector('.st');
  const ac=document.getElementById('ac');
  const finSec=document.querySelector('.s[data-page=p23]');
  const finSt=finSec&&finSec.querySelector('.st');
  const fin=document.querySelector('.fin');
  const finHint=fin&&fin.querySelector('.fh');
  const origHint=finHint?finHint.textContent:'';

  const apply=()=>{
    const on=mq.matches;
    root.classList.toggle('mb',on);
    if(on){
      build();
      if(abSec&&ac&&ac.parentElement!==abSec)abSec.appendChild(ac);
      const p23Mob=finSec&&finSec.querySelector('.mob');
      if(p23Mob&&fin&&fin.parentElement!==p23Mob)p23Mob.appendChild(fin);
      if(finHint)finHint.textContent='Tap anywhere — leave your mark';
    }else{
      if(abSt&&ac&&ac.parentElement!==abSt)abSt.appendChild(ac);
      if(finSt&&fin&&fin.parentElement!==finSt)finSt.appendChild(fin);
      if(finHint)finHint.textContent=origHint;
    }
    requestAnimationFrame(()=>dispatchEvent(new Event('resize')));
  };

  // Sentuh kap/bohlam lampu di HP juga ikut menyalakan (selain menarik tali)
  const lamp=document.getElementById('lamp');
  const pull=document.getElementById('pull');
  if(lamp&&pull){
    lamp.addEventListener('click',e=>{
      if(!mq.matches||e.target.closest('#pull'))return;
      pull.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}));
    });
  }

  const nav=document.getElementById('nav');
  const centerNav=(instant=false)=>{
    if(!nav||!mq.matches)return;
    const on=nav.querySelector('a.on');
    if(!on)return;
    const x=on.offsetLeft-nav.clientWidth/2+on.offsetWidth/2;
    nav.scrollTo({left:Math.max(0,x),behavior:instant?'instant':'smooth'});
  };
  if(nav){
    let t=0;
    new MutationObserver(()=>{clearTimeout(t);t=setTimeout(()=>centerNav(false),40)})
      .observe(nav,{attributes:true,attributeFilter:['class'],subtree:true});
  }

  apply();
  requestAnimationFrame(()=>centerNav(true));
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>centerNav(true));
  if(mq.addEventListener)mq.addEventListener('change',()=>{apply();requestAnimationFrame(()=>centerNav(true))});
  else mq.addListener(()=>{apply();requestAnimationFrame(()=>centerNav(true))});
})();
