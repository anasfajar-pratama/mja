# KebunKode Master Design — v1.0

**Sumber:** Saung Lele CRM (`design.md` + `backend/resources/css/app.css` + `prototype/`)
**Register:** Product (aplikasi kerja, bukan landing page)
**Stack acuan:** Laravel 12 · Inertia.js · React 18 · TypeScript · Tailwind · MySQL
**Status:** Dokumen induk. Proyek baru wajib mengikuti token, komponen, dan struktur di sini agar seragam.

---

## 1. Cara Memakai Template Ini di Proyek Lain

1. Salin bagian **token** (`:root` di `app.css`) apa adanya. Jangan membuat palet baru per proyek.
2. Salin **struktur folder** (bagian 11). Nama file halaman dan komponen harus sama polanya.
3. Salin **shell layout** (sidebar + topbar) dan `Icon` set. Jangan menambah library ikon lain.
4. Ganti hanya: nama produk, logo, isi navigasi, dan konten halaman.
5. Ikuti **format dist & deploy** (bagian 12). Document root langsung ke `backend/public`, tidak pernah ke `public_html`.
6. Sebelum rilis, jalankan checklist bagian 14.

Yang **tidak boleh** berubah antar proyek: palet warna, skala tipografi, radius, shadow, tinggi tombol/input, breakpoint, dan pola penamaan halaman. Itu yang membuat semua proyek terlihat satu keluarga.

---

## 2. Prinsip Desain

1. **Prioritas dulu, angka kedua.** Layar pertama menjawab "siapa/apa yang harus dikerjakan hari ini", bukan sekadar statistik.
2. **Satu klik ke aksi utama.** WhatsApp, buat dokumen, tandai selesai: jangan terkubur di menu.
3. **Tidak ada dead end.** Setiap layar punya aksi berikutnya.
4. **Mobile untuk lapangan.** Nyaman di 360px; sidebar menjadi drawer di bawah 960px.
5. **Data minimal, insight maksimal.** Form singkat, ringkasan jelas, label eksplisit.
6. **Bahasa manusia.** Bahasa Indonesia, istilah pemilik usaha, bukan istilah teknis.
7. **Product register.** Konsistensi dan kecepatan mengalahkan dekorasi. Tidak ada hero, tidak ada section marketing.

---

## 3. Token Warna

Light-only (`color-scheme: light`). Netral selalu ditint ke hijau brand, bukan abu-abu murni.

| Token | Hex | Penggunaan |
|---|---|---|
| `--bg` | `#f4f6f3` | Latar aplikasi |
| `--surface` | `#ffffff` | Kartu, panel, topbar |
| `--surface-2` | `#f8faf8` | Toolbar, input, hover lembut |
| `--surface-3` | `#f1f5f2` | Latar sekunder |
| `--ink` | `#10231f` | Teks utama |
| `--ink-2` | `#33473f` | Teks sekunder kuat |
| `--muted` | `#6b7f77` | Teks sekunder |
| `--muted-2` | `#94a39d` | Placeholder, label tabel |
| `--line` | `#e3e9e4` | Garis dan pemisah |
| `--line-strong` | `#d3ddd6` | Border input, tombol sekunder |
| `--brand` | `#0e7a6b` | Aksi utama, navigasi aktif, grafik |
| `--brand-dark` | `#0a5c51` | Hover aksi utama |
| `--brand-soft` | `#e8f5f1` | Latar badge/ikon brand |
| `--brand-ink` | `#0b4f46` | Teks di atas brand-soft |
| `--accent` | `#e9963e` | Reminder, peringatan, highlight |
| `--accent-dark` | `#b45309` | Teks amber |
| `--accent-soft` | `#fdf3e6` | Latar amber |
| `--blue` | `#2563eb` | Segmen Dapur MBG, info |
| `--blue-soft` | `#eff6ff` | Latar biru |
| `--green` | `#15803d` | Segmen Kolam, sukses |
| `--green-soft` | `#f0fdf4` | Latar hijau |
| `--red` | `#dc2626` | Terlambat, risiko, gagal |
| `--red-soft` | `#fef2f2` | Latar merah |
| `--amber` | `#b45309` | Status menunggu |
| `--amber-soft` | `#fffbeb` | Latar amber status |
| `--purple` | `#7c3aed` | Produksi, tahap lanjut |
| `--purple-soft` | `#f5f3ff` | Latar ungu |
| `--sidebar` | `#0a2621` | Awal gradient sidebar |
| `--sidebar-2` | `#0c2f28` | Akhir gradient sidebar |
| `--sidebar-ink` | `#a9c3bb` | Teks navigasi sidebar |

**Aturan pemakaian**

- Proporsi 60/30/10: 60% `bg`/`surface`, 30% sidebar + `ink`, 10% brand/amber.
- Amber hanya untuk reminder, tenggat, dan peringatan. Bukan hiasan.
- Biru = segmen MBG, hijau = segmen Kolam. Jangan tukar.
- Status tidak boleh dibedakan warna saja: selalu ada teks atau ikon.
- Larangan: gradient ungu-biru, glassmorphism, neon glow, shadow teatrikal, teks kontras rendah.

---

## 4. Tipografi

**Font:** `Plus Jakarta Sans` (400, 500, 600, 700, 800), fallback system sans-serif.
Font diimpor di `app.css` dan dipasang lewat `--font-sans`. Tailwind theme tidak menentukan font.

| Peran | Ukuran | Weight | Catatan |
|---|---|---|---|
| KPI value | 26px | 800 | `letter-spacing: -0.045em`, tabular |
| H1 halaman | 25px | 800 | `-0.035em`, line-height 1.15 |
| H1 mobile | 22px | 800 | ≤720px |
| Judul profil | 19px | 800 | ≤720px |
| Brand sidebar | 16px | 800 | `-0.02em` |
| Judul modal | 16px | 700–800 | `-0.02em` |
| Judul kartu | 14.5px | 800 | `-0.015em` |
| Body | 14px | 400 | line-height 1.5 |
| Body kecil | 12.5px | 400 | teks halaman, tombol |
| Tabel | 12px | 400 | header 9.5px/800 uppercase |
| Input | 12px | 400 | |
| Label form | 10.5px | 800 | `--ink-2` |
| Micro label | 10px | 700 | uppercase |
| Nav label | 9px | 800 | uppercase, `0.16em` |
| Angka uang | — | 700 | `font-variant-numeric: tabular-nums` |

- Line-height: heading 1.15, body 1.5, tabel 1.4.
- Letter-spacing: display negatif (−0.02 sampai −0.045em), label uppercase positif (0.08–0.16em).
- Maksimal 3 level teks per blok: judul, subjudul, detail.
- Jangan menambah font kedua. Satu keluarga font per aplikasi.

---

## 5. Spacing, Radius, Shadow

**Spacing basis 4px.** Nilai yang dipakai: `2, 4, 6, 8, 9, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 36, 44, 52`.

| Konteks | Nilai |
|---|---|
| Padding konten halaman | 26px 28px 52px |
| Padding konten mobile | 20px 18px 40px (≤960), 16px 12px 36px (≤480) |
| Gap grid utama | 16px |
| Gap KPI | 14px (10px mobile) |
| Padding kartu | 18px 20px 20px |
| Padding kartu mobile | 14px |
| Gap form | 12px |
| Gap stack kecil | 9px |

**Radius per peran (bukan satu radius global):**

| Peran | Radius |
|---|---|
| Kartu umum, modal | 16px (`--radius`) |
| KPI card | 14px |
| Brand mark sidebar | 13px |
| Sidebar card | 12px |
| Segment pill, avatar utama | 11px |
| Tombol, input, search, select | 9–10px (`--radius-sm`) |
| Avatar sm | 9px |
| Chip, page-btn | 7px |
| Badge, nav badge, tab count | 99px (pill penuh) |
| Logo guest | 16px |

**Shadow:**

```css
--shadow-sm: 0 1px 2px rgba(16, 35, 31, 0.05);
--shadow-md: 0 10px 30px rgba(16, 35, 31, 0.08);
--shadow-lg: 0 24px 60px rgba(16, 35, 31, 0.16);
```

- Kartu memakai `--shadow-sm` + border `--line`. Bukan shadow besar.
- Hover kartu boleh `--shadow-sm`, modal `--shadow-lg`.
- Fokus input: border `--brand` + ring `0 0 0 3px rgba(14, 122, 107, 0.10–0.12)`.

---

## 6. Shell Layout

**Sidebar**
- Fixed, lebar 256px, gradient `--sidebar` → `--sidebar-2`, padding `22px 16px 16px`, z-50.
- Isi: brand (mark 42px + nama + sub), workspace chip, section nav (label 9px uppercase), badge jumlah, kartu follow-up amber, user + logout.
- Item nav: tinggi efektif 38px, radius 10, font 12.5/600, ikon 18px. Aktif: background putih 9% + garis kiri 3px `#37c7ac`.
- Di ≤960px: sidebar `translateX(-102%)`, menjadi drawer dengan backdrop; `.main` margin-left 0.

**Topbar**
- Sticky, `padding: 13px 28px`, background putih 93% + blur 12px, border bawah `--line`, z-30.
- Isi: tombol menu mobile, search (tinggi 40, max 420px), tanggal, notifikasi, user chip.
- Mobile: padding `12px 18px` (≤960), `10px 12px` (≤480); tanggal disembunyikan ≤1100.

**Content**
- `max-width: 1520px`, margin auto, padding sesuai tabel spacing.

**Page head**
- Judul kiri + deskripsi 12.5px muted; aksi kanan (`page-actions`, gap 8).
- Breadcrumb 10.5px muted-2 di atas judul.
- ≤720px: judul dan aksi menumpuk; tombol aksi melebar (`flex: 1`).

---

## 7. Komponen Wajib

### 7.1 Tombol
- Base: tinggi 38px, padding `0 14px`, radius 10px, font 12.5/700, ikon 16px, gap 7px.
- Varian: `btn-primary` (brand, shadow halus), `btn-secondary` (putih + border strong), `btn-ghost`, `btn-wa` (hijau lembut), `btn-amber`, `btn-danger`.
- Ukuran: `btn-sm` 32px/11px, `btn-lg` 44px/13.5px, `btn-block` 100%.
- Disabled: opacity 0.5, cursor not-allowed.
- `icon-btn`: 34px, radius 9; versi `sm` 28px; boleh `has-dot` untuk notifikasi.
- Satu tombol = satu verba. Tidak ada "OK"/"Ya".

### 7.2 Kartu
- `.card` = surface + border `--line` + radius 16 + shadow-sm.
- Struktur: `card-head` (judul 14.5/800 + deskripsi 11.5 muted), `card-body`, `card-foot` (surface-2, border atas).
- Jangan menaruh kartu di dalam kartu. Ratakan dengan tipografi dan divider.

### 7.3 KPI Card
- Grid 5 kolom (`cols-4` untuk 4), gap 14.
- Isi: ikon 34px (radius 10, tone), value 26px/800 tabular, label 11.5/600 muted, foot 10.5 dengan trend naik/turun.
- Tone: `tone-teal`, `tone-blue`, `tone-green`, `tone-amber`, `tone-red`, `tone-purple`.
- Responsif: 3 kolom ≤1180, 2 kolom ≤960/720, 1 kolom ≤480.

### 7.4 Badge, Chip, Status
- Badge: pill 99px, font 10/700, padding `3px 8px`, ikon 11px.
- Varian: `badge-mbg` (biru), `badge-kolam` (hijau), `badge-neutral`, `badge-warning`, `badge-danger`, `badge-success`, `badge-info`, `badge-purple`, `badge-outline`.
- Status PO: `status-new`, `status-confirmed`, `status-production`, `status-ready`, `status-shipped`, `status-done`, `status-late`, `status-cancelled`.
- Chip: radius 7, border, untuk filter/tag. Varian danger/warning/success/info/purple.

### 7.5 Avatar
- **Selalu ikon user berwarna sesuai peran**, bukan inisial teks.
- Ukuran: 36px (default), `sm` 30, `xs` 24, `lg` 58.
- Tone peran: owner = brand, sales = biru, admin = hijau, production = ungu, finance = amber.
- Tone segmen: `mbg` biru, `kolam` hijau.
- Avatar stack: margin-left −8, border putih 2px.

### 7.6 Tabel
- Wrapper `table-wrap` (scroll-x), `min-width: 760px`; `table-compact` untuk tabel sempit.
- Header: 9.5px/800 uppercase, `0.09em`, `--muted-2`, background `--surface-2`, padding `11px 14px`.
- Cell: 12px, padding `13px 14px`, border bawah `--line`; hover baris `#fbfcfb`.
- Kolom angka: `.num`, rata kanan, tabular, 700.
- Entitas: avatar + nama 12/800 + sub 10 muted.
- Toolbar: search field 36px + select 36px, padding `14px 20px`.
- Pagination: 28px page-btn, radius 7, aktif = brand.

### 7.7 Form
- Field: label 10.5/800 `--ink-2`, gap 6.
- Input/textarea/select: border `--line-strong`, radius 9, padding `9px 11px`, font 12, focus brand + ring.
- Textarea min-height 92px, line-height 1.6.
- `form-grid` 2 kolom, `form-grid-3` 3 kolom; ≤720px menjadi 1 kolom.
- `form-note` 10px muted. `segmented` untuk pilihan cepat. `check-row` untuk checkbox.
- Label selalu terlihat; placeholder hanya contoh format.

### 7.8 Tab
- Border bawah, tab 11.5/700, aktif brand + garis 2px, count pill 9.5px.
- `tabs` boleh scroll horizontal di mobile tanpa scrollbar terlihat.

### 7.9 Reminder & Timeline
- Reminder row: checkbox 20px, judul 11.5/700, catatan 10.5, meta (ikon + tenggat) 9.5px, tombol WA di kanan. Terlambat tampil paling atas dengan amber/merah.
- Timeline: garis vertikal `--line`, dot 26px berikon, head (judul + waktu), body, kartu catatan bila perlu.

### 7.10 Kanban Pipeline
- Kolom `minmax(230px, 1fr)` dengan scroll horizontal.
- Kartu lead: radius 12, border, judul 12/800, sub 10 muted, nilai 12/800, footer aksi.
- Tombol tambah lead berupa baris dashed di bawah kolom.

### 7.11 WhatsApp Preview
- Phone frame radius besar, screen tinggi 440px (≤480), header kontak, bubble hijau muda, waktu + tick, input bawah.
- `var-chip` untuk variabel template. Template memakai variabel `{{nama}}`, `{{nama_usaha}}`, `{{produk}}`, `{{qty}}`, `{{harga}}`, `{{tanggal_kirim}}`, `{{no_po}}`, `{{no_quotation}}`, `{{nama_sales}}`, `{{link_quotation}}`.

### 7.12 Quotation & Dokumen
- Layout builder + ringkasan sticky (di ≤1100 menjadi statis).
- `line-table` untuk baris item; input qty/harga 12px; subtotal tabular.
- Ringkasan: subtotal, ongkir, PPN (default 11%, bisa diubah), total besar.
- Dokumen cetak memakai `window.print()`; sembunyikan sidebar, topbar, aksi saat print.

### 7.13 PO Stepper
- Stepper horizontal 7 tahap; aktif = brand, selesai = hijau, batal = merah.
- ≤960 menjadi 3 kolom, ≤720 menjadi 2 kolom; panah penghubung disembunyikan.

### 7.14 Modal, Toast, Empty State
- Modal: backdrop `rgba(8,26,22,0.52)` + blur 3px, panel radius 16, max 520px (`modal-lg` 680px), animasi `modalIn` 0.18s, tutup dengan Escape.
- Toast: fixed kanan bawah, background `--ink`, teks putih 11.5/600, ikon sukses, muncul/hilang 0.2s, auto-dismiss ±3.2s.
- Empty state: ikon 52px dalam kotak surface-2, judul 13px, deskripsi 11px max 300px, aksi lanjutan.

### 7.15 Grafik
- Tanpa library eksternal: donut CSS (`conic-gradient`), legend, funnel bar, progress, health bar, spark bars.
- Warna grafik hanya dari token brand/blue/green/amber/red/purple.

### 7.16 Lain-lain
- `insight-banner`: border kiri 3px amber.
- `segment-pill`: ringkasan segmen, border brand saat aktif.
- `list-row`: baris ringkas dengan border bawah.
- `kbd`, `dot`, `divider`, `eyebrow` mengikuti token yang ada.

---

## 8. State & Aksesibilitas

Setiap komponen wajib punya 9 state: idle, hover, active, focus, loading, empty, error, disabled, overflow.

- Fokus keyboard: `outline: 2px solid var(--brand); outline-offset: 2px`. Jangan `outline: none` tanpa pengganti.
- Target sentuh minimal 44×44px di mobile (visual boleh lebih kecil).
- Modal: fokus masuk saat buka, Escape menutup, fokus kembali ke pemicu.
- Status selalu punya teks/ikon, bukan warna saja.
- Kontras teks minimal WCAG AA.
- `prefers-reduced-motion: reduce` sudah menonaktifkan animasi/transisi.
- Tombol destruktif diberi konfirmasi; aksi ringan memakai undo, bukan konfirmasi.

---

## 9. Motion

| Konteks | Durasi / easing |
|---|---|---|
| Hover & warna | 0.15s ease |
| Sidebar drawer | 0.22s ease |
| Modal masuk | 0.18s ease (`translateY(10px) scale(0.985)` → normal) |
| Toast | 0.2s ease |
| Reduced motion | 0.01ms, sekali jalan |

Hanya animasikan `transform` dan `opacity`. Tidak ada bounce/elastic, tidak ada scroll reveal seragam.

---

## 10. Responsif

| Breakpoint | Perubahan utama |
|---|---|---|
| ≤1180px | KPI 3 kolom; layout 2 kolom dirapatkan |
| ≤1100px | Tanggal topbar hilang; panel kategori template hilang; layout quotation 1 kolom; ringkasan statis |
| ≤960px | Sidebar jadi drawer; main tanpa margin; KPI 2 kolom; grid 3/4 dan 1-1 jadi 1 kolom; form quotation 2 kolom |
| ≤720px | Page head menumpuk; tombol aksi melebar; form 1 kolom; produk 2 kolom; KPI 2 kolom; reminder wrap |
| ≤480px | Konten padding 16/12; KPI 1 kolom; segmen 1 kolom; produk 1 kolom; phone screen 440px; modal 94vh |

Target minimum 360px. Tidak ada fitur yang dihapus di mobile, hanya disusun ulang.

---

## 11. Struktur File Standar (Template Proyek)

```text
nama-proyek/
├─ backend/                          # Laravel + Inertia + React
│  ├─ app/Http/Controllers/          # 1 controller per modul
│  ├─ database/
│  │  ├─ migrations/                 # skema
│  │  └─ seeders/                    # data demo
│  ├─ lang/id/                       # terjemahan Indonesia
│  ├─ public/                        # ← DOCUMENT ROOT
│  │  ├─ build/                      # hasil Vite (manifest.json + assets/)
│  │  ├─ dokumen/                    # dokumen publik (opsional)
│  │  ├─ uploads/                    # upload pengguna (branding, bukti)
│  │  ├─ .htaccess
│  │  ├─ index.php
│  │  ├─ favicon.ico
│  │  └─ <logo>.<ext>
│  ├─ resources/
│  │  ├─ css/app.css                 # SATU sumber token & komponen
│  │  ├─ js/
│  │  │  ├─ app.tsx                  # entry Inertia
│  │  │  ├─ bootstrap.ts
│  │  │  ├─ Components/              # Icon, CrmModal, UserAvatar, TextInput, tombol
│  │  │  ├─ Layouts/                 # AuthenticatedLayout, GuestLayout
│  │  │  ├─ lib/                     # format.ts (rupiah, tanggal)
│  │  │  ├─ types/
│  │  │  └─ Pages/
│  │  │     └─ <Modul>/
│  │  │        ├─ Index.tsx          # daftar
│  │  │        ├─ Show.tsx           # detail
│  │  │        ├─ Create.tsx         # buat
│  │  │        ├─ Edit.tsx           # ubah
│  │  │        └─ History.tsx        # riwayat (bila perlu)
│  │  └─ views/app.blade.php
│  ├─ routes/
│  └─ storage/
├─ prototype/                        # mockup HTML statis (opsional)
│  ├─ assets/styles.css
│  ├─ assets/app.js
│  └─ <halaman>.html
├─ dokumen/                          # dokumen bisnis HTML + screenshot
│  ├─ screenshots/
│  └─ <dokumen>.html
├─ design.md                         # desain spesifik proyek
├─ masterdesign.md                   # dokumen ini (acuan lintas proyek)
└─ README.md
```

**Konvensi wajib**

- Satu modul = satu folder di `Pages/`; nama file = peran (`Index`, `Show`, `Create`, `Edit`, `History`).
- Halaman aplikasi memakai `AuthenticatedLayout`; halaman auth memakai `GuestLayout`.
- Ikon hanya dari `Components/Icon.tsx` (path map, viewBox 24, stroke 1.8).
- Token hanya didefinisikan di `resources/css/app.css`. Komponen tidak boleh menulis hex baru.
- Format uang dan tanggal hanya dari `lib/format.ts` (Rupiah, `Asia/Jakarta`, `21 Okt 2026`).
- Key `active` di nav = slug route; badge diambil dari `navCounts`.
- Nama file, route, dan label UI memakai Bahasa Indonesia untuk label, English untuk kode.

---

## 12. Format Dist & Deploy ke Hostinger (Tanpa `public_html`)

### Prinsip

**Document root domain langsung ke `backend/public`.** Tidak ada langkah menyalin `dist`/`build` ke `public_html`. Jangan membuat folder `public_html`, jangan memindahkan hasil build ke sana.

### Struktur hasil build

```text
backend/public/
├─ build/
│  ├─ manifest.json
│  └─ assets/
│     ├─ app-<hash>.js
│     ├─ app-<hash>.css
│     └─ <chunk>-<hash>.js
├─ dokumen/
├─ uploads/
├─ .htaccess
├─ index.php
├─ favicon.ico
└─ <logo>.<ext>
```

Vite (`laravel-vite-plugin`) menulis ke `public/build`. `backend/.gitignore` mengabaikan `/public/build`, jadi folder ini **tidak ikut Git** dan harus diunggah manual (atau `git add -f public/build` bila memakai Git).

### Langkah build & unggah

1. Di lokal:
   ```bash
   cd backend
   npm install --include=dev
   npm run build
   ```
2. Zip **isi** `backend/public/build`, bukan folder pembungkusnya:
   ```text
   manifest.json
   assets/...
   ```
   Hasil siap unggah: `build-hostinger-flat.zip` (root = `manifest.json` + `assets/`).
   Varian `build-hostinger.zip` ber-root folder `build/`, jadi diekstrak ke `backend/public` (bukan ke `backend/public/build`).
3. Di hPanel Hostinger, ekstrak zip ke:
   ```text
   <domain>/saunglele/backend/public/build/
   ```
   Sehingga menjadi `backend/public/build/manifest.json`, **bukan** `backend/public/build/build/manifest.json`.
4. Set document root domain/subdomain ke:
   ```text
   <domain>/saunglele/backend/public
   ```
   Jangan ke `backend/`, jangan ke root proyek.
5. Setelah unggah:
   ```bash
   cd <domain>/saunglele/backend
   rm -f public/hot
   php artisan optimize:clear
   chmod 755 public/build public/build/assets
   chmod 644 public/build/manifest.json public/build/assets/*
   ```
6. Verifikasi:
   ```text
   https://<domain>/build/manifest.json   → 200
   ```
   Jika 404: document root salah atau folder build belum ada. Jika 200 tetapi CSS/JS 404: isi `assets` terlipat di `build/build/assets` atau permission salah.

### Anti-pattern yang dilarang

- ❌ Menyalin `public/build` ke `public_html/build`.
- ❌ Menaruh aplikasi di `public_html/<domain>` lalu mengarahkan document root ke sana.
- ❌ Ekstrak zip menjadi `public/build/build/assets/...`.
- ❌ Mengunggah `node_modules`, `vendor` hasil lokal tanpa kebutuhan, atau `.env` lokal.
- ❌ Membiarkan `public/hot` setelah build produksi.
- ❌ Mengarahkan document root ke `backend/` (bukan `backend/public`).

### Opsi build di server (SSH)

```bash
cd <domain>/saunglele/backend
npm ci --include=dev
npm run build
php artisan optimize:clear
```

Build lokal lebih aman untuk shared hosting tanpa Node.js.

---

## 13. Copy & Lokalisasi

- Bahasa Indonesia, sentence case. Tombol memakai verba: "Simpan", "Kirim quotation", "Tandai selesai".
- Error menjelaskan apa yang gagal dan langkah berikutnya, bukan menyalahkan pengguna.
- Empty state menyebut apa yang seharusnya ada dan aksi untuk mengisinya.
- Loading menyebut pekerjaan nyata ("Mengunggah", "Menghitung"), bukan "Loading...".
- Tanpa emoji, tanpa tanda seru, tanpa em dash. Harga memakai Rupiah; tanggal `21 Okt 2026`; waktu `Asia/Jakarta` (WIB).

---

## 14. Checklist Proyek Baru

- [ ] Token `:root` disalin apa adanya ke `resources/css/app.css`.
- [ ] Plus Jakarta Sans dimuat 400–800.
- [ ] `AuthenticatedLayout` + sidebar/topbar + drawer mobile dibuat.
- [ ] `GuestLayout` memakai logo proyek.
- [ ] `Icon.tsx` berisi set ikon yang dipakai; tidak ada ikon dari library lain.
- [ ] `lib/format.ts` untuk Rupiah, tanggal Indonesia, dan waktu lokal.
- [ ] Halaman mengikuti pola `Pages/<Modul>/Index|Show|Create|Edit|History`.
- [ ] Semua warna/radius/shadow memakai token, tanpa hex baru di komponen.
- [ ] State idle/hover/focus/loading/empty/error/disabled diuji.
- [ ] Responsif diuji di 360, 480, 720, 960, 1180, 1440px.
- [ ] Sidebar menjadi drawer di ≤960px; tidak ada fitur hilang di mobile.
- [ ] Print style menyembunyikan sidebar/topbar/aksi.
- [ ] Manifest build dapat diakses di `/build/manifest.json`.
- [ ] Document root Hostinger = `backend/public`; tidak ada `public_html`.
- [ ] `public/hot` dihapus, `php artisan optimize:clear` dijalankan.

---

## 15. Anti-Reference

Jangan membawa pola ini ke proyek mana pun:

- Gradient ungu-biru, glassmorphism, neon glow, hacker monotone.
- Hero marketing, feature tile grid, floating stat cards, eyebrow label dekoratif.
- Kartu di dalam kartu, satu radius untuk semua elemen, semua tombol pill.
- Shadow teatrikal untuk memalsukan kedalaman.
- Font kedua, campuran set ikon, ikon yang tidak cocok dengan label.
- Animasi bounce, scroll reveal seragam, animasi properti layout.
- Teks kontras rendah atau status yang hanya dibedakan warna.
- Emoji di UI, tanda seru, filler copy.

---

*Dokumen ini adalah acuan lintas proyek. Perubahan token di sini harus disalin ke setiap proyek agar tetap seragam.*
