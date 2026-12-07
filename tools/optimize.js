/* Mengecilkan gambar di assets/ supaya situs cepat dan muat di GitHub.
   Pasang sekali:   npm install sharp --no-save
   Jalankan:        node tools/optimize.js
   Aturan:
     - file di bawah 300 KB dibiarkan
     - gambar tanpa transparansi  -> .jpg  (kualitas 84; latar/gradasi 90 supaya tidak bergaris)
     - gambar transparan          -> .webp (tetap transparan)
     - sisi terpanjang dibatasi 2400 px (cukup untuk layar 2x)
     - SALINAN ASLI disimpan di assets-original/ (tidak ikut di-push)
     - aman dijalankan berulang: file yang sudah pernah dikompres dilewati. Kalau kamu mengganti sebuah gambar dengan
       versi baru yang besar (di atas 2 MB), otomatis diproses lagi; kalau versi barunya kecil tapi masih mau dikompres,
       hapus salinan lamanya di assets-original/
   Nama file tetap sama (tanpa ekstensi), jadi js/assets.js tidak perlu diubah. */
const fs=require('fs'),path=require('path');
let sharp; try{sharp=require('sharp')}catch(e){console.log('\nPasang dulu:  npm install sharp --no-save\n');process.exit(1)}
const root=path.join(__dirname,'..'), dir=path.join(root,'assets'), bak=path.join(root,'assets-original');
const MIN=300*1024, SIDE=2400, mb=n=>(n/1048576).toFixed(1).padStart(5)+' MB';

(async()=>{
  fs.mkdirSync(bak,{recursive:true});
  const sudah=new Set(fs.readdirSync(bak).map(x=>x.replace(/\.[^.]+$/,'')));   /* nama yang pernah diproses */
  const files=fs.readdirSync(dir).filter(f=>/\.(png|jpe?g|webp)$/i.test(f)).sort();
  let before=0,after=0,done=0;
  console.log('\n  file'.padEnd(34)+'sebelum     sesudah   hasil');
  for(const f of files){
    const p=path.join(dir,f), size=fs.statSync(p).size;
    if(size<MIN){before+=size;after+=size;continue}
    const base=f.replace(/\.[^.]+$/,''), copy=path.join(bak,f);
    if(sudah.has(base)&&size<2*1048576){before+=size;after+=size;continue}   /* sudah pernah dikompres: jangan dikompres ulang (kualitas turun) */
    if(!fs.existsSync(copy))fs.copyFileSync(p,copy);                       /* simpan asli dulu */
    const st=await sharp(copy).stats(), opaque=st.isOpaque, soft=/^(element-|bg|latar|t-)/i.test(base);
    let img=sharp(copy).rotate().resize({width:SIDE,height:SIDE,fit:'inside',withoutEnlargement:true});
    const buf=opaque?await img.flatten({background:'#ffffff'}).jpeg({quality:soft?90:84,mozjpeg:true,progressive:true}).toBuffer()
                    :await img.webp({quality:86,alphaQuality:92,effort:5}).toBuffer();
    before+=size;
    if(buf.length>=size){after+=size;console.log('  '+f.padEnd(32)+mb(size)+'  (sudah optimal, dibiarkan)');continue}
    const outName=base+(opaque?'.jpg':'.webp'); fs.unlinkSync(p); fs.writeFileSync(path.join(dir,outName),buf);
    after+=buf.length; done++;
    console.log('  '+f.padEnd(32)+mb(size)+' -> '+mb(buf.length)+'  '+outName);
  }
  console.log(`\n  Total: ${mb(before).trim()} -> ${mb(after).trim()}  (${done} file dikecilkan)`);
  console.log('  Salinan asli ada di assets-original/ (tidak di-push). Jalankan lagi:  node tools/check.js\n');
})();
