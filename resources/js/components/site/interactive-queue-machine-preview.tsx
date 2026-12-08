import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Expand,
  HelpCircle,
  LockKeyhole,
  Minimize2,
  ShieldCheck,
  TicketCheck,
  CreditCard,
} from "lucide-react";

const CANVAS_WIDTH = 1440;
const CANVAS_HEIGHT = 810;

export type QueueRegistrationTypeId = "bpjs" | "umum" | "asuransi";

type RegistrationType = {
  id: QueueRegistrationTypeId;
  letter: string;
  title: string;
  subtitle: string;
  description: string;
  color: string;
  tint: string;
  icon: typeof ShieldCheck;
};

const registrationTypes: RegistrationType[] = [
  {
    id: "bpjs",
    letter: "A",
    title: "Pasien BPJS",
    subtitle: "Peserta BPJS / JKN",
    description: "Menggunakan kartu BPJS untuk berobat di klinik ini",
    color: "#3188c9",
    tint: "#e8f4fb",
    icon: TicketCheck,
  },
  {
    id: "umum",
    letter: "B",
    title: "Pasien Umum",
    subtitle: "Pembayaran pribadi",
    description: "Pasien umum / non-BPJS membayar secara pribadi",
    color: "#43b88b",
    tint: "#e7f7f1",
    icon: CreditCard,
  },
  {
    id: "asuransi",
    letter: "C",
    title: "Pasien Asuransi",
    subtitle: "Penjamin asuransi",
    description: "Gunakan penjamin asuransi sesuai otorisasi klinik",
    color: "#d49238",
    tint: "#fff3df",
    icon: ShieldCheck,
  },
];

function getJakartaClock(now: Date) {
  return {
    time: new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(now),
    date: new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta",
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(now),
  };
}

export function InteractiveQueueMachinePreview({
  onToggleExpand,
  isExpanded = false,
  selectedType,
  onSelectType,
}: {
  onToggleExpand: () => void;
  isExpanded?: boolean;
  selectedType?: QueueRegistrationTypeId | null;
  onSelectType?: (selectedType: QueueRegistrationTypeId | null) => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [localSelected, setLocalSelected] =
    useState<QueueRegistrationTypeId | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [clock, setClock] = useState(() => getJakartaClock(new Date()));
  const selected = selectedType === undefined ? localSelected : selectedType;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width && height) {
        setScale(Math.min(width / CANVAS_WIDTH, height / CANVAS_HEIGHT));
      }
    });
    resize.observe(host);
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    const update = () => setClock(getJakartaClock(new Date()));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!helpOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setHelpOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [helpOpen]);

  return (
    <div
      className="tq-preview"
      data-testid="taramedic-queue-machine-preview"
      ref={hostRef}
      role="region"
      aria-label="Preview mesin antrean TARAMEDIC"
      tabIndex={0}
    >
      <div
        className="tq-stage"
        style={{ width: CANVAS_WIDTH * scale, height: CANVAS_HEIGHT * scale }}
      >
        <main
          className="tq-canvas"
          style={{ transform: `scale(${scale})` }}
          data-testid="queue-machine-screen"
        >
          <span className="tq-cross tq-cross-top" aria-hidden="true" />
          <span className="tq-cross tq-cross-bottom" aria-hidden="true" />

          <header className="tq-header">
            <img
              className="tq-logo"
              src={`/img/logo-main-horizontal.png`}
              alt="TARAMEDIC"
              data-testid="img-queue-machine-logo"
            />
            <div className="tq-header-right">
              <div className="tq-clock-block">
                <h1>MESIN ANTREAN</h1>
                <p className="tq-time">
                  <Clock3 aria-hidden="true" />
                  <strong>{clock.time}</strong>
                  <span>WIB</span>
                </p>
                <p className="tq-date">
                  <CalendarDays aria-hidden="true" />
                  <span>{clock.date}</span>
                </p>
              </div>
              <button
                className="tq-expand"
                type="button"
                aria-label={isExpanded ? "Kecilkan preview" : "Perbesar preview"}
                title={isExpanded ? "Kecilkan preview" : "Perbesar preview"}
                data-testid="button-queue-machine-expand"
                onClick={onToggleExpand}
              >
                {isExpanded ? (
                  <Minimize2 aria-hidden="true" />
                ) : (
                  <Expand aria-hidden="true" />
                )}
              </button>
            </div>
          </header>

          <section className="tq-content" aria-labelledby="tq-title">
            <div className="tq-step">LANGKAH 1 DARI 2</div>
            <h2 id="tq-title">PILIH JENIS PENDAFTARAN</h2>
            <p className="tq-subtitle">Silakan Pilih Sesuai Kepesertaan Anda.</p>

            <div className="tq-card-row" role="group" aria-label="Jenis pendaftaran">
              {registrationTypes.map((type) => {
                const Icon = type.icon;
                const isSelected = selected === type.id;
                return (
                  <button
                    className={`tq-card tq-card-${type.id}${isSelected ? " is-selected" : ""}`}
                    key={type.id}
                    type="button"
                    aria-pressed={isSelected}
                    data-testid={`button-queue-type-${type.id}`}
                    onClick={() => {
                      const nextSelection = isSelected ? null : type.id;
                      if (onSelectType) onSelectType(nextSelection);
                      else setLocalSelected(nextSelection);
                    }}
                    style={
                      {
                        "--card-accent": type.color,
                        "--card-tint": type.tint,
                      } as CSSProperties
                    }
                  >
                    <span className="tq-card-main">
                      <span className="tq-letter">{type.letter}</span>
                      <span className="tq-card-heading">
                        <strong>{type.title}</strong>
                        <small>{type.subtitle}</small>
                      </span>
                      <span className="tq-arrow">
                        <ArrowRight aria-hidden="true" />
                      </span>
                    </span>
                    <span className="tq-card-description">
                      <span className="tq-description-icon">
                        <Icon aria-hidden="true" />
                      </span>
                      <span>{type.description}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <footer className="tq-footer">
            <div className="tq-privacy">
              <span className="tq-lock">
                <LockKeyhole aria-hidden="true" />
              </span>
              <span>
                <strong>Privasi terjaga</strong>
                <small>Tiket antrean tidak menampilkan data pribadi.</small>
              </span>
            </div>
            <div className="tq-help-wrap">
              {helpOpen && (
                <div
                  className="tq-help-popover"
                  role="dialog"
                  aria-label="Bantuan"
                  data-testid="popover-queue-machine-help"
                >
                  Silakan hubungi petugas klinik.
                </div>
              )}
              <button
                className="tq-help"
                type="button"
                aria-expanded={helpOpen}
                aria-label={helpOpen ? "Tutup bantuan" : "Butuh bantuan?"}
                data-testid="button-queue-machine-help"
                onClick={() => setHelpOpen((value) => !value)}
              >
                <span className="tq-help-icon">
                  <HelpCircle aria-hidden="true" />
                </span>
                <span>
                  <strong>Butuh bantuan?</strong>
                  <small>Silakan hubungi petugas klinik.</small>
                </span>
              </button>
            </div>
          </footer>
        </main>
      </div>

      <style>{`
        .tq-preview {
          position: relative;
          width: 100%;
          height: 100%;
          min-width: 0;
          min-height: 0;
          overflow: hidden;
          background: #f2f9fc;
          color: #183b59;
          font-family: "Segoe UI", Arial, sans-serif;
          line-height: 1.35;
          isolation: isolate;
        }
        .tq-preview * { box-sizing: border-box; }
        .tq-preview button { font: inherit; }
        .tq-preview button:focus-visible { outline: 3px solid #74bfd5; outline-offset: 4px; }
        .tq-stage { position: relative; margin: 0 auto; }
        .tq-canvas {
          position: absolute;
          inset: 0 auto auto 0;
          width: 1440px;
          height: 810px;
          overflow: hidden;
          transform-origin: top left;
          background: #f2f9fc;
        }
        .tq-logo {
          position: absolute;
          top: 38px;
          left: 164px;
          width: 184px;
          height: 56px;
          object-fit: contain;
          object-position: left center;
        }
        .tq-header {
          position: absolute;
          top: 22px;
          left: 0;
          right: 158px;
          height: 78px;
        }
        .tq-header-right {
          position: absolute;
          top: 0;
          right: 0;
          display: flex;
          align-items: center;
          gap: 48px;
        }
        .tq-clock-block { min-width: 169px; }
        .tq-clock-block h1 {
          margin: 0 0 2px;
          color: #173a59;
          font-size: 18px;
          font-weight: 750;
          letter-spacing: .075em;
          line-height: 1.15;
        }
        .tq-time, .tq-date {
          display: flex;
          align-items: center;
          gap: 7px;
          margin: 0;
          white-space: nowrap;
        }
        .tq-time { color: #138da4; font-size: 16px; font-weight: 700; }
        .tq-time svg { width: 15px; height: 15px; stroke-width: 2; }
        .tq-time strong { font-variant-numeric: tabular-nums; }
        .tq-time span { font-size: 10px; font-weight: 700; }
        .tq-date { margin-top: 2px; color: #718592; font-size: 12px; }
        .tq-date svg { width: 14px; height: 14px; color: #7ba7b5; }
        .tq-expand {
          display: grid;
          width: 50px;
          height: 50px;
          padding: 0;
          place-items: center;
          border: 1px solid #dce8ed;
          border-radius: 12px;
          background: rgba(255,255,255,.3);
          color: #318f9f;
          cursor: pointer;
          transition: background-color .18s ease, border-color .18s ease, transform .18s ease;
        }
        .tq-expand:hover { transform: translateY(-2px); border-color: #9dcbd6; background: #fff; }
        .tq-expand svg { width: 20px; height: 20px; stroke-width: 1.8; }
        .tq-cross {
          position: absolute;
          width: 72px;
          height: 72px;
          opacity: .47;
          pointer-events: none;
        }
        .tq-cross::before, .tq-cross::after {
          position: absolute;
          content: "";
          display: block;
          background: #dceff5;
        }
        .tq-cross::before { top: 0; left: 26px; width: 20px; height: 72px; }
        .tq-cross::after { top: 26px; left: 0; width: 72px; height: 20px; }
        .tq-cross-top { top: 113px; right: 3px; transform: scale(1.4); }
        .tq-cross-bottom { bottom: 86px; left: 24px; transform: scale(1.08); }
        .tq-content {
          position: absolute;
          top: 210px;
          left: 0;
          width: 100%;
          text-align: center;
        }
        .tq-step {
          display: inline-flex;
          align-items: center;
          height: 25px;
          padding: 0 12px;
          border-radius: 99px;
          background: #e6f4f8;
          color: #4f7e8d;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .025em;
        }
        .tq-content h2 {
          margin: 12px 0 0;
          color: #173b5b;
          font-size: 35px;
          font-weight: 760;
          letter-spacing: -.025em;
          line-height: 1.18;
        }
        .tq-subtitle {
          margin: 7px 0 0;
          color: #71818c;
          font-size: 16px;
          letter-spacing: .01em;
        }
        .tq-card-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 36px;
          width: 1032px;
          margin: 33px auto 0;
          text-align: left;
        }
        .tq-card {
          display: flex;
          flex-direction: column;
          width: 100%;
          height: 222px;
          padding: 0;
          overflow: hidden;
          border: 1px solid #d9e5e9;
          border-radius: 16px;
          background: rgba(255,255,255,.74);
          color: #173b5b;
          text-align: left;
          cursor: pointer;
          box-shadow: 0 2px 5px rgba(35,79,101,.015);
          transition: transform .2s ease, border-color .2s ease, box-shadow .2s ease;
        }
        .tq-card:hover {
          transform: translateY(-4px);
          border-color: color-mix(in srgb, var(--card-accent), #d9e5e9 34%);
          box-shadow: 0 12px 24px rgba(35,79,101,.09);
        }
        .tq-card.is-selected {
          border: 2px solid var(--card-accent);
          background: #fff;
          box-shadow: 0 8px 22px rgba(35,79,101,.08);
        }
        .tq-card-main {
          display: flex;
          align-items: center;
          height: 145px;
          min-height: 145px;
          padding: 0 22px;
          gap: 17px;
        }
        .tq-letter {
          display: grid;
          width: 84px;
          height: 84px;
          flex: 0 0 84px;
          place-items: center;
          border-radius: 17px;
          background: var(--card-accent);
          color: white;
          font-size: 55px;
          font-weight: 750;
          line-height: 1;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.18);
        }
        .tq-card-heading {
          display: flex;
          flex: 1;
          min-width: 0;
          flex-direction: column;
          gap: 6px;
        }
        .tq-card-heading strong {
          color: #173b5b;
          font-size: 22px;
          font-weight: 750;
          line-height: 1.15;
        }
        .tq-card-heading small { color: #79858d; font-size: 14px; line-height: 1.25; }
        .tq-arrow {
          display: grid;
          width: 54px;
          height: 54px;
          flex: 0 0 54px;
          place-items: center;
          border-radius: 50%;
          background: var(--card-tint);
          color: color-mix(in srgb, var(--card-accent), #153d5b 12%);
          transition: transform .2s ease, background-color .2s ease;
        }
        .tq-arrow svg { width: 24px; height: 24px; stroke-width: 1.9; }
        .tq-card:hover .tq-arrow, .tq-card.is-selected .tq-arrow { transform: translateX(4px); }
        .tq-card-description {
          display: flex;
          flex: 1;
          align-items: center;
          gap: 13px;
          padding: 0 20px;
          border-top: 1px solid rgba(213,228,233,.48);
          background: color-mix(in srgb, var(--card-tint), transparent 43%);
          color: #687b86;
          font-size: 13px;
          line-height: 1.4;
        }
        .tq-description-icon {
          display: grid;
          width: 38px;
          height: 38px;
          flex: 0 0 38px;
          place-items: center;
          border-radius: 11px;
          background: var(--card-tint);
          color: color-mix(in srgb, var(--card-accent), #183b59 18%);
        }
        .tq-description-icon svg { width: 19px; height: 19px; stroke-width: 1.8; }
        .tq-footer {
          position: absolute;
          right: 158px;
          bottom: 50px;
          left: 157px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .tq-privacy { display: flex; align-items: center; gap: 11px; }
        .tq-lock {
          display: grid;
          width: 37px;
          height: 37px;
          place-items: center;
          border-radius: 10px;
          background: #318bbc;
          color: white;
          box-shadow: 0 3px 9px rgba(28,114,157,.14);
        }
        .tq-lock svg { width: 19px; height: 19px; stroke-width: 1.8; }
        .tq-privacy > span:last-child, .tq-help > span:last-child {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .tq-privacy strong, .tq-help strong { color: #27435a; font-size: 12px; font-weight: 700; }
        .tq-privacy small, .tq-help small { color: #82919a; font-size: 10px; }
        .tq-help-wrap { position: relative; }
        .tq-help {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 196px;
          height: 56px;
          padding: 0 13px;
          border: 1px solid #dce7eb;
          border-radius: 13px;
          background: rgba(255,255,255,.65);
          text-align: left;
          cursor: pointer;
          transition: border-color .18s ease, background-color .18s ease, transform .18s ease;
        }
        .tq-help:hover { transform: translateY(-2px); border-color: #a9ced8; background: #fff; }
        .tq-help-icon {
          display: grid;
          width: 30px;
          height: 30px;
          flex: 0 0 30px;
          place-items: center;
          border-radius: 50%;
          background: #6aaed0;
          color: white;
        }
        .tq-help-icon svg { width: 22px; height: 22px; stroke-width: 2.2; }
        .tq-help-popover {
          position: absolute;
          z-index: 2;
          right: 0;
          bottom: calc(100% + 11px);
          width: 255px;
          padding: 15px 17px;
          border: 1px solid #dce7eb;
          border-radius: 12px;
          background: #fff;
          color: #526b7b;
          font-size: 13px;
          box-shadow: 0 12px 28px rgba(33,75,94,.12);
        }
        @media (prefers-reduced-motion: reduce) {
          .tq-preview *, .tq-preview *::before, .tq-preview *::after { transition-duration: .01ms !important; }
        }
      `}</style>
    </div>
  );
}
