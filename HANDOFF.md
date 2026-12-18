# Portfolio Alfin Rahman — Catatan Serah Terima Development

Sumber desain: kanvas Doop `aOQX_ZqO4C`, page **"Final v4 — Siap Development"** (`Ct7czlYmQC`).

- Prototype klik: https://doop.folkastudio.com/c/aOQX_ZqO4C/proto
- HTML tiap halaman ada di frame-nya masing-masing.
- Status frame masih `draft`, belum ditandai `ready_for_dev`.
- Halaman lama tetap ada di "Page 1" dan **bukan** bagian dari versi final.

## 1. Daftar halaman

| #   | Route                         | Frame ID     | Ukuran desktop |
| --- | ----------------------------- | ------------ | -------------- |
| 01  | `/`                           | `rfX5pCtYvX` | 1440×9390      |
| 02  | `/works`                      | `uO9BDW-Rt5` | 1440×6243      |
| 03  | `/about`                      | `fmN-G3K6Qo` | 1440×3790      |
| 04  | `/contact`                    | `sga9Nfr7qd` | 1440×1750      |
| 05  | `/case-studies/af-consulting` | `qFdkJa5Afv` | 1440×9986      |
| 06  | `/case-studies/kayra`         | `CbfH_P-nIG` | 1440×11142     |
| 07  | `/case-studies/tripova`       | `KIDK7qEyV6` | 1440×9573      |
| 08  | `/case-studies/kopi-sorean`   | `j6_4oslygX` | 1440×13778     |
| 09  | `/projects/eye-sky`           | `fpMI8JrsAi` | 1440×6291      |
| 10  | `/projects/outsole-yk`        | `5ULpkgNMIH` | 1440×9725      |
| 11  | `/projects/arunika`           | `foKDyL78oC` | 1440×14228     |
| 12  | `/projects/kosu`              | `VzSgMcDIV1` | 1440×14425     |
| 13  | `/projects/stokpa`            | `CkFOvN6Y5W` | 1440×15755     |

Urutan "next":

- Case study: AF → Kayra → Tripova → Kopi Sorean → AF
- Project: Eye-Sky → Outsole.yk → Arunika → Kosu → Stokpa → Eye-Sky

## 2. Foto utama (sama dengan Home)

Basis URL: `https://doop.folkastudio.com/a/`. Unduh semua aset ke `public/` saat development, jangan hotlink ke Doop.

| Karya           | File                                                                                                                                                                                                                                                                                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AF Consulting   | `fWtqvi-YrF.jpg`                                                                                                                                                                                                                                                                                                                                        |
| Kayra Furniture | `4OWclpi46Z.jpg`                                                                                                                                                                                                                                                                                                                                        |
| Tripova         | `yKhsaysHxl.jpg`                                                                                                                                                                                                                                                                                                                                        |
| Kopi Sorean     | `y-d4rh3c6q.png`                                                                                                                                                                                                                                                                                                                                        |
| Eye-Sky         | `KQ3x6rTdVG.jpg` (kartu dan thumbnail). Hero halaman project memakai dua mockup transparan: beranda `5tGb0EK0a7.webp`, peta kualitas udara `Jv7BowENc_.webp` (layar `05 Beranda` dan `06 Peta` dari Figma `DZAAu1WHUczWPyIlXRPILA`, dipasang dengan distorsi perspektif ke template `200° 15° 15°` dan `150° 25° -5°` di halaman "Mentahan for mockup") |
| Outsole.yk      | `BBC2pvqcBp.jpg`                                                                                                                                                                                                                                                                                                                                        |
| Arunika         | `Gwg4Hfqcwv.jpg`                                                                                                                                                                                                                                                                                                                                        |
| Kosu            | `Q7vnlOX_ai.jpg`                                                                                                                                                                                                                                                                                                                                        |
| Stokpa          | `S8X8FOKGRD.jpg`                                                                                                                                                                                                                                                                                                                                        |

Aset lain (screenshot, foto profil, ikon) ada di atribut `src` atau `url()` pada HTML tiap frame.

## Struktur cerita case study

Layout bergaya _shot_ Dribbble: judul → baris penulis → foto utama → teks sempit (760 px) diselingi panggung lebar 1376 px berisi layar desain **full page** → Epilogue → cerita berikutnya.

Layar desain tidak pernah satu jendela besar selebar panggung. Di AF, Kayra, dan Tripova tampil **dua sekaligus** (dua jendela 624 px, jarak 24 px); halaman panjang dipecah jadi dua kolom yang dibaca kiri lalu kanan, posisinya berselang.

Kopi Sorean memakai layout penjelasan: **desain di tengah, catatan di kiri dan kanan** sejajar dengan bagian yang dijelaskan, disambung garis pendek. Catatan diposisikan absolut terhadap gambar, jadi kalau gambar desain berubah tinggi, posisi catatan harus disesuaikan.

| Halaman       | Judul cerita                       | Panggung layar                                                                                                                               |
| ------------- | ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| AF Consulting | The day before the deadline.       | Beranda utuh dalam 2 kolom, tabel perubahan hero (teks saja), 4 halaman lain berjajar                                                        |
| Kayra         | Let the chair do the talking.      | Beranda utuh dalam 2 kolom polos, 4 detail diperbesar, produk + keranjang dalam 2 kolom polos                                                |
| Tripova       | Start with the story, not the map. | Layar beranda + paket berdampingan, lalu beranda utuh di samping halaman paket                                                               |
| Kopi Sorean   | One tent, two kinds of customer.   | Layar pertama di tengah dengan 4 catatan, desktop utuh di tengah dengan catatan 01–10, mobile utuh dalam 2 layar di tengah dengan 10 catatan |

### Gambar layar desain

Sumber AF, Kayra, Tripova: Figma file `7vWEhrXlPNAp3r3QU5WHrA` (FOLKA). Sumber Kopi Sorean: kanvas Doop `XcxqrjGKRF`, page "Landing Netral - Merah Biru". Gambar di bawah adalah hasil ekspor, jadi **tidak ikut berubah** kalau desain sumbernya diubah.

| Karya             | Layar → file                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AF Consulting     | Beranda `1o4wBmGfvf.jpg`, Tentang `QYJy31pQDp.jpg`, Layanan `046RzIHMsl.jpg`, Insight `uww4jEVhmz.jpg`, Kontak `QjNQcZUC1A.jpg` (ekspor 2026-12-14 dari section "Redesign v2 (Modern Blue)")                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Kayra             | Home `lQc2HKfvCT.jpg`, Produk `MlvrzfYilU.jpg`, Keranjang `wZ_9y4lSon.jpg`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Tripova           | Home `IgnXrBiQ6_.jpg`, Detail paket `oECaSJB2M_.jpg`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Kopi Sorean       | Desktop `0GnfeLzrKx.jpg` (ekspor 2026-12-14), Mobile `RMcZ-5DI8I.jpg`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Outsole.yk        | Landing `GzYkDfGNP0.jpg`, Admin `YF8VSf6RFW.jpg`, Staff `-jhollUTVc.jpg`, Tracking `Dom1T-i6kr.jpg` (ekspor 2026-12-14 dari Figma file `DZAAu1WHUczWPyIlXRPILA`, section "Outsale")                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Arunika           | Tangkapan layar website asli (`D:\Folka\Project\Arunika Travel Agent`, build 2026-12-14, dijalankan lokal dengan database sementara dan data contoh), bukan lagi desain Doop "Design V2". Home penuh `mHwVCCjy2a.jpg` (800×9103, tiga kolom dengan `background-position`); home hero `Lmb9boZ3sG`, destinasi `I_BQAwhEIs`, ide `8NRzXmohOf`, bagian gelap `iiOnvOh2mr`, penginapan `DzEDzYtDvE`, orang `Qly4lMP3zm`, Open Trip `w-o2pM-XYU`, harga trip `UvuoFu2Nmd`, booking 1–4 `RdD4d0souu`, `LMOTgTLsx1`, `k1K7aXxgJd`, `nf92CaBE3V`, quote `LBgRZPTzxK`, proposal `drvJG7NaPx`, cek status `PyWIHoiqhv` (semua `.jpg`). Gambar diam; kalau website berubah, harus dipotret ulang |
| Kosu app          | Ekspor 2026-12-14 dari Figma file `DZAAu1WHUczWPyIlXRPILA`, section "Kosu v2 · Layar". Masuk: pilih peran `a3FGLNlDet.jpg`, kode `mAkE0llmMn.jpg`, akun siap `bQWPFKRuY2.jpg`. Pemilik: beranda `GWeGuHbQMj.jpg`, properti `B685jP11oa.jpg`, tagihan `B0bVb7kbn0.jpg`, laporan `NuBddtw40S.jpg`. Penjaga: beranda `CreAbiIKAt.jpg`, konfirmasi `dSAnhhJRSr.jpg`, keluhan `IIqGuoDeMj.jpg`, status kamar `XrO1eGe0Bl.jpg`. Penghuni: beranda `Y5FQ6tULMf.jpg`, bayar `vvSL1lqZ5y.jpg`, berhasil `d209QcO37c.jpg`, keluhan `qdbyAKqBYN.jpg`                                                                                                                                             |
| Kosu landing page | `NzNkPYq3NG.jpg` (603×11242), ditampilkan dalam 3 bagian dengan `background-position`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Stokpa POS        | Katalog `Mvt4L-eaxg.jpg`, pesanan `mVyc-Ec4ZD.jpg`, pembayaran `UrYd33zkPf.jpg` (tangkapan layar build lokal `D:\PADI\Project\Stokpa`, data demo, 2026-12-14)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Stokpa ERP        | Resep `JqU7kmapYh.jpg`, mutasi stok `IgPnCfX0Ji.jpg`, detail penjualan `J83c_ii1cg.jpg`, saldo stok `jxyswWJO9-.jpg`. Setiap layar ditampilkan utuh (tanpa crop) supaya tabel tidak membingungkan                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

Catatan implementasi:

- Kayra: layar tampil tanpa bingkai browser. Panggung abu (`--color-kayra-stone`) dengan tekstur kertas (filter SVG), kolom kiri turun dan terpotong di tepi bawah, kolom kanan mulai dari tepi atas.
- Beranda AF utuh = satu gambar Beranda (sudah berisi hero baru), dipecah di 1941 px (skala 624) menjadi kolom kiri dan kanan. Hero versi lama jangan ditampilkan sebagai gambar.
- Di layar sempit, dua kolom sebaiknya ditumpuk jadi satu (kiri dulu, lalu kanan) tanpa selisih posisi.
- Potongan detail dibuat dengan `background-position`. Di kode, lebih ringan kalau dipotong jadi file sendiri.
- Gambar full page berukuran besar (sampai ±4,9 MB). Kompres ke WebP/AVIF dan pakai lazy loading.

## Struktur cerita project

Halaman project (09–13) memakai layout cerita yang berbeda satu sama lain. Teksnya mengikuti satu alur: Prologue → bab → Epilogue → cerita berikutnya.

| Halaman    | Pembuka cerita                         | Alur                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ---------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Eye-Sky    | Is it okay to walk today?              | Hero 1000 px bergaya poster aplikasi: latar gradien biru → navy, nama “Eye-Sky” raksasa (“Eye-” Inter Tight 700, “Sky” Instrument Serif italic) di belakang dua ponsel miring yang terpotong di bawah, eyebrow mono dan judul satu blok 96 px di kiri bawah (frasa italic biru dalam kotak seleksi, sama seperti hero project lain), subjudul dan tombol di kanan bawah. Posisi dipatok untuk lebar 1440. Lalu di depan pintu → titik balik (3 pilihan) → draf 28 putaran → Epilogue                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Outsole.yk | “Are my shoes done yet?”               | Hero 900 px: judul tiga baris di kiri atas (Inter Tight 700 navy, “done yet?” Instrument Serif italic dalam kotak seleksi), subjudul dan penulis di bawahnya, mockup laptop di kanan (`BBC2pvqcBp.jpg`, lebar 1160 px mulai x 408) dengan fade putih dari kiri dan dari bawah yang menyambung ke baris fakta. Versi judul yang mengelilingi mockup sudah dicoba dan ditolak user karena membingungkan dibaca. Lalu Prologue → Bab 1 konter → Bab 2 meja kerja → kutipan → Bab 3 link tracking → Epilogue. Tiap bab punya kartu order di kiri yang menunjukkan tahap, lalu panggung dua layar. Sebelum Epilogue ada panggung mobile (Fig. 04, tinggi 1000 px) mengikuti referensi user: latar terang putih → abu kebiruan dengan semburat gradien biru aksen (terkuat di kanan bawah, lalu kiri dan atas; versi dengan bola 3D dan lingkaran sudah dicoba lalu dikembalikan atas permintaan user), tiga ponsel melayang miring menanjak dari kiri bawah ke kanan atas dengan bayangan lembut, tanpa podium atau properti (versi berpodium di latar navy sudah diganti atas permintaan user). Posisinya absolut untuk lebar 1376 px: tracking `fNxz_ecOaQ.webp`, landing `5lnP41r3u-.webp` (depan; versi Figma terbaru, hero diperkecil ke 91% supaya sepatu utuh dalam satu layar), e-nota `dLB1kPiZTy.webp`. Kemiringannya sudah menyatu di gambar. Tiga gambar yang sama dipakai di pratinjau section Skills pada Home (375×290, latar gradien yang sama); mockup ungu lama dari Porto v2 (`hj2tQBT60V.webp`, asal `PortoV2/public/Outsale.yk.png`) sudah diganti di Home dan Outsole.yk (halaman lain belum dicek). Jangan pakai lagi aset dari `PortoV2/public`: layar Outsole-nya desain lama. Layarnya dari Figma section "Outsole Mobile", status bar iOS ditambahkan saat membuat mockup |
| Arunika    | “One photo, shall we go?”              | Hero sengaja berbeda dari Kosu dan Stokpa dan pas satu layar (900 px pada lebar 1440): judul satu baris, di bawahnya teks (kiri) dan dua tombol `#website`, `#booking` (kanan), lalu mockup laptop di tangan (`-bfe65an9l.jpg`, 2160×2700, dari `Mockup Arunika.png`, lebar 1166 px, sisi kiri-kanan dilebur ke warna langit) dengan fade di atas. Di hero hanya mockup, tanpa potongan layar desain (permintaan user). Saat scroll, hero diam (`position:sticky`) dan lapisan kaca (`.glass`: fakta + Prologue, `margin-top:-100px`, `backdrop-filter:blur(22px)`) naik menimpa bagian bawah foto. Butuh `overflow-x:clip` (bukan `hidden`) pada `html,body` agar sticky bekerja. Untuk layar yang lebih pendek dari 900 px, tinggi hero dan posisi mockup perlu dibuat responsif. Lalu Prologue → Bab I pemandangan → II suasana → III harga → selingan tiga janji → IV menginap → V booking empat langkah → VI private trip → halaman home penuh tiga bagian → Epilogue. Warna dan huruf mengikuti Home (putih kebiruan, navy, aksen biru)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Kosu       | One house, three keys.                 | Hero → fakta → foto Home → Prologue → pintu masuk (pilih peran, kode, akun siap) → Bab 1 pemilik (4 layar) → Bab 2 penjaga (4 layar) → selingan "One transfer, three screens" → Bab 3 penghuni (4 layar) → landing page (3 bagian) → Epilogue. Warna hanya token "dasar" (+ `--color-rv-night` untuk bingkai HP), latar putih kebiruan seperti Stokpa. Hero mengikuti referensi layout dari user: judul dua baris di tengah dengan ikon Kosu di sela kata (`DQp-730F33.svg`), teks singkat, dua tombol ("Explore the app" ke `#app`, "See the landing page" ke `#landing`), lalu tiga HP (tengah lebih besar, samping miring 6°) yang terpotong di bawah dengan blur dan fade. Nama penulis pindah ke baris fakta                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Stokpa     | Six in line, one cashier, low on milk. | Prologue → POS: Bab 1 sebelum pesanan pertama, 2 satu latte, 3 stok dari susu yang sama (1.620 ml ÷ 180 ml = 9), 4 pesanan lalu bayar → selingan "POS + ERP, satu layanan" → ERP: Bab 5 jejak stok, 6 kantor tahu sebabnya (saldo stok) → Epilogue. Layar selalu utuh selebar 1248 px, keterangan tiga kolom di bawahnya. Latar dan fade hero putih kebiruan (`color-mix` 8% `--color-rv-accent` pada putih), teks `--color-stokpa-deep`. Hero: heading gaya homepage (Inter Tight 700 `--color-rv-text`, "low on milk." Instrument Serif italic `--color-rv-accent` dalam kotak seleksi), navigasi pil putih                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

## 3. Design token

Ambil lengkap lewat Doop (`get_tokens`, format `css` atau `tailwind`). Halaman v4 memakai:

```css
:root {
  /* dasar */
  --color-rv-text: #144372;
  --color-rv-accent: #2d87e4;
  --color-rv-wash: #ecf6ff;
  --color-rv-white: #ffffff;
  --color-rv-ink: #080808;
  --color-rv-night: #05080e;
  --color-rv-glow: #bfe3ff;
  --color-rv-lime: #d6f500;
  --color-rv-deep: #0c2a4d;
  /* per karya */
  --color-taxwell-navy: #050e30;
  --color-taxwell-blue: #132a7a;
  --color-taxwell-wash: #f2f4f9;
  --color-kayra-paper: #faf7f4;
  --color-kayra-walnut: #4a3a34;
  --color-kayra-stone: #dedcd9;
  --color-tripova-lake: #1f8a80;
  --color-tripova-deep: #0e2f33;
  --color-tripova-sand: #f1ece3;
  --color-sorean-red: #c8282f;
  --color-sorean-blue: #1d3fd6;
  --color-sorean-cream: #fbeaea;
  --color-outsole-ink: #0f172a;
  --color-outsole-wash: #f0f4fa;
  --color-outsole-purple: #a21fe0;
  --color-arunika-bark: #2b2522;
  --color-arunika-sand: #e9e0d3;
  --color-kosu-yellow: #ffd600;
  --color-kosu-ink: #2b2b2b;
  --color-kosu-pink: #ff1f86;
  --color-stokpa-deep: #06312b;
  --color-stokpa-teal: #14a08a;
  --color-stokpa-mint: #dff3ee;
  /* font */
  --font-rv-grotesk: 'Bricolage Grotesque', 'Helvetica Neue', Arial, sans-serif;
  --font-rv-sans: '42dot Sans', 'Helvetica Neue', Arial, sans-serif;
  --font-rv-mono: 'IBM Plex Mono', ui-monospace, monospace;
}
```

**Halaman case study (05–08)** memakai warna primary yang sama dengan Home (token "dasar"). Satu-satunya pengecualian: kotak "Palette and type" di Kayra, yang tetap memakai `--color-kayra-paper`, `--color-kayra-stone`, dan `--color-kayra-walnut` karena menunjukkan palet produknya. Gambar mockup tetap memakai warna aslinya.

Font tambahan dari Google Fonts: Inter Tight (navigasi), Instrument Serif (aksen italic).

Gaya huruf halaman case study mengikuti Home:

| Bagian        | Gaya                                                                |
| ------------- | ------------------------------------------------------------------- |
| `body`        | `--font-rv-grotesk`, `font-variation-settings:"opsz" 14,"wdth" 100` |
| Judul besar   | grotesk 500, `letter-spacing:-.05em`                                |
| Label section | `--font-rv-sans` 700, 14px, huruf kapital, `-.05em`                 |
| Paragraf      | 300, 18px, `line-height:1.35`, `-.03em`                             |

## 4. Komponen yang berulang (buat satu kali di kode)

- `Nav`: logo "Finn." + pill Works / About / Skills / Contact
- `Footer`: dua varian, tinggi (Home, Works, About, Contact) dan ringkas (halaman detail)
- `NextBand`: blok "next project / case study" berujung bulat
- `ProjectRow` (Works, selang-seling kiri/kanan) dan `CaseStudyCard` (grid 4 kolom)
- Data karya sebaiknya satu file (`projects.ts`, `caseStudies.ts`), supaya Home, Works, dan "next" ikut dari sana

## 5. Interaksi

- **Carousel project di Home**: script di dalam frame Home. Klik slide samping memutar ke tengah; judul, deskripsi, angka, dan tombol "VIEW PROJECT" ikut berganti. Hover menjeda.
  Di prototype Doop, klik slide langsung membuka halaman project. Di kode: slide samping memutar, slide tengah membuka detail.
- **Animasi masuk** (`.rise`), latar titik bergerak (`.pg`), efek hover kartu dan tombol: ada di CSS tiap frame. Hormati `prefers-reduced-motion`.
- **Skills** di nav menuju section `skills` di Home.
- Link eksternal: email, LinkedIn, GitHub sudah terisi di footer dan Contact.

**Nama layer.** Semua elemen pembungkus, gambar, dan ikon di 13 halaman punya atribut `data-doop-name` (bahasa Inggris, contoh `Hero`, `Author bar`, `Note 01 · hero`, `Footer menu`). Teks tidak diberi nama karena panel Layers menampilkan isinya. Elemen baru harus ikut diberi nama. Nama ini bisa dipakai sebagai acuan nama komponen di kode.

## 6. Yang belum ada di desain

1. **Mobile dan tablet.** Semua halaman hanya desktop 1440 px, banyak memakai posisi absolut. Layout responsif harus diputuskan saat development (atau didesain dulu).
2. **Form Contact** masih gambar statis (`div`). Perlu input asli, validasi, state terkirim/gagal, dan layanan pengirim.
3. **Download CV** (About) belum punya file.
4. Tombol **Like** dan **Share** di Eye-Sky belum punya fungsi. Implementasikan atau hapus.
5. Halaman 404, meta/OG image, favicon.

## 7. Cek konten sebelum rilis

Teks case study dan project berupa draf yang disusun dari isi mockup. Periksa semua angka, peran, tahun, dan klaim hasil, terutama bagian "Outcome" Outsole.yk.

Adegan di halaman project (pagi hari di depan pintu, antrean enam orang, ajakan ke Bromo, Aris mengantar sepatu, pagi saat penghuni kos mengirim bukti transfer, dan sejenisnya) adalah ilustrasi cerita, bukan temuan riset. Nama dan angka di Outsole.yk dan Kosu diambil dari data contoh di layar desain. Angka di layar Stokpa berasal dari data demo lokal. Stokpa adalah produk berlisensi proprietary Padi Tech: pastikan boleh ditampilkan di portofolio publik. Peran di halaman tertulis "UI/UX designer"; sesuaikan kalau mencakup development.

Temuan pada gambar mockup (perlu diperbaiki di file sumber):

- Kayra: menu tertulis "Contatc".
- Kayra: halaman produk tertulis "Add to Chart" (seharusnya "Cart") dan "Simillar Furniture".
- Kayra: deretan logo informa, fabelio, Dekoruma, IKEA, AZKO. Hapus jika bukan mitra sungguhan.
- Tripova: tertulis "Galery", dan ejaan "Tripovia" tidak sama dengan "Tripova".
- Outsole.yk (Figma): badge di "Laporan worker & teknisi" terlihat hitam tanpa teks, foto "Kondisi awal" di tracking masih placeholder, dan total Rp 130.000 di tracking tidak merinci selisih Rp 10.000 dari item Rp 120.000 (di e-nota sudah ada "Biaya Pengiriman").
- Arunika: website-nya masih memuat isi contoh yang terlihat di layar (nama dan email fiktif, "Bank Contoh 0000 0000 00", NIB 0000000000000, ulasan bertanda contoh, harga data contoh). Website tetap berwarna cokelat dan berbahasa Indonesia; yang mengikuti Home hanya halaman portfolionya. Mockup laptop di hero (`Mockup Arunika.png`) masih menampilkan hero desain lama (gunung), sedangkan hero website sekarang Candi Prambanan.
- AF Consulting tampil dengan nama "Taxwell" di dalam desainnya. Pastikan nama yang dipakai.
- AF Consulting: email di footer dan Kontak tertulis "Kayra@email.com" (terbawa dari Kayra, begitu juga alamatnya).
- AF Consulting: hero Beranda menulis "Jakarta", tetapi alamat dan label peta menulis Semarang.
- AF Consulting: angka tidak konsisten (Beranda "10+ tahun, 250+ proyek", Tentang "15+ tahun, 50+ klien"), jam buka 08.00 vs 09.00, dan logo penghargaan ITR perlu dibuktikan atau dihapus.
- Kosu (Figma): layar bertanggal Desember 2026 sampai Januari 2027, sedangkan halaman project menulis Year 2025. Samakan.
- Kosu (Figma): layar "Gabung dengan kode" memberi penghuni baru kamar A-03, padahal di layar lain A-03 sudah diisi Fawwaz Akbar.
- Kosu (Figma): detail keluhan menulis Bagas Wicaksono di kamar A-06, tetapi di tagihan dan status kamar Bagas ada di A-07.
- Kosu landing page: angka (1.200+ pemilik, 18 rb kamar, 97%), testimoni, harga, kontak, dan peta adalah contoh.
- Kopi Sorean: menu, harga, foto, dan cabang adalah contoh.
- Kopi Sorean: desain mobile (`2lfHBF_PBv`) masih memakai gambar mockup HP di bagian "Satu gelas. Satu merek.", sedangkan desktop sudah memakai kartu maskot. Samakan di file sumber, lalu ekspor ulang.

## Animasi (motion) — semua halaman

- Home punya skrip motion sendiri (`<style data-rv-motion>` + `<script data-rv-motion>`): reveal saat scroll, teks heading dipecah per huruf, preloader "Finn.", parallax, smooth scroll (Lenis).
- Dua belas halaman lain (Works, About, Contact, 5 case study, 5 project) memakai versi generik dari skrip yang sama, ditempel sebelum `</body>`. Skrip ini otomatis mendaftarkan `h1–h4`, `p`, `li`, `figure`/`img` besar, `.crop`, `.page`, tombol pill dan band "Next". Heading pendek dipecah per huruf, sisanya naik pelan (`up`), gambar besar muncul dengan `clip`.
- Dilewati otomatis: nav/top bar, elemen `fixed`/`sticky`, elemen yang sudah punya animasi/opacity/filter inline, gambar di dalam hero dan gambar `absolute` (mockup hero tidak ikut bergerak), heading dengan teks gradien (`background-clip:text`).
- Mati otomatis bila `prefers-reduced-motion` atau `navigator.webdriver` (render Doop dan screenshot tetap statis dan tidak ada yang tersembunyi). Elemen yang terlewat saat loncat scroll tetap ditampilkan.
- Tanpa preloader di halaman selain Home, supaya perpindahan antarhalaman tidak berulang.
- Bila heading/komponen baru ditambahkan, tidak perlu mendaftar manual: cukup pakai tag/kelas di atas. Tambahkan `style="animation:none"` pada elemen yang tidak boleh bergerak.

## Tablet (768 px) — desain di Doop

Halaman Doop **"Tablet 768 — Final v4"** (`M6FwXVhYSS`) berisi empat frame lebar 768 px:

| Frame                    | ID           | Catatan                                                                                                                                                    |
| ------------------------ | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| T01 Home — tablet 768    | `5dLGCLW_Pl` | Hero, intro + kipas mockup, tools, angka, carousel Works (kartu tengah + dua kartu mengintip), Skills (preview Eye-Sky), Process, About + FAQ, CTA, footer |
| T02 Works — tablet 768   | `QOyARZriuM` | Grid 2 kolom untuk 4 case study; 5 project ditumpuk (gambar penuh di atas, teks di bawah)                                                                  |
| T03 About — tablet 768   | `xrXZc4mvbT` | Hero dengan foto di kanan bawah judul, Journey, Core skills (2 + 1 kartu), tools                                                                           |
| T04 Contact — tablet 768 | `qtzuHmi1g9` | Baris kontak lalu formulir selebar halaman                                                                                                                 |

- Aturan yang dipakai: margin samping 32 px, konten 704 px, judul raksasa 196–248 px, heading section 28 px, kolom desktop yang berdampingan ditumpuk.
- Semua layer punya `data-doop-name`. Belum ada animasi dan belum ada tautan prototype antar frame tablet.
- Belum didesain: halaman detail (3 case study, 5 project) dan versi mobile (≤ 767 px).

### Tablet — halaman detail (9 frame, halaman `M6FwXVhYSS`)

| Frame             | ID           | Tinggi |
| ----------------- | ------------ | ------ |
| T05 AF Consulting | `YcDGgjE9Vv` | 12343  |
| T06 Kayra         | `GAf1btJNHG` | 11356  |
| T07 Tripova       | `6zildMEHbW` | 10094  |
| T08 Kopi Sorean   | `fvdcNSNWT6` | 15988  |
| T09 Eye-Sky       | `PDxSIz3R04` | 7203   |
| T10 Outsole.yk    | `n__vEwWkUg` | 11366  |
| T11 Arunika       | `1sLibllvp-` | 14800  |
| T12 Kosu          | `pO75SuqHtX` | 14878  |
| T13 Stokpa        | `zGK3lxok96` | 12622  |

- Teks, angka, dan URL gambar sama dengan desktop. Kolom berdampingan ditumpuk; layar desain penuh ditampilkan satu per baris (dua per baris di Arunika dan Kosu supaya tinggi frame < 16.384 px, batas ekspor Doop).
- Titik lemah yang diketahui: strip detail Kayra (nav, logo) kecil; layar dua-per-baris dan strip homepage Arunika/Kosu kecil (skala ~0,25–0,39); area kosong di samping ponsel pada Kopi Sorean (mobile).
- Halaman detail desktop tidak punya band kontak, jadi versi tablet juga tidak. Tautan "next" masih menunjuk ke path desktop; belum ada wiring prototype dan animasi.
- Belum dirender ulang setelah perbaikan terakhir: Kopi Sorean (kartu mitra, badge Operator) dan Outsole.yk (posisi ponsel tracking). Dua slice Kosu tidak dibuka agen.

### Perbaikan tablet (putaran 2)

- T06 Kayra: strip nav dan logo di-crop ulang (skala ~0,56–0,66), tombol cart punya crop sendiri.
- T08 Kopi Sorean: tahap mobile jadi dua ponsel berdampingan + kartu catatan di bawah (15.988 → 13.218 px).
- T10 Outsole.yk: dirender ulang penuh, tidak ada yang terpotong.
- T11 Arunika dan T12 Kosu dipecah dua karena batas ekspor Doop 16.384 px; semua layar kini selebar 704 px. Bagian 1 di y=0, bagian 2 tepat di bawahnya (y=17000, x sama):

| Frame             | ID           | Tinggi |
| ----------------- | ------------ | ------ |
| T11 Arunika (1/2) | `1sLibllvp-` | 10.091 |
| T11 Arunika (2/2) | `AzOiydLSFp` | 12.245 |
| T12 Kosu (1/2)    | `pO75SuqHtX` | 11.588 |
| T12 Kosu (2/2)    | `1vvbwq0N3k` | 6.292  |

- Layar yang lebih tinggi dari 760 px di-crop 760 px dari atas dengan bar "Cropped · the page continues" (Arunika).

## Mobile (390 px) — desain di Doop

Halaman Doop **"Mobile 390 — Final v4"** (`0f-_gsuYvB`), 13 frame, y=0, jarak x 500:

| Frame             | ID           | Tinggi |
| ----------------- | ------------ | ------ |
| M01 Home          | `IK9Yctz83V` | 7.574  |
| M02 Works         | `gPYIbwk1yW` | 7.093  |
| M03 About         | `L3fFAtVb7B` | 5.044  |
| M04 Contact       | `7giNEEO1Cp` | 2.308  |
| M05 AF Consulting | `fRi_SfN-di` | 12.873 |
| M06 Kayra         | `bmDOBH2TGi` | 9.844  |
| M07 Tripova       | `nVnTIfUt_X` | 9.378  |
| M08 Kopi Sorean   | `ceqrmtHoe0` | 13.777 |
| M09 Eye-Sky       | `_IyUQbonXK` | 6.966  |
| M10 Outsole.yk    | `RIFZo5ZzHV` | 10.701 |
| M11 Arunika       | `rcW9o1TCCQ` | 13.728 |
| M12 Kosu          | `oPXLKVKdxC` | 15.937 |
| M13 Stokpa        | `jej0m_YvnG` | 14.719 |

- Aturan: satu kolom, margin 20 px (konten 350), bar atas = logo + tombol menu bulat 44 px (menu tertutup), tombol ≥ 44 px, teks ≥ 15 px, caption ≥ 12 px. Panel menu yang terbuka belum didesain.
- Layar desain: ditampilkan selebar 350 px, dipotong jadi bagian berlabel "Part x / y" bila terlalu tinggi; carousel (satu kartu + kartu berikutnya mengintip 24 px) dipakai di Home, Arunika (langkah booking, trip privat, scroll homepage). Di render statis, kartu ke-2 dan seterusnya hanya terlihat sebagai tepi.
- Titik lemah yang diketahui: AF — halaman About dan Services hanya 760 px teratas; Kopi — teks di ponsel kecil (170 px), beberapa badge menutupi huruf pertama; Kosu — potongan landing 300 px (bukan 350) supaya < 16.384 px; M03 — kartu skill punya celah kosong di atas judul; Kayra — garis tipis di close-up 4.
- Belum ada tautan prototype dan animasi; tautan "next" masih menunjuk path desktop.

## Pembaruan 2026-12-15 (PRD v3 dan About)

- PRD v3.0: stack final **Astro 5 + TypeScript (hybrid, server Node)**; Rust dinilai berlebihan untuk portfolio ini (PRD §5.2). Kontrak formulir (§9) tidak bergantung bahasa.
- About, bagian Journey: entri baru **UI/UX & Web Dev Intern — FOLKASTUDIO, Aug 2026 — Feb 2027** (tahun mulai perlu dikonfirmasi) di desktop `fmN-G3K6Qo` (3882 px), tablet `xrXZc4mvbT` (4526 px), dan mobile `L3fFAtVb7B` (4991 px).

## M0 — setup Astro (selesai)

- Scaffold di root `Portov3`: Astro 7.5, `@astrojs/node` 11 (hybrid), TypeScript strict, ESLint 10 + `eslint-plugin-astro` (tanpa `jsx-a11y`: belum mendukung ESLint 10; a11y lewat axe di M1), Prettier + `prettier-plugin-astro`, Vitest 5, npm.
- Ada: token Doop (`src/styles/tokens.css`), `Base` layout, `Nav` (pill + tombol menu mobile sementara), `Footer`, 404, `/healthz` (server), halaman contoh `/` yang memuat 13 route + ID frame Doop (`src/lib/routes.ts`).
- QA otomatis: `npm run qa` (sekali) atau `npm run qa -- --loop=4` (auto-fix Prettier/ESLint lalu ulangi). Gerbang: format, lint, `astro check`, Vitest, build, smoke server. CI: `.github/workflows/ci.yml`.
- Belum: Playwright/axe/Lighthouse (M1), font self-host, folder aset gambar, repo git, domain di `astro.config.mjs`.
- `npm audit`: temuan moderate `css-what` via `svgo` (dependensi Astro); perbaikannya memaksa Astro turun versi, jadi dibiarkan dulu.

## M1 — komponen dasar (selesai)

- **Font self-host** lewat `@fontsource` (Bricolage Grotesque opsz, Inter Tight, 42dot Sans, Instrument Serif, IBM Plex Mono); tanpa permintaan ke Google (diuji E2E). Bricolage memakai varian `opsz` karena desain memakai `font-variation-settings: 'opsz' 14`.
- **Gerak**: `src/scripts/motion.ts` + `src/styles/motion.css` (port skrip Doop; Lenis dari npm). Mati bila reduced-motion atau otomasi (`navigator.webdriver`), kecuali dipaksa dengan `window.__rvForce = true` (dipakai uji). Opt-out per elemen: `data-no-motion`; teks hero: `data-hero`; band "Next": `data-next`.
- **Nav**: pill desktop/tablet (ukuran tablet 42px sesuai Doop), tombol menu mobile 44 px dengan panel sementara (Esc, klik di luar, Tab terkunci, fokus kembali). Desain panel terbuka belum ada (OQ-01).
- **Footer**: tiga tata letak mengikuti frame Doop (desktop kanvas 1440, tablet 2 kolom, mobile bertumpuk).
- **Gambar**: komponen `Figure` (`astro:assets`, WebP 480–1920 px, lazy, ukuran eksplisit). Contoh: mockup Eye-Sky 5,9 MB menjadi 13–254 KB.
- **QA**: gerbang baru `html` (`scripts/check-html.mjs`: lang/title/deskripsi/canonical, satu h1, `<img>` beserta alt/width/height, tanpa aset dari Doop/PortoV2/Google/unpkg, batas ukuran gambar) dan `e2e` (Playwright via Edge lokal, 3 viewport: axe WCAG 2.2 AA, menu mobile, skip link, 404, tanpa scroll horizontal 320–1920, font self-host, reduced-motion, tanpa JS, motion dipaksa).
- **Belum**: regresi visual piksel terhadap render Doop (mulai M2, setelah ada halaman nyata; butuh `scripts/ambil-baseline-doop`), Lighthouse CI.

## M2 — Home lengkap di 3 ukuran (selesai 2026-12-15)

**Hasil:** `src/pages/index.astro` kini Home asli: `Hero`, `Intro`, `Works`, `Skills`, `Process`, `AboutFaq`, `Cta` (di `src/components/home/`) + `Footer variant="home"`. Dibangun paralel oleh tiga agen dari frame Doop `rfX5pCtYvX` (1440), `5dLGCLW_Pl` (768), `IK9Yctz83V` (390), lalu digabung dan di-QA.

- **Aset:** semua gambar Doop diunduh ke `src/assets/home/` dan ikon ke `src/assets/icons/`; keluar sebagai WebP responsif via `astro:assets`. Tidak ada hotlink ke Doop.
- **Data:** `src/data/works.ts` (5 project, dipakai ulang oleh `/works`). Carousel di `src/scripts/home/works-carousel.ts`: coverflow 3D, klik sisi memutar ke tengah, klik tengah/"VIEW PROJECT" membuka detail, dots, panah kiri/kanan, swipe, auto-advance (tahan 2,6 dtk + geser 1 dtk; jeda saat hover/fokus keyboard, lanjut lagi setelah pilihan manual, mati bila reduced-motion; tanpa tombol pause), live region "Slide x of 5", tanpa JS tampil project pertama + daftar 5 tautan.
- **Responsif:** mobile <768, tablet 768–1199, desktop ≥1200 (maks 1440). `--gutter` 20/32/80 px di `tokens.css`. Nav kini `position:absolute` di atas halaman.
- **Performa:** `src/styles/fonts.css` (hanya subset latin, dihasilkan dari Fontsource), preload 2 font kritis, `build.inlineStylesheets: 'always'`, `content-visibility:auto` + `contain-intrinsic-block-size` per breakpoint untuk section di bawah lipatan (`global.css`), favicon `public/favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png` (dipotong dari logo resmi `logo_v4_dark_mode_mark`, 2026-12-16).
- **Perbaikan bug:** fallback scroll di `motion.ts` kini mengungkap elemen di ujung halaman (sebelumnya label footer dan foto CTA mobile tak pernah muncul); audit HTML menerima `alt` kosong (Astro menulisnya `alt` tanpa nilai).
- **QA:** `npm run qa -- --loop=3` hijau (format, lint, types, 7 unit, build, html, smoke, 57 e2e lolos/12 skip). Tes baru `tests/e2e/home.spec.ts` (E2E-01: carousel, FAQ, tautan, tanpa JS). Playwright kini 3 worker dan timeout 60 dtk (Home berat bila 6 browser paralel). Axe memaksa `content-visibility: visible` agar semua bagian terukur.
- **Alat baru:** `npm run baseline:doop` (unduh render Doop ke `tests/visual/baseline/`), `npm run visual` (bandingkan build vs Doop, laporan di `tests/visual/report/`, tidak memblokir), `npm run perf` (Lighthouse 13.8.0 via npx, anggaran Performance ≥ 90 & Accessibility ≥ 95).

**Angka terukur (build, Edge):**

| Ukuran | Tinggi build | Tinggi desain                                         | Mismatch piksel (satu halaman) |
| ------ | ------------ | ----------------------------------------------------- | ------------------------------ |
| 1440   | 8060         | 8109 (±59 px ruang putih kosong di bawah footer Doop) | 5,2%                           |
| 768    | 8103         | 8100                                                  | 7,5%                           |
| 390    | 7550         | 7574                                                  | 10,5%                          |

Lighthouse Home: mobile Performance 92–96 (LCP 1,3 s, CLS ≈ 0, TBT 220–350 ms), desktop 99–100; Accessibility 100, Best Practices 100, SEO 100.

**Belum sesuai PRD / catatan jujur:**

- Ambang visual PRD §12.3 (≤1% / ≤2%) **tidak tercapai** dengan diff piksel satu halaman penuh. Penyebab: teks Bricolage dirender ±5% lebih lebar di sini karena `opsz` 14 dipaksa global, dan selisih vertikal kecil menggeser semua bagian di bawahnya. Perbandingan visual berdampingan tiga ukuran menunjukkan kecocokan sangat dekat. Usul: ukur per section (disejajarkan di tiap section) dengan ambang yang realistis, atau jadikan laporan saja. Menunggu keputusan.
- Headline hero memakai animasi CSS; tangkapan beku pada t≈0 menampilkan keadaan awal (tanpa kotak seleksi). Gunakan reduced-motion untuk keadaan akhir.
- Penyimpangan kontras kecil dari desain demi WCAG AA: chip "AI"/tag tipe, tombol "Start a Project", kartu samping About (opacity 0.8), label micro footer. Chevron FAQ ditambahkan. Tombol pause/start carousel Works dan About dihapus atas permintaan (2026-12-16): untuk WCAG 2.2.2 kini hanya ada jeda saat hover/fokus keyboard dan reduced-motion, tidak ada cara menjeda di layar sentuh.
- FAQ: desain hanya menulis jawaban pertama. Lima jawaban lain ditulis di kode (2026-12-16, atas permintaan) berdasarkan isi situs; perlu dicek pemilik, dan frame Doop belum memuatnya.
- Proses punya satu langkah ([ DISCOVER ]); struktur `<ol>` siap diperluas.
- Dev server: Astro 7 hanya mengizinkan satu server dev per proyek (ada satu di port 4321 yang bukan dari saya).

## M3 — Works, About, Contact, backend (selesai 2026-12-15; diverifikasi per proyek)

**Halaman (dibangun paralel dari frame Doop, lalu digabung):** `/works` (`src/components/works/*`, `src/data/works-index.ts`), `/about` (`src/components/about/*`, Journey dari content collection `journey` di `src/content.config.ts` + `src/content/journey/*.json`, magang FOLKASTUDIO Aug 2026 — Feb 2027 ditandai `current`), `/contact` (SSR, `prerender = false`; `src/components/contact/*`, `src/scripts/contact-form.ts`).

**Backend (`src/server/`, plain TypeScript, bisa diimpor langsung oleh Node):** `config.ts` (env divalidasi zod; produksi gagal cepat bila `IP_HASH_SALT`, `SMTP_URL`, `CONTACT_TO`, `CONTACT_FROM` kosong), `db.ts` + `schema.ts` + `drizzle/0000_init.sql` (SQLite, CHECK pada `need` dan `email_status`, dua indeks PRD), `contact.ts` (logika endpoint: batas 16 KB, JSON/form, honeypot, validasi, batas laju 5/jam dan 20/hari per hash IP, simpan, antrekan), `outbox.ts` (retry eksponensial 30 dtk × 2^n, maks 5×, `pending → sent/failed`, peringatan bila pending > 15 menit), `mailer.ts` (teks polos, subjek satu baris), `headers.ts`, `logger.ts` (pino, tanpa PII), `ip.ts`, `uuid.ts` (v7), `health.ts`. Rute: `src/pages/api/contact.ts`, `src/pages/readyz.ts`, `src/middleware.ts` (request id, header, log satu baris per permintaan tanpa query string, memulai worker).

**Keputusan yang menyimpang dari PRD v3.0 (sudah dicatat di PRD):**

- Formulir memakai endpoint `POST /api/contact` (JSON atau form URL-encoded), bukan Astro Actions: kontrak §9 butuh `code` stabil dan `Retry-After` yang tidak bisa dihasilkan Actions. Tanpa JS: 303 ke `/contact?sent=1#contact-form` atau `/contact?error=<code>#contact-form`.
- Penangkap email lokal `npm run mail` (`scripts/mail-catcher.mjs`, SMTP 1025 + HTTP 8025) menggantikan Mailpit (tidak mengunduh biner luar).
- OQ-03 dan OQ-04 belum dijawab: dipakai usulan PRD (SQLite; SMTP lewat env). Default dev tidak pernah mengirim ke alamat sungguhan (`owner@example.test`).
- Header: `security.csp` Astro (hash otomatis, tanpa `unsafe-inline` untuk skrip; `style-src-attr 'unsafe-inline'` untuk atribut `style=""`) + `staticHeaders: true`; header lain (`nosniff`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors`, `X-Frame-Options`) dari `src/server/headers.ts`. File statis tidak melewati middleware, jadi `scripts/serve.mjs` (pembungkus produksi, dipakai juga oleh smoke dan Playwright) menambahkannya pada semua respons dan memvalidasi env sebelum start. CSP tambahan milik kita tidak boleh memuat `default-src`/`script-src` (tiap kebijakan diterapkan sendiri-sendiri dan memblokir skrip berhash Astro). Kompresi (gzip/br) diserahkan ke proxy (Caddy) — belum diverifikasi.
- zod di browser: `src/scripts/zod-no-eval.ts` (`jitless`) harus diimpor paling awal agar tidak ada pelanggaran `unsafe-eval`.

**Perbaikan bersama:** kontras item nav aktif (aksen dicampur 72% navy, sebelumnya 3,68:1); `Footer` default tablet min-height 640 px dan wordmark desktop di `left: 66.67%` sesuai frame Works/Contact/About (**belum dibandingkan ulang secara visual**); Playwright: mail catcher + server uji dengan DB sementara, batas laju dilonggarkan untuk suite (dicakup tes integrasi).

**Tes:** vitest 43 lolos (36 integrasi mencakup API-01…13 dan 15, config, outbox dengan SMTP sungguhan dalam proses). E2E baru: `api.spec.ts` (health, header API-14, 415/400/413/405, form POST), `contact-flow.spec.ts` (E2E-03, E2E-04, honeypot, E2E-07 tanpa JS, E2E-09 keyboard), `csp.spec.ts`, plus spec per halaman dari agen (`works`, `about`, `contact`); axe dan sapuan lebar kini mencakup `/works`, `/about`, `/contact` (+ `?sent=1`, `?error=`).

**Status verifikasi:**

- `vitest` 43 lolos; `astro check` 0/0/0; format, lint, smoke (termasuk `/readyz`, `/works`, `/about`, `/contact`) hijau.
- Playwright dijalankan per proyek dengan `--workers=1` (satu putaran `npm run qa` penuh dengan 3 worker pernah dihentikan sistem karena memori; di mesin ini jalankan suite dengan 1 worker): desktop 86 lolos, mobile 85 lolos setelah perbaikan tes Works (menu mobile bernama "Menu"), tablet lolos setelah axe dibuat deterministik (`reducedMotion`, karena axe mengukur teks setengah transparan saat animasi masuk). Termasuk E2E-03/04/07/09 dengan email sungguhan ke penangkap, header API-14, 0 pelanggaran CSP di semua halaman.
- Visual vs Doop (laporan, bukan gerbang): tinggi halaman cocok ±4 px di 3 halaman × 3 ukuran; mismatch piksel Works 5,1–5,5%, About 5,2–6,7%, Contact 3,5–3,7%.
- Lighthouse (mobile/desktop): Contact 100/100, Works 98/100, Home 92–96/100; Accessibility 100 di semuanya.
- Belum: `scripts/cek-konten`, uji beban k6 (M5), Dockerfile belum pernah dibangun, kompresi di proxy belum diverifikasi.
- Dev server di port 4321 (bukan dari sesi ini) perlu di-restart agar membaca `src/content.config.ts`, middleware, dan config CSP.

## CV (2026-12-15)

`public/cv.pdf` = "CV ATS - Muhammad Alfi Syahrir Rahman.pdf" dari folder Downloads pemilik (117 KB, 1 halaman). Tombol Download CV di About mengunduh sebagai "Muhammad Alfi Syahrir Rahman - CV.pdf"; tes: `api.spec.ts` (PDF asli, tipe `application/pdf`) dan `about.spec.ts`. Untuk Cek Konten (PRD §14), isi CV berbeda dari situs di beberapa hal; **belum diputuskan pemilik**:

- `public/cv.pdf` dibiarkan apa adanya atas keputusan pemilik; isinya memuat telepon dan nilai akademik, jadi keduanya publik lewat `/cv.pdf`. Kontak yang ditulis di situs dan dokumen hanya Gmail, LinkedIn, dan GitHub.
- CV menulis "Outsale.yk", situs "Outsole.yk"; CV menulis Produktif.dev (UI/UX Designer, Des 2025 — sekarang) dan Study Club UKM IK (UI/UX Mentor, Des 2025 — Jan 2026), sedangkan situs menyebut PESONA UTDI untuk mentoring dan belum menyebut Produktif.dev.
- CV tidak memuat magang FOLKASTUDIO (Aug 2026 — Feb 2027).
- CV menautkan portofolio lama `portofolio-alfi-v2.my.id`.

## M4 — 4 case study + 5 project (selesai 2026-12-15)

**Struktur.** Koleksi `caseStudies` dan `projects` di `src/content.config.ts` (zod, `looseObject`; `next` adalah `reference`, jadi tautan rusak = build gagal). Satu JSON per halaman di `src/content/case-studies/` dan `src/content/projects/` berisi teks cerita (lead, fakta, bab, kutipan, epilog; kunci tambahan khusus halaman). Layout tiap halaman ada di komponen view `src/components/case-studies/<Nama>.astro` dan `src/components/projects/<Nama>.astro` (+ folder sub-komponen), route dinamis `src/pages/case-studies/[slug].astro` dan `src/pages/projects/[slug].astro`. Gambar: `src/assets/case-studies/<slug>/` dan `src/assets/projects/<slug>/` (hasil potongan sharp, WebP/JPG; skrip pemotong ada di folder kerja agen, bukan di repo). Props bersama: `src/lib/detail.ts`.

**Footer.** `Footer` punya varian `case` (desktop 307 px, satu baris), `project` (desktop 480 px tanpa blok email) dan `project-tight` (mobile lebih rapat, Socials sebelum ©2026; dipakai Kosu dan Stokpa; Eye-Sky, Outsole.yk dan Arunika memakai urutan mobile standar sesuai frame). Tablet memakai footer standar. `Nav` menandai Works aktif di `/case-studies/*` dan `/projects/*`. Wordmark footer diskalakan agar tidak terpotong di 320 dan 1200 px.

**Band "next".** `detail/NextBand.astro` (case study; ada prop `tablet`, `mobile`, `compact`, `imagePosition`). Frame project memakai band yang berbeda (nama besar + teaser + tombol VIEW PROJECT): tiap halaman punya `NextProject.astro` sendiri (Stokpa, Arunika, Kosu, Outsole.yk) dan Eye-Sky memakai kartu "More stories" + banner kontak. Ini duplikat yang bisa digabung jadi satu komponen bersama (utang teknis, bukan bug).

**Verifikasi (1 worker per proyek).**

- Statis: format, lint, `astro check` 0/0/0, vitest 47 (termasuk `tests/unit/content-chain.test.ts`), build, audit HTML 13 halaman, smoke 16 rute (h1 tiap halaman detail diperiksa).
- Playwright penuh sebelum perbaikan footer terakhir: desktop 200 lolos, mobile 173, tablet 149 (sisanya dilewati by design). Setelah perbaikan footer: layout, a11y, dan chain di desktop dan mobile ulang, lolos.
- Tes baru: `detail-<slug>.spec.ts` ×9, `detail-chain.spec.ts` (E2E-05 kedua rantai, E2E-01, E2E-06 motion, E2E-07 tanpa JS, Works aktif di nav), `pages.ts` (daftar bersama), halaman detail ditambahkan ke a11y, layout (tanpa scroll horizontal 320–1920), dan csp.
- Axe: perbaikan yang saya buat setelah agen selesai: `aria-label` pada `<p>` (role="img"), struktur `<dl>` (avatar di dalam `dd`), kontras aksen biru kecil (dicampur navy ±64%), label di atas latar gelap.
- Visual vs Doop (laporan): tinggi halaman cocok ±9 px untuk 22 dari 25 kombinasi; terbesar Outsole.yk mobile −37 (panggung Fig. 04 sedikit lebih pendek), Arunika desktop −23. Mismatch piksel 2,7–20% (angka tinggi di Outsole.yk mobile 20% dan Arunika mobile 18%: bukan gerbang). Arunika dan Kosu tablet (frame dua bagian) tidak dibandingkan otomatis.
- Lighthouse mobile/desktop: Arunika 95/100, Stokpa 98/100, Kayra 91/100 (LCP 3,5 s di mobile karena foto besar), Accessibility 100 di semuanya.

**Catatan konten untuk Cek Konten (§14), dari agen; tidak diubah.**

- Kayra: gambar memuat "Contatc", "Add to Chart", "Simillar Furniture", dan logo retail (informa, fabelio, Dekoruma, IKEA, AZKO). Tripova: "Galery", "Tripovia". AF: nama "Taxwell" di dalam desain.
- Kosu: tahun 2025 vs layar Des 2026 – Jan 2027; kamar A-03 dan A-06/A-07 tidak konsisten; counter hero "4 — 5" vs band "05 — 05".
- Stokpa: fakta menulis peran "UI/UX designer" sementara kartu Works "Cashier app"; teks Indonesia di layar ("Estimasi 9 unit", "Habis"); produk proprietary Padi Tech, izin tampil belum dikonfirmasi.
- Arunika: mockup laptop di hero masih menampilkan hero lama (gunung); peran "UI/UX designer", platform "Website & Mobile", tetapi hanya tangkapan desktop; data contoh ("Bank Contoh").
- Eye-Sky: kartu "UI/UX Designer · UTDI" vs JSON `role` "Smart city app"; tombol Like dihapus, Share dipertahankan (Web Share API, cadangan salin tautan).
- Kopi Sorean: mobile memakai mockup HP, desktop kartu maskot (HANDOFF §7); menu, harga, cabang adalah contoh.
- Penomoran berbeda per frame ("Part 1 / 4" di tablet vs "Part 1 of 3" di mobile) disalin apa adanya.

**Belum.** Perbandingan visual otomatis untuk tablet Arunika dan Kosu (dua frame); `scripts/cek-konten`; k6 (M5); Dockerfile belum pernah dibangun; kompresi di proxy; OQ-02…10 dan keputusan konten CV (lihat bagian CV).

## Audit keamanan dan pembersihan backend (2026-12-18)

- Satu request `TRACE /` mematikan proses Node (bug adapter Astro Node: `new Request` menolak TRACE/TRACK). `scripts/serve.mjs` kini menjawab 405 untuk metode selain GET/HEAD/OPTIONS sebelum sampai ke adapter; ada tes e2e di `tests/e2e/api.spec.ts`.
- Backend formulir dihapus karena formulir sekarang membuka Gmail/`mailto:` di browser: tidak ada lagi `/api/contact`, `/readyz`, database SQLite, outbox, SMTP, rate limit, penangkap email, `drizzle/`. Produksi tidak butuh rahasia apa pun (hanya `APP_ENV`, `LOG_LEVEL`). `/contact` kini halaman statis.
- CI GitHub Actions dihapus (tidak dipakai; Vercel membangun sendiri, tes dijalankan manual lewat `npm run qa`). Audit npm: sisa 5 moderate (rantai astro → svgo → css-what, hanya saat build).
- Bagian lama di atas yang menyebut SQLite, outbox, SMTP, atau `/api/contact` sudah tidak berlaku.

## Hosting di Vercel (2026-12-18)

- Situs sekarang **sepenuhnya statis** (tanpa adapter dan tanpa server Node): `@astrojs/node`, `pino`, `src/server/`, `src/middleware.ts`, `/healthz`, Dockerfile, dan `.dockerignore` dihapus. Format build `file` (`about.html`) + `trailingSlash: 'never'`; `vercel.json` memakai `cleanUrls` dan `trailingSlash: false`, jadi tiap halaman punya satu alamat (`/about`). HSTS tidak diset sendiri: Vercel sudah menambahkannya otomatis.
- **Header keamanan** (CSP tambahan, nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options, COOP) dan cache aset `/_astro/` ada di `vercel.json`. `scripts/serve.mjs` hanya pratinjau lokal `dist/` yang meniru Vercel (dipakai `npm start`, smoke, Playwright, Lighthouse); bukan untuk produksi.
- **Alamat publik** (canonical, og, `robots.txt`, `sitemap.xml`) diambil dari env `SITE_URL` (mis. `https://namakamu.my.id`); jika kosong, dari domain produksi Vercel (`VERCEL_PROJECT_PRODUCTION_URL`, otomatis); jika tidak ada, `http://localhost:4321`. Setelah domain .my.id dihubungkan di Vercel, isi `SITE_URL` di Project Settings → Environment Variables lalu deploy ulang.
- Halaman 404 memakai `noindex`. Bagian di atas yang menyebut Docker, serve.mjs sebagai produksi, atau header dari middleware sudah tidak berlaku.
- `public/cv.pdf`: metadata dokumen (Author "IP GAMING", Creator/Producer Word, paket XMP) dihapus; isi dan tampilan halaman tidak berubah (teks, posisi, ukuran halaman identik).
