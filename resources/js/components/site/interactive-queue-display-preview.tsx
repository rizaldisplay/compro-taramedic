import { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  Check,
  Clock3,
  Expand,
  Globe2,
  Headphones,
  Info,
  Mail,
  MapPin,
  Minimize2,
  Monitor,
  Stethoscope,
  UsersRound,
  Volume2,
  VolumeX,
} from "lucide-react";

const CANVAS_WIDTH = 1440;
const CANVAS_HEIGHT = 810;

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
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(now),
  };
}

const nextQueues = ["A001", "C001", "B002"];

export function InteractiveQueueDisplayPreview({
  onToggleExpand,
  isExpanded = false,
}: {
  onToggleExpand: () => void;
  isExpanded?: boolean;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [clock, setClock] = useState(() => getJakartaClock(new Date()));
  const [soundOn, setSoundOn] = useState(false);
  const [testNotice, setTestNotice] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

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
    const updateClock = () => setClock(getJakartaClock(new Date()));
    updateClock();
    const interval = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!testNotice) return;
    const timeout = window.setTimeout(() => setTestNotice(false), 2400);
    return () => window.clearTimeout(timeout);
  }, [testNotice]);

  useEffect(() => {
    if (!helpOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setHelpOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [helpOpen]);

  return (
    <div
      className="tqd-preview"
      data-testid="taramedic-queue-display-preview"
      ref={hostRef}
      role="region"
      aria-label="Pratinjau layar antrean TARAMEDIC"
    >
      <div
        className="tqd-stage"
        style={{ width: CANVAS_WIDTH * scale, height: CANVAS_HEIGHT * scale }}
      >
        <main
          className="tqd-canvas"
          data-testid="queue-display-screen"
          style={{ transform: `scale(${scale})` }}
        >
          <header className="tqd-header">
            <img
              className="tqd-logo"
              src={`/img/logo-main-horizontal.png`}
              alt="TARAMEDIC — Excellent Medical IT Partner"
            />
            <div className="tqd-title">
              <h1>LAYAR ANTREAN PENDAFTARAN</h1>
              <p>TARAMEDIC HEALTHCARE INDONESIA</p>
            </div>
            <div className="tqd-header-meta">
              <div className="tqd-live-time">
                <Clock3 aria-hidden="true" />
                <strong>{clock.time}</strong>
                <span>WIB</span>
              </div>
              <div className="tqd-live-date">
                <CalendarDays aria-hidden="true" />
                <span>{clock.date}</span>
              </div>
              <button
                aria-label={isExpanded ? "Kecilkan preview" : "Perbesar preview"}
                className="tqd-expand"
                data-testid="button-queue-display-expand"
                onClick={onToggleExpand}
                title={isExpanded ? "Kecilkan preview" : "Layar penuh"}
                type="button"
              >
                {isExpanded ? <Minimize2 aria-hidden="true" /> : <Expand aria-hidden="true" />}
              </button>
            </div>
          </header>

          <section className="tqd-main-row" aria-label="Informasi antrean dan jadwal dokter">
            <article className="tqd-current" aria-label="Antrean sedang dipanggil">
              <div className="tqd-current-pattern" aria-hidden="true" />
              <div className="tqd-call-state">
                <Volume2 aria-hidden="true" />
                <span>Sedang Dipanggil</span>
              </div>
              <strong className="tqd-current-number">B001</strong>
              <span className="tqd-go-to">SILAKAN MENUJU</span>
              <div className="tqd-counter">
                <Monitor aria-hidden="true" />
                <strong>LOKET 01</strong>
              </div>
              <span className="tqd-active-status">Panggilan Antrean Aktif</span>
            </article>

            <article className="tqd-schedule">
              <header className="tqd-panel-heading">
                <CalendarDays aria-hidden="true" />
                <h2>Jadwal Dokter Hari Ini</h2>
              </header>
              <div className="tqd-schedule-empty">Tidak ada jadwal dokter untuk hari ini.</div>
              <footer className="tqd-schedule-footer">
                <span><Info aria-hidden="true" /> Jadwal dapat berubah sewaktu-waktu.</span>
                <strong>Sehat Hatinya, Sehat Jiwanya</strong>
              </footer>
            </article>
          </section>

          <section className="tqd-next" aria-labelledby="tqd-next-title">
            <div className="tqd-next-heading">
              <span />
              <h2 id="tqd-next-title">Antrean Berikutnya</h2>
              <span />
            </div>
            <div className="tqd-next-grid">
              {nextQueues.map((number) => (
                <article className="tqd-next-card" key={number}>
                  <strong>{number}</strong>
                  <span><Headphones aria-hidden="true" /> Menunggu</span>
                </article>
              ))}
            </div>
          </section>

          <section className="tqd-info-cards" aria-label="Informasi layanan">
            <article className="tqd-info-card">
              <h2><Clock3 aria-hidden="true" /> Jam Operasional</h2>
              <strong>Poli Umum · Senin–Jumat</strong>
              <p>08:00–17:00 WIB</p>
            </article>
            <article className="tqd-info-card">
              <h2><CalendarDays aria-hidden="true" /> Reservasi Layanan</h2>
              <strong>Hubungi Kami</strong>
              <p>Pelayanan Terbaik</p>
              <small>Silakan hubungi petugas klinik.</small>
            </article>
            <article className="tqd-info-card">
              <h2><Stethoscope aria-hidden="true" /> Dokter Praktik</h2>
              <p>0 dokter terjadwal.</p>
            </article>
            <article className="tqd-info-card">
              <h2><UsersRound aria-hidden="true" /> Antrean Hari Ini</h2>
              <p>0 kunjungan hari ini.</p>
            </article>
            <div className="tqd-help-wrap">
              {helpOpen && (
                <div className="tqd-help-popover" role="dialog" aria-label="Bantuan antrean">
                  Silakan konfirmasi kepada petugas.
                </div>
              )}
              <button
                aria-expanded={helpOpen}
                aria-label={helpOpen ? "Tutup bantuan" : "Butuh Bantuan?"}
                className="tqd-info-card tqd-help-card"
                data-testid="button-queue-display-help"
                onClick={() => setHelpOpen((open) => !open)}
                type="button"
              >
                <h2><Headphones aria-hidden="true" /> Butuh Bantuan?</h2>
                <p>Silakan konfirmasi kepada petugas.</p>
              </button>
            </div>
          </section>

          <section className="tqd-information" aria-label="Informasi">
            <h2><Info aria-hidden="true" /> Informasi</h2>
          </section>

          <footer className="tqd-footer">
            <div className="tqd-contact">
              <span><Mail aria-hidden="true" /> info@taramedic.id</span>
              <span><Globe2 aria-hidden="true" /> www.taramedic.id</span>
              <span><MapPin aria-hidden="true" /> Jl. Bima Sakti No. 21 Kec. Bima Kelurahan Bima, Kota Cirebon</span>
            </div>
            <div className="tqd-controls">
              <button
                aria-pressed={soundOn}
                className="tqd-footer-button"
                data-testid="button-queue-display-sound"
                onClick={() => setSoundOn((enabled) => !enabled)}
                title={soundOn ? "Nonaktifkan suara (visual saja)" : "Aktifkan suara (visual saja)"}
                type="button"
              >
                {soundOn ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
                {soundOn ? "Nonaktifkan Suara Panggilan" : "Aktifkan Suara Panggilan"}
              </button>
              <button
                aria-pressed={testNotice}
                className={`tqd-footer-button${testNotice ? " is-confirmed" : ""}`}
                data-testid="button-queue-display-test-call"
                onClick={() => setTestNotice(true)}
                title="Simulasi visual; tidak memanggil antrean atau memutar audio."
                type="button"
              >
                {testNotice ? <Check aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
                {testNotice ? "Tes Tampilan Aktif" : "Tes Panggilan Antrean"}
              </button>
              <span className="tqd-updated">Data diperbarui otomatis · {clock.time.slice(0, 5)} WIB</span>
            </div>
          </footer>
          {testNotice && (
            <div className="tqd-toast" role="status" aria-live="polite" data-testid="status-queue-display-test-call">
              Simulasi visual saja; tidak ada panggilan atau audio yang dijalankan.
            </div>
          )}
        </main>
      </div>
      <style>{`
        .tqd-preview {
          position: relative;
          width: 100%;
          height: 100%;
          min-width: 0;
          min-height: 0;
          overflow: hidden;
          isolation: isolate;
          background: #eef5f8;
          color: #17364b;
          font-family: "Segoe UI", Arial, sans-serif;
          line-height: 1.35;
        }
        .tqd-preview * { box-sizing: border-box; }
        .tqd-preview button { font: inherit; }
        .tqd-preview button:focus-visible { outline: 3px solid #55b8c8; outline-offset: 3px; }
        .tqd-stage { position: relative; margin: 0 auto; }
        .tqd-canvas {
          position: absolute;
          inset: 0 auto auto 0;
          width: 1440px;
          height: 810px;
          overflow: hidden;
          transform-origin: top left;
          background: #eef5f8;
        }
        .tqd-header {
          position: absolute;
          inset: 0 0 auto;
          height: 94px;
          background: #fff;
          border-bottom: 1px solid #e7eef1;
        }
        .tqd-logo {
          position: absolute;
          top: 22px;
          left: 35px;
          width: 198px;
          height: 52px;
          object-fit: contain;
          object-position: left center;
        }
        .tqd-title {
          position: absolute;
          top: 14px;
          left: 50%;
          width: 570px;
          transform: translateX(-50%);
          text-align: center;
          white-space: nowrap;
        }
        .tqd-title h1 {
          margin: 0;
          color: #17394f;
          font-size: 25px;
          font-weight: 800;
          letter-spacing: .08em;
          line-height: 1.25;
        }
        .tqd-title p {
          margin: 7px 0 0;
          color: #148c9b;
          font-size: 19px;
          font-weight: 750;
          letter-spacing: .07em;
          line-height: 1.2;
        }
        .tqd-header-meta {
          position: absolute;
          top: 17px;
          right: 28px;
          display: flex;
          align-items: center;
          gap: 20px;
          padding-right: 54px;
        }
        .tqd-live-time, .tqd-live-date {
          display: flex;
          align-items: center;
          white-space: nowrap;
        }
        .tqd-live-time { gap: 7px; color: #168895; font-size: 18px; }
        .tqd-live-time svg { width: 17px; height: 17px; }
        .tqd-live-time strong { font-size: 19px; font-variant-numeric: tabular-nums; }
        .tqd-live-time span { font-size: 10px; font-weight: 700; }
        .tqd-live-date {
          position: absolute;
          top: 32px;
          right: 54px;
          gap: 7px;
          color: #687e89;
          font-size: 12px;
        }
        .tqd-live-date svg { width: 14px; height: 14px; color: #188d9a; }
        .tqd-expand {
          position: absolute;
          top: 5px;
          right: 0;
          display: grid;
          width: 40px;
          height: 40px;
          place-items: center;
          padding: 0;
          border: 1px solid #e1ebef;
          border-radius: 10px;
          background: #fbfdfe;
          color: #188d9a;
          cursor: pointer;
          transition: transform .18s ease, background-color .18s ease, border-color .18s ease;
        }
        .tqd-expand:hover { transform: translateY(-2px); border-color: #a8d4da; background: #eff9fa; }
        .tqd-expand svg { width: 19px; height: 19px; }
        .tqd-main-row {
          position: absolute;
          top: 94px;
          left: 28px;
          display: grid;
          grid-template-columns: 632px 1fr;
          gap: 12px;
          width: 1384px;
          height: 276px;
        }
        .tqd-current {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          overflow: hidden;
          border-radius: 19px;
          background: linear-gradient(112deg, #0aa4ae 0%, #078aa9 43%, #1674ad 100%);
          color: #fff;
          box-shadow: 0 9px 20px rgba(21, 113, 143, .08);
          transition: filter .2s ease;
        }
        .tqd-current:hover { filter: saturate(1.07); }
        .tqd-current-pattern {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          background:
            radial-gradient(ellipse at 8% 107%, transparent 0 23%, rgba(255,255,255,.09) 23.15% 23.35%, transparent 23.5% 30%, rgba(255,255,255,.06) 30.15% 30.35%, transparent 30.5%),
            radial-gradient(ellipse at 90% -7%, transparent 0 23%, rgba(255,255,255,.08) 23.2% 23.45%, transparent 23.6% 30%, rgba(255,255,255,.06) 30.2% 30.45%, transparent 30.6%);
        }
        .tqd-call-state {
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 13px;
          color: rgba(255,255,255,.92);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: .04em;
        }
        .tqd-call-state svg { width: 17px; height: 17px; }
        .tqd-current-number {
          z-index: 1;
          margin-top: -1px;
          font-size: 106px;
          font-weight: 800;
          letter-spacing: .025em;
          line-height: 1.08;
          text-shadow: 0 2px 1px rgba(20,61,89,.08);
        }
        .tqd-go-to {
          z-index: 1;
          margin-top: -1px;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: .13em;
        }
        .tqd-counter {
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 9px;
          height: 40px;
          margin-top: 7px;
          padding: 0 17px;
          border: 1px solid rgba(22,77,107,.12);
          border-radius: 9px;
          background: #fff;
          color: #214d64;
          font-size: 17px;
          box-shadow: 0 3px 8px rgba(13,76,102,.12);
        }
        .tqd-counter svg { width: 19px; height: 19px; color: #39859a; }
        .tqd-active-status { z-index: 1; margin-top: 6px; font-size: 11px; color: rgba(255,255,255,.92); }
        .tqd-schedule {
          position: relative;
          overflow: hidden;
          border: 1px solid #e0e9ed;
          border-radius: 14px;
          background: #fff;
          box-shadow: 0 7px 20px rgba(38,84,105,.035);
        }
        .tqd-panel-heading {
          display: flex;
          align-items: center;
          height: 43px;
          gap: 10px;
          padding: 0 15px;
          border-bottom: 1px solid #e9eff2;
        }
        .tqd-panel-heading svg { width: 17px; height: 17px; color: #1493a2; }
        .tqd-panel-heading h2 { margin: 0; color: #24465a; font-size: 17px; font-weight: 750; }
        .tqd-schedule-empty {
          position: absolute;
          inset: 44px 0 39px;
          display: grid;
          place-items: center;
          color: #8c9aa1;
          font-size: 12px;
        }
        .tqd-schedule-footer {
          position: absolute;
          right: 15px;
          bottom: 0;
          left: 15px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 34px;
          border-top: 1px solid #edf1f3;
          color: #83949c;
          font-size: 11px;
        }
        .tqd-schedule-footer span { display: flex; align-items: center; gap: 6px; }
        .tqd-schedule-footer svg { width: 14px; height: 14px; color: #3f9ba4; }
        .tqd-schedule-footer strong { color: #43828b; font-size: 10px; font-weight: 700; }
        .tqd-next {
          position: absolute;
          top: 384px;
          left: 28px;
          width: 632px;
          height: 107px;
          padding: 7px 10px 9px;
          border: 1px solid #e1eaee;
          border-radius: 16px;
          background: rgba(255,255,255,.9);
          box-shadow: 0 6px 18px rgba(35,90,111,.035);
        }
        .tqd-next-heading {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          height: 17px;
          color: #31808c;
        }
        .tqd-next-heading span { width: 158px; height: 1px; background: #a9d0d6; }
        .tqd-next-heading h2 {
          margin: 0;
          font-size: 11px;
          font-weight: 750;
          letter-spacing: .04em;
          white-space: nowrap;
        }
        .tqd-next-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 3px; }
        .tqd-next-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 57px;
          border: 1px solid #e1ebef;
          border-radius: 11px;
          background: #f8fbfc;
          transition: transform .18s ease, border-color .18s ease, background-color .18s ease;
        }
        .tqd-next-card:hover { transform: translateY(-2px); border-color: #b5dce0; background: #fff; }
        .tqd-next-card strong { color: #25475c; font-size: 26px; font-weight: 750; line-height: 1.1; }
        .tqd-next-card span { display: flex; align-items: center; gap: 3px; margin-top: 3px; color: #92a0a6; font-size: 9px; }
        .tqd-next-card span svg { width: 10px; height: 10px; }
        .tqd-info-cards {
          position: absolute;
          top: 555px;
          left: 28px;
          display: grid;
          grid-template-columns: 1fr 1.05fr 1fr 1fr 1fr;
          width: 1384px;
          height: 117px;
          overflow: visible;
          border: 1px solid #e1eaee;
          border-radius: 14px;
          background: #fff;
          box-shadow: 0 7px 18px rgba(34,84,102,.035);
        }
        .tqd-info-card {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          min-width: 0;
          padding: 12px 15px 9px;
          border: 0;
          border-right: 1px solid #e7eef1;
          background: transparent;
          color: inherit;
          text-align: left;
          text-decoration: none;
          transition: background-color .18s ease;
        }
        .tqd-info-card:hover { background: #fbfefe; }
        .tqd-info-card h2 {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0 0 8px;
          color: #2c4c5d;
          font-size: 12px;
          font-weight: 750;
          white-space: nowrap;
        }
        .tqd-info-card h2 svg, .tqd-person-icon { width: 16px; height: 16px; color: #15939a; stroke-width: 1.8; }
        .tqd-info-card strong { color: #314d5d; font-size: 14px; font-weight: 700; line-height: 1.25; }
        .tqd-info-card p { margin: 5px 0 0; color: #314d5d; font-size: 13px; line-height: 1.3; }
        .tqd-info-card small { margin-top: 3px; color: #718892; font-size: 10px; white-space: nowrap; }
        .tqd-help-wrap { position: relative; min-width: 0; }
        .tqd-help-card {
          width: 100%;
          height: 100%;
          border-right: 0;
          cursor: pointer;
        }
        .tqd-help-card p { color: #82939b; font-size: 11px; }
        .tqd-help-popover {
          position: absolute;
          z-index: 5;
          right: 10px;
          bottom: calc(100% + 10px);
          width: 270px;
          padding: 15px 17px;
          border: 1px solid #d9e8eb;
          border-radius: 11px;
          background: #fff;
          color: #506d7c;
          font-size: 13px;
          box-shadow: 0 12px 28px rgba(29,71,89,.14);
        }
        .tqd-information {
          position: absolute;
          top: 685px;
          left: 28px;
          display: flex;
          align-items: center;
          width: 1384px;
          height: 32px;
          padding: 0 12px;
          border: 1px solid #e1eaee;
          border-radius: 11px;
          background: #fff;
        }
        .tqd-information h2 {
          display: flex;
          align-items: center;
          gap: 8px;
          height: 100%;
          margin: 0;
          padding-right: 13px;
          border-right: 1px solid #e6eef1;
          color: #47828b;
          font-size: 12px;
          font-weight: 750;
        }
        .tqd-information svg { width: 16px; height: 16px; color: #15959b; }
        .tqd-footer {
          position: absolute;
          top: 724px;
          left: 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 1384px;
          height: 32px;
          padding: 0 12px;
          border-radius: 10px;
          background: #176b7c;
          color: #e9f7f8;
          font-size: 10px;
          white-space: nowrap;
        }
        .tqd-contact, .tqd-controls { display: flex; align-items: center; min-width: 0; }
        .tqd-contact { gap: 14px; }
        .tqd-contact span, .tqd-footer-button { display: inline-flex; align-items: center; gap: 5px; }
        .tqd-contact span:last-child { max-width: 465px; overflow: hidden; text-overflow: ellipsis; }
        .tqd-contact svg { width: 14px; height: 14px; flex: 0 0 auto; color: #d1eff0; }
        .tqd-controls { gap: 12px; }
        .tqd-footer-button {
          padding: 2px 0;
          border: 0;
          background: transparent;
          color: #f2fbfb;
          font-size: 10px;
          cursor: pointer;
          transition: color .16s ease;
        }
        .tqd-footer-button:hover, .tqd-footer-button.is-confirmed { color: #a4e5d6; }
        .tqd-footer-button svg { width: 13px; height: 13px; }
        .tqd-updated { color: #c8e5e8; font-size: 9px; }
        .tqd-toast {
          position: absolute;
          right: 25px;
          bottom: 56px;
          z-index: 6;
          padding: 10px 15px;
          border: 1px solid #c5e6e3;
          border-radius: 9px;
          background: #fff;
          color: #287a78;
          font-size: 12px;
          box-shadow: 0 8px 24px rgba(17,66,82,.13);
          animation: tqd-toast-in .18s ease-out both;
        }
        @keyframes tqd-toast-in { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
        @media (prefers-reduced-motion: reduce) {
          .tqd-preview *, .tqd-preview *::before, .tqd-preview *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
        }
      `}</style>
    </div>
  );
}
