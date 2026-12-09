<?php

namespace Database\Seeders;

use App\Models\Content;
use Illuminate\Database\Seeder;

class LegalContentSeeder extends Seeder
{
    public function run(): void
    {
        foreach (self::defaults() as $item) {
            Content::updateOrCreate(
                [
                    'kind' => 'page',
                    'slug' => $item['slug'],
                    'locale' => $item['locale'],
                ],
                [
                    'title' => $item['title'],
                    'excerpt' => $item['excerpt'],
                    'body' => $item['body'],
                    'status' => 'published',
                    'approved' => true,
                    'sort_order' => $item['sort_order'],
                ],
            );
        }
    }

    /**
     * @return list<array{slug: string, locale: string, title: string, excerpt: string, body: string, sort_order: int}>
     */
    public static function defaults(): array
    {
        return [
            [
                'slug' => 'kebijakan-privasi',
                'locale' => 'id',
                'title' => 'Kebijakan Privasi',
                'excerpt' => 'Ketentuan mengenai pengumpulan, penggunaan, penyimpanan, dan pelindungan data pribadi pengunjung website TARAMEDIC.',
                'sort_order' => 101,
                'body' => <<<'MD'
## 01. Ruang Lingkup Kebijakan
Kebijakan Privasi ini menjelaskan bagaimana PT Padat Karya Teknologi (TARAMEDIC) mengumpulkan, menggunakan, menyimpan, dan melindungi informasi pribadi yang Anda berikan melalui website resmi TARAMEDIC.

## 02. Informasi yang Dikumpulkan
Kami dapat mengumpulkan informasi yang Anda isi secara sukarela pada formulir konsultasi maupun formulir permintaan demonstrasi, antara lain:
- Nama lengkap, jabatan, alamat email, dan nomor WhatsApp.
- Nama fasilitas pelayanan kesehatan, jenis fasilitas, alamat, serta informasi kebutuhan operasional.
- Data kunjungan halaman website untuk keperluan analitik dan peningkatan kualitas layanan.

## 03. Penggunaan Informasi
Informasi yang terkumpul digunakan untuk:
- Meninjau permintaan konsultasi dan menjadwalkan sesi demonstrasi produk TARAMEDIC.
- Menghubungi penanggung jawab fasilitas melalui WhatsApp atau email sesuai informasi yang diberikan.
- Menyusun pendekatan implementasi yang relevan dengan kebutuhan fasilitas kesehatan Anda.

## 04. Penyimpanan dan Keamanan Data
Kami menerapkan langkah pengamanan teknis dan administratif yang wajar untuk menjaga kerahasiaan data dari akses yang tidak sah, perubahan, atau pengungkapan yang tidak semestinya.

## 05. Hak Pengguna dan Kontak
Anda berhak meminta pembaruan atau penghapusan informasi pribadi yang pernah dikirimkan melalui website ini dengan menghubungi kami di info@taramedic.id.
MD,
            ],
            [
                'slug' => 'kebijakan-privasi',
                'locale' => 'en',
                'title' => 'Privacy Policy',
                'excerpt' => 'How TARAMEDIC collects, uses, stores, and protects personal data submitted by visitors to this website.',
                'sort_order' => 101,
                'body' => <<<'MD'
## 01. Scope of Policy
This Privacy Policy explains how PT Padat Karya Teknologi (TARAMEDIC) collects, uses, stores, and protects personal information you provide through the official TARAMEDIC website.

## 02. Information We Collect
We may collect information you voluntarily submit through our consultation or demonstration request forms, including:
- Full name, role/position, email address, and WhatsApp number.
- Healthcare facility name, facility type, address, and operational requirement details.
- Basic page visit records for service analytics and website improvement.

## 03. How We Use Information
Collected information is used to:
- Review consultation inquiries and coordinate TARAMEDIC product demonstrations.
- Contact the designated representative via WhatsApp or email as provided.
- Prepare implementation discussions tailored to your healthcare facility's requirements.

## 04. Data Storage and Security
We apply reasonable technical and administrative safeguards to protect submitted information against unauthorized access, alteration, or improper disclosure.

## 05. Your Rights and Contact
You may request updates or deletion of personal data submitted via this website by contacting info@taramedic.id.
MD,
            ],
            [
                'slug' => 'syarat-ketentuan',
                'locale' => 'id',
                'title' => 'Syarat & Ketentuan',
                'excerpt' => 'Ketentuan penggunaan website, informasi produk, layanan, dan fasilitas komunikasi TARAMEDIC.',
                'sort_order' => 102,
                'body' => <<<'MD'
## 01. Penerimaan Ketentuan
Dengan mengakses dan menggunakan website TARAMEDIC, Anda menyetujui untuk mematuhi Syarat & Ketentuan ini serta ketentuan hukum yang berlaku di Republik Indonesia.

## 02. Penggunaan Informasi Website
Seluruh materi informasi, deskripsi modul, alur kerja, dan tampilan simulasi interaktif pada website ini disediakan untuk tujuan pengenalan produk dan informasi umum mengenai solusi TARAMEDIC.

## 03. Permintaan Demo dan Konsultasi
Pengiriman formulir konsultasi atau Request Demo bukan merupakan konfirmasi jadwal otomatis maupun perikatan kontrak. Jadwal demonstrasi dan ruang lingkup kerja sama ditetapkan setelah peninjauan dan konfirmasi bersama tim TARAMEDIC.

## 04. Hak Kekayaan Intelektual
Seluruh merek dagang, logo, teks, desain antarmuka, dan materi visual TARAMEDIC merupakan milik PT Padat Karya Teknologi dan dilindungi oleh peraturan hak kekayaan intelektual yang berlaku.

## 05. Perubahan Ketentuan
PT Padat Karya Teknologi berhak memperbarui Syarat & Ketentuan ini sewaktu-waktu sesuai kebutuhan operasional dan ketentuan hukum yang berlaku.
MD,
            ],
            [
                'slug' => 'syarat-ketentuan',
                'locale' => 'en',
                'title' => 'Terms & Conditions',
                'excerpt' => 'Terms governing the use of the TARAMEDIC website, product information, services, and communication facilities.',
                'sort_order' => 102,
                'body' => <<<'MD'
## 01. Acceptance of Terms
By accessing and using the TARAMEDIC website, you agree to comply with these Terms & Conditions and applicable laws of the Republic of Indonesia.

## 02. Use of Website Information
All informational materials, module descriptions, workflows, and interactive previews on this website are provided for product introduction and general information purposes regarding TARAMEDIC solutions.

## 03. Demo Requests and Consultations
Submitting a consultation or demo request form does not constitute an automatic schedule confirmation or binding agreement. Demonstration schedules and service scopes are confirmed after review and coordination with the TARAMEDIC team.

## 04. Intellectual Property
All trademarks, logos, copy, interface designs, and visual assets of TARAMEDIC are the property of PT Padat Karya Teknologi and are protected under applicable intellectual property laws.

## 05. Amendments
PT Padat Karya Teknologi reserves the right to update these Terms & Conditions at any time in line with operational and regulatory requirements.
MD,
            ],
            [
                'slug' => 'disclaimer',
                'locale' => 'id',
                'title' => 'Disclaimer',
                'excerpt' => 'Penjelasan mengenai ruang lingkup informasi, materi visual, produk, dan batas tanggung jawab pada website TARAMEDIC.',
                'sort_order' => 103,
                'body' => <<<'MD'
## 01. Informasi Umum
Informasi yang ditampilkan pada website TARAMEDIC disusun dengan itikad baik untuk memberikan gambaran mengenai layanan, modul sistem informasi klinik, dan infrastruktur teknologi informasi yang ditawarkan oleh PT Padat Karya Teknologi.

## 02. Tampilan Simulasi dan Materi Visual
Simulasi interaktif, tangkapan layar, serta ilustrasi antarmuka pada website ini menggunakan data contoh (dummy/sanitized) dan ditujukan untuk memperlihatkan alur kerja sistem. Tampilan aktual dapat menyesuaikan konfigurasi dan versi implementasi di masing-masing fasilitas kesehatan.

## 03. Status Kapabilitas dan Pengembangan
Fitur atau kategori solusi tertentu yang ditandai dalam tahap pengembangan maupun memerlukan asesmen teknis belum tentu tersedia secara langsung dan akan dikonfirmasi terlebih dahulu sebelum implementasi.

## 04. Batas Tanggung Jawab
TARAMEDIC adalah sistem pendukung manajemen operasional dan informasi fasilitas kesehatan, bukan pengganti pertimbangan klinis tenaga medis profesional. PT Padat Karya Teknologi tidak bertanggung jawab atas keputusan medis atau kerugian tidak langsung yang timbul dari penggunaan informasi umum pada website ini.
MD,
            ],
            [
                'slug' => 'disclaimer',
                'locale' => 'en',
                'title' => 'Disclaimer',
                'excerpt' => 'The scope and limitations of information, visual materials, products, and responsibility on the TARAMEDIC website.',
                'sort_order' => 103,
                'body' => <<<'MD'
## 01. General Information
The information presented on the TARAMEDIC website is prepared in good faith to provide an overview of clinic management information system modules and IT services offered by PT Padat Karya Teknologi.

## 02. Interactive Previews and Visual Materials
Interactive previews, screenshots, and interface illustrations on this website use sample (sanitized) data to demonstrate system workflows. Actual screens may vary based on configuration and implementation version at each facility.

## 03. Capability Status and Development
Certain features or solution categories marked as under development or requiring technical assessment may not be immediately available and will be confirmed prior to implementation.

## 04. Limitation of Liability
TARAMEDIC is an operational management and healthcare information support system, not a substitute for professional clinical judgment. PT Padat Karya Teknologi is not liable for medical decisions or indirect damages arising from the use of general information on this website.
MD,
            ],
        ];
    }
}
