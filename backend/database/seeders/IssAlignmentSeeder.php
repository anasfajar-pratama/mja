<?php

namespace Database\Seeders;

use App\Models\ApproachItem;
use App\Models\FooterLink;
use App\Models\HeroSlide;
use App\Models\ImpactStat;
use App\Models\Industry;
use App\Models\InsightCard;
use App\Models\Service;
use App\Models\Setting;
use Illuminate\Database\Seeder;

class IssAlignmentSeeder extends Seeder
{
    public function run(): void
    {
        $source = new SiteContentSeeder();
        $settings = $source->settings();

        $updatedKeys = [
            'meta.title', 'meta.description',
            'about.eyebrow', 'about.paragraph_1', 'about.paragraph_2',
            'solutions.eyebrow', 'solutions.title', 'solutions.lead',
            'solutions.services_title', 'solutions.services_text',
            'solutions.services_cta_label', 'solutions.services_cta_href', 'solutions.services_image',
            'solutions.industries_title', 'solutions.industries_text',
            'solutions.industries_cta_label', 'solutions.industries_cta_href', 'solutions.industries_image',
            'industry.eyebrow', 'industry.title', 'industry.lead',
            'impact.eyebrow', 'impact.title', 'impact.lead',
            'approach.eyebrow', 'approach.title', 'approach.lead', 'approach.cta_label', 'approach.cta_href',
            'insight.eyebrow', 'insight.title', 'insight.lead',
            'services.eyebrow', 'services.title', 'services.lead',
            'legal.eyebrow', 'legal.title', 'legal.lead',
            'customer.eyebrow', 'gallery.eyebrow', 'testimonial.eyebrow',
            'cta.title_html', 'cta.text', 'cta.phone_label', 'cta.phone_href',
            'contact_section.eyebrow', 'footer.description',
        ];

        foreach ($updatedKeys as $key) {
            Setting::updateOrCreate(
                ['setting_key' => $key],
                ['setting_value' => $settings[$key] ?? null, 'setting_group' => explode('.', $key)[0]],
            );
        }

        $dark = HeroSlide::where('variant', 'dark')->orderBy('sort')->first();
        $darkData = [
            'eyebrow' => 'MJA Facility Services',
            'title_html' => 'Mitra Anda untuk <span class="hl">layanan fasilitas terintegrasi</span>',
            'lead' => 'Sebagai penyedia layanan fasilitas terintegrasi, PT. Magali Jaya Abadi menghadirkan solusi layanan yang komprehensif bagi pelanggan, didukung oleh pengalaman melayani perusahaan di Indonesia sejak 2018.',
            'btn_primary_label' => 'Cari tahu tentang MJA',
            'btn_primary_href' => '#tentang',
            'btn_secondary_label' => 'Jelajahi Layanan',
            'btn_secondary_href' => '#layanan',
            'stats' => [
                ['value' => '2018', 'label' => 'Tahun berdiri'],
                ['value' => '8', 'label' => 'Brand layanan fasilitas'],
                ['value' => 'ASK', 'label' => 'Attitude • Skills • Knowledge'],
                ['value' => '5R', 'label' => 'Ringkas • Rapih • Resik • Rawat • Rajin'],
            ],
            'sort' => 1,
        ];
        if ($dark) {
            $dark->update($darkData);
        } else {
            HeroSlide::create($darkData + [
                'variant' => 'dark',
                'image_path' => 'media/img24.webp',
                'image_mini' => 'media/img07.webp',
                'badge_title' => 'Standar Kerja 5R',
                'badge_text' => 'Disiplin & Kualitas Kerja Teruji',
                'sort' => 1,
            ]);
        }

        $light = HeroSlide::where('variant', 'light')->orderBy('sort')->first();
        if ($light) {
            $light->update([
                'lead' => 'PT. Magali Jaya Abadi menghadirkan solusi facility services terpadu — Soft Services, Support Services, dan Hard Services — agar perusahaan Anda beroperasi tanpa hambatan teknis.',
                'sort' => 2,
            ]);
        }

        if (! HeroSlide::where('variant', 'video')->exists()) {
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
        }

        Service::query()->delete();
        foreach ($source->services() as $i => $s) {
            Service::create($s + ['sort' => $i + 1]);
        }

        Industry::query()->delete();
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

        ImpactStat::query()->delete();
        $impactStats = [
            ['2018', 'Melayani sejak'],
            ['8', 'Layanan fasilitas'],
            ['14+', 'Mitra & customer terpercaya'],
            ['24/7', 'Dukungan operasional siaga'],
        ];
        foreach ($impactStats as $i => [$value, $label]) {
            ImpactStat::create(['value' => $value, 'label' => $label, 'sort' => $i + 1]);
        }

        ApproachItem::query()->delete();
        $approachItems = [
            ['i-users', 'Orang-orang yang peduli', 'Setiap personel MJA adalah bagian dari kami — terlatih, dilengkapi, dan termotivasi dengan standar ASK (Attitude, Skills, Knowledge). Mereka mengabdikan diri untuk keselamatan, produktivitas, dan kenyamanan fasilitas Anda.', 'media/img24.webp'],
            ['i-badge', 'Standar tinggi', 'Kami mengikuti dan menetapkan standar kerja terdepan melalui SOP, budaya 5R, pembekalan K3, serta supervisi dan checklist mutu rutin agar layanan berjalan konsisten dan tanpa gangguan.', 'media/img07.webp'],
            ['i-target', 'Solusi cerdas', 'Kami memahami kebutuhan fasilitas Anda dari atas ke bawah — menghadirkan skema BPO fleksibel, peralatan modern, chemical ramah lingkungan, serta evaluasi KPI berkala untuk hasil yang terukur.', 'media/img04.webp'],
        ];
        foreach ($approachItems as $i => [$icon, $title, $text, $image]) {
            ApproachItem::create(['icon' => $icon, 'title' => $title, 'text' => $text, 'image_path' => $image, 'sort' => $i + 1]);
        }

        InsightCard::query()->delete();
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

        FooterLink::query()->delete();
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
}
