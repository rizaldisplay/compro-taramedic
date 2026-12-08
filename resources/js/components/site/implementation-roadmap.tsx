import { useEffect, useRef, useState } from "react";
import { LocalizedTree } from "@/lib/i18n";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  Database,
  Eye,
  Handshake,
  Headset,
  Layers,
  MessagesSquare,
  Presentation,
  Rocket,
  Server,
  Settings,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

type ImplementationStage = {
  number: string;
  title: string;
  description: string;
  activities: string[];
  icon: LucideIcon;
};

const STAGES: ImplementationStage[] = [
  {
    number: "01",
    title: "Konsultasi Awal",
    description:
      "Diskusi awal untuk mengidentifikasi kebutuhan, proses operasional, dan ruang lingkup penerapan sistem.",
    activities: [
      "Identifikasi proses dan kebutuhan operasional.",
      "Pemetaan kendala dan prioritas.",
      "Penentuan ruang lingkup penerapan sistem.",
    ],
    icon: MessagesSquare,
  },
  {
    number: "02",
    title: "Analisis Kebutuhan",
    description:
      "Identifikasi alur kerja, kebutuhan pengguna, serta ruang lingkup sistem yang akan diterapkan.",
    activities: [
      "Identifikasi alur operasional.",
      "Pemetaan kebutuhan pengguna.",
      "Penentuan ruang lingkup sistem.",
    ],
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Perancangan Solusi",
    description:
      "Penyusunan konfigurasi dan pendekatan implementasi berdasarkan hasil analisis kebutuhan.",
    activities: [
      "Penyusunan pendekatan implementasi.",
      "Penyesuaian konfigurasi sistem.",
      "Persiapan rencana penerapan.",
    ],
    icon: Settings,
  },
  {
    number: "04",
    title: "Instalasi Sistem",
    description:
      "Persiapan sistem, pengaturan modul, parameter operasional, dan hak akses pengguna.",
    activities: [
      "Instalasi dan persiapan sistem.",
      "Konfigurasi modul.",
      "Pengaturan hak akses pengguna.",
    ],
    icon: Server,
  },
  {
    number: "05",
    title: "Migrasi Data",
    description:
      "Persiapan, pemetaan, dan pemindahan data yang telah disepakati ke dalam sistem.",
    activities: [
      "Persiapan data.",
      "Pemetaan struktur data.",
      "Validasi hasil migrasi.",
    ],
    icon: Database,
  },
  {
    number: "06",
    title: "Uji Kesiapan",
    description:
      "Verifikasi fungsi sistem dan kesesuaian alur operasional melalui uji penerimaan pengguna.",
    activities: [
      "Pengujian fungsi sistem.",
      "Evaluasi kesesuaian kebutuhan.",
      "Dokumentasi hasil uji penerimaan pengguna sesuai proses yang berlaku.",
    ],
    icon: ClipboardCheck,
  },
  {
    number: "07",
    title: "Pelatihan Pengguna",
    description:
      "Pembekalan penggunaan sistem berdasarkan peran dan tanggung jawab masing-masing pengguna.",
    activities: [
      "Pengenalan fungsi sistem.",
      "Pelatihan berdasarkan peran.",
      "Simulasi penggunaan sistem.",
    ],
    icon: Presentation,
  },
  {
    number: "08",
    title: "Go-Live",
    description:
      "Aktivasi sistem untuk mendukung operasional fasilitas kesehatan sesuai jadwal implementasi.",
    activities: [
      "Persiapan operasional.",
      "Aktivasi penggunaan sistem.",
      "Pemantauan awal operasional.",
    ],
    icon: Rocket,
  },
  {
    number: "09",
    title: "Pendampingan Pasca Implementasi",
    description:
      "Dukungan teknis dan pemeliharaan sistem untuk membantu menjaga keberlangsungan operasional.",
    activities: [
      "Pendampingan penggunaan sistem.",
      "Penanganan kendala teknis.",
      "Pemeliharaan sistem sesuai ketentuan layanan.",
    ],
    icon: Headset,
  },
];

const PHASES: { title: string; range: string; start: number; end: number; icon: LucideIcon }[] = [
  { title: "Persiapan", range: "Tahap 01 – 03", start: 0, end: 3, icon: Layers },
  { title: "Konfigurasi dan Implementasi", range: "Tahap 04 – 05", start: 3, end: 5, icon: Settings },
  { title: "Validasi dan Uji Kesiapan", range: "Tahap 06 – 07", start: 5, end: 7, icon: ShieldCheck },
  { title: "Go-Live dan Operasional", range: "Tahap 08", start: 7, end: 8, icon: Rocket },
  { title: "Pendampingan Pasca Implementasi", range: "Tahap 09", start: 8, end: 9, icon: Handshake },
];

const ROADMAP_MOTION = `
  @keyframes taramedic-implementation-radar {
    0% { transform: scale(.8); opacity: .45; }
    100% { transform: scale(2.15); opacity: 0; }
  }
  @keyframes taramedic-implementation-panel {
    from { opacity: 0; transform: translateY(7px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .taramedic-implementation-radar {
    animation: taramedic-implementation-radar 2.3s ease-out infinite;
  }
  .taramedic-implementation-radar-delayed {
    animation-delay: 1.15s;
  }
  .taramedic-implementation-panel-enter {
    animation: taramedic-implementation-panel 240ms ease-out both;
  }
  .taramedic-implementation-scroll {
    scrollbar-width: none;
    -ms-overflow-style: none;
    scroll-behavior: smooth;
  }
  .taramedic-implementation-scroll::-webkit-scrollbar {
    display: none;
  }
  @media (prefers-reduced-motion: reduce) {
    .taramedic-implementation-radar,
    .taramedic-implementation-panel-enter,
    .taramedic-implementation-scroll {
      animation: none !important;
      scroll-behavior: auto;
    }
  }
`;

function StageNumber({
  stage,
  active,
}: {
  stage: ImplementationStage;
  active: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[11px] font-bold transition-colors duration-250 motion-reduce:transition-none ${
        active
          ? "border-[#01A5D0] bg-[#01A5D0] text-white"
          : "border-[#CFE7F2] bg-white text-[#142F4B]"
      }`}
    >
      {active && (
        <>
          <span className="taramedic-implementation-radar pointer-events-none absolute inset-0 rounded-full border border-[#01A5D0]" />
          <span className="taramedic-implementation-radar taramedic-implementation-radar-delayed pointer-events-none absolute inset-0 rounded-full border border-[#01A5D0]" />
        </>
      )}
      {stage.number.slice(1)}
    </span>
  );
}

function StageCard({
  stage,
  active,
  onSelect,
}: {
  stage: ImplementationStage;
  active: boolean;
  onSelect: () => void;
}) {
  const Icon = stage.icon;
  return (
    <LocalizedTree>
    <button
      aria-controls="implementation-stage-details"
      aria-current={active ? "step" : undefined}
      aria-pressed={active}
      aria-label={`Pilih tahap ${stage.number}: ${stage.title}`}
      className={`group relative flex min-h-[104px] w-full flex-col items-center justify-center gap-2 rounded-[14px] border px-3 pb-3 pt-7 text-center shadow-[0_4px_14px_-12px_rgba(20,47,75,.4)] transition-[color,background-color,border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 motion-reduce:transition-none ${
        active
          ? "border-[#01A5D0] bg-[#E8F8FC] text-[#142F4B] shadow-[0_6px_18px_-12px_rgba(1,165,208,.45)]"
          : "border-[#DCEAF2] bg-white text-[#142F4B] hover:border-[#01A5D0] hover:bg-[#F5FBFD]"
      }`}
      data-stage-number={stage.number}
      data-testid={`implementation-stage-${stage.number}`}
      onClick={onSelect}
      type="button"
    >
      <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
        <StageNumber active={active} stage={stage} />
      </span>
      <Icon
        aria-hidden="true"
        className={`h-6 w-6 shrink-0 transition-colors duration-200 ${
          active ? "text-[#01A5D0]" : "text-[#01A5D0]"
        }`}
        strokeWidth={1.7}
      />
      <span className="text-[12px] font-semibold leading-[1.25] text-[#142F4B] sm:text-[13px]">
        {stage.title}
      </span>
    </button>
    </LocalizedTree>
  );
}

export function ImplementationRoadmap({ order }: { order: number }) {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [showAllStages, setShowAllStages] = useState(false);
  const mobileStageTrackRef = useRef<HTMLDivElement>(null);
  const activeStage = STAGES[activeStageIndex];
  const activePhaseIndex = PHASES.findIndex(
    (phase) => activeStageIndex >= phase.start && activeStageIndex < phase.end,
  );
  const activePhase = PHASES[activePhaseIndex];
  const phaseStages = STAGES.slice(activePhase.start, activePhase.end);
  const isFirstStage = activeStageIndex === 0;
  const isLastStage = activeStageIndex === STAGES.length - 1;

  useEffect(() => {
    if (showAllStages) return;
    const centerSelectedCard = () => {
      const track = mobileStageTrackRef.current;
      if (!track || track.clientWidth === 0) return;
      const selectedCard = track.querySelector<HTMLElement>(
        `[data-stage-number="${activeStage.number}"]`,
      );
      if (!selectedCard) return;
      const cardBounds = selectedCard.getBoundingClientRect();
      const trackBounds = track.getBoundingClientRect();
      const centerOffset =
        cardBounds.left + cardBounds.width / 2 - (trackBounds.left + trackBounds.width / 2);
      const maxScrollLeft = track.scrollWidth - track.clientWidth;
      track.scrollTo({
        left: Math.max(0, Math.min(maxScrollLeft, track.scrollLeft + centerOffset)),
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    };

    centerSelectedCard();
    window.addEventListener("resize", centerSelectedCard);
    return () => window.removeEventListener("resize", centerSelectedCard);
  }, [activePhaseIndex, activeStage.number, showAllStages]);

  const selectPhase = (phaseIndex: number) => {
    setActiveStageIndex(PHASES[phaseIndex].start);
    setShowAllStages(false);
  };

  const selectStage = (index: number) => setActiveStageIndex(index);
  const moveStage = (offset: number) => {
    setActiveStageIndex((current) =>
      Math.max(0, Math.min(STAGES.length - 1, current + offset)),
    );
  };

  return (
    <LocalizedTree>
    <section
      aria-labelledby="implementation-roadmap-title"
      className="bg-white pb-8 pt-6 sm:pb-10 sm:pt-6 lg:pb-8 lg:pt-6"
      data-testid="section-implementation-roadmap"
      id="implementation-roadmap"
      style={{ order }}
    >
      <style>{ROADMAP_MOTION}</style>
      <div className="tm-container">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#01A5D0] sm:text-[12px]">
            IMPLEMENTASI SISTEM
          </p>
          <h2
            className="mt-1.5 text-[24px] font-bold leading-[1.18] tracking-[-.02em] text-[#102A43] sm:text-[26px] lg:text-[24px]"
            data-testid="title-implementation-roadmap"
            id="implementation-roadmap-title"
          >
            Tahapan Persiapan Implementasi Sistem
          </h2>
          <p className="mx-auto mt-2 max-w-[900px] text-[12px] leading-[1.5] text-[#4A6178]">
            Identifikasi kebutuhan fasilitas, persiapan infrastruktur, konfigurasi sistem, pengujian fungsi, pelatihan pengguna, pendampingan operasional.
          </p>
        </header>

        <div
          aria-label="Kelompok fase implementasi"
          className="taramedic-implementation-scroll mt-5 flex snap-x gap-2 overflow-x-auto pb-2 sm:grid sm:grid-cols-5 sm:overflow-visible"
          role="tablist"
        >
          {PHASES.map((phase, phaseIndex) => {
            const Icon = phase.icon;
            const active = phaseIndex === activePhaseIndex;
            return (
              <button
                aria-controls="implementation-phase-panel"
                aria-selected={active}
                className={`flex min-h-[52px] min-w-[174px] snap-start items-center gap-2.5 rounded-[12px] border px-3 py-2 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 motion-reduce:transition-none sm:min-w-0 sm:px-2.5 lg:px-3.5 ${
                  active
                    ? "border-[#01A5D0] bg-[#01A5D0] text-white shadow-[0_5px_14px_-10px_rgba(1,165,208,.65)]"
                    : "border-[#DCEAF2] bg-white text-[#142F4B] hover:border-[#9BD9E8] hover:bg-[#F4FBFD]"
                }`}
                data-testid={`implementation-phase-${phaseIndex + 1}`}
                id={`implementation-phase-tab-${phaseIndex + 1}`}
                key={phase.title}
                onClick={() => selectPhase(phaseIndex)}
                role="tab"
                type="button"
              >
                <Icon
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 ${active ? "text-white" : "text-[#01A5D0]"}`}
                  strokeWidth={1.7}
                />
                <span className="min-w-0 flex-1">
                  <span className={`block whitespace-normal text-[11px] font-semibold leading-tight sm:text-[12px] ${active ? "text-white" : "text-[#142F4B]"}`}>
                    {phase.title}
                  </span>
                  <span className={`mt-0.5 block text-[9px] leading-tight sm:text-[10px] ${active ? "text-white/85" : "text-[#526A7D]"}`}>
                    {phase.range}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          aria-labelledby={`implementation-phase-tab-${activePhaseIndex + 1}`}
          className="mt-4"
          id="implementation-phase-panel"
          role="tabpanel"
        >
          {showAllStages ? (
            <div
              aria-label="Seluruh sembilan tahap implementasi"
              className="mt-6"
              data-testid="implementation-all-stages"
            >
              <div
                aria-label="Timeline seluruh sembilan tahap implementasi"
                className="relative hidden md:block"
                data-testid="implementation-all-stages-desktop"
              >
                <div
                  aria-hidden="true"
                  className="absolute left-[5.4%] right-[5.4%] top-[13px] h-[2px] rounded-full bg-[#74D1E5]"
                />
                <div className="overflow-x-auto pb-2">
                  <ol className="relative grid min-w-[900px] grid-cols-9 gap-2 lg:min-w-0">
                    {STAGES.map((stage, index) => {
                      const Icon = stage.icon;
                      const active = activeStageIndex === index;
                      return (
                        <li className="min-w-0" key={stage.number}>
                          <button
                            aria-controls="implementation-stage-details"
                            aria-current={active ? "step" : undefined}
                            aria-label={`Pilih tahap ${stage.number}: ${stage.title}`}
                            aria-pressed={active}
                            className="group flex w-full min-w-0 flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2"
                            data-testid={`implementation-all-stage-desktop-${stage.number}`}
                            onClick={() => selectStage(index)}
                            type="button"
                          >
                            <StageNumber active={active} stage={stage} />
                            <span aria-hidden="true" className="h-2 w-[2px] shrink-0 bg-[#74D1E5]" />
                            <span
                              className={`relative flex min-h-[96px] w-full flex-col items-center justify-center gap-1.5 rounded-[12px] border px-1.5 py-2 shadow-[0_4px_14px_-12px_rgba(20,47,75,.4)] transition-colors duration-250 motion-reduce:transition-none sm:min-h-[100px] ${
                                active
                                  ? "border-[#01A5D0] bg-[#E8F8FC] text-[#142F4B] group-hover:bg-[#01A5D0] group-hover:text-white"
                                  : "border-[#DCEAF2] bg-white text-[#142F4B] hover:border-[#01A5D0] hover:bg-[#01A5D0] hover:text-white"
                              }`}
                            >
                              <Icon
                                aria-hidden="true"
                                className="h-5 w-5 shrink-0 text-[#01A5D0] transition-colors duration-250 group-hover:text-white"
                                strokeWidth={1.7}
                              />
                              <span className="line-clamp-3 text-[10px] font-semibold leading-[1.2] group-hover:text-white sm:text-[11px]">
                                {stage.title}
                              </span>
                              <ChevronDown
                                aria-hidden="true"
                                className={`h-4 w-4 shrink-0 text-[#01A5D0] transition-all duration-250 group-hover:text-white motion-reduce:transition-none ${
                                  active ? "rotate-180" : ""
                                }`}
                              />
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>

              <div
                aria-label="Daftar sembilan tahap implementasi"
                className="relative md:hidden"
                data-testid="implementation-all-stages-mobile"
              >
                <div
                  aria-hidden="true"
                  className="absolute bottom-5 left-[13px] top-5 w-[2px] bg-[#A9DFEA]"
                />
                <ol className="relative space-y-2">
                  {STAGES.map((stage, index) => {
                    const Icon = stage.icon;
                    const active = activeStageIndex === index;
                    return (
                      <li className="min-w-0" key={stage.number}>
                        <button
                          aria-controls="implementation-stage-details"
                          aria-current={active ? "step" : undefined}
                          aria-label={`Pilih tahap ${stage.number}: ${stage.title}`}
                          aria-pressed={active}
                          className="group grid w-full min-w-0 grid-cols-[28px_minmax(0,1fr)] items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2"
                          data-testid={`implementation-all-stage-mobile-${stage.number}`}
                          onClick={() => selectStage(index)}
                          type="button"
                        >
                          <StageNumber active={active} stage={stage} />
                          <span
                            className={`flex min-h-[52px] min-w-0 items-center gap-2.5 rounded-[12px] border px-3 py-2 shadow-[0_4px_14px_-12px_rgba(20,47,75,.4)] transition-colors duration-250 motion-reduce:transition-none ${
                              active
                                ? "border-[#01A5D0] bg-[#E8F8FC] text-[#142F4B] group-hover:bg-[#01A5D0] group-hover:text-white"
                                : "border-[#DCEAF2] bg-white text-[#142F4B] group-hover:border-[#01A5D0] group-hover:bg-[#01A5D0] group-hover:text-white"
                            }`}
                          >
                            <Icon
                              aria-hidden="true"
                              className="h-5 w-5 shrink-0 text-[#01A5D0] transition-colors duration-250 group-hover:text-white"
                              strokeWidth={1.7}
                            />
                            <span className="min-w-0 flex-1 text-[12px] font-semibold leading-tight group-hover:text-white">
                              {stage.title}
                            </span>
                            <ChevronDown
                              aria-hidden="true"
                              className={`h-4 w-4 shrink-0 text-[#01A5D0] transition-all duration-250 group-hover:text-white motion-reduce:transition-none ${
                                active ? "rotate-180" : ""
                              }`}
                            />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          ) : (
            <>
              <div
                aria-label="Kartu tahapan dalam fase aktif"
                className="hidden md:grid"
                data-testid="implementation-timeline-desktop"
              >
                <div className="grid grid-cols-[40px_minmax(0,1fr)_40px] items-center gap-3">
                  <button
                    aria-label="Ke tahap sebelumnya"
                    className="grid h-10 w-10 place-items-center rounded-full border border-[#DCEAF2] bg-white text-[#087D9B] transition-colors hover:border-[#01A5D0] hover:bg-[#F4FBFD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-35"
                    data-testid="button-implementation-previous"
                    disabled={isFirstStage}
                    onClick={() => moveStage(-1)}
                    type="button"
                  >
                    <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                  </button>
                  <ol className={`grid gap-3 ${phaseStages.length === 1 ? "mx-auto w-full max-w-sm grid-cols-1" : phaseStages.length === 2 ? "mx-auto w-full max-w-3xl grid-cols-2" : "grid-cols-3"}`}>
                    {phaseStages.map((stage) => {
                      const index = STAGES.findIndex((item) => item.number === stage.number);
                      return (
                        <li className="min-w-0 px-1 pt-3" key={stage.number}>
                          <StageCard
                            active={activeStageIndex === index}
                            onSelect={() => selectStage(index)}
                            stage={stage}
                          />
                        </li>
                      );
                    })}
                  </ol>
                  <button
                    aria-label="Ke tahap berikutnya"
                    className="grid h-10 w-10 place-items-center rounded-full border border-[#DCEAF2] bg-white text-[#087D9B] transition-colors hover:border-[#01A5D0] hover:bg-[#F4FBFD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-35"
                    data-testid="button-implementation-next"
                    disabled={isLastStage}
                    onClick={() => moveStage(1)}
                    type="button"
                  >
                    <ChevronRight aria-hidden="true" className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div
                aria-label="Carousel tahapan implementasi"
                className="mt-2 grid grid-cols-[36px_minmax(0,1fr)_36px] items-center gap-2 md:hidden"
                data-testid="implementation-timeline-mobile"
              >
                <button
                  aria-label="Ke tahap sebelumnya"
                  className="grid h-9 w-9 place-items-center rounded-full border border-[#DCEAF2] bg-white text-[#087D9B] transition-colors hover:border-[#01A5D0] hover:bg-[#F4FBFD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-35"
                  data-testid="button-implementation-previous-mobile"
                  disabled={isFirstStage}
                  onClick={() => moveStage(-1)}
                  type="button"
                >
                  <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                </button>
                <div
                  className="taramedic-implementation-scroll min-w-0 snap-x snap-mandatory overflow-x-auto px-1 pb-3 pt-8"
                  ref={mobileStageTrackRef}
                >
                  <ol className="flex gap-3">
                    {phaseStages.map((stage) => {
                      const index = STAGES.findIndex((item) => item.number === stage.number);
                      return (
                        <li className="w-[calc(100%-8px)] min-w-[220px] max-w-[320px] shrink-0 snap-center" key={stage.number}>
                          <StageCard
                            active={activeStageIndex === index}
                            onSelect={() => selectStage(index)}
                            stage={stage}
                          />
                        </li>
                      );
                    })}
                  </ol>
                </div>
                <button
                  aria-label="Ke tahap berikutnya"
                  className="grid h-9 w-9 place-items-center rounded-full border border-[#DCEAF2] bg-white text-[#087D9B] transition-colors hover:border-[#01A5D0] hover:bg-[#F4FBFD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-35"
                  data-testid="button-implementation-next-mobile"
                  disabled={isLastStage}
                  onClick={() => moveStage(1)}
                  type="button"
                >
                  <ChevronRight aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>
            </>
          )}
        </div>

        <div
          aria-live="polite"
          className="mt-4"
          data-testid="implementation-detail-container"
          id="implementation-stage-details"
        >
          <article
            aria-labelledby="implementation-active-stage-title"
            className="taramedic-implementation-panel-enter rounded-[14px] border border-[#B9E5F0] bg-[#FBFEFF] p-3 shadow-[0_8px_24px_-20px_rgba(20,47,75,.5)] sm:p-4"
            data-testid={`implementation-detail-${activeStage.number}`}
            key={activeStage.number}
          >
            <div className="grid gap-4 md:grid-cols-[68px_minmax(0,1fr)] lg:grid-cols-[80px_minmax(0,1.15fr)_minmax(0,.95fr)] lg:gap-0">
              <div className="flex items-center gap-3 md:flex-col md:items-start md:border-r md:border-[#DCEAF2] md:pr-4 lg:py-1">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[12px] bg-[#EAF8FC] text-[#01A5D0] sm:h-14 sm:w-14">
                  <activeStage.icon aria-hidden="true" className="h-7 w-7" strokeWidth={1.6} />
                </span>
              </div>
              <div className="min-w-0 md:pl-4 md:py-1 lg:pr-5">
                <span className="inline-flex rounded-full bg-[#DDF4FA] px-2.5 py-1 text-[9px] font-bold leading-none text-[#087D9B]">
                  Tahap {activeStage.number}
                </span>
                <h3 className="mt-1.5 text-[16px] font-bold leading-tight text-[#102A43]" id="implementation-active-stage-title">
                  {activeStage.title}
                </h3>
                <p className="mt-1.5 text-[11px] leading-[1.4] text-[#4A6178] sm:text-[12px]">
                  {activeStage.description}
                </p>
              </div>
              <div className="border-t border-[#DCEAF2] pt-3 md:col-span-2 md:pl-4 lg:col-span-1 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-1">
                <h4 className="text-[11px] font-bold text-[#102A43] sm:text-[12px]">Aktivitas Utama</h4>
                <ul className="mt-2 space-y-1.5">
                  {activeStage.activities.map((activity) => (
                    <li className="flex items-start gap-2 text-[11px] leading-[1.3] text-[#3E5468]" key={activity}>
                      <span className="mt-[1px] grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full bg-[#01A5D0] text-white">
                        <Check aria-hidden="true" className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>

        <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            aria-controls="implementation-phase-panel"
            aria-expanded={showAllStages}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[#01A5D0] bg-white px-5 py-2 text-[12px] font-semibold text-[#087D9B] transition-colors duration-200 hover:bg-[#01A5D0] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 motion-reduce:transition-none"
            data-testid="button-toggle-all-stages"
            onClick={() => setShowAllStages((value) => !value)}
            type="button"
          >
            {showAllStages ? (
              <>
                <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                Kembali ke Ringkasan Tahapan
              </>
            ) : (
              <>
                <Eye aria-hidden="true" className="h-4 w-4" />
                Lihat Seluruh Tahapan
              </>
            )}
          </button>
          {!showAllStages && (
            <button
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#01A5D0] px-5 py-2 text-[12px] font-semibold text-white shadow-[0_6px_16px_-10px_rgba(1,165,208,.7)] transition-colors duration-200 hover:bg-[#078FB4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-45 motion-reduce:transition-none"
              data-testid="button-implementation-continue"
              disabled={isLastStage}
              onClick={() => moveStage(1)}
              type="button"
            >
              Lanjut ke Tahap Berikutnya
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          )}
        </div>

        {!showAllStages && (
          <div
            aria-label={`Fase ${activePhaseIndex + 1} dari ${PHASES.length}`}
            className="mt-4 flex items-center justify-center gap-2"
            data-testid="implementation-progress"
          >
            <span className="sr-only" aria-live="polite">
              Fase {activePhaseIndex + 1} dari {PHASES.length}
            </span>
            {PHASES.map((phase, index) => (
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full transition-colors duration-200 motion-reduce:transition-none ${
                  activePhaseIndex === index ? "bg-[#01A5D0]" : "bg-[#C7DDE7]"
                }`}
                key={phase.title}
              />
            ))}
          </div>
        )}
      </div>
    </section>
    </LocalizedTree>
  );
}
