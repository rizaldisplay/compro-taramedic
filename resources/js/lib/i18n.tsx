import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Link as RouterLink, useLocation } from "wouter";
import { englishPublicCopy } from "./english-public-copy";

export type Locale = "id" | "en";

const LocaleContext = createContext<Locale>("id");

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}

const idToEnglishPath: Record<string, string> = {
  "/": "/",
  "/solusi": "/solutions",
  "/produk": "/products",
  "/layanan/it-infrastructure": "/services/it-infrastructure",
  "/kustomisasi": "/customization",
  "/implementasi": "/implementation",
  "/harga": "/pricing",
  "/tentang-kami": "/about-us",
  "/artikel": "/insights",
  "/hubungi-kami": "/contact",
  "/request-demo": "/request-demo",
  "/faq": "/faq",
  "/kebijakan-privasi": "/privacy-policy",
  "/syarat-ketentuan": "/terms-and-conditions",
  "/disclaimer": "/disclaimer",
};

const englishToIdPath = Object.fromEntries(
  Object.entries(idToEnglishPath).map(([idPath, enPath]) => [enPath, idPath]),
) as Record<string, string>;

function stripLocale(path: string) {
  return path.replace(/^\/(?:id|en)(?=\/|$)/, "") || "/";
}

function translatePath(path: string, locale: Locale) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const exact = (locale === "en" ? idToEnglishPath : englishToIdPath)[normalized];
  if (exact) return exact;

  const prefixes = locale === "en"
    ? [["/solusi/", "/solutions/"], ["/produk/", "/products/"], ["/artikel/", "/insights/"]]
    : [["/solutions/", "/solusi/"], ["/products/", "/produk/"], ["/insights/", "/artikel/"]];

  for (const [from, to] of prefixes) {
    if (normalized.startsWith(from)) return `${to}${normalized.slice(from.length)}`;
  }
  return normalized;
}

export function localizedHref(href: string, locale: Locale) {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const match = href.match(/^([^?#]*)([?#].*)?$/);
  const pathname = match?.[1] || "/";
  const suffix = match?.[2] || "";
  const translated = translatePath(stripLocale(pathname), locale);
  return `/${locale}${translated === "/" ? "" : translated}${suffix}`;
}

export function pathForLocale(currentPath: string, locale: Locale) {
  return localizedHref(currentPath, locale);
}

type LocalizedLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  replace?: boolean;
  state?: unknown;
  transition?: boolean;
};

export function LocalizedLink({ href, ...props }: LocalizedLinkProps) {
  const locale = useLocale();
  return <RouterLink {...props} href={localizedHref(String(href), locale)} />;
}

const englishCopy: Record<string, string> = {
  "Beranda": "Home",
  "Produk": "Products",
  "Harga": "Pricing",
  "Skema Pengadaan": "Procurement Scheme",
  "Tentang Kami": "About Us",
  "Kontak": "Contact",
  "Solusi": "Solutions",
  "Hubungi Kami": "Contact Us",
  "Request Demo": "Request a Demo",
  "Konsultasikan Kebutuhan Anda": "Discuss Your Requirements",
  "Konsultasi Sekarang": "Book a Consultation",
  "Lihat Semua": "View All",
  "Selengkapnya": "Learn More",
  "Baca Selengkapnya": "Read More",
  "Kembali ke Beranda": "Back to Home",
  "Kembali ke semua solusi": "Back to all solutions",
  "Kembali ke katalog": "Back to catalog",
  "Pertanyaan yang Sering Diajukan": "Frequently Asked Questions",
  "Pertanyaan Umum": "Frequently Asked Questions",
  "Lihat Semua FAQ": "View All FAQs",
  "Artikel Lainnya": "More Articles",
  "Artikel": "Insights",
  "Insight": "Insight",
  "Kirim Pesan": "Send Message",
  "Nama Lengkap": "Full Name",
  "Nama Klinik": "Clinic Name",
  "Jabatan": "Position",
  "Email": "Email",
  "No. WhatsApp": "WhatsApp Number",
  "Jenis Klinik": "Clinic Type",
  "Jumlah Cabang": "Number of Branches",
  "Kebutuhan Utama": "Primary Requirements",
  "Pesan / Pertanyaan": "Message / Question",
  "Informasi privasi": "Privacy information",
  "Klinik Utama": "Advanced Clinic",
  "Klinik Pratama": "Primary Care Clinic",
  "Rumah Sakit": "Hospital",
  "Lainnya": "Other",
  "Pendaftaran & Antrean": "Registration & Queue",
  "Laboratorium": "Laboratory",
  "Radiologi": "Radiology",
  "Farmasi & Kasir": "Pharmacy & Cashier",
  "Persediaan & Pengadaan": "Inventory & Procurement",
  "Laporan Manajemen": "Management Reports",
  "Multi Cabang": "Multiple Branches",
  "Kustomisasi": "Customization",
  "Masukkan nama lengkap": "Enter your full name",
  "Masukkan nama klinik": "Enter your clinic name",
  "Contoh: Manajer Klinik": "Example: Clinic Manager",
  "Masukkan email aktif": "Enter a valid email address",
  "Ceritakan kebutuhan dan pertanyaan Anda di sini...": "Tell us about your requirements or questions...",
  "Kebijakan Privasi": "Privacy Policy",
  "Syarat & Ketentuan": "Terms & Conditions",
  "Syarat dan Ketentuan": "Terms & Conditions",
  "Disclaimer": "Disclaimer",
  "Konten belum dapat dimuat.": "Content could not be loaded.",
  "Coba lagi": "Try again",
  "Halaman tidak ditemukan": "Page not found",
  "Halaman yang Anda cari tidak tersedia atau belum dipublikasikan.": "The page you are looking for is unavailable or has not been published.",
  "Pilih jenis fasilitas dan lingkup pelayanan TARAMEDIC. Status kapabilitas ditampilkan sesuai bukti yang tersedia.": "Choose a facility type and service scope for TARAMEDIC. Capability status is shown according to available evidence.",
  "Solusi menurut Jenis Fasilitas Kesehatan": "Solutions by Healthcare Facility Type",
  "Teknologi untuk mendukung pelayanan dan operasional klinik.": "Technology to support clinic care and operations.",
  "TARAMEDIC menghadirkan solusi teknologi informasi yang membantu klinik mengelola pelayanan pasien, rekam medis, operasional, farmasi, hingga manajemen klinik dalam satu ekosistem digital.": "TARAMEDIC provides information technology solutions that help clinics manage patient services, medical records, operations, pharmacy, and clinic management in one digital ecosystem.",
  "Kirim Request Demo": "Send Demo Request",
  "Formulir Request Demo": "Demo Request Form",
  "Kirim Pesan atau Konsultasi": "Send a Message or Request a Consultation",
  "Masuk CMS": "CMS Login",
  "Navigasi utama": "Main navigation",
  "Navigasi mobile": "Mobile navigation",
  "Buka menu": "Open menu",
  "Tutup menu": "Close menu",
  "Semua Solusi": "All Solutions",
  "Partner Teknologi Kesehatan Indonesia": "Indonesia's Healthcare Technology Partner",
  "Jelajahi Solusi TARAMEDIC": "Explore TARAMEDIC Solutions",
  "Solusi yang Berangkat dari Kebutuhan Klinik Anda": "Solutions Built Around Your Clinic's Needs",
  "Setiap klinik memiliki kebutuhan yang berbeda. Bersama TARAMEDIC, petakan alur pelayanan dan operasional untuk merancang pendekatan teknologi yang sesuai. Ketersediaan modul dan konfigurasi dikonfirmasi melalui analisis kebutuhan.": "Every clinic has different needs. Work with TARAMEDIC to map care and operational workflows and shape an appropriate technology approach. Module and configuration availability is confirmed through a needs assessment.",
  "Ekosistem Produk TARAMEDIC": "TARAMEDIC Product Ecosystem",
  "Ekosistem Teknologi untuk Operasional Klinik": "A Technology Ecosystem for Clinic Operations",
  "Solusi teknologi terintegrasi melalui perangkat lunak dan perangkat pendukung untuk membantu meningkatkan efisiensi pengelolaan fasilitas kesehatan.": "Integrated software and supporting technology designed to help healthcare facilities operate more efficiently.",
  "Harga & Paket": "Pricing & Plans",
  "Informasi Harga": "Pricing Information",
  "Pilihan Paket TARAMEDIC": "TARAMEDIC Plans",
  "Setiap paket memiliki cakupan modul dan fitur berbeda. Pemilihan paket mempertimbangkan kebutuhan operasional fasilitas pelayanan kesehatan.": "Each plan has a different set of modules and features. Plan selection takes into account the operational needs of healthcare facilities.",
  "Cakupan Modul Bertingkat": "Tiered Module Coverage",
  "Skema Berlangganan": "Subscription Model",
  "Lihat Paket": "View Plans",
  "Bandingkan Fitur": "Compare Features",
  "Pilihan Paket": "Plan Options",
  "Paket Berlangganan TARAMEDIC": "TARAMEDIC Subscription Plans",
  "Tiga pilihan paket yang disesuaikan dengan kebutuhan operasional klinik.": "Three plans designed for different clinic operating needs.",
  "Perbandingan Fitur": "Feature Comparison",
  "Cakupan Modul Setiap Paket": "Module Coverage by Plan",
  "Bandingkan ketersediaan modul pada setiap paket TARAMEDIC.": "Compare module availability across TARAMEDIC plans.",
  "Geser tabel ke samping untuk melihat semua paket.": "Scroll the table horizontally to see all plans.",
  "Kelompok Modul": "Module Group",
  "Modul Tambahan": "Additional Modules",
  "Informasi modul tambahan, biaya, dan status ketersediaan dapat diperoleh melalui tim TARAMEDIC.": "Information about additional modules, costs, and availability can be obtained from the TARAMEDIC team.",
  "Calon modul tambahan setelah validasi kesiapan operasional, perangkat, dan akses.": "A potential additional module, subject to validation of operational readiness, equipment, and access.",
  "Catatan": "Note",
  "Radiologi belum ditawarkan sebagai fitur aktif. Cakupan dan kesiapan operasional perlu asesmen dan dikonfirmasi.": "Radiology is not currently offered as an active feature. Scope and operational readiness require assessment and confirmation.",
  "Seluruh cakupan paket bersifat indikatif dan tunduk pada konsultasi serta asesmen kebutuhan, konfigurasi, dan kesiapan fasilitas.": "All plan coverage is indicative and subject to consultation and assessment of requirements, configuration, and facility readiness.",
  "Informasi Paket TARAMEDIC": "TARAMEDIC Plan Information",
  "Informasi biaya berlangganan, implementasi, migrasi data, dan dukungan teknis.": "Information on subscription costs, implementation, data migration, and technical support.",
  "Konsultasi Paket TARAMEDIC": "TARAMEDIC Plan Consultation",
  "Diskusikan cakupan modul, kebutuhan operasional, dan rencana implementasi bersama tim TARAMEDIC.": "Discuss module coverage, operational needs, and implementation plans with the TARAMEDIC team.",
  "Fungsi Utama": "Key Functions",
  "Submodul": "Submodules",
  "Manfaat": "Benefits",
  "Screenshot Aplikasi": "Application Screenshots",
  "Keterkaitan Modul": "Related Modules",
  "Lihat modul ini secara langsung": "See This Module in Action",
  "Jadwalkan demo bersama tim TARAMEDIC.": "Schedule a demo with the TARAMEDIC team.",
  "Cari artikel": "Search articles",
  "Tidak ada artikel yang cocok": "No matching articles",
  "Artikel segera hadir": "Articles coming soon",
  "Tim kami sedang menyiapkan tulisan seputar pengelolaan klinik. Sementara itu, diskusikan kebutuhan Anda langsung dengan kami.": "Our team is preparing articles about clinic management. In the meantime, discuss your needs with us directly.",
  "Kami Siap Membantu Transformasi Klinik Anda": "We're Ready to Help Transform Your Clinic",
  "Punya pertanyaan atau ingin konsultasi lebih lanjut tentang sistem informasi klinik TARAMEDIC? Tim kami siap membantu Anda.": "Have questions or want to discuss the TARAMEDIC clinic information system? Our team is ready to help.",
  "WhatsApp / Telepon": "WhatsApp / Phone",
  "Alamat Kantor": "Office Address",
  "Jam Layanan": "Business Hours",
  "Formulir Konsultasi": "Consultation Form",
  "Permintaan akan dicatat dan dapat ditinjau administrator melalui CMS. Notifikasi otomatis kepada tim belum dikonfigurasi.": "Your request will be recorded for administrator review in the CMS. Automatic team notifications are not configured.",
  "Temukan jawaban cepat untuk pertanyaan umum.": "Find quick answers to common questions.",
  "Jawaban atas pertanyaan umum seputar TARAMEDIC, demo, dan implementasi.": "Answers to common questions about TARAMEDIC, demos, and implementation.",
  "Draf — belum menjadi kebijakan resmi.": "Draft — not an official policy.",
  "Tinjauan dan persetujuan yang diperlukan harus diselesaikan sebelum website diluncurkan.": "Required reviews and approvals must be completed before the website launches.",
  "Teknologi Terintegrasi untuk Pelayanan Kesehatan yang Lebih Baik.": "Integrated Technology for Better Healthcare.",
  "Teknologi Terintegrasi": "Integrated Technology",
  "untuk Pelayanan Kesehatan yang Lebih Baik.": "for Better Healthcare.",
  "Klinik Spesialis": "Specialty Clinic",
  "Klinik Gigi": "Dental Clinic",
  "Klinik Mata": "Eye Clinic",
  "Klinik Kulit": "Dermatology Clinic",
  "Klinik Jantung": "Cardiology Clinic",
  "Klinik Anak": "Pediatric Clinic",
  "Klinik Multi Cabang": "Multi-Branch Clinic",
  "Mitra IT Medis yang Mengerti Kebutuhan Klinik": "A Medical IT Partner Who Understands Clinics",
  "Visi dan Misi": "Vision & Mission",
  "Nilai": "Values",
  "Komitmen": "Commitment",
  "Perusahaan": "Company",
  "Identitas Brand": "Brand Identity",
  "Diperbarui": "Updated",
  "Bersyarat": "Conditional",
  "Dasar": "Basic",
  "Lengkap": "Full",
  "Operasional dasar": "Basic operations",
  "Manajemen lebih luas": "Extended management",
  "Termasuk dalam cakupan": "Included in plan",
  "Paket Dipilih": "Selected Plan",
  "Some English CMS content is currently shown in Indonesian.": "Some CMS content is currently shown in Indonesian because its English translation is not yet published.",
  "Penyedia dan pengelola solusi teknologi informasi kesehatan TARAMEDIC.": "Provider and operator of TARAMEDIC healthcare information technology solutions.",
  "Menu": "Menu",
  "Layanan": "Services",
  "Hak cipta dilindungi.": "All rights reserved.",
  "Nama TARAMEDIC memiliki makna, filosofi, dan komitmen yang menjadi dasar kami dalam menghadirkan solusi teknologi untuk ekosistem pelayanan kesehatan.": "The TARAMEDIC name reflects the meaning, philosophy, and commitment behind our technology solutions for the healthcare ecosystem.",
  "Identitas Filosofi Nama & Logo": "Identity, Name Philosophy & Logo",
  "Kami percaya bahwa teknologi bukan sekadar alat untuk mendigitalisasi pekerjaan, tetapi juga menjadi bagian penting dalam mendukung pengelolaan klinik yang lebih efektif dan berkelanjutan.": "We believe technology is more than a tool for digitizing work; it is also essential to managing clinics more effectively and sustainably.",
  "Permintaan akan dicatat di CMS untuk ditinjau administrator; notifikasi otomatis kepada tim belum dikonfigurasi.": "Your request will be recorded in the CMS for administrator review. Automatic team notifications are not configured.",
  "Saya menyetujui informasi yang saya kirimkan digunakan untuk menindaklanjuti permintaan ini.": "I agree that the information I submit may be used to follow up on this request.",
  "Kebijakan privasi masih berupa draf dan memerlukan peninjauan sebelum peluncuran. Jangan kirimkan data pasien atau informasi kesehatan individu.": "The privacy policy is still a draft and requires review before launch. Do not submit patient data or individually identifiable health information.",
  "Informasi formulir disimpan sebagai data permintaan bisnis di website.": "Form information is stored on the website as a business inquiry.",
  "Pengiriman gagal. Periksa data Anda lalu coba lagi.": "Submission failed. Please check your information and try again.",
  "Mengirim...": "Sending...",
  "Permintaan Anda berhasil dicatat": "Your request has been recorded",
  "Permintaan tersimpan dan dapat ditinjau oleh administrator di CMS. Notifikasi otomatis kepada tim belum dikonfigurasi.": "Your request is saved and can be reviewed by an administrator in the CMS. Automatic team notifications are not configured.",
  "Bagaimana cara mengajukan demonstrasi TARAMEDIC?": "How can I request a TARAMEDIC demo?",
  "Permintaan demonstrasi dapat diajukan melalui formulir Request Demo pada website TARAMEDIC. Informasi fasilitas kesehatan dan kebutuhan sistem akan digunakan sebagai dasar koordinasi jadwal demonstrasi.": "Submit a demo request through the Request a Demo form on the TARAMEDIC website. Facility information and system requirements help us coordinate a suitable demo time.",
  "Apakah konfigurasi TARAMEDIC dapat disesuaikan dengan kebutuhan klinik?": "Can TARAMEDIC be configured to meet a clinic's needs?",
  "Konfigurasi sistem dapat dibahas berdasarkan kebutuhan operasional, alur pelayanan, dan ruang lingkup penggunaan yang telah disepakati dalam proses analisis kebutuhan.": "System configuration can be discussed based on operational needs, care workflows, and the scope agreed during the needs assessment.",
  "Berapa lama waktu yang dibutuhkan untuk implementasi TARAMEDIC?": "How long does TARAMEDIC implementation take?",
  "Durasi implementasi bergantung pada ruang lingkup sistem, kesiapan data, kebutuhan konfigurasi, serta kesiapan pengguna. Estimasi waktu akan dibahas berdasarkan hasil analisis kebutuhan.": "Implementation time depends on system scope, data readiness, configuration requirements, and user readiness. A timeline is discussed after the needs assessment.",
  "Apakah TARAMEDIC mendukung pengelolaan klinik dengan banyak cabang?": "Can TARAMEDIC support clinics with multiple branches?",
  "Kebutuhan pengelolaan beberapa lokasi dapat dievaluasi berdasarkan struktur operasional, kebutuhan akses, dan konfigurasi sistem yang diperlukan.": "Multi-location requirements can be assessed based on operating structure, access needs, and required system configuration.",
  "Apakah TARAMEDIC mendukung integrasi dengan sistem eksternal?": "Does TARAMEDIC support integrations with external systems?",
  "Kebutuhan integrasi dapat dievaluasi berdasarkan sistem yang digunakan, ketersediaan API, dan persyaratan teknis dari masing-masing pihak.": "Integration needs can be assessed based on the systems involved, API availability, and each party's technical requirements.",
  "LOGO PLACEHOLDER": "Provider logo",
  "Data terhubung": "Connected data",
  "Teknologi kesehatan yang saling terhubung": "Connected healthcare technology",
  "Arah Pengembangan TARAMEDIC": "TARAMEDIC Development Roadmap",
  "Interoperabilitas ekosistem kesehatan nasional": "National healthcare ecosystem interoperability",
  "Tahap Persiapan": "Preparation Stage",
  "HEALTHCARE DIGITAL ECOSYSTEM": "HEALTHCARE DIGITAL ECOSYSTEM",
  "Lihat Cakupan Integrasi": "View Related Coverage",
  "Apa yang dibutuhkan klinik Anda?": "What does your clinic need?",
  "Pilih jenis fasilitas dan bidang pelayanan untuk melihat ringkasan kebutuhan serta cakupan yang perlu dikonfirmasi.": "Choose a facility type and service area to review requirements and scope that need confirmation.",
  "Kategori solusi TARAMEDIC": "TARAMEDIC solution categories",
  "Bidang pelayanan utama": "Main service areas",
  "Pilih bidang pelayanan untuk melihat detail kebutuhan.": "Select a service area to view its requirements.",
  "Ketersediaan perlu dikonfirmasi": "Availability must be confirmed",
  "Belum tersedia untuk penggunaan operasional": "Not yet available for operational use",
  "Fokus Utama": "Primary Focus",
  "Jenis fasilitas": "Facility type",
  "Bidang pelayanan": "Service area",
  "Kebutuhan": "Requirements",
  "Cakupan": "Scope",
  "Ketersediaan": "Availability",
  "Minta konsultasi": "Request a consultation",
  "Sesuai asesmen": "Subject to assessment",
  "Pemeriksaan": "Examination",
  "Catatan:": "Note:",
  "Aktivitas Utama": "Key Activities",
  "Pelajari Produk": "Explore Product",
  "PERANGKAT LAYANAN MANDIRI": "SELF-SERVICE DEVICE",
  "Anjungan Pendaftaran dan Antrean Mandiri": "Self-Service Registration and Queue Kiosk",
  "Fitur utama": "Key Features",
  "Alur Penggunaan": "Usage Flow",
  "Pendaftaran pasien": "Patient registration",
  "Pengambilan nomor antrean": "Queue number issuance",
  "Pencetakan tiket antrean": "Queue ticket printing",
  "Mesin Antrean dan Layar Antrean TARAMEDIC": "TARAMEDIC Queue Kiosk and Queue Display",
  "01 — Layar Sentuh": "01 — Touchscreen",
  "02 — Pemindai Barcode": "02 — Barcode Scanner",
  "03 — Kamera Pemindaian Wajah": "03 — Face Scanning Camera",
  "04 — Sensor Sidik Jari": "04 — Fingerprint Sensor",
  "05 — Printer Stiker Identitas": "05 — Identity Sticker Printer",
  "06 — Printer Tiket Antrean": "06 — Queue Ticket Printer",
  "01 — Mulai Pendaftaran": "01 — Start Registration",
  "02 — Identifikasi Pasien": "02 — Patient Identification",
  "03 — Konfirmasi Data": "03 — Confirm Details",
  "04 — Cetak Stiker Identitas": "04 — Print Identity Sticker",
  "05 — Cetak Tiket Antrean": "05 — Print Queue Ticket",
  "Konsultasikan Kebutuhan": "Discuss Your Requirements",
  "OVERVIEW BRAND NAME": "BRAND NAME OVERVIEW",
  "OVERVIEW LOGO": "LOGO OVERVIEW",
  "MAKNA KESELURUHAN": "OVERALL MEANING",
  "FOKUS KAMI": "OUR FOCUS",
  "KOMITMEN KAMI": "OUR COMMITMENTS",
  "TUJUAN KAMI": "OUR PURPOSE",
  "TENTANG KAMI": "ABOUT US",
  "Nilai yang Menjadi Fondasi": "Values That Shape",
  "Cerita": "Our Story",
  "Nama Badan Usaha": "Legal Business Name",
  "Nomor Induk Berusaha (NIB)": "Business Identification Number",
  "Alamat Perusahaan": "Company Address",
  "Kontak Resmi": "Official Contact",
  "Menghadirkan Solusi Digital": "Delivering Digital Solutions",
  "Mengembangkan sistem informasi manajemen klinik yang komprehensif untuk mendukung kebutuhan administrasi, pelayanan medis, dan operasional.": "Developing a comprehensive clinic management information system to support administrative, medical service, and operational needs.",
  "Mendorong Inovasi Teknologi": "Advancing Technology Innovation",
  "Mengembangkan teknologi yang adaptif dan inovatif, termasuk pemanfaatan Artificial Intelligence, untuk mendukung pengelolaan informasi dan proses kerja yang lebih cerdas.": "Developing adaptive, innovative technology—including the use of artificial intelligence—to support smarter information management and workflows.",
  "Mendukung Efisiensi Operasional": "Supporting Operational Efficiency",
  "Menghadirkan sistem yang membantu menghubungkan alur kerja dan meningkatkan keteraturan pengelolaan klinik.": "Providing systems that connect workflows and improve the organization of clinic operations.",
  "Membangun Kemitraan Berkelanjutan": "Building Lasting Partnerships",
  "Menjalin kolaborasi melalui dukungan teknologi, pengembangan sistem, dan pendampingan yang berorientasi pada kebutuhan fasilitas kesehatan.": "Building collaboration through technology support, system development, and guidance shaped around healthcare facility needs.",
  "Berorientasi pada Pengguna": "User-Focused",
  "Memahami kebutuhan pengguna dan karakteristik klinik sebagai dasar pengembangan solusi teknologi.": "Understanding users' needs and clinic characteristics as the foundation for technology solutions.",
  "Inovatif dan Adaptif": "Innovative and Adaptive",
  "Terus mengikuti perkembangan teknologi serta menyesuaikan kapabilitas sistem dengan kebutuhan pelayanan kesehatan.": "Keeping pace with technology and adapting system capabilities to healthcare service needs.",
  "Terpercaya dan Bertanggung Jawab": "Trustworthy and Responsible",
  "Mengutamakan keandalan sistem serta pengelolaan informasi yang memperhatikan aspek keamanan, privasi, dan tanggung jawab.": "Prioritizing system reliability and information management that respects security, privacy, and responsibility.",
  "Terintegrasi dan Kolaboratif": "Integrated and Collaborative",
  "Mendorong keterhubungan proses, pertukaran informasi, dan kolaborasi dalam ekosistem kesehatan digital.": "Encouraging connected processes, information exchange, and collaboration across the digital health ecosystem.",
  "Berkelanjutan dan Berdampak": "Sustainable and Impactful",
  "Mengembangkan solusi teknologi secara berkesinambungan untuk mendukung pertumbuhan dan peningkatan kualitas pengelolaan klinik.": "Continuously developing technology solutions to support clinic growth and improve management quality.",
  "Nama minimal 2 karakter": "Name must be at least 2 characters",
  "Nama klinik wajib diisi": "Clinic name is required",
  "Format email tidak valid": "Enter a valid email address",
  "Nomor WhatsApp tidak valid": "Enter a valid WhatsApp number",
  "Pilih jenis klinik": "Select a clinic type",
  "Pilih minimal satu kebutuhan": "Select at least one requirement",
  "Jumlah cabang tidak valid": "Enter a valid number of branches",
  "Persetujuan kebijakan privasi diperlukan": "Privacy policy consent is required",
  "Contoh: 0812 3456 7890": "Example: +62 812 3456 7890",
  "Contoh: 1": "Example: 1",
  "Diskusikan kebutuhan klinik Anda": "Discuss Your Clinic's Needs",
  "Disesuaikan dengan Cara Klinik Anda Bekerja": "Configured Around How Your Clinic Works",
  "Ruang lingkup penyesuaian dibahas bersama dan dikonfirmasi setelah kelayakan teknisnya dikaji.": "Customization scope is discussed and confirmed after technical feasibility is assessed.",
  "Setiap permintaan kustomisasi dikaji kelayakan teknis, dampak, dan estimasinya terlebih dahulu. TARAMEDIC tidak menjanjikan kustomisasi sebelum kajian tersebut dikonfirmasi.": "Each customization request is first assessed for technical feasibility, impact, and effort. TARAMEDIC does not promise customization before that assessment is confirmed.",
  "Tahapan Implementasi yang Terukur": "A Measured Implementation Process",
  "Sembilan tahap yang membantu klinik beralih ke sistem baru secara terencana.": "Nine stages help clinics transition to a new system in a structured way.",
  "Konsultasi": "Consultation",
  "Diskusi awal untuk memahami kondisi, tantangan, dan tujuan klinik.": "An initial discussion to understand the clinic's context, challenges, and goals.",
  "Analisis Kebutuhan": "Needs Assessment",
  "Pemetaan alur kerja, peran pengguna, dan kebutuhan data.": "Mapping workflows, user roles, and data requirements.",
  "Perancangan Solusi": "Solution Design",
  "Penyusunan rancangan modul, konfigurasi, dan rencana kerja.": "Preparing a proposed set of modules, configuration, and work plan.",
  "Instalasi dan Konfigurasi": "Installation and Configuration",
  "Penyiapan sistem dan konfigurasi sesuai rancangan yang disepakati.": "Preparing and configuring the system according to the agreed design.",
  "Migrasi Data": "Data Migration",
  "Pemindahan data awal yang diperlukan secara terencana dan tervalidasi.": "Planning and validating the transfer of required initial data.",
  "Pengujian dan UAT": "Testing and UAT",
  "Pengujian bersama tim klinik untuk memastikan alur berjalan sesuai harapan.": "Testing with the clinic team to confirm that workflows meet expectations.",
  "Pelatihan": "Training",
  "Pelatihan pengguna sesuai peran masing-masing.": "Training users according to their respective roles.",
  "Go-live": "Go-live",
  "Mulai digunakan dalam operasional dengan pendampingan.": "Beginning operational use with support.",
  "Support dan Maintenance": "Support and Maintenance",
  "Dukungan lanjutan dan pemeliharaan sistem setelah go-live.": "Ongoing support and system maintenance after go-live.",
  "Digitalisasi Klinik": "Clinic Digitalization",
  "Tips Klinik": "Clinic Tips",
  "Manajemen Klinik": "Clinic Management",
  "Rekam Medis Elektronik": "Electronic Medical Records",
  "Integrasi dan Interoperabilitas": "Integration and Interoperability",
  "Farmasi dan Persediaan": "Pharmacy and Inventory",
  "Keuangan Klinik": "Clinic Finance",
  "Pengalaman Pasien": "Patient Experience",
  "Teknologi dan Keamanan Informasi": "Technology and Information Security",
  "Bagaimana cara menjadwalkan demo TARAMEDIC?": "How do I schedule a TARAMEDIC demo?",
  "Isi formulir Request Demo. Permintaan akan dicatat di CMS untuk ditinjau administrator. Jadwal perlu dikonfirmasi setelah peninjauan.": "Complete the Request a Demo form. The request is recorded in the CMS for administrator review; the schedule is confirmed after review.",
  "Apakah TARAMEDIC dapat disesuaikan dengan kebutuhan klinik kami?": "Can TARAMEDIC be customized for our clinic?",
  "Penyesuaian dapat didiskusikan pada tahap konsultasi dan analisis kebutuhan. Setiap kustomisasi dikonfirmasi setelah kelayakan teknisnya dikaji.": "Customization can be discussed during consultation and needs assessment. Each request is confirmed after technical feasibility is reviewed.",
  "Berapa lama waktu implementasi?": "How long does implementation take?",
  "Durasi implementasi bergantung pada ruang lingkup, jumlah modul, dan kesiapan data. Estimasi diberikan setelah analisis kebutuhan.": "Implementation time depends on scope, number of modules, and data readiness. An estimate is provided after the needs assessment.",
  "Apakah TARAMEDIC mendukung klinik dengan banyak cabang?": "Can TARAMEDIC support clinics with multiple branches?",
  "Kebutuhan multi cabang dapat dibahas bersama tim kami, termasuk struktur organisasi, hak akses, dan pelaporan.": "Discuss multi-branch needs with our team, including organization structure, access permissions, and reporting.",
  "Formulir website menyimpan nama, organisasi klinik, jabatan (jika diisi), email, WhatsApp, jenis klinik, jumlah cabang (jika diisi), pilihan kebutuhan, dan pesan untuk menindaklanjuti permintaan. Data disimpan pada penyimpanan website dan dapat dilihat oleh pengguna CMS dengan izin lead. Jangan mengirimkan data pasien atau informasi kesehatan individu. Website juga mencatat kategori halaman dan waktu kunjungan untuk ringkasan statistik; slug halaman detail diringkas. Tidak ada sistem analytics pihak ketiga yang dipasang pada versi ini. Naskah kebijakan privasi resmi masih berupa draf. Pengendali data, masa retensi, prosedur penghapusan yang diminta pemohon, dan kanal kontak resmi perlu dikonfirmasi sebelum peluncuran. Data lead dapat dihapus permanen oleh administrator CMS.": "The website form stores your name, clinic organization, position (if provided), email, WhatsApp number, clinic type, number of branches (if provided), selected requirements, and message so we can follow up. The data is stored by the website and can be viewed by CMS users with lead access. Do not submit patient data or individually identifiable health information. The website also records page categories and visit times for summary statistics; detail-page slugs are summarized. No third-party analytics system is installed in this version. The official privacy policy is still a draft. The data controller, retention period, request-based deletion process, and official contact channel must be confirmed before launch. A CMS administrator can permanently delete lead data.",
  "Naskah syarat dan ketentuan resmi sedang menunggu peninjauan. Informasi produk pada website ini tidak menggantikan ruang lingkup dan ketentuan yang disepakati secara tertulis.": "The official Terms & Conditions are awaiting review. Product information on this website does not replace a written agreement defining scope and terms.",
  "Informasi pada website ini merupakan gambaran umum. Detail produk, kesiapan fitur, kustomisasi, dan integrasi harus dikonfirmasi melalui konsultasi dan verifikasi teknis. Gambar ruang kerja, tim, dan ilustrasi antarmuka yang digunakan bersifat ilustratif; gambar tersebut tidak mewakili kantor, tim, klinik, atau aplikasi Production tertentu.": "Information on this website is general. Product details, feature readiness, customization, and integrations must be confirmed through consultation and technical verification. Workspace, team, and interface images are illustrative and do not depict a specific office, team, clinic, or production application.",
  "Fasilitas pelayanan kesehatan yang menyelenggarakan pelayanan kesehatan lanjutan, termasuk spesialistik dan subspesialistik. Kesesuaian kapabilitas sistem perlu diverifikasi.": "A healthcare facility providing advanced services, including specialist and subspecialist care. System capability must be verified for each use case.",
  "Fasilitas pelayanan kesehatan tingkat pertama yang menyelenggarakan pelayanan kesehatan primer. Status kapabilitas sistem perlu diverifikasi.": "A first-level healthcare facility providing primary care. System capabilities must be verified for each use case.",
  "Solusi sistem informasi rumah sakit masih dalam tahap pengembangan. Belum tersedia untuk digunakan secara operasional.": "The hospital information system solution is still under development and is not yet available for operational use.",
  "Bidang pelayanan kedokteran gigi spesialistik ditampilkan di bawah jenis fasilitas Klinik Utama, bukan sebagai jenis klinik tersendiri.": "Specialist dental services are listed under the Primary Clinic facility type, not as a separate clinic type.",
  "Bidang pelayanan kesehatan mata ditampilkan di bawah jenis fasilitas Klinik Utama.": "Eye care services are listed under the Primary Clinic facility type.",
  "Bidang dermatologi, venereologi, dan estetika ditampilkan sebagai bidang pelayanan, bukan jenis fasilitas.": "Dermatology, venereology, and aesthetic medicine are listed as service areas, not facility types.",
  "Bidang pelayanan jantung dan pembuluh darah ditampilkan di bawah jenis fasilitas Klinik Utama.": "Cardiology and vascular services are listed under the Primary Clinic facility type.",
  "Bidang pelayanan kesehatan anak ditampilkan di bawah jenis fasilitas Klinik Utama.": "Pediatric services are listed under the Primary Clinic facility type.",
  "Multi-cabang adalah kapabilitas sistem, bukan jenis fasilitas atau bidang spesialisasi. Statusnya perlu diverifikasi.": "Multi-branch support is a system capability, not a facility type or specialty. Availability must be verified.",
  "Penyesuaian urutan dan tahapan alur kerja agar sesuai dengan praktik pelayanan di klinik Anda.": "Adjusting workflow order and stages to match your clinic's care practices.",
  "Penyesuaian formulir, isian, dan struktur master data sesuai kebutuhan operasional.": "Adjusting forms, fields, and master-data structures to meet operational needs.",
  "Pemilihan dan penyesuaian modul yang relevan dengan jenis serta skala klinik.": "Selecting and configuring modules relevant to the clinic's type and scale.",
  "Penyesuaian format dan isi laporan untuk kebutuhan internal manajemen.": "Adjusting report formats and content for internal management needs.",
  "Penyesuaian identitas visual klinik pada dokumen dan tampilan tertentu.": "Applying the clinic's visual identity to selected documents and screens.",
  "Kajian kebutuhan integrasi dengan sistem lain melalui API, setelah kelayakan teknis dikonfirmasi.": "Assessing API integration needs with other systems after technical feasibility is confirmed.",
  "Klinik spesialis bukan jenis fasilitas terpisah dalam selector ini. Pilih Klinik Utama dan tentukan bidang pelayanan sesuai perizinan.": "A specialty clinic is not a separate facility type in this selector. Choose Primary Clinic and select service areas according to the facility's licensing.",
  "Status kapabilitas sistem perlu diverifikasi.": "System capabilities must be verified.",
  "Visi & Misi": "Vision & Mission",
  "Mitra Transformasi Digital Klinik": "Your Partner in Clinic Digital Transformation.",
  "TARAMEDIC merupakan solusi sistem informasi manajemen klinik yang dikembangkan oleh PT Padat Karya Teknologi untuk mendukung pengelolaan administrasi, pelayanan medis, dan operasional klinik melalui teknologi yang terintegrasi, fleksibel, dan terus berkembang.": "TARAMEDIC is a clinic management information system developed by PT Padat Karya Teknologi to support administrative, medical, and operational workflows through integrated, flexible, and continually evolving technology.",
  "Kenali Lebih Dekat": "Get to Know Us",
  "Jadwalkan Demo": "Schedule a Demo",
  "Mengapa TARAMEDIC Dikembangkan?": "Why Was TARAMEDIC Developed?",
  "Pengelolaan klinik melibatkan berbagai proses yang saling berkaitan. Mulai dari administrasi pasien, pemeriksaan medis, rekam medis elektronik, pelayanan farmasi, hingga pengelolaan operasional.": "Clinic management involves many connected processes, from patient administration and medical examinations to electronic medical records, pharmacy services, and operational management.",
  "Kebutuhan tersebut mendorong pentingnya pemanfaatan teknologi yang mampu menghubungkan berbagai proses pelayanan dalam satu sistem manajemen yang terstruktur.": "These needs highlight the importance of technology that connects different care processes in one structured management system.",
  "TARAMEDIC dikembangkan sebagai solusi teknologi informasi manajemen klinik untuk mendukung kebutuhan tersebut melalui pendekatan sistem yang terintegrasi, fleksibel, dan berorientasi pada perkembangan pelayanan kesehatan.": "TARAMEDIC was developed as a clinic management information technology solution, using an integrated, flexible approach designed to support the evolving needs of healthcare services.",
  "Membangun Masa Depan Pengelolaan Klinik yang Lebih Cerdas": "Building a Smarter Future for Clinic Management",
  "Menjadi platform manajemen klinik berbasis teknologi cerdas yang terpercaya, terintegrasi, dan memberikan kontribusi nyata bagi perkembangan pelayanan kesehatan di Indonesia.": "To become a trusted, integrated clinic management platform powered by intelligent technology, making a meaningful contribution to the development of healthcare services in Indonesia.",
  "Prinsip yang mendasari pengembangan solusi teknologi kesehatan.": "The principles behind our healthcare technology solutions.",
  "Membangun Masa Depan Pelayanan Kesehatan Melalui Teknologi": "Building the Future of Healthcare Through Technology",
  "Perkembangan teknologi membuka peluang untuk menghadirkan pengelolaan klinik yang lebih terstruktur, terintegrasi, dan adaptif.": "Advances in technology create opportunities for more structured, integrated, and adaptable clinic management.",
  "Kenali lebih jauh solusi TARAMEDIC dan diskusikan peluang penerapannya dalam mendukung kebutuhan operasional serta perkembangan fasilitas kesehatan.": "Explore TARAMEDIC solutions and discuss how they may support operational needs and the development of healthcare facilities.",
  "Hubungi Tim Kami": "Contact Our Team",
  "OUR VISION & MISSION": "OUR VISION & MISSION",
  "Bentuk dasar silang medis melambangkan dunia kesehatan, pelayanan, kepedulian, dan komitmen kami untuk mendukung kualitas layanan klinik.": "The medical cross represents healthcare, service, compassion, and our commitment to supporting quality clinic services.",
  "Garis EKG menggambarkan kehidupan, dinamika pelayanan kesehatan yang terus berjalan, serta teknologi yang terhubung secara real-time dan berkelanjutan.": "The ECG line represents life, the continuous flow of healthcare services, and technology connected in real time and built for continuity.",
  "Garis EKG membentuk huruf T dan M sebagai identitas visual dari TARAMEDIC (TARA + MEDIC). Menegaskan bahwa logo ini unik dan merepresentasikan nama brand.": "The ECG line forms the letters T and M, creating a distinctive visual identity for TARAMEDIC (TARA + MEDIC) and representing the brand name.",
  "Biru melambangkan kepercayaan, keamanan, kestabilan, profesionalitas, dan teknologi. Mencerminkan sistem yang aman, andal, dan dapat dipercaya oleh klinik.": "Blue represents trust, security, stability, professionalism, and technology—reflecting a system clinics can rely on.",
  "Dalam KBBI, “TARA” berarti sama tingkatnya, sepadan, atau seimbang.": "In KBBI, “TARA” means equal in level, equivalent, or balanced.",
  "Makna ini menjadi filosofi kami dalam menghadirkan keseimbangan melalui ekosistem teknologi informasi untuk mendukung pelayanan fasilitas kesehatan.": "This meaning informs our philosophy of bringing balance through an information technology ecosystem to support healthcare facility services.",
  "Berakar dari istilah medis yang melambangkan dunia kesehatan, pelayanan, dan kepedulian.": "Rooted in medical terminology, it represents healthcare, service, and compassion.",
  "Kami memadukan teknologi informasi (IT) dengan kebutuhan medis untuk menciptakan solusi yang relevan, aman, dan bermanfaat.": "We combine information technology with medical needs to create relevant, secure, and useful solutions.",
  "Filosofi Utama TARAMEDIC": "TARAMEDIC's Core Philosophy",
  "Menjadi penyeimbang dalam ekosistem pelayanan kesehatan melalui teknologi.": "Bringing balance to the healthcare ecosystem through technology.",
  "Kami hadir untuk menyeimbangkan kebutuhan:": "We help balance the needs of:",
  "Agar pelayanan lebih": "So care can be",
  "mudah, terintegrasi, efisien,": "easier, integrated, efficient,",
  "Makna di Balik Logo TARAMEDIC": "The Meaning Behind the TARAMEDIC Logo",
  "Logo TARAMEDIC dirancang untuk merepresentasikan identitas brand, filosofi keseimbangan, serta komitmen kami sebagai Medical IT Partner yang terpercaya.": "The TARAMEDIC logo represents our brand identity, philosophy of balance, and commitment as a trusted medical IT partner.",
  "TARAMEDIC sebagai Medical IT Partner": "TARAMEDIC as a Medical IT Partner",
  "TARAMEDIC adalah Medical IT Partner yang menghadirkan teknologi untuk menciptakan keseimbangan dalam ekosistem pelayanan kesehatan.": "TARAMEDIC is a medical IT partner that uses technology to create balance across the healthcare ecosystem.",
  "Kami menyeimbangkan kebutuhan Tenaga Kesehatan, Pasien, dan Operasional Klinik melalui sistem yang terintegrasi, mudah digunakan, aman, dan dapat diandalkan.": "We balance the needs of healthcare professionals, patients, and clinic operations through an integrated, easy-to-use, secure, and reliable system.",
  "TARAMEDIC hadir sebagai mitra teknologi yang tumbuh bersama klinik, menghubungkan pelayanan kesehatan melalui sistem yang terintegrasi dan berkelanjutan.": "TARAMEDIC grows alongside clinics as a technology partner, connecting healthcare services through an integrated and sustainable system.",
  "Membangun sistem klinik end-to-end yang memberikan value nyata bagi operasional klinik di Indonesia.": "Building an end-to-end clinic system that delivers practical value to clinic operations in Indonesia.",
  "Berawal dari satu kebutuhan, berkembang menjadi solusi yang dipercaya oleh banyak klinik.": "What began with one need has grown into a solution trusted by many clinics.",
  "TARAMEDIC bukan hanya penyedia sistem, tetapi partner teknologi yang mendampingi klinik untuk memberikan pelayanan terbaik bagi pasien.": "TARAMEDIC is more than a software provider; we are a technology partner that supports clinics in delivering better care to patients.",
  "Tenaga Kesehatan": "Healthcare Professionals",
  "Operasional Klinik": "Clinic Operations",
  "Mendukung layanan yang lebih cepat, akurat, dan berkualitas.": "Supporting faster, more accurate, higher-quality services.",
  "Memberikan pengalaman pelayanan yang lebih nyaman dan terhubung.": "Creating a more comfortable and connected care experience.",
  "Membantu pengelolaan klinik lebih efisien, terintegrasi, dan terkontrol.": "Helping clinics operate more efficiently, with connected and controlled workflows.",
  "Sistem yang aman, stabil, dan terus dikembangkan sesuai kebutuhan.": "A secure, stable system that continues to evolve with changing needs.",
  "Mudah digunakan oleh semua pengguna klinik": "Easy for every clinic user to use",
  "Aman dan terpercaya dalam pengelolaan data": "Secure and reliable data management",
  "Terintegrasi end-to-end sesuai alur klinik": "End-to-end integration aligned with clinic workflows",
  "Terus berkembang mengikuti kebutuhan nyata": "Continually evolving with real-world needs",
  "Menjadi partner yang tumbuh bersama klinik": "A partner that grows alongside clinics",
  "Pemantauan Perkembangan Regulasi": "Monitoring Regulatory Changes",
  "Memperhatikan perubahan kebijakan dan ketentuan di sektor kesehatan sebagai salah satu acuan dalam pengembangan sistem.": "Considering policy and regulatory changes in the healthcare sector as part of our system development approach.",
  "Penyesuaian dan Penyempurnaan Sistem": "System Updates and Improvements",
  "Melakukan evaluasi dan pengembangan kapabilitas sistem berdasarkan kebutuhan serta ketentuan regulasi yang relevan.": "Evaluating and improving system capabilities based on needs and relevant regulatory requirements.",
  "Penguatan Tata Kelola Informasi Kesehatan": "Strengthening Health Information Governance",
  "Memperhatikan aspek kerahasiaan, keamanan, pengendalian akses, dan pengelolaan rekam medis elektronik.": "Taking confidentiality, security, access control, and electronic medical record management into account.",
  "Pengembangan Interoperabilitas": "Interoperability Development",
  "Mendukung arah pengembangan sistem yang selaras dengan kebutuhan pertukaran informasi dalam ekosistem kesehatan digital.": "Supporting system development aligned with information-exchange needs across the digital health ecosystem.",
  "TARAMEDIC berkomitmen untuk terus mengembangkan teknologi manajemen klinik dengan memperhatikan perkembangan kebutuhan pelayanan kesehatan, perubahan kebijakan, serta ketentuan peraturan perundang-undangan yang berlaku.": "TARAMEDIC is committed to continually improving its clinic management technology in response to evolving healthcare needs, policy changes, and applicable laws and regulations.",
  "Melalui evaluasi dan pengembangan sistem secara berkelanjutan, TARAMEDIC berupaya menyesuaikan kapabilitas teknologi dengan perkembangan regulasi kesehatan, kebutuhan pengelolaan rekam medis elektronik, tata kelola informasi kesehatan, dan interoperabilitas sistem kesehatan digital.": "Through ongoing evaluation and system development, TARAMEDIC works to align technology capabilities with healthcare regulations, electronic medical record management, health information governance, and digital health interoperability.",
  "Terus Berkembang Mengikuti Kebutuhan dan Regulasi Kesehatan": "Evolving with Healthcare Needs and Regulations",
  "Empat Komitmen Pengembangan": "Four Development Commitments",
  "Pilih salah satu komitmen untuk melihat penjelasan lebih lengkap.": "Select a commitment to read more.",
  "Informasi Perusahaan": "Company Information",
  "TARAMEDIC merupakan produk teknologi informasi manajemen klinik yang dikembangkan dan dikelola oleh PT Padat Karya Teknologi.": "TARAMEDIC is a clinic management information technology product developed and operated by PT Padat Karya Teknologi.",
  "PT Padat Karya Teknologi berfokus pada pengembangan solusi teknologi digital untuk mendukung pengelolaan fasilitas kesehatan melalui sistem informasi yang terintegrasi, inovatif, dan berorientasi pada perkembangan teknologi.": "PT Padat Karya Teknologi focuses on digital technology solutions that support healthcare facility management through integrated, innovative information systems.",
  "MARI BERTUMBUH BERSAMA": "LET'S GROW TOGETHER",
  "OUR STORY": "OUR STORY",
  "OUR CORE VALUES": "OUR CORE VALUES",
  "OUR COMMITMENT": "OUR COMMITMENT",
  "DEVELOPED BY": "DEVELOPED BY",
  "EKG / Detak Jantung": "ECG / Heartbeat",
  "Huruf T & M": "The Letters T & M",
  "Warna Biru": "The Color Blue",
  "Referensi kebijakan, regulasi, dan ekosistem kesehatan nasional.": "A reference for national healthcare policy, regulations, and the healthcare ecosystem.",
  "Ekosistem pelayanan dan administrasi Jaminan Kesehatan Nasional (JKN).": "The National Health Insurance (JKN) services and administration ecosystem.",
  "Standar interoperabilitas dan pertukaran data kesehatan nasional.": "National standards for healthcare interoperability and data exchange.",
  "Cakupan Ekosistem Terkait": "Related Ecosystem Coverage",
  "Cakupan Layanan JKN": "JKN Service Coverage",
  "Cakupan Interoperabilitas": "Interoperability Coverage",
  "Cakupan ekosistem yang menjadi referensi.": "Reference ecosystem coverage.",
  "Kementerian Kesehatan RI": "Ministry of Health of the Republic of Indonesia",
  "SATUSEHAT Platform": "SATUSEHAT Platform",
  "SIRANAP dan SISRUTE merupakan cakupan ekosistem terkait, bukan dua integrasi API tambahan yang sudah aktif pada TARAMEDIC.": "SIRANAP and SISRUTE are related ecosystem references, not additional APIs currently active in TARAMEDIC.",
  "SIRANAP": "SIRANAP",
  "SISRUTE": "SISRUTE",
  "Informasi ketersediaan tempat tidur rumah sakit.": "Hospital bed availability information.",
  "Sistem informasi rujukan terintegrasi untuk koordinasi rujukan pasien.": "An integrated referral information system for coordinating patient referrals.",
  "VClaim": "VClaim",
  "Administrasi dan klaim JKN.": "JKN administration and claims.",
  "P-Care": "P-Care",
  "Pelayanan FKTP.": "Primary care services.",
  "Antrean Mobile JKN": "Mobile JKN Queue",
  "Antrean online.": "Online queue.",
  "Antrean online peserta JKN.": "Online queue for JKN participants.",
  "Aplicares": "Aplicares",
  "Informasi ketersediaan tempat tidur.": "Bed availability information.",
  "Master Data Kesehatan": "Health Master Data",
  "Kunjungan dan Pelayanan": "Visits and Services",
  "Standar Terminologi Kesehatan": "Health Terminology Standards",
  "dan dapat diandalkan.": "and more dependable.",
  "Fokus pada Klinik": "Focused on Clinics",
  "Alur disusun mengikuti praktik pelayanan di klinik.": "Workflows follow clinic care practices.",
  "Keamanan Akses": "Access Security",
  "Hak akses mengikuti peran, scope unit, dan persetujuan yang dikonfirmasi.": "Access follows confirmed roles, unit scopes, and permissions.",
  "Dapat Disesuaikan": "Configurable",
  "Penyesuaian dikaji sesuai kelayakan teknis.": "Changes are assessed for technical feasibility.",
  "Pendampingan": "Implementation Support",
  "Ruang lingkup dukungan disepakati untuk setiap implementasi.": "Support scope is agreed for each implementation.",
  "EKOSISTEM PRODUK TARAMEDIC": "TARAMEDIC PRODUCT ECOSYSTEM",
  "Solusi Terintegrasi Bagi Fasilitas Kesehatan": "Integrated Solutions for Healthcare Facilities",
  "TARAMEDIC menghadirkan sistem informasi manajemen yang membantu fasilitas kesehatan mengelola pelayanan dan operasional secara lebih terorganisir, sesuai kebutuhan masing-masing fasilitas.": "TARAMEDIC provides management information systems that help healthcare facilities organize care and operations according to their needs.",
  "Dalam Tahap Pengembangan": "In Development",
  "Dirancang untuk Berbagai Bidang Spesialisasi": "Designed for a Range of Specialties",
  "Pilih bidang layanan klinik Anda dan temukan bagaimana TARAMEDIC dapat mendukung kebutuhan operasional serta pelayanan pasien.": "Choose your clinic's service area to explore how TARAMEDIC can support operations and patient care.",
  "Pengelolaan layanan": "Service Management",
  "Dukungan pengelolaan layanan": "Service Management Support",
  "Mata": "Ophthalmology",
  "Penyakit Dalam": "Internal Medicine",
  "Kesehatan Anak": "Pediatrics",
  "Kebidanan dan Kandungan": "Obstetrics and Gynecology",
  "Jantung dan Pembuluh Darah": "Cardiology and Vascular Care",
  "Kulit dan Kelamin": "Dermatology and Venereology",
  "Saraf": "Neurology",
  "THT": "ENT",
  "Gigi dan Mulut": "Dental Care",
  "Bedah": "Surgery",
  "Rehabilitasi Medik": "Physical Medicine and Rehabilitation",
  "Multi-Spesialis": "Multispecialty",
  "Dukung pengelolaan pemeriksaan dan rekam medis pasien dewasa dengan pencatatan pelayanan yang lebih terstruktur.": "Support examinations and adult patient records with more structured care documentation.",
  "Dukung pelayanan kesehatan anak melalui pengelolaan kunjungan, pemeriksaan, dan dokumentasi medis yang terorganisir.": "Support pediatric care through organized visit management, examinations, and medical documentation.",
  "Bantu pengelolaan kunjungan dan dokumentasi pelayanan kesehatan ibu dan kandungan.": "Support visit management and documentation for maternal and gynecological care.",
  "Dukung pengelolaan pemeriksaan dan dokumentasi pelayanan kardiologi dalam sistem klinik yang terintegrasi.": "Support cardiology examinations and care documentation in an integrated clinic system.",
  "Kelola aktivitas klinik mata dengan lebih terorganisir. TARAMEDIC mendukung proses pelayanan mulai dari pendaftaran pasien, pemeriksaan dokter, dokumentasi rekam medis, tindakan klinis, hingga pengelolaan farmasi.": "Organize eye clinic operations with support for registration, doctor examinations, medical records, clinical procedures, and pharmacy management.",
  "Dukung pengelolaan kunjungan, pemeriksaan, serta dokumentasi pelayanan dermatologi.": "Support visit management, examinations, and dermatology care documentation.",
  "Bantu pengelolaan dokumentasi pemeriksaan dan pelayanan neurologi.": "Support examination documentation and neurology services.",
  "Dukung pengelolaan administrasi, kunjungan, dan dokumentasi pelayanan THT.": "Support administration, visits, and documentation for ENT services.",
  "Dukung pengelolaan pemeriksaan, tindakan, dan rekam medis pasien gigi.": "Support dental examinations, procedures, and patient records.",
  "Bantu pengelolaan dokumentasi tindakan dan kebutuhan operasional pelayanan bedah.": "Support procedure documentation and operational needs for surgical services.",
  "Dukung pengelolaan kunjungan dan dokumentasi pelayanan rehabilitasi medik.": "Support visits and documentation for physical medicine and rehabilitation.",
  "Kelola berbagai bidang spesialisasi dalam satu sistem manajemen klinik.": "Manage multiple specialties in one clinic management system.",
  "Pemeriksaan pasien": "Patient examinations",
  "Rekam medis elektronik": "Electronic medical records",
  "Pengelolaan kunjungan pasien": "Patient visit management",
  "Dokumentasi pemeriksaan": "Examination documentation",
  "Dokumentasi pelayanan": "Care documentation",
  "Administrasi klinik": "Clinic administration",
  "Dokumentasi tindakan": "Procedure documentation",
  "Jadwal dan Kunjungan Pasien": "Patient Scheduling and Visits",
  "Tindakan Klinis": "Clinical Procedures",
  "Manajemen Farmasi": "Pharmacy Management",
  "Cakupan Menu TARAMEDIC": "TARAMEDIC Menu Coverage",
  "Pelayanan Pasien": "Patient Services",
  "Rekam Medis & Klinis": "Medical Records & Clinical Care",
  "Pelayanan Medis Lanjutan": "Advanced Medical Services",
  "Farmasi dan Optik": "Pharmacy and Optical Services",
  "Persediaan": "Inventory",
  "Keuangan": "Finance",
  "Administrasi & Pendukung": "Administration & Support",
  "Antrian": "Queue",
  "Pendaftaran": "Registration",
  "Rujukan": "Referrals",
  "Rekam Medis": "Medical Records",
  "RME Dokter Mata": "Ophthalmologist EMR",
  "Rawat Jalan": "Outpatient Care",
  "Rawat Inap": "Inpatient Care",
  "Operasi": "Surgery",
  "IGD": "Emergency Department",
  "Farmasi": "Pharmacy",
  "Optik": "Optical Services",
  "Kasir": "Cashier",
  "Akunting": "Accounting",
  "BPJS": "BPJS",
  "Administrator": "Administrator",
  "Klinik Umum": "General Practice Clinic",
  "Klinik Pratama Rawat Jalan": "Primary Care Outpatient Clinic",
  "Klinik Pratama Rawat Inap": "Primary Care Inpatient Clinic",
  "Mendukung pengelolaan pelayanan kesehatan primer sehari-hari.": "Support day-to-day primary care management.",
  "Membantu mengelola kunjungan dan pelayanan kesehatan gigi.": "Support dental visits and care management.",
  "Mendukung alur kunjungan dan pelayanan rawat jalan.": "Support outpatient visits and care workflows.",
  "Pengembangan dukungan rawat inap masih berlangsung.": "Inpatient support is still under development.",
  "Dukungan untuk Kebutuhan Klinik Pratama": "Support for Primary Care Clinics",
  "Kenali cakupan layanan yang dapat menjadi bagian dari pengelolaan klinik sehari-hari.": "Explore service areas that can support day-to-day clinic management.",
  "Arah Pengembangan": "Development Roadmap",
  "Membangun ekosistem digital rumah sakit yang saling terhubung": "Building a Connected Digital Hospital Ecosystem",
  "TARAMEDIC tengah menyiapkan solusi SIMRS / HIS untuk kebutuhan rumah sakit.": "TARAMEDIC is preparing a Hospital Management Information System (SIMRS/HIS) solution for hospitals.",
  "Informasi cakupan dan kesiapan produk akan diperbarui seiring kemajuan pengembangan.": "Information about product scope and readiness will be updated as development progresses.",
  "Dikembangkan dengan Memperhatikan Ekosistem Kesehatan Digital Indonesia": "Developed with Indonesia's Digital Health Ecosystem in Mind",
  "TARAMEDIC dikembangkan dengan memperhatikan perkembangan standar, regulasi, dan ekosistem teknologi kesehatan nasional untuk mendukung pengelolaan klinik yang semakin terhubung.": "TARAMEDIC's development takes national healthcare technology standards, regulations, and ecosystem developments into account to support more connected clinic management.",
  "Sistem informasi rujukan terintegrasi untuk mendukung koordinasi rujukan pasien.": "An integrated referral information system that supports patient referral coordination.",
  "SIRANAP dan SISRUTE merupakan bagian dari ekosistem Kementerian Kesehatan dan bukan pernyataan bahwa API keduanya telah terintegrasi dengan TARAMEDIC.": "SIRANAP and SISRUTE are part of the Ministry of Health ecosystem; this does not mean either API is integrated with TARAMEDIC.",
  "Administrasi dan pelayanan klaim JKN.": "JKN claim administration and services.",
  "Layanan antrean online peserta JKN.": "Online queue services for JKN participants.",
  "Informasi ketersediaan tempat tidur fasilitas kesehatan.": "Healthcare facility bed availability information.",
  "Data pasien, tenaga kesehatan, fasilitas kesehatan, obat, dan tindakan medis.": "Patient, healthcare professional, facility, medication, and medical procedure data.",
  "Informasi kunjungan dan aktivitas pelayanan kesehatan.": "Information about visits and healthcare services.",
  "Informasi diagnosis, pemeriksaan, tindakan, dan pelayanan klinis.": "Information about diagnoses, examinations, procedures, and clinical care.",
  "Referensi kode dan terminologi kesehatan, termasuk KFA.": "A reference for healthcare codes and terminology, including KFA.",
  "Empat kelompok tersebut adalah penyederhanaan informasi untuk kebutuhan komunikasi website, bukan nomenklatur modul resmi SATUSEHAT.": "These four groups simplify information for this website; they are not official SATUSEHAT module names.",
  "Pencatatan identitas pasien, pendaftaran kunjungan, dan pengelolaan antrean.": "Recording patient details, registering visits, and managing queues.",
  "Administrasi": "Administration",
  "Antrean Publik": "Public Queue",
  "Pemeriksaan Medis": "Medical Examination",
  "Pemeriksaan oleh dokter, dokumentasi klinis, dan pencatatan rekam medis elektronik (EMR).": "Doctor examinations, clinical documentation, and electronic medical record (EMR) entries.",
  "Pelayanan Klinis": "Clinical Services",
  "Pemeriksaan Penunjang": "Diagnostic Services",
  "Pemeriksaan laboratorium dan radiologi sesuai kebutuhan pasien.": "Laboratory and radiology tests based on patient needs.",
  "Pelayanan Farmasi": "Pharmacy Services",
  "Pengelolaan resep, penyiapan, dan pelayanan obat kepada pasien.": "Managing prescriptions, dispensing, and providing medication to patients.",
  "Pembayaran": "Payments",
  "Pencatatan transaksi dan penyelesaian administrasi pembayaran pasien.": "Recording transactions and completing patient payment administration.",
  "Tahapan alur pelayanan klinik": "Clinic care workflow stages",
  "Pilih tahap pelayanan": "Select a care stage",
  "ALUR PELAYANAN KLINIK": "CLINIC CARE WORKFLOW",
  "Setiap Tahapan, Terhubung Dalam Satu Ekosistem": "Every Stage, Connected in One Ecosystem",
  "TARAMEDIC mendukung berbagai tahapan pelayanan pasien, mulai dari pendaftaran, pemeriksaan medis, pemeriksaan penunjang, pelayanan farmasi, hingga pembayaran, yang terintegrasi dalam satu sistem.": "TARAMEDIC supports connected stages of patient care—from registration and medical examinations to diagnostic services, pharmacy, and payments—in one system.",
  "Tahap": "Stage",
  "Sesuai kebutuhan": "As needed",
  "Modul terkait": "Related modules",
  "Konsultasi Awal": "Initial Consultation",
  "Diskusi awal untuk memahami kebutuhan, kondisi operasional, dan tujuan digitalisasi fasilitas kesehatan.": "An initial discussion to understand the needs, operating context, and digitalization goals of the healthcare facility.",
  "Diskusi kebutuhan dan proses operasional.": "Discussing needs and operating processes.",
  "Identifikasi kendala yang dihadapi.": "Identifying current challenges.",
  "Pembahasan ruang lingkup implementasi.": "Discussing implementation scope.",
  "Identifikasi alur kerja, kebutuhan pengguna, serta ruang lingkup sistem yang akan diterapkan.": "Identifying workflows, user needs, and the scope of the system to be implemented.",
  "Identifikasi alur operasional.": "Mapping operational workflows.",
  "Pemetaan kebutuhan pengguna.": "Mapping user needs.",
  "Penentuan ruang lingkup sistem.": "Defining system scope.",
  "Penyusunan konfigurasi dan pendekatan implementasi berdasarkan hasil analisis kebutuhan.": "Preparing configuration and an implementation approach based on the needs assessment.",
  "Penyusunan pendekatan implementasi.": "Preparing the implementation approach.",
  "Penyesuaian konfigurasi sistem.": "Adjusting system configuration.",
  "Persiapan rencana penerapan.": "Preparing the rollout plan.",
  "Instalasi & Konfigurasi": "Installation & Configuration",
  "Persiapan sistem, pengaturan modul, parameter operasional, dan hak akses pengguna.": "Preparing the system, configuring modules and operational parameters, and setting user access.",
  "Instalasi dan persiapan sistem.": "System installation and preparation.",
  "Konfigurasi modul.": "Configuring modules.",
  "Pengaturan hak akses pengguna.": "Setting user access.",
  "Persiapan, pemetaan, dan pemindahan data yang telah disepakati ke dalam sistem.": "Preparing, mapping, and transferring agreed data into the system.",
  "Persiapan data.": "Preparing data.",
  "Pemetaan struktur data.": "Mapping data structures.",
  "Validasi hasil migrasi.": "Validating migration results.",
  "Pengujian & UAT": "Testing & UAT",
  "Verifikasi fungsi sistem dan evaluasi kesesuaian dengan kebutuhan operasional melalui User Acceptance Test.": "Verifying system functions and operational fit through User Acceptance Testing.",
  "Pengujian fungsi sistem.": "Testing system functions.",
  "Evaluasi kesesuaian kebutuhan.": "Evaluating fit against requirements.",
  "Dokumentasi hasil UAT sesuai proses yang berlaku.": "Documenting UAT results according to the applicable process.",
  "Pelatihan Pengguna": "User Training",
  "Pembekalan penggunaan sistem berdasarkan peran dan tanggung jawab masing-masing pengguna.": "Training users to operate the system according to their roles and responsibilities.",
  "Pengenalan fungsi sistem.": "Introducing system functions.",
  "Pelatihan berdasarkan peran.": "Role-based training.",
  "Simulasi penggunaan sistem.": "System-use simulations.",
  "Go-Live": "Go-Live",
  "Aktivasi sistem untuk mendukung operasional fasilitas kesehatan sesuai jadwal implementasi.": "Activating the system to support healthcare facility operations according to the implementation schedule.",
  "Persiapan operasional.": "Preparing for operations.",
  "Aktivasi penggunaan sistem.": "Activating system use.",
  "Pemantauan awal operasional.": "Monitoring initial operations.",
  "Pendampingan Pasca Go-Live": "Post-Go-Live Support",
  "Dukungan teknis dan pemeliharaan sistem untuk membantu menjaga keberlangsungan operasional.": "Technical support and system maintenance to help keep operations running.",
  "Pendampingan penggunaan sistem.": "Supporting system use.",
  "Penanganan kendala teknis.": "Resolving technical issues.",
  "Pemeliharaan sistem sesuai ketentuan layanan.": "Maintaining the system according to service terms.",
  "Persiapan": "Preparation",
  "Validasi & Kesiapan": "Validation & Readiness",
  "Operasional": "Operations",
  "Pasca Implementasi": "Post-Implementation",
  "Tahap 01 – 03": "Stages 01–03",
  "Tahap 04 – 05": "Stages 04–05",
  "Tahap 06 – 07": "Stages 06–07",
  "Tahap 08": "Stage 08",
  "Tahap 09": "Stage 09",
  "Pemeriksaan penunjang dan pelayanan farmasi dilakukan sesuai dengan kebutuhan pasien dan instruksi tenaga medis.": "Diagnostic and pharmacy services are provided according to patient needs and instructions from healthcare professionals.",
  "Paket yang diminati:": "Plan of interest:",
  ". Paket ini juga dicantumkan pada pesan konsultasi dan dapat Anda ubah.": ". This plan will also be included in your consultation message, and you can change it.",
  "Workflow": "Workflow",
  "FAQ": "FAQ",
  "Rekomendasi": "Recommended",
  "Lingkup paket dikonfirmasi melalui konsultasi dan asesmen kebutuhan.": "Plan scope is confirmed through consultation and a needs assessment.",
};

for (const [source, translation] of Object.entries(englishPublicCopy)) {
  if (!(source in englishCopy)) englishCopy[source] = translation;
}

export function translateCopy(value: string, locale: Locale) {
  if (locale === "id") return value;
  const trimmed = value.trim();
  const normalized = trimmed.replace(/\s+/g, " ");
  const translated = englishCopy[normalized];
  if (translated) return value.replace(trimmed, translated);

  const workflowLabel = normalized.match(/^Pilih tahap (\d+): (.+)$/);
  if (workflowLabel) {
    const [, number, title] = workflowLabel;
    return value.replace(trimmed, `Select stage ${number}: ${englishCopy[title] ?? title}`);
  }

  const packageConsultation = normalized.match(/^Konsultasi Paket (.+)$/);
  if (packageConsultation) {
    const [, name] = packageConsultation;
    return value.replace(
      trimmed,
      `Discuss the ${englishCopy[name] ?? name} plan`,
    );
  }

  const unpublishedDetail = normalized.match(/^Detail (.+) belum dipublikasikan$/);
  if (unpublishedDetail) {
    const [, title] = unpublishedDetail;
    return value.replace(
      trimmed,
      `${englishCopy[title] ?? title} details have not been published`,
    );
  }

  const assessmentLabel = normalized.match(
    /^Sesuai asesmen untuk (.+)\. Tampilkan penjelasan\.$/,
  );
  if (assessmentLabel) {
    const [, moduleLabel] = assessmentLabel;
    return value.replace(
      trimmed,
      `Subject to assessment for ${englishCopy[moduleLabel] ?? moduleLabel}. Show an explanation.`,
    );
  }

  const dynamicPrefixes: Array<[string, string]> = [
    ["Pilih tahap ", "Select stage "],
    ["Tampilkan detail ", "Show details for"],
    ["Perbesar screenshot ", "Enlarge screenshot for"],
    ["Lihat Cakupan Integrasi ", "View Related Coverage for"],
    ["Modul dalam ", "Modules in"],
    ["Area logo ", "Logo area for"],
    ["Tampilan aplikasi TARAMEDIC — ", "TARAMEDIC application screenshot —"],
    ["Screenshot aplikasi: ", "Application screenshot:"],
    ["Pilih paket ", "Select plan"],
    ["Paket dipilih ", "Selected plan"],
    ["Sesuai asesmen untuk ", "Subject to assessment for"],
  ];
  const dynamicPrefix = dynamicPrefixes.find(([source]) => normalized.startsWith(source));
  if (dynamicPrefix) {
    const [source, target] = dynamicPrefix;
    const suffix = normalized.slice(source.length);
    const translatedSuffix = englishCopy[suffix] ?? suffix;
    return value.replace(trimmed, `${target} ${translatedSuffix}`.trim());
  }

  return value;
}

const translatableAttributes = new Set([
  "aria-label",
  "placeholder",
  "title",
  "alt",
  "aria-description",
  "eyebrow",
  "desc",
  "description",
  "label",
  "subtitle",
  "text",
]);

function translateValue(value: unknown, locale: Locale): unknown {
  if (typeof value === "string") return translateCopy(value, locale);
  if (Array.isArray(value)) return value.map((item) => translateValue(item, locale));
  if (value && typeof value === "object" && !isValidElement(value)) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, translateValue(item, locale)]));
  }
  return value;
}

export function stripTerminalHeadingPeriod(value: string) {
  return value.replace(/\.(\s*)$/, "$1");
}

function stripPeriodFromLastHeadingText(node: ReactNode): { node: ReactNode; changed: boolean } {
  if (typeof node === "string") {
    const cleaned = stripTerminalHeadingPeriod(node);
    return { node: cleaned, changed: cleaned !== node };
  }
  if (Array.isArray(node)) {
    const children = [...node];
    for (let index = children.length - 1; index >= 0; index -= 1) {
      const result = stripPeriodFromLastHeadingText(children[index]);
      if (result.changed) {
        children[index] = result.node;
        return { node: children, changed: true };
      }
    }
    return { node, changed: false };
  }
  if (isValidElement<Record<string, unknown>>(node) && node.props.children !== undefined) {
    const result = stripPeriodFromLastHeadingText(node.props.children as ReactNode);
    if (result.changed) return { node: cloneElement(node, { children: result.node }), changed: true };
  }
  return { node, changed: false };
}

function translateNode(node: ReactNode, locale: Locale): ReactNode {
  if (typeof node === "string") return translateCopy(node, locale);
  if (Array.isArray(node)) return Children.map(node, (child) => translateNode(child, locale));
  if (!isValidElement<Record<string, unknown>>(node)) return node;

  const isHeadingElement = typeof node.type === "string" && /^h[1-6]$/i.test(node.type);
  const props: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(node.props)) {
    if (key === "children") {
      const children = translateNode(value as ReactNode, locale);
      props.children = isHeadingElement ? stripPeriodFromLastHeadingText(children).node : children;
    }
    else if (translatableAttributes.has(key) && typeof value === "string") props[key] = translateCopy(value, locale);
    else props[key] = translateValue(value, locale);
  }
  return cloneElement(node, props);
}

export function LocalizedTree({ children }: { children: ReactNode }) {
  const locale = useLocale();
  return <>{translateNode(children, locale)}</>;
}

export function useLocalizedLocation() {
  return useLocation();
}
