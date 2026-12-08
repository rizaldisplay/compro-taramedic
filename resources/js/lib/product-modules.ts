import {
  BarChart3,
  Building2,
  ClipboardCheck,
  ClipboardList,
  CreditCard,
  Database,
  FileText,
  FlaskConical,
  HeartPulse,
  Info,
  LayoutDashboard,
  ListOrdered,
  Package,
  Pill,
  ScanLine,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Stethoscope,
  Users,
  type LucideIcon,
} from "lucide-react";

export type ProductModule = {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  children?: string[];
};

export type ProductModuleCategory = {
  slug: string;
  title: string;
  icon: LucideIcon;
  modules: ProductModule[];
};

export const PRODUCT_MODULE_CATEGORIES: ProductModuleCategory[] = [
  {
    slug: "pelayanan-pasien",
    title: "Pelayanan Pasien",
    icon: Users,
    modules: [
      {
        slug: "dasbor",
        title: "Dasbor",
        icon: LayoutDashboard,
        description:
          "Ringkasan aktivitas klinik dalam satu tampilan untuk membantu tim melihat informasi operasional yang relevan.",
      },
      {
        slug: "administrasi",
        title: "Administrasi",
        icon: ClipboardList,
        description:
          "Mendukung pengelolaan proses administrasi klinik dan pencatatan layanan secara lebih teratur.",
      },
      {
        slug: "antrean-publik",
        title: "Antrean Publik",
        icon: ListOrdered,
        description:
          "Membantu mengatur alur antrean dan pemanggilan pasien sesuai konfigurasi klinik.",
        children: ["Mesin Antrean", "Layar Antrean"],
      },
      {
        slug: "pelayanan-klinis",
        title: "Pelayanan Klinis",
        icon: HeartPulse,
        description:
          "Mendukung pencatatan proses pelayanan klinis sesuai alur dan kewenangan yang ditetapkan.",
        children: ["Pemeriksaan Perawat", "Pemeriksaan Dokter", "Tindakan Klinis"],
      },
      {
        slug: "farmasi",
        title: "Farmasi",
        icon: Pill,
        description:
          "Mendukung pengelolaan alur pelayanan farmasi dan pencatatan terkait persediaan obat.",
        children: ["Pelayanan Resep"],
      },
      {
        slug: "laboratorium",
        title: "Laboratorium",
        icon: FlaskConical,
        description:
          "Mendukung proses dan dokumentasi layanan laboratorium sesuai konfigurasi fasilitas.",
      },
      {
        slug: "radiologi",
        title: "Radiologi",
        icon: ScanLine,
        description:
          "Mendukung pencatatan alur layanan radiologi dan keterkaitan hasil pemeriksaan.",
      },
      {
        slug: "kasir",
        title: "Kasir",
        icon: CreditCard,
        description:
          "Membantu pencatatan proses transaksi layanan klinik sesuai pengaturan yang berlaku.",
      },
    ],
  },
  {
    slug: "manajemen-persetujuan",
    title: "Manajemen Persetujuan",
    icon: ClipboardCheck,
    modules: [
      {
        slug: "pusat-persetujuan",
        title: "Pusat Persetujuan",
        icon: ClipboardCheck,
        description:
          "Membantu meninjau dan menindaklanjuti permintaan persetujuan dalam satu alur kerja.",
        children: ["Kotak Persetujuan", "Alur Persetujuan"],
      },
    ],
  },
  {
    slug: "logistik-pengadaan",
    title: "Logistik & Pengadaan",
    icon: ShoppingCart,
    modules: [
      {
        slug: "pembelian-pengadaan",
        title: "Pembelian & Pengadaan",
        icon: ShoppingCart,
        description:
          "Mendukung pencatatan kebutuhan pembelian dan proses pengadaan klinik.",
      },
      {
        slug: "persediaan",
        title: "Persediaan",
        icon: Package,
        description:
          "Membantu memantau pencatatan stok dan pergerakan persediaan.",
      },
    ],
  },
  {
    slug: "laporan-informasi-klinik",
    title: "Laporan & Informasi Klinik",
    icon: BarChart3,
    modules: [
      {
        slug: "laporan",
        title: "Laporan",
        icon: BarChart3,
        description:
          "Menyajikan ringkasan dan laporan berdasarkan data operasional yang tersedia.",
      },
      {
        slug: "informasi-klinik",
        title: "Informasi Klinik",
        icon: Info,
        description:
          "Mengelola informasi organisasi dan operasional klinik untuk mendukung kebutuhan layanan.",
      },
    ],
  },
  {
    slug: "master-data",
    title: "Master Data",
    icon: Database,
    modules: [
      {
        slug: "master-data-pasien",
        title: "Master Data Pasien",
        icon: Users,
        description:
          "Mendukung pengelolaan data identitas pasien secara terstruktur.",
      },
      {
        slug: "master-radiologi",
        title: "Master Radiologi",
        icon: ScanLine,
        description:
          "Mengelola referensi yang digunakan dalam layanan radiologi.",
      },
      {
        slug: "master-klinis",
        title: "Master Klinis",
        icon: Stethoscope,
        description:
          "Mengelola referensi klinis yang digunakan sesuai konfigurasi fasilitas.",
      },
      {
        slug: "master-tindakan",
        title: "Master Tindakan",
        icon: ClipboardCheck,
        description:
          "Mengelola daftar tindakan yang digunakan dalam pencatatan pelayanan.",
      },
      {
        slug: "master-layanan",
        title: "Master Layanan",
        icon: FileText,
        description:
          "Mengelola referensi layanan yang tersedia di klinik.",
      },
      {
        slug: "master-laboratorium",
        title: "Master Laboratorium",
        icon: FlaskConical,
        description:
          "Mengelola referensi pemeriksaan laboratorium yang digunakan oleh fasilitas.",
      },
      {
        slug: "master-data-farmasi",
        title: "Master Data Farmasi",
        icon: Pill,
        description:
          "Mengelola referensi farmasi sesuai kebutuhan operasional klinik.",
      },
      {
        slug: "organisasi",
        title: "Organisasi",
        icon: Building2,
        description:
          "Mendukung pengaturan struktur organisasi dan unit kerja.",
      },
      {
        slug: "sdmk",
        title: "SDMK",
        icon: Users,
        description:
          "Mengelola data sumber daya manusia kesehatan sesuai struktur dan kewenangan.",
      },
    ],
  },
  {
    slug: "sistem",
    title: "Sistem",
    icon: Settings,
    modules: [
      {
        slug: "pengguna-hak-akses",
        title: "Pengguna & Hak Akses",
        icon: ShieldCheck,
        description:
          "Mengatur pengguna dan hak akses sesuai peran serta ruang lingkup kerja.",
      },
      {
        slug: "pengaturan",
        title: "Pengaturan",
        icon: Settings,
        description:
          "Mengelola konfigurasi sistem yang tersedia untuk mendukung operasional klinik.",
      },
    ],
  },
];

export const PRODUCT_MODULES = PRODUCT_MODULE_CATEGORIES.flatMap((category) =>
  category.modules.map((module) => ({
    ...module,
    categorySlug: category.slug,
    categoryTitle: category.title,
  })),
);
