import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock3,
  Filter,
  Info,
  LayoutDashboard,
  ListOrdered,
  LogOut,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Stethoscope,
  Users,
  X,
  Maximize2,
  UserRound,
  CalendarCheck,
  CircleHelp,
  Pill,
  FlaskConical,
  ScanLine,
  CreditCard,
  Package,
  ShoppingCart,
  FileText,
  Building2,
  CheckCircle2,
  Moon,
  Sun,
} from "lucide-react";

const APP_WIDTH = 1440;
const APP_HEIGHT = 1440;

type Patient = {
  id: number;
  name: string;
  gender: "Perempuan" | "Laki-laki";
  age: number;
  coverage: "Umum" | "BPJS";
  lastVisit: string;
  status: "Aktif" | "Tidak Aktif";
};
type Ticket = { id: number; patient: string; number: string; state: "Menunggu" | "Hadir" | "Lewati" };

const initialPatients: Patient[] = [
  { id: 1, name: "Pasien disamarkan 01", gender: "Perempuan", age: 39, coverage: "Umum", lastVisit: "05 Nov 2026", status: "Aktif" },
  { id: 2, name: "Pasien disamarkan 02", gender: "Laki-laki", age: 38, coverage: "Umum", lastVisit: "03 Nov 2026", status: "Aktif" },
];

const navGroups = [
  { title: "PELAYANAN PASIEN", items: [
    { label: "Dasbor", icon: LayoutDashboard },
    { label: "Administrasi", icon: ClipboardList, children: ["Pendaftaran Rajal", "Penjadwalan Kunjungan", "Rujukan Pasien"] },
    { label: "Antrean Publik", icon: ListOrdered, children: ["Mesin Antrean", "Layar Antrean"] },
    { label: "Pelayanan Klinis", icon: Stethoscope, children: ["Poli Rawat Jalan", "Pemeriksaan Perawat", "Pemeriksaan Dokter", "Tindakan Klinis"] },
    { label: "Farmasi", icon: Pill }, { label: "Laboratorium", icon: FlaskConical },
    { label: "Radiologi", icon: ScanLine }, { label: "Kasir", icon: CreditCard },
  ] },
  { title: "MANAJEMEN PERSETUJUAN", items: [{ label: "Pusat Persetujuan", icon: ShieldCheck }] },
  { title: "LOGISTIK & PENGADAAN", items: [{ label: "Pembelian & Pengadaan", icon: ShoppingCart }, { label: "Persediaan", icon: Package }] },
  { title: "LAPORAN & INFORMASI KLINIK", items: [{ label: "Laporan", icon: FileText }, { label: "Informasi Klinik", icon: CircleHelp }] },
  { title: "MASTER DATA", items: [{ label: "Master Data Pasien", icon: Users }, { label: "Master Radiologi", icon: ScanLine }, { label: "Master Klinis", icon: Stethoscope }, { label: "Master Tindakan", icon: ClipboardList }, { label: "Master Layanan", icon: FileText }, { label: "Master Laboratorium", icon: FlaskConical }, { label: "Master Data Farmasi", icon: Pill }, { label: "Organisasi", icon: Building2 }, { label: "SDMK", icon: Users }] },
  { title: "SISTEM", items: [{ label: "Pengguna & Hak Akses", icon: ShieldCheck }, { label: "Pengaturan", icon: Settings }] },
  { title: "PENGEMBANGAN", items: [{ label: "Documentation Center", icon: FileText }] },
];

export function InteractiveOutpatientRegistrationPreview({
  onToggleExpand,
  isExpanded = false,
}: {
  onToggleExpand: () => void;
  isExpanded?: boolean;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [collapsed, setCollapsed] = useState(false);
  const [adminOpen, setAdminOpen] = useState(true);
  const [queueOpen, setQueueOpen] = useState(false);
  const [clinicalOpen, setClinicalOpen] = useState(true);
  const [activeSubmenu, setActiveSubmenu] = useState("Pendaftaran Rajal");
  const [tab, setTab] = useState<"patients" | "monitoring">("patients");
  const [location, setLocation] = useState("LOKET 01");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua status");
  const [genderFilter, setGenderFilter] = useState("Semua gender");
  const [ageFilter, setAgeFilter] = useState("Semua usia");
  const [sort, setSort] = useState("Terbaru");
  const [monitorSearch, setMonitorSearch] = useState("");
  const [monitorStatus, setMonitorStatus] = useState("Semua status");
  const [queueTab, setQueueTab] = useState<"waiting" | "skipped">("waiting");
  const [dark, setDark] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [pageSize, setPageSize] = useState("10");
  const patients = initialPatients;
  const tickets: Ticket[] = [];
  const [menuFor, setMenuFor] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  const [newPatientOpen, setNewPatientOpen] = useState(false);
  const [dateFrom, setDateFrom] = useState("2026-12-05");
  const [dateTo, setDateTo] = useState("2026-12-05");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width) setScale(entry.contentRect.width / APP_WIDTH);
    });
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 3200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const visiblePatients = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("id");
    return patients
      .filter((patient) => !query || patient.name.toLocaleLowerCase("id").includes(query))
      .filter((patient) => statusFilter === "Semua status" || patient.status === statusFilter)
      .filter((patient) => genderFilter === "Semua gender" || patient.gender === genderFilter)
      .filter((patient) => ageFilter === "Semua usia" || (ageFilter === "Dewasa" ? patient.age >= 18 : patient.age < 18))
      .sort((a, b) => sort === "Nama A–Z" ? a.name.localeCompare(b.name) : b.id - a.id);
  }, [patients, search, statusFilter, genderFilter, ageFilter, sort]);
  const shownTickets = tickets.filter((ticket) => queueTab === "waiting" ? ticket.state === "Menunggu" : ticket.state === "Lewati");
  const monitoringDateInRange = dateFrom <= "2026-12-05" && dateTo >= "2026-12-05";
  const monitoringMatches = tickets.filter((ticket) => monitoringDateInRange)
    .filter((ticket) => !monitorSearch || ticket.patient.toLowerCase().includes(monitorSearch.toLowerCase()))
    .filter((ticket) => monitorStatus === "Semua status" || ticket.state === monitorStatus);

  return (
    <div className={`tor-preview ${dark ? "tor-dark" : ""}`} ref={hostRef} data-testid="outpatient-registration-preview" aria-label="Preview interaktif Pendaftaran Rawat Jalan" role="region" tabIndex={0}>
      <div className="tor-stage" style={{ width: APP_WIDTH * scale, height: APP_HEIGHT * scale }} data-testid="outpatient-preview-scaled-stage">
        <div className="tor-app" style={{ transform: `scale(${scale})` }}>
          <aside className={`tor-sidebar ${collapsed ? "is-collapsed" : ""}`} data-testid="outpatient-sidebar">
            <div className="tor-brand"><img src={`/img/logo-main-horizontal.png`} alt="TARAMEDIC" /></div>
            <nav className="tor-nav" aria-label="Navigasi aplikasi">
              {navGroups.map((group) => <section className="tor-nav-group" key={group.title} aria-label={group.title}>
                {!collapsed && <div className="tor-group-title">{group.title}</div>}
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isAdmin = item.label === "Administrasi";
                  const isQueue = item.label === "Antrean Publik";
                  const isClinical = item.label === "Pelayanan Klinis";
                  const open = isAdmin ? adminOpen : isQueue ? queueOpen : isClinical ? clinicalOpen : false;
                  return <div key={item.label}>
                    <button className={`tor-nav-item ${isAdmin ? "is-active" : ""}`} type="button" title={collapsed ? item.label : undefined}
                      data-testid={`nav-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} aria-expanded={item.children ? open : undefined}
                      onClick={() => { if (isAdmin) setAdminOpen((value) => !value); else if (isQueue) setQueueOpen((value) => !value); else if (isClinical) setClinicalOpen((value) => !value); else setNotice(`${item.label} tersedia sebagai konteks navigasi demo.`); }}>
                      <Icon aria-hidden="true" /><span className="tor-nav-label">{!collapsed && item.label}</span>
                      {!collapsed && item.children && <ChevronDown className={`tor-nav-chevron ${open ? "open" : ""}`} />}
                    </button>
                    {!collapsed && item.children && open && <div className="tor-subnav">
                      {item.children.map((child) => <button key={child} type="button" className={`tor-subnav-item ${activeSubmenu === child ? "is-current" : ""}`}
                        data-testid={`nav-sub-${child.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                        onClick={() => { if (child === "Pendaftaran Rajal" || child === "Penjadwalan Kunjungan" || child === "Rujukan Pasien" || child === "Poli Rawat Jalan" || child === "Pemeriksaan Perawat" || child === "Pemeriksaan Dokter" || child === "Tindakan Klinis") setActiveSubmenu(child); else setNotice(`${child} tersedia sebagai submenu referensi; halaman tidak berpindah dalam demo ini.`); }}>
                        <i />{child}
                      </button>)}
                    </div>}
                  </div>;
                })}
              </section>)}
            </nav>
            <button className="tor-logout" type="button" data-testid="button-outpatient-logout" onClick={() => setNotice("Keluar dinonaktifkan dalam pratinjau.")}><LogOut />{!collapsed && "Keluar"}</button>
          </aside>
          <div className="tor-main">
            <header className="tor-topbar">
              <button type="button" className="tor-collapse" aria-label={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"} data-testid="button-toggle-outpatient-sidebar" onClick={() => setCollapsed((value) => !value)}>{collapsed ? <ChevronRight /> : <ChevronLeft />}</button>
              <div className="tor-crumb"><ClipboardList /> <span>Administrasi</span><ChevronRight /><b>Pendaftaran Rajal</b></div>
              <div className="tor-topbar-space" />
              <span className="tor-date"><CalendarDays /> Sabtu, 5 Desember 2026</span><span className="tor-divider" /><span className="tor-time"><Clock3 /> 19:21:07 WIB</span>
              <button className="tor-icon-btn" type="button" aria-label={dark ? "Gunakan tampilan terang" : "Gunakan tampilan gelap"} title={dark ? "Tampilan terang" : "Tampilan gelap"} aria-pressed={dark} data-testid="button-toggle-outpatient-theme" onClick={() => setDark((value) => !value)}>{dark ? <Sun /> : <Moon />}</button>
              <button className="tor-icon-btn" type="button" aria-label={isExpanded ? "Kecilkan preview" : "Perbesar preview"} title={isExpanded ? "Kecilkan preview" : "Perbesar preview"} data-testid="button-outpatient-expand" onClick={onToggleExpand}>{isExpanded ? <X /> : <Maximize2 />}</button>
              <button className="tor-icon-btn" type="button" aria-label="Notifikasi" data-testid="button-outpatient-notifications" onClick={() => setNotice("Tidak ada notifikasi baru.")}><Bell /></button>
              <div className="tor-profile-wrap">
                <button className="tor-profile-button" type="button" aria-label="Buka menu profil demo" aria-expanded={profileOpen} data-testid="button-outpatient-profile" onClick={() => setProfileOpen((value) => !value)}>
                  <span className="tor-avatar">AK</span><span className="tor-user"><b>Superadmin · info@taramedic.id</b><small>Superadmin</small></span><ChevronDown className="tor-user-down" />
                </button>
                {profileOpen && <div className="tor-profile-menu" role="menu" data-testid="menu-outpatient-profile">
                  <b>Akun demo</b><small>Menu profil hanya untuk pratinjau.</small>
                  <button type="button" role="menuitem" onClick={() => { setProfileOpen(false); setNotice("Profil akun tidak diubah dalam pratinjau."); }}>Profil akun</button>
                  <button type="button" role="menuitem" onClick={() => { setProfileOpen(false); setNotice("Pengaturan akun tidak diubah dalam pratinjau."); }}>Pengaturan</button>
                </div>}
              </div>
            </header>
            <main className="tor-content">
              <div className="tor-title-row">
                <div><h1 data-testid="text-outpatient-title">Pendaftaran Rajal</h1><p>Kelola pendaftaran pasien untuk kunjungan rawat jalan</p></div>
                <div className="tor-demo-note" role="status" data-testid="status-demo-notice"><Info /> Demo — data tidak disimpan</div>
              </div>
              <div className="tor-workspace">
                <aside className="tor-queue-card" aria-label="Antrean pendaftaran">
                  <div className="tor-ticket">
                    <div className="tor-ticket-top"><span>NOMOR ANTREAN · {location}</span><span className={`tor-ticket-badge ${tickets.length ? "has-ticket" : ""}`}>{tickets.length ? `${tickets.length} tiket demo` : "Belum dipanggil"}</span></div>
                    <strong>{tickets.length ? tickets[tickets.length - 1].number : "—"}</strong>
                    <small><Activity /> Pemanggil Antrean</small>
                  </div>
                  <label className="tor-field-label" htmlFor="tor-location">Loket Aktif</label>
                  <select id="tor-location" value={location} onChange={(event) => setLocation(event.target.value)} data-testid="select-active-location" aria-label="Loket aktif">
                    <option>LOKET 01</option><option>LOKET 02</option><option>LOKET 03</option>
                  </select>
                  <button className="tor-call-button" type="button" data-testid="button-call-next" onClick={() => setNotice("Pratinjau saja: antrean tidak dipanggil.")}><Activity /> Tidak Ada Antrean Menunggu</button>
                  <div className="tor-queue-actions">
                    <button type="button" data-testid="button-queue-hadir" onClick={() => setNotice("Pratinjau saja: status pasien tidak diubah.")}><Check /> Hadir</button>
                    <button type="button" data-testid="button-queue-skip" onClick={() => setNotice("Pratinjau saja: pasien tidak dipindahkan ke Lewati.")}><ChevronRight /> Lewati</button>
                  </div>
                  <div className="tor-queue-hint"><Info /> Panggilan mengikuti loket antrean di lokasi tetap berjalan.</div>
                  <div className="tor-queue-tabs" role="tablist" aria-label="Status antrean">
                    <button type="button" role="tab" aria-selected={queueTab === "waiting"} className={queueTab === "waiting" ? "selected" : ""} data-testid="tab-queue-waiting" onClick={() => setQueueTab("waiting")}>Menunggu ({tickets.filter((ticket) => ticket.state === "Menunggu").length})</button>
                    <button type="button" role="tab" aria-selected={queueTab === "skipped"} className={queueTab === "skipped" ? "selected" : ""} data-testid="tab-queue-skipped" onClick={() => setQueueTab("skipped")}>Lewati ({tickets.filter((ticket) => ticket.state === "Lewati").length})</button>
                  </div>
                  <div className="tor-ticket-list" data-testid="results-queue-list">
                    {shownTickets.length ? shownTickets.map((ticket) => <div className="tor-ticket-row" key={ticket.id} data-testid={`row-queue-ticket-${ticket.id}`}><b>{ticket.number}</b><span>{ticket.patient}</span><small>{ticket.state}</small></div>) : <p>Tidak ada antrean {queueTab === "waiting" ? "menunggu" : "terlewati"}.</p>}
                  </div>
                </aside>

                <section className="tor-data-panel" aria-label="Ruang kerja pendaftaran">
                  <header className="tor-panel-heading">
                    <span className={`tor-heading-icon ${tab === "monitoring" ? "violet" : ""}`}>{tab === "patients" ? <Users /> : <Activity />}</span>
                    <div><h2>{tab === "patients" ? "Data Pasien" : "Monitoring Pendaftaran & Kunjungan"}</h2><p>{tab === "patients" ? "Kelola identitas dan informasi pasien klinik." : "Pantau status dan perjalanan pelayanan pasien."}</p></div>
                    {tab === "patients" && <button type="button" className="tor-new-button" data-testid="button-new-patient" onClick={() => setNewPatientOpen(true)}><Plus /> Daftar Baru</button>}
                  </header>
                  <div className="tor-tabbar" role="tablist" aria-label="Tampilan pendaftaran">
                    <button type="button" role="tab" aria-selected={tab === "patients"} className={tab === "patients" ? "active" : ""} data-testid="tab-data-pasien" onClick={() => { setTab("patients"); setMenuFor(null); }}><Users /> Data Pasien</button>
                    <button type="button" role="tab" aria-selected={tab === "monitoring"} className={tab === "monitoring" ? "active" : ""} data-testid="tab-monitoring-pendaftaran" onClick={() => { setTab("monitoring"); setMenuFor(null); }}><Activity /> Monitoring Pendaftaran & Kunjungan</button>
                    <span className="tor-tab-spacer" />
                    <small><CheckCircle2 /> Transaksi baru tersedia setelah antrean <b>HADIR</b></small>
                  </div>
                  {tab === "patients" ? <>
                    <section className="tor-stats" aria-label="Ringkasan pasien">
                      {[
                        { title: "Total Pasien", value: patients.length, icon: Users, tone: "cyan" },
                        { title: "Pasien Aktif", value: patients.filter((patient) => patient.status === "Aktif").length, icon: Check, tone: "green" },
                        { title: "Pasien Baru", value: patients.length - 2, icon: UserRound, tone: "blue" },
                        { title: "Pasien Tidak Aktif", value: patients.filter((patient) => patient.status === "Tidak Aktif").length, icon: Clock3, tone: "slate" },
                      ].map((stat) => <article className="tor-stat" key={stat.title} data-testid={`card-patient-stat-${stat.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}><span className={`tor-stat-icon ${stat.tone}`}><stat.icon /></span><span><small>{stat.title}</small><b data-testid={`value-patient-stat-${stat.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>{stat.value}</b></span></article>)}
                    </section>
                    <div className="tor-filters">
                      <label className="tor-search"><Search /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari nama pasien" aria-label="Cari nama pasien" data-testid="input-patient-search" /></label>
                      <label className="tor-select-wrap"><Filter /><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter status pasien" data-testid="select-patient-status"><option>Semua status</option><option>Aktif</option><option>Tidak Aktif</option></select><ChevronDown /></label>
                      <label className="tor-select-wrap"><Users /><select value={genderFilter} onChange={(event) => setGenderFilter(event.target.value)} aria-label="Filter gender" data-testid="select-patient-gender"><option>Semua gender</option><option>Perempuan</option><option>Laki-laki</option></select><ChevronDown /></label>
                      <label className="tor-select-wrap"><Filter /><select value={ageFilter} onChange={(event) => setAgeFilter(event.target.value)} aria-label="Filter usia" data-testid="select-patient-age"><option>Semua usia</option><option>Dewasa</option><option>Anak</option></select><ChevronDown /></label>
                      <label className="tor-select-wrap tor-sort"><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Urutkan pasien" data-testid="select-patient-sort"><option>Terbaru</option><option>Nama A–Z</option></select><ChevronDown /></label>
                    </div>
                    <div className="tor-results-line" aria-live="polite"><span><i /> {visiblePatients.length} pasien ditemukan</span><small>Buka menu Aksi untuk melihat ringkasan pratinjau.</small></div>
                    <div className="tor-table-wrap">
                      <table className="tor-table">
                        <thead><tr><th>IDENTITAS PASIEN</th><th>JENIS KELAMIN / USIA</th><th>TELEPON</th><th>PENJAMIN</th><th>KUNJUNGAN TERAKHIR</th><th>STATUS</th><th>AKSI</th></tr></thead>
                        <tbody>{visiblePatients.map((patient) => <tr key={patient.id} data-testid={`row-patient-${patient.id}`}>
                          <td><div className="tor-person"><span><UserRound /></span><b>{patient.name}</b></div></td>
                          <td>{patient.gender}<small>{patient.age} th</small></td>
                          <td>—</td>
                          <td><span className="tor-coverage">{patient.coverage}</span></td>
                          <td><b className="tor-date-cell">{patient.lastVisit}</b><small>{patient.lastVisit === "Belum pernah" ? "Belum ada kunjungan" : "Riwayat tercatat"}</small></td>
                          <td><span className={`tor-status ${patient.status === "Aktif" ? "active" : "inactive"}`}><i />{patient.status}</span></td>
                          <td className="tor-action-cell"><div className="tor-action-wrap">
                            <button type="button" className="tor-action-button" aria-label={`Aksi untuk ${patient.name}`} aria-expanded={menuFor === patient.id} data-testid={`button-patient-actions-${patient.id}`} onClick={() => setMenuFor(menuFor === patient.id ? null : patient.id)}>Aksi <ChevronDown /></button>
                             {menuFor === patient.id && <div className="tor-row-menu" role="menu" data-testid={`menu-patient-actions-${patient.id}`}>
                               <button type="button" role="menuitem" data-testid={`button-view-patient-${patient.id}`} onClick={() => { setNotice(`Ringkasan pratinjau: ${patient.name}, ${patient.status}, penjamin ${patient.coverage}. Tidak ada data yang diubah.`); setMenuFor(null); }}><Info /> Lihat ringkasan</button>
                             </div>}
                          </div></td>
                        </tr>)}
                         {!visiblePatients.length && <tr><td colSpan={7}><div className="tor-empty-small"><Search /><b>Pasien tidak ditemukan</b><span>Ubah pencarian atau filter untuk melihat hasil.</span></div></td></tr>}</tbody>
                      </table>
                    </div>
                    <footer className="tor-table-footer"><span>{visiblePatients.length ? `Menampilkan 1–${visiblePatients.length} dari ${visiblePatients.length} data` : "Tidak ada data untuk ditampilkan"}</span><div><span>Baris</span><select value={pageSize} onChange={(event) => setPageSize(event.target.value)} aria-label="Jumlah baris" data-testid="select-patient-page-size"><option>10</option><option>25</option></select><button type="button" aria-label="Halaman sebelumnya" disabled data-testid="button-patient-prev-page"><ChevronLeft /></button><b>1 / 1</b><button type="button" aria-label="Halaman berikutnya" disabled data-testid="button-patient-next-page"><ChevronRight /></button></div></footer>
                  </> : <>
                    <section className="tor-monitor-stats" aria-label="Ringkasan monitoring">
                      {[
                        { title: "Semua Rekam", icon: ClipboardList, tone: "purple", value: tickets.length },
                        { title: "Belum Dibuat Kunjungan", icon: CalendarDays, tone: "slate", value: tickets.filter((ticket) => ticket.state === "Menunggu").length },
                        { title: "Menunggu", icon: Clock3, tone: "amber", value: tickets.filter((ticket) => ticket.state === "Menunggu").length },
                        { title: "Sedang Dilayani", icon: Activity, tone: "cyan", value: tickets.filter((ticket) => ticket.state === "Hadir").length },
                        { title: "Selesai", icon: Check, tone: "green", value: 0 },
                      ].map((stat) => <article className="tor-monitor-stat" key={stat.title} data-testid={`card-monitor-${stat.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}><span className={`tor-monitor-icon ${stat.tone}`}><stat.icon /></span><div><small>{stat.title}</small><b>{stat.value}</b></div></article>)}
                    </section>
                    <div className="tor-monitor-filters">
                      <label className="tor-search tor-monitor-search"><Search /><input value={monitorSearch} onChange={(event) => setMonitorSearch(event.target.value)} placeholder="Cari pasien, No. RM, kunjungan" aria-label="Cari rekam kunjungan" data-testid="input-monitor-search" /></label>
                      <label className="tor-date-filter"><CalendarDays /><span>Dari</span><input type="date" value={dateFrom} aria-label="Tanggal mulai" data-testid="input-monitor-date-from" onChange={(event) => setDateFrom(event.target.value)} /></label>
                      <label className="tor-date-filter"><span>Sampai</span><input type="date" value={dateTo} aria-label="Tanggal akhir" data-testid="input-monitor-date-to" onChange={(event) => setDateTo(event.target.value)} /></label>
                      <label className="tor-select-wrap tor-monitor-status"><Filter /><select value={monitorStatus} onChange={(event) => setMonitorStatus(event.target.value)} aria-label="Filter status monitoring" data-testid="select-monitor-status"><option>Semua status</option><option>Menunggu</option><option>Hadir</option><option>Lewati</option></select><ChevronDown /></label>
                    </div>
                    {monitoringMatches.length ? <div className="tor-monitor-results" data-testid="results-monitoring-list">
                      {monitoringMatches.map((ticket) => <article className="tor-monitor-row" key={ticket.id} data-testid={`row-monitoring-${ticket.id}`}><span className="tor-monitor-number">{ticket.number}</span><div><b>{ticket.patient}</b><small>Kunjungan rawat jalan · {location}</small></div><span className={`tor-status ${ticket.state === "Hadir" ? "active" : ticket.state === "Lewati" ? "inactive" : "waiting"}`}><i />{ticket.state}</span><span className="tor-monitor-date">05 Des 2026 · 19:21</span></article>)}
                    </div> : <div className="tor-empty" data-testid="status-monitoring-empty"><span className="tor-empty-icon"><Activity /></span><b>Tidak ada rekam pada filter ini</b><p>Ubah rentang tanggal, status, atau kata kunci untuk melihat transaksi.</p></div>}
                  </>}
                </section>
              </div>
              {notice && <div className="tor-toast" role="status" aria-live="polite" data-testid="status-outpatient-toast"><CheckCircle2 />{notice}<button type="button" aria-label="Tutup pemberitahuan" data-testid="button-dismiss-outpatient-toast" onClick={() => setNotice("")}><X /></button></div>}
            </main>
          </div>
          {newPatientOpen && <div className="tor-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setNewPatientOpen(false); }}>
            <section className="tor-modal" role="dialog" aria-modal="true" aria-labelledby="tor-modal-title" data-testid="dialog-new-patient">
              <header><span><UserRound /></span><button type="button" aria-label="Tutup pratinjau" data-testid="button-close-new-patient" onClick={() => setNewPatientOpen(false)}><X /></button></header>
              <h2 id="tor-modal-title">Pendaftaran Baru</h2><p>Formulir hanya ditampilkan sebagai pratinjau. Tidak ada pasien yang dibuat dan tidak ada data yang dikirim atau disimpan.</p>
              <div className="tor-modal-actions"><button type="button" className="tor-cancel" data-testid="button-cancel-new-patient" onClick={() => setNewPatientOpen(false)}>Tutup</button></div>
            </section>
          </div>}
        </div>
      </div>
      <style>{`
        .tor-preview{--bg:#f3f6fc;--surface:#fff;--line:#e3eaf0;--ink:#19394e;--muted:#82929d;--accent:#168eaa;position:relative;width:100%;height:100%;min-height:0;overflow-x:hidden;overflow-y:auto;background:#f3f6fc;color:var(--ink);font-family:"Segoe UI",system-ui,sans-serif;font-size:14px;line-height:1.35;isolation:isolate;scrollbar-width:thin;scrollbar-color:#c7d8df transparent}
        .tor-preview *{box-sizing:border-box}.tor-preview button,.tor-preview input,.tor-preview select{font:inherit}.tor-preview button{cursor:pointer}.tor-preview button:focus-visible,.tor-preview input:focus-visible,.tor-preview select:focus-visible{outline:3px solid #56bad0;outline-offset:2px}.tor-preview button:disabled{cursor:not-allowed;opacity:.45}.tor-stage{position:relative;margin:0 auto}.tor-app{position:absolute;left:0;top:0;width:${APP_WIDTH}px;height:${APP_HEIGHT}px;transform-origin:top left;display:flex;overflow:hidden;background:var(--bg)}
        .tor-sidebar{width:278px;flex:0 0 278px;display:flex;flex-direction:column;background:#fff;border-right:1px solid #e3eaf0;overflow:hidden;transition:width .18s ease,flex-basis .18s ease}.tor-sidebar.is-collapsed{width:62px;flex-basis:62px}.tor-brand{height:58px;min-height:58px;border-bottom:1px solid #edf1f4;display:flex;align-items:center;justify-content:center;gap:7px;padding:0 10px;color:#183a50}.tor-brand>span:last-child{display:flex;flex-direction:column;line-height:1}.tor-brand b{font-size:17px;letter-spacing:-.04em}.tor-brand small{font-size:5px;letter-spacing:.12em;color:#8496a1;margin-top:4px}.tor-mark{width:25px;height:25px;border-radius:7px;display:grid;place-items:center;background:#0e9db8;color:#fff}.tor-nav{flex:1;overflow-y:auto;padding:8px 8px 6px;scrollbar-width:thin}.tor-nav-group{margin-bottom:8px}.tor-group-title{color:#8c9aa4;font-size:10px;font-weight:700;letter-spacing:.09em;padding:9px 6px 5px;white-space:nowrap}.tor-nav-item{display:flex;align-items:center;gap:10px;width:100%;height:35px;border:0;border-radius:7px;padding:0 9px;background:transparent;color:#354c5d;font-size:13px;text-align:left;white-space:nowrap}.tor-nav-item>svg{width:15px;height:15px;color:#8998a1;stroke-width:1.7;flex:0 0 auto}.tor-nav-item:hover,.tor-subnav-item:hover{background:#f0f8fa}.tor-nav-item.is-active{background:#e7f6f8;color:#168da2;font-weight:600}.tor-nav-item.is-active>svg{color:#119db4}.tor-nav-label{overflow:hidden;text-overflow:ellipsis}.tor-nav-chevron{margin-left:auto;width:13px!important;height:13px!important;transition:transform .15s}.tor-nav-chevron.open{transform:rotate(180deg)}.tor-subnav{margin:0 0 2px 19px;padding:1px 0 1px 15px;border-left:1px solid #e5ebee}.tor-subnav-item{width:100%;height:31px;display:flex;align-items:center;gap:10px;border:0;border-radius:5px;padding:0 7px;background:transparent;color:#788992;font-size:12px;text-align:left;white-space:nowrap}.tor-subnav-item.is-current{color:#138da6;font-weight:600}.tor-subnav-item i{width:6px;height:6px;margin-left:-19px;border-radius:50%;background:#a8b2b8;flex:0 0 auto}.tor-subnav-item.is-current i{background:#1aa6b8;box-shadow:0 0 0 4px #d8f1f3}.tor-logout{height:44px;flex:0 0 44px;display:flex;align-items:center;gap:10px;padding:0 12px;border:0;border-top:1px solid var(--line);background:#fff;color:#788992;text-align:left}.tor-logout svg{width:16px;height:16px}.tor-sidebar.is-collapsed .tor-nav-item,.tor-sidebar.is-collapsed .tor-logout{justify-content:center;padding:0}
        .tor-main{min-width:0;flex:1;display:flex;flex-direction:column}.tor-topbar{height:58px;flex:0 0 58px;display:flex;align-items:center;gap:13px;padding:0 22px;background:#fff;border-bottom:1px solid var(--line);color:#7c8b95}.tor-collapse{width:25px;height:25px;padding:0;border:1px solid var(--line);border-radius:50%;display:grid;place-items:center;background:#fff;color:#6b7d88}.tor-collapse svg{width:14px;height:14px}.tor-crumb{display:flex;align-items:center;gap:7px;font-size:12px}.tor-crumb svg{width:13px;height:13px}.tor-crumb b{color:#465d6b;font-weight:600}.tor-topbar-space{flex:1}.tor-date,.tor-time{display:flex;align-items:center;gap:6px;white-space:nowrap;font-size:12px;color:#7d8c95}.tor-date svg,.tor-time svg{width:14px;height:14px}.tor-divider{height:18px;border-left:1px solid var(--line)}.tor-icon-btn{width:28px;height:28px;border:0;border-radius:50%;display:grid;place-items:center;background:transparent;color:#71848d}.tor-icon-btn:hover{background:#eef7f8}.tor-icon-btn svg{width:15px;height:15px}.tor-avatar{width:31px;height:31px;display:grid;place-items:center;border-radius:50%;background:#109db5;color:#fff;font-size:10px;font-weight:700}.tor-user{display:flex;flex-direction:column;gap:2px;white-space:nowrap}.tor-user b{font-size:10px;color:#284252}.tor-user small{font-size:9px;color:#8998a0}.tor-user-down{width:11px;height:11px}
        .tor-content{position:relative;flex:1;overflow:auto;padding:21px 24px 34px;scrollbar-width:thin;scrollbar-color:#dbe4e9 transparent}.tor-title-row{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:17px}.tor-title-row h1{margin:0;color:#173b53;font-size:24px;line-height:1.2;letter-spacing:-.035em;font-weight:700}.tor-title-row p{margin:5px 0 0;color:#80909a;font-size:12px}.tor-demo-note{display:flex;align-items:center;gap:6px;padding:7px 10px;border:1px solid #d2e8e8;border-radius:6px;background:#f4fbfa;color:#4f7e7d;font-size:11px;font-weight:600;white-space:nowrap}.tor-demo-note svg{width:13px;height:13px}.tor-workspace{display:grid;grid-template-columns:272px minmax(0,1fr);gap:16px;align-items:start}.tor-queue-card,.tor-data-panel{border:1px solid #e0e8ed;border-radius:7px;background:#fff;box-shadow:0 2px 7px #183c5010}.tor-queue-card{padding:14px 13px;min-height:514px}.tor-ticket{height:130px;border-radius:9px;padding:13px 15px;background:linear-gradient(130deg,#087d9d,#0878a4 56%,#096896);color:#fff;box-shadow:inset 0 1px 0 #ffffff30;position:relative;overflow:hidden}.tor-ticket:after{content:"";position:absolute;width:150px;height:150px;border:1px solid #ffffff20;border-radius:50%;right:-62px;bottom:-111px;box-shadow:0 0 0 16px #ffffff0a,0 0 0 32px #ffffff0a}.tor-ticket-top{display:flex;align-items:center;justify-content:space-between;gap:4px}.tor-ticket-top>span:first-child{font-size:9px;font-weight:700;letter-spacing:.1em}.tor-ticket-badge{padding:4px 7px;border-radius:15px;background:#f5ce61;color:#67521e;font-size:8px;font-weight:700;white-space:nowrap}.tor-ticket-badge.has-ticket{background:#d9f2e7;color:#226a53}.tor-ticket strong{display:block;margin:10px 0 3px;font-size:31px;line-height:1;font-weight:700;letter-spacing:.04em}.tor-ticket small{display:flex;align-items:center;gap:5px;font-size:10px;color:#d9f3f7}.tor-ticket small svg{width:11px;height:11px}.tor-field-label{display:block;margin:12px 0 5px;color:#60737e;font-size:11px;font-weight:600}.tor-queue-card select{width:100%;height:35px;padding:0 9px;border:1px solid #d8e2e8;border-radius:4px;background:#fff;color:#4a5e6b;font-size:11px}.tor-call-button{width:100%;height:35px;margin-top:8px;border:0;border-radius:5px;background:#7aa8e2;color:#fff;font-size:11px;font-weight:600}.tor-call-button:hover{background:#6498d9}.tor-call-button svg{width:12px;height:12px;vertical-align:middle;margin-right:5px}.tor-queue-actions{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:9px}.tor-queue-actions button{height:34px;border:1px solid #dce7e8;border-radius:5px;background:#fff;color:#778892;font-size:11px}.tor-queue-actions button:first-child{background:#79b7a9;border-color:#79b7a9;color:#fff;font-weight:600}.tor-queue-actions button:hover{filter:brightness(.97)}.tor-queue-actions svg{width:12px;height:12px;vertical-align:middle;margin-right:4px}.tor-queue-hint{display:flex;align-items:flex-start;gap:6px;margin-top:8px;padding:8px;border:1px solid #e5edf0;border-radius:5px;background:#f8fafb;color:#74848d;font-size:9px;line-height:1.5}.tor-queue-hint svg{width:12px;height:12px;flex:0 0 auto}.tor-queue-tabs{display:grid;grid-template-columns:1fr 1fr;margin-top:18px;border-bottom:1px solid #e6edf0}.tor-queue-tabs button{height:36px;border:0;border-bottom:2px solid transparent;background:transparent;color:#7c8c95;font-size:10px}.tor-queue-tabs button.selected{border-bottom-color:#28a5a9;background:#f4fbfb;color:#168e98;font-weight:700}.tor-ticket-list{max-height:174px;overflow:auto}.tor-ticket-list>p{padding:21px 5px;color:#8b989f;text-align:center;font-size:10px}.tor-ticket-row{display:grid;grid-template-columns:48px 1fr;gap:4px;padding:9px 3px;border-bottom:1px solid #eef2f4}.tor-ticket-row b{color:#158ca6;font-size:11px}.tor-ticket-row span{font-size:10px;color:#435b68}.tor-ticket-row small{grid-column:2;color:#87969d;font-size:9px}
        .tor-data-panel{min-width:0;overflow:visible}.tor-panel-heading{height:76px;display:flex;align-items:center;gap:13px;padding:0 17px;border-bottom:1px solid #e9eff2}.tor-heading-icon{width:36px;height:36px;display:grid;place-items:center;border-radius:7px;background:#e6f7f8;color:#27a2ad}.tor-heading-icon.violet{background:#f1edfb;color:#8272be}.tor-heading-icon svg{width:19px;height:19px}.tor-panel-heading h2{margin:0;color:#24758b;font-size:17px;line-height:1.2;font-weight:700}.tor-panel-heading:has(.violet) h2{color:#62558d}.tor-panel-heading p{margin:4px 0 0;color:#8998a0;font-size:10px}.tor-new-button{margin-left:auto;display:flex;align-items:center;gap:6px;padding:7px 10px;border:1px solid #d7e9e8;border-radius:5px;background:#fff;color:#5d8a7e;font-size:10px;font-weight:600}.tor-new-button:hover{background:#f0faf7;border-color:#abd5ca}.tor-new-button svg{width:13px;height:13px}.tor-tabbar{height:42px;display:flex;align-items:stretch;gap:5px;padding:0 14px;border-bottom:1px solid #e9eff2}.tor-tabbar>button{display:flex;align-items:center;gap:7px;padding:0 12px;border:0;border-bottom:2px solid transparent;background:transparent;color:#788b95;font-size:10px;white-space:nowrap}.tor-tabbar>button svg{width:13px;height:13px}.tor-tabbar>button.active{border-color:#0e9bb3;background:#eff9fa;color:#167f95;font-weight:700}.tor-tabbar>button:nth-child(2).active{background:#f5f1fd;border-color:#8877c2;color:#665b99}.tor-tab-spacer{flex:1}.tor-tabbar>small{display:flex;align-items:center;gap:4px;color:#89979d;font-size:8px;white-space:nowrap}.tor-tabbar>small svg{width:11px;height:11px;color:#67a9a1}.tor-tabbar>small b{color:#389d7d}
        .tor-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;padding:13px 14px 10px}.tor-stat{height:67px;display:flex;align-items:center;gap:10px;padding:9px 10px;border:1px solid #edf1f3;border-radius:6px;background:#fff}.tor-stat-icon{width:37px;height:37px;flex:0 0 37px;display:grid;place-items:center;border-radius:7px}.tor-stat-icon svg{width:17px;height:17px}.tor-stat-icon.cyan{background:#eaf8fa;color:#31a6b2}.tor-stat-icon.green{background:#eaf6f0;color:#65ab91}.tor-stat-icon.blue{background:#edf5fa;color:#5e9ab4}.tor-stat-icon.slate{background:#f1f3f5;color:#85939d}.tor-stat>span:last-child{display:flex;flex-direction:column;gap:3px}.tor-stat small{color:#89979f;font-size:9px;white-space:nowrap}.tor-stat b{font-size:17px;line-height:1;color:#1e3b4b}
        .tor-filters{display:grid;grid-template-columns:minmax(220px,1.6fr) repeat(3,minmax(125px,.56fr)) minmax(110px,.45fr);gap:7px;padding:1px 14px 10px}.tor-search,.tor-select-wrap{height:36px;min-width:0;display:flex;align-items:center;gap:7px;padding:0 9px;border:1px solid #e0e8ec;border-radius:5px;background:#fff;color:#83949c}.tor-search>svg,.tor-select-wrap>svg:first-child{width:14px;height:14px;flex:0 0 auto}.tor-search input{width:100%;min-width:0;border:0;outline:none!important;background:transparent;color:#314b5a;font-size:10px}.tor-search input::placeholder{color:#9aa6ac}.tor-select-wrap select{width:100%;min-width:0;appearance:none;border:0;outline:none!important;background:transparent;color:#6c7c85;font-size:10px;white-space:nowrap}.tor-select-wrap>svg:last-child{width:12px;height:12px;flex:0 0 auto}.tor-sort{justify-content:space-between;padding-left:12px}.tor-results-line{height:30px;display:flex;align-items:center;justify-content:space-between;padding:0 15px;color:#6c808a;font-size:10px}.tor-results-line>span{display:flex;align-items:center;gap:6px}.tor-results-line i{width:6px;height:6px;border-radius:50%;background:#4da78c}.tor-results-line small{font-size:9px;color:#99a4a9}
        .tor-table-wrap{overflow:visible;border-top:1px solid #e9eff2}.tor-table{width:100%;border-collapse:collapse;table-layout:fixed}.tor-table th{height:33px;padding:0 9px;background:#f6f9fa;color:#71858e;text-align:left;font-size:9px;letter-spacing:.025em;font-weight:700;white-space:nowrap}.tor-table td{height:62px;padding:7px 9px;border-top:1px solid #edf1f3;color:#5f747e;font-size:10px;vertical-align:middle}.tor-table th:nth-child(1){width:25%}.tor-table th:nth-child(2){width:17%}.tor-table th:nth-child(3){width:12%}.tor-table th:nth-child(4){width:18%}.tor-table th:nth-child(5){width:12%}.tor-table th:nth-child(6){width:16%;text-align:center}.tor-table td:nth-child(2) small,.tor-table td:nth-child(4) small{display:block;margin-top:3px;color:#91a0a6;font-size:9px}.tor-person{display:flex;align-items:center;gap:9px}.tor-person>span{width:35px;height:35px;flex:0 0 35px;display:grid;place-items:center;border:1px solid #d5edf0;border-radius:50%;background:#f0fafb;color:#4aa9b1}.tor-person svg{width:18px;height:18px}.tor-person b{color:#405867;font-size:10px}.tor-coverage{padding:3px 7px;border-radius:10px;background:#eff6f2;color:#688d7b;font-size:9px}.tor-date-cell{font-size:10px;color:#536a77;font-weight:600}.tor-status{display:inline-flex;align-items:center;gap:5px;padding:3px 7px;border-radius:11px;background:#eaf6f0;color:#31846b;font-size:9px;font-weight:600;white-space:nowrap}.tor-status i{width:5px;height:5px;border-radius:50%;background:#53a889}.tor-status.inactive{background:#f1f3f4;color:#78868d}.tor-status.inactive i{background:#98a4a9}.tor-status.waiting{background:#fff4df;color:#9b7437}.tor-status.waiting i{background:#d7a648}.tor-action-cell{text-align:center}.tor-action-wrap{position:relative;display:inline-block}.tor-action-button{height:28px;display:flex;align-items:center;gap:5px;padding:0 8px;border:1px solid #dce5e9;border-radius:4px;background:#fff;color:#435b67;font-size:10px;font-weight:600}.tor-action-button:hover{border-color:#99d1d8;color:#188da1}.tor-action-button svg{width:12px;height:12px}.tor-row-menu{position:absolute;z-index:6;top:calc(100% + 4px);right:0;width:170px;padding:4px;border:1px solid #dce6ea;border-radius:6px;background:#fff;box-shadow:0 10px 25px #18384c22;text-align:left}.tor-row-menu button{width:100%;height:33px;display:flex;align-items:center;gap:8px;padding:0 8px;border:0;border-radius:4px;background:#fff;color:#4d6470;text-align:left;font-size:10px}.tor-row-menu button:hover{background:#f0f8fa}.tor-row-menu svg{width:13px;height:13px;color:#238fa3}.tor-empty-small{height:140px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:5px;color:#8e9ba1}.tor-empty-small svg{width:20px;height:20px;color:#8bbfc2}.tor-empty-small b{font-size:11px;color:#566d79}.tor-empty-small span{font-size:9px}.tor-table-footer{height:46px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;color:#84939a;font-size:9px}.tor-table-footer>div{display:flex;align-items:center;gap:8px}.tor-table-footer select{height:23px;padding:0 5px;border:1px solid #e1e8eb;border-radius:4px;background:#fff;color:#617780;font-size:9px}.tor-table-footer button{width:23px;height:23px;display:grid;place-items:center;border:1px solid #e1e8eb;border-radius:4px;background:#fff;color:#829098}.tor-table-footer button svg{width:12px;height:12px}.tor-table-footer b{color:#627680;font-weight:600}
        .tor-monitor-stats{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;padding:13px 14px 10px}.tor-monitor-stat{height:67px;min-width:0;display:flex;align-items:center;gap:9px;padding:8px 9px;border:1px solid #edf1f3;border-radius:6px}.tor-monitor-icon{width:34px;height:34px;flex:0 0 34px;display:grid;place-items:center;border-radius:7px}.tor-monitor-icon svg{width:16px;height:16px}.tor-monitor-icon.purple{background:#f1edfb;color:#8878c2}.tor-monitor-icon.slate{background:#f0f3f5;color:#81939e}.tor-monitor-icon.amber{background:#fff5e2;color:#c49b4d}.tor-monitor-icon.cyan{background:#eaf8fa;color:#46a6b4}.tor-monitor-icon.green{background:#eaf6f0;color:#63ad94}.tor-monitor-stat>div{min-width:0;display:flex;flex-direction:column;gap:2px}.tor-monitor-stat small{font-size:9px;color:#89979e;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tor-monitor-stat b{font-size:16px;line-height:1.1;color:#243e4c}.tor-monitor-filters{display:grid;grid-template-columns:minmax(220px,1.35fr) minmax(180px,.9fr) minmax(180px,.9fr) minmax(150px,.75fr);gap:8px;padding:0 14px 10px}.tor-monitor-search{height:38px}.tor-date-filter{height:38px;min-width:0;display:flex;align-items:center;gap:6px;padding:0 8px;border:1px solid #e0e8ec;border-radius:5px;color:#7b8d96}.tor-date-filter svg{width:14px;height:14px;flex:0 0 auto}.tor-date-filter span{font-size:9px;white-space:nowrap}.tor-date-filter input{width:100%;min-width:0;border:0;background:transparent;color:#536a76;font-size:9px}.tor-date-filter input::-webkit-calendar-picker-indicator{width:11px;height:11px}.tor-monitor-status{height:38px}.tor-monitor-results{border-top:1px solid #e9eff2}.tor-monitor-row{min-height:61px;display:grid;grid-template-columns:68px minmax(150px,1fr) 100px 150px;align-items:center;gap:10px;padding:8px 16px;border-bottom:1px solid #edf1f3}.tor-monitor-number{color:#148ca4;font-size:12px;font-weight:700}.tor-monitor-row>div{display:flex;flex-direction:column;gap:3px}.tor-monitor-row>div b{font-size:11px;color:#435b67}.tor-monitor-row>div small,.tor-monitor-date{font-size:9px;color:#89979e}.tor-empty{height:178px;display:flex;align-items:center;justify-content:center;flex-direction:column;border-top:1px solid #eef2f4;text-align:center}.tor-empty-icon{width:42px;height:42px;margin-bottom:9px;display:grid;place-items:center;border-radius:10px;background:#f0f8f7;color:#70aaa2}.tor-empty-icon svg{width:19px;height:19px}.tor-empty b{color:#536976;font-size:11px}.tor-empty p{margin:5px 0 0;color:#99a4a9;font-size:9px}
        .tor-toast{position:fixed;right:24px;bottom:24px;z-index:10;max-width:360px;min-height:42px;display:flex;align-items:center;gap:9px;padding:8px 10px;border:1px solid #cfe4df;border-radius:7px;background:#fff;color:#456d64;box-shadow:0 8px 25px #203c4b20;font-size:11px}.tor-toast>svg{width:15px;height:15px;color:#4caa8b;flex:0 0 auto}.tor-toast button{width:24px;height:24px;margin-left:auto;border:0;border-radius:4px;background:transparent;color:#78908b}.tor-toast button svg{width:13px;height:13px}.tor-modal-backdrop{position:absolute;inset:0;z-index:12;display:grid;place-items:center;background:#102d4955}.tor-modal{width:430px;padding:21px;border:1px solid #dce7eb;border-radius:10px;background:#fff;box-shadow:0 22px 70px #15344935}.tor-modal>header{display:flex;align-items:center;justify-content:space-between}.tor-modal>header span{width:38px;height:38px;display:grid;place-items:center;border-radius:8px;background:#e9f7f8;color:#2797a7}.tor-modal>header span svg{width:19px;height:19px}.tor-modal>header button{width:28px;height:28px;display:grid;place-items:center;border:0;border-radius:5px;background:transparent;color:#81919a}.tor-modal>header button svg{width:15px;height:15px}.tor-modal h2{margin:14px 0 4px;color:#1d3e52;font-size:19px}.tor-modal>p{margin:0;color:#82919a;font-size:11px}.tor-demo-person{display:flex;align-items:center;gap:11px;margin-top:19px;padding:12px;border:1px solid #e4edef;border-radius:7px;background:#f8fbfb}.tor-demo-person>span{width:36px;height:36px;display:grid;place-items:center;border-radius:50%;background:#e8f6f6;color:#3999a2}.tor-demo-person svg{width:18px;height:18px}.tor-demo-person div{display:flex;flex-direction:column;gap:3px}.tor-demo-person b{color:#385563;font-size:11px}.tor-demo-person small{color:#91a0a6;font-size:9px}.tor-modal-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:20px}.tor-modal-actions button{height:34px;padding:0 12px;border-radius:5px;font-size:10px;font-weight:600}.tor-cancel{border:1px solid #dce6e9;background:#fff;color:#647983}.tor-confirm{display:flex;align-items:center;gap:6px;border:1px solid #148ea5;background:#148ea5;color:#fff}.tor-confirm:hover{background:#087f98}.tor-confirm svg{width:13px;height:13px}
        .tor-brand img{width:174px;height:37px;object-fit:contain}.tor-sidebar.is-collapsed .tor-brand img{width:34px;height:34px;object-fit:cover;object-position:left center}
        .tor-profile-wrap{position:relative;flex:0 0 auto}.tor-profile-button{display:flex;align-items:center;gap:8px;padding:0;border:0;background:transparent;color:inherit;text-align:left}.tor-profile-button:hover .tor-avatar{filter:brightness(.95)}.tor-profile-menu{position:absolute;right:0;top:calc(100% + 8px);z-index:20;width:218px;padding:11px;border:1px solid #dce6ea;border-radius:7px;background:#fff;box-shadow:0 10px 25px #18384c22;color:#4c6470}.tor-profile-menu>b,.tor-profile-menu>small{display:block}.tor-profile-menu>b{font-size:11px}.tor-profile-menu>small{margin:3px 0 8px;color:#8c9aa1;font-size:9px}.tor-profile-menu button{width:100%;height:31px;padding:0 7px;border:0;border-radius:4px;background:#fff;color:#4c6470;text-align:left;font-size:10px}.tor-profile-menu button:hover{background:#f0f8fa}
        .tor-preview.tor-dark{--bg:#12212b;--surface:#1c303b;--line:#35505c;--ink:#edf5f7;--muted:#adbec5;background:var(--bg);color:var(--ink)}
        .tor-dark .tor-app,.tor-dark .tor-content{background:var(--bg)}
        .tor-dark .tor-sidebar,.tor-dark .tor-topbar,.tor-dark .tor-logout,.tor-dark .tor-queue-card,.tor-dark .tor-data-panel,.tor-dark .tor-stat,.tor-dark .tor-monitor-stat,.tor-dark .tor-profile-menu,.tor-dark .tor-row-menu,.tor-dark .tor-modal,.tor-dark .tor-toast{background:var(--surface);border-color:var(--line);color:var(--ink)}
        .tor-dark .tor-nav-item,.tor-dark .tor-subnav-item,.tor-dark .tor-crumb,.tor-dark .tor-date,.tor-dark .tor-time,.tor-dark .tor-title-row h1,.tor-dark .tor-panel-heading h2,.tor-dark .tor-person b,.tor-dark .tor-table td,.tor-dark .tor-results-line,.tor-dark .tor-table-footer,.tor-dark .tor-monitor-stat b,.tor-dark .tor-monitor-row>div b,.tor-dark .tor-empty b,.tor-dark .tor-modal h2{color:var(--ink)}
        .tor-dark .tor-nav-item:hover,.tor-dark .tor-subnav-item:hover,.tor-dark .tor-icon-btn:hover,.tor-dark .tor-row-menu button:hover,.tor-dark .tor-profile-menu button:hover{background:#28424e}
        .tor-dark .tor-tabbar,.tor-dark .tor-table th{background:#172a34;color:#bdcbd0}.tor-dark .tor-search,.tor-dark .tor-select-wrap,.tor-dark .tor-date-filter,.tor-dark .tor-queue-card select,.tor-dark .tor-table-footer select,.tor-dark .tor-table-footer button,.tor-dark .tor-action-button,.tor-dark .tor-queue-actions button{background:#172a34;color:#d9e4e9;border-color:var(--line)}
        .tor-dark .tor-search input,.tor-dark .tor-select-wrap select,.tor-dark .tor-date-filter input,.tor-dark .tor-table-footer select,.tor-dark .tor-row-menu button,.tor-dark .tor-profile-menu button{color:#d9e4e9}.tor-dark .tor-modal>p,.tor-dark .tor-title-row p,.tor-dark .tor-panel-heading p,.tor-dark .tor-monitor-stat small,.tor-dark .tor-monitor-row>div small,.tor-dark .tor-monitor-date,.tor-dark .tor-date-cell,.tor-dark .tor-demo-note{color:#a9bbc2}
        .tor-dark .tor-table td,.tor-dark .tor-monitor-row,.tor-dark .tor-table-wrap,.tor-dark .tor-panel-heading,.tor-dark .tor-tabbar,.tor-dark .tor-table-footer{border-color:var(--line)}.tor-dark .tor-queue-hint,.tor-dark .tor-demo-person{background:#172a34;border-color:var(--line);color:#bdcbd0}.tor-dark .tor-profile-button{color:var(--ink)}
        .tor-table th:nth-child(1){width:22%}.tor-table th:nth-child(2){width:14%}.tor-table th:nth-child(3){width:10%}.tor-table th:nth-child(4){width:11%}.tor-table th:nth-child(5){width:17%}.tor-table th:nth-child(6){width:12%}.tor-table th:nth-child(7){width:14%;text-align:center}.tor-table td:nth-child(2) small,.tor-table td:nth-child(5) small{display:block;margin-top:3px;color:#91a0a6;font-size:9px}
        @media (prefers-reduced-motion:reduce){.tor-preview *{scroll-behavior:auto!important;transition:none!important}}
      `}</style>
    </div>
  );
}
