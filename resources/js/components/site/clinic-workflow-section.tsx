import { useState } from "react";
import { LocalizedTree } from "@/lib/i18n";
import {
  ChevronRight,
  ClipboardList,
  FlaskConical,
  Folder,
  Info,
  Pill,
  ScanLine,
  Stethoscope,
  Ticket,
  UserRoundPlus,
  Wallet,
  type LucideIcon,
} from "lucide-react";

type RelatedModule = {
  title: string;
  icon: LucideIcon;
};

type WorkflowStage = {
  id: string;
  number: string;
  title: string;
  description: string;
  modules: RelatedModule[];
  icon: LucideIcon;
  optional?: boolean;
};

const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: "pendaftaran",
    number: "01",
    title: "Pendaftaran",
    description:
      "Pencatatan identitas pasien, registrasi kunjungan, dan pengaturan antrean.",
    modules: [
      { title: "Administrasi", icon: ClipboardList },
      { title: "Antrean Publik", icon: Ticket },
    ],
    icon: UserRoundPlus,
  },
  {
    id: "pemeriksaan-medis",
    number: "02",
    title: "Pemeriksaan Medis",
    description:
      "Pencatatan hasil pemeriksaan, asesmen, diagnosis, dan rencana tindak lanjut.",
    modules: [
      { title: "Pelayanan Klinis", icon: Stethoscope },
      { title: "Rekam Medis", icon: Folder },
    ],
    icon: Stethoscope,
  },
  {
    id: "pemeriksaan-penunjang",
    number: "03",
    title: "Pemeriksaan Penunjang",
    description:
      "Pengelolaan permintaan dan hasil pemeriksaan penunjang sesuai kebutuhan medis.",
    modules: [
      { title: "Laboratorium", icon: FlaskConical },
      { title: "Radiologi", icon: ScanLine },
    ],
    icon: FlaskConical,
    optional: true,
  },
  {
    id: "pelayanan-farmasi",
    number: "04",
    title: "Pelayanan Farmasi",
    description:
      "Pengelolaan resep, penyiapan obat, dan proses penyerahan kepada pasien.",
    modules: [{ title: "Farmasi", icon: Pill }],
    icon: Pill,
    optional: true,
  },
  {
    id: "pembayaran",
    number: "05",
    title: "Pembayaran",
    description:
      "Pengelolaan transaksi dan administrasi pembayaran pelayanan.",
    modules: [{ title: "Kasir", icon: Wallet }],
    icon: Wallet,
  },
];

const WORKFLOW_ANIMATIONS = `
  @keyframes taramedic-workflow-radar {
    0% { transform: scale(.85); opacity: .42; }
    100% { transform: scale(2.1); opacity: 0; }
  }
  @keyframes taramedic-workflow-card-reveal {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .taramedic-workflow-radar-wave {
    animation: taramedic-workflow-radar 2.4s ease-out infinite;
  }
  .taramedic-workflow-radar-wave-delayed {
    animation-delay: 1.2s;
  }
  .taramedic-workflow-card-reveal {
    animation: taramedic-workflow-card-reveal 260ms ease-out both;
  }
  @media (prefers-reduced-motion: reduce) {
    .taramedic-workflow-radar-wave,
    .taramedic-workflow-card-reveal {
      animation: none !important;
    }
  }
`;

function WorkflowNode({
  stage,
  active,
  layout,
  onSelect,
}: {
  stage: WorkflowStage;
  active: boolean;
  layout: "horizontal" | "vertical";
  onSelect: () => void;
}) {
  const Icon = stage.icon;
  const horizontal = layout === "horizontal";

  return (
    <button
      aria-current={active ? "step" : undefined}
      aria-label={`Pilih tahap ${stage.number}: ${stage.title}`}
      aria-pressed={active}
      className={`group min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 motion-reduce:transition-none ${
        horizontal
          ? "flex min-h-[108px] w-full flex-col items-center text-center"
          : "grid min-h-[68px] w-full grid-cols-[56px_minmax(0,1fr)] items-center gap-x-2 text-left"
      }`}
      data-testid={`workflow-node-${stage.id}-${layout}`}
      onClick={onSelect}
      type="button"
    >
      <span className={`relative grid shrink-0 place-items-center rounded-full border border-[#B9E5F0] bg-white transition-transform duration-250 group-hover:scale-105 motion-reduce:transition-none ${
        horizontal ? "h-[52px] w-[52px]" : "h-[56px] w-[56px]"
      }`}>
        {active && (
          <>
            <span
              aria-hidden="true"
              className="taramedic-workflow-radar-wave pointer-events-none absolute inset-0 rounded-full border border-[#01A5D0]"
            />
            <span
              aria-hidden="true"
              className="taramedic-workflow-radar-wave taramedic-workflow-radar-wave-delayed pointer-events-none absolute inset-0 rounded-full border border-[#01A5D0]"
            />
          </>
        )}
        <span
          className={`relative z-10 grid place-items-center rounded-full transition-colors duration-250 motion-reduce:transition-none ${
            horizontal ? "h-[40px] w-[40px]" : "h-[48px] w-[48px]"
          } ${
            active ? "bg-[#01A5D0] text-white" : "bg-white text-[#01A5D0]"
          }`}
        >
          <Icon aria-hidden="true" className="h-[21px] w-[21px]" strokeWidth={1.8} />
        </span>
      </span>
      {horizontal ? (
        <span className="mt-2 flex min-w-0 flex-col items-center gap-0.5 px-1">
          <span className={`text-[11px] font-bold ${active ? "text-[#01A5D0]" : "text-[#668097]"}`}>
            {stage.number}
          </span>
          <span className={`text-[12px] font-semibold leading-[1.25] sm:text-[13px] ${active ? "text-[#102D4D]" : "text-[#526B82]"}`}>
            {stage.title}
          </span>
        </span>
      ) : (
        <span className={`flex h-[60px] min-w-0 items-center justify-between gap-1.5 rounded-full border px-2.5 shadow-[0_5px_14px_-12px_rgba(16,45,77,.5)] transition-colors duration-250 motion-reduce:transition-none min-[360px]:px-3 ${
          active ? "border-[#9ADDEC] bg-[#E5F8FC]" : "border-[#DCE9EF] bg-white"
        }`}>
          <span className="flex min-w-0 items-center gap-1.5 min-[360px]:gap-2">
            <span className={`shrink-0 text-[12px] font-bold ${active ? "text-[#01A5D0]" : "text-[#142F4B]"}`}>
              {stage.number}
            </span>
            <span className={`line-clamp-2 min-w-0 text-[12px] font-semibold leading-[1.2] min-[360px]:text-[13px] ${active ? "text-[#142F4B]" : "text-[#526B82]"}`}>
              {stage.title}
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
      )}
    </button>
  );
}

function ActiveWorkflowCard({ stage }: { stage: WorkflowStage }) {
  const Icon = stage.icon;

  return (
    <LocalizedTree>
    <article
      aria-labelledby="active-workflow-stage-title"
      className="taramedic-workflow-card-reveal flex min-h-[208px] flex-col justify-center rounded-[20px] border border-[#DCE9EF] bg-white p-4 shadow-[0_10px_26px_-22px_rgba(16,45,77,.45)] sm:min-h-[190px] sm:p-6"
      data-testid={`workflow-card-${stage.id}`}
      key={stage.id}
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[16px] bg-[#EAF8FC] text-[#01A5D0] sm:h-12 sm:w-12">
          <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-x-2.5 sm:gap-y-2">
            <span className="text-[12px] font-extrabold uppercase tracking-[.08em] text-[#01A5D0]">
              Tahap {stage.number}
            </span>
            <h3
              className="text-[20px] font-bold leading-tight text-[#102D4D] sm:text-[19px]"
              id="active-workflow-stage-title"
            >
              {stage.title}
            </h3>
            {stage.optional && (
              <span className="rounded-full bg-[#DDF6FB] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[.04em] text-[#087C9B]">
                Sesuai kebutuhan
              </span>
            )}
          </div>
          <p className="mt-2 text-[13px] leading-[1.5] text-[#526B82] sm:text-[13px]">
            {stage.description}
          </p>
          <div className="mt-4 border-t border-[#E8F0F4] pt-3">
            <p className="text-[10px] font-bold uppercase tracking-[.12em] text-[#668097]">
              Modul terkait
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {stage.modules.map((module) => {
                const ModuleIcon = module.icon;
                return (
                  <span
                    className="inline-flex min-h-9 items-center gap-2 rounded-full bg-[#EAF8FC] px-3.5 py-1.5 text-[12px] font-semibold text-[#24465E]"
                    key={module.title}
                  >
                    <ModuleIcon
                      aria-hidden="true"
                      className="h-4 w-4 text-[#01A5D0]"
                      strokeWidth={1.8}
                    />
                    {module.title}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </article>
    </LocalizedTree>
  );
}

export function ClinicWorkflowSection({ order }: { order: number }) {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const activeStage = WORKFLOW_STAGES[activeStageIndex];

  return (
    <LocalizedTree>
    <section
      aria-labelledby="clinic-workflow-title"
      className="bg-[#F5FBFD] py-6 sm:py-16 lg:py-20"
      data-testid="section-clinic-workflow"
      id="clinic-workflow"
      style={{ order }}
    >
      <style>{WORKFLOW_ANIMATIONS}</style>
      <div className="tm-container">
        <header className="mx-auto max-w-[900px] text-center">
          <p
            className="text-[11px] font-bold uppercase tracking-[.16em] text-[#01A5D0] sm:text-[12px]"
            data-testid="text-clinic-workflow-eyebrow"
          >
            ALUR PELAYANAN KESEHATAN
          </p>
          <h2
            className="mt-1.5 text-[30px] font-bold leading-[1.18] tracking-[-.025em] text-[#102D4D] sm:text-[32px] lg:text-[36px]"
            data-testid="title-clinic-workflow"
            id="clinic-workflow-title"
          >
            Alur Pelayanan Pasien
          </h2>
          <p
            className="mx-auto mt-3 max-w-[850px] text-[15px] leading-[1.6] text-[#526B82]"
            data-testid="text-clinic-workflow-description"
          >
            TARAMEDIC mendukung kesinambungan proses pelayanan melalui modul pendaftaran, pemeriksaan medis, pemeriksaan penunjang, farmasi, dan pembayaran.
          </p>
        </header>

        <div
          aria-label="Tahapan alur pelayanan klinik"
          className="relative mt-8 hidden md:block"
          data-testid="timeline-clinic-workflow"
        >
          <div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-[26px] h-[2px] rounded-full bg-[#CBD8E1]"
          >
            {WORKFLOW_STAGES.slice(0, -1).map((stage, index) => (
              <span
                className={`absolute inset-y-0 rounded-full transition-colors duration-250 motion-reduce:transition-none ${
                  index < activeStageIndex ? "bg-[#01A5D0]" : "bg-[#CBD8E1]"
                }`}
                key={stage.id}
                style={{ left: `${index * 25}%`, width: "25%" }}
              />
            ))}
          </div>
          <ol className="relative grid grid-cols-5" aria-label="Pilih tahap pelayanan">
            {WORKFLOW_STAGES.map((stage, index) => (
              <li className="min-w-0" key={stage.id}>
                <WorkflowNode
                  active={index === activeStageIndex}
                  layout="horizontal"
                  onSelect={() => setActiveStageIndex(index)}
                  stage={stage}
                />
              </li>
            ))}
          </ol>
        </div>

        <div
          aria-label="Tahapan alur pelayanan klinik"
          className="relative mt-7 md:hidden"
          data-testid="timeline-clinic-workflow-mobile"
        >
          <div
            aria-hidden="true"
            className="absolute bottom-[34px] left-[27px] top-[34px] w-[2px] bg-[#CBD8E1]"
          >
            {WORKFLOW_STAGES.slice(0, -1).map((stage, index) => (
              <span
                className={`absolute inset-x-0 transition-colors duration-250 motion-reduce:transition-none ${
                  index < activeStageIndex ? "bg-[#01A5D0]" : "bg-[#CBD8E1]"
                }`}
                key={stage.id}
                style={{ height: "25%", top: `${index * 25}%` }}
              />
            ))}
          </div>
          <ol className="relative" aria-label="Pilih tahap pelayanan">
            {WORKFLOW_STAGES.map((stage, index) => (
              <li className="h-[68px]" key={stage.id}>
                <WorkflowNode
                  active={index === activeStageIndex}
                  layout="vertical"
                  onSelect={() => setActiveStageIndex(index)}
                  stage={stage}
                />
              </li>
            ))}
          </ol>
        </div>

        <div
          aria-live="polite"
          className="mx-auto mt-5 min-h-[224px] max-w-[940px]"
          data-testid="active-workflow-card-container"
        >
          <ActiveWorkflowCard stage={activeStage} />
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-[12px] border border-[#D2F0F7] bg-[#DDF6FB] px-4 py-3 text-[#102D4D] sm:items-center">
          <Info
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0 text-[#01A5D0] sm:mt-0"
            strokeWidth={1.8}
          />
          <p className="text-[13px] leading-[1.5]">
            <strong className="font-bold">Catatan:</strong> Pemeriksaan
            penunjang dan pelayanan farmasi dilakukan sesuai dengan kebutuhan
            pasien dan instruksi tenaga medis.
          </p>
        </div>
      </div>
    </section>
    </LocalizedTree>
  );
}
