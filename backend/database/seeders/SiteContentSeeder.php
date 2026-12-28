<?php

namespace Database\Seeders;

use App\Models\ApproachItem;
use App\Models\CompanyValue;
use App\Models\ContactLine;
use App\Models\Faq;
use App\Models\Feature;
use App\Models\FooterLink;
use App\Models\GalleryCategory;
use App\Models\GalleryImage;
use App\Models\HeroSlide;
use App\Models\ImpactStat;
use App\Models\Industry;
use App\Models\InsightCard;
use App\Models\Legality;
use App\Models\MissionItem;
use App\Models\Partner;
use App\Models\Service;
use App\Models\Setting;
use App\Models\SubService;
use App\Models\Testimonial;
use Illuminate\Database\Seeder;

class SiteContentSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            Setting::class, HeroSlide::class, Feature::class, SubService::class, Service::class, Partner::class,
            GalleryCategory::class, GalleryImage::class, Legality::class, CompanyValue::class,
            MissionItem::class, Faq::class, Testimonial::class, ContactLine::class, FooterLink::class,
            Industry::class, ImpactStat::class, ApproachItem::class, InsightCard::class,
        ] as $model) {
            $model::query()->truncate();
        }

        foreach ($this->settings() as $key => $value) {
            Setting::create([
                'setting_key' => $key,
                'setting_value' => $value,
                'setting_group' => explode('.', $key)[0],
            ]);
        }

        HeroSlide::create([
            'variant' => 'dark',
            'eyebrow' => 'MJA Facility Services',
            'title_html' => 'Mitra Anda untuk <span class="hl">layanan fasilitas terintegrasi</span>',
            'lead' => 'Sebagai penyedia layanan fasilitas terintegrasi, PT. Magali Jaya Abadi menghadirkan solusi layanan yang komprehensif bagi pelanggan, didukung oleh pengalaman melayani perusahaan di Indonesia sejak 2018.',
            'btn_primary_label' => 'Cari tahu tentang MJA',
            'btn_primary_href' => '#tentang',
            'btn_secondary_label' => 'Jelajahi Layanan',
            'btn_secondary_href' => '#layanan',
            'image_path' => 'media/img24.webp',
            'image_mini' => 'media/img07.webp',
            'badge_title' => 'Standar Kerja 5R',
            'badge_text' => 'Disiplin & Kualitas Kerja Teruji',
            'stats' => [
                ['value' => '2018', 'label' => 'Tahun berdiri'],
                ['value' => '8', 'label' => 'Brand layanan fasilitas'],
                ['value' => 'ASK', 'label' => 'Attitude • Skills • Knowledge'],
                ['value' => '5R', 'label' => 'Ringkas • Rapih • Resik • Rawat • Rajin'],
            ],
            'sort' => 1,
        ]);

        HeroSlide::create([
            'variant' => 'light',
            'eyebrow' => 'Sejak 2018 • Terpercaya',
            'title_html' => 'Membangun Operasional Bisnis yang <span class="hl">Bersih</span>, <span class="hl-blue">Aman</span> &amp; Efisien',
            'lead' => 'PT. Magali Jaya Abadi menghadirkan solusi facility services terpadu — Soft Services, Support Services, dan Hard Services — agar perusahaan Anda beroperasi tanpa hambatan teknis.',
            'btn_primary_label' => 'Konsultasi Sekarang',
            'btn_primary_href' => '#kontak',
            'btn_secondary_label' => 'Lihat Layanan',
            'btn_secondary_href' => '#layanan',
            'image_path' => 'media/img07.webp',
            'highlights' => [
                ['icon' => 'i-badge', 'title' => 'Berpengalaman', 'subtitle' => 'Berdiri sejak 2018'],
                ['icon' => 'i-users', 'title' => 'Profesional', 'subtitle' => 'Tenaga terlatih ASK'],
                ['icon' => 'i-shield', 'title' => 'Terpercaya', 'subtitle' => 'Legalitas lengkap'],
            ],
            'sort' => 2,
        ]);

        HeroSlide::create([
            'variant' => 'video',
            'eyebrow' => 'MJA INDONESIA',
            'title_html' => 'Mitra Anda untuk layanan fasilitas terintegrasi',
            'lead' => 'Sebagai penyedia layanan fasilitas terintegrasi, PT. Magali Jaya Abadi menghadirkan solusi layanan yang komprehensif bagi pelanggan, didukung oleh pengalaman melayani perusahaan di Indonesia sejak 2018.',
            'btn_primary_label' => 'Cari tahu tentang MJA',
            'btn_primary_href' => '#tentang',
            'image_path' => 'media/img24.webp',
            'video_path' => null,
            'sort' => 3,
        ]);

        $features = [
            ['i-badge', 'Tenaga Terlatih', 'Personel berdedikasi tinggi dengan standar ASK (Attitude, Skills, Knowledge).'],
            ['i-shield', 'Legalitas Lengkap', 'Akte Notaris, NIB, NPWP, dan keanggotaan resmi asosiasi APKLINDO.'],
            ['i-clock', 'Dukungan 24/7', 'Tim pengawas siaga memastikan kelancaran operasional fasilitas Anda.'],
            ['i-file', 'Metode 5R Teruji', 'Pola kerja sistematis: Ringkas, Rapih, Resik, Rawat, dan Rajin.'],
        ];
        foreach ($features as $i => [$icon, $title, $text]) {
            Feature::create(['icon' => $icon, 'title' => $title, 'text' => $text, 'sort' => $i + 1]);
        }

        $industries = [
            ['Perkantoran & Gedung Komersial', 'Lingkungan kerja yang bersih, aman, dan nyaman untuk mendukung produktivitas tim.', 'i-building'],
            ['Kawasan Industri & Manufaktur', 'Layanan operasional yang andal untuk menjaga produksi dan area kerja tetap berjalan lancar.', 'i-factory'],
            ['Layanan Kesehatan (Rumah Sakit & Klinik)', 'Kebersihan, keamanan, dan kenyamanan fasilitas yang mendukung perawatan pasien.', 'i-health'],
            ['Hotel & Hospitality', 'Standar kebersihan dan pelayanan bintang untuk pengalaman tamu yang berkesan.', 'i-bed'],
            ['Pusat Perbelanjaan & Retail', 'Area publik yang tertib, aman, dan nyaman bagi pengunjung.', 'i-store'],
            ['Pendidikan (Kampus & Sekolah)', 'Lingkungan belajar yang bersih dan aman untuk aktivitas akademik.', 'i-school'],
            ['Instansi Pemerintah & BUMN', 'Dukungan tenaga kerja dan fasilitas untuk layanan publik yang optimal.', 'i-landmark'],
            ['Perumahan & Properti', 'Pengelolaan area bersama dan fasilitas hunian yang nyaman.', 'i-home'],
            ['Perbankan & Jasa Keuangan', 'Fasilitas kantor yang aman, bersih, dan patuh standar operasional.', 'i-bank'],
            ['Transportasi & Fasilitas Publik', 'Area publik yang bersih, aman, dan tertib untuk mobilitas pengguna.', 'i-transport'],
        ];
        foreach ($industries as $i => [$name, $description, $icon]) {
            Industry::create(['name' => $name, 'description' => $description, 'icon' => $icon, 'sort' => $i + 1]);
        }

        $impactStats = [
            ['2018', 'Melayani sejak'],
            ['8', 'Layanan fasilitas'],
            ['14+', 'Mitra & customer terpercaya'],
            ['24/7', 'Dukungan operasional siaga'],
        ];
        foreach ($impactStats as $i => [$value, $label]) {
            ImpactStat::create(['value' => $value, 'label' => $label, 'sort' => $i + 1]);
        }

        $approachItems = [
            ['i-users', 'Orang-orang yang peduli', 'Setiap personel MJA adalah bagian dari kami — terlatih, dilengkapi, dan termotivasi dengan standar ASK (Attitude, Skills, Knowledge). Mereka mengabdikan diri untuk keselamatan, produktivitas, dan kenyamanan fasilitas Anda.', 'media/img24.webp'],
            ['i-badge', 'Standar tinggi', 'Kami mengikuti dan menetapkan standar kerja terdepan melalui SOP, budaya 5R, pembekalan K3, serta supervisi dan checklist mutu rutin agar layanan berjalan konsisten dan tanpa gangguan.', 'media/img07.webp'],
            ['i-target', 'Solusi cerdas', 'Kami memahami kebutuhan fasilitas Anda dari atas ke bawah — menghadirkan skema BPO fleksibel, peralatan modern, chemical ramah lingkungan, serta evaluasi KPI berkala untuk hasil yang terukur.', 'media/img04.webp'],
        ];
        foreach ($approachItems as $i => [$icon, $title, $text, $image]) {
            ApproachItem::create(['icon' => $icon, 'title' => $title, 'text' => $text, 'image_path' => $image, 'sort' => $i + 1]);
        }

        $insightCards = [
            ['Cerita Karyawan', 'Dokumentasi kegiatan personel MJA di lapangan — dari pelatihan, penempatan, hingga rutinitas operasional yang berstandar tinggi.', 'media/img24.webp', 'Baca lebih lanjut', '#gallery'],
            ['Cerita Pelanggan', 'Pelajari bagaimana kemitraan kami dengan klien menghubungkan orang dan tempat untuk operasional yang lebih efisien dan nyaman.', 'media/img42.webp', 'Baca lebih lanjut', '#testimoni'],
            ['Tata Kelola & Kepatuhan', 'Pelajari legalitas resmi, keanggotaan asosiasi, dan komitmen kami menghadirkan layanan yang bertanggung jawab dan transparan.', 'media/img03.webp', 'Baca lebih lanjut', '#legalitas'],
        ];
        foreach ($insightCards as $i => [$title, $text, $image, $ctaLabel, $ctaHref]) {
            InsightCard::create([
                'title' => $title, 'text' => $text, 'image_path' => $image,
                'cta_label' => $ctaLabel, 'cta_href' => $ctaHref, 'sort' => $i + 1,
            ]);
        }

        foreach ($this->services() as $i => $s) {
            Service::create($s + ['sort' => $i + 1]);
        }

        $partners = [
            ['TK Buahati', 'customer-tk-buahati.png'],
            ['Piramid', 'customer-piramid.png'],
            ['Karya Husada', 'customer-karya-husada.png'],
            ['Yayasan Astri Bakti Insani', 'customer-astri-bakti-insani.png'],
            ['Atro Das', 'customer-atro-das.png'],
            ['Alizza', 'customer-alizza.png'],
            ['Fuji Kitchen', 'customer-fuji-kitchen.png'],
            ['Mal Cikampek', 'customer-malci-kampek.png'],
            ['RSUD Jatisari', 'customer-rsud-jatisari.png'],
            ['Kementerian Perhubungan', 'customer-kemenhub.png'],
            ['Lanud Suryadarma', 'customer-lanud.png'],
            ['Buahati Islamic School', 'customer-buahati.png'],
            ['Izza', 'customer-izza.png'],
            ['Alya Medical Center', 'customer-alya-medical.png'],
        ];
        foreach ($partners as $i => [$name, $file]) {
            Partner::create(['name' => $name, 'logo_path' => 'media/'.$file, 'sort' => $i + 1]);
        }

        $categories = ['Cleaning Service', 'Gardener Service', 'General Supplier', 'Parking'];
        foreach ($categories as $i => $name) {
            GalleryCategory::create(['name' => $name, 'sort' => $i + 1]);
        }

        $gallery = [
            'Cleaning Service' => array_map(fn ($n) => "img{$n}", range(24, 41)),
            'Gardener Service' => array_merge(['img06'], array_map(fn ($n) => "img{$n}", range(42, 48))),
            'General Supplier' => array_merge(['img08'], array_map(fn ($n) => "img{$n}", range(49, 55))),
            'Parking' => array_map(fn ($n) => "img{$n}", range(56, 59)),
        ];
        $sort = 0;
        foreach ($gallery as $category => $images) {
            foreach ($images as $img) {
                GalleryImage::create([
                    'category' => $category,
                    'image_path' => "media/{$img}.webp",
                    'sort' => ++$sort,
                ]);
            }
        }

        $legalities = [
            ['Akte Pendirian Nomor', 'Nomor 19 tanggal 10 Agustus 2024', false],
            ['Dibuat oleh Notaris', 'Yurike Goldania, SH., Mkn', false],
            ['Keputusan Menkumham', 'Nomor AHU-0170846.01.11 Tahun 2024', false],
            ['Nomor Pokok Wajib Pajak (NPWP)', '05.500.048.3-408.000', false],
            ['Surat Keterangan Domisili Usaha', '474/364/IX/2020', false],
            ['Keanggotaan Asosiasi APKLINDO', 'TA/10239/KRW/VIII/2021', false],
            ['Nomor Induk Berusaha (NIB)', '2008240017517 — Terverifikasi Berusaha Resmi', true],
        ];
        foreach ($legalities as $i => [$label, $value, $full]) {
            Legality::create(['label' => $label, 'value' => $value, 'is_full_width' => $full, 'sort' => $i + 1]);
        }

        $values = [
            ['R', 'Responsible', 'Menjalankan dan menyelesaikan pekerjaan dengan baik karena pekerjaan adalah bagian dari amanah mulia.'],
            ['O', 'Optimistic', 'Meyakini selalu ada kebaikan dan kemajuan dalam setiap pekerjaan yang dikerjakan secara tulus dan benar.'],
            ['Y', 'Yielded', 'Menghargai waktu dan tenaga demi hasil yang produktif serta memberi kontribusi positif berkelanjutan.'],
            ['A', 'Active', 'Antusias, penuh inisiatif, selalu berpikir konstruktif, serta menciptakan suasana kerja yang harmonis.'],
            ['L', 'Leading', 'Senantiasa menjadi yang terdepan dalam mutu pelayanan dan konsistensi kepuasan mitra.'],
        ];
        foreach ($values as $i => [$letter, $title, $desc]) {
            CompanyValue::create(['letter' => $letter, 'title' => $title, 'description' => $desc, 'sort' => $i + 1]);
        }

        $missions = [
            'Mengambil bagian pembangunan dan menghasilkan SDM yang berkualitas unggul.',
            'Menjadikan perusahaan profesional, kompeten, dan kredibel di seluruh Indonesia.',
            'Mampu berdaya saing tinggi di pasar regional maupun global.',
            'Memiliki jaringan kantor representatif di kota-kota strategis Indonesia.',
            'Meningkatkan standar layanan berkesinambungan berbasis Customer Satisfaction.',
        ];
        foreach ($missions as $i => $text) {
            MissionItem::create(['text' => $text, 'sort' => $i + 1]);
        }

        $faqs = [
            ['Layanan apa saja yang disediakan oleh PT. MJA?', 'Kami menyediakan Cleaning Service, Security Service, Parking Management, Housekeeping, Gardener Service, General Supplier, serta Business Process Outsourcing (BPO) menyeluruh.'],
            ['Wilayah operasional mana saja yang dilayani?', 'Kantor operasional utama kami berada di Karawang dan Purwakarta, dengan kesiapan penempatan tenaga kerja ke seluruh wilayah Jawa Barat, Jabodetabek, dan perwakilan kota besar di Indonesia.'],
            ['Bagaimana skema kerja sama yang ditawarkan?', 'Kerja sama fleksibel: tersedia sistem kontrak jangka panjang (tahunan) maupun proyek khusus (event/short-term), lengkap dengan jaminan penggantian personel jika berhalangan.'],
            ['Apakah tenaga kerja sudah melalui pelatihan sebelum ditempatkan?', 'Pasti. Setiap personel wajib lulus modul pelatihan ASK (Attitude, Skills, Knowledge), pembekalan K3 dasar, dan penerapan kedisiplinan 5R.'],
            ['Bagaimana prosedur survei lokasi dan pengajuan proposal?', 'Anda dapat menghubungi tim kami melalui WhatsApp di 0812 8118 4882 atau form chat di pojok kanan layar. Tim teknis kami akan melakukan survei kebutuhan fasilitas Anda secara gratis.'],
        ];
        foreach ($faqs as $i => [$q, $a]) {
            Faq::create(['question' => $q, 'answer' => $a, 'sort' => $i + 1]);
        }

        $testimonials = [
            ['Tenaga kebersihan dan keamanan yang ditempatkan sangat disiplin. Komunikasi dengan manajemen supervisor selalu cepat dan solutif.', 'Manajer Operasional', 'Mitra Gedung Perkantoran', 'MO', 5],
            ['Sangat terbantu dengan skema BPO dari MJA. Kami bisa fokus penuh pada target produksi pabrik tanpa terbebani teknis rekrutmen pekerja penunjang.', 'Kepala Bagian GA', 'Klien Sektor Industri', 'GA', 5],
            ['Hasil kebersihan area publik dan kamar hotel konsisten rapi. Evaluasi bulanan selalu transparan dengan laporan kerja yang tertib.', 'Hospitality Manager', 'Klien Komersial & Hotel', 'HM', 5],
        ];
        foreach ($testimonials as $i => [$quote, $name, $role, $initials, $rating]) {
            Testimonial::create([
                'quote' => $quote, 'name' => $name, 'role' => $role,
                'initials' => $initials, 'rating' => $rating, 'sort' => $i + 1,
            ]);
        }

        $contacts = [
            ['Head Office', 'Kp. Ciselang RT/RW. 002/004, Desa Karangjaya, Kec. Tirtamulya, Kab. Karawang - Jawa Barat', null, false],
            ['Nomor Telepon / WhatsApp', '0812 8118 4882', 'tel:+6281281184882', true],
            ['Alamat Email Resmi', 'magajijayaabadi01@gmail.com', 'mailto:magajijayaabadi01@gmail.com', true],
            ['Branch Office Purwakarta', 'Perumahan Bumi Jaya Indah (BJI) Blok AV No. 23, Desa Munjuljaya, Kec. Purwakarta, Kab. Purwakarta - Jawa Barat', null, false],
            ['Telepon Kantor Cabang', '0877 7864 6710', 'tel:+6287778646710', true],
            ['Jam Operasional', 'Senin - Sabtu: 08.00 - 17.00 WIB (Layanan Siaga 24 Jam)', null, false],
        ];
        foreach ($contacts as $i => [$label, $value, $href, $isLink]) {
            ContactLine::create([
                'label' => $label, 'value' => $value, 'href' => $href,
                'is_link' => $isLink, 'sort' => $i + 1,
            ]);
        }

        $footerNav = [
            ['Tentang Kami', '#tentang'],
            ['Layanan Kami', '#layanan'],
            ['Industri', '#industri'],
            ['Pendekatan Kami', '#pendekatan'],
            ['Wawasan', '#wawasan'],
            ['Legalitas & Sertifikasi', '#legalitas'],
            ['Mitra & Customer', '#customer'],
            ['Dokumentasi', '#gallery'],
        ];
        foreach ($footerNav as $i => [$label, $href]) {
            FooterLink::create(['area' => 'nav', 'label' => $label, 'href' => $href, 'sort' => $i + 1]);
        }
        $footerServices = [
            'MJA Clean',
            'MJA GreenScape',
            'MJA Ecoshield Pest Control',
            'MJA Shield Security',
            'MJA Parking',
            'MJA Prime Source Indonesia',
            'MJA Cool Breezer',
            'Magali Hydro Water Jet',
        ];
        foreach ($footerServices as $i => $label) {
            FooterLink::create(['area' => 'services', 'label' => $label, 'href' => '#layanan', 'sort' => $i + 1]);
        }
    }

    public function settings(): array
    {
        return [
            'brand.name' => 'PT. MAGALI JAYA ABADI',
            'brand.tagline' => 'FACILITY CARE • CLEAN SPACE HEALTHY LIFE',
            'brand.logo' => 'media/img01.webp',
            'brand.favicon' => 'media/favicon.png',
            'meta.title' => 'PT. Magali Jaya Abadi: Layanan Fasilitas Terintegrasi',
            'meta.description' => 'PT. Magali Jaya Abadi menyediakan layanan fasilitas terintegrasi melalui solusi Soft Services, Support Services, dan Hard Services yang mendukung produktivitas bisnis serta menciptakan pengalaman kerja yang lebih baik.',
            'meta.theme_color' => '#071527',
            'contact.whatsapp_number' => '6281281184882',
            'contact.whatsapp_display' => '0812 8118 4882',
            'contact.email' => 'magajijayaabadi01@gmail.com',
            'contact.phone_head_display' => '0812 8118 4882',
            'contact.phone_head_href' => 'tel:+6281281184882',
            'contact.phone_branch_display' => '0877 7864 6710',
            'contact.phone_branch_href' => 'tel:+6287778646710',
            'contact.location' => 'Karawang & Purwakarta, Jawa Barat',

            'about.eyebrow' => 'Tentang Kami',
            'about.title_html' => 'Partner operasional dengan <span class="hl">Trusted Expertise</span>',
            'about.paragraph_1' => 'PT. Magali Jaya Abadi (MJA) adalah perusahaan penyedia layanan fasilitas terintegrasi yang menyediakan tenaga kerja kompeten di bidangnya sejak tahun 2018.',
            'about.paragraph_2' => 'Kami bergerak di bidang Soft Services, Support Services, dan Hard Services — meliputi kebersihan, lanskap, pengendalian hama, keamanan, parkir, pengadaan tenaga kerja, pendingin ruangan, hingga perawatan bangunan — serta dikelola oleh tim berpengalaman profesional. Kami sadar bahwa kenyamanan, keamanan, dan kebersihan merupakan fondasi utama agar bisnis mitra terus berkembang tanpa kendala teknis.',
            'about.experience_value' => '2018',
            'about.experience_label' => 'Berdiri Sejak',
            'about.main_image' => 'media/img03.webp',
            'about.mini_image' => 'media/img05.webp',
            'about.vision_title' => 'Our Vision',
            'about.vision' => 'Memberikan pelayanan berkualitas dan bertanggung jawab serta selalu mengutamakan kepuasan pelanggan.',
            'about.mission_title' => 'Our Mission',
            'about.mission' => 'Menjadi perusahaan profesional, kompeten, kredibel, dan berdaya saing global dengan standar mutu berkesinambungan.',
            'about.cta_label' => 'Eksplor Layanan Kami',
            'about.cta_href' => '#layanan',

            'strategic.eyebrow' => 'Strategic Direction',
            'strategic.title' => 'Fondasi nilai dan arah pertumbuhan MJA',
            'strategic.lead' => 'Arahkan kursor pada kartu visi dan misi untuk melihat komitmen mutu layanan kami secara mendalam.',
            'strategic.vision_title' => 'Visi Perusahaan',
            'strategic.vision' => 'Memberikan pelayanan berkualitas dan bertanggung jawab serta selalu mengutamakan kepuasan pelanggan melalui konsistensi mutu tenaga kerja dan penerapan SOP berstandar industri.',
            'strategic.mission_title' => 'Misi Perusahaan',
            'strategic.values_eyebrow' => 'Our Core Values',
            'strategic.values_title' => 'Budaya Kerja ROYAL',
            'strategic.values_lead' => 'Nilai luhur yang ditanamkan kepada seluruh jajaran manajemen dan personel lapangan.',

            'solutions.eyebrow' => 'Solusi Kami',
            'solutions.title' => 'Layanan dan industri yang dibangun berdasarkan kebutuhan pelanggan',
            'solutions.lead' => 'Jelajahi berbagai layanan kami dan lihat bagaimana kami menyesuaikannya dengan kebutuhan spesifik industri dan lingkungan yang berbeda.',
            'solutions.services_title' => 'Layanan yang mendukung karyawan dan operasional Anda',
            'solutions.services_text' => 'Dengan pengalaman melayani perusahaan sejak 2018, PT. Magali Jaya Abadi membantu organisasi menciptakan tempat kerja yang berjalan lancar setiap hari. Personel terlatih kami mendukung perusahaan di berbagai industri dengan layanan yang meningkatkan produktivitas, konsistensi, dan kenyamanan lingkungan kerja.',
            'solutions.services_cta_label' => 'Jelajahi layanan kami',
            'solutions.services_cta_href' => '#layanan',
            'solutions.services_image' => 'media/img24.webp',
            'solutions.industries_title' => 'Mendorong kinerja di seluruh industri yang kompleks',
            'solutions.industries_text' => 'Kami bekerja di berbagai industri, memberikan layanan yang membantu organisasi beroperasi dengan andal, mengelola risiko, dan memelihara lingkungan yang menjadi tempat bergantungnya karyawan dan operasional mereka setiap hari.',
            'solutions.industries_cta_label' => 'Jelajahi industri kami',
            'solutions.industries_cta_href' => '#industri',
            'solutions.industries_image' => 'media/img03.webp',

            'industry.eyebrow' => 'Industri',
            'industry.title' => 'Mendorong kinerja di seluruh industri yang kompleks',
            'industry.lead' => 'Setiap industri beroperasi dengan kebutuhan yang berbeda. Kami bekerja bersama organisasi di berbagai sektor untuk menghadirkan lingkungan yang mendukung operasi yang andal dan kinerja jangka panjang.',

            'impact.eyebrow' => 'Dampak Kami',
            'impact.title' => 'MJA mendukung operasional bisnis setiap hari',
            'impact.lead' => 'Angka yang menggambarkan komitmen PT. Magali Jaya Abadi dalam menghadirkan layanan fasilitas yang konsisten sejak 2018.',

            'approach.eyebrow' => 'Pendekatan Kami',
            'approach.title' => 'Menciptakan nilai bagi perusahaan Anda',
            'approach.lead' => 'Baik perkantoran yang mendukung produktivitas, rumah sakit yang merawat pasien, kawasan industri yang menjaga produksi, maupun pusat perbelanjaan yang menyambut pengunjung, kami hadir untuk membantu bisnis Anda mencapai potensinya. Izinkan kami menghubungkan orang-orang dan tempat Anda dengan menyediakan orang-orang yang peduli, standar yang tinggi, dan solusi yang cerdas.',
            'approach.cta_label' => 'Pelajari lebih lanjut',
            'approach.cta_href' => '#tentang',

            'insight.eyebrow' => 'Wawasan',
            'insight.title' => 'Kisah nyata, dampak nyata',
            'insight.lead' => 'Cerita dari orang-orang dan mitra yang menjadi bagian dari perjalanan PT. Magali Jaya Abadi.',

            'services.eyebrow' => 'Layanan Kami',
            'services.title' => 'Layanan yang mendukung karyawan dan operasional Anda',
            'services.lead' => 'Dengan pengalaman melayani perusahaan sejak 2018, personel MJA berspesialisasi dalam menciptakan tempat yang bersih, aman, dan nyaman sehingga Anda dapat fokus pada bisnis inti. Klik salah satu layanan untuk melihat rincian ruang lingkup, manfaat operasional, dan cakupan sektor.',
            'services.cta_label' => 'Ajukan Penawaran Layanan',

            'legal.eyebrow' => 'Keunggulan Kami',
            'legal.title' => 'Legalitas & Sertifikasi',
            'legal.lead' => 'PT. Magali Jaya Abadi beroperasi dengan izin usaha resmi, legalitas hukum lengkap, dan keanggotaan asosiasi sesuai perundang-undangan Republik Indonesia.',

            'customer.eyebrow' => 'Mitra & Customer',
            'customer.title' => 'Mitra dan customer terpercaya',
            'customer.lead' => 'Dukungan kepercayaan dari berbagai institusi pendidikan, fasilitas kesehatan, instansi pemerintah, hingga industri komersial.',

            'gallery.eyebrow' => 'Dokumentasi',
            'gallery.title' => 'Dokumentasi kegiatan operasional',
            'gallery.lead' => 'Aktivitas riil pelatihan, penempatan tenaga kebersihan, satpam, perawatan lanskap, dan logistik PT. Magali Jaya Abadi.',

            'faq.eyebrow' => 'FAQ',
            'faq.title' => 'Pertanyaan yang sering diajukan',
            'faq.lead' => 'Informasi praktis mengenai skema kemitraan, cakupan area, dan sistem kerja sama MJA.',

            'testimonial.eyebrow' => 'Testimoni',
            'testimonial.title' => 'Kepercayaan dari mitra kami',
            'testimonial.lead' => 'Kepuasan dan kenyamanan mitra kerja adalah tolok ukur kesuksesan PT. Magali Jaya Abadi.',

            'cta.title_html' => 'Mari ciptakan tempat kerja yang sesuai untuk <span class="hl">Anda</span>',
            'cta.text' => 'Bermitra dengan PT. Magali Jaya Abadi untuk merancang solusi yang sesuai dengan kebutuhan bisnis Anda dan memberdayakan karyawan Anda.',
            'cta.phone_label' => 'Kontak Kami',
            'cta.phone_href' => '#kontak',
            'cta.email_label' => 'Kirim Email Proposal',
            'cta.email_href' => 'mailto:magajijayaabadi01@gmail.com',

            'contact_section.eyebrow' => 'Hubungi Kami',
            'contact_section.title' => 'Siap bermitra dengan Anda',
            'contact_section.lead' => 'Kunjungi kantor kami atau hubungi perwakilan layanan untuk konsultasi dan jadwal survei lapangan.',
            'contact_section.company_name' => 'PT. MAGALI JAYA ABADI',
            'contact_section.map_embed' => 'https://www.google.com/maps?q=Kp.%20Ciselang%20RT%2FRW%20002%2F004%2C%20Desa%20Karangjaya%2C%20Kec.%20Tirtamulya%2C%20Kab.%20Karawang%2C%20Jawa%20Barat&output=embed',

            'footer.description' => 'Penyedia layanan fasilitas terintegrasi — Soft Services, Support Services, dan Hard Services — untuk operasional bisnis yang bersih, aman, dan efisien.',
            'footer.copyright' => '© 2026 PT. Magali Jaya Abadi. Hak cipta dilindungi.',
            'footer.tagline' => 'FACILITY CARE • Clean Space Healthy Life',
        ];
    }

    public function services(): array
    {
        return [
            [
                'slug' => 'mja-clean', 'icon' => 'i-clean', 'tag_label' => 'Kebersihan & Housekeeping',
                'category' => 'Soft Services',
                'title' => 'MJA Clean',
                'summary' => 'Layanan kebersihan menyeluruh untuk Housekeeping, Office, dan Cleaning dengan peralatan modern, chemical ramah lingkungan, dan standar kerja 5R.',
                'description' => 'MJA Clean menangani kebersihan area indoor maupun outdoor untuk perkantoran, rumah sakit, pabrik, hotel, hingga fasilitas publik. Layanan mencakup Housekeeping, Office Cleaning, Daily Cleaning, Periodic Deep Cleaning, dan sanitasi area kerja. Setiap petugas dibekali teknik pembersihan modern serta menerapkan budaya kerja 5R (Ringkas, Rapih, Resik, Rawat, Rajin) agar area fasilitas selalu bersih, higienis, dan nyaman.',
                'image_path' => 'media/img24.webp',
                'chips' => ['Housekeeping', 'Office', 'Cleaning', '+ Info Lengkap'],
                'benefits' => [
                    'Tenaga kerja tersertifikasi dengan pembekalan ASK (Attitude, Skills, Knowledge).',
                    'Peralatan modern lengkap (Floor Polisher, Auto Scrubber, Vacuum Cleaner Wet & Dry).',
                    'Penggunaan bahan kimia pembersih (chemical) ramah lingkungan bersertifikat MSDS.',
                    'Penanganan Housekeeping, Office, dan Cleaning untuk area indoor maupun outdoor.',
                    'Supervisi dan checklist mutu kebersihan harian yang terdokumentasi rapi.',
                ],
                'sectors' => ['Perkantoran Korporat', 'Pabrik Manufaktur', 'Rumah Sakit & Farmasi', 'Universitas & Sekolah', 'Hotel & Hospitality', 'Pusat Retail & Supermarket'],
                'is_featured' => false,
            ],
            [
                'slug' => 'mja-greenscape', 'icon' => 'i-leaf', 'tag_label' => 'Lanskap & Ruang Hijau',
                'category' => 'Soft Services',
                'title' => 'MJA GreenScape',
                'summary' => 'Perawatan estetika ruang hijau, pemeliharaan tanaman berkala, pemupukan, pemangkasan rapi, serta tata lanskap untuk lingkungan kerja yang nyaman.',
                'description' => 'MJA GreenScape melayani perawatan dan penataan lanskap ruang hijau agar selalu asri, tertib, dan menyejukkan. Lingkungan kerja yang hijau dan terawat terbukti meningkatkan kenyamanan visual dan produktivitas karyawan.',
                'image_path' => 'media/img42.webp',
                'chips' => ['Perawatan Rutin', 'Pemilihan Tanaman', 'Desain Lanskap', '+ Info Lengkap'],
                'benefits' => [
                    'Perawatan rutin: penyiraman teratur, pemupukan organik, pemangkasan dahan dan rumput.',
                    'Pencegahan dan pengendalian hama penyakit tanaman secara berkala.',
                    'Konsultasi penataan taman, pemilihan jenis flora hemat perawatan, dan revitalisasi lanskap.',
                    'Peralatan pemotong rumput dan perawatan kebun yang lengkap dan aman.',
                ],
                'sectors' => ['Halaman Pabrik', 'Taman Gedung Perkantoran', 'Lanskap Kampus', 'Taman Fasilitas Medis', 'Hotel & Resort'],
                'is_featured' => false,
            ],
            [
                'slug' => 'mja-ecoshield', 'icon' => 'i-pest', 'tag_label' => 'Pengendalian Hama',
                'category' => 'Soft Services',
                'title' => 'MJA Ecoshield Pest Control',
                'summary' => 'Layanan pengendalian hama terpadu yang aman dan ramah lingkungan untuk menjaga kebersihan, kesehatan, dan kenyamanan fasilitas.',
                'description' => 'MJA Ecoshield Pest Control menghadirkan solusi pengendalian hama terpadu (Integrated Pest Management) untuk gedung perkantoran, rumah sakit, hotel, pabrik, restoran, hingga fasilitas publik. Penanganan dilakukan secara terjadwal oleh petugas terlatih menggunakan bahan pengendali yang aman, disertai monitoring dan laporan berkala.',
                'image_path' => 'media/img06.webp',
                'chips' => ['Rumah & Gedung', 'Industri', 'Chemical Aman', '+ Info Lengkap'],
                'benefits' => [
                    'Pengendalian hama terjadwal (tikus, kecoa, lalat, nyamuk, semut, dan hama lainnya).',
                    'Penggunaan bahan pengendali yang terdaftar dan aman bagi lingkungan kerja.',
                    'Monitoring titik rawan hama beserta laporan hasil inspeksi berkala.',
                    'Petugas terlatih dengan APD lengkap dan penerapan prosedur K3.',
                ],
                'sectors' => ['Perkantoran', 'Rumah Sakit & Klinik', 'Hotel & Restoran', 'Pabrik & Pergudangan', 'Pusat Perbelanjaan & Retail'],
                'is_featured' => false,
            ],
            [
                'slug' => 'mja-shield-security', 'icon' => 'i-shield', 'tag_label' => 'Keamanan & Ketertiban',
                'category' => 'Support Services',
                'title' => 'MJA Shield Security',
                'summary' => 'Penyediaan satuan pengamanan bersertifikat dengan kedisiplinan prima, tanggap darurat, dan pengawasan protokol keamanan terintegrasi.',
                'description' => 'MJA Shield Security menyediakan satuan pengamanan bersertifikat resmi Gada Pratama/Madya di bawah binaan instruktur profesional. Siaga 24 jam melindungi aset, karyawan, tamu, serta menjaga kelancaran operasional area kerja dari berbagai potensi ancaman.',
                'image_path' => 'media/img07.webp',
                'chips' => ['Office Building', 'Kawasan Industri', 'Sertifikat Resmi', '+ Info Lengkap'],
                'benefits' => [
                    'Disiplin tinggi, berbadan sehat, serta pembawaan humanis dan tegas.',
                    'Sistem patroli rutin terjadwal dengan pelaporan mutasi buku dan digital.',
                    'Kesiapan tanggap darurat (K3, pemadaman api dini, evakuasi, pertolongan pertama).',
                    'Pengawasan ketat pos akses, pemeriksaan kendaraan masuk/keluar, dan monitoring CCTV.',
                ],
                'sectors' => ['Kawasan Industri & Pergudangan', 'Gedung Perkantoran', 'Pusat Perbelanjaan / Retail', 'Kampus & Sekolah', 'Perumahan / Residensial'],
                'is_featured' => false,
            ],
            [
                'slug' => 'mja-parking', 'icon' => 'i-car', 'tag_label' => 'Manajemen Parkir',
                'category' => 'Support Services',
                'title' => 'MJA Parking',
                'summary' => 'Pengelolaan sirkulasi dan area perparkiran tertib, nyaman, aman, dengan petugas ramah serta sistem pengawasan kendaraan yang disiplin.',
                'description' => 'MJA Parking mengelola sirkulasi, penataan tata letak, dan pengawasan area parkir kendaraan bermotor secara tertib, aman, dan efisien demi kenyamanan pengunjung fasilitas Anda.',
                'image_path' => 'media/img56.webp',
                'chips' => ['Gedung Perkantoran', 'Rumah Sakit', 'Pusat Retail', '+ Info Lengkap'],
                'benefits' => [
                    'Pengaturan arus keluar-masuk kendaraan untuk mencegah kemacetan di pintu gerbang.',
                    'Petugas parkir ramah, komunikatif, dan tanggap membantu mengarahkan kendaraan.',
                    'Pencatatan karcis dan sistem pengawasan kendaraan yang disiplin.',
                    'Penataan tata letak ruang parkir yang optimal untuk kapasitas maksimal.',
                ],
                'sectors' => ['Gedung Komersial', 'Rumah Sakit', 'Pusat Perbelanjaan', 'Kampus', 'Pabrik & Kantor'],
                'is_featured' => false,
            ],
            [
                'slug' => 'mja-prime-source-indonesia', 'icon' => 'i-users', 'tag_label' => 'Tenaga Kerja & Pengadaan',
                'category' => 'Support Services',
                'title' => 'MJA Prime Source Indonesia',
                'summary' => 'Solusi penyediaan tenaga kerja siap pakai, pemborongan pekerjaan penunjang (outsourcing), dan pengadaan kebutuhan operasional perusahaan.',
                'description' => 'MJA Prime Source Indonesia menghadirkan solusi pengalihan pekerjaan penunjang operasional secara komprehensif. Perusahaan mitra dapat berkonsentrasi penuh pada bisnis inti, sementara rekrutmen, administrasi, legalitas, payroll, dan pengelolaan pekerja ditangani tim profesional kami. Layanan juga mencakup pengadaan barang dan perlengkapan operasional dengan jaminan kualitas dan ketepatan jadwal.',
                'image_path' => 'media/img04.webp',
                'chips' => ['Outsourcing', 'General Supplier', 'Mitigasi Risiko', '+ Info Lengkap'],
                'benefits' => [
                    'Penghematan biaya operasional, rekrutmen, dan overhead HR hingga 30%.',
                    'Mitigasi risiko ketenagakerjaan, kepatuhan regulasi, dan jaminan payroll tepat waktu.',
                    'Jaminan penggantian tenaga kerja maksimal 24 jam bila berhalangan.',
                    'Pengadaan barang operasional, chemical cleaning, APD K3, dan ATK kantor dengan harga kompetitif.',
                    'Evaluasi Key Performance Indicator (KPI) dan pengawasan operasional berkala.',
                ],
                'sectors' => ['Pabrik & Kawasan Industri', 'Gedung Perkantoran', 'Rumah Sakit & Klinik', 'Hotel & Hospitality', 'Pusat Perbelanjaan / Mall', 'Instansi Pemerintah'],
                'is_featured' => false,
            ],
            [
                'slug' => 'mja-cool-breezer', 'icon' => 'i-snow', 'tag_label' => 'Pendingin & Teknisi AC',
                'category' => 'Hard Services',
                'title' => 'MJA Cool Breezer',
                'summary' => 'Layanan perawatan, perbaikan, dan instalasi sistem pendingin ruangan (AC) untuk menjaga suhu kerja tetap nyaman dan operasional berjalan lancar.',
                'description' => 'MJA Cool Breezer menangani perawatan berkala, perbaikan, dan instalasi unit AC split maupun central untuk perkantoran, pabrik, rumah sakit, hotel, dan fasilitas komersial. Didukung teknisi berpengalaman dan prosedur kerja K3 untuk menjaga performa pendingin tetap optimal.',
                'image_path' => 'media/img05.webp',
                'chips' => ['Perawatan AC', 'Perbaikan', 'Instalasi', '+ Info Lengkap'],
                'benefits' => [
                    'Perawatan berkala (cleaning filter, pengecekan refrigeran, dan uji performa unit).',
                    'Perbaikan troubleshooting unit AC split maupun central oleh teknisi terlatih.',
                    'Instalasi dan penataan unit pendingin sesuai kebutuhan ruang.',
                    'Penerapan prosedur K3 dan penggunaan APD selama pekerjaan.',
                ],
                'sectors' => ['Perkantoran', 'Pabrik & Kawasan Industri', 'Rumah Sakit & Klinik', 'Hotel & Hospitality', 'Pusat Perbelanjaan'],
                'is_featured' => false,
            ],
            [
                'slug' => 'magali-hydro-water-jet', 'icon' => 'i-droplet', 'tag_label' => 'Cleaning & Perawatan Bangunan',
                'category' => 'Hard Services',
                'title' => 'Magali Hydro Water Jet',
                'summary' => 'Layanan pembersihan dan perawatan bangunan berbasis hydro water jet: Plumbing, Pengecatan, General Cleaning, Deep Cleaning, Facade Cleaning, hingga Waterproofing.',
                'description' => 'Magali Hydro Water Jet menangani pekerjaan pembersihan dan perawatan fisik bangunan dengan metode water jet bertekanan serta pekerjaan teknis terkait — mulai dari Plumbing, Pengecatan, General Cleaning, Deep Cleaning, Facade Cleaning (Roof, Access), Paving Block, Batu Alam, Barrier Tol, Kolam Renang, hingga Waterproofing.',
                'image_path' => 'media/img25.webp',
                'chips' => ['Plumbing', 'Pengecatan', 'Facade Cleaning', 'Waterproofing', '+ Info Lengkap'],
                'benefits' => [
                    'Plumbing — perbaikan dan perawatan instalasi perpipaan.',
                    'Pengecatan — pengecatan ulang area interior maupun eksterior bangunan.',
                    'General Cleaning & Deep Cleaning — pembersihan menyeluruh area bangunan.',
                    'Facade Cleaning (Roof, Access) — pembersihan fasad, atap, dan area akses bangunan.',
                    'Paving Block & Batu Alam — pembersihan dan perawatan material lantai eksterior.',
                    'Barrier Tol — pembersihan barrier dan area jalan tol.',
                    'Kolam Renang — pembersihan dan perawatan kolam renang.',
                    'Waterproofing — pelapisan anti bocor untuk melindungi struktur bangunan.',
                ],
                'sectors' => ['Perkantoran', 'Pabrik & Kawasan Industri', 'Rumah Sakit & Klinik', 'Hotel & Hospitality', 'Pusat Perbelanjaan'],
                'is_featured' => false,
            ],
        ];
    }
}
