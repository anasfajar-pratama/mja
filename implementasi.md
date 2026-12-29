# Implementasi & Deployment — MJA CMS ke Hostinger

Panduan langkah demi langkah menaikkan **MJA CMS** (Laravel 12 + React/Vite) ke **Hostinger shared hosting** tanpa SSH, hanya lewat **hPanel → File Manager**.

> **Penting — perbedaan dari panduan lama:**
> - **Tidak perlu `php artisan storage:link`** dan **tidak boleh ada folder/symlink `storage` di dalam `public_html`**. File `/storage/...` sekarang dilayani oleh route Laravel di `backend/bootstrap/app.php`.
> - **Tidak perlu Node.js, Composer, atau SSH di server.** `vendor/` dan hasil build frontend (`backend/public/app`) diupload dari komputer lokal.
> - **Jangan jalankan `db:seed` di database yang sudah berisi data CMS** (seeder akan me-reset konten). Untuk update situs yang sudah jalan, cukup `migrate --force` atau impor database lokal.
> - Build SPA tetap disajikan di `/app/assets/...`, tetapi halaman situs (`/`, `/speak-up`, `/admin/...`) dilayani Laravel dari root domain.
> - **Buku panduan pengguna CMS:** `panduan-penggunaan-admin.html` di root proyek lokal — satu file HTML mandiri berisi **panduan visual** (langkah bernomor + 49 screenshot asli admin) mulai dari login hingga seluruh fitur admin. Gambar bisa diklik untuk diperbesar. Tidak perlu diupload ke Hostinger; cukup dibuka di browser atau dibagikan filenya.

---

## 1. Ringkasan arsitektur & struktur folder di Hostinger

- **Backend:** Laravel 12 — API (`/api`), auth Sanctum, upload media, penyaji file `/storage/{path}`, dan penyaji SPA.
- **Frontend:** React + Vite — **sudah di-build** ke `backend/public/app` (tidak butuh Node.js di server).
- **Database:** MySQL (Hostinger).
- **Satu domain/subdomain, satu document root:** `public_html`.

Struktur yang direkomendasikan di Hostinger (folder proyek `mja` sejajar dengan `public_html`):

```
/home/uXXXXXX/
├─ public_html/                          ← document root domain/subdomain
│  ├─ index.php                          ← dari backend/public/index.php (require diubah, lihat langkah 5)
│  ├─ .htaccess                          ← dari backend/public/.htaccess
│  ├─ favicon.ico                        ← dari backend/public/favicon.ico
│  ├─ robots.txt                         ← dari backend/public/robots.txt
│  └─ app/                               ← dari backend/public/app (SPA hasil build)
│     ├─ index.html
│     └─ assets/
│        ├─ index-XXXXXXXX.css
│        └─ index-XXXXXXXX.js
│
└─ mja/                                  ← source project (DI LUAR public_html)
   ├─ backend/                           ← seluruh isi folder backend lokal
   │  ├─ app/  bootstrap/  config/  database/  public/  resources/  routes/  storage/  vendor/
   │  ├─ .env                            ← dibuat di server (tidak diupload dari lokal)
   │  ├─ artisan  composer.json  composer.lock
   │  └─ storage/app/public/media/       ← gambar & upload (±2 MB, 76 file)
   ├─ assets/                            ← opsional (hanya untuk MediaImportSeeder saat seed baru)
   └─ frontend/                          ← opsional (tidak dibutuhkan runtime; JANGAN upload node_modules)
```

Cara kerja penting:

- **`backend/bootstrap/app.php`** sudah dikustomisasi:
  - Saat request web, `public_path()` diarahkan ke `public_html` (membaca `DOCUMENT_ROOT`, atau mencari folder `public_html` di sebelah folder proyek untuk perintah CLI).
  - Route **`GET /storage/{path}`** membaca file dari disk `public` (`backend/storage/app/public`) — jadi gambar tetap tampil **tanpa symlink**.
- **`backend/routes/web.php`** menyajikan `public_html/app/index.html` untuk semua halaman SPA (`/`, `/speak-up`, `/admin/login`, `/admin/settings`, dll.), kecuali `/api`, `/storage`, dan `/up`.
- **Jangan mengganti `backend/bootstrap/app.php`** dengan versi bawaan Laravel; file ini yang membuat layout `public_html` + `mja/backend` bekerja.
- Kalau nama folder proyek di Hostinger berbeda (mis. `mja-app`), cukup sesuaikan semua path `../mja/backend/...` pada panduan ini.

---

## 2. Yang baru / berubah di versi ini

Supaya tidak ada file atau migrasi yang tertinggal saat upload:

**Fitur & halaman publik**

- Halaman **Layanan Kami** (`/layanan` dan `/layanan/:slug`) — detail layanan lengkap dengan navigasi pilihan: sidebar sticky per kategori (desktop), dropdown pilih layanan (mobile), tombol layanan sebelumnya/berikutnya, CTA WhatsApp & kontak. Popup layanan di landing juga sudah diperbaiki (scroll di dalam modal, halaman belakang terkunci) dan punya tombol **Buka Halaman Layanan**; menu header & tombol "Lihat Semua Layanan" mengarah ke halaman ini.
- Halaman **Speak Up** (`/speak-up`) — konten ala ISS dengan skin MJA: hero, Kode Etik, Kebijakan Speak Up, Sistem Speak Up, Panduan & Proses, CTA.
- **Popup form "Sampaikan pengaduan"** — data pengadu (mode rahasia/anonim), detail pengaduan, lampiran bukti (maks. 5 MB), pernyataan, dan nomor referensi.
- Link **🛡️ Speak Up** di baris bawah footer (sejajar hak cipta).
- Section selaras ISS: **Industri**, **Dampak (Statistik)**, **Pendekatan Kami**, **Wawasan**, dan varian hero **video** (`video_path`) yang mendukung upload/URL file video **maupun URL YouTube** (youtube.com/watch?v=..., youtu.be/..., shorts/embed) sebagai latar iframe autoplay-mute-loop dengan card teks di bagian bawah ala ISS.

**Backend / database**

- Tabel baru: `speak_up_reports` (laporan pengaduan), `speak_up_sections` (panduan Speak Up), `page_sections` (urutan & status tampil section), `sub_services` (sub layanan dinamis per layanan induk), `audit_logs` (log login & aktivitas CRUD), `industries`, `impact_stats`, `approach_items`, `insight_cards`, plus kolom `hero_slides.video_path` dan kolom `created_by` / `updated_by` di semua tabel konten untuk mencatat siapa yang membuat/mengubah.
- Migrasi baru (urut):
  - `2026_12_21_000000_add_iss_aligned_sections.php`
  - `2026_12_21_000001_add_video_path_to_hero_slides.php`
  - `2026_12_22_000000_create_speak_up_tables.php`
  - `2026_12_22_000001_add_speak_up_content.php` → otomatis mengisi 30 setting `speakup.*` dan 7 panduan Speak Up **jika belum ada** (tidak menimpa data yang sudah diedit).
  - `2026_12_27_000000_create_page_sections_table.php` → membuat tabel `page_sections` + mengisi default 16 section Beranda dan 6 section Halaman Speak Up (urutan & status aktif).
  - `2026_12_28_000000_create_sub_services_table.php` → membuat tabel `sub_services`.
  - `2026_12_28_000001_seed_default_sub_services.php` → mengisi default sub layanan dari `layanan.md` jika tabel masih kosong (MJA Clean: Housekeeping, Office Boy, Cleaning Service; Magali Hydro Water Jet: 10 sub layanan).
  - `2026_12_28_000002_create_audit_logs_table.php` → membuat tabel `audit_logs` (login, login gagal, logout, tambah/ubah/hapus CRUD, IP, user agent).
  - `2026_12_28_000003_add_audit_columns_to_content_tables.php` → menambah kolom `created_by` & `updated_by` ke seluruh tabel konten CMS.
  - `2026_12_28_000004_add_role_and_avatar_to_users_table.php` → menambah kolom `role` (default `admin`) & `avatar_path` di tabel `users`; user pertama dijadikan `administrator`.
- **Role akses:** `administrator` = akses penuh (termasuk Kelola User & Audit Trail); `admin` = kelola konten, pengaturan, laporan, dan Profil Saya (tanpa Kelola User & Audit Trail). Endpoint Kelola User & Audit Trail diproteksi middleware `administrator` (403 untuk admin biasa); AdminUserSeeder membuat `admin@mja.local` sebagai `administrator`.
- Perilaku urutan otomatis (semua resource CRUD yang punya field `sort`): saat **create** urutan otomatis diisi paling akhir (input urutan diabaikan/disembunyikan di form tambah); saat **update** angka urutan memindahkan posisi item dan item lain menyesuaikan sehingga tidak ada duplikat; saat **delete** urutan sisa dinormalisasi (1..N). Sub Layanan diurutkan per layanan induk; Link Footer per kolom (area).
- API publik baru: `POST /api/speak-up` (throttle 10×/menit) dengan lampiran disimpan di `storage/app/public/media/speak-up/`; `GET /api/site` menyertakan `page_sections` (urutan section aktif per halaman) dan `sub_services` aktif di tiap layanan.
- API admin baru: `GET|PUT|DELETE /api/admin/speak-up-reports`, `GET /api/admin/page-sections`, `POST /api/admin/page-sections/reorder`, `PATCH /api/admin/page-sections/{id}/active`, resource `sub-services` (CRUD via `/api/admin/sub-services`, field `service_id` mereferensi layanan induk), `PUT /api/profile` (profil sendiri: nama, email, foto `avatar_path`, ganti password dengan `current_password`), `GET|POST|PUT|DELETE /api/admin/users` (khusus administrator), dan `GET /api/admin/audit-logs` (khusus administrator, filter `action` dan `q`).
- Login, login gagal, logout, dan setiap create/update/delete/reorder/toggle di admin otomatis tercatat ke `audit_logs` beserta nama user, modul, keterangan, dan IP.
- Model baru: `SpeakUpReport`, `SpeakUpSection`, `PageSection`, `SubService`, `AuditLog`, `Industry`, `ImpactStat`, `ApproachItem`, `InsightCard`.
- Seeder baru: `SpeakUpSeeder`, `SubServiceSeeder` (dipanggil di `DatabaseSeeder` setelah `SiteContentSeeder`).

**Admin CMS**

- Menu **Laporan → Laporan Speak Up** (`/admin/speak-up-reports`): daftar laporan, detail, ubah status (Baru/Diproses/Selesai), catatan internal, hapus (beserta lampiran).
- Menu **Pengaturan → Kelola Section** (`/admin/sections`): atur urutan (naik/turun) dan aktif/nonaktifkan section untuk **Beranda** (16 section) dan **Halaman Speak Up** (6 section); perubahan langsung tersimpan otomatis dan dipakai halaman publik.
- Menu **Konten → Sub Layanan** (`/admin/sub-services`): tambah/ubah/hapus sub layanan secara dinamis per layanan induk, lengkap dengan pilihan layanan induk, nama, ringkasan, penjelasan lengkap, gambar (upload), urutan, dan status aktif. Sub layanan tampil di halaman `/layanan/:slug` dan popup layanan di beranda.
- Menu **Konten → Panduan Speak Up** (`/admin/speakup-sections`).
- Menu **Sistem → Kelola User** (`/admin/users`, khusus **Administrator**): daftar user admin lengkap dengan badge role, tambah user (nama, email, role Admin/Administrator, kata sandi + konfirmasi), ubah user (nama/email/role, ganti kata sandi opsional), hapus user. Tidak bisa menghapus akun sendiri, mengubah role akun sendiri, atau menghapus/menurunkan administrator terakhir.
- Menu **Sistem → Audit Trail** (`/admin/audit-logs`, khusus **Administrator**): tabel log waktu, user, aksi (Login / Login Gagal / Logout / Tambah / Ubah / Hapus), modul, keterangan, dan IP; dilengkapi pencarian dan filter aksi.
- Menu **Akun → Profil Saya** (`/admin/profile`, semua user admin): ubah nama, email, unggah/hapus foto profil (avatar tampil di sidebar), dan ganti kata sandi sendiri (wajib isi kata sandi saat ini). Role hanya bisa diubah Administrator lewat Kelola User. Sidebar menampilkan foto/inisial, nama, dan role user yang login; menu Sistem otomatis tersembunyi untuk role Admin.
- Di setiap form detail/edit konten (semua resource CRUD) bagian bawah menampilkan **Dibuat oleh** dan **Terakhir diupdate oleh** beserta tanggal/waktunya; tombol Urutan tidak ditampilkan saat tambah data baru (otomatis paling akhir).
- Pengaturan Situs mendapat grup **Section Speak Up** (30 key `speakup.*`).
- Dashboard menampilkan jumlah `speak_up_reports` dan shortcut ke Kelola Section.

**Build frontend terbaru**

- `backend/public/app/index.html`, `assets/index-BEvPT4xU.css`, `assets/index-DGClh3_k.js` (nama hash berubah setiap `npm run build`; selalu upload seluruh folder `app` — `index.html` dan `assets/` harus dari build yang sama).

---

## 3. Persiapan di komputer lokal (sebelum upload)

### 3.1 Build frontend

Jika ada perubahan kode setelah build terakhir, jalankan:

```powershell
cd F:\MJA\mja\frontend
npm install --include=dev
npm run build
```

Hasil build masuk ke `F:\MJA\mja\backend\public\app`. Pastikan berisi:

```
backend/public/app/index.html
backend/public/app/assets/index-XXXXXXXX.css
backend/public/app/assets/index-XXXXXXXX.js
```

> `npm run build` menjalankan `tsc --noEmit` dulu — kalau ada error TypeScript, build dibatalkan.

### 3.2 Siapkan berkas upload (2 paket zip)

**Paket A — untuk folder `mja/` (source Laravel):** zip folder `backend` lokal.

Yang **wajib ikut**: `app/`, `bootstrap/`, `config/`, `database/`, `public/`, `resources/`, `routes/`, `storage/` (termasuk `storage/app/public/media/` ±2 MB), `vendor/` (±64 MB), `artisan`, `composer.json`, `composer.lock`.

Yang **jangan ikut** di zip:

- `backend/public/storage` → di lokal ini berupa **junction/symlink** (`storage:link`). Di Hostinger symlink tidak dipakai; pastikan tidak ikut ter-zip.
- `backend/.env` → jangan upload `.env` lokal.
- Isi log/cache lokal (opsional dibersihkan): `backend/storage/logs/*.log`, `backend/storage/framework/cache/data/*`, `sessions/*`, `views/*` (biarkan file `.gitignore`-nya).
- `backend/tests` (opsional).

**Paket B — untuk `public_html/`:** ambil isi `backend/public/` **kecuali folder `storage`**:

```
index.php
.htaccess
favicon.ico
robots.txt
app/            (index.html + assets/)
```

**Opsional:** zip folder `mja/assets` (2,7 MB) → hanya diperlukan kalau ingin `MediaImportSeeder` menyalin gambar saat seed baru. Jika `storage/app/public/media` sudah diupload, folder ini tidak wajib.

> `frontend/` dan `frontend/node_modules` tidak perlu diupload ke server (kecuali ingin menyimpan source-nya). Ukuran `backend` ±67 MB (didominasi `vendor` 64 MB) — jika upload File Manager gagal karena ukuran, gunakan zip + Extract atau FTP FileZilla.

---

## 4. Upload ke Hostinger

1. Login **hPanel → Files → File Manager**.
2. Aktifkan tampilan file tersembunyi: ikon **Settings/Options → Show hidden files** (agar `.htaccess` dan `.env` terlihat).
3. Di `/home/uXXXXXX/`, buat folder `mja` (jika belum ada). Upload **Paket A** ke `mja/`, lalu **Extract**.
   Hasil akhir yang benar:
   ```
   /home/uXXXXXX/mja/backend/artisan
   /home/uXXXXXX/mja/backend/vendor/autoload.php
   /home/uXXXXXX/mja/backend/storage/app/public/media/img01.webp
   ```
4. Pastikan `public_html` bersih dari file bawaan Hostinger yang bentrok (`default.php`, `index.html` placeholder, dll.).
5. Upload **Paket B** ke `public_html/`, lalu **Extract** (langsung di dalam `public_html`, bukan folder `public` bersarang).
   Hasil akhir:
   ```
   /home/uXXXXXX/public_html/index.php
   /home/uXXXXXX/public_html/.htaccess
   /home/uXXXXXX/public_html/app/index.html
   /home/uXXXXXX/public_html/app/assets/index-*.js
   ```
6. **Pastikan TIDAK ada** `/home/uXXXXXX/public_html/storage` (baik folder maupun symlink). File media dilayani Laravel lewat route `/storage/{path}`. Jika dari deploy lama masih ada symlink `public_html/storage`, hapus.

---

## 5. Edit `public_html/index.php`

Karena `index.php` dipindah keluar dari `backend/public/`, path require dan maintenance harus diarahkan ke `../mja/backend/...`. Timpa isi `public_html/index.php` dengan:

```php
<?php

use Illuminate\Foundation\Application;
use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

// Maintenance mode...
if (file_exists($maintenance = __DIR__.'/../mja/backend/storage/framework/maintenance.php')) {
    require $maintenance;
}

// Register the Composer autoloader...
require __DIR__.'/../mja/backend/vendor/autoload.php';

// Bootstrap Laravel and handle the request...
/** @var Application $app */
$app = require_once __DIR__.'/../mja/backend/bootstrap/app.php';

$app->handleRequest(Request::capture());
```

> Jika Anda menamai folder proyek `mja-app` alih-alih `mja`, ganti semua `../mja/backend/...` menjadi `../mja-app/backend/...` (atau sesuaikan dengan lokasi `backend` Anda). Pastikan `public_html/.htaccess` berisi aturan rewrite Laravel (sama dengan `backend/public/.htaccess`, jangan diedit; timpa jika ada `.htaccess` bawaan Hostinger/WordPress).

---

## 6. Database MySQL: pilih salah satu cara

### 6.1 Buat database di Hostinger

hPanel → **Databases → MySQL Databases**:

1. Buat database, mis. `uXXXXXX_mja`.
2. Buat user + password, lalu **Assign** user ke database (All Privileges).
3. Catat: **host** (umumnya `localhost`), **nama DB**, **user**, **password**.

### 6.2 Opsi A — Impor database dari lokal (disarankan)

Cara ini mempertahankan **semua konten/edit CMS** yang sudah Anda buat di lokal (termasuk konten Speak Up, pengaturan, akun admin, kredensial, dsb). Database lokal (`mja_cms`) sudah menjalankan seluruh migrasi terbaru.

1. Di XAMPP lokal: buka `http://localhost/phpmyadmin` → pilih database `mja_cms` → **Export** → pilih **SQL** → **Go** → simpan file `.sql`.
   - Jika muncul error saat impor karena `CREATE DATABASE/USE`, buka file SQL dan hapus baris `CREATE DATABASE`/`USE` (atau pilih opsi export tanpa "Add CREATE DATABASE / USE statement").
2. Di Hostinger: hPanel → **Databases → phpMyAdmin** → pilih database Hostinger → tab **Import** → upload file `.sql` → **Go**.
3. Setelah impor, cukup cek/selaraskan skema dengan menjalankan `migrate --force` via runner (langkah 9). Data tidak dihapus.

### 6.3 Opsi B — Instalasi baru dari seeder

Untuk situs baru yang kosong:

1. Setelah `.env` diisi (langkah 7) dan runner siap (langkah 9), jalankan berurutan:
   - `migrate --force`
   - `db:seed --force`
2. Seeder akan mengisi:
   - `AdminUserSeeder` → admin `admin@mja.local` / `admin12345` (**ganti setelah login**)
   - `MediaImportSeeder` → impor media dari `mja/assets` (kalau folder tidak ada, hanya peringatan — aman)
   - `SiteContentSeeder` → seluruh konten situs (hero, layanan, industri, dampak, pendekatan, wawasan, legalitas, faq, dll.)
   - `SpeakUpSeeder` → 30 setting `speakup.*` + 7 panduan Speak Up.
3. `storage/app/public/media/` yang diupload tetap dipakai, jadi gambar langsung tampil.

### 6.4 Update dari deploy lama (data produksi sudah ada)

- Upload kode backend terbaru + build frontend terbaru.
- Jalankan **hanya `migrate --force`** melalui runner. Migrasi `2026_12_22_000001_add_speak_up_content` akan menambahkan setting & panduan Speak Up secara otomatis tanpa menimpa yang sudah ada.
- **JANGAN jalankan `db:seed --force`** — `SiteContentSeeder` men-truncate tabel konten & settings, `SpeakUpSeeder` me-reset konten Speak Up.
- Tabel baru (`industries`, `impact_stats`, `approach_items`, `insight_cards`) yang kosong bisa diisi lewat admin, atau jalankan `db:seed --class=IssAlignmentSeeder --force` (⚠️ ini menimpa konten layanan/footer/setting terkait dengan default).
- Cara paling aman tetap **impor database lokal** (Opsi A) bila Anda sudah mengedit konten di lokal.

---

## 7. Konfigurasi `.env` di server

Buat file baru `mja/backend/.env` lewat File Manager (New File), lalu isi:

```env
APP_NAME="MJA CMS"
APP_ENV=production
APP_KEY=base64:ISI_KUNCI_ANDA
APP_DEBUG=false
APP_URL=https://domainanda.com

APP_LOCALE=id
APP_FALLBACK_LOCALE=en
APP_FAKER_LOCALE=id_ID

DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=uXXXXXX_mja
DB_USERNAME=uXXXXXX_mja
DB_PASSWORD=passwordAnda

SESSION_DRIVER=database
SESSION_LIFETIME=120
SESSION_ENCRYPT=false
SESSION_PATH=/
SESSION_DOMAIN=null

CACHE_STORE=database
QUEUE_CONNECTION=database
FILESYSTEM_DISK=public

LOG_CHANNEL=stack
LOG_LEVEL=error

FRONTEND_URL=https://domainanda.com
```

Cara mendapatkan `APP_KEY` (pilih salah satu):

- **Dari lokal:** jalankan di `F:\MJA\mja\backend`:
  ```powershell
  php artisan key:generate --show
  ```
  Salin output `base64:...` ke `APP_KEY` di `.env` server (perintah `--show` tidak mengubah `.env` lokal).
- **Di server:** tambahkan sementara `key:generate` di runner (langkah 9), buka sekali, lalu hapus dari daftar.

Catatan:
- `APP_URL` dan `FRONTEND_URL` wajib memakai **`https://`** tanpa garis miring di akhir.
- `FILESYSTEM_DISK=public` penting untuk upload media.
- `DB_HOST` biasanya `localhost`; jika berbeda, cek di hPanel → Databases.
- Saat troubleshooting boleh set `APP_DEBUG=true` / `LOG_LEVEL=debug`, tapi **kembalikan `APP_DEBUG=false`** setelah selesai dan jalankan `optimize:clear` + `config:cache` ulang.
- Jangan pernah mengupload `.env` lokal atau membagikan `APP_KEY`.

---

## 8. Permission & folder wajib

Lewat File Manager, pastikan folder ini ada dan dapat ditulis web server:

```
mja/backend/storage/
mja/backend/storage/app/public/media/
mja/backend/storage/framework/cache/data/
mja/backend/storage/framework/sessions/
mja/backend/storage/framework/views/
mja/backend/storage/logs/
mja/backend/bootstrap/cache/
```

- Biasanya default Hostinger (folder `755`, file `644`) sudah berfungsi.
- Jika muncul error tulis log/cache/upload: klik kanan folder → **Permissions** → set `storage` dan `bootstrap/cache` menjadi **`775`** (recursive ke subfolder).
- Folder kosong `storage/framework/{cache/data,sessions,views}`, `storage/logs`, `bootstrap/cache` bisa dibuat lewat File Manager jika tidak ikut ter-ekstrak.
- Folder `storage/app/public/media/speak-up/` akan dibuat otomatis saat ada lampiran pengaduan pertama.

---

## 9. Menjalankan perintah Artisan tanpa SSH (runner sementara)

Karena Hostinger shared hosting tidak memberi SSH, buat file **sementara** `public_html/_run.php`:

```php
<?php
// ============================================================
// FILE SEMENTARA — HAPUS SEGERA SETELAH SELESAI!
// Buka lewat browser: https://domainanda.com/_run.php
// ============================================================

require __DIR__.'/../mja/backend/vendor/autoload.php';
$app = require_once __DIR__.'/../mja/backend/bootstrap/app.php';

$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$tasks = [
    // Aktifkan hanya perintah yang sedang dibutuhkan (komentari sisanya).
    'optimize:clear' => [],
    'migrate' => ['--force' => true],

    // HANYA untuk instalasi baru (database masih kosong):
    // 'db:seed' => ['--force' => true],

    // Hanya bila perlu generate APP_KEY dari server:
    // 'key:generate' => ['--force' => true],

    // Opsional (cache produksi) — JANGAN pakai route:cache (ada closure route):
    // 'config:cache' => [],
    // 'view:cache' => [],
];

foreach ($tasks as $command => $args) {
    Illuminate\Support\Facades\Artisan::call($command, $args);
    echo '<h3>'.htmlspecialchars($command).'</h3><pre>'
        .htmlspecialchars(Illuminate\Support\Facades\Artisan::output())
        .'</pre>';
}
```

Langkah:

1. Simpan file di `public_html/_run.php`.
2. Buka `https://domainanda.com/_run.php` di browser.
3. Baca output setiap perintah sampai selesai tanpa error.
4. Edit daftar `$tasks` lalu refresh untuk menjalankan perintah lain (mis. setelah `migrate` baru aktifkan `db:seed` untuk instalasi baru).
5. **Hapus `public_html/_run.php` segera setelah selesai** — jangan biarkan file ini tertinggal di server.

Catatan:

- Script berjalan lewat web, jadi `DOCUMENT_ROOT` = `public_html`; `backend/bootstrap/app.php` otomatis memakai `public_html` sebagai public path.
- Kalau halaman runner blank/500, cek `mja/backend/storage/logs/laravel.log`.
- Jika import database SQL lokal sudah dilakukan dan tidak ada migrasi baru, **sebenarnya aplikasi sudah bisa jalan tanpa runner**; runner hanya diperlukan untuk migrate/seed/cache.

---

## 10. Optimasi produksi (cache)

Setelah `.env` final dan migrasi selesai, jalankan lewat runner (satu per satu atau sekaligus):

```
optimize:clear  →  config:cache  →  view:cache
```

Lalu hapus `_run.php`.

- **Jangan jalankan `route:cache`** — aplikasi memakai closure route (SPA fallback & `/storage/{path}`), sehingga `route:cache` akan gagal.
- Setiap kali mengubah `.env`, `config/`, `routes/`, atau mengupload kode baru: jalankan **`optimize:clear`** dulu sebelum cache ulang.
- Kalau `config:cache` bermasalah di server, cukup `optimize:clear` dan biarkan tanpa cache — aplikasi tetap berfungsi normal.

---

## 11. Pengaturan PHP di hPanel

hPanel → **Advanced → PHP Configuration** (atau Websites → PHP Configuration):

- **PHP 8.2+**
- Ekstensi aktif: `pdo_mysql`, `mbstring`, `openssl`, `fileinfo`, `zip`, `curl`, `ctype`, `tokenizer`, `xml`, `bcmath`, `dom`
- Nilai yang disarankan (untuk upload gambar, video hero, dan lampiran Speak Up):

```ini
upload_max_filesize = 64M
post_max_size = 64M
memory_limit = 256M
max_execution_time = 120
```

> Upload video hero di CMS dibatasi 50 MB dan lampiran pengaduan Speak Up 5 MB oleh validasi aplikasi. Jika `upload_max_filesize`/`post_max_size` Hostinger terlalu kecil, upload akan gagal sebelum sampai ke Laravel.

---

## 12. SSL & HTTPS

hPanel → **Security → SSL** → pasang **Let's Encrypt** untuk domain/subdomain → aktifkan **Force HTTPS**.
Pastikan `APP_URL` dan `FRONTEND_URL` di `.env` memakai `https://`.

---

## 13. Uji coba setelah go-live

| Uji | Harapan |
|---|---|
| `https://domainanda.com/` | Landing tampil: hero (varian gelap/terang/video bila aktif), Solusi, Layanan, Industri, Dampak, Pendekatan, Wawasan, Tentang, Strategic, Legalitas, Customer, Galeri, Testimoni, FAQ, CTA, Kontak |
| `https://domainanda.com/storage/media/img01.webp` | Gambar logo tampil (200) — dilayani route Laravel, tanpa symlink |
| `https://domainanda.com/app/assets/...` | CSS/JS hasil build 200 (tidak ada 404) |
| `https://domainanda.com/app` | Redirect ke `/` |
| `https://domainanda.com/admin/login` | Halaman login admin tampil |
| Login admin | Masuk dashboard; statistik termasuk **speak up reports** |
| Sidebar admin | Ada menu baru: **Sub Layanan**, **Industri**, **Dampak (Statistik)**, **Pendekatan Kami**, **Wawasan**, **Panduan Speak Up**, **Laporan Speak Up**, **Profil Saya**, **Kelola Section**; khusus administrator: **Kelola User**, **Audit Trail**; blok profil (avatar/inisial, nama, role) di bawah sidebar |
| Admin → Kelola Section | Tab **Beranda** (16 section) & **Halaman Speak Up** (6 section); toggle tampil/sembunyi dan tombol naik/turun tersimpan otomatis; perubahan langsung terlihat di halaman publik |
| Admin → Sub Layanan | 13 sub layanan default tampil (dikelompokkan per layanan induk); tombol **+ Tambah Sub Layanan** membuka form dengan dropdown layanan induk, nama, ringkasan, penjelasan, upload gambar, urutan, aktif |
| Admin → CRUD urutan otomatis | Saat tambah data, field Urutan tidak muncul & otomatis paling akhir; saat ubah urutan, data lain menyesuaikan; saat hapus, urutan sisa menjadi 1..N tanpa dobel |
| Admin → detail konten | Bagian bawah modal edit menampilkan **Dibuat oleh** dan **Terakhir diupdate oleh** beserta waktu |
| Admin → Kelola User (Administrator) | Tambah/ubah/hapus user admin + role (Admin/Administrator) + ubah password; login dengan user baru berhasil; tidak bisa hapus akun sendiri / ubah role sendiri |
| Admin → Audit Trail (Administrator) | Log login, login gagal, logout, dan aktivitas CRUD tampil lengkap (user, aksi, modul, keterangan, IP); filter aksi & pencarian berfungsi |
| Admin biasa (role Admin) | Menu Sistem (Kelola User & Audit Trail) tersembunyi; akses langsung `/admin/users` atau `/admin/audit-logs` dialihkan ke Dashboard; API mengembalikan 403 |
| Profil Saya (`/admin/profile`) | Semua user bisa ubah nama, email, foto profil, dan ganti password sendiri (dengan kata sandi saat ini); avatar tampil di sidebar |
| Halaman `/layanan/mja-clean` | Section **Sub Layanan MJA Clean** tampil (Housekeeping, Office Boy, Cleaning Service) dengan gambar & penjelasan; juga muncul di popup layanan beranda |
| Pengaturan Situs | Ada grup **Section Speak Up** (30 key `speakup.*`) |
| `https://domainanda.com/layanan` & `/layanan/mja-clean` | Halaman Layanan Kami tampil; navigasi sidebar/dropdown & pager berfungsi; refresh tidak 404 |
| Popup layanan di beranda | Bisa di-scroll di dalam modal, halaman belakang tidak ikut bergulir; tombol **Buka Halaman Layanan** mengarah ke `/layanan/:slug` |
| `https://domainanda.com/speak-up` | Halaman Speak Up tampil dengan skin MJA |
| Footer landing & Speak Up | Link **🛡️ Speak Up** ada di baris bawah sejajar hak cipta dan bisa diklik |
| Klik **Sampaikan pengaduan** | Popup form muncul; isi mode rahasia/anonim; kirim → tampil nomor referensi |
| Admin → Laporan Speak Up | Laporan masuk tampil; **Detail** menampilkan data pengadu, deskripsi, lampiran; ubah status/catatan tersimpan; **Hapus** berhasil |
| Uji lampiran pengaduan | Upload PDF/JPG/PNG/DOC/DOCX ≤5 MB berhasil & bisa dibuka dari admin |
| Upload media di CMS | Upload gambar berhasil (storage writable) |
| Refresh `/speak-up`, `/admin/settings`, `/admin/speak-up-reports` | Tidak 404 (SPA catch-all) |
| `GET /api/site` | JSON berisi `speakup_sections` dan setting `speakup.*` |
| Peta & tombol WhatsApp | Berfungsi |

---

## 14. Update / redeploy setelah go-live

1. Di lokal: ubah kode → `cd F:\MJA\mja\frontend` → `npm run build` (output ke `backend/public/app`).
2. Upload file backend yang berubah ke `mja/backend/` (sebaiknya seluruh kode backend terbaru kecuali `.env` dan jangan menimpa `storage/app/public/media` milik produksi kecuali memang perlu).
3. Bersihkan `public_html/app/assets` lama, lalu upload seluruh isi `backend/public/app` terbaru ke `public_html/app` (paling aman: hapus folder `app` lama lalu upload ulang).
4. Jika `backend/public/index.php`, `.htaccess`, `favicon.ico`, atau `robots.txt` berubah: salin ke `public_html/`, lalu **terapkan lagi perubahan path** di `public_html/index.php` (langkah 5).
5. Jika ada migrasi baru: buat `_run.php`, jalankan `migrate --force` (jangan `db:seed`), lalu hapus `_run.php`.
6. Jalankan `optimize:clear` (+ cache ulang bila dipakai) lewat runner, lalu hapus runner.
7. Hard refresh browser (Ctrl+F5) agar JS/CSS hash baru termuat.
8. Jika konten lokal berubah dan ingin disamakan: export SQL lokal → import ke phpMyAdmin Hostinger (langkah 6.2).

---

## 15. Backup

- hPanel → **Files → Backups** (aktifkan backup otomatis).
- Export database berkala via **phpMyAdmin → Export**. Database menyimpan seluruh konten CMS, pengaturan, akun admin, dan **laporan Speak Up** (`speak_up_reports`).
- Backup juga `mja/backend/storage/app/public/media/` — berisi gambar hasil upload dan **lampiran pengaduan Speak Up** di `media/speak-up/`, serta video hero.
- Simpan salinan `mja/backend/.env` di tempat aman (jangan publik).

---

## 16. Troubleshooting

| Gejala | Penyebab & solusi |
|---|---|
| **500 / halaman error** | Cek `mja/backend/storage/logs/laravel.log`. Umumnya `.env` salah (DB/APP_KEY), permission `storage` belum writable, atau cache lama → jalankan `optimize:clear` via runner. |
| **Gambar `/storage/...` 404/403** | Pastikan file ada di `mja/backend/storage/app/public/media/`. Pastikan **tidak ada** folder/symlink `public_html/storage` yang menghalangi route Laravel — hapus jika ada. Jangan jalankan `storage:link`. |
| **Halaman putih / CSS-JS tidak termuat** | `public_html/app/index.html` atau `public_html/app/assets/` belum terupload / build lama. Upload ulang seluruh `backend/public/app` ke `public_html/app`, hard refresh. |
| **404 saat refresh `/speak-up` atau `/admin/...`** | `public_html/.htaccess` tidak terupload (file tersembunyi) atau mod_rewrite mati. Pastikan `.htaccess` Laravel ada di `public_html`. |
| **Halaman Speak Up masih versi lama / link footer belum ada** | Build SPA di `public_html/app` belum diganti. Upload build terbaru dan hard refresh. |
| **Section landing hilang / urutan tidak berubah** | Cek menu **Kelola Section** (status tampil & urutan). Pastikan migrasi `page_sections` sudah dijalankan (`migrate --force`) dan build SPA terbaru sudah terupload ke `public_html/app`. |
| **API `/api/site` error 500** | Kredensial DB di `.env` salah, MySQL belum siap, atau database belum diimpor/migrasi. |
| **Admin login gagal / error 500** | `APP_KEY` kosong/berubah, database belum berisi tabel `users`, atau cache config lama → `optimize:clear`. Setelah ganti `APP_KEY`, login ulang. |
| **Laporan Speak Up tidak muncul di admin** | Cek tabel `speak_up_reports` sudah dibuat (`migrate --force`), lalu cek `storage/logs/laravel.log`. Pastikan request `POST /api/speak-up` tidak kena 429 (batas 10 kiriman/menit per IP). |
| **Submit Speak Up gagal / lampiran ditolak** | Ukuran lampiran maksimal 5 MB dengan format PDF/JPG/PNG/DOC/DOCX. Naikkan `upload_max_filesize` & `post_max_size` di PHP Configuration; pastikan `storage/app/public` writable. |
| **Tidak bisa upload gambar/video di CMS** | Naikkan `upload_max_filesize` & `post_max_size` (video hingga 50 MB), dan pastikan permission `storage/app/public/media` writable. |
| **Error 429 saat kirim pengaduan** | Rate limit `POST /api/speak-up` = 10 kiriman/menit per IP. Tunggu 1 menit lalu coba lagi. |
| **Composer tidak ada / vendor error** | Upload folder `vendor/` dari lokal (±64 MB); server tidak membutuhkan Composer. Pastikan diekstrak utuh. |
| **`[vite] http proxy error`** | Hanya muncul di dev lokal saat Laravel belum jalan; tidak terjadi di produksi. |
| **File Manager gagal upload zip besar** | Upload lewat FTP (FileZilla) atau pecah zip (`vendor` terpisah). Pastikan semua folder terekstrak ke path yang benar. |
| **Perubahan `.env` tidak berpengaruh** | Jalankan `optimize:clear` lalu `config:cache` ulang via runner. |
| **Menu Kelola User / Audit Trail hilang atau 403** | Akun yang login ber-role `admin` (bukan `administrator`). Minta Administrator mengubah role di Kelola User. Setelah update/migrasi `2026_12_28_000004`, user pertama otomatis jadi `administrator`; jika database diimpor dari lokal, role ikut terbawa. |
| **Gagal ganti password di Profil Saya** | Isi juga **Kata Sandi Saat Ini** (wajib saat mengganti password) dan pastikan password baru minimal 8 karakter + konfirmasi sama. |

---

## 17. Checklist go-live ✅

- [ ] `npm run build` terbaru selesai → `backend/public/app/index.html` + `assets/` ada
- [ ] Zip `backend` (termasuk `vendor`, `storage/app/public/media`; **tanpa** `public/storage` & `.env`) terupload ke `mja/backend`
- [ ] Isi `backend/public` (`index.php`, `.htaccess`, `favicon.ico`, `robots.txt`, `app/`) terupload ke `public_html`; tidak ada `public_html/storage`
- [ ] `public_html/index.php` sudah diarahkan ke `../mja/backend/vendor/autoload.php` dan `../mja/backend/bootstrap/app.php`
- [ ] Database dibuat + user di-assign; **impor SQL lokal** (disarankan) atau siap seed baru
- [ ] `mja/backend/.env` produksi lengkap: `APP_ENV=production`, `APP_DEBUG=false`, `APP_KEY`, `APP_URL=https://...`, DB, `FILESYSTEM_DISK=public`, `LOG_LEVEL=error`
- [ ] Permission `storage` & `bootstrap/cache` writable (folder 755/775)
- [ ] Runner `_run.php` menjalankan `migrate --force` (dan `db:seed --force` hanya jika instalasi baru) lalu **dihapus**
- [ ] `optimize:clear` + (opsional) `config:cache` / `view:cache` sudah dijalankan (jangan `route:cache`), lalu runner dihapus
- [ ] PHP 8.2+, ekstensi lengkap, `upload_max_filesize`/`post_max_size` 64M
- [ ] SSL aktif + Force HTTPS
- [ ] **Ganti password admin default** (`admin@mja.local` / `admin12345` jika hasil seed)
- [ ] Uji: landing, hero, `/storage/media/...`, `/speak-up`, popup pengaduan + kirim + cek admin Laporan Speak Up, upload media, halaman admin refresh
- [ ] Uji **Kelola Section** (toggle & urutan) dan pastikan halaman publik berubah sesuai
- [ ] Uji **Sub Layanan**: tambah sub layanan + upload gambar + penjelasan via admin, cek tampil di `/layanan/:slug` dan popup layanan
- [ ] Uji **auto-sort** (create/update/delete urutan), **Kelola User** (tambah/edit/hapus + role), dan **Audit Trail** (log login & CRUD)
- [ ] Uji **role akses**: user role Admin tidak melihat/membuka Kelola User & Audit Trail; **Profil Saya** bisa ubah data, foto profil, dan password sendiri
- [ ] Uji info **Dibuat oleh / Terakhir diupdate oleh** di modal edit konten
- [ ] Pengaturan Situs → Section Speak Up sudah muncul & bisa diedit
- [ ] Backup otomatis aktif + simpan backup DB, media, `.env`
- [ ] Tidak ada file sementara (`_run.php`) tersisa di `public_html`
