<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Halaman yang section-nya bisa diatur di admin
    |--------------------------------------------------------------------------
    */

    'pages' => [
        'home' => [
            'label' => 'Beranda',
            'description' => 'Urutan dan visibilitas section pada halaman utama (landing page).',
        ],
        'speakup' => [
            'label' => 'Halaman Speak Up',
            'description' => 'Urutan dan visibilitas section pada halaman /speak-up.',
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Daftar section default (urutan awal)
    |--------------------------------------------------------------------------
    | Key harus sama dengan key render section di frontend.
    */

    'sections' => [
        'home' => [
            ['key' => 'hero', 'label' => 'Hero / Banner Utama', 'description' => 'Slider hero utama (varian gelap, terang, dan video).'],
            ['key' => 'solutions', 'label' => 'Solusi Kami', 'description' => 'Kartu Solusi Layanan dan Solusi Industri.'],
            ['key' => 'services', 'label' => 'Layanan', 'description' => 'Daftar layanan beserta modal detail layanan.'],
            ['key' => 'industries', 'label' => 'Industri', 'description' => 'Grid industri yang dilayani.'],
            ['key' => 'impact', 'label' => 'Dampak (Statistik)', 'description' => 'Statistik dampak dan pengalaman perusahaan.'],
            ['key' => 'approach', 'label' => 'Pendekatan Kami', 'description' => 'Kartu pendekatan kerja MJA.'],
            ['key' => 'insights', 'label' => 'Wawasan', 'description' => 'Kartu cerita dan wawasan.'],
            ['key' => 'about', 'label' => 'Tentang Kami', 'description' => 'Profil perusahaan, visi, dan misi.'],
            ['key' => 'strategic', 'label' => 'Strategic (Visi, Misi & Nilai ROYAL)', 'description' => 'Visi, misi, dan nilai budaya ROYAL.'],
            ['key' => 'legalities', 'label' => 'Legalitas & Sertifikasi', 'description' => 'Daftar legalitas dan sertifikasi perusahaan.'],
            ['key' => 'customers', 'label' => 'Customer / Mitra', 'description' => 'Logo mitra dan customer.'],
            ['key' => 'gallery', 'label' => 'Dokumentasi / Galeri', 'description' => 'Galeri foto dengan tab kategori.'],
            ['key' => 'testimonials', 'label' => 'Testimoni', 'description' => 'Testimoni mitra kerja.'],
            ['key' => 'faq', 'label' => 'FAQ', 'description' => 'Pertanyaan yang sering diajukan.'],
            ['key' => 'cta', 'label' => 'CTA Banner', 'description' => 'Banner ajakan menghubungi perusahaan.'],
            ['key' => 'contact', 'label' => 'Kontak & Peta', 'description' => 'Info kontak dan peta lokasi kantor.'],
        ],
        'speakup' => [
            ['key' => 'hero', 'label' => 'Hero Speak Up', 'description' => 'Judul utama, ringkasan komitmen, dan tombol Sampaikan pengaduan.'],
            ['key' => 'code', 'label' => 'Kode Etik MJA', 'description' => 'Penjelasan Kode Etik dan tautan kebijakan.'],
            ['key' => 'policy', 'label' => 'Kebijakan Speak Up', 'description' => 'Penjelasan Kebijakan Speak Up dan highlight komitmen.'],
            ['key' => 'system', 'label' => 'Sistem Speak Up', 'description' => 'Saluran pelaporan: online, hotline, email, dan alamat pos.'],
            ['key' => 'guide', 'label' => 'Panduan & Proses', 'description' => 'Accordion panduan, proses investigasi, dan perlindungan pelapor.'],
            ['key' => 'cta', 'label' => 'CTA Banner', 'description' => 'Ajakan menutup halaman Speak Up.'],
        ],
    ],

];
