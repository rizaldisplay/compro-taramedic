import { useEffect, useRef, useState } from "react";
import {
  Activity,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ClipboardCheck,
  Clock3,
  CreditCard,
  FileText,
  FlaskConical,
  HeartPulse,
  LayoutDashboard,
  ListOrdered,
  LogOut,
  Maximize,
  Menu,
  Moon,
  Package,
  Pill,
  RefreshCw,
  ScanLine,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Stethoscope,
  Sun,
  Users,
  X,
} from "lucide-react";

const APP_WIDTH = 1440;
const APP_HEIGHT = 1440;

type NavItem = {
  label: string;
  icon?: typeof LayoutDashboard;
  children?: string[];
};

const groups: { title: string; items: NavItem[] }[] = [
  {
    title: "PELAYANAN PASIEN",
    items: [
      { label: "Dasbor", icon: LayoutDashboard },
      { label: "Administrasi", icon: ClipboardCheck },
      { label: "Antrean Publik", icon: ListOrdered },
      {
        label: "Pelayanan Klinis",
        icon: Stethoscope,
        children: ["Poli Rawat Jalan", "Pemeriksaan Perawat", "Pemeriksaan Dokter", "Tindakan Klinis"],
      },
      { label: "Farmasi", icon: Pill },
      { label: "Laboratorium", icon: FlaskConical },
      { label: "Radiologi", icon: ScanLine },
      { label: "Kasir", icon: CreditCard },
    ],
  },
  { title: "MANAJEMEN PERSETUJUAN", items: [{ label: "Pusat Persetujuan", icon: ShieldCheck }] },
  {
    title: "LOGISTIK & PENGADAAN",
    items: [
      { label: "Pembelian & Pengadaan", icon: ShoppingCart },
      { label: "Persediaan", icon: Package },
    ],
  },
  {
    title: "LAPORAN & INFORMASI KLINIK",
    items: [
      { label: "Laporan", icon: FileText },
      { label: "Informasi Klinik", icon: CircleHelp },
    ],
  },
  {
    title: "MASTER DATA",
    items: [
      { label: "Master Data Pasien", icon: Users },
      { label: "Master Radiologi", icon: ScanLine },
      { label: "Master Klinis", icon: Stethoscope },
      { label: "Master Tindakan", icon: Activity },
      { label: "Master Layanan", icon: CircleHelp },
      { label: "Master Laboratorium", icon: FlaskConical },
      { label: "Master Data Farmasi", icon: Pill },
      { label: "Organisasi", icon: Users },
      { label: "SDMK", icon: Users },
    ],
  },
  {
    title: "SISTEM",
    items: [
      { label: "Pengguna & Hak Akses", icon: ShieldCheck },
      { label: "Pengaturan", icon: Settings },
    ],
  },
  { title: "PENGEMBANGAN", items: [{ label: "Documentation Center", icon: FileText }] },
];

const days = [
  { label: "Min, 29", height: 5 },
  { label: "Sen, 30", height: 7 },
  { label: "Sel, 1", height: 6 },
  { label: "Rab, 2", height: 8 },
  { label: "Kam, 3", height: 6 },
  { label: "Jum, 4", height: 7 },
  { label: "Sab, 5", height: 6 },
];

export function InteractiveDashboardPreview({
  onToggleExpand,
  isExpanded = false,
}: {
  onToggleExpand: () => void;
  isExpanded?: boolean;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [collapsed, setCollapsed] = useState(false);
  const [expanded, setExpanded] = useState<string[]>(["Pelayanan Klinis"]);
  const [active, setActive] = useState("Dasbor");
  const [dark, setDark] = useState(false);
  const [dropdown, setDropdown] = useState<"profile" | "notifications" | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect;
      if (width) setScale(width / APP_WIDTH);
    });
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDropdown(null);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);

  const toggleGroup = (label: string) => {
    setExpanded((current) =>
      current.includes(label) ? current.filter((item) => item !== label) : [...current, label],
    );
  };

  const refresh = () => {
    if (refreshing) return;
    setRefreshing(true);
    window.setTimeout(() => setRefreshing(false), 800);
  };

  const statCards = [
    { title: "Kunjungan tercatat", value: "0", note: "Antrean klinik hari ini · WIB", icon: Users, tint: "blue" },
    { title: "Antrean poli", value: "0", note: "Belum mulai dilayani", icon: Clock3, tint: "amber" },
    { title: "Sedang dilayani", value: "0", note: "Di seluruh poli", icon: HeartPulse, tint: "mint" },
    { title: "Selesai di poli", value: "0", note: "Diselesaikan hari ini · WIB", icon: Check, tint: "mint" },
    { title: "Pembayaran pasien", value: "Rp 0", note: "0 transaksi lunas tercatat hari ini", icon: CreditCard, tint: "mint" },
  ];

  return (
    <div
      className={`tm-dashboard-preview ${dark ? "tm-dark" : ""} ${isExpanded ? "tm-fullscreen" : ""}`}
      data-testid="taramedic-dashboard-preview"
      ref={hostRef}
      tabIndex={0}
      aria-label="Preview Dasbor interaktif TARAMEDIC"
    >
      <div
        className="tm-scale-stage"
        style={{ width: APP_WIDTH * scale, height: APP_HEIGHT * scale }}
        data-testid="dashboard-scaled-stage"
      >
        <div
          className="tm-app"
          style={{ transform: `scale(${scale})` }}
          data-testid="dashboard-app-viewport"
        >
          <aside className={`tm-sidebar ${collapsed ? "is-collapsed" : ""}`} data-testid="dashboard-sidebar">
            <div className="tm-brand">
              <img
                src={`/img/logo-main-horizontal.png`}
                alt="TARAMEDIC"
                data-testid="img-dashboard-taramedic-logo"
              />
            </div>
            <nav className="tm-nav-scroll" aria-label="Navigasi aplikasi TARAMEDIC">
              {groups.map((group) => (
                <section className="tm-nav-group" key={group.title} aria-label={group.title}>
                  {!collapsed && <div className="tm-group-title">{group.title}</div>}
                  {group.items.map((item) => {
                    const Icon = item.icon ?? Menu;
                    const isOpen = expanded.includes(item.label);
                    return (
                      <div key={item.label}>
                        <button
                          className={`tm-nav-item ${active === item.label ? "is-active" : ""}`}
                          data-testid={`nav-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                          title={collapsed ? item.label : undefined}
                          aria-label={item.label}
                          aria-expanded={item.children ? isOpen : undefined}
                          onClick={() => {
                            setActive(item.label);
                            if (item.children) toggleGroup(item.label);
                          }}
                          type="button"
                        >
                          <Icon aria-hidden="true" />
                          {!collapsed && <span>{item.label}</span>}
                          {!collapsed && item.children && (
                            <ChevronDown className={`tm-nav-chevron ${isOpen ? "open" : ""}`} aria-hidden="true" />
                          )}
                        </button>
                        {!collapsed && item.children && isOpen && (
                          <div className="tm-subnav" data-testid={`submenu-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                            {item.children.map((child) => (
                              <button
                                className={`tm-subnav-item ${active === child ? "is-current" : ""}`}
                                key={child}
                                onClick={() => setActive(child)}
                                type="button"
                                data-testid={`nav-sub-${child.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                              >
                                <span className="tm-subnav-dot" />
                                {child}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </section>
              ))}
            </nav>
            <button
              className="tm-logout"
              onClick={() => setActive("Keluar")}
              type="button"
              data-testid="button-dashboard-logout"
              title={collapsed ? "Keluar" : undefined}
            >
              <LogOut aria-hidden="true" /> {!collapsed && <span>Keluar</span>}
            </button>
          </aside>

          <div className="tm-main-shell">
            <header className="tm-topbar">
              <button
                className="tm-icon-btn tm-collapse-btn"
                aria-label={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"}
                title={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"}
                data-testid="button-toggle-dashboard-sidebar"
                onClick={() => setCollapsed((value) => !value)}
                type="button"
              >
                {collapsed ? <ChevronRight /> : <ChevronLeft />}
              </button>
              <span className="tm-page-crumb"><LayoutDashboard aria-hidden="true" /> Dasbor</span>
              <div className="tm-topbar-spacer" />
              <div className="tm-date"><CalendarDays aria-hidden="true" /><span>Sabtu, 5 Desember 2026</span></div>
              <span className="tm-topbar-divider" />
              <div className="tm-time"><Clock3 aria-hidden="true" /><span>13:04:33 WIB</span></div>
              <button
                className="tm-icon-btn"
                aria-label={dark ? "Gunakan tampilan terang" : "Gunakan tampilan gelap"}
                title={dark ? "Tampilan terang" : "Tampilan gelap"}
                data-testid="button-toggle-dashboard-theme"
                onClick={() => setDark((value) => !value)}
                type="button"
              >{dark ? <Sun /> : <Moon />}</button>
              <button
                className="tm-icon-btn"
                aria-label={isExpanded ? "Kecilkan preview" : "Perbesar preview"}
                title={isExpanded ? "Kecilkan preview" : "Perbesar preview"}
                data-testid="button-dashboard-fullscreen"
                onClick={onToggleExpand}
                type="button"
              >{isExpanded ? <X /> : <Maximize />}</button>
              <div className="tm-popover-anchor">
                <button
                  className="tm-icon-btn tm-bell-btn"
                  aria-label="Notifikasi"
                  aria-expanded={dropdown === "notifications"}
                  title="Notifikasi"
                  data-testid="button-dashboard-notifications"
                  onClick={() => setDropdown(dropdown === "notifications" ? null : "notifications")}
                  type="button"
                >
                  <Bell /><i />
                </button>
                {dropdown === "notifications" && (
                  <div className="tm-popover tm-notifications" role="dialog" aria-label="Notifikasi" data-testid="dropdown-dashboard-notifications">
                    <strong>Notifikasi</strong>
                    <p>Tidak ada notifikasi baru.</p>
                  </div>
                )}
              </div>
              <div className="tm-popover-anchor">
                <button
                  className="tm-profile"
                  aria-label="Menu profil Superadmin"
                  aria-expanded={dropdown === "profile"}
                  data-testid="button-dashboard-profile"
                  onClick={() => setDropdown(dropdown === "profile" ? null : "profile")}
                  type="button"
                >
                  <span className="tm-avatar">AK</span>
                  <span className="tm-profile-copy"><b>Superadmin · info@taramedic.id</b><small>Superadmin</small></span>
                  <ChevronDown aria-hidden="true" />
                </button>
                {dropdown === "profile" && (
                  <div className="tm-popover tm-profile-menu" role="menu" data-testid="dropdown-dashboard-profile">
                    <div className="tm-profile-menu-head"><span className="tm-avatar">AK</span><span><b>Superadmin</b><small>info@taramedic.id</small></span></div>
                    <button role="menuitem" onClick={() => { setActive("Profil"); setDropdown(null); }} type="button"><Users /> Profil akun</button>
                    <button role="menuitem" onClick={() => { setActive("Pengaturan"); setDropdown(null); }} type="button"><Settings /> Pengaturan</button>
                  </div>
                )}
              </div>
            </header>

            <main className="tm-dashboard-content">
              <div className="tm-page-heading">
                <div>
                  <h1 data-testid="text-dashboard-title">Dasbor</h1>
                  <p>Ringkasan lintas modul tanpa data identitas pasien.</p>
                </div>
                <div className="tm-update-area">
                  <div><b>Sabtu, 5 Desember 2026</b><span>Diperbarui 13:04 WIB</span></div>
                  <button
                    className={`tm-refresh ${refreshing ? "is-refreshing" : ""}`}
                    onClick={refresh}
                    type="button"
                    data-testid="button-dashboard-refresh"
                    aria-label="Perbarui ringkasan"
                  ><RefreshCw aria-hidden="true" /> {refreshing ? "Memperbarui..." : "Perbarui"}</button>
                </div>
              </div>

              <section className="tm-stat-grid" aria-label="Ringkasan statistik" data-testid="dashboard-statistics">
                {statCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <article className="tm-stat-card" key={card.title} data-testid={`card-stat-${card.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                      <div className="tm-stat-top"><span>{card.title}</span><span className={`tm-stat-icon ${card.tint}`}><Icon aria-hidden="true" /></span></div>
                      <strong>{card.value}</strong>
                      <small>{card.note}</small>
                    </article>
                  );
                })}
              </section>

              <section className="tm-overview-grid" aria-label="Grafik kunjungan dan antrean">
                <article className="tm-panel tm-chart-panel" data-testid="panel-dashboard-visits-chart">
                  <header className="tm-panel-header">
                    <div><h2>Kunjungan Tercatat</h2><p>Per hari selama tujuh hari terakhir, berdasarkan tanggal operasional antrean.</p></div>
                    <span>7 Hari</span>
                  </header>
                  <div className="tm-chart">
                    <div className="tm-chart-grid" aria-hidden="true"><i /><i /><i /><i /></div>
                    <div className="tm-chart-columns">
                      {days.map((day, index) => (
                        <div
                          className="tm-chart-day"
                          key={day.label}
                          tabIndex={0}
                          aria-label={`${day.label}: 0 kunjungan`}
                          data-testid={`chart-day-${index + 1}`}
                          onFocus={() => setHoveredDay(index)}
                          onBlur={() => setHoveredDay(null)}
                          onMouseEnter={() => setHoveredDay(index)}
                          onMouseLeave={() => setHoveredDay(null)}
                        >
                          {hoveredDay === index && <div className="tm-chart-tooltip" role="tooltip"><b>{day.label}</b><span>0 kunjungan</span></div>}
                          <span className="tm-chart-bar" style={{ height: `${day.height}px` }} />
                          <small>{day.label}</small>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
                <article className="tm-panel tm-queue-panel" data-testid="panel-dashboard-queue">
                  <header className="tm-panel-header">
                    <div><h2>Antrean Hari Ini</h2><p>Tahap pendaftaran dan poli dihitung terpisah.</p></div>
                  </header>
                  <div className="tm-queue-rows">
                    {["Aktif di pendaftaran", "Menunggu di poli", "Sedang dilayani di poli"].map((label) => (
                      <div key={label} data-testid={`status-queue-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}><span>{label}</span><b>0</b></div>
                    ))}
                  </div>
                  <button className="tm-text-link" onClick={() => setActive("Antrean Publik")} type="button" data-testid="button-open-queue-preview">Buka Antrean <span aria-hidden="true">→</span></button>
                </article>
              </section>

              <section className="tm-cross-module" aria-label="Panduan lintas modul" data-testid="section-cross-module">
                <div className="tm-section-heading"><h2>Pantauan Lintas Modul</h2><p>Buka modul terkait untuk melihat rincian dan menindaklanjuti.</p></div>
                <div className="tm-module-grid">
                  <article className="tm-module-card" data-testid="card-cross-module-handoff">
                    <h3><Stethoscope aria-hidden="true" /> Handoff dokter</h3>
                    <div className="tm-module-stats"><span>Menunggu</span><b>0</b><span>Sedang ditangani</span><b>0</b></div>
                    <button onClick={() => setActive("Pemeriksaan Dokter")} type="button" data-testid="button-open-handoff-preview">Buka EMR dokter <span aria-hidden="true">→</span></button>
                  </article>
                  <article className="tm-module-card" data-testid="card-cross-module-pharmacy">
                    <h3><Pill aria-hidden="true" /> Farmasi</h3>
                    <div className="tm-module-stats"><span>Dalam tahap telaah</span><b>0</b><span>Sedang disiapkan</span><b>0</b><span>Siap diserahkan</span><b>0</b><span>Diserahkan hari ini</span><b>0</b></div>
                    <button onClick={() => setActive("Farmasi")} type="button" data-testid="button-open-pharmacy-preview">Buka Farmasi <span aria-hidden="true">→</span></button>
                  </article>
                  <article className="tm-module-card" data-testid="card-cross-module-cashier">
                    <h3><CreditCard aria-hidden="true" /> Kasir</h3>
                    <div className="tm-module-stats"><span>Antrean aktif</span><b>0</b></div>
                    <button onClick={() => setActive("Kasir")} type="button" data-testid="button-open-cashier-preview">Buka Kasir <span aria-hidden="true">→</span></button>
                  </article>
                </div>
              </section>
              <p className="tm-footnote" data-testid="text-dashboard-payment-footnote">Pembayaran pasien hanya mencakup transaksi Kasir berstatus lunas pada hari ini. Klaim dan penyelesaian penjamin tidak termasuk.</p>
            </main>
          </div>
        </div>
      </div>
      <style>{`
        .tm-dashboard-preview {
          --tm-bg: #f3f6fc; --tm-surface: #fff; --tm-line: #e1e9f0; --tm-ink: #15354a;
          --tm-muted: #7c8d99; --tm-accent: #119db4; --tm-soft: #eef8fa;
          position: relative; width: 100%; height: 100%; min-height: 0;
          overflow-x: hidden; overflow-y: auto; scrollbar-width: thin;
          scrollbar-color: #c7d8df transparent;
          background: #f3f6fc; color: var(--tm-ink); font-family: "Segoe UI", Arial, sans-serif;
          font-size: 14px; line-height: 1.35; isolation: isolate;
        }
        .tm-dashboard-preview:fullscreen { width: 100vw; height: 100vh; }
        .tm-dashboard-preview::-webkit-scrollbar { width: 6px; }
        .tm-dashboard-preview::-webkit-scrollbar-thumb { border-radius: 6px; background: #c7d8df; }
        .tm-dashboard-preview::-webkit-scrollbar-track { background: transparent; }
        .tm-dashboard-preview * { box-sizing: border-box; }
        .tm-dashboard-preview.tm-dark { --tm-bg: #17242d; --tm-surface: #20323d; --tm-line: #344b58; --tm-ink: #e5eff2; --tm-muted: #a1b3ba; --tm-accent: #54c1cc; --tm-soft: #26414a; background: var(--tm-bg); }
        .tm-dashboard-preview.tm-fullscreen { background: var(--tm-bg); }
        .tm-scale-stage { position: relative; margin: 0 auto; }
        .tm-app { position: absolute; top: 0; left: 0; width: ${APP_WIDTH}px; height: ${APP_HEIGHT}px; transform-origin: top left; display: flex; overflow: hidden; background: var(--tm-bg); }
        .tm-sidebar { width: 278px; flex: 0 0 278px; display: flex; flex-direction: column; background: var(--tm-surface); border-right: 1px solid var(--tm-line); transition: width .18s ease, flex-basis .18s ease; overflow: hidden; }
        .tm-sidebar.is-collapsed { width: 62px; flex-basis: 62px; }
        .tm-brand { height: 58px; min-height: 58px; display: flex; align-items: center; justify-content: center; border-bottom: 1px solid #edf1f4; padding: 0 15px; }
        .tm-brand img { width: 174px; max-height: 38px; object-fit: contain; }
        .tm-sidebar.is-collapsed .tm-brand img { width: 34px; height: 34px; object-fit: cover; object-position: left center; }
        .tm-nav-scroll { flex: 1; overflow-y: auto; scrollbar-width: thin; scrollbar-color: #dbe4e9 transparent; padding: 8px 8px 6px; }
        .tm-nav-group { margin-bottom: 9px; }
        .tm-group-title { color: #8d9ba4; font-size: 10px; font-weight: 700; letter-spacing: .09em; padding: 9px 6px 5px; white-space: nowrap; }
        .tm-nav-item { width: 100%; height: 35px; display: flex; align-items: center; gap: 10px; border: 0; border-radius: 7px; padding: 0 9px; background: transparent; color: var(--tm-ink); font: inherit; font-size: 13px; text-align: left; white-space: nowrap; cursor: pointer; }
        .tm-nav-item > svg { width: 15px; height: 15px; color: #8998a1; stroke-width: 1.7; flex: 0 0 auto; }
        .tm-nav-item:hover, .tm-subnav-item:hover { background: color-mix(in srgb, var(--tm-soft), transparent 35%); }
        .tm-nav-item.is-active { background: #e7f6f8; color: #168da2; font-weight: 600; }
        .tm-dark .tm-nav-item.is-active { background: #294c55; color: #88d7df; }
        .tm-nav-item.is-active > svg { color: #119db4; }
        .tm-nav-chevron { margin-left: auto; width: 13px !important; height: 13px !important; transition: transform .15s; }
        .tm-nav-chevron.open { transform: rotate(180deg); }
        .tm-subnav { position: relative; margin: 0 0 2px 19px; padding: 1px 0 1px 15px; border-left: 1px solid #e5ebee; }
        .tm-subnav-item { width: 100%; height: 31px; display: flex; align-items: center; gap: 10px; border: 0; border-radius: 5px; padding: 0 7px; background: transparent; color: var(--tm-muted); font: inherit; font-size: 12px; text-align: left; white-space: nowrap; cursor: pointer; }
        .tm-subnav-item.is-current { color: var(--tm-accent); }
        .tm-subnav-dot { width: 6px; height: 6px; margin-left: -19px; border-radius: 50%; background: #a8b2b8; flex: 0 0 auto; }
        .tm-logout { height: 44px; flex: 0 0 44px; display: flex; align-items: center; gap: 10px; padding: 0 12px; border: 0; border-top: 1px solid var(--tm-line); background: var(--tm-surface); color: var(--tm-muted); text-align: left; font: inherit; cursor: pointer; }
        .tm-logout svg { width: 16px; height: 16px; }
        .tm-sidebar.is-collapsed .tm-nav-item, .tm-sidebar.is-collapsed .tm-logout { justify-content: center; padding: 0; }
        .tm-main-shell { min-width: 0; flex: 1; display: flex; flex-direction: column; }
        .tm-topbar { height: 58px; flex: 0 0 58px; display: flex; align-items: center; gap: 13px; padding: 0 22px; background: var(--tm-surface); border-bottom: 1px solid var(--tm-line); color: var(--tm-muted); }
        .tm-icon-btn { position: relative; width: 30px; height: 30px; padding: 0; border: 0; border-radius: 6px; display: inline-grid; place-items: center; background: transparent; color: #627681; cursor: pointer; }
        .tm-icon-btn:hover { background: var(--tm-soft); color: var(--tm-accent); }
        .tm-icon-btn svg { width: 16px; height: 16px; stroke-width: 1.7; }
        .tm-collapse-btn { border: 1px solid var(--tm-line); border-radius: 50%; width: 25px; height: 25px; }
        .tm-collapse-btn svg { width: 14px; height: 14px; }
        .tm-page-crumb { display: flex; align-items: center; gap: 8px; color: #657984; font-size: 13px; }
        .tm-page-crumb svg { width: 15px; height: 15px; }
        .tm-topbar-spacer { flex: 1; }
        .tm-date, .tm-time { display: flex; align-items: center; gap: 6px; white-space: nowrap; font-size: 12px; color: #788891; }
        .tm-date svg, .tm-time svg { width: 14px; height: 14px; }
        .tm-topbar-divider { height: 18px; border-left: 1px solid var(--tm-line); }
        .tm-bell-btn i { position: absolute; width: 5px; height: 5px; top: 5px; right: 6px; border-radius: 50%; background: #28a1b2; }
        .tm-profile { display: flex; align-items: center; gap: 9px; padding: 0; border: 0; background: none; color: var(--tm-ink); cursor: pointer; text-align: left; }
        .tm-avatar { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; color: #fff; background: #119db4; font-weight: 600; font-size: 12px; flex: 0 0 auto; }
        .tm-profile-copy { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
        .tm-profile-copy b { font-size: 11px; font-weight: 600; white-space: nowrap; }
        .tm-profile-copy small { font-size: 10px; color: var(--tm-muted); }
        .tm-profile > svg { width: 12px; height: 12px; }
        .tm-popover-anchor { position: relative; }
        .tm-popover { position: absolute; z-index: 5; top: calc(100% + 10px); right: 0; width: 230px; padding: 15px; border: 1px solid var(--tm-line); border-radius: 8px; background: var(--tm-surface); box-shadow: 0 12px 30px #17384a22; color: var(--tm-ink); }
        .tm-popover strong { font-size: 13px; }
        .tm-popover p { margin: 12px 0 1px; color: var(--tm-muted); font-size: 12px; }
        .tm-profile-menu { width: 245px; padding: 8px; }
        .tm-profile-menu-head { display: flex; align-items: center; gap: 10px; padding: 8px 7px 12px; border-bottom: 1px solid var(--tm-line); }
        .tm-profile-menu-head span:last-child { display: flex; flex-direction: column; gap: 2px; }
        .tm-profile-menu-head b { font-size: 12px; }
        .tm-profile-menu-head small { color: var(--tm-muted); font-size: 10px; }
        .tm-profile-menu > button { display: flex; align-items: center; gap: 9px; width: 100%; height: 35px; border: 0; border-radius: 5px; padding: 0 8px; background: transparent; color: var(--tm-ink); text-align: left; font: inherit; font-size: 12px; cursor: pointer; }
        .tm-profile-menu > button:hover { background: var(--tm-soft); }
        .tm-profile-menu > button svg { width: 15px; height: 15px; }
        .tm-dashboard-content { flex: 1; overflow: auto; padding: 24px 24px 30px; scrollbar-width: thin; scrollbar-color: #dbe4e9 transparent; }
        .tm-page-heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; margin-bottom: 19px; }
        .tm-page-heading h1 { margin: 0; color: var(--tm-ink); font-size: 24px; line-height: 1.2; letter-spacing: -.035em; font-weight: 700; }
        .tm-page-heading p { margin: 5px 0 0; color: var(--tm-muted); font-size: 12px; }
        .tm-update-area { display: flex; align-items: center; gap: 14px; }
        .tm-update-area > div { display: flex; flex-direction: column; gap: 3px; text-align: right; }
        .tm-update-area b { color: var(--tm-ink); font-size: 12px; font-weight: 600; }
        .tm-update-area span { color: var(--tm-muted); font-size: 10px; }
        .tm-refresh { display: flex; align-items: center; justify-content: center; gap: 7px; min-width: 98px; height: 34px; padding: 0 10px; border: 1px solid var(--tm-line); border-radius: 5px; background: var(--tm-surface); color: var(--tm-ink); font: inherit; font-size: 11px; font-weight: 600; cursor: pointer; }
        .tm-refresh:hover { border-color: #9ed6dc; color: #118ca0; }
        .tm-refresh svg { width: 13px; height: 13px; }
        .tm-refresh.is-refreshing svg { animation: tm-spin .7s linear infinite; }
        @keyframes tm-spin { to { transform: rotate(360deg); } }
        .tm-stat-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }
        .tm-stat-card { min-width: 0; height: 128px; position: relative; overflow: hidden; padding: 14px 15px; border: 1px solid var(--tm-line); border-radius: 7px; background: var(--tm-surface); }
        .tm-stat-card::after { content: ""; position: absolute; width: 68px; height: 68px; right: -23px; bottom: -43px; border-radius: 50%; background: #eef5f7; }
        .tm-dark .tm-stat-card::after { background: #293e47; }
        .tm-stat-top { display: flex; justify-content: space-between; align-items: center; gap: 5px; color: #627782; font-size: 12px; font-weight: 600; white-space: nowrap; }
        .tm-stat-icon { width: 26px; height: 26px; display: grid; place-items: center; border-radius: 6px; }
        .tm-stat-icon svg { width: 14px; height: 14px; }
        .tm-stat-icon.blue { background: #e9f4f7; color: #2389a5; }
        .tm-stat-icon.amber { background: #fff4dc; color: #b8914b; }
        .tm-stat-icon.mint { background: #e3f4ef; color: #49a995; }
        .tm-stat-card > strong { display: block; margin-top: 10px; color: #153d54; font-size: 23px; line-height: 1.05; font-weight: 700; }
        .tm-dark .tm-stat-card > strong { color: var(--tm-ink); }
        .tm-stat-card > small { display: block; margin-top: 8px; overflow: hidden; color: var(--tm-muted); font-size: 10px; white-space: nowrap; text-overflow: ellipsis; }
        .tm-overview-grid { display: grid; grid-template-columns: minmax(0, 1.28fr) minmax(0, 1fr); gap: 14px; margin-top: 18px; }
        .tm-panel { min-width: 0; height: 270px; border: 1px solid var(--tm-line); border-radius: 7px; background: var(--tm-surface); overflow: hidden; }
        .tm-panel-header { height: 61px; display: flex; justify-content: space-between; align-items: flex-start; padding: 13px 15px 9px; border-bottom: 1px solid #edf1f4; }
        .tm-dark .tm-panel-header { border-color: var(--tm-line); }
        .tm-panel-header h2 { margin: 0; color: var(--tm-ink); font-size: 13px; font-weight: 700; }
        .tm-panel-header p { margin: 4px 0 0; color: var(--tm-muted); font-size: 10px; }
        .tm-panel-header > span { color: #6f8089; font-size: 10px; }
        .tm-chart { position: relative; height: 208px; padding: 13px 17px 0; }
        .tm-chart-grid { position: absolute; top: 19px; right: 17px; bottom: 35px; left: 17px; display: flex; flex-direction: column; justify-content: space-between; pointer-events: none; }
        .tm-chart-grid i { border-top: 1px solid #f0f3f5; }
        .tm-dark .tm-chart-grid i { border-color: #2b404a; }
        .tm-chart-columns { position: relative; height: 100%; display: grid; grid-template-columns: repeat(7, 1fr); align-items: end; }
        .tm-chart-day { position: relative; z-index: 1; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 0; cursor: crosshair; }
        .tm-chart-bar { display: block; width: 42px; max-width: 70%; border-radius: 5px 5px 0 0; background: #57c0b2; }
        .tm-chart-day small { height: 24px; display: flex; align-items: center; color: #87959c; font-size: 10px; white-space: nowrap; }
        .tm-chart-tooltip { position: absolute; z-index: 3; left: 50%; bottom: 35px; transform: translateX(-50%); display: flex; flex-direction: column; gap: 3px; min-width: 95px; padding: 7px 9px; border: 1px solid var(--tm-line); border-radius: 5px; background: var(--tm-surface); box-shadow: 0 4px 12px #193b4d1c; color: var(--tm-ink); font-size: 10px; text-align: center; pointer-events: none; }
        .tm-chart-tooltip span { color: var(--tm-muted); }
        .tm-queue-rows { padding: 10px 15px 5px; }
        .tm-queue-rows > div { height: 31px; display: flex; justify-content: space-between; align-items: center; color: var(--tm-muted); font-size: 11px; }
        .tm-queue-rows b, .tm-module-stats b { color: var(--tm-ink); font-size: 12px; font-weight: 600; }
        .tm-text-link { margin: 0; padding: 10px 15px; border: 0; border-top: 1px solid #edf1f4; width: 100%; background: transparent; color: #19839b; text-align: left; font: inherit; font-size: 11px; font-weight: 600; cursor: pointer; }
        .tm-dark .tm-text-link { border-color: var(--tm-line); }
        .tm-text-link:hover, .tm-module-card > button:hover { color: #0f6072; background: var(--tm-soft); }
        .tm-cross-module { margin-top: 21px; }
        .tm-section-heading h2 { margin: 0; color: var(--tm-ink); font-size: 14px; font-weight: 700; }
        .tm-section-heading p { margin: 4px 0 12px; color: var(--tm-muted); font-size: 10px; }
        .tm-module-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 13px; }
        .tm-module-card { height: 220px; min-width: 0; display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--tm-line); border-radius: 7px; background: var(--tm-surface); }
        .tm-module-card h3 { height: 41px; flex: 0 0 41px; display: flex; align-items: center; gap: 8px; margin: 0; padding: 0 14px; color: var(--tm-ink); font-size: 13px; font-weight: 700; }
        .tm-module-card h3 svg { width: 15px; height: 15px; color: #398b9a; }
        .tm-module-stats { flex: 1; display: grid; grid-template-columns: 1fr auto; align-content: start; gap: 9px 10px; padding: 11px 14px; color: var(--tm-muted); font-size: 11px; }
        .tm-module-card > button { height: 43px; flex: 0 0 43px; padding: 0 14px; border: 0; border-top: 1px solid #edf1f4; background: transparent; color: #18869d; text-align: left; font: inherit; font-size: 11px; font-weight: 600; cursor: pointer; }
        .tm-dark .tm-module-card > button { border-color: var(--tm-line); }
        .tm-footnote { margin: 17px 0 0; color: #98a5ab; font-size: 10px; }
        .tm-dashboard-preview button:focus-visible { outline: 2px solid #19a7bd; outline-offset: 2px; }
        .tm-chart-day:focus-visible { outline: 2px solid #19a7bd; outline-offset: -2px; }
        .tm-dashboard-preview [title] { position: relative; }
        @media (prefers-reduced-motion: reduce) { .tm-dashboard-preview *, .tm-dashboard-preview *::before, .tm-dashboard-preview *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; } }
      `}</style>
    </div>
  );
}
