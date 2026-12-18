> **Catatan (2026-12-18):** dokumen ini ditulis saat situs masih direncanakan memiliki backend. Bagian yang menyebut SQLite, outbox, SMTP, `/api/contact`, rate limit, Docker, dan Caddy **tidak berlaku lagi**: situs sekarang statis di Vercel dan formulir membuka Gmail/`mailto:`. Lihat bagian terakhir `HANDOFF.md`.

# Portfolio Alfin Rahman — Product Requirement Document (PRD)

## Portfolio Web: Astro + TypeScript (hybrid, dengan server)

**Versi:** 3.0 · **Tanggal:** 2026-12-15 · **Pemilik produk:** Alfin Rahman
**Peran penyusun:** Senior Full-Stack Developer (arsitektur, kontrak, DevEx) dan QA Engineer (uji,
penerimaan, gerbang rilis)
**Acuan utama: desain di Doop** (kanvas `aOQX_ZqO4C`). Dokumen ini **tidak mengulang isi desain**;
yang dicatat hanya apa yang tidak terlihat di desain: perilaku, data, kontrak, dan cara menguji.
Rincian desain dan temuan ada di `HANDOFF.md`.

**Riwayat keputusan stack:** v1 Astro + Axum → v2 Rust penuh (Leptos + Axum) → **v3 Astro +
TypeScript**. Rust dinilai berlebihan untuk portfolio ini (lihat §5.2). Bukan situs statis murni:
Astro berjalan dalam mode hybrid dengan server Node untuk bagian dinamis.

---

## 1. Overview

Portfolio UI/UX designer dan front-end developer: 4 case study, 5 project, 13 halaman, tiga ukuran
(desktop 1440, tablet 768, mobile 390). Halaman konten dirender statis saat build; bagian dinamis
(formulir Contact, antrean email, health check) berjalan di server Node yang sama.

- **Desain adalah kontrak.** Tampilan, tipografi, token, dan gerak mengikuti Doop (§6).
- **Satu bahasa: TypeScript.** UI, server, dan alat bantu dalam satu repo; tanpa layanan terpisah.
- **Seminimal mungkin.** Tidak ada CMS, akun, atau layanan yang tidak dibutuhkan desain.

## 2. Tujuan (target v1)

| #   | Tujuan                           | Ukuran                                                                         |
| --- | -------------------------------- | ------------------------------------------------------------------------------ |
| G1  | Setia pada desain di tiga ukuran | Selisih piksel ≤ 1% pada 1440 dan ≤ 2% pada 768/390 terhadap render Doop       |
| G2  | Cepat walau gambar besar         | Mobile: LCP ≤ 2,5 s, CLS ≤ 0,1, INP ≤ 200 ms, Lighthouse Performance ≥ 90      |
| G3  | Bisa dipakai semua orang         | Lighthouse Accessibility ≥ 95; 0 pelanggaran axe serious/critical; WCAG 2.2 AA |
| G4  | Pesan kontak sampai dengan andal | ≥ 99% pesan valid terkirim ke email ≤ 60 detik; 0 pesan hilang                 |
| G5  | Karya baru mudah ditambah        | Satu project = satu berkas konten + aset, ≤ 30 menit, tanpa mengubah komponen  |
| G6  | Kode terjaga                     | CI hijau wajib merge; ESLint, `astro check`, Prettier                          |

## 3. Non-Goals

CMS/panel admin · login, komentar, akun · blog · multi-bahasa (struktur disiapkan) · tema gelap
global · analitik berbasis cookie (lihat OQ-06) · bahasa selain TypeScript untuk produk.

## 4. Pengguna

| Persona                     | Tujuan                                       | Penting                                  |
| --------------------------- | -------------------------------------------- | ---------------------------------------- |
| Recruiter / HR              | Menilai kemampuan dalam 2–3 menit            | Home, Works, About, CV, nyaman di ponsel |
| Calon klien                 | Memastikan cocok, lalu mengajak bekerja sama | Case study, project, formulir yang jalan |
| Sesama desainer / developer | Melihat proses dan kualitas eksekusi         | Halaman detail, animasi halus            |
| Pemilik (Alfin)             | Menerima pesan, menambah karya, biaya kecil  | Email andal, konten mudah, hosting murah |

## 5. Keputusan Teknologi

### 5.1 Pilihan

| Lapisan     | Pilihan                                                                                                                                        |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework   | **Astro 7** (mode `static` + endpoint `prerender = false`), TypeScript strict                                                                  |
| Interaktif  | Skrip TypeScript kecil per komponen (carousel, menu mobile, formulir); tanpa framework UI. Preact hanya bila terbukti perlu                    |
| Gaya        | CSS biasa dengan token dari Doop (`tokens.css`), tanpa framework CSS                                                                           |
| Gerak       | `src/scripts/motion.ts`: port skrip gerak Doop (split huruf, reveal, Lenis dari npm, di-bundle)                                                |
| Konten      | **Astro Content Collections** (loader `glob`/`file`, skema **zod**) untuk case study dan project                                               |
| Gambar      | `astro:assets` (sharp): WebP/AVIF + `srcset` otomatis                                                                                          |
| Server      | `@astrojs/node` (standalone); endpoint `POST /api/contact` untuk formulir (lihat §9); `/healthz`, `/readyz`                                    |
| Data        | **SQLite** (`better-sqlite3`) + **Drizzle ORM** (migrasi berkas); Postgres bila perlu (OQ-03)                                                  |
| Email       | `nodemailer` (SMTP); antrean outbox di tabel; worker proses-dalam                                                                              |
| Validasi    | **zod** satu skema dipakai klien dan server                                                                                                    |
| Batas laju  | Penghitung di SQLite per `ip_hash`                                                                                                             |
| Uji         | **Vitest**, **Playwright** (+ `@axe-core/playwright`), **Lighthouse CI**, **k6** ringan                                                        |
| Format/lint | **Prettier** (`prettier-plugin-astro`, konfigurasi seperti Stokpa), **ESLint** (`eslint-plugin-astro`; aksesibilitas lewat axe), `astro check` |
| Infra       | Docker multi-stage, GitHub Actions                                                                                                             |

### 5.2 Kenapa bukan Rust

Rust unggul pada performa mentah, memori kecil, dan keamanan konkurensi, tetapi portfolio ini
hampir seluruhnya konten dan satu endpoint formulir. Kecepatan halaman ditentukan oleh ukuran
gambar, bukan bahasa server. Rust menambah waktu (build WASM, Leptos, toolchain belum terpasang)
tanpa manfaat yang terlihat pengunjung. Rust tetap boleh muncul nanti sebagai proyek terpisah atau
sebagai pengganti layanan kontak (Axum) bila tujuannya belajar; kontrak API di §9 sengaja
independen dari bahasa sehingga penggantian itu mudah.

## 6. Sumber Desain dan Cakupan Halaman

Desain final ada di tiga halaman Doop (render PNG: `https://doop.folkastudio.com/i/<frameId>.png?scale=1`).
Frame adalah **sumber kebenaran** untuk tata letak, teks, dan gambar; jangan menulis ulang dari PRD.

| #   | Route                         | Desktop 1440 (`Final v4`) | Tablet 768 (`Tablet 768`)              | Mobile 390 (`Mobile 390`) |
| --- | ----------------------------- | ------------------------- | -------------------------------------- | ------------------------- |
| 01  | `/`                           | `rfX5pCtYvX`              | `5dLGCLW_Pl`                           | `IK9Yctz83V`              |
| 02  | `/works`                      | `uO9BDW-Rt5`              | `QOyARZriuM`                           | `gPYIbwk1yW`              |
| 03  | `/about`                      | `fmN-G3K6Qo`              | `xrXZc4mvbT`                           | `L3fFAtVb7B`              |
| 04  | `/contact`                    | `sga9Nfr7qd`              | `qtzuHmi1g9`                           | `7giNEEO1Cp`              |
| 05  | `/case-studies/af-consulting` | `qFdkJa5Afv`              | `YcDGgjE9Vv`                           | `fRi_SfN-di`              |
| 06  | `/case-studies/kayra`         | `CbfH_P-nIG`              | `GAf1btJNHG`                           | `bmDOBH2TGi`              |
| 07  | `/case-studies/tripova`       | `KIDK7qEyV6`              | `6zildMEHbW`                           | `nVnTIfUt_X`              |
| 08  | `/case-studies/kopi-sorean`   | `j6_4oslygX`              | `fvdcNSNWT6`                           | `ceqrmtHoe0`              |
| 09  | `/projects/eye-sky`           | `fpMI8JrsAi`              | `PDxSIz3R04`                           | `_IyUQbonXK`              |
| 10  | `/projects/outsole-yk`        | `5ULpkgNMIH`              | `n__vEwWkUg`                           | `RIFZo5ZzHV`              |
| 11  | `/projects/arunika`           | `foKDyL78oC`              | `1sLibllvp-` + `AzOiydLSFp` (1/2, 2/2) | `rcW9o1TCCQ`              |
| 12  | `/projects/kosu`              | `VzSgMcDIV1`              | `pO75SuqHtX` + `1vvbwq0N3k` (1/2, 2/2) | `oPXLKVKdxC`              |
| 13  | `/projects/stokpa`            | `CkFOvN6Y5W`              | `zGK3lxok96`                           | `jej0m_YvnG`              |

Tambahan tanpa desain: `/404`, `/sitemap.xml`, `/robots.txt`, `/cv.pdf`, panel menu mobile yang
terbuka. Urutan "next" ikut `HANDOFF.md` dan berasal dari data konten.

**Aturan responsif** (menerjemahkan tiga desain menjadi satu CSS): lebar ≥ 1200 memakai tata letak
desktop (maksimum 1440, di tengah); 768–1199 memakai tata letak tablet; < 768 memakai tata letak
mobile. Di antara ukuran desain, angka tipografi dan jarak mengalir (`clamp()`); posisi absolut
desktop diganti alur normal di bawah 1200.

Hal yang sengaja berbeda dari desain dan harus dibangun sesuai maksud, bukan piksel:

- Carousel di desain statis; di produk ia interaktif (FE-04). Di mobile kartu berikutnya mengintip
  24 px.
- Halaman yang di tablet dipecah dua frame (Arunika, Kosu) hanyalah batas ekspor Doop: **satu halaman**.
- Layar desain panjang yang dipotong "Part x / y" di mobile: gunakan potongan gambar yang sama atau
  satu gambar yang diperbesar (lihat FE-08).
- Entri Journey di About (termasuk magang FOLKASTUDIO Aug 2026 — Feb 2027) berasal dari data konten,
  bukan ditulis di komponen.

## 7. Arsitektur

```mermaid
flowchart LR
  V[Pengunjung] -->|HTML statis, CSS, JS kecil, gambar| N[Server Node: Astro]
  V -->|POST /api/contact| N
  N --> DB[(SQLite)]
  N -->|worker outbox| M[SMTP]
  M --> O[Inbox Alfin]
  N -.->|build| C[src/content/*]
```

1. **Statis dulu.** Semua halaman konten di-prerender saat build dan terbaca tanpa JavaScript.
2. **Satu asal.** Satu proses Node melayani halaman, aset, dan endpoint dinamis; tanpa CORS terbuka.
3. **Pesan tidak boleh hilang.** Simpan ke DB dulu, kirim email dari outbox dengan percobaan ulang.
4. **Konten satu sumber.** Content collections memberi data ke Home, Works, Journey, dan "next".

```text
portfolio/
├─ src/
│  ├─ components/    # Nav, Footer, NextBand, ProjectRow, CaseStudyCard, FigureNote, Carousel
│  ├─ layouts/       # Base.astro (meta, motion, skip link)
│  ├─ pages/         # 13 halaman + 404; api/healthz.ts, readyz.ts
│  ├─ pages/api/     # contact.ts (tipis); logikanya di server/contact.ts
│  ├─ content/       # projects/, case-studies/, journey/, site.json
│  ├─ server/        # db.ts (Drizzle), outbox.ts, mailer.ts, config.ts
│  ├─ scripts/       # carousel.ts, menu.ts, contact-form.ts
│  └─ styles/        # tokens.css (dari Doop), global.css
├─ public/           # cv.pdf, favicon (font dari @fontsource, di-bundle)
├─ drizzle/          # migrasi
├─ tests/            # vitest, e2e (Playwright), visual/baseline
├─ scripts/          # ambil-baseline-doop, cek-konten
├─ docs/             # PRD.md, HANDOFF.md, ADR
└─ astro.config.mjs  tsconfig.json  .prettierrc  eslint.config.js  Dockerfile
```

## 8. Requirement

Prioritas: **P0** wajib rilis · **P1** fast follow · **P2** nanti.

### 8.1 Antarmuka (FE)

| ID    | P   | Requirement                                                                                                                                                               |
| ----- | --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FE-01 | P0  | 13 halaman setia pada frame di §6 untuk tiga ukuran; token dan font dari Doop                                                                                             |
| FE-02 | P0  | Komponen bersama satu kali: `Nav` (pill desktop/tablet, tombol menu mobile), `Footer`, `NextBand`, `ProjectRow`, `CaseStudyCard`, `FigureNote`                            |
| FE-03 | P0  | Konten dari content collections bertipe; berkas tidak valid = build gagal                                                                                                 |
| FE-04 | P0  | Carousel Home: klik slide samping memutar ke tengah, klik tengah membuka detail; teks, angka, tombol ikut berganti; panah keyboard; swipe di mobile; hover menjeda        |
| FE-05 | P0  | Navigasi: Skills → section Home; "← All works" dan "Next" berfungsi; tautan aktif ditandai; **panel menu mobile** (buka/tutup, fokus terkunci, Esc menutup)               |
| FE-06 | P0  | Responsif sesuai aturan di §6; tanpa scroll horizontal di 320–1920 px                                                                                                     |
| FE-07 | P0  | Gerak mengikuti `src/scripts/motion.ts`; mati bila `prefers-reduced-motion`; konten terlihat penuh tanpa JS                                                               |
| FE-08 | P0  | Gambar lewat `astro:assets`: WebP/AVIF + `srcset`, lazy di bawah lipatan, dimensi eksplisit; gambar full page besar (hingga ±4,9 MB) dipotong dan dikompres per ukuran    |
| FE-09 | P0  | Formulir Contact (nama, email, kebutuhan, pesan) dengan skema zod yang sama dengan server; state idle/mengirim/berhasil/gagal/batas laju; **isi tidak hilang saat gagal** |
| FE-10 | P0  | Tautan email/LinkedIn/GitHub dari `site.json`; `rel="noopener noreferrer"`                                                                                                |
| FE-11 | P0  | SEO: title, deskripsi, canonical, Open Graph, `sitemap.xml`, `robots.txt`, data `Person`                                                                                  |
| FE-12 | P0  | Halaman 404 dan favicon (gaya Home)                                                                                                                                       |
| FE-13 | P0  | Aksesibilitas: heading berurutan, landmark, fokus terlihat, kontras ≥ 4,5:1, alt bermakna, target sentuh ≥ 44 px, "lewati ke konten"                                      |
| FE-14 | P1  | Unduh CV `/cv.pdf` di About                                                                                                                                               |
| FE-15 | P1  | Eye-Sky: Share (Web Share API, cadangan salin tautan); tombol Like dihapus (OQ-08)                                                                                        |
| FE-16 | P1  | Formulir tetap berfungsi tanpa JS (form POST biasa ke `/api/contact`, dialihkan 303 ke `/contact?sent=1` atau `/contact?error=<code>`)                                    |
| FE-17 | P1  | Preloader "Finn." sekali per sesi; pemulihan scroll                                                                                                                       |

### 8.2 Server (BE)

| ID    | P   | Requirement                                                                                                                   |
| ----- | --- | ----------------------------------------------------------------------------------------------------------------------------- |
| BE-01 | P0  | `POST /api/contact`: validasi, simpan, antrekan email; balas sukses (201) dengan `id`                                         |
| BE-02 | P0  | Validasi: nama 2–80, email valid ≤ 254, kebutuhan ∈ enum, pesan 10–2000; teks dinormalisasi (trim, buang karakter kontrol)    |
| BE-03 | P0  | Anti-spam: honeypot, batas laju per IP (5/jam, 20/hari), tolak badan > 16 KB; IP disimpan sebagai hash bergaram               |
| BE-04 | P0  | Worker outbox: percobaan ulang eksponensial (maks 5×); status `pending → sent / failed`                                       |
| BE-05 | P0  | `GET /healthz`, `GET /readyz` (DB terjangkau)                                                                                 |
| BE-06 | P0  | Error seragam dengan `code` stabil (`validation_failed`, `rate_limited`, `internal`, …)                                       |
| BE-07 | P0  | Header keamanan lewat middleware: CSP (tanpa `unsafe-inline` untuk skrip), `nosniff`, `Referrer-Policy`, `Permissions-Policy` |
| BE-08 | P0  | Log JSON (`pino`) dengan `request_id`; tanpa email atau isi pesan                                                             |
| BE-09 | P0  | Konfigurasi dari environment saja, divalidasi zod; gagal cepat saat start bila kurang                                         |
| BE-10 | P0  | Aset ber-hash `Cache-Control` panjang dan kompresi; halaman HTML cache pendek                                                 |
| BE-11 | P1  | Cloudflare Turnstile pada formulir; pembersihan pesan > 12 bulan                                                              |

### 8.3 Penerimaan (Given/When/Then, hanya yang kritis)

**Kirim pesan (FE-09, BE-01…04)**

- Given formulir valid, When "Send message" ditekan, Then tombol nonaktif, action sukses, tampil pesan berhasil, formulir dikosongkan.
- Given email tidak valid, Then error inline di bawah field, fokus pindah ke sana, tanpa permintaan jaringan.
- Given server gagal atau jaringan putus, Then pesan gagal + coba lagi, **isi formulir tetap**.
- Given batas laju terlewati, Then respons `rate_limited` dengan `Retry-After` dan UI menampilkan waktu tunggu.
- Given honeypot terisi, Then respons sukses tetapi tidak ada baris DB dan tidak ada email.
- Given SMTP gagal, Then pesan tersimpan `pending`, pengunjung tetap melihat berhasil, worker mengulang.

**Carousel (FE-04)**

- Given slide A di tengah, When slide B diklik, Then B ke tengah dan teks/angka/tombol berganti.
- Given B di tengah, When B atau "View project" diklik, Then halaman detail B terbuka.
- Given fokus di carousel, When panah ditekan, Then slide berganti dan pembaca layar menyebut "slide x dari 5".

**Gerak dan responsif (FE-06/07)**

- Given `prefers-reduced-motion` atau JS mati, Then tidak ada elemen tersembunyi.
- Given lompat scroll ke tengah halaman, Then elemen yang terlewati sudah tampil.
- Given lebar 390 px, Then tidak ada scroll horizontal, teks tidak terpotong, semua tombol bisa ditekan.

## 9. Kontrak Formulir dan Health

Kontrak ini independen dari bahasa. Endpoint `POST /api/contact` menerima JSON (`fetch`) atau form
URL-encoded (tanpa JS). Astro Actions **tidak dipakai**: kodenya terbatas pada kode HTTP, sedangkan
kontrak ini butuh `code` stabil (`validation_failed`, `rate_limited`, …) dan `Retry-After`.

`contact` (input)

```json
{
  "name": "Jane Cooper",
  "email": "jane@company.com",
  "need": "ui_ux_design",
  "message": "A few lines about my idea, users and timeline...",
  "website": ""
}
```

`need`: `ui_ux_design` | `front_end` | `collaboration` · `website`: honeypot, harus kosong.

| Hasil                     | Arti                         | Isi                                  |
| ------------------------- | ---------------------------- | ------------------------------------ |
| sukses                    | Diterima (termasuk honeypot) | `{ "id": "…" }`                      |
| `bad_request` (400)       | Badan rusak                  | pesan singkat                        |
| `payload_too_large` (413) | Badan > 16 KB                | pesan singkat                        |
| `validation_failed` (422) | Validasi gagal               | `errors: [{ field, code, message }]` |
| `rate_limited` (429)      | Batas laju                   | `Retry-After`                        |
| `internal` (500)          | Kesalahan internal           | tanpa detail                         |

`GET /healthz` → `200 {"status":"ok"}` · `GET /readyz` → `200` / `503`.

## 10. Data

`contact_messages`: `id` (uuid v7, PK) · `name` · `email` (huruf kecil) · `need` (enum, CHECK) ·
`message` · `ip_hash` (HMAC bergaram) · `user_agent` (≤ 200) · `email_status`
(`pending|sent|failed`) · `attempts` · `next_attempt_at` · `created_at`. Indeks
`(email_status, next_attempt_at)` dan `(ip_hash, created_at)`.

Konten karya tidak ada di database. Skema koleksi (zod): `slug`, `title`, `kind`
(`case-study|project`), `year`, `role`, `summary`, `cover`, `tags`, `next`, `order`, `chapters[]`.
Koleksi `journey`: `title`, `org`, `from`, `to`, `tag`, `current`. Teks dan angka mengikuti frame
Doop (§6).

## 11. Non-Functional

| ID     | Kategori       | Persyaratan                                                                                                |
| ------ | -------------- | ---------------------------------------------------------------------------------------------------------- |
| NFR-01 | Performa       | Mobile 4G lambat: LCP ≤ 2,5 s, CLS ≤ 0,1, INP ≤ 200 ms; JS awal ≤ 60 KB gzip; gambar atas lipatan ≤ 250 KB |
| NFR-02 | Server         | Endpoint kontak p95 ≤ 300 ms; memori ≤ 150 MB idle                                                         |
| NFR-03 | Aksesibilitas  | WCAG 2.2 AA; uji keyboard penuh; NVDA + VoiceOver pada Home dan Contact                                    |
| NFR-04 | Kompatibilitas | Dua versi terakhir Chrome, Edge, Firefox, Safari (macOS, iOS), Chrome Android; CSS modern diberi cadangan  |
| NFR-05 | Keamanan       | OWASP ASVS L1; tanpa rahasia di repo; `npm audit` dan Dependabot; CSP ketat                                |
| NFR-06 | Privasi        | Tanpa cookie pelacak; IP tidak disimpan mentah; pesan dihapus setelah 12 bulan                             |
| NFR-07 | Keandalan      | Tulis ke DB sebelum membalas sukses; cadangan DB harian; uptime 99,9%                                      |
| NFR-08 | Observabilitas | `/healthz`, `/readyz`, log JSON, pemantau uptime, peringatan bila outbox `pending` > 15 menit              |
| NFR-09 | Pemeliharaan   | TypeScript `strict`, `astro check`, ESLint tanpa peringatan, ADR untuk keputusan arsitektur                |

## 12. Strategi QA

**Prinsip:** uji di tingkat termurah yang membuktikan sesuatu; tiap P0 punya satu uji otomatis;
**render Doop adalah oracle visual**; kualitas adalah gerbang CI.

| Tingkat       | Alat                                   | Yang diuji                                                                                           | Target                         |
| ------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------ |
| Unit          | Vitest                                 | Skema zod, normalisasi, hash IP, batas laju, backoff outbox, skema konten                            | `src/server` + `actions` ≥ 90% |
| Integrasi     | Vitest + SQLite sementara, SMTP palsu  | Endpoint kontak (semua hasil §9), header, outbox, `readyz`, log tanpa PII                            | Semua kasus API-01…15          |
| Konten        | `scripts/cek-konten`                   | Rantai "next" melingkar, tanpa slug ganda, aset ada, tanpa URL `doop.folkastudio.com` atau `PortoV2` | 100% berkas                    |
| E2E           | Playwright (Chromium, Firefox, WebKit) | Alur §12.1 di desktop dan ponsel; reduced-motion; tanpa JS                                           | Semua hijau di tiga peramban   |
| Visual        | Playwright `toHaveScreenshot`          | 13 halaman × 1440/768/390 terhadap render Doop (§6); animasi dimatikan                               | ≤ 1% (1440), ≤ 2% (768/390)    |
| Aksesibilitas | `axe` + uji keyboard manual            | Semua halaman, termasuk panel menu mobile                                                            | 0 serious/critical             |
| Performa      | Lighthouse CI                          | Anggaran NFR-01 pada Home, Works, satu case study, satu project, Contact                             | Gagal bila di bawah anggaran   |
| Keamanan      | `npm audit`, ZAP baseline              | Dependensi, header, injeksi, XSS                                                                     | 0 high/critical                |
| Beban ringan  | k6                                     | Endpoint kontak 20 rps selama 2 menit dengan batas laju aktif                                        | p95 ≤ 300 ms, 0 error 5xx      |

### 12.1 E2E kritis (smoke di setiap PR)

| ID     | Alur                                                                                                       |
| ------ | ---------------------------------------------------------------------------------------------------------- |
| E2E-01 | Home → klik project di carousel → detail → "Next" → project berikutnya                                     |
| E2E-02 | Nav: Works, About, Skills (kembali ke section Home), Contact; menu mobile buka/tutup, fokus terkunci       |
| E2E-03 | Contact valid → berhasil → email tiba di penangkap email (`npm run mail`, setara Mailpit) dengan isi benar |
| E2E-04 | Email salah → error inline; server gagal → isi tetap, coba lagi berhasil                                   |
| E2E-05 | Rantai "next" case study (AF→Kayra→Tripova→Kopi→AF) dan project (5 halaman, kembali ke Eye-Sky)            |
| E2E-06 | `prefers-reduced-motion`: tidak ada elemen tersembunyi di 13 halaman                                       |
| E2E-07 | JS dimatikan: Home, Works, satu detail terbaca penuh; formulir terkirim lewat form biasa (bila FE-16)      |
| E2E-08 | 390 px: tanpa scroll horizontal di 13 halaman                                                              |
| E2E-09 | Keyboard saja: Tab melintasi nav, carousel, formulir; fokus terlihat; Enter mengirim                       |
| E2E-10 | URL tidak dikenal → 404 dengan tautan ke Home                                                              |

### 12.2 Katalog uji formulir dan server

| ID     | Skenario                                 | Hasil                                                |
| ------ | ---------------------------------------- | ---------------------------------------------------- |
| API-01 | Permintaan valid                         | Sukses, baris `pending`, email dikirim worker        |
| API-02 | Nama 1 karakter                          | `validation_failed`, field `name`                    |
| API-03 | Email `jane@`                            | `validation_failed`, field `email`                   |
| API-04 | `need` = `other`                         | `validation_failed`, field `need`                    |
| API-05 | Pesan 9 / 2001 karakter; 10 / 2000       | gagal; sukses                                        |
| API-06 | Honeypot terisi                          | Sukses, tidak ada baris                              |
| API-07 | Permintaan ke-6 dari IP sama dalam 1 jam | `rate_limited` + `Retry-After`                       |
| API-08 | Badan 17 KB                              | `payload_too_large`                                  |
| API-09 | Tipe konten tidak didukung               | ditolak                                              |
| API-10 | Badan rusak                              | `bad_request`                                        |
| API-11 | Pesan berisi `<script>alert(1)</script>` | Sukses; disimpan apa adanya; email teks polos        |
| API-12 | SMTP gagal 5 kali                        | `failed` + peringatan; pengunjung tak terdampak      |
| API-13 | Database mati                            | `/readyz` `503`; action `internal` tanpa detail      |
| API-14 | Header respons                           | CSP, `nosniff`, `Referrer-Policy`; versi tidak bocor |
| API-15 | Log permintaan valid                     | Ada `request_id`; tanpa email atau isi pesan         |

### 12.3 Regresi visual terhadap Doop

- Baseline diunduh oleh `scripts/ambil-baseline-doop` dari URL render di §6 ke `tests/visual/baseline/`
  (tidak di-commit bila besar; simpan di artefak CI atau Git LFS).
- Tablet: Arunika dan Kosu dua bagian disambung sebelum dibandingkan.
- Perbedaan yang disengaja (carousel interaktif, formulir nyata, teks menggantikan gambar) dicatat di PR.

### 12.4 Klasifikasi cacat

| Tingkat | Definisi                                 | Respons                           |
| ------- | ---------------------------------------- | --------------------------------- |
| S1      | Fitur inti mati, data hilang, celah aman | Hentikan rilis, perbaiki hari itu |
| S2      | Alur utama rusak, aksesibilitas berat    | Perbaiki sebelum rilis            |
| S3      | Cacat kecil ada jalan pintas             | Jadwalkan                         |
| S4      | Kosmetik                                 | Opsional                          |

### 12.5 Kriteria keluar (siap rilis)

- [ ] Semua P0 lulus; tidak ada cacat S1/S2 terbuka.
- [ ] E2E-01…10 hijau di tiga peramban.
- [ ] Lighthouse mobile ≥ 90 performa dan ≥ 95 aksesibilitas pada 5 halaman sampel.
- [ ] axe: 0 serious/critical di 13 halaman × 3 ukuran.
- [ ] Visual: ≤ 1% (1440) dan ≤ 2% (768/390) di 13 halaman.
- [ ] `npm audit`: 0 high/critical.
- [ ] NVDA + VoiceOver pada Home dan Contact; uji perangkat nyata (iPhone, Android, iPad).
- [ ] Pesan uji sampai ke inbox pemilik di produksi; cadangan dan pemulihan DB diuji sekali.
- [ ] Daftar cek konten (§14) selesai.

### 12.6 Risiko

| ID  | Risiko                                                           | Mitigasi                                                                                      |
| --- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| R1  | Gambar mockup sangat besar (±4,9 MB)                             | `astro:assets`, ukuran responsif, anggaran ukuran di CI                                       |
| R2  | Animasi menyembunyikan konten bila skrip gagal                   | Kelas `rv` hanya ditambah JS; E2E-06/07                                                       |
| R3  | Catatan Kopi Sorean (badge di atas gambar) bergeser antar ukuran | Titik relatif terhadap gambar; uji visual 3 lebar                                             |
| R4  | Hero Arunika sticky + lapisan kaca rusak di WebKit               | `overflow-x: clip`; uji WebKit khusus                                                         |
| R5  | Spam dan email diblokir                                          | Honeypot, batas laju, outbox, SPF/DKIM/DMARC, Turnstile (P1)                                  |
| R6  | Aset lama (PortoV2) atau URL Doop terbawa ke produksi            | Semua aset diunduh ke repo; `cek-konten` menolak URL tersebut                                 |
| R7  | Konten adalah ilustrasi cerita; klaim belum diverifikasi         | Daftar cek konten §14 wajib                                                                   |
| R8  | Stokpa proprietary                                               | Konfirmasi izin (OQ-05) sebelum rilis publik                                                  |
| R9  | Carousel statis di desain, perilaku tidak terlihat               | Kriteria §8.3 dan E2E-01/09 menjadi acuan, bukan gambar                                       |
| R10 | Adapter Node membuat hosting statis murah tidak bisa dipakai     | Pilih hosting Node/kontainer (OQ-02); cadangan: situs statis + fungsi serverless untuk kontak |

## 13. Developer Experience

**Prettier** disamakan dengan Stokpa (`singleQuote`, `semi`, `trailingComma: "all"`,
`printWidth: 100`) dengan `prettier-plugin-astro` untuk `*.astro`. `.prettierrc` dan
`.prettierignore` ada di akar repo (`node_modules`, `dist`, `.astro`, `coverage`,
`playwright-report`, `tests/visual/baseline`). **ESLint** (`eslint-plugin-astro`; aksesibilitas lewat axe) dan
`astro check` untuk tipe.

| Alat                                             | Fungsi                                      |
| ------------------------------------------------ | ------------------------------------------- |
| `.nvmrc` / `engines`                             | Kunci versi Node LTS (22) dengan npm        |
| `npm` + lockfile                                 | Dependensi yang dapat direproduksi          |
| `lefthook` atau `lint-staged` (setelah repo git) | Format dan lint berkas yang di-stage        |
| Dependabot                                       | Pembaruan dependensi mingguan               |
| Conventional Commits                             | `feat:`, `fix:`, `test:`, `docs:`, `chore:` |

**CI (GitHub Actions)**, semua wajib hijau untuk merge: format & lint → `astro check` → unit +
integrasi → build → E2E + axe → visual + Lighthouse → audit → preview.

**Environment:** `APP_ENV`, `DATABASE_URL`, `IP_HASH_SALT`, `SMTP_URL`, `CONTACT_TO`,
`CONTACT_FROM`, `RATE_LIMIT_PER_HOUR`, `TURNSTILE_SECRET` (P1), `LOG_LEVEL`. Tidak ada `.env` di
repo; sediakan `.env.example`.

**Deployment (OQ-02):** satu image Docker (Node slim) di VPS kecil atau platform kontainer; berkas
SQLite di volume dengan cadangan harian; proxy TLS (Caddy) di depan. Rilis dengan tag `vX.Y.Z`;
migrasi dijalankan sebelum versi baru menerima trafik; rollback = tag sebelumnya.

## 14. Cek Konten Sebelum Rilis

Dari `HANDOFF.md`: verifikasi angka, peran, tahun, dan klaim hasil (terutama "Outcome" Outsole.yk);
perbaiki ejaan di mockup sumber (Kayra "Contatc"/"Add to Chart"/"Simillar", Tripova
"Galery"/"Tripovia"); AF Consulting tampil sebagai "Taxwell" dan alamat/angkanya tidak konsisten;
Kosu: tahun 2025 vs layar 2026–2027, konflik kamar A-03 dan A-06/A-07; hapus logo mitra tidak nyata
(Kayra); konfirmasi izin menampilkan Stokpa (proprietary) dan Arunika; pertimbangkan label
"Illustrative" untuk adegan cerita. Pastikan tahun magang FOLKASTUDIO (Aug 2026 — Feb 2027) benar.

## 15. Fase

Estimasi kasar satu pengembang; **asumsi, bukan komitmen**; koreksi setelah M0.

| Fase | Isi                                                                                  | Hasil yang bisa diperiksa                         | Perkiraan    |
| ---- | ------------------------------------------------------------------------------------ | ------------------------------------------------- | ------------ |
| M0   | Repo, Astro + TS, Prettier/ESLint, CI kosong, token Doop, satu halaman contoh        | CI hijau; halaman contoh lolos visual 3 ukuran    | 2–3 hari     |
| M1   | `Nav` (termasuk menu mobile), `Footer`, tipografi, `motion.js`, 404, pipeline gambar | Komponen lolos visual dan axe                     | 3–4 hari     |
| M2   | Home lengkap (carousel, skills, process, FAQ, CTA) di 3 ukuran                       | Home lolos visual dan Lighthouse ≥ 90             | 1–1,5 minggu |
| M3   | Works, About (Journey dari konten), Contact + endpoint, DB, outbox, penangkap email  | E2E-03/04, API-01…15 hijau                        | 1 minggu     |
| M4   | 4 case study + 5 project dari content collections                                    | Rantai "next" hijau; visual 13 halaman × 3 ukuran | 2–3 minggu   |
| M5   | Hardening: gambar, a11y, keamanan, k6, uji perangkat                                 | Semua kriteria keluar §12.5                       | 3–5 hari     |
| M6   | Staging → UAT pemilik → produksi → pemantauan                                        | Smoke produksi, pesan uji sampai                  | 2–3 hari     |

Bergantung pada: OQ-02 dan OQ-04 (hosting, email), CV dan konten final dari pemilik.

## 16. Open Questions

| ID    | Pertanyaan                                                                                                  | Penjawab      | Sifat        |
| ----- | ----------------------------------------------------------------------------------------------------------- | ------------- | ------------ |
| OQ-01 | ~~Desain tablet/mobile~~ **Selesai**. Sisa: desain panel menu mobile terbuka dan halaman 404                | Desain        | Blocking M1  |
| OQ-02 | Hosting dan biaya (VPS/kontainer dengan Node)?                                                              | Pemilik       | Blocking M6  |
| OQ-03 | SQLite (usulan, satu berkas) atau Postgres?                                                                 | Engineering   | Blocking M3  |
| OQ-04 | Domain, alamat pengirim, penyedia email (SMTP pribadi vs layanan)                                           | Pemilik       | Blocking M3  |
| OQ-05 | Izin menampilkan Stokpa dan Arunika di situs publik                                                         | Pemilik/Hukum | Blocking M6  |
| OQ-06 | Analitik: tidak ada, atau tanpa cookie (Plausible/Umami)?                                                   | Pemilik       | Non-blocking |
| OQ-07 | Berkas CV (PDF), satu bahasa atau dua?                                                                      | Pemilik       | Non-blocking |
| OQ-08 | Tombol Like Eye-Sky: dihapus (usulan) atau dibuat nyata?                                                    | Pemilik       | Non-blocking |
| OQ-09 | Repo publik atau privat (lisensi konten dan aset)?                                                          | Pemilik       | Non-blocking |
| OQ-10 | Fitur dinamis tambahan selain formulir (mis. penghitung tayangan project, buku tamu, kirim CV lewat email)? | Pemilik       | Non-blocking |

## 17. Definition of Done (per fitur)

- [ ] Lolos Prettier, ESLint, `astro check`.
- [ ] Uji otomatis sesuai §12 ditulis dan hijau di CI.
- [ ] Kriteria penerimaan dipenuhi dan dicek terhadap frame Doop di tiga ukuran.
- [ ] Keyboard, fokus, nama aksesibel diperiksa; axe bersih.
- [ ] Tidak ada regresi di atas anggaran performa.
- [ ] ADR/dokumen diperbarui bila keputusan arsitektur berubah.
- [ ] Ditinjau minimal satu kali (sendirian: tunggu 24 jam, baca ulang diff).

## 18. Glosarium

| Istilah             | Arti                                                                               |
| ------------------- | ---------------------------------------------------------------------------------- |
| Doop                | Kanvas desain; sumber kebenaran tampilan (§6)                                      |
| Hybrid              | Halaman statis saat build, endpoint dinamis (`prerender = false`) di server Node   |
| Content Collections | Fitur Astro untuk konten bertipe dengan skema zod                                  |
| Outbox              | Tabel pesan yang menunggu dikirim; worker membacanya dan mengirim email            |
| LCP/CLS/INP         | Metrik Core Web Vitals                                                             |
| Baseline            | Gambar acuan (render Doop) yang dibandingkan piksel demi piksel dengan hasil build |
