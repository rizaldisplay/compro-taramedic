import { useEffect, useRef, useState } from "react";
import {
  Activity, Archive, Bell, CalendarDays, ChevronDown, ChevronLeft, ChevronRight,
  ChevronsLeft, ChevronsRight, ClipboardList, Clock3, FileText, Info,
  LayoutDashboard, ListOrdered, LogOut, Maximize2, Minimize2, Moon, Pill,
  RotateCcw, ScanLine, Search, Settings, ShieldCheck, ShoppingCart, Stethoscope,
  Sun, UserRound, X, type LucideIcon,
} from "lucide-react";

const WIDTH = 1024;
const HEIGHT = 965;
const NOTICE = "Mode Demonstrasi — Tidak ada data yang disimpan.";
const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const groups: { title: string; items: { label: string; icon: LucideIcon; expand?: boolean }[] }[] = [
  { title: "PELAYANAN PASIEN", items: [
    { label: "Dasbor", icon: LayoutDashboard }, { label: "Administrasi", icon: ClipboardList, expand: true },
    { label: "Antrean Publik", icon: ListOrdered, expand: true }, { label: "Pelayanan Klinis", icon: Stethoscope, expand: true },
    { label: "Farmasi", icon: Pill }, { label: "Laboratorium", icon: Activity }, { label: "Radiologi", icon: ScanLine },
    { label: "Kasir", icon: Activity },
  ] },
  { title: "MANAJEMEN PERSETUJUAN", items: [{ label: "Pusat Persetujuan", icon: ShieldCheck, expand: true }] },
  { title: "LOGISTIK & PENGADAAN", items: [{ label: "Pembelian & Pengadaan", icon: ShoppingCart, expand: true }, { label: "Persediaan", icon: Archive, expand: true }] },
  { title: "LAPORAN & INFORMASI KLINIK", items: [{ label: "Laporan", icon: FileText }, { label: "Informasi Klinik", icon: LayoutDashboard }] },
  { title: "MASTER DATA", items: [
    { label: "Master Data Pasien", icon: UserRound }, { label: "Master Radiologi", icon: ScanLine },
    { label: "Master Klinis", icon: Stethoscope, expand: true }, { label: "Master Tindakan", icon: Activity },
    { label: "Master Layanan", icon: FileText }, { label: "Master Laboratorium", icon: Activity },
    { label: "Master Data Farmasi", icon: Pill, expand: true }, { label: "Organisasi", icon: LayoutDashboard, expand: true }, { label: "SDMK", icon: UserRound, expand: true },
  ] },
  { title: "SISTEM", items: [{ label: "Pengguna & Hak Akses", icon: ShieldCheck }, { label: "Pengaturan", icon: Settings, expand: true }] },
  { title: "PENGEMBANGAN", items: [{ label: "Documentation Center", icon: FileText }] },
];

const tabs: [string, LucideIcon][] = [
  ["Permintaan", ClipboardList], ["Penjadwalan", CalendarDays], ["Antrean Pemeriksaan", Activity],
  ["Input Hasil", FileText], ["Verifikasi Hasil", ShieldCheck], ["Laporan", FileText], ["Arsip Order", Archive],
];

const filterOptions: Record<string, string[]> = {
  status: ["Menunggu verifikasi", "Semua status", "Menunggu pemeriksaan", "Dalam pemeriksaan", "Selesai"],
  modality: ["Semua Modalitas", "Modalitas Demo A", "Modalitas Demo B", "Modalitas Demo C"],
  priority: ["Semua prioritas", "Prioritas Demo A", "Prioritas Demo B"],
  order: ["Prioritas & Jadwal", "Jadwal terbaru", "Jadwal terlama"],
};

export function InteractiveRadiologyPreview({
  onToggleExpand,
  isExpanded = false,
}: { onToggleExpand: () => void; isExpanded?: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("Permintaan");
  const [dark, setDark] = useState(false);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Menunggu verifikasi");
  const [modality, setModality] = useState("Semua Modalitas");
  const [priority, setPriority] = useState("Semua prioritas");
  const [period, setPeriod] = useState("Semua Tanggal");
  const [sort, setSort] = useState("Prioritas & Jadwal");
  const [selectedDate, setSelectedDate] = useState("");
  const [dateOpen, setDateOpen] = useState(false);
  const [pageSize, setPageSize] = useState("10");
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState("");
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) setScale(isExpanded ? Math.min(width / WIDTH, height / HEIGHT) : width / WIDTH);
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
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const dateText = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta", weekday: "short", day: "numeric", month: "long", year: "numeric",
  }).format(now);
  const timeText = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  }).format(now);
  const resetFilters = () => {
    setQuery("");
    setStatus("Menunggu verifikasi");
    setModality("Semua Modalitas");
    setPriority("Semua prioritas");
    setPeriod("Semua Tanggal");
    setSort("Prioritas & Jadwal");
    setSelectedDate("");
    setDateOpen(false);
    setPage(1);
  };
  const changePageSize = (value: string) => {
    setPageSize(value);
    setPage(1);
  };
  const otherTabDescriptions: Record<string, string> = {
    Penjadwalan: "Area penjadwalan ditampilkan sebagai demonstrasi terbatas.",
    "Antrean Pemeriksaan": "Area antrean pemeriksaan ditampilkan sebagai demonstrasi terbatas.",
    "Input Hasil": "Input hasil tidak tersedia dalam mode demonstrasi.",
    "Verifikasi Hasil": "Verifikasi hasil tidak tersedia dalam mode demonstrasi.",
    Laporan: "Laporan ditampilkan sebagai area demonstrasi tanpa data.",
    "Arsip Order": "Arsip order ditampilkan sebagai area demonstrasi tanpa data.",
  };

  return (
    <div className={`radiology-preview${dark ? " radiology-dark" : ""}`} ref={hostRef} role="region" aria-label="Preview interaktif Radiologi" data-testid="radiology-preview">
      <div className="radiology-stage" style={{ width: WIDTH * scale, height: HEIGHT * scale }}>
        <div className="radiology-app" style={{ transform: `scale(${scale})` }}>
          <aside className={`radiology-sidebar${collapsed ? " radiology-collapsed" : ""}`} data-testid="radiology-sidebar">
            <div className="radiology-brand"><img src={`/img/logo-main-horizontal.png`} alt="TARAMEDIC" /></div>
            <nav className="radiology-nav" aria-label="Menu aplikasi">
              {groups.map((group) => <section className="radiology-nav-group" key={group.title}>
                {!collapsed && <b className="radiology-group-title">{group.title}</b>}
                {group.items.map(({ label, icon: Icon, expand }) => {
                  const active = label === "Radiologi";
                  return <button key={label} type="button" className={`radiology-nav-item${active ? " radiology-nav-active" : ""}`} title={collapsed ? label : undefined} data-testid={`radiology-nav-${slug(label)}`} onClick={() => !active && setToast(`${label} hanya sebagai konteks navigasi demo.`)}>
                    <Icon /><span>{!collapsed && label}</span>{!collapsed && expand && <ChevronDown />}
                  </button>;
                })}
              </section>)}
            </nav>
            <button className="radiology-logout" type="button" data-testid="radiology-button-logout" onClick={() => setToast("Keluar tidak tersedia dalam mode demonstrasi.")}><LogOut />{!collapsed && "Keluar"}</button>
          </aside>
          <div className="radiology-main">
            <header className="radiology-topbar">
              <button className="radiology-icon-button" type="button" aria-label={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"} data-testid="radiology-button-sidebar" onClick={() => setCollapsed((value) => !value)}>{collapsed ? <ChevronRight /> : <ChevronLeft />}</button>
              <div className="radiology-crumb"><Stethoscope /><span>Pelayanan Klinis</span><ChevronRight /><b>Radiologi</b></div>
              <span className="radiology-spacer" />
              <span className="radiology-date" data-testid="radiology-date"><CalendarDays />{dateText}</span><span className="radiology-divider" />
              <span className="radiology-clock" data-testid="radiology-time"><Clock3 />{timeText} WIB</span>
              <button className="radiology-icon-button" type="button" aria-label={dark ? "Gunakan tampilan terang" : "Gunakan tampilan gelap"} aria-pressed={dark} data-testid="radiology-button-theme" onClick={() => setDark((value) => !value)}>{dark ? <Sun /> : <Moon />}</button>
              <button className="radiology-icon-button" type="button" aria-label={isExpanded ? "Kecilkan preview" : "Perbesar preview"} data-testid="radiology-button-expand" onClick={onToggleExpand}>{isExpanded ? <Minimize2 /> : <Maximize2 />}</button>
              <button className="radiology-icon-button" type="button" aria-label="Notifikasi" data-testid="radiology-button-notifications" onClick={() => setToast("Tidak ada notifikasi baru.")}><Bell /></button>
              <button className="radiology-profile" type="button" data-testid="radiology-button-profile" onClick={() => setToast("Akun demonstrasi. Tidak terhubung ke pengguna nyata.")}><span className="radiology-avatar">PD</span><span><b>Petugas Demo</b><small>Akun demonstrasi</small></span><ChevronDown /></button>
            </header>
            <main className="radiology-scroll">
              <div className="radiology-heading-row">
                <div><h1 data-testid="radiology-page-title">Radiologi</h1><p data-testid="radiology-page-description">Kelola permintaan, pemeriksaan, citra, dan laporan Radiologi berdasarkan status.</p></div>
                <span className="radiology-notice" role="status" data-testid="radiology-demo-notice"><i />{NOTICE}</span>
              </div>
              <nav className="radiology-tabs" role="tablist" aria-label="Navigasi Radiologi" data-testid="radiology-tabs">
                {tabs.map(([name, Icon]) => <button key={name} type="button" role="tab" aria-selected={activeTab === name} className={`radiology-tab${activeTab === name ? " radiology-tab-active" : ""}`} data-testid={`radiology-tab-${slug(name)}`} onClick={() => setActiveTab(name)}>
                  <Icon />{name}
                </button>)}
              </nav>
              {activeTab === "Permintaan" ? <>
                <section className="radiology-summary-grid" aria-label="Ringkasan permintaan radiologi" data-testid="radiology-summary-grid">
                  {[
                    { label: "Total Order", detail: "Semua Permintaan", icon: ClipboardList, tone: "blue" },
                    { label: "Menunggu Pemeriksaan", detail: "Order perlu ditindaklanjuti", icon: Clock3, tone: "amber" },
                    { label: "Dalam Pemeriksaan", detail: "Sedang diproses", icon: Activity, tone: "violet" },
                    { label: "Selesai", detail: "Pemeriksaan selesai", icon: ShieldCheck, tone: "green" },
                  ].map(({ label, detail, icon: Icon, tone }, index) => <article className={`radiology-summary-card radiology-tone-${tone}`} key={label} data-testid={`radiology-summary-card-${index + 1}`}>
                    <span className="radiology-summary-icon"><Icon /></span><div><small>{label}</small><b data-testid={`radiology-summary-value-${index + 1}`}>0</b><span>{detail}</span></div>
                  </article>)}
                </section>
                <section className="radiology-list-panel" data-testid="radiology-request-panel">
                  <header className="radiology-panel-header">
                    <h2 data-testid="radiology-request-title">Daftar Pemeriksaan Radiologi</h2>
                    <label className="radiology-search"><Search /><input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Cari Nama Pasien, No. RM, No. Kunjungan, No. Order, atau..." aria-label="Cari permintaan radiologi" data-testid="radiology-search" />{query && <button type="button" aria-label="Hapus pencarian" data-testid="radiology-search-clear" onClick={() => setQuery("")}><X /></button>}</label>
                  </header>
                  <div className="radiology-filter-row" data-testid="radiology-filter-toolbar">
                    <label className="radiology-filter radiology-filter-select"><span>Status</span><select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Status" data-testid="radiology-filter-status">{filterOptions.status.map((option) => <option key={option}>{option}</option>)}</select></label>
                    <label className="radiology-filter radiology-filter-select"><span>Modalitas</span><select value={modality} onChange={(event) => setModality(event.target.value)} aria-label="Modalitas" data-testid="radiology-filter-modality">{filterOptions.modality.map((option) => <option key={option}>{option}</option>)}</select></label>
                    <label className="radiology-filter radiology-filter-select"><span>Prioritas</span><select value={priority} onChange={(event) => setPriority(event.target.value)} aria-label="Prioritas" data-testid="radiology-filter-priority">{filterOptions.priority.map((option) => <option key={option}>{option}</option>)}</select></label>
                    <div className="radiology-filter radiology-period-wrap">
                      <span>Periode Pemeriksaan</span>
                      <button className={`radiology-period-button${dateOpen ? " radiology-control-open" : ""}`} type="button" aria-expanded={dateOpen} aria-label="Pilih periode pemeriksaan" data-testid="radiology-filter-period" onClick={() => setDateOpen((open) => !open)}><CalendarDays /><span>{selectedDate ? new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${selectedDate}T00:00:00`)) : period}</span><ChevronDown /></button>
                       {dateOpen && <div className="radiology-date-popover" data-testid="radiology-date-picker"><label><span>Pilih tanggal</span><input type="date" value={selectedDate} aria-label="Tanggal pemeriksaan" data-testid="radiology-date-input" onChange={(event) => { setSelectedDate(event.target.value); if (event.target.value) { setPeriod("Tanggal dipilih"); setDateOpen(false); } }} /></label><button type="button" data-testid="radiology-date-all" onClick={() => { setSelectedDate(""); setPeriod("Semua Tanggal"); setDateOpen(false); }}>Semua Tanggal</button></div>}
                    </div>
                    <label className="radiology-filter radiology-filter-select"><span>Urutkan</span><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Urutkan" data-testid="radiology-filter-sort">{filterOptions.order.map((option) => <option key={option}>{option}</option>)}</select></label>
                    <button className="radiology-reset" type="button" data-testid="radiology-reset-filters" onClick={resetFilters}><RotateCcw />Reset</button>
                  </div>
                  <div className="radiology-empty-state" data-testid="radiology-empty-state">
                    <div className="radiology-empty-art" aria-hidden="true"><FileText /><ScanLine /></div>
                    <h3 data-testid="radiology-empty-title">Belum ada permintaan radiologi.</h3>
                    <p data-testid="radiology-empty-description">Data pada area ini akan muncul sesuai status pemeriksaan Radiologi.</p>
                  </div>
                  <footer className="radiology-pagination" data-testid="radiology-pagination">
                    <div className="radiology-pagination-meta"><span data-testid="radiology-result-count">0 data</span><label>Per Halaman <select value={pageSize} aria-label="Data per halaman" data-testid="radiology-page-size" onChange={(event) => changePageSize(event.target.value)}><option>10</option><option>25</option><option>50</option></select></label></div>
                    <div className="radiology-page-controls" aria-label="Navigasi halaman">
                       <button type="button" aria-label="Halaman pertama" data-testid="radiology-page-first" disabled onClick={() => setPage(1)}><ChevronsLeft /></button>
                       <button type="button" aria-label="Halaman sebelumnya" data-testid="radiology-page-previous" disabled onClick={() => setPage((value) => Math.max(1, value - 1))}><ChevronLeft /></button>
                      <button type="button" className="radiology-current-page" aria-current="page" data-testid="radiology-current-page">{page}</button>
                       <button type="button" aria-label="Halaman berikutnya" data-testid="radiology-page-next" disabled onClick={() => setPage((value) => value + 1)}><ChevronRight /></button>
                       <button type="button" aria-label="Halaman terakhir" data-testid="radiology-page-last" disabled onClick={() => setPage((value) => value + 1)}><ChevronsRight /></button>
                    </div>
                  </footer>
                </section>
              </> : <section className="radiology-tab-demo" data-testid="radiology-tab-demo-state">
                <span className="radiology-demo-icon"><Info /></span>
                <small>MODE DEMONSTRASI</small>
                <h2>{activeTab}</h2>
                <p>{otherTabDescriptions[activeTab]}</p>
                <span className="radiology-demo-footnote">Tidak ada data pemeriksaan atau alur klinis yang dijalankan.</span>
              </section>}
            </main>
            {toast && <div className="radiology-toast" role="status" aria-live="polite" data-testid="radiology-toast"><Info />{toast}<button type="button" aria-label="Tutup pemberitahuan" data-testid="radiology-toast-dismiss" onClick={() => setToast("")}><X /></button></div>}
          </div>
        </div>
      </div>
      <style>{`
        .radiology-preview{--radiology-ink:#294455;--radiology-muted:#7c8e99;--radiology-line:#dfe8ed;position:relative;width:100%;height:100%;min-width:0;min-height:0;overflow:auto;isolation:isolate;background:#edf4f7;color:var(--radiology-ink);font:13px/1.35 "Segoe UI",system-ui,sans-serif;scrollbar-width:thin;scrollbar-color:#bdcfd8 transparent}
         .radiology-preview *{box-sizing:border-box}.radiology-preview button,.radiology-preview input,.radiology-preview select{font-family:inherit;line-height:inherit}.radiology-preview button{cursor:pointer}.radiology-preview :is(button,input,select):focus-visible{outline:3px solid #54b9ca;outline-offset:2px}
        .radiology-stage{position:relative;margin:0 auto}.radiology-app{position:absolute;inset:0 auto auto 0;width:1024px;height:965px;transform-origin:top left;display:flex;overflow:hidden;background:#f3f7fa}
        .radiology-sidebar{position:relative;display:flex;flex:0 0 196px;flex-direction:column;height:965px;background:#fff;border-right:1px solid #e1e9ee;z-index:2}.radiology-sidebar.radiology-collapsed{flex-basis:56px}
        .radiology-brand{height:39px;flex:none;display:flex;align-items:center;padding:0 12px;border-bottom:1px solid #edf1f4}.radiology-brand img{width:104px;height:29px;object-fit:contain;object-position:left}.radiology-collapsed .radiology-brand{padding:0 10px}.radiology-collapsed .radiology-brand img{width:32px;object-fit:cover;object-position:left}
        .radiology-nav{overflow:auto;padding:8px 9px 52px;scrollbar-width:thin}.radiology-nav-group{margin-bottom:9px}.radiology-group-title{display:block;margin:8px 6px 5px;color:#81929d;font-size:9px;letter-spacing:.08em;min-height:12px}.radiology-nav-item{width:100%;height:29px;display:flex;align-items:center;gap:9px;padding:0 7px;border:0;border-radius:5px;background:transparent;color:#506575;text-align:left;font-size:11px}.radiology-nav-item>svg:first-child{width:14px;height:14px;flex:none;color:#82939e;stroke-width:1.7}.radiology-nav-item>span{flex:1;white-space:nowrap}.radiology-nav-item>svg:last-child:not(:first-child){width:11px;height:11px;color:#9aaab2}.radiology-nav-item:hover{background:#f2f8fa}.radiology-nav-item.radiology-nav-active{color:#177c91;background:#e9f8fa;font-weight:700}.radiology-nav-item.radiology-nav-active>svg:first-child{color:#1598a9}.radiology-collapsed .radiology-nav-item{justify-content:center;padding:0}
        .radiology-logout{position:absolute;bottom:0;left:0;width:100%;height:39px;display:flex;align-items:center;gap:8px;padding:0 12px;border:0;border-top:1px solid #e9eef1;background:#fff;color:#627783;text-align:left;font-size:10px}.radiology-logout svg{width:14px;height:14px}
        .radiology-main{position:relative;display:flex;min-width:0;flex:1;flex-direction:column;height:965px}.radiology-topbar{height:36px;flex:none;display:flex;align-items:center;gap:8px;padding:0 9px;background:#fff;border-bottom:1px solid #e2eaee;white-space:nowrap}.radiology-icon-button{width:23px;height:23px;display:grid;place-items:center;flex:none;border:1px solid transparent;border-radius:5px;background:transparent;color:#70838f}.radiology-icon-button:hover{border-color:#d9e6eb;background:#f3fafb;color:#168ca0}.radiology-icon-button svg{width:12px;height:12px}.radiology-crumb{display:flex;align-items:center;gap:5px;color:#758995;font-size:9px}.radiology-crumb svg{width:11px;height:11px;color:#8497a2}.radiology-crumb b{color:#314b5c;font-weight:650}.radiology-crumb>svg:nth-of-type(2){width:9px;height:9px}.radiology-spacer{flex:1}.radiology-date,.radiology-clock{display:flex;align-items:center;gap:4px;color:#657b88;font-size:8px}.radiology-date svg,.radiology-clock svg{width:10px;height:10px;color:#8298a3}.radiology-divider{height:12px;border-left:1px solid #e0e8eb}.radiology-profile{display:flex;align-items:center;gap:5px;padding:1px;border:0;background:transparent;color:#3d5868;text-align:left}.radiology-profile>span:nth-child(2){display:flex;flex-direction:column;gap:1px}.radiology-profile b{font-size:8px}.radiology-profile small{font-size:7px;color:#80919b}.radiology-profile>svg{width:10px;height:10px}.radiology-avatar{width:22px;height:22px;display:grid;place-items:center;border-radius:50%;background:#1198b0;color:white;font-size:8px;font-weight:700}
        .radiology-scroll{flex:1;min-height:0;overflow:auto;padding:12px 17px 28px;scrollbar-width:thin;scrollbar-color:#bfd0d8 transparent}.radiology-heading-row{min-height:40px;display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:6px}.radiology-heading-row h1{margin:0;color:#233f53;font-size:14px;line-height:1.3;font-weight:750}.radiology-heading-row p{margin:2px 0 0;color:#748892;font-size:8px}.radiology-notice{display:flex;align-items:center;gap:5px;margin-top:4px;color:#168779;font-size:8px;font-weight:600;white-space:nowrap}.radiology-notice i{width:5px;height:5px;border-radius:50%;background:#26ad8d}
        .radiology-tabs{height:31px;display:flex;align-items:center;gap:15px;padding:0 10px;border:1px solid #e0e8ed;border-radius:6px;background:#fff;white-space:nowrap;overflow-x:auto;scrollbar-width:none}.radiology-tabs::-webkit-scrollbar{display:none}.radiology-tab{position:relative;height:100%;display:flex;align-items:center;gap:5px;padding:0 3px;border:0;background:transparent;color:#617784;font-size:8px;flex:none}.radiology-tab svg{width:10px;height:10px}.radiology-tab:hover,.radiology-tab.radiology-tab-active{color:#168ca0}.radiology-tab.radiology-tab-active{font-weight:700}.radiology-tab-active:after{position:absolute;right:0;bottom:-1px;left:0;height:2px;background:#14a2b1;content:""}
        .radiology-summary-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:7px 0 8px}.radiology-summary-card{height:48px;display:flex;align-items:center;gap:8px;padding:6px 9px;border:1px solid #e0e8ed;border-radius:6px;background:#fff;transition:transform .16s ease,border-color .16s ease}.radiology-summary-card:hover{transform:translateY(-1px);border-color:#b9dfe5}.radiology-summary-icon{width:25px;height:25px;display:grid;place-items:center;flex:none;border-radius:6px}.radiology-summary-icon svg{width:13px;height:13px}.radiology-summary-card>div{display:grid;min-width:0;grid-template-columns:1fr;line-height:1.1}.radiology-summary-card small{overflow:hidden;color:#405767;font-size:7px;font-weight:650;text-overflow:ellipsis;white-space:nowrap}.radiology-summary-card b{margin-top:2px;color:#243e51;font-size:12px}.radiology-summary-card>div>span{margin-top:2px;color:#87969e;font-size:6px}.radiology-tone-blue{background:#f5fbfe}.radiology-tone-blue .radiology-summary-icon{background:#e5f5fa;color:#309bb1}.radiology-tone-amber{background:#fffaf0}.radiology-tone-amber .radiology-summary-icon{background:#fff2d7;color:#c39a37}.radiology-tone-violet{background:#f8f7fc}.radiology-tone-violet .radiology-summary-icon{background:#efebf9;color:#9b7bc2}.radiology-tone-green{background:#f4fbf7}.radiology-tone-green .radiology-summary-icon{background:#e5f5ec;color:#5ca97d}
        .radiology-list-panel{overflow:visible;border:1px solid #dfe8ed;border-radius:7px;background:#fff}.radiology-panel-header{height:43px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 10px;border-bottom:1px solid #edf1f3}.radiology-panel-header h2{margin:0;color:#304b5b;font-size:10px;font-weight:700}.radiology-search{width:214px;height:24px;display:flex;align-items:center;gap:5px;padding:0 7px;border:1px solid #e1e8ec;border-radius:5px;background:#fff;color:#82929a}.radiology-search>svg{width:11px;height:11px;flex:none}.radiology-search input{width:100%;min-width:0;border:0;outline:none!important;background:transparent;color:#3a5666;font-size:7px}.radiology-search input::placeholder{color:#91a0a7}.radiology-search button{width:15px;height:15px;display:grid;place-items:center;padding:0;border:0;background:transparent;color:#7c8e98}.radiology-search button svg{width:10px;height:10px}
        .radiology-filter-row{position:relative;z-index:3;min-height:49px;display:grid;grid-template-columns:1.05fr 1.03fr .95fr 1.35fr 1.08fr auto;align-items:end;gap:6px;padding:5px 8px 7px;border-bottom:1px solid #edf1f3}.radiology-filter{position:relative;display:flex;min-width:0;flex-direction:column;gap:3px}.radiology-filter>span{color:#667c88;font-size:7px}.radiology-filter select,.radiology-period-button{width:100%;height:24px;min-width:0;padding:0 7px;border:1px solid #dfe7eb;border-radius:4px;background:#fff;color:#344f5e;font-size:7px}.radiology-filter select{appearance:none;padding-right:19px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23798b95' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 5px center}.radiology-period-wrap{z-index:5}.radiology-period-button{display:flex;align-items:center;gap:5px;text-align:left}.radiology-period-button>svg:first-child{width:11px;height:11px;flex:none;color:#728994}.radiology-period-button>span{overflow:hidden;flex:1;text-overflow:ellipsis;white-space:nowrap}.radiology-period-button>svg:last-child{width:10px;height:10px;flex:none;color:#798b95}.radiology-control-open{border-color:#62bdc9;background:#f7fcfd}.radiology-reset{height:24px;display:flex;align-items:center;gap:4px;padding:0 7px;border:1px solid #dfe7eb;border-radius:4px;background:#fff;color:#526976;font-size:7px}.radiology-reset:hover{border-color:#99cfd5;background:#f5fbfc;color:#16889a}.radiology-reset svg{width:10px;height:10px}.radiology-date-popover{position:absolute;top:43px;left:0;z-index:10;width:180px;padding:10px;border:1px solid #dce7eb;border-radius:6px;background:#fff;box-shadow:0 8px 18px #193b4b20}.radiology-date-popover label{display:flex;flex-direction:column;gap:5px;color:#607783;font-size:8px}.radiology-date-popover input{height:26px;padding:0 6px;border:1px solid #dce7eb;border-radius:4px;background:#fbfdfe;color:#385361;font-size:9px}.radiology-date-popover>button{margin-top:7px;padding:4px 0;border:0;background:transparent;color:#168b9c;font-size:8px}
        .radiology-empty-state{height:119px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-bottom:1px solid #edf1f3;text-align:center}.radiology-empty-art{position:relative;width:34px;height:35px;display:grid;place-items:start center;color:#5aa8c5}.radiology-empty-art>svg:first-child{width:28px;height:30px;stroke-width:1.6}.radiology-empty-art>svg:last-child{position:absolute;right:-3px;bottom:2px;width:14px;height:14px;padding:1px;border-radius:50%;background:#fff;color:#5aa8c5;stroke-width:1.7}.radiology-empty-state h3{margin:5px 0 0;color:#344f60;font-size:9px;font-weight:700}.radiology-empty-state p{margin:4px 0 0;color:#81919a;font-size:7px}
         .radiology-pagination{height:39px;display:flex;align-items:center;justify-content:space-between;padding:0 9px}.radiology-pagination-meta{display:flex;align-items:center;gap:10px;color:#83929a;font-size:7px}.radiology-pagination-meta label{display:flex;align-items:center;gap:5px}.radiology-pagination-meta select{height:21px;min-width:36px;padding:0 5px;border:1px solid #e0e8ec;border-radius:4px;background:#fff;color:#526976;font-size:7px}.radiology-page-controls{display:flex;align-items:center;gap:4px}.radiology-page-controls button{width:21px;height:21px;display:grid;place-items:center;padding:0;border:1px solid #e2e9ed;border-radius:4px;background:#fff;color:#83929a}.radiology-page-controls button svg{width:11px;height:11px}.radiology-page-controls button:hover:not(:disabled){border-color:#9ed4dc;color:#168ca0}.radiology-page-controls button:disabled{cursor:not-allowed;color:#bdc9ce;background:#fbfcfd;opacity:.65}.radiology-page-controls .radiology-current-page{border-color:#b7dfe4;background:#e8f8f9;color:#14899b;font-size:8px}
        .radiology-tab-demo{min-height:190px;display:flex;flex-direction:column;align-items:center;justify-content:center;margin-top:8px;padding:25px;border:1px solid #dce8ec;border-radius:7px;background:#fff;text-align:center}.radiology-demo-icon{width:31px;height:31px;display:grid;place-items:center;border-radius:50%;background:#e9f7f8;color:#168fa0}.radiology-demo-icon svg{width:15px;height:15px}.radiology-tab-demo>small{margin-top:10px;color:#81949d;font-size:7px;font-weight:700;letter-spacing:.12em}.radiology-tab-demo h2{margin:4px 0 0;color:#315063;font-size:12px}.radiology-tab-demo p{max-width:360px;margin:5px 0 0;color:#80909a;font-size:9px}.radiology-demo-footnote{margin-top:11px;color:#168779;font-size:8px}
        .radiology-toast{position:absolute;right:18px;bottom:16px;z-index:30;display:flex;align-items:center;gap:8px;max-width:420px;padding:10px 12px;border:1px solid #d9e7eb;border-radius:7px;background:#fff;box-shadow:0 8px 25px #16374b20;color:#45606e;font-size:10px}.radiology-toast>svg{width:14px;height:14px;color:#1595a4;flex:none}.radiology-toast button{display:grid;width:22px;height:22px;place-items:center;margin-left:5px;border:0;border-radius:4px;background:transparent;color:#718590}.radiology-toast button svg{width:13px;height:13px}
        .radiology-dark .radiology-app{background:#182d3a}.radiology-dark .radiology-sidebar,.radiology-dark .radiology-topbar,.radiology-dark .radiology-list-panel,.radiology-dark .radiology-tab-demo,.radiology-dark .radiology-date-popover{background:#203b4b;border-color:#385465}.radiology-dark .radiology-scroll{background:#182d3a}.radiology-dark .radiology-heading-row h1,.radiology-dark .radiology-panel-header h2,.radiology-dark .radiology-empty-state h3,.radiology-dark .radiology-tab-demo h2{color:#e2edf2}.radiology-dark .radiology-heading-row p,.radiology-dark .radiology-empty-state p,.radiology-dark .radiology-tab-demo p{color:#a0b5c0}
        @media(max-width:700px){.radiology-notice{font-size:7px}.radiology-date{display:none}.radiology-profile>span:nth-child(2){display:none}.radiology-filter-row{grid-template-columns:repeat(3,minmax(0,1fr))}.radiology-summary-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.radiology-tabs{gap:11px}.radiology-panel-header{height:auto;min-height:43px;flex-wrap:wrap;padding:7px 9px}.radiology-search{width:100%}}
      `}</style>
    </div>
  );
}
