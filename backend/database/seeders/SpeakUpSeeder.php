<?php

namespace Database\Seeders;

use App\Models\Setting;
use App\Models\SpeakUpSection;
use Illuminate\Database\Seeder;

class SpeakUpSeeder extends Seeder
{
    public function run(): void
    {
        Setting::query()->where('setting_key', 'like', 'speakup.%')->delete();

        foreach (self::settings() as $key => $value) {
            Setting::create([
                'setting_key' => $key,
                'setting_value' => $value,
                'setting_group' => 'speakup',
            ]);
        }

        SpeakUpSection::query()->truncate();

        foreach (self::sections() as $i => $section) {
            SpeakUpSection::create($section + ['sort' => $i + 1, 'is_active' => true]);
        }
    }

    public static function settings(): array
    {
        return [
            'speakup.hero_eyebrow' => 'Tentang Kami',
            'speakup.hero_title' => 'Perilaku Bisnis yang Bertanggung Jawab & Speak Up',
            'speakup.hero_lead' => 'PT. Magali Jaya Abadi berkomitmen pada perilaku bisnis yang beretika dan bertanggung jawab. Komitmen ini tertanam kuat dalam Nilai-Nilai ROYAL kami dan didukung oleh Kode Etik serta kebijakan kepatuhan perusahaan.',
            'speakup.hero_code_label' => 'Kode Etik MJA',
            'speakup.hero_code_href' => '#kode-etik',
            'speakup.report_label' => 'Sampaikan pengaduan',

            'speakup.code_title' => 'Kode Etik MJA',
            'speakup.code_body' => "Pedoman Perilaku PT. Magali Jaya Abadi berlaku untuk seluruh jajaran manajemen, karyawan, dan mitra kerja serta menetapkan prinsip-prinsip utama untuk menjalankan bisnis dengan cara yang etis dan bertanggung jawab sesuai dengan Nilai-Nilai ROYAL.\n\nKode Etik ini memandu perilaku dan tindakan seluruh personel MJA selama bekerja dan dalam setiap hubungan dengan kolega, pelanggan, mitra bisnis, serta pemangku kepentingan lainnya.\n\nUntuk mendukung Pedoman Perilaku dan memastikan tata kelola perusahaan yang baik, MJA menerapkan sejumlah kebijakan dan standar kepatuhan yang dapat diakses melalui tautan berikut:",
            'speakup.code_links' => "Kebijakan Speak Up | #kebijakan\nPanduan & Proses Laporan | #panduan",

            'speakup.policy_title' => 'Kebijakan Speak Up',
            'speakup.policy_body' => "Sejalan dengan Nilai-Nilai ROYAL dan Kode Etik, integritas bisnis PT. Magali Jaya Abadi tidak bisa ditawar. MJA berkomitmen untuk menjalankan bisnis sesuai dengan hukum dan standar etika yang tinggi.\n\nMJA mengadopsi Kebijakan Speak Up dan sistem pelaporan yang memungkinkan karyawan, pelanggan, mitra bisnis, dan pemangku kepentingan lainnya melaporkan kekhawatiran dengan cara yang aman dan rahasia.\n\nJika Anda seorang karyawan, pelanggan, mitra bisnis, atau pemangku kepentingan lain dan meyakini adanya pelanggaran terhadap Pedoman Perilaku, kebijakan perusahaan, atau peraturan perundang-undangan yang berlaku, kami mendorong Anda untuk Speak Up dan melaporkannya. Dengan melaporkan, Anda bertindak dengan semangat Kode Etik dan membantu melindungi bisnis serta reputasi perusahaan.\n\nAnda juga dapat menyampaikan kekhawatiran terlebih dahulu melalui jalur internal yang tersedia, seperti atasan langsung atau manajemen terkait. Jika Anda merasa tidak nyaman menggunakan jalur tersebut, silakan gunakan sistem Speak Up ini.",
            'speakup.policy_highlight_title' => 'Integritas bisnis tidak bisa ditawar',
            'speakup.policy_highlight_text' => 'Semua komunikasi ditangani secara rahasia dan Anda dapat melapor tanpa mencantumkan identitas (anonim). Setiap laporan dengan iktikad baik dilindungi dari pembalasan.',

            'speakup.system_title' => 'Sistem Speak Up',
            'speakup.system_lead' => 'Jika Anda ingin melaporkan kekhawatiran dalam cakupan Kebijakan Speak Up, sampaikan melalui salah satu saluran berikut. Semua komunikasi bersifat anonim dan rahasia kecuali Anda menginstruksikan sebaliknya. Untuk memfasilitasi penyelidikan, Anda dianjurkan mengidentifikasi diri dan menjelaskan kekhawatiran secara rinci.',
            'speakup.online_title' => 'Sistem pelaporan online',
            'speakup.online_body' => 'Sampaikan laporan melalui formulir pengaduan online Speak Up. Formulir tersedia 24/7 untuk karyawan maupun pihak ketiga, dan dapat diisi secara anonim atau rahasia. Saat Anda mengirim laporan, sistem tidak mencatat alamat IP perangkat yang Anda gunakan.',
            'speakup.hotline_title' => 'Hotline yang dikelola oleh staf',
            'speakup.hotline_body' => 'Anda dapat menyampaikan laporan melalui sambungan telepon atau WhatsApp resmi MJA. Petugas akan membantu menjaga kerahasiaan identitas dan isi laporan Anda.',
            'speakup.email_title' => 'E-mail',
            'speakup.email_body' => 'Anda dapat menghubungi tim penanganan Speak Up melalui email resmi perusahaan. Semua pertanyaan akan diperlakukan secara rahasia dan sesuai dengan Kebijakan Speak Up.',
            'speakup.postal_title' => 'Alamat pos',
            'speakup.postal_body' => 'Korespondensi tertulis dapat dikirimkan ke alamat kantor pusat PT. Magali Jaya Abadi dengan perhatian Tim Penanganan Speak Up. Semua pertanyaan akan diperlakukan secara rahasia dan sesuai dengan Kebijakan Speak Up.',
            'speakup.postal_address' => "PT. Magali Jaya Abadi\nKp. Ciselang RT/RW 002/004, Desa Karangjaya\nKec. Tirtamulya, Kab. Karawang, Jawa Barat",

            'speakup.guide_title' => 'Panduan & Proses Speak Up',
            'speakup.guide_lead' => 'Pahami cakupan laporan, proses investigasi, dan perlindungan bagi pelapor dalam sistem Speak Up PT. Magali Jaya Abadi.',

            'speakup.cta_title' => 'Melihat pelanggaran? Mari bertindak dengan integritas.',
            'speakup.cta_text' => 'Sampaikan pengaduan Anda secara aman dan rahasia. Setiap laporan dengan iktikad baik akan ditindaklanjuti dan dilindungi.',
            'speakup.cta_outline_label' => 'Hubungi Kami',
            'speakup.cta_outline_href' => '/#kontak',
        ];
    }

    public static function sections(): array
    {
        return [
            [
                'icon' => 'i-file',
                'title' => 'Apa yang harus dilaporkan dalam sistem Speak Up',
                'body' => "Saluran Speak Up dimaksudkan untuk menyediakan jalur yang aman dan rahasia untuk melaporkan dugaan pelanggaran, kemungkinan pelanggaran peraturan atau kebijakan internal, atau kekhawatiran yang bisa berdampak buruk pada reputasi, operasi, dan kinerja bisnis PT. Magali Jaya Abadi dan yang, karena sifat kekhawatirannya, tidak bisa dilaporkan melalui jalur pelaporan normal.\n\nAnda dapat menentukan apakah kekhawatiran Anda harus dilaporkan melalui sistem Speak Up dengan merujuk pada Kebijakan Speak Up perusahaan.",
            ],
            [
                'icon' => 'i-shield',
                'title' => 'Hal-hal yang tidak boleh dilaporkan dalam sistem Speak Up',
                'body' => "Kekhawatiran yang berkaitan dengan persyaratan kerja Anda atau masalah di tempat kerja setempat seperti konflik dengan kolega dan atasan, sanksi disipliner, pembayaran gaji dan tunjangan yang benar dan tepat waktu berada di luar cakupan Kebijakan Speak Up dan biasanya harus dilaporkan kepada atasan setempat atau tim People & Culture setempat untuk diselesaikan secara lokal.\n\nJika Anda merasa tidak nyaman menyampaikan kekhawatiran melalui jalur pelaporan lokal atau masalah tersebut tidak terselesaikan dengan memuaskan, silakan gunakan sistem Speak Up untuk melaporkannya.",
            ],
            [
                'icon' => 'i-eye',
                'title' => 'Proses investigasi',
                'body' => "Kekhawatiran Anda yang disampaikan melalui sistem Speak Up akan disaring terlebih dahulu untuk melindungi proses dari konflik kepentingan, sebelum diteruskan kepada tim Internal Audit atau badan terkait di PT. Magali Jaya Abadi.\n\nTim Internal Audit akan (i) mencatat dan mengetahui dalam waktu 7 hari semua laporan, (ii) mempertimbangkan keseriusan dan kredibilitas laporan yang diajukan, dan (iii) melanjutkannya dengan menentukan tindakan yang tepat. Beberapa laporan dapat diselesaikan tanpa memerlukan investigasi.\n\nTim Internal Audit dapat berkonsultasi dengan Komite Integritas Bisnis, Komite Audit & Risiko, dan anggota senior manajemen, serta dapat melibatkan auditor eksternal, penyelidik, dan/atau penasihat hukum untuk membantu penyelidikan dan analisis hasilnya. Tindakan perbaikan yang tepat akan diambil jika penyelidikan menunjukkan adanya pelanggaran terhadap kebijakan perusahaan dan/atau peraturan perundang-undangan. Jika dimungkinkan secara hukum dan tergantung pada situasinya, MJA akan memberi tahu Anda tentang tindakan yang dipertimbangkan atau diambil sebagai tindak lanjut dari laporan tersebut.",
            ],
            [
                'icon' => 'i-check',
                'title' => 'Perlindungan — tidak ada pembalasan terhadap pelapor',
                'body' => "Jika Anda melaporkan kekhawatiran kepada PT. Magali Jaya Abadi dengan iktikad baik, kami akan memastikan tidak akan ada tindakan diskriminatif atau pembalasan terhadap Anda sebagai akibat dari laporan Speak Up.\n\nHukum nasional yang berlaku dan memberikan perlindungan lebih baik bagi Anda sebagai hasil dari laporan dan investigasi Speak Up akan melengkapi atau mengesampingkan Kebijakan ini.\n\nPembalasan berarti tindakan atau kelalaian langsung atau tidak langsung yang menyebabkan atau dapat menyebabkan kerugian yang tidak dapat dibenarkan kepada pelapor. Jika Anda yakin telah mengalami pembalasan karena melaporkan atau berpartisipasi dalam investigasi, segera laporkan dugaan pembalasan tersebut kepada tim Internal Audit atau melalui sistem Speak Up. Semua laporan tersebut akan diselidiki secara rahasia.",
            ],
            [
                'icon' => 'i-building',
                'title' => 'Opsi pelaporan alternatif: melapor kepada pihak berwenang',
                'body' => "Jika undang-undang di wilayah Anda mengatur saluran pelaporan eksternal, Anda dapat melaporkan kekhawatiran kepada otoritas setempat yang mengelola saluran tersebut. Saluran pelaporan eksternal dikelola oleh otoritas lokal yang mengizinkan pelaporan serupa dengan pelaporan internal.\n\nUntuk informasi tentang otoritas mana yang mengelola saluran pelaporan eksternal, silakan periksa peraturan atau layanan publik di wilayah Anda. Anda tetap dianjurkan untuk melaporkan kekhawatiran kepada PT. Magali Jaya Abadi terlebih dahulu.",
            ],
            [
                'icon' => 'i-file',
                'title' => 'Data pribadi',
                'body' => 'Pengumpulan, pemrosesan, dan pengungkapan data pribadi apa pun yang dikirimkan melalui sistem Speak Up akan dilakukan sesuai dengan undang-undang perlindungan data yang berlaku, termasuk Undang-Undang Perlindungan Data Pribadi Republik Indonesia.',
            ],
            [
                'icon' => 'i-users',
                'title' => 'Kekhawatiran yang harus dilaporkan melalui sistem Speak Up',
                'body' => "Sifat kekhawatiran dapat mencakup:\n\n- kegiatan yang melanggar hukum, misalnya tindakan kriminal seperti pelanggaran kewajiban kerahasiaan, penyalahgunaan dana, pencurian, penggambaran yang tidak benar, penggelapan, penipuan, dan penyuapan;\n- penipuan keuangan, misalnya manipulasi akuntansi, ketidakpatuhan terhadap prosedur pengendalian internal, penyalahgunaan aset, atau laporan palsu;\n- penyuapan atau korupsi, misalnya konflik kepentingan, penyuapan, sponsor, donasi, hadiah, atau uang pelicin;\n- tindakan serius oleh manajemen senior yang tidak dapat dilaporkan melalui saluran lokal tanpa risiko dampak yang merugikan;\n- pelanggaran hukum persaingan usaha, misalnya penetapan harga, pertukaran informasi sensitif harga, atau kolusi dengan pesaing;\n- bahaya serius terhadap lingkungan, kesehatan, atau keselamatan, termasuk keamanan pangan;\n- kegiatan yang menurut hukum, perjanjian, atau kesepakatan merupakan tindakan yang tidak patut, misalnya praktik diskriminasi, pelecehan seksual, penggunaan pekerja anak, atau pelanggaran hak asasi manusia;\n- pelanggaran di bidang lain sebagaimana diatur peraturan perundang-undangan, misalnya pengadaan publik, pencucian uang dan pendanaan teroris, keamanan dan kepatuhan produk, kesehatan masyarakat, perlindungan data, dan pelanggaran keamanan informasi.",
            ],
        ];
    }
}
