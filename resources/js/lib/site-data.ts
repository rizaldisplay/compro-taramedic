export type NavDropdown = "solutions" | "products";
export type NavItem = { label: string; href: string; dropdown?: NavDropdown };
export const NAV: NavItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Produk", href: "/produk" },
  { label: "Skema Pengadaan", href: "/harga" },
  { label: "Tentang Kami", href: "/tentang-kami" },
];

export type Solution = { slug: string; title: string; short: string; needs: string[]; capabilities: string[]; workflow: string[] };

export const SOLUTIONS: Solution[] = [
  {
    slug: "klinik-utama", title: "Klinik Utama",
    short: "Fasilitas pelayanan kesehatan yang menyelenggarakan pelayanan kesehatan lanjutan, termasuk spesialistik dan subspesialistik. Kesesuaian kapabilitas sistem perlu diverifikasi.",
    needs: ["Pelayanan spesialistik dan/atau subspesialistik sesuai kemampuan fasilitas dan perizinan."],
    capabilities: ["Pelayanan Pasien", "Pelayanan Klinis", "Dukungan", "Administrasi dan Manajemen"],
    workflow: [],
  },
  {
    slug: "klinik-pratama", title: "Klinik Pratama",
    short: "Fasilitas pelayanan kesehatan tingkat pertama yang menyelenggarakan pelayanan kesehatan primer. Status kapabilitas sistem perlu diverifikasi.",
    needs: ["Pelayanan medik dasar dan pelayanan lain sesuai kompetensi, perizinan, serta kemampuan fasilitas."],
    capabilities: ["Pelayanan Pasien", "Pelayanan Klinis", "Dukungan", "Administrasi dan Manajemen"],
    workflow: [],
  },
  {
    slug: "simrs-his", title: "Rumah Sakit — SIMRS / HIS",
    short: "Solusi sistem informasi rumah sakit masih dalam tahap pengembangan. Belum tersedia untuk digunakan secara operasional.",
    needs: ["Informasi ruang lingkup SIMRS / HIS dapat diminta kepada tim TARAMEDIC."],
    capabilities: [],
    workflow: [],
  },
];

export const PRODUCT_CATEGORIES = [
  { slug: "patient-administration", title: "Patient Administration", icon: "users" },
  { slug: "clinical-management-emr", title: "Clinical Management & EMR", icon: "stethoscope" },
  { slug: "laboratory-management", title: "Laboratory Management", icon: "flask" },
  { slug: "radiology-management", title: "Radiology Management", icon: "scan" },
  { slug: "pharmacy-cashier", title: "Pharmacy & Cashier", icon: "pill" },
  { slug: "inventory-procurement", title: "Inventory & Procurement", icon: "package" },
  { slug: "master-data-organization-workforce", title: "Master Data, Organization & Workforce", icon: "network" },
  { slug: "clinic-management-reporting", title: "Clinic Management & Reporting", icon: "chart" },
  { slug: "approval-governance", title: "Approval & Governance", icon: "shield" },
  { slug: "system-administration-public-devices", title: "System Administration & Public Devices", icon: "monitor" },
] as const;

export const CUSTOMIZATION = [
  { title: "Workflow", desc: "Penyesuaian urutan dan tahapan alur kerja agar sesuai dengan praktik pelayanan di klinik Anda." },
  { title: "Form dan Master Data", desc: "Penyesuaian formulir, isian, dan struktur master data sesuai kebutuhan operasional." },
  { title: "Modul", desc: "Pemilihan dan penyesuaian modul yang relevan dengan jenis serta skala klinik." },
  { title: "Laporan", desc: "Penyesuaian format dan isi laporan untuk kebutuhan internal manajemen." },
  { title: "Branding", desc: "Penyesuaian identitas visual klinik pada dokumen dan tampilan tertentu." },
  { title: "Integrasi API", desc: "Kajian kebutuhan integrasi dengan sistem lain melalui API, setelah kelayakan teknis dikonfirmasi." },
];

export const IMPLEMENTATION = [
  { title: "Konsultasi", desc: "Diskusi awal untuk memahami kondisi, tantangan, dan tujuan klinik." },
  { title: "Analisis Kebutuhan", desc: "Pemetaan alur kerja, peran pengguna, dan kebutuhan data." },
  { title: "Perancangan Solusi", desc: "Penyusunan rancangan modul, konfigurasi, dan rencana kerja." },
  { title: "Instalasi dan Konfigurasi", desc: "Penyiapan sistem dan konfigurasi sesuai rancangan yang disepakati." },
  { title: "Migrasi Data", desc: "Pemindahan data awal yang diperlukan secara terencana dan tervalidasi." },
  { title: "Pengujian dan UAT", desc: "Pengujian bersama tim klinik untuk memastikan alur berjalan sesuai harapan." },
  { title: "Pelatihan", desc: "Pelatihan pengguna sesuai peran masing-masing." },
  { title: "Go-live", desc: "Mulai digunakan dalam operasional dengan pendampingan." },
  { title: "Support dan Maintenance", desc: "Dukungan lanjutan dan pemeliharaan sistem setelah go-live." },
];

export const ARTICLE_CATEGORIES = [
  "Digitalisasi Klinik", "Tips Klinik", "Manajemen Klinik", "Rekam Medis Elektronik",
  "Integrasi dan Interoperabilitas", "Farmasi dan Persediaan", "Keuangan Klinik", "Pengalaman Pasien", "Teknologi dan Keamanan Informasi",
];

export const DEFAULT_FAQ = [
  { q: "Bagaimana cara menjadwalkan demo TARAMEDIC?", a: "Isi formulir Request Demo. Permintaan akan dicatat di CMS untuk ditinjau administrator. Jadwal perlu dikonfirmasi setelah peninjauan." },
  { q: "Apakah TARAMEDIC dapat disesuaikan dengan kebutuhan klinik kami?", a: "Penyesuaian dapat didiskusikan pada tahap konsultasi dan analisis kebutuhan. Setiap kustomisasi dikonfirmasi setelah kelayakan teknisnya dikaji." },
  { q: "Berapa lama waktu implementasi?", a: "Durasi implementasi bergantung pada ruang lingkup, jumlah modul, dan kesiapan data. Estimasi diberikan setelah analisis kebutuhan." },
  { q: "Apakah TARAMEDIC mendukung klinik dengan banyak cabang?", a: "Kebutuhan multi cabang dapat dibahas bersama tim kami, termasuk struktur organisasi, hak akses, dan pelaporan." },
];

export const CLINIC_TYPES = ["Klinik Utama", "Klinik Pratama", "Rumah Sakit", "Lainnya"] as const;
export const NEEDS = ["Pendaftaran & Antrean", "Rekam Medis Elektronik", "Laboratorium", "Radiologi", "Farmasi & Kasir", "Persediaan & Pengadaan", "Laporan Manajemen", "Multi Cabang", "Kustomisasi", "Lainnya"];
