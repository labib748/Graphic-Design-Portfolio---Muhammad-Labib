/* Pengecek sebelum push:  node tools/check.js
   Memeriksa nama file di assets/ terhadap yang dipakai js/assets.js. Penting karena Vercel (Linux)
   membedakan huruf besar/kecil, sedangkan Windows/macOS tidak: gambar yang tampil di laptop bisa hilang setelah online. */
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'), read=f=>fs.readFileSync(path.join(root,f),'utf8');
const EXT=['png','webp','jpg'];
let bad=0,warn=0; const out=[];
const say=(t,m)=>{out.push((t==='ok'?'  ✓ ':t==='warn'?'  ⚠ ':'  ✗ ')+m); if(t==='bad')bad++; if(t==='warn')warn++};

/* 1. kumpulkan nama gambar yang diminta kode */
const src=read('js/assets.js').replace(/\/\*[\s\S]*?\*\//g,'').replace(/(^|[^:'"])\/\/.*$/gm,'$1'), names=new Set();   /* komentar diabaikan */
for(const m of src.matchAll(/\b(?:bg|edge|slot|at|full|KV|POSTER)\(\s*'([^']+)'/g))names.add(m[1]);
for(const m of src.matchAll(/\bsrc:'([^']+)'/g))names.add(m[1]);
for(const m of src.matchAll(/\b(?:bg|edge):'([^']+)'/g))names.add(m[1]);
for(const m of src.matchAll(/\bedge:\[([^\]]*)\]/g))for(const n of m[1].matchAll(/'([^']+)'/g))names.add(n[1]);

/* 2. isi folder assets/ */
const dir=path.join(root,'assets'), files=fs.existsSync(dir)?fs.readdirSync(dir).filter(f=>!f.startsWith('.')):[];
const lower=new Map(files.map(f=>[f.toLowerCase(),f]));
out.push(`\nMemeriksa ${names.size} nama gambar dari js/assets.js terhadap ${files.length} file di assets/\n`);

const missing=[];
for(const n of [...names].sort()){
  const hasExt=/\.[a-z0-9]{3,4}$/i.test(n), cand=hasExt?[n]:EXT.map(e=>`${n}.${e}`);
  const exact=cand.find(c=>files.includes(c));
  if(exact)continue;
  const ci=cand.map(c=>lower.get(c.toLowerCase())).find(Boolean);
  if(ci)say('bad',`HURUF BESAR/KECIL: kode memakai "${n}" tetapi filenya "${ci}". Di Vercel ini GAGAL. Samakan salah satunya.`);
  else{ const loose=files.find(f=>f.toLowerCase().replace(/\.[^.]+$/,'')===n.toLowerCase());
    if(loose)say('bad',`EKSTENSI: "${loose}" harus berekstensi huruf kecil (.png / .jpg / .webp).`); else missing.push(n)}
}
if(missing.length)say('warn',`Belum ada filenya (${missing.length}): ${missing.join(', ')}\n      -> kalau memang belum dipakai, hapus barisnya di assets.js supaya tidak menunggu file kosong.`);

/* 3. masalah pada file-nya sendiri */
let total=0;
for(const f of files){ const s=fs.statSync(path.join(dir,f)).size; total+=s; const mb=s/1048576;
  if(/\s/.test(f))say('warn',`"${f}" memakai spasi. Ganti dengan tanda hubung (-).`);
  if(!/\.(png|webp|jpg)$/.test(f)&&/\.(png|webp|jpe?g)$/i.test(f))say('bad',`"${f}": ekstensi harus huruf kecil (.png / .jpg / .webp); ".jpeg" diganti ".jpg".`);
  if(mb>4)say('bad',`"${f}" berukuran ${mb.toFixed(1)} MB. Terlalu besar, kompres dulu (squoosh.app).`);
  else if(mb>1.5)say('warn',`"${f}" berukuran ${mb.toFixed(1)} MB. Sebaiknya di bawah 1,5 MB.`)}
out.push(`\n  Total ukuran assets/: ${(total/1048576).toFixed(1)} MB`);

/* 4. kontak di cover masih contoh? */
const cover=fs.existsSync(path.join(root,'js/cover.js'))?read('js/cover.js'):'';
if(/@username|name@email\.com|8xx-xxxx/.test(cover))say('warn','Kartu kontak di js/cover.js masih berisi contoh (@username, name@email.com). Ganti dengan akun aslimu.');

/* 5. semua js terdaftar di index.html */
const html=read('index.html');
for(const f of fs.readdirSync(path.join(root,'js')))if(f.endsWith('.js')&&!html.includes(`js/${f}`))say('warn',`js/${f} tidak dipanggil di index.html.`);
for(const m of html.matchAll(/(?:src|href)="((?:js|css)\/[^"]+)"/g))if(!fs.existsSync(path.join(root,m[1])))say('bad',`index.html memanggil ${m[1]} tetapi filenya tidak ada.`);

console.log(out.join('\n'));
console.log(`\n${bad?'✗ ADA MASALAH':'✓ Tidak ada masalah yang akan merusak situs'}  (${bad} masalah, ${warn} peringatan)\n`);
process.exit(bad?1:0);
