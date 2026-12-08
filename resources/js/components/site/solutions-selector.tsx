import { useId, useRef, useState, type KeyboardEvent } from "react";
import { LocalizedLink as Link } from "@/lib/i18n";
import { LocalizedTree } from "@/lib/i18n";
import {
  ArrowRight,
  Banknote,
  BedDouble,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  Eye,
  FileText,
  Hospital,
  Info,
  LayoutGrid,
  MapPin,
  Smile,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { HealthIcon, type HealthIconName } from "./health-icon";
import { SpecialtyAnatomyIcon } from "./specialty-anatomy-icon";
import "./solutions-selector.css";

type CategoryId = "klinik-utama" | "klinik-pratama" | "rumah-sakit";
type ProductStatus = "Dalam Tahap Pengembangan" | "Siap Rilis";

type Category = {
  id: CategoryId;
  label: string;
  icon: LucideIcon;
  badge?: "Fokus Utama" | ProductStatus;
};

type Specialty = {
  id: string;
  label: string;
  healthIcon: HealthIconName;
  description: string;
  support: string[];
};

const categories: Category[] = [
  { id: "klinik-utama", label: "Klinik Utama", icon: Hospital, badge: "Dalam Tahap Pengembangan" },
  { id: "klinik-pratama", label: "Klinik Pratama", icon: Building2, badge: "Siap Rilis" },
  { id: "rumah-sakit", label: "Rumah Sakit", icon: Hospital, badge: "Dalam Tahap Pengembangan" },
];

const specialtyFields: Specialty[] = [
  {
    id: "penyakit-dalam",
    label: "Penyakit Dalam",
    healthIcon: "stomach",
    description: "Dukung pengelolaan pemeriksaan dan rekam medis pasien dewasa dengan pencatatan pelayanan yang lebih terstruktur.",
    support: ["Pemeriksaan pasien", "Rekam medis elektronik"],
  },
  {
    id: "kesehatan-anak",
    label: "Kesehatan Anak",
    healthIcon: "boy-0105y",
    description: "Dukung pelayanan kesehatan anak melalui pengelolaan kunjungan, pemeriksaan, dan dokumentasi medis yang terorganisir.",
    support: ["Pengelolaan kunjungan pasien", "Dokumentasi pemeriksaan"],
  },
  {
    id: "obstetri-ginekologi",
    label: "Kebidanan dan Kandungan",
    healthIcon: "female-reproductive-system",
    description: "Bantu pengelolaan kunjungan dan dokumentasi pelayanan kesehatan ibu dan kandungan.",
    support: ["Pengelolaan kunjungan pasien", "Dokumentasi pelayanan"],
  },
  {
    id: "jantung-pembuluh-darah",
    label: "Jantung dan Pembuluh Darah",
    healthIcon: "heart-organ",
    description: "Dukung pengelolaan pemeriksaan dan dokumentasi pelayanan kardiologi dalam sistem klinik yang terintegrasi.",
    support: ["Pemeriksaan pasien", "Dokumentasi pelayanan"],
  },
  {
    id: "kesehatan-mata",
    label: "Mata",
    healthIcon: "eye",
    description: "Kelola aktivitas klinik mata dengan lebih terorganisir. TARAMEDIC mendukung proses pelayanan mulai dari pendaftaran pasien, pemeriksaan dokter, dokumentasi rekam medis, tindakan klinis, hingga pengelolaan farmasi.",
    support: [
      "Jadwal dan Kunjungan Pasien",
      "Rekam Medis Elektronik",
      "Tindakan Klinis",
      "Manajemen Farmasi",
    ],
  },
  {
    id: "dermatologi-venereologi-estetika",
    label: "Kulit dan Kelamin",
    healthIcon: "dermatology",
    description: "Dukung pengelolaan kunjungan, pemeriksaan, serta dokumentasi pelayanan dermatologi.",
    support: ["Pengelolaan kunjungan pasien", "Dokumentasi pemeriksaan"],
  },
  {
    id: "neurologi",
    label: "Saraf",
    healthIcon: "neurology",
    description: "Bantu pengelolaan dokumentasi pemeriksaan dan pelayanan neurologi.",
    support: ["Pemeriksaan pasien", "Rekam medis elektronik"],
  },
  {
    id: "tht-kl",
    label: "Telinga Hidung Tenggorok (THT)",
    healthIcon: "ear",
    description: "Dukung pengelolaan administrasi, kunjungan, dan dokumentasi pelayanan telinga, hidung, dan tenggorok.",
    support: ["Pengelolaan kunjungan pasien", "Administrasi klinik"],
  },
  {
    id: "kedokteran-gigi-spesialistik",
    label: "Gigi dan Mulut",
    healthIcon: "tooth",
    description: "Dukung pengelolaan pemeriksaan, tindakan, dan rekam medis pasien gigi.",
    support: ["Dokumentasi pemeriksaan", "Tindakan klinis"],
  },
  {
    id: "bedah",
    label: "Bedah",
    healthIcon: "kidneys",
    description: "Bantu pengelolaan dokumentasi tindakan dan kebutuhan operasional pelayanan bedah.",
    support: ["Dokumentasi tindakan", "Administrasi klinik"],
  },
  {
    id: "kedokteran-fisik-rehabilitasi",
    label: "Rehabilitasi Medik",
    healthIcon: "joints",
    description: "Dukung pengelolaan kunjungan dan dokumentasi pelayanan rehabilitasi medik.",
    support: ["Pengelolaan kunjungan pasien", "Dokumentasi pelayanan"],
  },
  {
    id: "multi-spesialis",
    label: "Multi-Spesialis",
    healthIcon: "body",
    description: "Dukungan berbagai bidang spesialisasi mengikuti cakupan modul yang tersedia.",
    support: ["Pengelolaan berbagai bidang layanan", "Administrasi klinik"],
  },
];

const ophthalmologyCoverageGroups: {
  title: string;
  icon: LucideIcon;
  items: { label: string }[];
}[] = [
  {
    title: "Pelayanan Pasien",
    icon: CalendarDays,
    items: [{ label: "Antrian" }, { label: "Pendaftaran" }, { label: "Rujukan" }],
  },
  {
    title: "Rekam Medis Klinis",
    icon: FileText,
    items: [{ label: "Rekam Medis" }, { label: "Rekam Medis Elektronik Dokter Mata" }, { label: "Rawat Jalan" }],
  },
  {
    title: "Pelayanan Medis Lanjutan",
    icon: Stethoscope,
    items: [{ label: "Rawat Inap" }, { label: "Operasi" }, { label: "Instalasi Gawat Darurat" }],
  },
  {
    title: "Layanan Farmasi Optik",
    icon: Eye,
    items: [{ label: "Farmasi" }, { label: "Optik" }],
  },
  {
    title: "Persediaan",
    icon: LayoutGrid,
    items: [{ label: "Persediaan" }],
  },
  {
    title: "Keuangan",
    icon: Banknote,
    items: [{ label: "Kasir" }, { label: "Akunting" }],
  },
  {
    title: "Administrasi Pendukung",
    icon: Building2,
    items: [{ label: "BPJS" }, { label: "Administrator" }, { label: "RO" }],
  },
];

const productIntro: Record<CategoryId, {
  title: string;
  headline: string;
  description: string[];
  status: ProductStatus;
  statusTone: "development" | "ready";
  infoTitle: "Informasi Pengembangan" | "Informasi Kesiapan Integrasi";
  infoText: string;
  icon: LucideIcon;
}> = {
  "klinik-utama": {
    title: "TARAMEDIC Klinik Utama",
    headline: "Pengelolaan Pelayanan Klinik Utama",
    description: [
      "Solusi untuk mendukung pengelolaan pelayanan medis, rekam medis elektronik, tindakan klinis, farmasi, persediaan, administrasi, dan pelaporan.",
    ],
    status: "Dalam Tahap Pengembangan",
    statusTone: "development",
    infoTitle: "Informasi Pengembangan",
    infoText:
      "Basis sistem inti dikembangkan secara terpusat. Penyesuaian spesialisasi mencakup pengembangan fitur, alur pemeriksaan, formulir klinis, dokumen medis, serta kebutuhan operasional khusus tanpa harus membangun ulang sistem inti.",
    icon: Hospital,
  },
  "klinik-pratama": {
    title: "TARAMEDIC Klinik Pratama",
    headline: "Pengelolaan Klinik Pratama",
    description: [
      "TARAMEDIC menyediakan sistem informasi untuk mendukung proses administrasi dan pelayanan Klinik Pratama, mulai dari pendaftaran, pemeriksaan medis, pencatatan rekam medis elektronik, pengelolaan farmasi, hingga pembayaran.",
    ],
    status: "Siap Rilis",
    statusTone: "ready",
    infoTitle: "Informasi Kesiapan Integrasi",
    infoText:
      "Sistem inti telah siap memasuki tahap implementasi. Integrasi BPJS Kesehatan dan Platform SATUSEHAT masih dalam tahap persiapan, mengikuti persyaratan teknis, administratif, legalitas, serta persetujuan instansi terkait.",
    icon: Building2,
  },
  "rumah-sakit": {
    title: "TARAMEDIC SIMRS / HIS",
    headline: "Sistem Informasi Manajemen Rumah Sakit",
    description: [
      "TARAMEDIC tengah mengembangkan solusi sistem informasi rumah sakit untuk mendukung pengelolaan administrasi, pelayanan medis, dan operasional rumah sakit.",
    ],
    status: "Dalam Tahap Pengembangan",
    statusTone: "development",
    infoTitle: "Informasi Pengembangan",
    infoText:
      "Pengembangan dilakukan secara bertahap mencakup pelayanan gawat darurat, rawat jalan, rawat inap, penunjang medis, farmasi, keuangan, serta manajemen rumah sakit. Cakupan modul, integrasi, dan konfigurasi disesuaikan dengan klasifikasi, kapasitas, kebutuhan operasional, serta kesepakatan implementasi rumah sakit.",
    icon: Hospital,
  },
};

const pratamaSegments: {
  title: string;
  description: string;
  icon: LucideIcon;
  badge?: string;
}[] = [
  {
    title: "Pelayanan Umum",
    description: "Mendukung pencatatan kunjungan dan pelayanan kesehatan umum.",
    icon: Stethoscope,
  },
  {
    title: "Pelayanan Kedokteran Gigi",
    description: "Mendukung pencatatan kunjungan dan proses pelayanan kesehatan gigi.",
    icon: Smile,
  },
  {
    title: "Pelayanan Rawat Jalan",
    description: "Mendukung proses pendaftaran, pemeriksaan, dan pencatatan pelayanan rawat jalan.",
    icon: CalendarDays,
  },
  {
    title: "Pelayanan Rawat Inap",
    description: "Fitur rawat inap masih dalam tahap pengembangan.",
    icon: BedDouble,
    badge: "Dalam Tahap Pengembangan",
  },
  {
    title: "Pengelolaan Multi-Lokasi",
    description: "Mendukung pengelolaan operasional beberapa lokasi melalui satu sistem, sesuai ketersediaan fitur.",
    icon: MapPin,
  },
];

function DemoLink({
  categoryId,
  className = "",
  variant = "primary",
}: {
  categoryId: CategoryId;
  className?: string;
  variant?: "primary" | "secondary";
}) {
  const isSecondary = variant === "secondary";
  const buttonClassName = isSecondary
    ? "inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[9px] border border-[#01A5D0] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#102D49] transition-colors duration-150 hover:bg-[#F4FBFD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2"
    : "inline-flex min-h-10 items-center justify-center gap-2 rounded-[9px] bg-[#01A5D0] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-[#078FB4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2";

  return (
    <LocalizedTree>
    <Link
      href="/request-demo"
      data-testid={isSecondary ? `link-solution-demo-secondary-${categoryId}` : `link-solution-demo-${categoryId}`}
      className={`${buttonClassName} ${className}`}
    >
      <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{categoryId === "rumah-sakit" ? "Hubungi Tim TARAMEDIC" : "Jadwalkan Demo"}</span>
      {!isSecondary && <ArrowRight className="ml-auto h-4 w-4 shrink-0" aria-hidden="true" />}
    </Link>
    </LocalizedTree>
  );
}

export function SolutionsSelector({
  order = 3,
  showIntro = true,
  mobileRedesign = false,
  productCtaRevision = false,
  initialCategory = "klinik-utama",
  initialSpecialtyIds = ["kesehatan-mata"],
  className = "",
  brandBackground = false,
  lightBackground = false,
}: {
  order?: number;
  showIntro?: boolean;
  mobileRedesign?: boolean;
  productCtaRevision?: boolean;
  initialCategory?: CategoryId;
  initialSpecialtyIds?: string[];
  className?: string;
  brandBackground?: boolean;
  lightBackground?: boolean;
}) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>(initialCategory);
  const [selectedSpecialtyId, setSelectedSpecialtyId] = useState<string | null>(initialSpecialtyIds[0] ?? null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeProduct = productIntro[activeCategory];
  const ProductIcon = activeProduct.icon;
  const categoryNavigationClassName = mobileRedesign
    ? `grid grid-cols-1 gap-2.5 overflow-visible border-0 bg-transparent p-0 md:grid-cols-3 md:gap-3 lg:grid lg:grid-cols-3 lg:gap-2 lg:overflow-visible lg:border lg:bg-white lg:p-1.5 ${
        brandBackground
          ? "lg:rounded-[16px] lg:border-[#DCEAF0]"
          : "lg:rounded-[14px] lg:border-[#DCEAF2] lg:shadow-[0_8px_24px_-20px_rgba(16,45,73,.35)]"
      }`
    : `flex gap-2 overflow-x-auto border bg-white p-1.5 focus-within:ring-2 focus-within:ring-[#01A5D0]/30 md:grid md:grid-cols-3 md:overflow-visible ${
        brandBackground
          ? "rounded-[16px] border-[#DCEAF0]"
          : "rounded-[14px] border-[#DCEAF2] shadow-[0_8px_24px_-20px_rgba(16,45,73,.35)]"
      }`;

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % categories.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + categories.length) % categories.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = categories.length - 1;
    if (nextIndex === null) return;

    event.preventDefault();
    setActiveCategory(categories[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <LocalizedTree>
    <section
      className={`relative scroll-mt-24 ${brandBackground ? "tm-solutions-brand-background isolate overflow-hidden" : "bg-[#F3F9FC]"} ${lightBackground ? "tm-solutions-faq-background" : ""} ${mobileRedesign ? "tm-solutions-mobile-redesign" : ""} ${showIntro ? "py-12 sm:py-14 lg:py-16" : "py-8 sm:py-10"} ${className}`}
      style={{ order }}
      id="solutions-ecosystem"
      aria-labelledby="solutions-selector-title"
      data-testid="section-solutions-ecosystem"
    >
      <div className="tm-container relative z-10">
        {showIntro ? (
          <header className="mx-auto max-w-[790px] text-center">
            <p className={`text-[12px] font-bold uppercase tracking-[.16em] ${brandBackground && !lightBackground ? "text-white" : "text-[#01A5D0]"}`}>
              EKOSISTEM PRODUK TARAMEDIC
            </p>
            <h2
              id="solutions-selector-title"
              className={`mt-2 text-[27px] font-bold leading-[1.16] tracking-[-.02em] sm:text-[34px] lg:text-[38px] ${brandBackground && !lightBackground ? "text-white" : "text-[#102D4D]"}`}
            >
              Solusi Teknologi Fasilitas Kesehatan
            </h2>
            <p className={`mt-3 max-w-[760px] text-[14px] leading-[1.7] sm:text-[15px] ${brandBackground && !lightBackground ? "text-white" : "text-[#526A83]"}`}>
              Perpaduan sistem informasi dan perangkat pendukung untuk menunjang pengelolaan administrasi, pelayanan medis, serta operasional fasilitas kesehatan.
            </p>
          </header>
        ) : (
          <h2 id="solutions-selector-title" className="sr-only">
            Ekosistem Solusi TARAMEDIC
          </h2>
        )}

        <div
          className={`${showIntro ? "mt-6 sm:mt-7" : ""} ${categoryNavigationClassName}`}
          role="tablist"
          aria-label="Kategori solusi TARAMEDIC"
          data-testid="tabs-solution-categories"
        >
          {categories.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeCategory === item.id;
            return (
              <button
                key={item.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                id={`solution-tab-${item.id}`}
                role="tab"
                aria-selected={isActive}
                aria-controls={`solution-panel-${item.id}`}
                tabIndex={isActive ? 0 : -1}
                data-solution-tab={item.id}
                data-testid={`tab-solution-${item.id}`}
                onClick={() => setActiveCategory(item.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={
                  mobileRedesign
                    ? `relative flex h-auto min-h-[72px] min-w-0 items-center justify-start gap-3 rounded-[18px] border px-4 py-3 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 md:h-[96px] md:gap-2.5 md:px-3 lg:h-auto lg:min-h-[62px] lg:min-w-0 lg:flex-1 lg:justify-center lg:gap-3 lg:rounded-[10px] lg:border-0 lg:px-5 lg:py-2.5 ${
                        isActive
                          ? "border-[#01A5D0] bg-[#01A5D0] text-white shadow-[0_5px_14px_-10px_rgba(1,165,208,.8)]"
                          : "border-[#DCEAF2] bg-white text-[#102D4D] hover:border-[#01A5D0] hover:bg-[#F0FAFD]"
                      }`
                    : `flex min-h-[62px] min-w-[148px] flex-1 items-center justify-center gap-2 rounded-[10px] px-3 py-2.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 md:min-w-0 md:gap-3 md:px-5 ${
                        isActive
                          ? "bg-[#01A5D0] text-white shadow-[0_5px_14px_-10px_rgba(1,165,208,.8)]"
                          : "bg-white text-[#102D4D] hover:bg-[#F0FAFD]"
                      }`
                }
              >
                <Icon className="h-5 w-5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                <span className="flex min-w-0 flex-1 flex-col items-start">
                  <span className="block whitespace-nowrap text-[12px] font-semibold leading-tight sm:text-[14px]">{item.label}</span>
                  {item.badge && (
                    <span
                      className={`mt-1 inline-flex max-w-full shrink-0 rounded-full px-2 py-0.5 text-[9px] font-semibold leading-tight sm:text-[10px] ${
                        isActive
                          ? "bg-white/20 text-white"
                          : item.badge === "Fokus Utama"
                            ? "bg-[#E6F8FC] text-[#087DA0]"
                            : item.badge === "Siap Rilis"
                              ? "bg-[#E7F6EC] text-[#28764A]"
                              : "bg-[#FFF2D7] text-[#805300]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className={`mt-3 grid min-w-0 overflow-hidden border border-[#DCEAF2] bg-white shadow-[0_12px_30px_-24px_rgba(16,45,73,.35)] md:mt-4 ${
            mobileRedesign
              ? "grid-cols-1 rounded-[22px] lg:grid-cols-[300px_minmax(0,1fr)] lg:rounded-[16px] xl:grid-cols-[320px_minmax(0,1fr)]"
              : "rounded-[16px] lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)]"
          }`}
          role="tabpanel"
          id={`solution-panel-${activeCategory}`}
          aria-labelledby={`solution-tab-${activeCategory}`}
          tabIndex={0}
          data-testid={`panel-solution-${activeCategory}`}
        >
          <aside
            className={
              mobileRedesign
                ? "contents lg:block lg:border-b-0 lg:border-r lg:border-[#DCEAF2] lg:bg-white lg:p-7"
                : "border-b border-[#DCEAF2] bg-white p-5 sm:p-6 lg:border-b-0 lg:border-r lg:p-7"
            }
          >
            <div className={mobileRedesign ? "order-1 min-w-0 p-5 sm:p-6 lg:p-0" : ""}>
              <div className="flex h-[66px] w-[66px] items-center justify-center rounded-[16px] bg-[#E8F7FB] text-[#01A5D0]">
                <ProductIcon className="h-9 w-9" strokeWidth={1.55} aria-hidden="true" />
              </div>
              <div className="mt-4">
                <h3
                  className="text-[19px] font-bold leading-tight text-[#102D4D] sm:text-[21px]"
                  data-testid={`text-solution-title-${activeCategory}`}
                >
                  {activeProduct.title}
                </h3>
                <span
                  className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                    activeProduct.statusTone === "ready"
                      ? "bg-[#E7F8EE] text-[#247547]"
                      : "bg-[#FFF2D7] text-[#805300]"
                  }`}
                  data-testid={`badge-solution-status-${activeCategory}`}
                >
                  {activeProduct.status}
                </span>
                <p className="mt-3 text-[16px] font-bold leading-[1.35] text-[#102D4D]">
                  {activeProduct.headline}
                </p>
                {activeProduct.description.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="tm-solution-description mt-2.5 text-[13px] leading-[1.65] text-[#526A83]"
                  >
                    {paragraph}
                  </p>
                ))}
                <DevelopmentInfoAccordion
                  key={activeCategory}
                  categoryId={activeCategory}
                  title={activeProduct.infoTitle}
                  description={activeProduct.infoText}
                />
                {productCtaRevision && activeCategory !== "rumah-sakit" && (
                  <div className="mt-5 grid gap-2">
                    <Link
                      href="/produk"
                      data-testid={`link-solution-products-${activeCategory}`}
                      className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[9px] bg-[#01A5D0] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-[#078FB4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2"
                    >
                      <span>Jelajahi Produk</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                    <DemoLink categoryId={activeCategory} variant="secondary" />
                  </div>
                )}
              </div>
            </div>
            {(!productCtaRevision || activeCategory === "rumah-sakit") && (
              <div
                className={
                  mobileRedesign
                    ? "order-3 flex flex-col px-5 pb-5 sm:px-6 sm:pb-6 lg:mt-5 lg:px-0 lg:pb-0"
                    : "mt-5 flex flex-col"
                }
              >
                <DemoLink categoryId={activeCategory} />
              </div>
            )}
          </aside>

          <div
            className={
              mobileRedesign
                ? "order-2 min-w-0 px-5 pb-5 pt-0 sm:px-6 sm:pb-6 lg:order-none lg:p-7 xl:p-8"
                : "min-w-0 p-4 sm:p-6 lg:p-7 xl:p-8"
            }
          >
            {activeCategory === "klinik-utama" && (
              <ClinicMainPanel
                selectedId={selectedSpecialtyId}
                onSelect={setSelectedSpecialtyId}
              />
            )}
            {activeCategory === "klinik-pratama" && <ClinicPratamaPanel />}
            {activeCategory === "rumah-sakit" && <HospitalPanel />}
          </div>
        </div>
      </div>
    </section>
    </LocalizedTree>
  );
}

function DevelopmentInfoAccordion({
  categoryId,
  title,
  description,
}: {
  categoryId: CategoryId;
  title: string;
  description: string;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const accordionId = useId();
  const triggerId = `solution-info-trigger-${accordionId}`;
  const contentId = `solution-info-content-${accordionId}`;

  return (
    <aside
      className="mt-3 overflow-hidden rounded-lg border border-[#DCEAF1] bg-[#F1F8FB] text-[#526A83]"
      data-testid={`panel-solution-info-${categoryId}`}
    >
      <button
        id={triggerId}
        type="button"
        aria-expanded={isExpanded}
        aria-controls={contentId}
        data-testid={`button-toggle-solution-info-${categoryId}`}
        onClick={() => setIsExpanded((expanded) => !expanded)}
        className="flex min-h-11 w-full items-center gap-2 px-3 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01A5D0]"
      >
        <Info
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-[#078FAF]"
          strokeWidth={1.8}
        />
        <span className="min-w-0 flex-1 text-[12px] font-semibold leading-snug text-[#19354A] sm:text-[13px]">
          {title}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-[#078FAF] transition-transform duration-200 ease-in-out motion-reduce:transition-none ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        id={contentId}
        role="region"
        aria-labelledby={triggerId}
        aria-hidden={!isExpanded}
        inert={!isExpanded}
        data-testid={`panel-solution-info-content-${categoryId}`}
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ease-in-out motion-reduce:transition-none ${
          isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="border-t border-[#DCEAF1] px-3 pb-3 pt-2 text-[12px] leading-[1.6] text-[#526A83] sm:text-[13px]">
            {description}
          </p>
        </div>
      </div>
    </aside>
  );
}

function ClinicMainPanel({
  selectedId,
  onSelect,
}: {
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const selected = specialtyFields.find((field) => field.id === selectedId);
  const [isDetailExpanded, setIsDetailExpanded] = useState(false);
  const [isSpecialtiesExpanded, setIsSpecialtiesExpanded] = useState(false);
  const accordionId = useId();
  const initialSpecialties = specialtyFields.slice(0, 6);
  const additionalSpecialties = specialtyFields.slice(6);
  const selectedSpecialtyIsHidden =
    !isSpecialtiesExpanded && additionalSpecialties.some((field) => field.id === selectedId);
  const renderSpecialtyCard = (field: Specialty) => {
    const isSelected = selectedId === field.id;
    return (
      <button
        key={field.id}
        type="button"
        aria-label={`Tampilkan detail ${field.label}`}
        aria-pressed={isSelected}
        data-testid={`card-specialty-${field.id}`}
        onClick={() => onSelect(field.id)}
        className={`group relative flex min-h-[94px] min-w-0 flex-col items-center justify-center gap-2 rounded-[12px] border px-2.5 py-3 text-center transition-[background-color,border-color,color,box-shadow] duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 ${
          isSelected
            ? "border-[#01A5D0] bg-[#01A5D0] text-white shadow-[0_5px_14px_-10px_rgba(1,165,208,.8)]"
            : "border-[#DCEAF0] bg-white text-[#123B5D] hover:border-[#01A5D0] hover:bg-[#01A5D0] hover:text-white hover:shadow-[0_5px_14px_-10px_rgba(1,165,208,.8)]"
        }`}
      >
        <HealthIcon
          name={field.healthIcon}
          className={`h-7 w-7 transition-colors duration-200 ${isSelected ? "text-white" : "text-[#01A5D0] group-hover:text-white"}`}
        />
        <span className="max-w-full text-[11px] font-semibold leading-[1.25] sm:text-[12px]">
          {field.label}
        </span>
        {isSelected && (
          <span className="absolute right-1.5 top-1.5 grid h-[18px] w-[18px] place-items-center rounded-full bg-[#087DA0] text-white">
            <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
          </span>
        )}
      </button>
    );
  };

  return (
    <LocalizedTree>
    <section aria-labelledby="main-service-fields-title">
      <h3
        id="main-service-fields-title"
        className="text-[17px] font-bold leading-tight text-[#102D4D] sm:text-[20px]"
      >
        Bidang Spesialisasi Medis
      </h3>
      <p className="mt-2 max-w-[760px] text-[12px] leading-[1.65] text-[#60758A] sm:text-[13px]">
        Kenali cakupan spesialisasi medis yang dapat didukung melalui konfigurasi TARAMEDIC.
      </p>

      <div className="mt-4">
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-3 lg:gap-2.5">
          {initialSpecialties.map(renderSpecialtyCard)}
        </div>

        {additionalSpecialties.length > 0 && (
          <>
            <button
              id={`specialty-list-trigger-${accordionId}`}
              type="button"
              aria-expanded={isSpecialtiesExpanded}
              aria-controls={`specialty-list-panel-${accordionId}`}
              aria-label={
                isSpecialtiesExpanded
                  ? "Tutup daftar spesialisasi"
                  : `Lihat semua spesialisasi, ${additionalSpecialties.length} lainnya`
              }
              data-testid="button-toggle-all-specialties"
              onClick={() => setIsSpecialtiesExpanded((expanded) => !expanded)}
              className="mt-3 flex min-h-11 w-full items-center justify-between gap-3 border-y border-[#DCEAF0] py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2"
            >
              <span className="min-w-0 flex-1 text-[12px] font-semibold leading-tight text-[#123B5D]">
                {isSpecialtiesExpanded ? "Tutup Daftar Spesialisasi" : "Lihat Semua Spesialisasi"}
              </span>
              <span className="flex shrink-0 items-center gap-2">
                {selectedSpecialtyIsHidden && (
                  <span
                    className="rounded-full bg-[#E6F8FC] px-1.5 py-1 text-[9px] font-bold leading-none text-[#087DA0]"
                    title="Ada pilihan aktif di daftar spesialisasi tersembunyi"
                  >
                    Aktif
                  </span>
                )}
                {!isSpecialtiesExpanded && (
                  <span className="whitespace-nowrap text-[10px] font-semibold text-[#60758A]">
                    +{additionalSpecialties.length} lainnya
                  </span>
                )}
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-[#01A5D0] transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
                    isSpecialtiesExpanded ? "rotate-180" : ""
                  }`}
                />
              </span>
            </button>

            <div
              id={`specialty-list-panel-${accordionId}`}
              role="region"
              aria-labelledby={`specialty-list-trigger-${accordionId}`}
              aria-hidden={!isSpecialtiesExpanded}
              inert={!isSpecialtiesExpanded}
              data-testid="panel-additional-specialties"
              className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
                isSpecialtiesExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="grid grid-cols-2 gap-2 pt-2 lg:grid-cols-3 lg:gap-2.5">
                  {additionalSpecialties.map(renderSpecialtyCard)}
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {selected && (
        <div className="mt-4 space-y-3" data-testid="panel-selected-specialties" aria-live="polite">
          <SpecialtyDetail
            field={selected}
            isExpanded={isDetailExpanded}
            onToggle={() => setIsDetailExpanded((expanded) => !expanded)}
          />
        </div>
      )}
    </section>
    </LocalizedTree>
  );
}

function SpecialtyDetail({
  field,
  isExpanded,
  onToggle,
}: {
  field: Specialty;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const isOphthalmology = field.id === "kesehatan-mata";
  const detailTitle = isOphthalmology ? "Klinik Mata (Oftalmologi)" : field.label;
  const tagline = isOphthalmology
    ? "Cakupan Layanan Klinik Mata"
    : field.support.join(" · ");

  return (
    <LocalizedTree>
    <article
      className="rounded-[13px] border border-[#DCEAF0] bg-white p-3 sm:p-4"
      data-testid={`detail-specialty-${field.id}`}
    >
      <h4 className="w-full">
        <button
          id={`specialty-detail-trigger-${field.id}`}
          type="button"
          aria-expanded={isExpanded}
          aria-controls={`specialty-detail-content-${field.id}`}
          data-testid={`button-toggle-specialty-detail-${field.id}`}
          onClick={onToggle}
          className="flex min-h-[64px] w-full items-center gap-3 rounded-[10px] px-2 py-2 text-left transition-colors duration-200 hover:bg-[#EAF8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#EAF8FC] text-[#01A5D0]">
            {isOphthalmology
              ? <SpecialtyAnatomyIcon name="eye" className="h-5 w-5" />
              : <HealthIcon name={field.healthIcon} className="h-5 w-5" />}
          </span>
          <span className="min-w-0 flex-1">
            <span
              id={`specialty-detail-title-${field.id}`}
              className="block text-[14px] font-bold leading-snug text-[#123B5D]"
              data-testid={`text-specialty-detail-title-${field.id}`}
            >
              {detailTitle}
            </span>
            <span className="mt-1 block text-[11px] leading-snug text-[#526A83] sm:text-[12px]">
              {tagline}
            </span>
          </span>
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-[#01A5D0] transition-transform duration-200 ease-in-out ${isExpanded ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      </h4>

      <div
        id={`specialty-detail-content-${field.id}`}
        role="region"
        aria-labelledby={`specialty-detail-title-${field.id}`}
        aria-hidden={!isExpanded}
        inert={!isExpanded}
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ease-in-out ${isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="pt-3">
            {isOphthalmology
              ? <OphthalmologySpecialtyDetailContent />
              : <SpecialtyDetailContent field={field} />}
          </div>
        </div>
      </div>
    </article>
    </LocalizedTree>
  );
}

function SpecialtyDetailContent({ field }: { field: Specialty }) {
  return (
    <LocalizedTree>
    <>
      <p
        className="text-[12px] leading-[1.6] text-[#526A83]"
        data-testid={`text-specialty-detail-description-${field.id}`}
      >
        {field.description}
      </p>
      <div className="mt-4">
        <h5 className="text-[11px] font-bold uppercase tracking-[.06em] text-[#526A83]">
          Dukungan pengelolaan layanan
        </h5>
        <ul className="mt-2 grid gap-2 sm:grid-cols-2">
          {field.support.map((item) => (
            <li key={item} className="flex items-start gap-2 rounded-[9px] bg-[#F6FAFC] px-3 py-2.5 text-[11px] leading-snug text-[#3F5870]">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#01A5D0]" strokeWidth={2.5} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4 flex justify-end">
        <DemoLink categoryId="klinik-utama" />
      </div>
    </>
    </LocalizedTree>
  );
}

function OphthalmologySpecialtyDetailContent() {
  return (
    <LocalizedTree>
    <>
      <p
        className="text-[12px] leading-[1.65] text-[#526A83] sm:text-[13px]"
        data-testid="text-specialty-detail-description-kesehatan-mata"
      >
        TARAMEDIC mendukung pencatatan pemeriksaan, rekam medis elektronik, tindakan medis, layanan optik, farmasi, persediaan, serta administrasi dan keuangan sesuai cakupan modul yang tersedia.
      </p>

      <div className="mt-5">
        <h5 className="text-[11px] font-bold uppercase tracking-[.08em] text-[#526A83]">
          Cakupan Menu TARAMEDIC
        </h5>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {ophthalmologyCoverageGroups.map((group) => {
            const Icon = group.icon;
            return (
              <article
                key={group.title}
                className="rounded-[12px] border border-[#DCEAF2] bg-white p-3 shadow-[0_5px_14px_-12px_rgba(16,45,73,.35)]"
                data-testid={`card-eye-coverage-${group.title.toLowerCase().replaceAll(" ", "-")}`}
              >
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px] bg-[#E8F7FB] text-[#01A5D0]">
                    <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <h6 className="text-[11px] font-bold leading-snug text-[#27435D]">
                    {group.title}
                  </h6>
                </div>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item.label}
                      className="inline-flex items-center rounded-[7px] border border-[#DCEAF2] bg-[#F3FAFC] px-2 py-1 text-[10px] leading-tight text-[#3F5870]"
                    >
                      {item.label}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <DemoLink categoryId="klinik-utama" />
      </div>
    </>
    </LocalizedTree>
  );
}

function ClinicPratamaPanel() {
  return (
    <LocalizedTree>
    <section aria-labelledby="pratama-segments-title">
      <h3
        id="pratama-segments-title"
        className="text-[17px] font-bold leading-tight text-[#102D4D] sm:text-[20px]"
      >
        Cakupan Layanan Operasional
      </h3>
      <p className="mt-2 max-w-[720px] text-[12px] leading-[1.65] text-[#60758A] sm:text-[13px]">
        Berikut gambaran layanan dan kapabilitas operasional yang dapat didukung melalui TARAMEDIC Klinik Pratama.
      </p>
      <div className="mt-5 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
        {pratamaSegments.map((segment) => {
          const Icon = segment.icon;
          return (
            <article
              key={segment.title}
              className="flex min-h-[128px] items-start gap-3 rounded-[12px] border border-[#DCEAF2] bg-white p-4 transition-colors duration-150 hover:border-[#B7DFE9] hover:bg-[#FBFEFF]"
              data-testid={`card-pratama-segment-${segment.title.toLowerCase().replaceAll(" ", "-")}`}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-[#E8F7FB] text-[#01A5D0]">
                <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h4 className="text-[12px] font-bold leading-snug text-[#27435D]">
                  {segment.title}
                </h4>
                {segment.badge && (
                  <span className="mt-1.5 inline-flex rounded-full bg-[#FFF2D7] px-2 py-0.5 text-[9px] font-semibold text-[#805300]">
                    {segment.badge}
                  </span>
                )}
                <p className="mt-1.5 text-[11px] leading-[1.55] text-[#60758A]">
                  {segment.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
    </LocalizedTree>
  );
}

function HospitalPanel() {
  return (
    <LocalizedTree>
    <section
      className="relative flex min-h-[340px] flex-col justify-center overflow-hidden rounded-[14px] border border-[#DCEAF2] bg-[#F7FBFD] p-5 sm:min-h-[400px] sm:p-8"
      aria-labelledby="hospital-vision-title"
      data-testid="panel-hospital-simrs"
    >
      <span aria-hidden="true" className="absolute -right-10 -top-12 h-56 w-56 rounded-full border border-[#D5EFF5]" />
      <span aria-hidden="true" className="absolute -bottom-20 right-16 h-60 w-60 rounded-full border border-[#D5EFF5]" />
      <div className="relative">
        <div className="grid h-14 w-14 place-items-center rounded-[14px] bg-white text-[#01A5D0] shadow-[0_8px_22px_-16px_rgba(16,45,73,.4)]">
          <Hospital className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
        </div>
        <p className="mt-5 text-[11px] font-bold uppercase tracking-[.14em] text-[#01A5D0]">
          Arah Pengembangan
        </p>
        <h3
          id="hospital-vision-title"
          className="mt-2 max-w-[540px] text-[22px] font-bold leading-[1.2] text-[#102D4D] sm:text-[28px]"
        >
          Pengembangan Sistem Informasi Rumah Sakit
        </h3>
        <p className="mt-3 max-w-[600px] text-[13px] leading-[1.7] text-[#526A83]">
          TARAMEDIC tengah menyiapkan solusi sistem informasi rumah sakit dengan cakupan fungsi yang akan dikembangkan secara bertahap.
        </p>
        <div className="mt-6 h-px max-w-[560px] bg-[#DCEAF2]" />
        <p className="mt-4 max-w-[560px] text-[12px] leading-[1.65] text-[#60758A]">
          Informasi mengenai cakupan fitur dan kesiapan produk akan diperbarui secara berkala.
        </p>
      </div>
    </section>
    </LocalizedTree>
  );
}
