# Irisan Konten Website MJA vs ISS Indonesia

## 1. Tujuan

Client ingin konten yang tampil di website **PT. Magali Jaya Abadi (MJA)** semirip mungkin dengan **https://www.id.issworld.com/id/**, dengan cara mencari **irisan** (konten yang sama-sama ada / relevan dengan MJA). Desain warna & visual tetap memakai identitas MJA: navy `#0b1d38`, merah `#c52639`, biru `#2b86d9 / #38bdf8` (bukan biru ISS).

## 2. Struktur Homepage ISS (acuan urutan)

1. **Hero** — "Mitra Anda untuk layanan fasilitas terintegrasi" + lead + CTA "Cari tahu tentang ISS Indonesia"
2. **Solusi Kami** — "Layanan dan industri yang dibangun berdasarkan kebutuhan pelanggan" → 2 kartu:
   - "Layanan yang mendukung karyawan dan operasional Anda" → "Jelajahi layanan kami"
   - "Mendorong kinerja di seluruh industri yang kompleks" → "Jelajahi industri kami"
3. **Dampak** — "ISS berdampak pada jutaan orang setiap hari" (statistik: Karyawan, Area pelanggan, Pelanggan)
4. **Pendekatan Kami** — "Menciptakan nilai bagi perusahaan Anda" → 3 pilar: Orang-orang yang peduli, Standar tinggi, Solusi cerdas
5. **Wawasan** — "Kisah nyata, dampak nyata" → Cerita karyawan, Cerita pelanggan, ESG
6. **Berita** — "Baca berita terbaru" (4 kartu berita)
7. **Laporan Terbaru** — "Mengubah data menjadi wawasan yang dapat ditindaklanjuti" (2 laporan)
8. **Dokumen Keuangan** — "Baca dokumen keuangan ISS terbaru" (5 laporan tahunan/keberlanjutan)
9. **CTA** — "Mari ciptakan tempat kerja yang sesuai untuk Anda" + "Kontak Kami"

## 3. Menu Website ISS (acuan)

- **Layanan Kami** ▾ — Cleaning, Technical, Support, Security, Food, Workplace, Integrated Facility Service, Lihat semua layanan
- **Industri** ▾ — Finansial, Teknologi, Manufaktur, Layanan Kesehatan, Administrasi Publik, Energi & Sumber Daya, Lihat semua industri
- **Keunggulan Kami** ▾ — tab: Pendekatan (Pendekatan Kami, Solusi Cerdas, Orang-orang yang peduli, Hubungan dengan Pemasok), Penghargaan & Sertifikasi (Penghargaan & Sertifikasi), ESG (ESG, Keberlanjutan Sosial), Kehadiran Global (Kehadiran ISS Global)
- **Tentang Kami** ▾ — Tentang Kami, Sejarah Kami, Kepemimpinan & Struktur, Board of Directors, Kontak Kami, Praktik Bisnis yang Bertanggung Jawab & Speak Up
- **Berita & Wawasan** ▾ — Berita (Berita, Newsletter), Wawasan (Cerita Pelanggan, Cerita Karyawan, Blog)
- **Pekerjaan & Karier** ▾ — Karier Anda di ISS, Budaya Kami, Lowongan Kerja ISS Indonesia, ISS Management Trainee
- **Kontak Kami** (tombol)

## 4. Konten MJA Saat Ini

- Hero slider (2 tampilan), FeatureStrip 4 fitur, Tentang (berdiri 2018, visi/misi), Layanan 7 kartu + modal, Visi/Misi + Nilai ROYAL, Legalitas 7 item, Customer 14 logo, Galeri 4 kategori, FAQ 5, Testimoni 3, CTA banner, Kontak + peta.

- **Layanan sesuai `layanan.md` (MJA Facility Services):**
  - **Soft Services**: MJA Clean (Housekeeping, Office, Cleaning), MJA GreenScape, MJA Ecoshield Pest Control
  - **Support Services**: MJA Shield Security, MJA Parking, MJA Prime Source Indonesia
  - **Hard Services**: MJA Cool Breezer, Magali Hydro Water Jet (Plumbing, Pengecatan, General Cleaning, Deep Cleaning, Facade Cleaning (Roof, Access), Paving Block, Batu Alam, Barrier Tol, Kolam Renang, Waterproofing)

## 5. Tabel Irisan

| Bagian ISS | Padanan MJA | Status | Keputusan |
|---|---|---|---|
| Hero "Mitra Anda untuk layanan fasilitas terintegrasi" | Hero slider MJA | Ada | Ubah copy hero mengikuti gaya ISS + pengalaman sejak 2018; CTA "Cari tahu tentang MJA" → `#tentang` |
| Solusi Kami (2 kartu Layanan & Industri) | Belum ada section khusus | Tambah | Section baru **Solusi Kami** 2 kartu (Layanan → `#layanan`, Industri → `#industri`) |
| Layanan | 7 layanan lama + `layanan.md` | Ada, ganti struktur | Ganti data layanan sesuai `layanan.md`: 3 grup (Soft/Support/Hard) & 8 brand; kartu dikelompokkan per grup; modal detail tetap |
| Industri | Sektor tersebar di tiap layanan | Tambah | Section **Industri** dari daftar industri via CMS `industries` (irisan sektor & klien MJA) |
| Dampak (statistik) | Statistik ada di hero | Tambah | Section **Dampak Kami** dengan angka faktual MJA (2018, 8, 14+, 24/7) via CMS `impact-stats` |
| Pendekatan Kami (3 pilar) | Konten ada di fitur/values/layanan | Tambah | Section **Pendekatan Kami** 3 kartu (Orang-orang yang peduli, Standar tinggi, Solusi cerdas) via CMS `approach-items` |
| Wawasan (Cerita karyawan, Cerita pelanggan, ESG) | Galeri, Testimoni, Legalitas | Tambah (adaptasi) | Section **Wawasan** 3 kartu CMS `insight-cards`: Cerita Karyawan → `#gallery`, Cerita Pelanggan → `#testimoni`, Tata Kelola & Kepatuhan → `#legalitas` |
| Berita | Tidak ada konten berita | Tidak ada irisan | Dilewati dulu (belum tampil) |
| Laporan Terbaru & Dokumen Keuangan | Tidak ada laporan tahunan | Tidak ada irisan | Dilewati; dokumen legalitas tetap di section Legalitas |
| CTA "Mari ciptakan tempat kerja yang sesuai untuk Anda" | CTA Banner MJA | Ada | Ubah copy CTA mengikuti ISS + tombol "Kontak Kami" → `#kontak` |
| FeatureStrip 4 fitur | Tidak ada di ISS | Tidak dipakai | Hilangkan dari homepage; isinya dilebur ke **Pendekatan Kami** (data tetap ada di CMS) |
| About, Strategic/ROYAL, Legalitas, Customer, Galeri, FAQ, Testimoni, Kontak | Khas MJA | Tetap | Dipertahankan; eyebrow/judul diselaraskan gaya ISS |

## 6. Rencana Menu Baru (mengikuti daftar menu ISS, disesuaikan irisan MJA)

- **Layanan Kami** ▾ (mega menu 3 kolom, dari `layanan.md`):
  - Soft Services: MJA Clean, MJA GreenScape, MJA Ecoshield Pest Control
  - Support Services: MJA Shield Security, MJA Parking, MJA Prime Source Indonesia
  - Hard Services: MJA Cool Breezer, Magali Hydro Water Jet
  - Lihat semua layanan → `#layanan`
- **Industri** ▾ — daftar dari CMS `industries` + "Lihat semua industri" → `#industri`
- **Keunggulan Kami** ▾ — Pendekatan: Pendekatan Kami, Solusi Cerdas, Orang-orang yang peduli (→ `#pendekatan`); Legalitas & Sertifikasi → `#legalitas`; Mitra & Customer → `#customer`; Jangkauan Layanan → `#kontak`
- **Tentang Kami** ▾ — Tentang Kami (`#tentang`), Visi, Misi & Nilai ROYAL (`#strategic`), Legalitas & Sertifikasi (`#legalitas`), Kontak Kami (`#kontak`)
- **Wawasan** ▾ (adaptasi "Berita & Wawasan") — Cerita Pelanggan (`#testimoni`), Cerita Karyawan (`#gallery`), FAQ (`#faq`)
- **Kontak Kami** (tombol) → `#kontak`
- Tidak ditampilkan (belum ada irisan): Pekerjaan & Karier, Berita/Newsletter, ESG, Kehadiran Global, Board of Directors/Kepemimpinan.

## 7. Rencana Urutan Section Homepage Baru

Hero → Solusi Kami → Layanan (Soft / Support / Hard) → Industri → Dampak → Pendekatan Kami → Wawasan → Tentang Kami → Visi, Misi & ROYAL → Legalitas & Sertifikasi → Mitra & Customer → Dokumentasi → Testimoni → FAQ → CTA → Kontak → Footer → WhatsApp Float.

## 8. Rencana Perubahan Data / CMS

- Migration baru: tabel `industries`, `impact_stats`, `approach_items`, `insight_cards`.
- Model + `config/cms.php` + `SiteController` + admin `resources.ts` + label grup di `SettingsPage`.
- Seeder baru `IssAlignmentSeeder` (non-destruktif untuk DB yang sudah berjalan) + update `SiteContentSeeder` (fresh install).
- Settings baru: grup `solutions.*`, `industry.*`, `impact.*`, `approach.*`, `insight.*`.
- Ikon SVG tambahan + `ICON_OPTIONS`.

## 9. Yang Tidak Berubah

- Palet warna & CSS MJA existing (navy / merah / biru muda), font, radius, shadow.
- Fitur admin CRUD + upload gambar.
- Section khas MJA yang tidak ada di ISS (Tentang, Strategic/ROYAL, Legalitas, Customer, Galeri, FAQ, Testimoni, Kontak) tetap dipertahankan.

## 10. Rekomendasi: Ubah di Tempat vs Buat Versi Baru (masterdesign.md)

**Rekomendasi: ubah di tempat (codebase yang sekarang), bukan buat versi baru dengan struktur masterdesign.md.**

Alasan:

1. **masterdesign.md bukan untuk landing page.** Dokumen itu menyatakan register-nya *Product (aplikasi kerja, bukan landing page)*, melarang hero/section marketing, dan mengunci palet hijau (`--brand #0e7a6b`) serta shell sidebar+topbar. Halaman publik MJA adalah landing page marketing bergaya ISS dengan warna MJA (navy/merah/biru muda) — bertentangan langsung dengan aturan masterdesign.
2. **Effort jauh lebih kecil.** Ubah di tempat hanya menambah/mengubah ±18 file yang sifatnya aditif (1 migration, 4 model, config CMS, SiteController, seeder, 4 resource admin, 5 komponen section, header mega menu, CSS, ikon). CMS CRUD, upload media, auth, API, kontak, galeri, FAQ, testimoni, legalitas, mitra, WhatsApp, dan setup deploy sudah jalan dan dipakai ulang.
3. **Versi baru = rewrite besar.** Mengikuti masterdesign berarti ganti arsitektur (Inertia + Tailwind + laravel-vite-plugin + struktur `Pages/<Modul>/Index|Show|Create|Edit`), bangun ulang seluruh layar admin, layout sidebar/topbar, ikon set, token, dan alur deploy. Selain itu landing page tetap harus keluar dari aturan masterdesign (palet & hero), sehingga berakhir dengan dua sistem desain yang harus dirawat.
4. **Risiko lebih tinggi.** Rewrite berpotensi merusak data & fitur CMS yang sudah berjalan (data MySQL, upload media, route storage tanpa symlink, deploy Hostinger). Perubahan aditif di codebase sekarang jauh lebih aman.
5. **Taste proyek:** pertahankan CSS hand-written & tampilan yang sudah ada (pixel-identical), yang justru hilang bila pindah ke Tailwind/Inertia.

Kapan masterdesign bisa dipakai: hanya jika nanti client minta aplikasi kerja/internal (dashboard operasional, CRM, absensi, dll.) sebagai proyek terpisah — bukan untuk mengubah landing page ini.
