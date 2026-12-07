# Portfolio Muhammad Labib 2026

Website portofolio statis (HTML, CSS, JavaScript) tanpa build step. Tampilannya mengikuti PDF portofolio, dengan lampu
gantung interaktif di halaman About Me, cover dan penutup yang dibuat dengan kode, dan 23 halaman yang bisa diatur lewat satu file.

## Struktur

```
index.html          kerangka halaman + daftar script
css/style.css       semua gaya
js/main.js          kerangka 23 halaman, halaman About Me (lampu & tali), navigasi aktif
js/assets.js        PUSAT PENGATURAN: isi tiap halaman, grup halaman, ikon & orang di About Me
js/anim.js          animasi masuk / idle per halaman
js/cover.js         cover buatan kode (nama, kartu kontak yang bisa dibalik)
js/finale.js        penutup interaktif "Leave your mark" (halaman Thank You)
assets/             semua gambar
tools/check.js      pengecek nama file sebelum push
vercel.json         konfigurasi hosting + cache
```

## Menjalankan di komputer

1. Buka folder ini di VS Code, pasang ekstensi **Live Server**, lalu klik kanan `index.html` > **Open with Live Server**.
2. Alternatif: `npx serve .` lalu buka alamat yang tampil.

Jangan membuka `index.html` dengan klik dua kali, karena tampilan bisa berbeda dari kondisi di server.

## Sebelum push: cek nama file

```bash
node tools/check.js
```

Vercel (Linux) **membedakan huruf besar dan kecil**, sedangkan Windows dan macOS tidak. Gambar yang tampil normal di laptop bisa
hilang setelah online hanya karena `Element-04.PNG` ditulis `Element-04.png` di kode. Alat ini memeriksa:

- nama di `assets.js` terhadap isi folder `assets/` (beda huruf besar/kecil, ekstensi huruf besar, file belum ada)
- spasi pada nama file, dan file di atas 1,5 MB (di atas 4 MB dianggap error)
- kartu kontak di `cover.js` yang masih berisi contoh

Perbaiki semua baris berawalan ✗ sebelum push.

## Push ke GitHub dan deploy ke Vercel

```bash
git add .
git commit -m "Pesan perubahan"
git push
```

Pertama kali: buat repository kosong di github.com (tanpa README/.gitignore/license), lalu
`git remote add origin ALAMAT_REPO` dan `git push -u origin main`.

Di vercel.com: **Add New > Project** > pilih repository > **Framework Preset: Other** > biarkan Build/Output/Install
Command kosong > **Deploy**. Setelah terhubung, setiap `git push` memperbarui situs otomatis (sekitar 30 detik).

Setelah online, buka situsnya, tekan `Ctrl+F5`, lalu F12 > Console. Pesan merah `404` berarti ada gambar yang namanya tidak cocok.
Agar pratinjau saat link dibagikan menampilkan gambar, ganti `og:image` di `index.html` dengan alamat lengkap (`https://...vercel.app/assets/...`).

## Mengatur isi halaman (`js/assets.js`)

Ada 23 halaman, `p01` sampai `p23` (sama dengan nomor halaman PDF). Tiap halaman punya daftar `layers`:

```js
p04:{ layers:[
  RED_EDGE,                                   // cahaya tepi
  POSTER('poster-01',56), POSTER('poster-02',401),   // kartu poster di posisi x
]},
```

| Fungsi | Kegunaan |
|---|---|
| `bg('file')` | latar, melebar sampai tepi layar |
| `edge('file')` | cahaya tepi transparan, selalu di atas isi |
| `slot('file',x,y,w,h)` | gambar konten (poster, KV, derivative); file belum ada tampil sebagai kotak berlabel |
| `at('file',x,y,w,h)` | dekorasi bebas; file belum ada = dilewati |
| `full('file')` | gambar memenuhi satu halaman 16:9 |
| `title('Teks',x,y)` / `info(x,y,[...])` | judul teks dan blok Project/Client/Role/Tools |

- Semua koordinat memakai **px kanvas 1456 x 819**, jadi angka dari Photoshop/Illustrator bisa disalin langsung.
- Nama file ditulis **tanpa ekstensi** (`.png`, `.webp`, `.jpg` dicari otomatis).
- Opsi tambahan di argumen terakhir, misalnya `{z:-1, o:.6, rotate:12, r:20, shadow:true, cap:'Judul', fit:'contain'}`.
  Penjelasan lengkap semua opsi ada di komentar bagian atas `assets.js`.
- Tambahkan `?grid` di belakang alamat (misalnya `http://127.0.0.1:5500/?grid`) untuk melihat garis bantu tiap 100 px dan
  koordinat mouse.
- Aturan penulisan: elemen berada di dalam `layers:[ ... ]`, dipisah koma, tanpa koma di awal baris.

### Grup halaman (tampil menyatu seperti 1 halaman panjang)

Blok `GROUPS` di `assets.js` menentukan halaman mana yang menyatu. Dalam satu grup, latar dan cahaya tepi menjadi satu gambar yang
dibentangkan sepanjang grup; antar grup tetap patah. Untuk halaman yang ikut grup, `bg(...)` dan `edge(...)` di `PAGES` diganti oleh
latar/tepi grup (tambahkan `{keep:true}` bila ingin tetap dipasang per halaman).

| Grup | Halaman |
|---|---|
| Poster | p03 - p06 |
| Event Branding + Philips | p07 - p10 |
| Vivo | p11 - p12 |
| Brilian | p13 - p15 |
| Kohler | p16 - p17 |
| BMW | p18 - p19 |
| Academic + Aqua + Thank You | p20 - p23 |

`p01` (cover) dan `p02` (About Me) berdiri sendiri.

### About Me (blok `ABOUT` di `assets.js`)

Taruh PNG per layer di `assets/`: `profil`, `Photoshop-icon`, `Illustrator-icon`, `Canva-icon`, `Indesign-icon`. Ekspor dari Photoshop dengan
**File > Export > Layers to Files**, hilangkan centang **Trim Layers**, supaya posisi aslinya terbaca otomatis. Tiap aset punya animasi
masuk (`in`) dan keluar (`out`) sendiri, ikon mengorbit orangnya, dan semua orbit berhenti saat kursor berada di salah satu ikon.
Lampu dan tali ada di `main.js`; panjang tali, ambang tarik, dan kekenyalan bisa disetel di bagian atas blok lampu.

### Animasi halaman (`js/anim.js`)

Blok `ANIM` berisi aturan per halaman. Aturan mencocokkan elemen lewat nama file (`src:'Element-03'`) atau selector CSS
(`sel:'.fg'` untuk slot poster/KV), lalu memberi animasi masuk (`in`: fade, rise, drop, left, right, zoom, zoomout, pop, spin, flip, blur, wipe)
dan animasi diam yang berulang (`idle`: float, sway, pulse, drift, glow, spin). `ANIM_REPLAY=false` membuat animasi hanya sekali.

### Cover (`js/cover.js`)

Cover digambar dengan kode. Teks, daftar kontak, dan warna ada di blok `T` bagian atas file. Kartu tengah berbalik saat diklik dan
menampilkan kontak dari `T.contacts` (`v` = tulisan yang tampil, `u` = tautan). `COVER_V2=false` mengembalikan cover ke versi dari aset gambar.

### Penutup (`js/finale.js`)

Halaman Thank You punya jejak tinta di bawah kursor, percikan saat klik, serta tombol **Back to top** dan **Let's talk** (menggulir ke cover
dan membuka kartu kontak). `FINALE=false` mematikannya; `T.y` mengatur tinggi tombol.

## Aturan nama dan ukuran gambar

- Ekspor dari file asli (PSD/AI), 2x resolusi; latar dan KV cukup `.jpg`/`.webp`, lapisan transparan harus `.png`.
- Nama file huruf kecil semua atau persis sama dengan yang tertulis di kode (misalnya `Element-04`), ekstensi selalu huruf kecil, tanpa spasi.
- Targetkan di bawah 1,5 MB per gambar; kompres di squoosh.app bila lebih.
- Gambar yang belum ada tidak merusak halaman. Slot konten tampil sebagai kotak berlabel, sisanya dilewati.

## Daftar gambar yang dipakai kode saat ini

Diambil dari `assets.js` saat README ini dibuat. Daftar terbaru selalu bisa dilihat dengan `node tools/check.js`.

- **About Me**: `Canva-icon`, `Illustrator-icon`, `Indesign-icon`, `Photoshop-icon`, `profil`
- **Poster**: `poster-01`, `poster-02`, `poster-03`, `poster-04`, `poster-05`, `poster-06`, `poster-07`, `poster-08`, `poster-09`, `poster-10`, `poster-11`, `poster-12`
- **Philips**: `philips-cd-2`, `philips-cd-5`, `philips-cd-invit`, `philips-cd-tomorrow`, `philips-kv`, `philips-welcome`
- **Vivo**: `vivo-hanging`, `vivo-invitation`, `vivo-kv`, `vivo-teaser`
- **Brilian**: `bukber-backdrop`, `bukber-cast`, `bukber-invite`, `bukber-kv`, `bukber-sign`, `bukber-talent`, `bukber-win-female`, `bukber-win-games`, `bukber-win-male`, `bukber-win-talent`
- **Kohler**: `kohler-confirm`, `kohler-kv`, `kohler-layout`, `kohler-speaker`
- **BMW**: `bmw-board-1`, `bmw-board-2`, `bmw-board-3`, `bmw-board-4`, `bmw-board-5`, `bmw-board-6`, `bmw-kv`
- **Aqua Sweeper**: `aqua-bars`, `aqua-cards`, `aqua-enemy`, `aqua-icons`, `aqua-kv`, `aqua-submarine`
- **Latar, tepi & dekorasi (Element-NN)**: `Element-01`, `Element-02`, `Element-03`, `Element-04`, `Element-08`, `Element-09`, `Element-12`, `Element-13`, `Element-14`, `Element-15`, `Element-16`, `Element-17`, `Element-18`, `Element-19`, `Element-20`, `Element-21`, `Element-22`, `Element-23`
- **Lainnya (nama bebas / contoh yang belum kamu ganti)**: `bg`, `dekor`, `edge-cover`, `latar-cover`, `t-poster`, `tulisan-poster-folio`, `tulisan-project-folio`

## Jika ada yang tidak muncul

| Gejala | Penyebab |
|---|---|
| Gambar ada di laptop tapi hilang di Vercel | beda huruf besar/kecil atau ekstensi huruf besar; jalankan `node tools/check.js` |
| Muncul kotak berisi nama file | file belum ada atau namanya belum cocok |
| Perubahan tidak tampil | pastikan sudah `git push` (bukan hanya commit), lalu `Ctrl+F5` |
| Layar kosong / gaya hilang | buka F12 > Console; biasanya satu file JS atau CSS tidak termuat |
| Halaman 404 di Vercel | `index.html` tidak berada di akar repository |
