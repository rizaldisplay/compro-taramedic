import { useEffect, useId, useState, type FocusEvent, type KeyboardEvent, type MouseEvent } from "react";
import { LocalizedLink as Link } from "@/lib/i18n";
import { LocalizedTree } from "@/lib/i18n";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Barcode,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Cpu,
  Fingerprint,
  Info,
  Layers,
  Monitor,
  Network,
  Pause,
  Pill,
  Play,
  Printer,
  ScanLine,
  Server,
  ShieldCheck,
  Stethoscope,
  Ruler,
  Wifi,
  Zap,
} from "lucide-react";
import type { Content } from "@/lib/api-client";
import { img } from "@/components/site/brand";
import { ProductModulesExplorer } from "@/components/site/product-modules-explorer";
import { mediaUrl, metaStr } from "@/lib/content";

const clinicDescription =
  "Sistem Informasi Manajemen Klinik terintegrasi untuk mendukung pengelolaan administrasi, pelayanan klinis, farmasi, persediaan, dan operasional klinik.";

const kioskDescription =
  "Perangkat kios mandiri untuk pendaftaran pasien, pemindaian identitas, pengambilan nomor antrean, serta pencetakan tiket dan stiker identitas.";

const kioskViewBase = `/images/products/mesin-kios-q/master/`;
const kioskViews = [
  {
    src: `${kioskViewBase}kios-q-official-front.png`,
    label: "Tampilan depan",
    alt: "Visual desain mockup TARAMEDIC Kios Q tampak depan.",
  },
  {
    src: `${kioskViewBase}kios-q-official-side.png`,
    label: "Tampilan samping",
    alt: "Visual desain mockup TARAMEDIC Kios Q tampak samping.",
  },
  {
    src: `${kioskViewBase}kios-q-official-rear.png`,
    label: "Tampilan belakang",
    alt: "Visual desain mockup TARAMEDIC Kios Q tampak belakang.",
  },
] as const;

const features = [
  { number: "01", title: "Layar Sentuh", description: "Antarmuka interaktif untuk navigasi dan pengisian data pendaftaran.", Icon: Monitor },
  { number: "02", title: "Pemindai Barcode", description: "Pemindaian kode identitas atau dokumen pasien sesuai format yang didukung sistem.", Icon: Barcode },
  { number: "03", title: "Kamera Wajah", description: "Kamera untuk pengambilan citra wajah sebagai bagian dari proses identifikasi pasien.", Icon: Camera },
  { number: "04", title: "Pemindai Sidik Jari", description: "Perangkat pemindai sidik jari untuk proses autentikasi apabila fitur tersebut dikonfigurasi.", Icon: Fingerprint },
  { number: "05", title: "Printer Stiker Identitas", description: "Pencetakan stiker identitas pasien sesuai format yang tersedia.", Icon: Printer },
  { number: "06", title: "Printer Tiket Antrean", description: "Pencetakan tiket berisi nomor antrean pasien.", Icon: Printer },
];

const usageSteps = [
  { number: "01", title: "Mulai Pendaftaran", description: "Pasien memulai proses melalui layar sentuh.", Icon: Monitor },
  { number: "02", title: "Identifikasi Pasien", description: "Pemindaian barcode, pengambilan citra wajah, atau pemindaian sidik jari sesuai metode identifikasi yang tersedia.", Icon: Barcode },
  { number: "03", title: "Konfirmasi Data", description: "Pasien memeriksa data pendaftaran sebelum melanjutkan.", Icon: CheckCircle2 },
  { number: "04", title: "Cetak Stiker Identitas", description: "Stiker identitas dicetak apabila diperlukan dalam alur pendaftaran.", Icon: Printer },
  { number: "05", title: "Cetak Tiket Antrean", description: "Nomor antrean dicetak sebagai bukti pengambilan antrean.", Icon: Barcode },
];

const kioskSpecificationCategories = [
  {
    id: "device-information",
    number: "01",
    title: "Informasi Perangkat",
    Icon: ClipboardList,
    rows: [
      ["Nama Produk", "TARAMEDIC Kios Q"],
      ["Kategori", "Self-Service Medical Kiosk"],
      ["Tipe Perangkat", "Floor Standing"],
      ["Penggunaan", "Pendaftaran Mandiri Pasien"],
    ],
  },
  {
    id: "display",
    number: "02",
    title: "Display",
    Icon: Monitor,
    rows: [
      ["Ukuran Layar", "21,5 inci"],
      ["Resolusi", "1920 × 1080 (Full HD)"],
      ["Teknologi Panel", "TFT-LCD / IPS"],
      ["Teknologi Sentuh", "Projected Capacitive Touchscreen"],
      ["Multi-Touch", "10-Point Touch"],
      ["Kecerahan", "250 nits"],
      ["Rasio Layar", "16:9"],
    ],
  },
  {
    id: "computing-hardware",
    number: "03",
    title: "Computing Hardware",
    Icon: Cpu,
    rows: [
      ["Prosesor", "Intel Processor N100"],
      ["Memori (RAM)", "8 GB DDR4"],
      ["Penyimpanan", "256 GB SSD"],
      ["Sistem Operasi", "Windows 11 Pro"],
    ],
  },
  {
    id: "input-devices",
    number: "04",
    title: "Input Devices",
    Icon: Fingerprint,
    rows: [
      ["Pemindai Barcode", "2D Barcode / QR Code Scanner"],
      ["Pemindai Sidik Jari", "Solution U.are.U 4500 — komponen standar (wajib)"],
      ["Teknologi Sensor", "Optical Fingerprint"],
      ["Resolusi Pemindaian", "500 DPI"],
      ["Antarmuka Fingerprint", "USB"],
      ["Kamera", "2 MP Full HD"],
      ["Pembaca NFC / RFID", "Opsional"],
    ],
  },
  {
    id: "output-devices",
    number: "05",
    title: "Output Devices",
    Icon: Printer,
    rows: [
      ["Printer", "Integrated Thermal Printer"],
      ["Lebar Media Cetak", "80 mm"],
      ["Resolusi Cetak", "203 DPI"],
      ["Pemotong Kertas", "Automatic Cutter"],
      ["Audio", "Built-in Speaker"],
    ],
  },
  {
    id: "connectivity",
    number: "06",
    title: "Connectivity",
    Icon: Wifi,
    rows: [
      ["Ethernet", "Gigabit LAN (10/100/1000 Mbps)"],
      ["Nirkabel", "Wi-Fi 5 (802.11ac)"],
      ["Bluetooth", "Bluetooth 5.0"],
      ["Antarmuka USB", "USB 3.0 / USB 2.0"],
    ],
  },
  {
    id: "physical-specification",
    number: "07",
    title: "Physical Specification",
    Icon: Ruler,
    rows: [
      ["Tipe Pemasangan", "Floor Standing"],
      ["Material Casing", "Cold-Rolled Steel"],
      ["Finishing", "Powder Coating"],
      ["Tinggi Perangkat", "1.600 mm (160 cm)"],
      ["Lebar Perangkat", "500 mm (50 cm)"],
      ["Kedalaman Perangkat", "450 mm (45 cm)"],
      ["Dimensi Keseluruhan", "500 × 1.600 × 450 mm (L × T × D)"],
    ],
  },
  {
    id: "power-cooling",
    number: "08",
    title: "Power & Cooling",
    Icon: Zap,
    rows: [
      ["Tegangan Input", "AC 100–240 V"],
      ["Frekuensi", "50/60 Hz"],
      ["Konsumsi Daya", "Estimasi maksimal 200 W"],
      ["Sistem Pendingin", "Active Cooling / Ventilation"],
    ],
  },
] as const;

function KiosQSpecificationAccordion({
  category,
}: {
  category: (typeof kioskSpecificationCategories)[number];
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const uniqueId = useId();
  const triggerId = `kios-q-spec-trigger-${uniqueId}`;
  const panelId = `kios-q-spec-panel-${uniqueId}`;
  const Icon = category.Icon;

  return (
    <article
      data-testid={`kios-q-spec-accordion-${category.id}`}
      className="min-w-0 overflow-hidden rounded-xl border border-[#D5EAF2] bg-white shadow-[0_5px_18px_-16px_rgba(16,45,73,.35)]"
    >
      <h4>
        <button
          id={triggerId}
          type="button"
          aria-expanded={isExpanded}
          aria-controls={panelId}
          data-testid={`button-kios-q-spec-${category.id}`}
          onClick={() => setIsExpanded((open) => !open)}
          className="flex min-h-[84px] w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F7FCFD] focus-visible:relative focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01A5D0] sm:px-5"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#EAF8FC] text-[#01A5D0]">
            <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block break-words text-[14px] font-bold leading-snug text-[#19354A]">
              {category.title}
            </span>
          </span>
          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 shrink-0 text-[#01A5D0] transition-transform duration-200 motion-reduce:transition-none ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
        </button>
      </h4>
      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        aria-hidden={!isExpanded}
        inert={!isExpanded}
        data-state={isExpanded ? "open" : "closed"}
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ease-in-out motion-reduce:transition-none ${
          isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-[#E1EDF1] px-3 pb-4 pt-3 sm:px-4">
            <div className="overflow-hidden rounded-lg border border-[#DCEAF1]">
              <table className="w-full table-fixed border-collapse text-left text-[12px] sm:text-[13px]">
                <thead className="bg-[#EAF7FB] text-[#19354A]">
                  <tr>
                    <th scope="col" className="w-[40%] break-words px-2.5 py-2.5 font-bold sm:px-3.5">
                      Parameter
                    </th>
                    <th scope="col" className="break-words px-2.5 py-2.5 font-bold sm:px-3.5">
                      Spesifikasi
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {category.rows.map(([parameter, specification]) => (
                    <tr key={parameter} className="border-t border-[#E5EEF2]">
                      <th
                        scope="row"
                        className="break-words px-2.5 py-2.5 text-left align-top font-semibold text-[#526A83] sm:px-3.5 sm:py-3"
                      >
                        {parameter}
                      </th>
                      <td className="break-words px-2.5 py-2.5 align-top leading-[1.5] text-[#19354A] sm:px-3.5 sm:py-3">
                        {specification}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

const kioskBenefits = [
  { title: "Proses Mandiri dan Cepat", Icon: Check },
  { title: "Identifikasi Akurat", Icon: ScanLine },
  { title: "Terintegrasi dengan Sistem Klinik", Icon: ShieldCheck },
];

function KiosQGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const activeView = kioskViews[activeIndex] ?? kioskViews[0];
  const showView = (index: number) => {
    setActiveIndex((index + kioskViews.length) % kioskViews.length);
  };
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);
  useEffect(() => {
    if (isManuallyPaused || isHovered || isFocused || prefersReducedMotion) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % kioskViews.length);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isManuallyPaused, isHovered, isFocused, prefersReducedMotion]);
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showView(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showView(activeIndex + 1);
    }
  };

  return (
    <LocalizedTree>
      <div className="min-w-0">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Galeri visual desain TARAMEDIC Kios Q"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsFocused(true)}
        onBlur={(event: FocusEvent<HTMLDivElement>) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsFocused(false);
          }
        }}
        className="group relative isolate min-h-[340px] overflow-hidden bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 sm:min-h-[420px] lg:min-h-[460px]"
        data-testid="kios-q-gallery"
      >
        {kioskViews.map((view, index) => (
          <img
            key={view.src}
            src={view.src}
            alt={index === activeIndex ? view.alt : ""}
            aria-hidden={index !== activeIndex}
            className={`absolute inset-0 h-full w-full select-none object-contain px-0 pb-12 pt-6 transition-opacity duration-300 motion-reduce:transition-none sm:px-4 sm:pb-14 sm:pt-6 ${
              index === activeIndex ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            data-testid={`kios-q-gallery-image-${index}`}
          />
        ))}

        <button
          type="button"
          onClick={() => showView(activeIndex - 1)}
          aria-label="Tampilan sebelumnya"
          className="absolute left-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[#D5E8ED] bg-white/95 text-[#087FA1] shadow-sm transition-colors hover:bg-[#EAF8FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078FB4] sm:left-5"
          data-testid="kios-q-gallery-previous"
        >
          <ChevronLeft aria-hidden="true" className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => showView(activeIndex + 1)}
          aria-label="Tampilan berikutnya"
          className="absolute right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[#D5E8ED] bg-white/95 text-[#087FA1] shadow-sm transition-colors hover:bg-[#EAF8FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078FB4] sm:right-5"
          data-testid="kios-q-gallery-next"
        >
          <ChevronRight aria-hidden="true" className="h-5 w-5" />
        </button>
        <div
          className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#D7E9EE] bg-white/95 p-2 shadow-sm"
          role="group"
          aria-label="Kontrol galeri Kios Q"
          data-testid="kios-q-gallery-indicators"
        >
          {kioskViews.map((view, index) => (
            <button
              key={view.src}
              type="button"
              onClick={() => showView(index)}
              aria-label={`Tampilkan ${view.label.toLowerCase()}`}
              aria-pressed={activeIndex === index}
              className={`h-2.5 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078FB4] focus-visible:ring-offset-2 motion-reduce:transition-none ${
                activeIndex === index
                  ? "w-7 bg-[#079CC1]"
                  : "w-2.5 bg-[#B8D8E1] hover:bg-[#6ABFD1]"
              }`}
              data-testid={`kios-q-gallery-indicator-${index}`}
            />
          ))}
          {!prefersReducedMotion && (
            <>
              <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-[#D7E9EE]" />
              <button
                type="button"
                onClick={() => {
                  if (isManuallyPaused) setIsFocused(false);
                  setIsManuallyPaused(!isManuallyPaused);
                }}
                aria-label={isManuallyPaused ? "Lanjutkan putar otomatis" : "Jeda putar otomatis"}
                aria-pressed={isManuallyPaused}
                className="grid h-6 w-6 place-items-center rounded-full text-[#087FA1] transition-colors hover:bg-[#EAF8FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078FB4]"
                data-testid="kios-q-gallery-autoplay-toggle"
              >
                {isManuallyPaused ? (
                  <Play aria-hidden="true" className="h-3 w-3 fill-current" />
                ) : (
                  <Pause aria-hidden="true" className="h-3 w-3 fill-current" />
                )}
              </button>
            </>
          )}
        </div>
        <span
          className="sr-only"
          aria-live={isManuallyPaused || isHovered || isFocused || prefersReducedMotion ? "polite" : "off"}
          aria-atomic="true"
        >
          {activeView.label}
        </span>
      </div>
      </div>
    </LocalizedTree>
  );
}

const KIOS_Q_WORKFLOW_ANIMATIONS = `
  @keyframes taramedic-kios-workflow-radar {
    0% { transform: scale(.85); opacity: .42; }
    100% { transform: scale(2.1); opacity: 0; }
  }
  @keyframes taramedic-kios-workflow-card-reveal {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .taramedic-kios-workflow-radar {
    animation: taramedic-kios-workflow-radar 2.4s ease-out infinite;
  }
  .taramedic-kios-workflow-radar-delayed {
    animation-delay: 1.2s;
  }
  .taramedic-kios-workflow-card-reveal {
    animation: taramedic-kios-workflow-card-reveal 260ms ease-out both;
  }
  @media (prefers-reduced-motion: reduce) {
    .taramedic-kios-workflow-radar,
    .taramedic-kios-workflow-card-reveal {
      animation: none !important;
    }
  }
`;

function KiosQWorkflow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = usageSteps[activeIndex] ?? usageSteps[0];
  const ActiveIcon = activeStep.Icon;
  const progress = usageSteps.length > 1 ? (activeIndex / (usageSteps.length - 1)) * 100 : 0;

  return (
    <LocalizedTree>
      <section
        aria-labelledby="kios-q-workflow-title"
        className="border-t border-[#D5EAF2] py-5 sm:py-6"
      >
        <style>{KIOS_Q_WORKFLOW_ANIMATIONS}</style>
        <div className="mb-4">
          <h3
            id="kios-q-workflow-title"
            className="text-[20px] font-bold tracking-[-.02em] text-[#19354A] sm:text-[22px]"
          >
            Alur Penggunaan
          </h3>
        </div>

        <div
          aria-label="Tahapan alur penggunaan Kios Q"
          className="relative mt-5 hidden md:block"
          data-testid="timeline-kios-q-workflow-desktop"
          role="group"
        >
          <div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-[26px] h-[2px] rounded-full bg-[#CBD8E1]"
          >
            <span
              className="absolute inset-y-0 left-0 rounded-full bg-[#01A5D0] transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>
          <ol className="relative grid grid-cols-5" aria-label="Pilih tahap penggunaan Kios Q">
            {usageSteps.map(({ number, title, Icon }, index) => {
              const active = index === activeIndex;
              return (
                <li className="min-w-0" key={number}>
                  <button
                    aria-current={active ? "step" : undefined}
                    aria-pressed={active}
                    className="group flex min-h-[108px] w-full min-w-0 flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 motion-reduce:transition-none"
                    data-testid={`kios-q-workflow-step-${number}-desktop`}
                    onClick={() => setActiveIndex(index)}
                    type="button"
                  >
                    <span className="relative grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full border border-[#B9E5F0] bg-white transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none">
                      {active && (
                        <>
                          <span aria-hidden="true" className="taramedic-kios-workflow-radar pointer-events-none absolute inset-0 rounded-full border border-[#01A5D0]" />
                          <span aria-hidden="true" className="taramedic-kios-workflow-radar taramedic-kios-workflow-radar-delayed pointer-events-none absolute inset-0 rounded-full border border-[#01A5D0]" />
                        </>
                      )}
                      <span className={`relative z-10 grid h-10 w-10 place-items-center rounded-full transition-colors duration-200 motion-reduce:transition-none ${active ? "bg-[#01A5D0] text-white" : "bg-white text-[#01A5D0]"}`}>
                        <Icon aria-hidden="true" className="h-[21px] w-[21px]" strokeWidth={1.8} />
                      </span>
                    </span>
                    <span className="mt-2 flex min-w-0 flex-col items-center gap-0.5 px-1">
                      <span className={`text-[11px] font-bold ${active ? "text-[#01A5D0]" : "text-[#668097]"}`}>
                        {number}
                      </span>
                      <span className={`line-clamp-2 text-[12px] font-semibold leading-[1.25] sm:text-[13px] ${active ? "text-[#102D4D]" : "text-[#526B82]"}`}>
                        {title}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div
          aria-label="Tahapan alur penggunaan Kios Q"
          className="relative mt-5 md:hidden"
          data-testid="timeline-kios-q-workflow-mobile"
          role="group"
        >
          <div
            aria-hidden="true"
            className="absolute bottom-[34px] left-[27px] top-[34px] w-[2px] bg-[#CBD8E1]"
          >
            <span
              className="absolute inset-x-0 top-0 bg-[#01A5D0] transition-[height] duration-300 motion-reduce:transition-none"
              style={{ height: `${progress}%` }}
            />
          </div>
          <ol className="relative" aria-label="Pilih tahap penggunaan Kios Q">
            {usageSteps.map(({ number, title, Icon }, index) => {
              const active = index === activeIndex;
              return (
                <li className="h-[68px]" key={number}>
                  <button
                    aria-current={active ? "step" : undefined}
                    aria-pressed={active}
                    className="group grid min-h-[68px] w-full grid-cols-[56px_minmax(0,1fr)] items-center gap-x-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 motion-reduce:transition-none"
                    data-testid={`kios-q-workflow-step-${number}-mobile`}
                    onClick={() => setActiveIndex(index)}
                    type="button"
                  >
                    <span className="relative grid h-[56px] w-[56px] shrink-0 place-items-center rounded-full border border-[#B9E5F0] bg-white transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none">
                      {active && (
                        <>
                          <span aria-hidden="true" className="taramedic-kios-workflow-radar pointer-events-none absolute inset-0 rounded-full border border-[#01A5D0]" />
                          <span aria-hidden="true" className="taramedic-kios-workflow-radar taramedic-kios-workflow-radar-delayed pointer-events-none absolute inset-0 rounded-full border border-[#01A5D0]" />
                        </>
                      )}
                      <span className={`relative z-10 grid h-12 w-12 place-items-center rounded-full transition-colors duration-200 motion-reduce:transition-none ${active ? "bg-[#01A5D0] text-white" : "bg-white text-[#01A5D0]"}`}>
                        <Icon aria-hidden="true" className="h-[21px] w-[21px]" strokeWidth={1.8} />
                      </span>
                    </span>
                    <span className={`flex h-[60px] min-w-0 items-center justify-between gap-1.5 rounded-full border px-2.5 shadow-[0_5px_14px_-12px_rgba(16,45,77,.5)] transition-colors duration-200 motion-reduce:transition-none min-[360px]:px-3 ${active ? "border-[#9ADDEC] bg-[#E5F8FC]" : "border-[#DCE9EF] bg-white"}`}>
                      <span className="flex min-w-0 items-center gap-1.5 min-[360px]:gap-2">
                        <span className={`shrink-0 text-[12px] font-bold ${active ? "text-[#01A5D0]" : "text-[#142F4B]"}`}>
                          {number}
                        </span>
                        <span className={`line-clamp-2 min-w-0 text-[12px] font-semibold leading-[1.2] min-[360px]:text-[13px] ${active ? "text-[#142F4B]" : "text-[#526B82]"}`}>
                          {title}
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5">
                        {active && (
                          <span className="rounded-full bg-[#01A5D0] px-2 py-1 text-[10px] font-bold leading-none text-white min-[360px]:px-2.5 min-[360px]:text-[11px]">
                            Aktif
                          </span>
                        )}
                        <ChevronRight aria-hidden="true" className={`h-[18px] w-[18px] ${active ? "text-[#142F4B]" : "text-[#718396]"}`} />
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div
          aria-live="polite"
          className="mx-auto mt-5 min-h-[140px] max-w-[940px]"
          data-testid="active-kios-q-workflow-card-container"
        >
          <article
            aria-labelledby="active-kios-q-workflow-title"
            className="taramedic-kios-workflow-card-reveal flex min-h-[140px] items-start gap-3 rounded-[16px] border border-[#DCE9EF] bg-white p-4 shadow-[0_10px_26px_-22px_rgba(16,45,77,.45)] sm:items-center sm:p-5"
            data-testid={`active-kios-q-workflow-card-${activeStep.number}`}
            key={activeStep.number}
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-[#EAF8FC] text-[#01A5D0]">
              <ActiveIcon aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-x-2.5">
                <span className="text-[11px] font-extrabold uppercase tracking-[.08em] text-[#01A5D0]">
                  Tahap {activeStep.number}
                </span>
                <h4
                  className="text-[17px] font-bold leading-tight text-[#102D4D] sm:text-[18px]"
                  id="active-kios-q-workflow-title"
                >
                  {activeStep.title}
                </h4>
              </div>
              <p className="mt-2 text-[12px] leading-[1.5] text-[#526B82] sm:text-[13px]">
                {activeStep.description}
              </p>
            </div>
          </article>
        </div>
      </section>
    </LocalizedTree>
  );
}

export function ProductEcosystemSections({
  eyebrow,
  title,
  desc,
  screenshots,
}: {
  eyebrow: string;
  title: string;
  desc: string;
  screenshots: Content[];
}) {
  const handleLearnProduct = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document
      .getElementById("product-modules")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  const clinicCardVisual = img("clinic-official-dashboard.png");
  const clinicVisualAlt = "Antarmuka TARAMEDIC Clinic ditampilkan pada laptop.";
  const kioskVisual = img("kios-q-official-card.png");

  return (
    <LocalizedTree>
    <div className="text-[#102D49]">
      <section
        aria-labelledby="product-ecosystem-title"
        className="relative overflow-hidden border-b border-[#DCEAF1] bg-[#F0F9FC]"
      >
        <div className="relative isolate w-full overflow-hidden bg-[#E1F1FE]">
          <img
            src={img("product-hero-header.png")}
            alt="Ilustrasi antarmuka TARAMEDIC Clinic dan desain TARAMEDIC Kios Q pada area pendaftaran fasilitas kesehatan."
            width={1920}
            height={675}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 hidden h-full w-full object-contain object-center lg:block"
            data-testid="image-product-hero-desktop"
          />
          <div className="tm-container relative z-10 grid items-center gap-8 pb-0 pt-10 sm:pt-12 lg:min-h-[max(480px,35.16vw)] lg:grid-cols-[minmax(0,480px)_1fr] lg:gap-10 lg:py-0">
            <div className="relative z-10">
              <p className="tm-eyebrow">{eyebrow}</p>
              <h1
                id="product-ecosystem-title"
                className="mt-3 max-w-[590px] text-[34px] font-bold leading-[1.12] tracking-[-.035em] text-[#19354A] sm:text-[42px] lg:text-[42px]"
                data-testid="text-page-title"
              >
                {title}
              </h1>
              <p className="mt-5 max-w-[570px] text-[15px] leading-7 text-[#4A6178] sm:text-base">
                {desc}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/request-demo"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#01A5D0] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_18px_-12px_rgba(1,165,208,.9)] transition-colors hover:bg-[#078FB4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2"
                  data-testid="link-request-demo-ecosystem"
                >
                  <Activity aria-hidden="true" className="h-[17px] w-[17px]" />
                  Jadwalkan Demo
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <a
                  href="#software-catalog"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#B9DCE8] bg-white/90 px-5 py-3 text-sm font-bold text-[#19354A] transition-colors hover:border-[#01A5D0] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2"
                  data-testid="link-all-products"
                >
                  Lihat Seluruh Produk
                  <ArrowDown aria-hidden="true" className="h-4 w-4 text-[#078FB4]" />
                </a>
              </div>
            </div>

            <div className="hidden lg:block" aria-hidden="true" />
            <figure className="relative order-last -mx-5 mt-7 aspect-[2.84/1] w-[calc(100%+2.5rem)] overflow-hidden bg-[#E1F1FE] sm:-mx-8 sm:w-[calc(100%+4rem)] lg:hidden">
              <img
                src={img("product-hero-header.png")}
                alt="Ilustrasi antarmuka TARAMEDIC Clinic dan desain TARAMEDIC Kios Q pada area pendaftaran fasilitas kesehatan."
                width={1920}
                height={675}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-contain object-center"
                data-testid="image-product-hero-mobile"
              />
            </figure>
          </div>
        </div>

        <div className="tm-container">
          <div id="software-catalog" className="scroll-mt-24 pt-12 pb-12 sm:pt-16 sm:pb-16">
            <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
              <article className="relative isolate flex h-full flex-col overflow-hidden rounded-[20px] border border-[#D6EAF1] bg-white p-4 shadow-[0_12px_35px_-28px_rgba(16,45,73,.32)] sm:p-5">
                <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-10 h-56 w-56 rounded-full bg-[#E7F7FB]" />
                <div className="relative z-10 grid items-center gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(150px,40%)] sm:gap-4">
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CDEAF3] bg-[#F2FBFD] px-2.5 py-1 text-[10px] font-bold text-[#087FA1]">
                      <Monitor aria-hidden="true" className="h-3.5 w-3.5" /> Software
                    </span>
                    <h2 className="mt-2 text-[22px] font-bold leading-tight tracking-[-.025em] text-[#19354A] sm:text-[24px]">TARAMEDIC Clinic</h2>
                    <p className="mt-1 text-[11px] font-semibold leading-4 text-[#344F66] sm:text-xs">Clinic Management Information System</p>
                    <p className="mt-2 text-xs leading-[1.45] text-[#526A83]">{clinicDescription}</p>
                  </div>
                  <figure className="relative flex min-h-[138px] items-center justify-center sm:min-h-[150px]">
                    {clinicCardVisual ? (
                      <img
                        src={clinicCardVisual}
                        alt={clinicVisualAlt}
                        className="max-h-[170px] w-full object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <div
                        role="img"
                        aria-label="Visual produk belum tersedia"
                        className="flex min-h-[138px] w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#B8DDE8] bg-white/75 text-center text-[11px] font-medium text-[#5C8291] sm:min-h-[150px]"
                      >
                        <Monitor aria-hidden="true" className="h-8 w-8 text-[#60BBD0]" strokeWidth={1.5} />
                        <span>Visual produk belum tersedia</span>
                      </div>
                    )}
                  </figure>
                </div>
                <ul className="relative z-10 mt-4 grid grid-cols-2 gap-x-2 gap-y-3 border-t border-[#E3EEF3] pt-3 sm:gap-x-3">
                    {[
                      { label: "Administrasi Klinik", Icon: ClipboardList },
                      { label: "Pelayanan Klinis", Icon: Stethoscope },
                      { label: "Farmasi dan Persediaan", Icon: Pill },
                      { label: "Operasional Klinik", Icon: Activity },
                    ].map(({ label, Icon }, index) => (
                      <li
                        key={label}
                        className={`flex items-start gap-1.5 text-[10px] font-semibold leading-[1.35] text-[#344F66] sm:text-[11px] ${
                          index % 2 === 1
                            ? "sm:border-l sm:border-[#E3EEF3] sm:pl-2"
                            : "sm:pr-2"
                        }`}
                      >
                        <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-[#01A5D0]" strokeWidth={1.8} />
                        <span>{label}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#product-modules"
                    onClick={handleLearnProduct}
                    className="relative z-10 mt-auto inline-flex min-h-10 w-fit items-center gap-2 rounded-lg bg-[#01A5D0] px-4 py-2 pt-4 text-sm font-bold text-white transition-colors hover:bg-[#078FB4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2"
                    data-testid="link-learn-clinic"
                  >
                    Pelajari Produk <ArrowDown aria-hidden="true" className="h-4 w-4" />
                  </a>
              </article>

              <article className="relative isolate flex h-full flex-col overflow-hidden rounded-[20px] border border-[#D6EAF1] bg-white p-4 shadow-[0_12px_35px_-28px_rgba(16,45,73,.32)] sm:p-5">
                <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-10 h-56 w-56 rounded-full bg-[#E7F7FB]" />
                <div className="relative z-10 grid items-center gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(150px,40%)] sm:gap-4">
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CDEAF3] bg-[#F2FBFD] px-2.5 py-1 text-[10px] font-bold text-[#087FA1]">
                      <Monitor aria-hidden="true" className="h-3.5 w-3.5" /> Hardware
                    </span>
                    <h2 className="mt-2 text-[22px] font-bold leading-tight tracking-[-.025em] text-[#19354A] sm:text-[24px]">TARAMEDIC Kios Q</h2>
                    <p className="mt-1 text-[11px] font-semibold leading-4 text-[#344F66] sm:text-xs">Anjungan Pendaftaran dan Antrean Mandiri</p>
                    <p className="mt-2 text-xs leading-[1.45] text-[#526A83]">{kioskDescription}</p>
                  </div>
                  <figure className="relative flex min-h-[138px] items-center justify-center sm:min-h-[150px]">
                    <img
                      src={kioskVisual}
                      alt="Visual referensi desain TARAMEDIC Kios Q"
                      className="max-h-[170px] w-full object-contain"
                      loading="lazy"
                    />
                  </figure>
                </div>
                <ul className="relative z-10 mt-4 grid grid-cols-2 gap-x-2 gap-y-3 border-t border-[#E3EEF3] pt-3 sm:gap-x-3">
                    {[
                      { label: "Layar Sentuh", Icon: Monitor },
                      { label: "Pemindai Barcode", Icon: Barcode },
                      { label: "Kamera Wajah", Icon: ScanLine },
                      { label: "Printer Stiker dan Tiket", Icon: Printer },
                    ].map(({ label, Icon }, index) => (
                      <li
                        key={label}
                        className={`flex items-start gap-1.5 text-[10px] font-semibold leading-[1.35] text-[#344F66] sm:text-[11px] ${
                          index % 2 === 1
                            ? "sm:border-l sm:border-[#E3EEF3] sm:pl-2"
                            : "sm:pr-2"
                        }`}
                      >
                        <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-[#01A5D0]" strokeWidth={1.8} />
                        <span>{label}</span>
                      </li>
                    ))}
                </ul>
                <a
                  href="#product-modules"
                  onClick={handleLearnProduct}
                  className="relative z-10 mt-auto inline-flex min-h-10 w-fit items-center gap-2 rounded-lg border border-[#01A5D0] bg-white px-4 py-2 pt-4 text-sm font-bold text-[#087FA1] transition-colors hover:bg-[#F1FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2"
                  data-testid="link-learn-kios-q"
                >
                  Pelajari Produk <ArrowDown aria-hidden="true" className="h-4 w-4" />
                </a>
              </article>

              <article className="relative isolate flex h-full flex-col overflow-hidden rounded-[20px] border border-[#D6EAF1] bg-white p-4 shadow-[0_12px_35px_-28px_rgba(16,45,73,.32)] sm:p-5">
                <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-10 h-56 w-56 rounded-full bg-[#E7F7FB]" />
                <div className="relative z-10 grid items-center gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(150px,40%)] sm:gap-4">
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CDEAF3] bg-[#F2FBFD] px-2.5 py-1 text-[10px] font-bold text-[#087FA1]">
                      <Network aria-hidden="true" className="h-3.5 w-3.5" /> IT SERVICES
                    </span>
                    <h2 className="mt-2 text-[22px] font-bold leading-tight tracking-[-.025em] text-[#19354A] sm:text-[24px]">TARAMEDIC IT Infrastructure</h2>
                    <p className="mt-1 text-[11px] font-semibold leading-4 text-[#344F66] sm:text-xs">Network, Server &amp; IT Infrastructure Solutions</p>
                    <p className="mt-2 text-xs leading-[1.45] text-[#526A83]">Layanan perencanaan, pengadaan, instalasi, konfigurasi, integrasi, serta pemeliharaan infrastruktur teknologi informasi untuk mendukung kebutuhan operasional fasilitas kesehatan, perkantoran, dan organisasi.</p>
                  </div>
                  <figure className="relative flex min-h-[138px] items-center justify-center sm:min-h-[150px]" aria-label="Ilustrasi perangkat jaringan dan server">
                    <svg viewBox="0 0 260 180" role="img" aria-label="Rack server, switch, panel patch, dan kabel jaringan" className="h-[150px] w-full max-w-[230px]">
                      <defs>
                        <linearGradient id="infraRack" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#183D58"/><stop offset="1" stopColor="#0C2942"/></linearGradient>
                      </defs>
                      <path d="M16 143h228" stroke="#B8D8E3" strokeWidth="2"/>
                      <path d="M34 35h92v103H34z" fill="url(#infraRack)"/>
                      <path d="M43 45h74v24H43zm0 31h74v24H43zm0 31h74v21H43z" fill="#E9F6F8"/>
                      <path d="M51 53h34v8H51zm0 31h34v8H51zm0 29h34v6H51z" fill="#9CBAC8"/>
                      <circle cx="105" cy="57" r="3" fill="#01A5D0"/><circle cx="105" cy="88" r="3" fill="#58C2A5"/><circle cx="105" cy="118" r="3" fill="#F0B75D"/>
                      <path d="M151 64h68v29h-68z" fill="#DCEEF2" stroke="#9FC6D2" strokeWidth="2"/>
                      <path d="M159 73h7v10h-7zm12 0h7v10h-7zm12 0h7v10h-7zm12 0h7v10h-7zm12 0h5v10h-5z" fill="#1585A4"/>
                      <path d="M144 108h82v20h-82z" fill="#EDF6F8" stroke="#B4D3DD" strokeWidth="2"/>
                      <path d="M153 115h7v6h-7zm12 0h7v6h-7zm12 0h7v6h-7zm12 0h7v6h-7zm12 0h7v6h-7z" fill="#8BA8B5"/>
                      <path d="M146 79c-16 8-17 33-2 40m73-42c20 9 21 33 2 42" fill="none" stroke="#01A5D0" strokeWidth="2" strokeDasharray="4 4"/>
                      <path d="M193 129v13m-26 0h53" stroke="#7FA8B8" strokeWidth="2"/>
                      <circle cx="194" cy="37" r="12" fill="#E5F5F8"/><path d="M188 37h12m-6-6v12" stroke="#078FB4" strokeWidth="2"/>
                    </svg>
                  </figure>
                </div>
                <ul className="relative z-10 mt-4 grid grid-cols-2 gap-x-2 gap-y-3 border-t border-[#E3EEF3] pt-3 sm:gap-x-3">
                  {[
                    { label: "Network Infrastructure", Icon: Network },
                    { label: "Server Infrastructure", Icon: Server },
                    { label: "Structured Cabling", Icon: Ruler },
                    { label: "Wireless Networking", Icon: Wifi },
                    { label: "Security & Surveillance", Icon: ShieldCheck },
                    { label: "Telecommunication System", Icon: Activity },
                  ].map(({ label, Icon }, index) => (
                    <li
                      key={label}
                      className={`flex items-start gap-1.5 text-[10px] font-semibold leading-[1.35] text-[#344F66] sm:text-[11px] ${
                        index % 2 === 1
                          ? "sm:border-l sm:border-[#E3EEF3] sm:pl-2"
                          : "sm:pr-2"
                      }`}
                    >
                      <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-[#01A5D0]" strokeWidth={1.8} />
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/layanan/it-infrastructure" className="relative z-10 mt-auto inline-flex min-h-10 w-fit items-center gap-2 rounded-lg bg-[#01A5D0] px-4 py-2 pt-4 text-sm font-bold text-white transition-colors hover:bg-[#078FB4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2" data-testid="link-learn-it-infrastructure">
                  Pelajari Layanan <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </article>

            </div>

          </div>
        </div>
      </section>

      <ProductModulesExplorer screenshots={screenshots} />

      <section
        id="kios-q-detail"
        aria-labelledby="kios-q-title"
        className="scroll-mt-24 border-y border-[#DCEAF1] bg-[#F4FAFC]"
      >
        <div className="relative isolate overflow-hidden border-b border-[#DCEAF1] bg-[#F0F9FC]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -right-24 -top-40 h-[34rem] w-[34rem] rounded-full bg-[#D9F2F8] opacity-70" />
          </div>
          <div className="tm-container grid items-center gap-8 py-10 sm:py-12 md:grid-cols-[.88fr_1.12fr] md:gap-5 lg:gap-8 lg:py-14">
            <div className="relative z-10 min-w-0">
              <p className="tm-eyebrow">PERANGKAT LAYANAN MANDIRI</p>
              <h2
                id="kios-q-title"
                className="mt-3 text-[34px] font-bold leading-[1.08] tracking-[-.035em] text-[#19354A] sm:text-[36px] md:text-[30px] lg:text-[38px] xl:text-[44px]"
              >
                TARAMEDIC Kios Q
              </h2>
              <p className="mt-2 text-[15px] font-semibold leading-6 text-[#087FA1] sm:text-base">
                Anjungan Pendaftaran dan Antrean Mandiri
              </p>
              <p className="mt-4 max-w-[540px] text-[14px] leading-[1.7] text-[#526A83] sm:text-[15px]">
                {kioskDescription}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
                <Link
                  href="/request-demo"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#01A5D0] px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_18px_-12px_rgba(1,165,208,.8)] transition-colors hover:bg-[#078FB4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2"
                  data-testid="link-request-demo-kios-q-hero"
                >
                  Jadwalkan Demo
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <a
                  href="#kios-q-specifications"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#B9DCE8] bg-white px-5 py-2.5 text-sm font-bold text-[#19354A] transition-colors hover:border-[#01A5D0] hover:bg-[#F7FCFD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2"
                  data-testid="link-kios-q-specifications"
                >
                  Lihat Spesifikasi
                  <ArrowDown aria-hidden="true" className="h-4 w-4 text-[#078FB4]" />
                </a>
              </div>

              <ul className="mt-6 grid gap-3 border-t border-[#D5E8EF] pt-4 lg:grid-cols-3 lg:gap-2">
                {kioskBenefits.map(({ title, Icon }) => (
                  <li key={title} className="flex items-center gap-2 text-[11px] font-semibold leading-4 text-[#254C67] lg:items-start lg:text-[12px]">
                    <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#01A5D0]" strokeWidth={1.8} />
                    <span>{title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <KiosQGallery />
          </div>
        </div>

        <section
          id="kios-q-specifications"
          aria-labelledby="kios-q-specifications-title"
          className="scroll-mt-24 bg-[#F2FAFD] py-8 sm:py-10"
        >
          <div className="tm-container">
            <div className="rounded-2xl border border-[#D5EAF2] bg-white p-4 shadow-[0_8px_28px_-24px_rgba(16,45,73,.28)] sm:p-6 lg:p-8">
              <header className="border-b border-[#D5EAF2] pb-5 sm:pb-6">
                <p className="tm-eyebrow">INFORMASI PRODUK</p>
                <h2
                  id="kios-q-specifications-title"
                  className="mt-2 text-[26px] font-bold tracking-[-.03em] text-[#102B46] sm:text-[30px]"
                >
                  TARAMEDIC Kios Q
                </h2>
                <p className="mt-2 max-w-[780px] text-[13px] leading-6 text-[#526A83] sm:text-[14px]">
                  Ringkasan fitur, alur penggunaan, dan spesifikasi perangkat anjungan pendaftaran mandiri.
                </p>
              </header>

              <section
                aria-labelledby="kios-q-features-title"
                className="grid gap-5 py-5 sm:py-6 lg:grid-cols-[minmax(180px,.72fr)_minmax(0,1.28fr)] lg:gap-8"
              >
                <div className="lg:pt-2">
                  <h3
                    id="kios-q-features-title"
                    className="text-[20px] font-bold tracking-[-.02em] text-[#19354A] sm:text-[22px]"
                  >
                    Fitur Utama
                  </h3>
                  <p className="mt-2 max-w-[420px] text-[12px] leading-[1.55] text-[#526A83] sm:text-[13px]">
                    Berbagai fitur terintegrasi untuk mendukung proses pendaftaran dan pengelolaan antrean di fasilitas kesehatan.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {features.map(({ number, title, description, Icon }) => (
                    <article
                      key={number}
                      className="flex min-h-[108px] min-w-0 gap-2.5 rounded-xl border border-[#D5EAF2] bg-white p-3 sm:p-3.5"
                      data-testid={`kios-q-feature-${number}`}
                    >
                      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-[11px] bg-[#EAF8FC] text-[#01A5D0]">
                        <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0">
                        <h4 className="text-[13px] font-bold leading-[1.3] text-[#173C57]">
                          {title}
                        </h4>
                        <p className="mt-1 text-[11px] leading-[1.45] text-[#5B7184]">
                          {description}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <KiosQWorkflow />

              <section
                aria-labelledby="kios-q-technical-details-title"
                className="border-t border-[#D5EAF2] pt-5 sm:pt-6"
              >
                <div className="mb-4">
                  <h3
                    id="kios-q-technical-details-title"
                    className="text-[20px] font-bold tracking-[-.02em] text-[#19354A] sm:text-[22px]"
                  >
                    Spesifikasi Teknis
                  </h3>
                </div>

                <div className="grid min-w-0 grid-cols-1 items-start gap-3 md:grid-cols-2">
                  {kioskSpecificationCategories.map((category) => (
                    <KiosQSpecificationAccordion
                      key={category.id}
                      category={category}
                    />
                  ))}
                </div>

                <aside className="mt-3 grid grid-cols-[20px_minmax(0,1fr)] gap-2.5 rounded-xl border border-[#CFE7ED] bg-[#EFF9FB] p-3 sm:grid-cols-[22px_minmax(0,1fr)] sm:gap-3 sm:p-4">
                  <Info aria-hidden="true" className="mt-0.5 h-5 w-5 text-[#078FB4]" strokeWidth={1.8} />
                  <p className="text-[12px] leading-[1.55] text-[#526A83] sm:text-[13px]">
                    Spesifikasi teknis merupakan rancangan konfigurasi produk. Detail komponen, dimensi, dan kemampuan perangkat mengikuti hasil verifikasi unit produksi. Fitur tambahan dapat disesuaikan berdasarkan kebutuhan implementasi.
                  </p>
                </aside>
              </section>

              <div className="mt-5 flex flex-col gap-3 border-t border-[#D5EAF2] pt-5 sm:flex-row sm:justify-end">
                <Link
                  href="/request-demo"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#01A5D0] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#078FB4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2"
                  data-testid="link-request-demo-kios-q"
                >
                  Jadwalkan Demo <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <Link
                  href="/hubungi-kami"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#B9DCE8] bg-white px-4 py-2.5 text-sm font-semibold text-[#102D49] transition-colors hover:bg-[#F1FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2"
                  data-testid="link-consult-kios-q"
                >
                  Konsultasikan Kebutuhan
                </Link>
              </div>
            </div>
          </div>
        </section>
      </section>
    </div>
    </LocalizedTree>
  );
}

export default ProductEcosystemSections;
