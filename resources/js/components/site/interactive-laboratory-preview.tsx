import { useEffect, useRef, useState } from "react";
import {
  Activity, Bell, CalendarDays, ChevronDown, ChevronLeft, ChevronRight,
  ClipboardList, Clock3, FileText, FlaskConical, HeartPulse, Info,
  LayoutDashboard, ListOrdered, LogOut, Maximize2, Minimize2, Moon,
  Package, Pill, ScanLine, Settings, ShieldCheck, ShoppingCart,
  Stethoscope, Sun, UserRound, X, type LucideIcon,
} from "lucide-react";

const WIDTH = 1024;
const HEIGHT = 965;
const NOTICE = "Mode Demonstrasi — Tidak ada data yang disimpan.";
const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const groups: { title: string; items: { label: string; icon: LucideIcon }[] }[] = [
  { title: "PELAYANAN PASIEN", items: [
    { label: "Dasbor", icon: LayoutDashboard }, { label: "Administrasi", icon: ClipboardList },
    { label: "Antrean Publik", icon: ListOrdered }, { label: "Pelayanan Klinis", icon: Stethoscope },
    { label: "Farmasi", icon: Pill }, { label: "Laboratorium", icon: FlaskConical },
    { label: "Radiologi", icon: ScanLine }, { label: "Kasir", icon: Activity },
  ] },
  { title: "MANAJEMEN PERSETUJUAN", items: [{ label: "Pusat Persetujuan", icon: ShieldCheck }] },
  { title: "LOGISTIK & PENGADAAN", items: [{ label: "Pembelian & Pengadaan", icon: ShoppingCart }, { label: "Persediaan", icon: Package }] },
  { title: "LAPORAN & INFORMASI KLINIK", items: [{ label: "Laporan", icon: FileText }, { label: "Informasi Klinik", icon: Info }] },
  { title: "MASTER DATA", items: [
    { label: "Master Data Pasien", icon: UserRound }, { label: "Master Radiologi", icon: ScanLine },
    { label: "Master Klinis", icon: Stethoscope }, { label: "Master Tindakan", icon: Activity },
    { label: "Master Layanan", icon: FileText }, { label: "Master Laboratorium", icon: FlaskConical },
    { label: "Master Data Farmasi", icon: Pill }, { label: "Organisasi", icon: LayoutDashboard }, { label: "SDMK", icon: UserRound },
  ] },
  { title: "SISTEM", items: [{ label: "Pengguna & Hak Akses", icon: ShieldCheck }, { label: "Pengaturan", icon: Settings }] },
  { title: "PENGEMBANGAN", items: [{ label: "Documentation Center", icon: FileText }] },
];

const tabs: [string, LucideIcon][] = [
  ["Ringkasan", ClipboardList], ["Permintaan Pemeriksaan", ListOrdered],
  ["Spesimen", FlaskConical], ["Input Hasil", FileText], ["Validasi", ShieldCheck],
  ["Hasil & Dokumen", FileText], ["Riwayat", Clock3],
];

const progress = [
  { label: "Spesimen diterima", value: "1/1", amount: 100, color: "done" },
  { label: "Hasil tersimpan", value: "0/1", amount: 0, color: "pending" },
  { label: "Siap diterbitkan", value: "0/1", amount: 0, color: "pending" },
  { label: "Sudah diterbitkan", value: "0/1", amount: 0, color: "pending" },
];

export function InteractiveLaboratoryPreview({
  onToggleExpand,
  isExpanded = false,
}: { onToggleExpand: () => void; isExpanded?: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("Ringkasan");
  const [detailOpen, setDetailOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [patientOpen, setPatientOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [toast, setToast] = useState("");
  const [demoValue, setDemoValue] = useState("");
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) {
        setScale(isExpanded ? Math.min(width / WIDTH, height / HEIGHT) : width / WIDTH);
      }
    });
    observer.observe(host);
    return () => observer.disconnect();
  }, [isExpanded]);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const date = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta", weekday: "short", day: "numeric", month: "long", year: "numeric",
  }).format(now);
  const time = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  }).format(now);
  const openInput = () => {
    setActiveTab("Input Hasil");
    setFormOpen(true);
  };

  return (
    <div className={`lab-preview${dark ? " lab-dark" : ""}`} ref={hostRef} role="region" aria-label="Preview interaktif Laboratorium" data-testid="laboratory-preview">
      <div className="lab-stage" style={{ width: WIDTH * scale, height: HEIGHT * scale }}>
        <div className="lab-app" style={{ transform: `scale(${scale})` }}>
          <aside className={`lab-sidebar${collapsed ? " lab-collapsed" : ""}`} data-testid="laboratory-sidebar">
            <div className="lab-brand"><img src={`/img/logo-main-horizontal.png`} alt="TARAMEDIC" /></div>
            <nav className="lab-nav" aria-label="Menu aplikasi">
              {groups.map((group) => <section className="lab-nav-group" key={group.title}>
                {!collapsed && <b className="lab-group-title">{group.title}</b>}
                {group.items.map(({ label, icon: Icon }) => {
                  const active = label === "Laboratorium";
                  return <button key={label} type="button" className={`lab-nav-item${active ? " lab-nav-active" : ""}`} title={collapsed ? label : undefined} data-testid={`lab-nav-${slug(label)}`} onClick={() => !active && setToast(`${label} hanya sebagai konteks navigasi demo.`)}>
                    <Icon /><span>{!collapsed && label}</span>{!collapsed && ["Administrasi", "Antrean Publik", "Pelayanan Klinis", "Pusat Persetujuan", "Pembelian & Pengadaan", "Persediaan", "Master Klinis", "Master Data Farmasi", "Organisasi", "SDMK", "Pengaturan"].includes(label) && <ChevronDown />}
                  </button>;
                })}
              </section>)}
            </nav>
            <button className="lab-logout" type="button" data-testid="lab-button-logout" onClick={() => setToast("Keluar tidak tersedia dalam mode demonstrasi.")}><LogOut />{!collapsed && "Keluar"}</button>
          </aside>
          <div className="lab-main">
            <header className="lab-topbar">
              <button className="lab-icon-button" type="button" aria-label={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"} data-testid="lab-button-sidebar" onClick={() => setCollapsed((value) => !value)}>{collapsed ? <ChevronRight /> : <ChevronLeft />}</button>
              <div className="lab-crumb"><FlaskConical /><b>Laboratorium</b></div>
              <span className="lab-spacer" />
               <span className="lab-date" data-testid="lab-date"><CalendarDays />{date}</span><span className="lab-divider" />
               <span className="lab-clock" data-testid="lab-time"><Clock3 />{time} WIB</span>
              <button className="lab-icon-button" type="button" aria-label={dark ? "Gunakan tampilan terang" : "Gunakan tampilan gelap"} aria-pressed={dark} data-testid="lab-button-theme" onClick={() => setDark((value) => !value)}>{dark ? <Sun /> : <Moon />}</button>
              <button className="lab-icon-button" type="button" aria-label={isExpanded ? "Kecilkan preview" : "Perbesar preview"} data-testid="lab-button-expand" onClick={onToggleExpand}>{isExpanded ? <Minimize2 /> : <Maximize2 />}</button>
              <button className="lab-icon-button" type="button" aria-label="Notifikasi" data-testid="lab-button-notifications" onClick={() => setToast("Tidak ada notifikasi baru.")}><Bell /></button>
              <button className="lab-profile" type="button" data-testid="lab-button-profile" onClick={() => setToast("Akun demonstrasi · Petugas Klinik Demo.")}><span className="lab-avatar">KD</span><span><b>Petugas Klinik Demo</b><small>Petugas</small></span><ChevronDown /></button>
            </header>
            <main className="lab-scroll">
              <div className="lab-context-row">
                <button className="lab-back" type="button" data-testid="lab-button-back-queue" onClick={() => setToast("Navigasi antrean tidak dijalankan dalam mode demonstrasi.")}><ChevronLeft />Kembali ke Antrean</button>
                <span className="lab-notice" role="status" data-testid="lab-demo-notice"><i />{NOTICE}</span>
              </div>
              <section className="lab-patient">
                <span className="lab-patient-avatar"><UserRound /></span>
                 <span className="lab-patient-copy"><b data-testid="lab-patient-name">Pasien Demo</b><small data-testid="lab-record-id">DEMO-00001 <i /> Laki-laki · 35 tahun</small></span>
                <div className="lab-patient-menu-wrap">
                  <button className="lab-patient-toggle" type="button" aria-label="Buka konteks pasien demo" aria-expanded={patientOpen} data-testid="lab-button-patient-context" onClick={() => setPatientOpen((open) => !open)}><ChevronDown /></button>
                  {patientOpen && <div className="lab-popover"><b>Konteks demonstrasi</b><span>Identitas dan informasi pada tampilan ini bersifat fiktif.</span></div>}
                </div>
              </section>
              <nav className="lab-tabs" role="tablist" aria-label="Navigasi laboratorium">
                {tabs.map(([name, Icon]) => <button key={name} type="button" role="tab" aria-selected={activeTab === name} className={`lab-tab${activeTab === name ? " lab-tab-active" : ""}`} data-testid={`lab-tab-${slug(name)}`} onClick={() => { setActiveTab(name); setFormOpen(name === "Input Hasil"); }}>
                  <Icon />{name}
                </button>)}
              </nav>
              {activeTab === "Ringkasan" ? <div className="lab-workspace">
                <section className="lab-summary-panel">
                  <div className="lab-summary-heading">
                     <div><small className="lab-eyebrow" data-testid="lab-summary-eyebrow">RINGKASAN EPISODE</small><h1>Status Pemeriksaan</h1><p>Ikhtisar permintaan, item, dan progres berdasarkan status demonstrasi.</p></div>
                     <span className="lab-status" data-testid="lab-status-exam">Dalam proses</span>
                  </div>
                  <div className="lab-summary-cards">
                    {[
                      ["Permintaan dibuat", "12 Jun 2026, 09.15"],
                      ["Unit pemeriksa", "Laboratorium"],
                      ["Dokter peminta", "dr. Dokter Demo"],
                      ["Catatan permintaan", "Tidak ada catatan"],
                    ].map(([label, value], index) => <article className="lab-summary-card" key={label} data-testid={`lab-summary-card-${index + 1}`}>
                      <small>{label}</small><b data-testid={`lab-summary-value-${index + 1}`}>{value}</b>
                    </article>)}
                  </div>
                  <div className="lab-progress-grid">
                    {progress.map((item, index) => <div className="lab-progress-item" key={item.label} data-testid={`lab-progress-${index + 1}`}>
                      <div><span>{item.label}</span><b>{item.value}</b></div>
                      <div className="lab-progress-track" role="progressbar" aria-label={item.label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={item.amount}><i className={`lab-progress-fill ${item.color}`} style={{ width: `${item.amount}%` }} /></div>
                    </div>)}
                  </div>
                  <button className="lab-input-button" type="button" data-testid="lab-button-open-input" onClick={openInput}><FileText />Input hasil</button>
                </section>
                <section className={`lab-detail-panel${detailOpen ? " lab-detail-open" : ""}`}>
                  <button className="lab-detail-toggle" type="button" aria-expanded={detailOpen} data-testid="lab-toggle-order-detail" onClick={() => setDetailOpen((open) => !open)}>
                    <span><b>Detail order &amp; tindakan lanjutan</b><small>Spesimen, komunikasi kritis, koreksi, dan audit.</small></span>
                    <span className="lab-detail-right">Spesimen, komunikasi kritis, koreksi, dan audit <ChevronDown className={detailOpen ? "lab-turned" : ""} /></span>
                  </button>
                  {detailOpen && <div className="lab-detail-message" data-testid="lab-detail-demo-state"><Info />Tidak ada catatan tambahan pada demonstrasi ini.</div>}
                </section>
              </div> : activeTab === "Input Hasil" && formOpen ? <section className="lab-entry-panel" data-testid="lab-demo-entry-form">
                <div className="lab-entry-heading"><span className="lab-entry-icon"><FileText /></span><span><small className="lab-eyebrow">DEMONSTRASI TERBATAS</small><h1>Input Hasil</h1><p>Contoh kolom input sementara. Nilai tidak disimpan atau diproses.</p></span></div>
                <label className="lab-demo-field"><span>Hasil pemeriksaan (contoh)</span><input value={demoValue} onChange={(event) => setDemoValue(event.target.value)} placeholder="Ketik nilai demonstrasi..." data-testid="lab-input-demo-result" /></label>
                <div className="lab-entry-note"><Info />Nilai hanya tampil sementara di sesi ini dan tidak dikirim atau disimpan.</div>
                <button className="lab-close-form" type="button" data-testid="lab-button-close-input" onClick={() => { setFormOpen(false); setActiveTab("Ringkasan"); setDemoValue(""); }}>Kembali ke Ringkasan</button>
              </section> : <div className="lab-tab-demo" data-testid="lab-tab-demo-state"><span><Info /></span><b>{activeTab}</b><p>Bagian ini ditampilkan sebagai demonstrasi terbatas. Tidak ada alur laboratorium atau data yang diproses.</p></div>}
            </main>
            {toast && <div className="lab-toast" role="status" aria-live="polite" data-testid="lab-toast"><Info />{toast}<button type="button" aria-label="Tutup pemberitahuan" data-testid="lab-toast-dismiss" onClick={() => setToast("")}><X /></button></div>}
          </div>
        </div>
      </div>
      <style>{`
        .lab-preview{--lab-ink:#294455;--lab-muted:#7c8e99;--lab-line:#dfe8ed;position:relative;width:100%;height:100%;min-width:0;min-height:0;overflow:auto;isolation:isolate;background:#edf4f7;color:var(--lab-ink);font:13px/1.35 "Segoe UI",system-ui,sans-serif;scrollbar-width:thin;scrollbar-color:#bdcfd8 transparent}
        .lab-preview *{box-sizing:border-box}.lab-preview button,.lab-preview input{font:inherit}.lab-preview button{cursor:pointer}.lab-preview :is(button,input):focus-visible{outline:3px solid #54b9ca;outline-offset:2px}
        .lab-stage{position:relative;margin:0 auto}.lab-app{position:absolute;inset:0 auto auto 0;width:1024px;height:965px;transform-origin:top left;display:flex;overflow:hidden;background:#f3f7fa}
        .lab-sidebar{position:relative;display:flex;flex:0 0 196px;flex-direction:column;height:965px;background:#fff;border-right:1px solid #e1e9ee;z-index:2}.lab-sidebar.lab-collapsed{flex-basis:56px}
        .lab-brand{height:39px;flex:none;display:flex;align-items:center;padding:0 12px;border-bottom:1px solid #edf1f4}.lab-brand img{width:104px;height:29px;object-fit:contain;object-position:left}.lab-collapsed .lab-brand{padding:0 10px}.lab-collapsed .lab-brand img{width:32px;object-fit:cover;object-position:left}
        .lab-nav{overflow:auto;padding:8px 9px 52px;scrollbar-width:thin}.lab-nav-group{margin-bottom:9px}.lab-group-title{display:block;margin:8px 6px 5px;color:#81929d;font-size:9px;letter-spacing:.08em;min-height:12px}.lab-nav-item{width:100%;height:29px;display:flex;align-items:center;gap:9px;padding:0 7px;border:0;border-radius:5px;background:transparent;color:#506575;text-align:left;font-size:11px}.lab-nav-item>svg:first-child{width:14px;height:14px;flex:none;color:#82939e;stroke-width:1.7}.lab-nav-item>span{flex:1;white-space:nowrap}.lab-nav-item>svg:last-child:not(:first-child){width:11px;height:11px;color:#9aaab2}.lab-nav-item:hover{background:#f2f8fa}.lab-nav-item.lab-nav-active{color:#177c91;background:#e9f8fa;font-weight:700}.lab-nav-item.lab-nav-active>svg:first-child{color:#1598a9}.lab-collapsed .lab-nav-item{justify-content:center;padding:0}
        .lab-logout{position:absolute;bottom:0;left:0;width:100%;height:39px;display:flex;align-items:center;gap:8px;padding:0 12px;border:0;border-top:1px solid #e9eef1;background:#fff;color:#627783;text-align:left;font-size:10px}.lab-logout svg{width:14px;height:14px}
        .lab-main{position:relative;display:flex;min-width:0;flex:1;flex-direction:column;height:965px}.lab-topbar{height:36px;flex:none;display:flex;align-items:center;gap:8px;padding:0 9px;background:#fff;border-bottom:1px solid #e2eaee;white-space:nowrap}.lab-icon-button{width:23px;height:23px;display:grid;place-items:center;flex:none;border:1px solid transparent;border-radius:5px;background:transparent;color:#70838f}.lab-icon-button:hover{border-color:#d9e6eb;background:#f3fafb;color:#168ca0}.lab-icon-button svg{width:12px;height:12px}.lab-crumb{display:flex;align-items:center;gap:6px;color:#758995;font-size:9px}.lab-crumb svg{width:11px;height:11px;color:#8497a2}.lab-crumb b{color:#314b5c;font-weight:650}.lab-spacer{flex:1}.lab-date,.lab-clock{display:flex;align-items:center;gap:4px;color:#657b88;font-size:8px}.lab-date svg,.lab-clock svg{width:10px;height:10px;color:#8298a3}.lab-divider{height:12px;border-left:1px solid #e0e8eb}.lab-profile{display:flex;align-items:center;gap:5px;padding:1px;border:0;background:transparent;color:#3d5868;text-align:left}.lab-profile>span:nth-child(2){display:flex;flex-direction:column;gap:1px}.lab-profile b{font-size:8px}.lab-profile small{font-size:7px;color:#80919b}.lab-profile>svg{width:10px;height:10px}.lab-avatar{width:22px;height:22px;display:grid;place-items:center;border-radius:50%;background:#1198b0;color:white;font-size:8px;font-weight:700}
        .lab-scroll{flex:1;min-height:0;overflow:auto;padding:9px 17px 24px;scrollbar-width:thin;scrollbar-color:#bfd0d8 transparent}.lab-context-row{height:25px;display:flex;align-items:center;justify-content:space-between}.lab-back{display:flex;align-items:center;gap:4px;padding:4px 6px;border:0;border-radius:5px;background:transparent;color:#345464;font-size:10px;font-weight:650}.lab-back:hover{background:#e8f4f7}.lab-back svg{width:13px;height:13px;color:#1695a6}.lab-notice{display:flex;align-items:center;gap:6px;color:#168779;font-size:9px;font-weight:600}.lab-notice i{width:5px;height:5px;border-radius:50%;background:#26ad8d}
        .lab-patient{height:53px;display:flex;align-items:center;gap:10px;padding:0 10px;border:1px solid #e0e9ee;border-radius:8px;background:#fff}.lab-patient-avatar{width:32px;height:32px;display:grid;place-items:center;border-radius:50%;background:#e8f7f8;color:#1994a5}.lab-patient-avatar svg{width:17px;height:17px}.lab-patient-copy{display:flex;flex-direction:column;gap:2px;flex:1}.lab-patient-copy>b{font-size:12px;color:#254356}.lab-patient-copy>small{color:#82929b;font-size:8px}.lab-patient-copy>small i{display:inline-block;width:3px;height:3px;margin:0 6px 2px;border-radius:50%;background:#a5b5bc}.lab-patient-menu-wrap{position:relative}.lab-patient-toggle{width:27px;height:27px;display:grid;place-items:center;border:1px solid #dce7eb;border-radius:6px;background:#f9fcfd;color:#188b9f}.lab-patient-toggle svg{width:13px;height:13px}.lab-popover{position:absolute;z-index:20;top:35px;right:0;width:210px;padding:12px;border:1px solid #dce6ec;border-radius:8px;background:#fff;box-shadow:0 12px 25px #16374b22;color:#405a69;font-size:10px}.lab-popover b,.lab-popover span{display:block;margin-bottom:7px}
        .lab-tabs{display:flex;align-items:center;gap:18px;height:36px;border-bottom:1px solid #dfe8ed;white-space:nowrap;overflow-x:auto;scrollbar-width:none}.lab-tabs::-webkit-scrollbar{display:none}.lab-tab{position:relative;height:100%;display:flex;align-items:center;gap:5px;padding:0 1px;border:0;background:transparent;color:#6e818c;font-size:9px;flex:none}.lab-tab svg{width:11px;height:11px}.lab-tab:hover,.lab-tab-active{color:#168ca0}.lab-tab-active{font-weight:700}.lab-tab-active:after{position:absolute;right:0;bottom:-1px;left:0;height:2px;background:#14a2b1;content:""}
        .lab-workspace{padding-top:10px;padding-bottom:16px}.lab-summary-panel{min-height:207px;padding:12px 13px 13px;border:1px solid #dce8ec;border-radius:8px;background:#fff}.lab-summary-heading{display:flex;align-items:flex-start;justify-content:space-between;min-height:45px}.lab-eyebrow{display:block;color:#8999a2;font-size:7px;font-weight:700;letter-spacing:.12em}.lab-summary-heading h1,.lab-entry-heading h1{margin:3px 0 2px;color:#264558;font-size:14px;line-height:1.2;font-weight:750}.lab-summary-heading p,.lab-entry-heading p{margin:0;color:#80909a;font-size:8px}.lab-status{margin-top:5px;padding:4px 8px;border-radius:11px;background:#fbf6e8;color:#a38431;font-size:7px;font-weight:700}
        .lab-summary-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin-top:7px}.lab-summary-card{height:43px;padding:7px 9px;border:1px solid #e4ebef;border-radius:5px;background:#fbfcfd;transition:transform .16s ease,border-color .16s ease}.lab-summary-card:hover{transform:translateY(-1px);border-color:#b9dfe5}.lab-summary-card small{display:block;color:#81919a;font-size:7px}.lab-summary-card b{display:block;margin-top:3px;color:#354f5e;font-size:8px;font-weight:700}
        .lab-progress-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:12px}.lab-progress-item>div:first-child{display:flex;justify-content:space-between;align-items:center;color:#83929a;font-size:8px}.lab-progress-item b{color:#285369;font-size:11px;font-variant-numeric:tabular-nums}.lab-progress-track{height:5px;margin-top:5px;overflow:hidden;border-radius:6px;background:#e8eff2}.lab-progress-fill{display:block;height:100%;border-radius:inherit}.lab-progress-fill.done{background:#19a3b1}.lab-progress-fill.pending{background:#c3d4dc}
        .lab-input-button{height:31px;display:flex;align-items:center;gap:7px;margin-top:17px;padding:0 12px;border:1px solid #1457d5;border-radius:5px;background:#1761e8;color:#fff;font-size:9px;font-weight:700;box-shadow:0 2px 5px #1255bd22}.lab-input-button:hover{background:#0e52ce}.lab-input-button svg{width:12px;height:12px}
        .lab-detail-panel{margin-top:9px;border:1px solid #dce8ec;border-radius:7px;background:#fff}.lab-detail-toggle{width:100%;min-height:38px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 11px;border:0;border-radius:inherit;background:transparent;text-align:left;color:#365362}.lab-detail-toggle>span:first-child{display:flex;flex-direction:column;gap:2px}.lab-detail-toggle b{font-size:9px}.lab-detail-toggle small{display:none;color:#84939b;font-size:8px}.lab-detail-right{display:flex;align-items:center;gap:6px;color:#7c8e98;font-size:8px}.lab-detail-right svg{width:12px;height:12px;transition:transform .18s}.lab-detail-open .lab-detail-toggle small{display:block}.lab-turned{transform:rotate(180deg)}.lab-detail-message{display:flex;align-items:center;gap:7px;padding:10px 12px;border-top:1px solid #edf1f3;color:#758893;font-size:9px}.lab-detail-message svg{width:13px;height:13px;color:#1693a5}
        .lab-entry-panel{margin-top:10px;min-height:180px;padding:15px;border:1px solid #dce8ec;border-radius:8px;background:#fff}.lab-entry-heading{display:flex;align-items:center;gap:10px}.lab-entry-icon{width:30px;height:30px;display:grid;place-items:center;border-radius:7px;background:#e9f7f8;color:#138fa0}.lab-entry-icon svg{width:16px;height:16px}.lab-demo-field{display:flex;flex-direction:column;gap:5px;max-width:440px;margin-top:17px;color:#526b78;font-size:9px;font-weight:650}.lab-demo-field input{height:32px;padding:0 9px;border:1px solid #d9e5e9;border-radius:5px;background:#fbfdfe;color:#355262;font-size:10px}.lab-demo-field input::placeholder{color:#a0afb6}.lab-entry-note{display:flex;align-items:center;gap:6px;margin-top:12px;color:#168779;font-size:9px}.lab-entry-note svg{width:12px;height:12px}.lab-close-form{margin-top:12px;padding:6px 10px;border:1px solid #d5e5e9;border-radius:5px;background:#f8fbfc;color:#466271;font-size:9px}.lab-close-form:hover{background:#eaf7f8}
        .lab-tab-demo{min-height:170px;display:flex;flex-direction:column;align-items:center;justify-content:center;margin-top:10px;padding:24px;border:1px solid #dce8ec;border-radius:8px;background:#fff;text-align:center}.lab-tab-demo>span{width:28px;height:28px;display:grid;place-items:center;border-radius:50%;background:#e9f7f8;color:#168fa0}.lab-tab-demo svg{width:14px;height:14px}.lab-tab-demo>b{margin-top:8px;color:#315063;font-size:11px}.lab-tab-demo>p{max-width:330px;margin:4px 0 0;color:#80909a;font-size:9px}
        .lab-toast{position:absolute;right:18px;bottom:16px;z-index:30;display:flex;align-items:center;gap:8px;max-width:420px;padding:10px 12px;border:1px solid #d9e7eb;border-radius:7px;background:#fff;box-shadow:0 8px 25px #16374b20;color:#45606e;font-size:10px}.lab-toast>svg{width:14px;height:14px;color:#1595a4;flex:none}.lab-toast button{display:grid;width:22px;height:22px;place-items:center;margin-left:5px;border:0;border-radius:4px;background:transparent;color:#718590}.lab-toast button svg{width:13px;height:13px}
        .lab-dark .lab-app{background:#182d3a}.lab-dark .lab-sidebar,.lab-dark .lab-topbar,.lab-dark .lab-patient,.lab-dark .lab-summary-panel,.lab-dark .lab-summary-card,.lab-dark .lab-detail-panel,.lab-dark .lab-entry-panel,.lab-dark .lab-tab-demo{background:#203b4b;border-color:#385465}.lab-dark .lab-scroll{background:#182d3a}.lab-dark :is(.lab-patient-copy>b,.lab-summary-heading h1,.lab-summary-card b,.lab-detail-toggle,.lab-tab-demo>b,.lab-entry-heading h1){color:#e2edf2}.lab-dark :is(.lab-group-title,.lab-patient-copy>small,.lab-summary-heading p,.lab-summary-card small,.lab-detail-right,.lab-tab-demo>p){color:#a0b5c0}
        @media(max-width:700px){.lab-notice{font-size:8px}.lab-date{display:none}.lab-summary-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.lab-progress-grid{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:10px}.lab-detail-right{font-size:0}.lab-profile>span:nth-child(2){display:none}}
      `}</style>
    </div>
  );
}
