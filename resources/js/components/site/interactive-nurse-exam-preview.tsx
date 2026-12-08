import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import {
  Activity,
  Angry,
  Bell,
  Brain,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  Clock3,
  CreditCard,
  FileText,
  FlaskConical,
  Frown,
  HeartPulse,
  Info,
  Laugh,
  LayoutDashboard,
  ListOrdered,
  LogOut,
  Maximize2,
  Meh,
  Minimize2,
  Moon,
  Package,
  Pill,
  ScanLine,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Smile,
  Stethoscope,
  Sun,
  Users,
  UserRound,
  X,
} from "lucide-react";

const WIDTH = 1440;
const HEIGHT = 810;
const DEMO_NOTICE = "Mode Demonstrasi — Tidak ada data yang disimpan.";
const groups = [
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
const tabs = [
  { name: "Ringkasan", icon: ClipboardList },
  { name: "Pemeriksaan Awal", icon: HeartPulse },
  { name: "Risiko / Skrining", icon: ShieldCheck },
  { name: "CPPT", icon: FileText },
  { name: "Dokumen", icon: ClipboardList },
];
const painBands = [
  { label: "Tidak Nyeri", range: "0", tone: "mint", icon: Laugh },
  { label: "Nyeri Ringan", range: "1–3", tone: "green", icon: Smile },
  { label: "Nyeri Sedang", range: "4–6", tone: "amber", icon: Meh },
  { label: "Nyeri Berat", range: "7–9", tone: "orange", icon: Frown },
  { label: "Nyeri Sangat Berat", range: "10", tone: "rose", icon: Angry },
];
type BodyMarker = { id: number; side: "front" | "back"; x: number; y: number; kind: string };

export function InteractiveNurseExamPreview({
  onToggleExpand,
  isExpanded = false,
}: { onToggleExpand: () => void; isExpanded?: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [collapsed, setCollapsed] = useState(false);
  const [clinicalOpen, setClinicalOpen] = useState(true);
  const [tab, setTab] = useState("Pemeriksaan Awal");
  const [vitalsOpen, setVitalsOpen] = useState(true);
  const [complaintOpen, setComplaintOpen] = useState(true);
  const [consciousOpen, setConsciousOpen] = useState(true);
  const [historyOpen, setHistoryOpen] = useState(true);
  const [allergyOpen, setAllergyOpen] = useState(true);
  const [physicalOpen, setPhysicalOpen] = useState(true);
  const [bodyOpen, setBodyOpen] = useState(true);
  const [consciousness, setConsciousness] = useState("");
  const [pain, setPain] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const [allergy, setAllergy] = useState("");
  const [physicalExam, setPhysicalExam] = useState("");
  const [markerType, setMarkerType] = useState("Nyeri");
  const [markers, setMarkers] = useState<BodyMarker[]>([]);
  const [bodyNote, setBodyNote] = useState("");
  const [patientMenu, setPatientMenu] = useState(false);
  const [profileMenu, setProfileMenu] = useState(false);
  const [dark, setDark] = useState(false);
  const [notice, setNotice] = useState("");
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width && height) setScale(Math.min(width / WIDTH, height / HEIGHT));
    });
    resize.observe(host);
    return () => resize.disconnect();
  }, []);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 2600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const date = new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
  const time = new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(now);
  const toggleHistory = (label: string) => setHistory((current) => current.includes(label) ? current.filter((item) => item !== label) : [...current, label]);
  const bandIsSelected = (range: string) => {
    if (range === "0") return pain === 0;
    if (range === "1–3") return pain >= 1 && pain <= 3;
    if (range === "4–6") return pain >= 4 && pain <= 6;
    if (range === "7–9") return pain >= 7 && pain <= 9;
    return pain === 10;
  };
  const addMarker = (event: MouseEvent<HTMLDivElement>, side: "front" | "back") => {
    const rect = event.currentTarget.getBoundingClientRect();
    setMarkers((current) => [...current, { id: Date.now(), side, x: ((event.clientX - rect.left) / rect.width) * 100, y: ((event.clientY - rect.top) / rect.height) * 100, kind: markerType }]);
  };
  const labelId = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const panelHead = (icon: ReactNode, title: string, open: boolean, toggle: () => void, testId: string, subtitle?: string) => (
    <button className="nurse-panel-head" type="button" aria-expanded={open} onClick={toggle} data-testid={testId}>
      <span className="nurse-panel-icon">{icon}</span><span className="nurse-head-copy"><b>{title}</b>{subtitle && <small>{subtitle}</small>}</span>
      <ChevronDown className={`nurse-chevron ${open ? "is-open" : ""}`} />
    </button>
  );
  const field = (title: string, unit: string, placeholder = "", testId = "") => (
    <label className="nurse-field"><span>{title}</span><div className="nurse-input-wrap"><input aria-label={title} placeholder={placeholder} data-testid={testId || `input-${labelId(title)}`} /><i>{unit}</i></div></label>
  );

  return (
    <div className={`nurse-preview${dark ? " nurse-dark" : ""}`} ref={hostRef} data-testid="nurse-exam-preview" role="region" aria-label="Pratinjau interaktif Pemeriksaan Perawat">
      <div className="nurse-stage" style={{ width: WIDTH * scale, height: HEIGHT * scale }}>
        <div className="nurse-app" style={{ transform: `scale(${scale})` }}>
          <aside className={`nurse-sidebar${collapsed ? " is-collapsed" : ""}`} data-testid="nurse-sidebar">
            <div className="nurse-brand"><img src={`/img/logo-main-horizontal.png`} alt="TARAMEDIC" /></div>
            <nav className="nurse-navigation" aria-label="Navigasi aplikasi">
              {groups.map((group) => <section className="nurse-nav-group" key={group.title} aria-label={group.title}>
                {!collapsed && <b className="nurse-group-title">{group.title}</b>}
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isClinical = item.label === "Pelayanan Klinis";
                  return <div key={item.label}>
                    <button type="button" className={`nurse-nav-item${isClinical ? " is-selected" : ""}`} title={collapsed ? item.label : undefined} aria-expanded={item.children ? (isClinical ? clinicalOpen : undefined) : undefined} data-testid={`nurse-nav-${labelId(item.label)}`} onClick={() => isClinical ? setClinicalOpen((open) => !open) : setNotice(`${item.label} ditampilkan sebagai navigasi demo.`)}>
                      <Icon /><span>{!collapsed && item.label}</span>{!collapsed && item.children && <ChevronDown className={isClinical && clinicalOpen ? "nav-open" : ""} />}
                    </button>
                    {!collapsed && isClinical && clinicalOpen && <div className="nurse-subnav">
                      {item.children?.map((child) => <button type="button" key={child} className={`nurse-subnav-item${child === "Pemeriksaan Perawat" ? " current" : ""}`} data-testid={`nurse-nav-sub-${labelId(child)}`} onClick={() => setNotice("Pemeriksaan Perawat adalah tampilan demo ini.")}><i />{child}</button>)}
                    </div>}
                  </div>;
                })}
              </section>)}
            </nav>
            <button className="nurse-logout" type="button" data-testid="nurse-button-logout" onClick={() => setNotice("Keluar tidak tersedia dalam mode demonstrasi.")}><LogOut />{!collapsed && "Keluar"}</button>
          </aside>
          <div className="nurse-main">
            <header className="nurse-topbar">
              <button className="nurse-icon-button" type="button" aria-label={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"} data-testid="nurse-button-sidebar" onClick={() => setCollapsed((value) => !value)}>{collapsed ? <ChevronRight /> : <ChevronLeft />}</button>
              <div className="nurse-crumb"><Stethoscope /><span>Pelayanan Klinis</span><ChevronRight /><b>Pemeriksaan Perawat</b></div>
              <span className="nurse-top-spacer" />
              <span className="nurse-date"><CalendarDays />{date}</span><span className="nurse-separator" /><span className="nurse-clock"><Clock3 />{time} WIB</span>
              <button className="nurse-icon-button" type="button" aria-label={dark ? "Tampilan terang" : "Tampilan gelap"} aria-pressed={dark} data-testid="nurse-button-theme" onClick={() => setDark((value) => !value)}>{dark ? <Sun /> : <Moon />}</button>
               <button className="nurse-icon-button" type="button" aria-label={isExpanded ? "Kecilkan preview" : "Perbesar preview"} data-testid="nurse-button-expand" onClick={onToggleExpand}>{isExpanded ? <Minimize2 /> : <Maximize2 />}</button>
              <button className="nurse-icon-button" type="button" aria-label="Notifikasi" data-testid="nurse-button-notifications" onClick={() => setNotice("Tidak ada notifikasi baru.")}><Bell /></button>
              <div className="nurse-profile-wrap"><button className="nurse-profile" type="button" aria-expanded={profileMenu} data-testid="nurse-button-profile" onClick={() => setProfileMenu((open) => !open)}><span className="nurse-avatar">AD</span><span><b>Superadmin · info@taramedic.id</b><small>Superadmin</small></span><ChevronDown /></button>{profileMenu && <div className="nurse-menu"><b>Akun demonstrasi</b><button type="button" onClick={() => { setProfileMenu(false); setNotice("Profil tidak diubah dalam demonstrasi."); }}>Profil akun</button></div>}</div>
            </header>
            <main className="nurse-scroll">
              <div className="nurse-context-row"><button type="button" className="nurse-back" data-testid="nurse-button-back-queue" onClick={() => setNotice("Navigasi antrean tidak dijalankan dalam demonstrasi.")}><ChevronLeft />Kembali ke Antrean</button><span className="nurse-demo-pill" role="status" data-testid="nurse-demo-notice"><i />{DEMO_NOTICE}</span></div>
              <section className="nurse-patient-card">
                <div className="nurse-patient-avatar"><UserRound /></div><div className="nurse-patient-info"><b data-testid="nurse-patient-name">Pasien Demo</b><small data-testid="nurse-patient-context">DEMO-00001 <i /> Konteks demonstrasi</small></div>
                <div className="nurse-patient-menu-wrap"><button type="button" aria-label="Buka konteks pasien demo" aria-expanded={patientMenu} className="nurse-patient-toggle" data-testid="nurse-button-patient-context" onClick={() => setPatientMenu((open) => !open)}><ChevronDown /></button>{patientMenu && <div className="nurse-menu nurse-patient-menu"><b>Konteks demonstrasi</b><span>Identitas dan informasi bersifat fiktif.</span></div>}</div>
              </section>
              <nav className="nurse-tabs" aria-label="Navigasi pemeriksaan" role="tablist">
                {tabs.map(({ name, icon: Icon }) => <button key={name} type="button" role="tab" aria-selected={tab === name} className={`nurse-tab${tab === name ? " active" : ""}`} data-testid={`nurse-tab-${labelId(name)}`} onClick={() => setTab(name)}><Icon />{name}</button>)}
              </nav>
              {tab === "Pemeriksaan Awal" ? <div className="nurse-workspace">
                <section className="nurse-panel nurse-vitals">
                  {panelHead(<HeartPulse />, "Tanda Vital & Antropometri", vitalsOpen, () => setVitalsOpen((open) => !open), "nurse-accordion-vitals")}
                  {vitalsOpen && <div className="nurse-vital-content">
                    <div className="nurse-vital-grid">
                      <div className="nurse-field"><span>Tekanan Darah</span><div className="nurse-bp"><input aria-label="Tekanan darah sistolik" data-testid="input-blood-pressure-systolic" /><i>/</i><input aria-label="Tekanan darah diastolik" data-testid="input-blood-pressure-diastolic" /><small>mmHg</small></div></div>
                      {field("Nadi", "x/menit", "", "input-pulse")}
                      {field("Respirasi", "x/menit", "", "input-respiration")}
                      {field("Suhu", "°C", "", "input-temperature")}
                      {field("SpO₂", "%", "", "input-oxygen")}
                    </div>
                    <div className="nurse-anthro-grid">{field("Berat Badan", "kg", "Contoh: 62", "input-weight")}{field("Tinggi Badan", "cm", "Contoh: 165", "input-height")}<div className="nurse-bmi"><b>IMT (Otomatis)</b><strong>Belum dihitung</strong><small>Isi berat dan tinggi untuk menghitung IMT.</small></div></div>
                  </div>}
                </section>
                <div className="nurse-two-col">
                  <section className="nurse-panel nurse-complaint">
                    {panelHead(<ClipboardList />, "Keluhan Utama", complaintOpen, () => setComplaintOpen((open) => !open), "nurse-accordion-complaint")}
                    {complaintOpen && <div className="nurse-panel-content"><div className="nurse-complaint-fields"><label className="nurse-field"><span>Keluhan Utama</span><input data-testid="input-primary-complaint" /></label><label className="nurse-field"><span>Lama Keluhan</span><input data-testid="input-complaint-duration" /></label></div>
                      <div className="nurse-pain-head"><b>Skala Nyeri (NRS 0–10)</b><span title="Pilih angka untuk menandai skala demo." data-testid="nurse-pain-help"><Info /></span><small>Nilai yang dipilih hanya tampilan lokal.</small></div>
                      <div className="nurse-scale" role="group" aria-label="Skala nyeri 0 sampai 10">{Array.from({ length: 11 }, (_, index) => <button type="button" key={index} aria-pressed={pain === index} className={`nurse-scale-number${pain === index ? " chosen" : ""}`} data-testid={`nurse-pain-score-${index}`} onClick={() => setPain(index)}>{index}</button>)}</div>
                       <div className="nurse-pain-bands">{painBands.map((band) => { const PainIcon = band.icon; return <button key={band.label} type="button" aria-pressed={bandIsSelected(band.range)} className={`nurse-pain-band ${band.tone}${bandIsSelected(band.range) ? " selected" : ""}`} data-testid={`nurse-pain-band-${labelId(band.label)}`} onClick={() => setPain(band.range === "0" ? 0 : band.range === "1–3" ? 2 : band.range === "4–6" ? 5 : band.range === "7–9" ? 8 : 10)}><span><PainIcon aria-hidden="true" /></span><b>{band.range}</b><small>{band.label}</small></button>; })}</div>
                      <div className="nurse-info-note"><Info /><span><b>NRS (Numeric Rating Scale) 0–10</b><br />Pilih angka yang menggambarkan skala nyeri pada konteks demonstrasi.</span></div>
                    </div>}
                  </section>
                  <section className="nurse-panel nurse-conscious">
                    {panelHead(<Brain />, "Kesadaran", consciousOpen, () => setConsciousOpen((open) => !open), "nurse-accordion-consciousness")}
                    {consciousOpen && <div className="nurse-panel-content"><label className="nurse-field-label">Tingkat Kesadaran Pasien</label><div className="nurse-conscious-options" role="group" aria-label="Tingkat kesadaran pasien">{["Compos Mentis", "Apatis", "Delirium", "Somnolen", "Sopor", "Koma"].map((item) => <button type="button" key={item} aria-pressed={consciousness === item} className={`nurse-choice${consciousness === item ? " selected" : ""}`} data-testid={`nurse-consciousness-${labelId(item)}`} onClick={() => setConsciousness(item)}>{item}</button>)}</div></div>}
                  </section>
                </div>
                <section className="nurse-panel nurse-history">
                  {panelHead(<FileText />, "Anamnesis Tambahan", historyOpen, () => setHistoryOpen((open) => !open), "nurse-accordion-history", "Riwayat penyakit, obat, dan keluarga")}
                  {historyOpen && <div className="nurse-panel-content"><b className="nurse-field-label">Riwayat Penyakit</b><div className="nurse-chip-row">{["Tidak ada", "Hipertensi", "Diabetes", "Jantung", "Asma", "Stroke", "Ginjal", "Lainnya"].map((item) => <button type="button" key={item} aria-pressed={history.includes(item)} className={`nurse-choice${history.includes(item) ? " selected" : ""}`} data-testid={`nurse-history-${labelId(item)}`} onClick={() => toggleHistory(item)}>{item}</button>)}</div><div className="nurse-history-fields"><label className="nurse-field"><span>Riwayat Pengobatan</span><input data-testid="input-medication-history" /></label><label className="nurse-field"><span>Riwayat Penyakit Keluarga</span><input data-testid="input-family-history" /></label></div></div>}
                </section>
                <div className="nurse-two-col nurse-clinical-row">
                  <section className="nurse-panel nurse-allergy">{panelHead(<ShieldCheck />, "Status Alergi", allergyOpen, () => setAllergyOpen((open) => !open), "nurse-accordion-allergy")}{allergyOpen && <div className="nurse-panel-content nurse-allergy-options">{["Tidak Ada Alergi", "Ada Alergi"].map((item) => <button key={item} type="button" aria-pressed={allergy === item} className={`nurse-choice${allergy === item ? " selected" : ""}`} data-testid={`nurse-allergy-${labelId(item)}`} onClick={() => setAllergy(item)}>{item}</button>)}</div>}</section>
                  <section className="nurse-panel nurse-physical">{panelHead(<Activity />, "Hasil Pemeriksaan Fisik", physicalOpen, () => setPhysicalOpen((open) => !open), "nurse-accordion-physical")}{physicalOpen && <div className="nurse-panel-content"><textarea maxLength={1000} aria-label="Hasil pemeriksaan fisik" value={physicalExam} onChange={(event) => setPhysicalExam(event.target.value)} data-testid="textarea-physical-exam" /><small className="nurse-counter" data-testid="nurse-physical-counter">{physicalExam.length} / 1000</small></div>}</section>
                </div>
                <section className="nurse-panel nurse-body-panel">
                  {panelHead(<ScanLine />, "Temuan pada Peta Tubuh", bodyOpen, () => setBodyOpen((open) => !open), "nurse-accordion-body-map", "Klik peta untuk menandai temuan")}
                  {bodyOpen && <div className="nurse-body-content">
                    <div className="nurse-body-tools">
                      <div className="nurse-marker-types">{["Nyeri", "Luka", "Memar"].map((kind) => <button type="button" key={kind} aria-pressed={markerType === kind} className={`nurse-choice marker-type ${markerType === kind ? "selected" : ""}`} data-testid={`nurse-marker-type-${labelId(kind)}`} onClick={() => setMarkerType(kind)}>{kind}</button>)}<button type="button" className="nurse-choice nurse-clear" data-testid="nurse-clear-markers" onClick={() => setMarkers([])}>Bersihkan</button></div>
                      <label className="nurse-field"><span>Lokasi yang Ditandai</span><div className="nurse-marked-location" data-testid="nurse-marked-locations">{markers.length ? markers.map((marker, index) => <span key={marker.id}>{marker.kind} · {marker.side === "front" ? "Depan" : "Belakang"} {index + 1}</span>) : "Belum ada titik yang ditandai."}</div></label>
                      <label className="nurse-field"><span>Keterangan untuk Titik</span><textarea maxLength={200} value={bodyNote} onChange={(event) => setBodyNote(event.target.value)} placeholder="Masukkan keterangan untuk titik terpilih..." data-testid="textarea-body-map-note" /></label><small className="nurse-counter">{bodyNote.length} / 200</small>
                    </div>
                    <div className="nurse-body-map" data-testid="nurse-body-map">
                      {(["front", "back"] as const).map((side) => <div className="nurse-anatomy" key={side}><b>{side === "front" ? "Tampak Depan" : "Tampak Belakang"}</b><div className="nurse-anatomy-image" role="button" tabIndex={0} aria-label={`Tandai lokasi pada tubuh tampak ${side === "front" ? "depan" : "belakang"}`} data-testid={`nurse-body-map-${side}`} onClick={(event) => addMarker(event, side)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setMarkers((current) => [...current, { id: Date.now(), side, x: 50, y: 40, kind: markerType }]); } }}><img src={`/img/nurse-body-map-reference.png`} alt="Ilustrasi anatomi tampak depan dan belakang" />{markers.filter((marker) => marker.side === side).map((marker) => <span key={marker.id} className={`nurse-marker marker-${labelId(marker.kind)}`} style={{ left: `${marker.x}%`, top: `${marker.y}%` }} title={`${marker.kind} — lokasi demo`} data-testid={`nurse-body-marker-${marker.id}`}><i /></span>)}</div><small>{side === "front" ? "Depan" : "Belakang"}</small></div>)}
                    </div>
                  </div>}
                </section>
              </div> : <div className="nurse-tab-empty" data-testid="nurse-tab-demo-state"><span><Info /></span><b>{tab}</b><p>Bagian ini tersedia pada aplikasi lengkap. Tampilan ini hanya demonstrasi dan tidak memproses data.</p></div>}
            </main>
            <footer className="nurse-action-footer" data-testid="nurse-action-footer"><span className="nurse-footer-note"><Info />{DEMO_NOTICE}</span><div><button type="button" className="nurse-save" data-testid="nurse-button-save-draft" onClick={() => setNotice(DEMO_NOTICE)}><Check />Simpan Draft</button><button type="button" className="nurse-submit" data-testid="nurse-button-submit" onClick={() => setNotice("Pengiriman tidak dilakukan. " + DEMO_NOTICE)}><ChevronRight />Selesaikan &amp; Kirim ke Dokter</button></div></footer>
            {notice && <div className="nurse-toast" role="status" aria-live="polite" data-testid="nurse-toast"><Info />{notice}<button type="button" aria-label="Tutup pemberitahuan" onClick={() => setNotice("")} data-testid="nurse-toast-dismiss"><X /></button></div>}
          </div>
        </div>
      </div>
      <style>{`
        .nurse-preview{--n-bg:#f3f7fa;--n-surface:#fff;--n-line:#dce6ec;--n-ink:#1c394c;--n-muted:#80929e;--n-accent:#168fa7;position:relative;width:100%;height:100%;min-width:0;min-height:0;overflow:auto;background:#edf4f7;color:var(--n-ink);font:14px/1.35 "Segoe UI",system-ui,sans-serif;isolation:isolate;scrollbar-width:thin;scrollbar-color:#bdcfd8 transparent}
        .nurse-preview *{box-sizing:border-box}.nurse-preview button,.nurse-preview input,.nurse-preview textarea{font:inherit}.nurse-preview button{cursor:pointer}.nurse-preview :is(button,input,textarea,[role=button]):focus-visible{outline:3px solid #56b8c7;outline-offset:2px}.nurse-stage{position:relative;margin:0 auto}.nurse-app{position:absolute;inset:0 auto auto 0;width:1440px;height:810px;transform-origin:top left;display:flex;overflow:hidden;background:var(--n-bg)}
        .nurse-sidebar{position:relative;display:flex;flex:0 0 292px;flex-direction:column;height:810px;background:#fff;border-right:1px solid #e1e9ee;transition:flex-basis .2s;z-index:2}.nurse-sidebar.is-collapsed{flex-basis:66px}.nurse-brand{height:58px;flex:none;display:flex;align-items:center;padding:0 22px;border-bottom:1px solid #edf1f4}.nurse-brand img{width:174px;height:40px;object-fit:contain;object-position:left center}.nurse-sidebar.is-collapsed .nurse-brand{padding:0 14px}.nurse-sidebar.is-collapsed .nurse-brand img{width:36px;object-fit:cover;object-position:left}.nurse-navigation{overflow:auto;padding:9px 10px 66px;scrollbar-width:thin}.nurse-nav-group{margin-bottom:11px}.nurse-group-title{display:block;margin:8px 7px 6px;color:#81929d;font-size:10px;letter-spacing:.08em}.nurse-nav-item{width:100%;height:30px;display:flex;align-items:center;gap:10px;padding:0 8px;border:0;border-radius:6px;background:transparent;color:#506575;text-align:left;font-size:12px}.nurse-nav-item>svg:first-child{width:15px;height:15px;flex:none;color:#82939e;stroke-width:1.7}.nurse-nav-item>span{flex:1;white-space:nowrap}.nurse-nav-item>svg:last-child:not(:first-child){width:12px;height:12px;transition:transform .2s}.nurse-nav-item .nav-open{transform:rotate(180deg)}.nurse-nav-item:hover{background:#f2f8fa}.nurse-nav-item.is-selected{color:#177c91;background:#e9f8fa;font-weight:650}.nurse-nav-item.is-selected>svg:first-child{color:#1598a9}.nurse-subnav{margin:2px 0 5px 25px;padding-left:9px;border-left:1px solid #deeaee}.nurse-subnav-item{display:flex;align-items:center;gap:8px;width:100%;height:28px;padding:0 8px;border:0;border-radius:5px;background:transparent;text-align:left;color:#71838f;font-size:11px;white-space:nowrap}.nurse-subnav-item i{width:6px;height:6px;border-radius:50%;background:#aab7be}.nurse-subnav-item.current{background:#eaf8fa;color:#16869a;font-weight:700}.nurse-subnav-item.current i{background:#13a2b3;box-shadow:0 0 0 3px #d4f0f2}.nurse-logout{position:absolute;bottom:0;left:0;width:100%;height:42px;display:flex;align-items:center;gap:10px;padding:0 15px;border:0;border-top:1px solid #e9eef1;background:#fff;color:#627783;text-align:left;font-size:12px}.nurse-logout svg{width:16px;height:16px}.nurse-sidebar.is-collapsed .nurse-nav-item{justify-content:center;padding:0}
        .nurse-main{position:relative;display:flex;min-width:0;flex:1;flex-direction:column;height:810px}.nurse-topbar{height:54px;flex:none;display:flex;align-items:center;gap:12px;padding:0 18px;background:#fff;border-bottom:1px solid #e2eaee;white-space:nowrap}.nurse-icon-button{width:30px;height:30px;display:grid;place-items:center;flex:none;border:1px solid transparent;border-radius:7px;background:transparent;color:#70838f}.nurse-icon-button:hover{border-color:#d9e6eb;background:#f3fafb;color:#168ca0}.nurse-icon-button svg{width:15px;height:15px}.nurse-crumb{display:flex;align-items:center;gap:8px;color:#758995;font-size:11px}.nurse-crumb>svg{width:13px;height:13px}.nurse-crumb b{color:#314b5c;font-weight:650}.nurse-top-spacer{flex:1}.nurse-date,.nurse-clock{display:flex;align-items:center;gap:6px;color:#657b88;font-size:10px}.nurse-date svg,.nurse-clock svg{width:13px;height:13px;color:#8298a3}.nurse-separator{height:16px;border-left:1px solid #e0e8eb}.nurse-profile-wrap,.nurse-patient-menu-wrap{position:relative}.nurse-profile{display:flex;align-items:center;gap:8px;padding:2px;border:0;background:transparent;color:#3d5868;text-align:left}.nurse-profile>span:nth-child(2){display:flex;flex-direction:column;gap:2px}.nurse-profile b{font-size:10px}.nurse-profile small{font-size:9px;color:#80919b}.nurse-profile>svg{width:12px;height:12px}.nurse-avatar{width:27px;height:27px;display:grid;place-items:center;border-radius:50%;background:#1198b0;color:#fff;font-size:10px;font-weight:700}.nurse-menu{position:absolute;z-index:10;top:calc(100% + 8px);right:0;width:210px;padding:14px;border:1px solid var(--n-line);border-radius:9px;background:#fff;box-shadow:0 12px 30px #16374b22;color:#405a69;font-size:11px}.nurse-menu b,.nurse-menu span{display:block;margin-bottom:8px}.nurse-menu button{padding:7px 0;border:0;background:none;color:#167d91}
        .nurse-scroll{flex:1;min-height:0;overflow:auto;padding:10px 20px 22px;scrollbar-width:thin;scrollbar-color:#bfd0d8 transparent}.nurse-context-row{height:29px;display:flex;align-items:center;justify-content:space-between}.nurse-back{display:flex;align-items:center;gap:5px;padding:4px 7px;border:0;border-radius:6px;background:transparent;color:#345464;font-size:11px;font-weight:650}.nurse-back:hover{background:#e8f4f7}.nurse-back svg{width:14px;height:14px;color:#1695a6}.nurse-demo-pill{display:flex;align-items:center;gap:6px;color:#168779;font-size:10px;font-weight:600}.nurse-demo-pill i{width:6px;height:6px;border-radius:50%;background:#26ad8d}
        .nurse-patient-card{height:59px;display:flex;align-items:center;gap:12px;padding:0 12px;border:1px solid #e0e9ee;border-radius:9px;background:#fff}.nurse-patient-avatar{width:36px;height:36px;display:grid;place-items:center;border-radius:50%;background:#e8f7f8;color:#1994a5}.nurse-patient-avatar svg{width:19px;height:19px}.nurse-patient-info{display:flex;flex-direction:column;gap:3px;flex:1}.nurse-patient-info>b{font-size:13px;color:#254356}.nurse-patient-info>small{color:#82929b;font-size:9px}.nurse-patient-info>small i{display:inline-block;width:3px;height:3px;margin:0 7px 2px;border-radius:50%;background:#a5b5bc}.nurse-patient-toggle{width:30px;height:30px;display:grid;place-items:center;border:1px solid #dce7eb;border-radius:7px;background:#f9fcfd;color:#188b9f}.nurse-patient-toggle svg{width:15px;height:15px}.nurse-patient-menu{top:39px}
        .nurse-tabs{display:flex;align-items:center;gap:23px;height:41px;border-bottom:1px solid #dfe8ed}.nurse-tab{position:relative;height:100%;display:flex;align-items:center;gap:6px;padding:0 2px;border:0;background:transparent;color:#6e818c;font-size:11px}.nurse-tab svg{width:13px;height:13px}.nurse-tab:hover,.nurse-tab.active{color:#168ca0}.nurse-tab.active{font-weight:700}.nurse-tab.active:after{position:absolute;right:0;bottom:-1px;left:0;height:2px;background:#14a2b1;content:""}
        .nurse-workspace{display:flex;flex-direction:column;gap:11px;padding-top:11px;padding-bottom:32px}.nurse-panel{min-width:0;border:1px solid #dce7ec;border-radius:9px;background:#fff;box-shadow:0 2px 5px #21455a05}.nurse-panel-head{width:100%;min-height:39px;display:flex;align-items:center;gap:9px;padding:6px 11px;border:0;border-bottom:1px solid #edf1f3;border-radius:9px 9px 0 0;background:#fff;color:#2d4a5b;text-align:left}.nurse-panel-icon{width:23px;height:23px;display:grid;place-items:center;flex:none;border-radius:6px;background:#e9f7f8;color:#188d9e}.nurse-panel-icon svg{width:14px;height:14px}.nurse-head-copy{display:flex;flex:1;flex-direction:column;gap:1px}.nurse-head-copy b{font-size:12px;font-weight:700}.nurse-head-copy small{font-size:9px;color:#8b9aa2}.nurse-chevron{width:13px;height:13px;color:#718691;transition:transform .18s}.nurse-chevron.is-open{transform:rotate(180deg)}.nurse-panel-content{padding:10px 12px 12px}.nurse-vital-content{padding:9px 12px 12px}.nurse-vital-grid{display:grid;grid-template-columns:1.55fr 1fr 1fr 1fr 1fr;gap:12px}.nurse-field{display:flex;min-width:0;flex-direction:column;gap:5px;color:#647a87;font-size:10px}.nurse-field>span{font-size:10px;color:#557080}.nurse-input-wrap{display:flex;align-items:center;height:35px;border:1px solid #d9e3e8;border-radius:5px;background:#fff}.nurse-input-wrap:focus-within,.nurse-complaint-fields input:focus,.nurse-history-fields input:focus{border-color:#42aab8}.nurse-input-wrap input{width:100%;height:100%;min-width:0;padding:0 7px;border:0;outline:0;background:transparent;color:#34505f;font-size:11px}.nurse-input-wrap i{padding:0 6px;color:#71838e;font-size:9px;font-style:normal;white-space:nowrap}.nurse-bp{height:35px;display:flex;align-items:center;gap:4px}.nurse-bp input{width:calc(50% - 20px);height:100%;min-width:0;border:1px solid #d9e3e8;border-radius:5px;background:#fff;padding:0 5px}.nurse-bp i,.nurse-bp small{color:#788992;font-size:9px;font-style:normal;white-space:nowrap}.nurse-anthro-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-top:9px}.nurse-bmi{display:flex;flex-direction:column;justify-content:center;gap:3px;padding:5px 8px;border:1px solid #e0eaee;border-radius:5px;background:#f7fafb}.nurse-bmi b{font-size:10px;color:#476575}.nurse-bmi strong{font-size:10px;color:#3a6473}.nurse-bmi small{font-size:8px;color:#8a9aa2}
        .nurse-two-col{display:grid;grid-template-columns:1.15fr .95fr;gap:12px;align-items:start}.nurse-complaint .nurse-panel-icon{background:#fbf4e8;color:#b5823e}.nurse-complaint-fields{display:grid;grid-template-columns:1.4fr .7fr;gap:12px}.nurse-complaint-fields input,.nurse-history-fields input{height:33px;width:100%;border:1px solid #d9e3e8;border-radius:5px;padding:0 8px;color:#354f5f;outline:0}.nurse-pain-head{display:flex;align-items:center;gap:5px;margin:9px 0 4px;color:#456273}.nurse-pain-head b{font-size:10px}.nurse-pain-head>span{display:grid;place-items:center;color:#8ca0a8;cursor:help}.nurse-pain-head svg{width:12px;height:12px}.nurse-pain-head small{font-size:8px;color:#8a9aa3}.nurse-scale{display:grid;grid-template-columns:repeat(11,1fr);gap:3px}.nurse-scale-number{height:22px;padding:0;border:0;border-radius:4px;background:transparent;color:#637985;font-size:10px}.nurse-scale-number:hover{background:#e9f5f6}.nurse-scale-number.chosen{background:#e3f5f5;color:#108b91;font-weight:800}.nurse-pain-bands{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-top:3px}.nurse-pain-band{min-height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;border:1px solid #e3e9eb;border-radius:6px;background:#fff;color:#687d86}.nurse-pain-band>span{display:grid;place-items:center;line-height:1}.nurse-pain-band>span svg{width:28px;height:28px;stroke-width:1.8}.nurse-pain-band>b{font-size:9px}.nurse-pain-band>small{font-size:8px;white-space:nowrap}.nurse-pain-band.selected{box-shadow:inset 0 0 0 1px currentColor}.nurse-pain-band.mint{color:#23a6a5;background:#effbfa}.nurse-pain-band.green{color:#58a68d;background:#f2faf6}.nurse-pain-band.amber{color:#bb9b35;background:#fffaf0}.nurse-pain-band.orange{color:#d47d40;background:#fff7f0}.nurse-pain-band.rose{color:#d45c70;background:#fff4f5}.nurse-info-note{display:flex;gap:6px;margin-top:8px;padding:6px 8px;border:1px solid #f0e3ca;border-radius:5px;background:#fff9ef;color:#8d754d;font-size:8px}.nurse-info-note svg{width:12px;height:12px;flex:none}.nurse-info-note b{font-weight:700}.nurse-conscious .nurse-panel-icon{background:#f2eff9;color:#8470aa}.nurse-field-label{display:block;margin-bottom:7px;color:#597482;font-size:10px}.nurse-conscious-options{display:flex;flex-wrap:wrap;gap:6px}.nurse-choice{min-height:27px;padding:0 10px;border:1px solid #dfe7ea;border-radius:16px;background:#fff;color:#637782;font-size:10px;white-space:nowrap;transition:background-color .15s,border-color .15s,color .15s}.nurse-choice:hover{border-color:#90cdd2;background:#f1fbfb;color:#287e8a}.nurse-choice.selected{border-color:#53b6bb;background:#e8f8f7;color:#147f82;font-weight:650}.nurse-history .nurse-panel-icon{background:#edf5fb;color:#4d89b0}.nurse-chip-row{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}.nurse-chip-row .nurse-choice{min-height:26px}.nurse-history-fields{display:grid;grid-template-columns:1fr 1fr;gap:12px}.nurse-clinical-row{grid-template-columns:1fr 1fr}.nurse-allergy .nurse-panel-icon{background:#edf5fa;color:#4c86a9}.nurse-allergy-options{display:flex;gap:7px;padding-top:9px}.nurse-physical .nurse-panel-icon{background:#eaf7f8;color:#27969f}.nurse-physical textarea,.nurse-body-tools textarea{width:100%;resize:vertical;border:1px solid #dce5e9;border-radius:5px;background:#fff;padding:7px;color:#35505f;font-size:10px;outline:0}.nurse-physical textarea{height:52px}.nurse-counter{display:block;text-align:right;color:#8999a1;font-size:8px}.nurse-body-panel .nurse-panel-icon{background:#f3eff9;color:#8b75ae}.nurse-body-content{display:grid;grid-template-columns:33% 67%;min-height:260px;padding:10px;gap:10px}.nurse-body-tools{display:flex;flex-direction:column;gap:9px}.nurse-marker-types{display:flex;flex-wrap:wrap;gap:5px}.nurse-marker-types .nurse-choice{padding:0 9px}.nurse-marker-types .nurse-choice.selected{background:#fff2f4;border-color:#e8b5c0;color:#b86576}.nurse-marker-types .nurse-choice.selected[data-testid="nurse-marker-type-luka"]{background:#fff8eb;border-color:#e4ca91;color:#9e803e}.nurse-marker-types .nurse-choice.selected[data-testid="nurse-marker-type-memar"]{background:#f1f0fa;border-color:#c8c2e6;color:#766da8}.nurse-marker-types .nurse-clear{color:#647984}.nurse-marked-location{min-height:32px;padding:8px;border:1px solid #e0e8eb;border-radius:5px;color:#8998a0;font-size:9px}.nurse-marked-location span{display:inline-block;margin:0 5px 4px 0;padding:3px 6px;border-radius:10px;background:#eef7f8;color:#397b85}.nurse-body-tools textarea{height:80px}.nurse-body-map{display:grid;grid-template-columns:1fr 1fr;gap:9px;padding:7px;border:1px solid #e3eaed;border-radius:6px;background:#fff}.nurse-anatomy{display:flex;min-width:0;flex-direction:column;align-items:center;gap:4px}.nurse-anatomy>b{font-size:9px;color:#647b88}.nurse-anatomy>small{font-size:8px;color:#8999a0}.nurse-anatomy-image{position:relative;width:100%;height:205px;overflow:hidden;cursor:crosshair;background:#fff}.nurse-anatomy-image img{position:absolute;inset:0;width:200%;height:100%;max-width:none;object-fit:fill;pointer-events:none}.nurse-anatomy:first-child .nurse-anatomy-image img{left:0}.nurse-anatomy:nth-child(2) .nurse-anatomy-image img{left:-100%}.nurse-marker{position:absolute;z-index:1;width:17px;height:17px;display:grid;place-items:center;border:2px solid #fff;border-radius:50%;background:#e65e70;box-shadow:0 1px 5px #31485855;transform:translate(-50%,-50%);pointer-events:none}.nurse-marker i{width:5px;height:5px;border-radius:50%;background:#fff}.nurse-marker.marker-luka{background:#d4a240}.nurse-marker.marker-memar{background:#8576bd}.nurse-tab-empty{min-height:360px;display:flex;flex-direction:column;align-items:center;justify-content:center;margin-top:14px;border:1px solid #dce7ec;border-radius:9px;background:#fff;text-align:center}.nurse-tab-empty>span{width:38px;height:38px;display:grid;place-items:center;border-radius:50%;background:#eaf7f8;color:#188e9e}.nurse-tab-empty svg{width:19px;height:19px}.nurse-tab-empty b{margin-top:10px;color:#365565;font-size:13px}.nurse-tab-empty p{max-width:390px;color:#82939d;font-size:11px}
        .nurse-action-footer{position:absolute;right:0;bottom:0;left:0;height:54px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 18px;background:#fff;border-top:1px solid #dce6eb;box-shadow:0 -5px 14px #24485a08;z-index:3}.nurse-footer-note{display:flex;align-items:center;gap:6px;color:#51827f;font-size:9px}.nurse-footer-note svg{width:13px;height:13px}.nurse-action-footer>div{display:flex;gap:8px}.nurse-action-footer button{height:32px;display:flex;align-items:center;gap:6px;padding:0 12px;border-radius:6px;font-size:10px;font-weight:650}.nurse-action-footer button svg{width:13px;height:13px}.nurse-save{border:1px solid #dce5e9;background:#fff;color:#526b78}.nurse-save:hover{background:#f3f8fa}.nurse-submit{border:1px solid #1687ad;background:#1687ad;color:#fff}.nurse-submit:hover{background:#117799}.nurse-toast{position:absolute;right:18px;bottom:65px;z-index:8;display:flex;align-items:center;gap:8px;max-width:450px;padding:11px 13px;border:1px solid #cae5e5;border-radius:8px;background:#fff;color:#34777b;font-size:10px;box-shadow:0 8px 24px #18394b22}.nurse-toast svg{width:14px;height:14px;flex:none}.nurse-toast button{display:grid;place-items:center;margin-left:5px;border:0;background:none;color:#66818b}.nurse-dark{--n-bg:#eaf0f3;--n-ink:#1c394c}.nurse-dark .nurse-topbar,.nurse-dark .nurse-panel,.nurse-dark .nurse-panel-head,.nurse-dark .nurse-patient-card,.nurse-dark .nurse-action-footer{background:#f5f8f9}.nurse-dark .nurse-scroll{background:#eaf0f3}
        @media(prefers-reduced-motion:reduce){.nurse-preview *{scroll-behavior:auto!important;transition-duration:.01ms!important}}
      `}</style>
    </div>
  );
}
