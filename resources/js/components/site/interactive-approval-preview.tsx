import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import {
  Activity, Bell, CalendarDays, Check, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, ClipboardCheck, Clock3, FileText,
  FlaskConical, LayoutDashboard, ListOrdered, LogOut,
  Eraser, Maximize2, Moon, Package, Pill, Plus, RefreshCw, Search, Settings,
  ShieldCheck, ShoppingCart, SlidersHorizontal, Stethoscope, Sun, Users,
  X, ArrowUp, ArrowDown, Trash2, Info, Inbox, FileSearch,
} from "lucide-react";

type View = "inbox" | "workflow";
type Stage = { id: number; name: string; targetType: string; search: string };

const documentTypes = [
  ["Purchase Order", "Setuju · Kembali · Tolak"],
  ["Permintaan Pengadaan", "Setuju · Kembali · Tolak"],
  ["Retur Pemasok", "Setuju · Kembali · Tolak"],
  ["Faktur Pemasok", "Setuju · Kembali · Tolak"],
  ["Pembayaran Pemasok", "Setuju · Tolak"],
];
const iconButton =
  "inline-flex items-center justify-center rounded-md border border-[#DCEAF1] bg-white text-[#60758A] transition hover:border-[#01A5D0] hover:bg-[#F1FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0]";
const button =
  "inline-flex items-center justify-center gap-1.5 rounded-md border border-[#DCEAF1] bg-white px-3 py-2 text-[11px] font-semibold text-[#344E67] transition hover:border-[#01A5D0] hover:bg-[#F5FBFD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0]";
const primaryButton =
  "inline-flex items-center justify-center gap-1.5 rounded-md border border-[#078BB1] bg-[#078FB5] px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-[#087FA1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-1";

function Modal({
  title, onClose, children, actions,
}: {
  title: string; onClose: () => void; children: ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#102D49]/35 p-5" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section aria-modal="true" className="w-full max-w-[560px] rounded-xl border border-[#DCEAF1] bg-white p-5 shadow-xl" role="dialog" aria-label={title}>
        <div className="flex items-center justify-between gap-3 border-b border-[#E8EFF3] pb-3">
          <h2 className="text-[16px] font-bold text-[#102D49]">{title}</h2>
          <button aria-label="Tutup dialog" className={`${iconButton} h-8 w-8`} data-testid="button-close-approval-modal" onClick={onClose} type="button"><X className="h-4 w-4" /></button>
        </div>
        <div className="max-h-[58vh] overflow-y-auto py-4">{children}</div>
        {actions ? <div className="flex justify-end gap-2 border-t border-[#E8EFF3] pt-3">{actions}</div> : null}
      </section>
    </div>
  );
}

function ApprovalWorkflowBanner() {
  return (
    <section className="flex min-h-[94px] items-center gap-3 rounded-lg border border-[#DCEAF1] bg-white px-4 py-3">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#EAF8FC] text-[#078FB5]"><SlidersHorizontal className="h-5 w-5" /></div>
      <div className="min-w-0 flex-1">
        <p className="text-[9px] font-bold tracking-[.12em] text-[#8194A4]">PENGELOLAAN ALUR</p>
        <h2 className="mt-0.5 text-[16px] font-bold leading-tight text-[#102D49]">Satu Aturan, Satu Rantai yang Jelas.</h2>
        <p className="mt-1 text-[10px] leading-relaxed text-[#71869A]">Rancang rangkaian tahap untuk satu atau beberapa jenis dokumen. Isian di preview ini hanya sementara dan tidak disimpan.</p>
      </div>
      <span className="shrink-0 self-start rounded-full border border-[#D6EDF4] bg-[#F2FAFC] px-2.5 py-1 text-[9px] font-semibold text-[#1685A0]">MODE DEMONSTRASI · TIDAK DISIMPAN</span>
    </section>
  );
}

function ApprovalConfigurationList({ onNew }: { onNew: () => void }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <section className="rounded-lg border border-[#DCEAF1] bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div><p className="text-[9px] font-bold tracking-[.1em] text-[#8194A4]">DAFTAR KONFIGURASI</p><h3 className="mt-1 text-[15px] font-bold text-[#102D49]">Alur Aktif, Draf &amp; Riwayat</h3></div>
        <button className={primaryButton} data-testid="button-new-approval-workflow" onClick={onNew} type="button"><Plus className="h-3.5 w-3.5" /> Alur baru</button>
      </div>
      <button aria-expanded={expanded} className="mt-3 flex min-h-[72px] w-full items-center gap-3 rounded-md border border-[#CADCE5] bg-[#FAFCFD] px-4 text-left transition hover:border-[#01A5D0] hover:bg-[#F5FBFD]" data-testid="button-expand-workflow-list" onClick={() => setExpanded((value) => !value)} type="button">
        <span className="h-2 w-2 shrink-0 rounded-full bg-[#01A5D0]" />
        <span className="min-w-0 flex-1"><strong className="block text-[11px] font-semibold text-[#344E67]">Koreksi klinis — persetujuan superadmin (sementara)</strong><span className="mt-1 block text-[9px] text-[#8194A4]">Referensi visual dari screenshot · bukan konfigurasi operasional.</span></span>
        <span className="shrink-0 rounded-full border border-[#D6EDF4] bg-[#F2FAFC] px-2 py-1 text-[8px] font-semibold text-[#1685A0]">Referensi</span>
        <ChevronDown className={`h-4 w-4 text-[#8194A4] transition-transform ${expanded ? "rotate-180" : ""}`} />
      </button>
      {expanded ? <div className="mt-2 rounded-md bg-[#F6FAFC] px-4 py-3 text-[10px] leading-relaxed text-[#71869A]">Judul ini hanya meniru konfigurasi yang terlihat pada screenshot. Detail versi, target, dan riwayat operasional tidak dimuat atau dapat diubah dalam preview.</div> : null}
    </section>
  );
}

function ApprovalControlPanel() {
  const items = [
    "Pengaju dikecualikan dari persetujuannya sendiri.",
    "Satu target yang cocok cukup untuk menyelesaikan tahap.",
    "Perubahan aturan tidak menghapus jejak persetujuan.",
  ];
  return (
    <aside className="rounded-lg border border-[#DCEAF1] bg-white p-4">
      <div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-md bg-[#EAF8FC] text-[#078FB5]"><ShieldCheck className="h-4 w-4" /></span><h3 className="text-[12px] font-bold text-[#102D49]">Kontrol yang tidak bisa dilewati</h3></div>
      <p className="mt-3 text-[10px] leading-[1.6] text-[#71869A]">Aturan hanya menentukan siapa yang dapat memutuskan. Modul pembelian, persediaan, atau farmasi tetap memvalidasi dan mengeksekusi tindakan akhirnya.</p>
      <ul className="mt-3 space-y-2 border-t border-[#E8EFF3] pt-3">{items.map((item) => <li className="flex gap-2 text-[9px] leading-[1.45] text-[#71869A]" key={item}><span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-[#01A5D0]" />{item}</li>)}</ul>
    </aside>
  );
}

function ApprovalWorkflowSummary({ name, documents, stages, active }: { name: string; documents: string[]; stages: Stage[]; active: boolean }) {
  return (
    <aside className="rounded-lg border border-[#DCEAF1] bg-[#F8FCFD] p-4">
      <p className="text-[9px] font-bold tracking-[.08em] text-[#8194A4]">PRATINJAU RANTAI</p>
      <h3 className="mt-2 break-words text-[15px] font-bold text-[#102D49]">{name.trim() || "Nama alur Anda"}</h3>
      <p className="mt-1 text-[10px] text-[#71869A]">{documents.length} jenis dokumen · {stages.length} tahap · {active ? "Aktif (simulasi)" : "Tidak aktif (simulasi)"}</p>
      <div className="mt-4 space-y-2 border-t border-[#E3EDF1] pt-3">
        {stages.map((stage, index) => <div className="flex items-start gap-2" key={stage.id}><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#EAF8FC] text-[9px] font-bold text-[#1685A0]">{String(index + 1).padStart(2, "0")}</span><div className="min-w-0"><p className="text-[10px] font-semibold text-[#344E67]">{stage.name.trim() || `Tahap ${index + 1}`}</p><p className="mt-0.5 text-[9px] text-[#8194A4]">Target belum dipilih</p></div></div>)}
      </div>
      <p className="mt-4 flex gap-1.5 border-t border-[#E3EDF1] pt-3 text-[9px] leading-relaxed text-[#71869A]"><ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-[#1685A0]" />Target operasional tidak dimuat dalam preview ini.</p>
    </aside>
  );
}

function ApprovalStageEditor({ stage, index, total, onChange, onRemove, onMove, onAddTarget }: {
  stage: Stage; index: number; total: number; onChange: (patch: Partial<Stage>) => void;
  onRemove: () => void; onMove: (direction: -1 | 1) => void; onAddTarget: () => void;
}) {
  return (
    <section className="rounded-md border border-[#B8DDE8] bg-[#FCFEFF] p-3">
      <div className="flex items-center gap-2">
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#EAF8FC] text-[9px] font-bold text-[#1685A0]">{String(index + 1).padStart(2, "0")}</span>
        <label className="min-w-0 flex-1"><span className="sr-only">Nama tahap {index + 1}</span><input className="h-8 w-full rounded border border-[#DCEAF1] bg-white px-2.5 text-[10px] text-[#344E67] outline-none placeholder:text-[#9AAAB7] focus:border-[#01A5D0]" data-testid={`input-approval-stage-name-${stage.id}`} onChange={(event) => onChange({ name: event.target.value })} placeholder="Contoh: Tinjauan kepala unit" value={stage.name} /></label>
        <div className="flex gap-1">
          <button aria-label={`Pindahkan tahap ${index + 1} ke atas`} className={`${iconButton} h-7 w-7`} data-testid={`button-stage-up-${stage.id}`} disabled={index === 0} onClick={() => onMove(-1)} type="button"><ArrowUp className="h-3.5 w-3.5" /></button>
          <button aria-label={`Pindahkan tahap ${index + 1} ke bawah`} className={`${iconButton} h-7 w-7`} data-testid={`button-stage-down-${stage.id}`} disabled={index === total - 1} onClick={() => onMove(1)} type="button"><ArrowDown className="h-3.5 w-3.5" /></button>
          <button aria-label={`Hapus tahap ${index + 1}`} className={`${iconButton} h-7 w-7`} data-testid={`button-remove-stage-${stage.id}`} onClick={onRemove} type="button"><Trash2 className="h-3.5 w-3.5" /></button>
        </div>
      </div>
      <div className="ml-8 mt-2 flex items-center gap-1.5 text-[9px] text-[#71869A]"><strong className="text-[#344E67]">Approver</strong><span>Siapa pun dari target berikut dapat menyelesaikan tahap.</span></div>
      <div className="ml-8 mt-3 grid gap-2">
        <label className="grid gap-1 text-[9px] font-medium text-[#71869A]">Jenis target
          <select className="h-8 rounded border border-[#DCEAF1] bg-white px-2 text-[10px] text-[#344E67] outline-none focus:border-[#01A5D0]" data-testid={`select-approval-target-type-${stage.id}`} onChange={(event) => onChange({ targetType: event.target.value })} value={stage.targetType}>
            <option value="Peran">Peran</option>
          </select>
        </label>
        <label className="grid gap-1 text-[9px] font-medium text-[#71869A]">Cari target operasional
          <input className="h-8 rounded border border-[#DCEAF1] bg-white px-2.5 text-[10px] text-[#344E67] outline-none placeholder:text-[#9AAAB7] focus:border-[#01A5D0]" data-testid={`input-approval-target-search-${stage.id}`} onChange={(event) => onChange({ search: event.target.value })} placeholder="Daftar target tidak dimuat..." value={stage.search} />
        </label>
        <div className="flex items-end gap-2">
          <label className="grid min-w-0 flex-1 gap-1 text-[9px] font-medium text-[#71869A]">Pilih target
            <select className="h-8 w-full rounded border border-[#DCEAF1] bg-white px-2 text-[10px] text-[#71869A] outline-none focus:border-[#01A5D0]" data-testid={`select-approval-target-${stage.id}`} defaultValue="">
              <option value="">Pilih target...</option>
              <option disabled value="unavailable">Target operasional tidak tersedia dalam mode demonstrasi</option>
            </select>
          </label>
          <button className={button} data-testid={`button-add-approval-target-${stage.id}`} onClick={onAddTarget} type="button"><Plus className="h-3 w-3" /> Tambah</button>
        </div>
        <p className="text-[9px] text-[#8A9BA8]">{stage.search.trim() ? "Tidak ada hasil; daftar target operasional tidak dimuat dalam mode demonstrasi." : "Pemilihan target operasional tidak tersedia dalam mode demonstrasi."}</p>
      </div>
    </section>
  );
}

function ApprovalReviewModal({ name, docs, stages, active, onClose }: { name: string; docs: string[]; stages: Stage[]; active: boolean; onClose: () => void }) {
  return (
    <Modal title="Tinjau konfigurasi sementara" onClose={onClose} actions={<button className={primaryButton} data-testid="button-close-review-modal" onClick={onClose} type="button">Tutup</button>}>
      <div className="rounded-md border border-[#DCEAF1] bg-[#F8FCFD] p-3"><p className="text-[9px] font-bold tracking-wide text-[#8194A4]">NAMA ALUR</p><p className="mt-1 text-[12px] font-semibold text-[#102D49]">{name.trim() || "Belum diisi"}</p></div>
      <h3 className="mt-4 text-[10px] font-bold text-[#344E67]">Jenis dokumen terpilih ({docs.length})</h3>
      <p className="mt-1 text-[10px] leading-relaxed text-[#71869A]">{docs.length ? docs.join(", ") : "Belum ada jenis dokumen dipilih."}</p>
      <h3 className="mt-4 text-[10px] font-bold text-[#344E67]">Struktur tahap ({stages.length})</h3>
      <ol className="mt-2 space-y-2">{stages.map((stage, i) => <li className="flex gap-2 rounded-md border border-[#E4EDF2] p-2.5" key={stage.id}><span className="font-mono text-[10px] font-bold text-[#1685A0]">{String(i + 1).padStart(2, "0")}</span><span className="text-[10px] text-[#344E67]">{stage.name.trim() || `Tahap ${i + 1}`} <span className="text-[#8194A4]">· Peran · target belum dipilih</span></span></li>)}</ol>
      <p className="mt-4 rounded-md bg-[#F2FAFC] p-3 text-[10px] text-[#526A83]">Status simulasi: <strong>{active ? "Aktif" : "Tidak aktif"}</strong></p>
      <p className="mt-3 flex gap-2 text-[9px] leading-relaxed text-[#71869A]"><Info className="h-3.5 w-3.5 shrink-0 text-[#1685A0]" />Tinjauan ini hanya menampilkan input sementara. Tidak ada data yang disimpan atau diterbitkan.</p>
    </Modal>
  );
}

function ApprovalWorkflowForm() {
  const [name, setName] = useState("");
  const [documents, setDocuments] = useState<string[]>([]);
  const [stages, setStages] = useState<Stage[]>([{ id: 1, name: "", targetType: "Peran", search: "" }]);
  const [active, setActive] = useState(true);
  const [modal, setModal] = useState<"review" | "clear" | null>(null);
  const [notice, setNotice] = useState("");
  const nextId = useRef(2);
  const toggleDocument = (doc: string) => setDocuments((value) => value.includes(doc) ? value.filter((item) => item !== doc) : [...value, doc]);
  const updateStage = (id: number, patch: Partial<Stage>) => setStages((all) => all.map((stage) => stage.id === id ? { ...stage, ...patch } : stage));
  const moveStage = (index: number, direction: -1 | 1) => setStages((all) => { const next = [...all]; const target = index + direction; if (target < 0 || target >= next.length) return all; [next[index], next[target]] = [next[target], next[index]]; return next; });
  const clear = () => {
    setName(""); setDocuments([]); setStages([{ id: nextId.current++, name: "", targetType: "Peran", search: "" }]); setActive(true); setModal(null);
    setNotice("Isian sementara telah dibersihkan.");
  };
  return (
    <>
      <section className="overflow-hidden rounded-lg border border-[#DCEAF1] bg-white">
        <header className="border-b border-[#E8EFF3] px-4 py-3"><p className="text-[9px] font-bold tracking-[.1em] text-[#8194A4]">ATURAN BARU</p><h2 className="mt-1 text-[16px] font-bold text-[#102D49]">Rancang Alur Persetujuan</h2><p className="mt-1 text-[10px] text-[#71869A]">Rancang dan tinjau alur dalam preview ini. Perubahan tidak disimpan atau diterbitkan.</p></header>
        <div className="grid grid-cols-[minmax(0,1fr)_260px] gap-4 p-4">
          <div className="min-w-0">
            <label className="grid gap-1.5 text-[10px] font-semibold text-[#526A83]">Nama alur <span className="text-[9px] font-normal text-[#8A9BA8]">wajib</span><input className="h-9 rounded border border-[#DCEAF1] bg-white px-3 text-[10px] font-normal text-[#344E67] outline-none placeholder:text-[#9AAAB7] focus:border-[#01A5D0]" data-testid="input-approval-workflow-name" onChange={(event) => setName(event.target.value)} placeholder="Contoh: Pembelian rutin klinik" value={name} /></label>
            <section className="mt-3">
              <div className="flex items-center gap-2"><h3 className="text-[10px] font-bold text-[#526A83]">Jenis dokumen</h3><span className="text-[9px] text-[#8A9BA8]">pilih satu atau lebih</span></div>
              <div className="mt-2 grid grid-cols-2 gap-1.5">{documentTypes.map(([doc, detail]) => <label className={`flex min-h-[42px] cursor-pointer items-start gap-2 rounded-md border px-2.5 py-2 transition ${documents.includes(doc) ? "border-[#8CCFE0] bg-[#F1FAFC]" : "border-[#E1EAF0] bg-white hover:border-[#A9D8E4]"}`} key={doc}><input checked={documents.includes(doc)} className="mt-0.5 accent-[#078FB5]" data-testid={`checkbox-approval-document-${doc.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} onChange={() => toggleDocument(doc)} type="checkbox" /><FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6A9DAE]" /><span className="min-w-0"><strong className="block text-[9px] font-semibold text-[#344E67]">{doc}</strong><span className="mt-0.5 block text-[8px] text-[#8194A4]">{detail}</span></span></label>)}</div>
              <div className="mt-2 flex items-center justify-between rounded-md border border-[#E5EDF2] px-2.5 py-1.5 text-[8px] text-[#8A9BA8]"><span>1–5 dari 5 jenis dokumen</span><span className="flex items-center gap-2">Per halaman <select aria-label="Jumlah jenis dokumen per halaman" className="rounded border border-[#DCEAF1] bg-white px-1.5 py-1 text-[8px] text-[#526A83]" defaultValue="5"><option value="5">5</option><option value="10">10</option></select><button aria-label="Halaman sebelumnya" className={`${iconButton} h-6 w-6`} disabled type="button"><ChevronLeft className="h-3 w-3" /></button><button aria-label="Halaman berikutnya" className={`${iconButton} h-6 w-6`} disabled type="button"><ChevronRight className="h-3 w-3" /></button></span></div>
            </section>
            <section className="mt-4">
              <div className="flex items-center justify-between gap-3"><div><p className="text-[9px] font-bold tracking-[.1em] text-[#8194A4]">RANTAI TAHAPAN</p><h3 className="mt-0.5 text-[13px] font-bold text-[#102D49]">Urutan keputusan</h3></div><button className={button} data-testid="button-add-approval-stage" onClick={() => setStages((all) => [...all, { id: nextId.current++, name: "", targetType: "Peran", search: "" }])} type="button"><Plus className="h-3 w-3" /> Tambah tahap</button></div>
              <div className="mt-2 space-y-2">{stages.map((stage, index) => <ApprovalStageEditor key={stage.id} stage={stage} index={index} total={stages.length} onChange={(patch) => updateStage(stage.id, patch)} onRemove={() => setStages((all) => all.filter((item) => item.id !== stage.id))} onMove={(direction) => moveStage(index, direction)} onAddTarget={() => setNotice("Target operasional tidak tersedia dalam mode demonstrasi.")} />)}</div>
            </section>
            <label className="mt-3 flex cursor-pointer items-start gap-2 rounded-md border border-[#E1EAF0] bg-[#FBFDFE] p-2.5"><input checked={active} className="mt-0.5 accent-[#078FB5]" data-testid="checkbox-approval-activate-on-publish" onChange={(event) => setActive(event.target.checked)} type="checkbox" /><span><strong className="block text-[9px] font-semibold text-[#344E67]">Status aktif (simulasi)</strong><span className="mt-0.5 block text-[8px] text-[#8194A4]">Hanya mengubah ringkasan lokal; tidak mengaktifkan alur.</span></span></label>
            {notice ? <div aria-live="polite" className="mt-2 flex items-center justify-between rounded-md border border-[#CDE8EF] bg-[#F2FAFC] px-2.5 py-2 text-[9px] text-[#526A83]" data-testid="status-approval-preview-notice">{notice}<button aria-label="Tutup pesan" className="text-[#71869A]" onClick={() => setNotice("")} type="button"><X className="h-3 w-3" /></button></div> : null}
            <div className="mt-3 flex flex-wrap justify-end gap-2"><button className={button} data-testid="button-clear-approval-workflow" onClick={() => setModal("clear")} type="button"><Eraser className="h-3 w-3" /> Bersihkan isian</button><button className={primaryButton} data-testid="button-review-approval-workflow" onClick={() => setModal("review")} type="button"><Check className="h-3 w-3" /> Tinjau konfigurasi</button></div>
          </div>
          <ApprovalWorkflowSummary name={name} documents={documents} stages={stages} active={active} />
        </div>
      </section>
      <p className="mt-2 flex items-center gap-1.5 text-[9px] text-[#8194A4]"><ShieldCheck className="h-3 w-3 text-[#1685A0]" />Perubahan hanya untuk preview dan tidak disimpan.</p>
      {modal === "review" ? <ApprovalReviewModal name={name} docs={documents} stages={stages} active={active} onClose={() => setModal(null)} /> : null}
      {modal === "clear" ? <Modal title="Bersihkan isian sementara?" onClose={() => setModal(null)} actions={<><button className={button} data-testid="button-cancel-clear-approval" onClick={() => setModal(null)} type="button">Batal</button><button className={primaryButton} data-testid="button-confirm-clear-approval" onClick={clear} type="button">Bersihkan</button></>}><p className="text-[11px] leading-relaxed text-[#60758A]">Nama alur, pilihan dokumen, tahapan, dan status aktivasi akan dikembalikan ke keadaan awal. Tindakan ini hanya memengaruhi isian lokal preview.</p></Modal> : null}
    </>
  );
}

function ApprovalInboxPreview({ onNavigate }: { onNavigate: (view: View) => void }) {
  const [tab, setTab] = useState("Kotak masuk");
  const [search, setSearch] = useState("");
  const [refreshNotice, setRefreshNotice] = useState("");
  const refresh = () => setRefreshNotice("Data operasional tidak dimuat dalam mode demonstrasi.");
  const tabs = [["Kotak masuk", "0"], ["Pengajuan saya", "0"], ["Riwayat", "1"]];
  return (
    <div className="flex h-full min-h-0 flex-col bg-[#F3F7FB]">
      <div className="flex h-[54px] shrink-0 items-center justify-between border-b border-[#E2EBF0] bg-white px-5">
        <div className="flex min-w-0 items-center gap-3"><img alt="TARAMEDIC" className="h-[27px] w-[116px] object-contain object-left" src={`/img/logo-main-horizontal.png`} /><span className="text-[9px] text-[#9AAAB7]">‹</span><p className="truncate text-[9px] text-[#8194A4]">Manajemen Persetujuan <span className="px-1">›</span> <strong className="text-[#526A83]">Kotak Persetujuan</strong></p></div>
        <div className="flex shrink-0 items-center gap-3 text-[8px] text-[#71869A]"><span className="flex items-center gap-1"><CalendarDays className="h-3 w-3" />Minggu, 6 Desember 2026</span><span className="flex items-center gap-1"><Clock3 className="h-3 w-3" />11:55:24 WIB</span><Moon className="h-3 w-3" /><Maximize2 className="h-3 w-3" /><Bell className="h-3 w-3" /><span className="grid h-7 w-7 place-items-center rounded-full bg-[#078FB5] text-[8px] font-bold text-white">AK</span><span>Superadmin · Preview</span></div>
      </div>
      <div className="flex min-h-0 flex-1">
        <ApprovalSidebar active="Kotak Persetujuan" onNavigate={onNavigate} />
        <main className="min-w-0 flex-1 overflow-y-auto p-5">
          <div className="flex items-start justify-between gap-4">
            <div><p className="text-[9px] text-[#8194A4]">Manajemen Persetujuan <span className="px-1">›</span> Kotak Persetujuan</p><h1 className="mt-1 text-[18px] font-bold text-[#102D49]">Kotak Persetujuan</h1><p className="mt-1 text-[9px] text-[#71869A]">Tinjau pengajuan, ambil keputusan sesuai hak akses, dan telusuri riwayat persetujuan.</p><span className="mt-2 inline-flex rounded-full border border-[#D6EDF4] bg-[#F2FAFC] px-2 py-1 text-[8px] font-semibold text-[#1685A0]">MODE DEMONSTRASI · DATA OPERASIONAL TIDAK DIMUAT</span></div>
            <button className={button} data-testid="button-go-approval-workflow" onClick={() => onNavigate("workflow")} type="button"><SlidersHorizontal className="h-3 w-3" /> Atur alur</button>
          </div>
          <div className="mt-3 flex items-center justify-between border-b border-[#DDE8EE] bg-white px-3">
            <div className="flex gap-4">{tabs.map(([label, count]) => <button aria-pressed={tab === label} className={`flex h-9 items-center gap-1.5 border-b-2 px-1 text-[9px] transition ${tab === label ? "border-[#01A5D0] font-semibold text-[#1685A0]" : "border-transparent text-[#71869A] hover:text-[#344E67]"}`} data-testid={`tab-approval-${label.toLowerCase().replaceAll(" ", "-")}`} key={label} onClick={() => setTab(label)} type="button"><Inbox className="h-3 w-3" />{label}<span className="rounded-full bg-[#F0F5F7] px-1.5 py-0.5 text-[8px]">{count}</span></button>)}</div>
            <span className="block text-[8px] text-[#8194A4]"><ShieldCheck className="mr-1 inline h-3 w-3 text-[#1685A0]" />Tindakan tidak disimpan dalam mode demonstrasi</span>
          </div>
          <div className="mt-2 grid min-h-[300px] grid-cols-[31%_1fr] overflow-hidden rounded-md border border-[#E1EAF0] bg-white">
            <section className="flex min-h-[250px] flex-col border-r border-[#E1EAF0] p-3">
              <div className="flex items-start justify-between"><div><p className="text-[8px] font-bold tracking-wide text-[#8194A4]">DAFTAR TUGAS</p><h2 className="mt-1 text-[13px] font-bold text-[#102D49]">Perlu Perhatian Anda</h2><p className="mt-1 max-w-[210px] text-[8px] leading-relaxed text-[#8194A4]">Tinjau dokumen pada tahap yang menjadi tanggung jawab Anda.</p></div><button aria-label="Segarkan daftar" className={`${iconButton} h-7 w-7`} data-testid="button-refresh-approval-inbox" onClick={refresh} type="button"><RefreshCw className="h-3.5 w-3.5" /></button></div>
              <div className="mt-3 flex h-8 items-center gap-2 rounded border border-[#E1EAF0] px-2"><Search className="h-3 w-3 shrink-0 text-[#8A9BA8]" /><input className="min-w-0 flex-1 bg-transparent text-[9px] text-[#344E67] outline-none placeholder:text-[#9AAAB7]" data-testid="input-search-approval-inbox" onChange={(event) => setSearch(event.target.value)} placeholder="Cari Dokumen, Nomor, atau Pengaju..." value={search} /><button aria-label="Hapus pencarian" className="text-[9px] text-[#8A9BA8] hover:text-[#078FB5]" data-testid="button-clear-approval-search" onClick={() => setSearch("")} type="button">×</button></div>
              {refreshNotice ? <p aria-live="polite" className="mt-2 text-[8px] text-[#71869A]" data-testid="status-approval-refresh">{refreshNotice}</p> : null}
              <div className="flex flex-1 flex-col items-center justify-center py-5 text-center">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#EAF8FC] text-[#1685A0]"><Inbox className="h-4 w-4" /></span>
                <h3 className="mt-2 text-[11px] font-semibold text-[#344E67]">{search ? "Tidak ada hasil pada preview" : tab === "Kotak masuk" ? "Data kotak masuk tidak dimuat" : tab === "Pengajuan saya" ? "Data pengajuan tidak dimuat" : "Riwayat tidak dimuat dalam preview"}</h3>
                <p className="mt-1 max-w-[220px] text-[8px] leading-relaxed text-[#8194A4]">{search ? `Pencarian “${search}” tidak menemukan dokumen demo.` : "Data transaksi dan pengajuan operasional tidak dimuat dalam mode demonstrasi."}</p>
              </div>
              <div className="flex justify-between border-t border-[#EDF2F5] pt-2 text-[8px] text-[#9AAAB7]"><span>Data operasional tidak dimuat</span><span>Preview lokal</span></div>
            </section>
            <section className="flex min-h-[250px] flex-col items-center justify-center px-5 py-8 text-center">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#EAF8FC] text-[#1685A0]"><FileSearch className="h-5 w-5" /></span><h2 className="mt-3 text-[13px] font-semibold text-[#344E67]">Pilih Dokumen Untuk Ditinjau</h2><p className="mt-1 max-w-[230px] text-[8px] leading-relaxed text-[#8194A4]">Ringkasan, pemilik, rantai persetujuan, dan catatan keputusan akan tampil di sini.</p><div className="mt-3 rounded border border-[#E3EDF1] bg-[#FBFDFE] px-2.5 py-1.5 text-[8px] text-[#8194A4]"><ShieldCheck className="mr-1 inline h-3 w-3 text-[#1685A0]" />Tindakan akhir tetap melalui modul sumber</div>
            </section>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-[8px] text-[#8194A4]"><Info className="h-3 w-3 text-[#1685A0]" />Pengaju tidak dapat memutuskan pengajuannya sendiri. Penyelesaian akhir mengikuti validasi modul sumber.</div>
        </main>
      </div>
    </div>
  );
}

function ApprovalSidebar({ active, onNavigate }: { active: string; onNavigate: (view: View) => void }) {
  const groups = [
    { title: "PELAYANAN PASIEN", items: [["Dasbor", LayoutDashboard], ["Administrasi", ClipboardCheck], ["Antrean Publik", ListOrdered], ["Pelayanan Klinis", Stethoscope], ["Farmasi", Pill], ["Laboratorium", FlaskConical], ["Radiologi", Activity], ["Kasir", Activity]] as const },
    { title: "MANAJEMEN PERSETUJUAN", items: [["Pusat Persetujuan", ShieldCheck]] as const },
    { title: "LOGISTIK & PENGADAAN", items: [["Pembelian & Pengadaan", ShoppingCart], ["Persediaan", Package]] as const },
    { title: "LAPORAN & INFORMASI KLINIK", items: [["Laporan", FileText], ["Informasi Klinik", CircleHelp]] as const },
    { title: "MASTER DATA", items: [["Master Data Pasien", Users], ["Master Radiologi", Activity], ["Master Klinis", Stethoscope], ["Master Tindakan", Activity], ["Master Layanan", CircleHelp], ["Master Laboratorium", FlaskConical], ["Master Data Farmasi", Pill], ["Organisasi", Users], ["SDMK", Users]] as const },
    { title: "SISTEM", items: [["Pengguna & Hak Akses", ShieldCheck], ["Pengaturan", Settings]] as const },
    { title: "PENGEMBANGAN", items: [["Documentation Center", FileText]] as const },
  ];
  return (
    <aside className="flex w-[276px] shrink-0 flex-col border-r border-[#E1EAF0] bg-white">
      <div className="flex-1 overflow-y-auto px-2 py-2">
        {groups.map((group) => <section className="mb-2" key={group.title}><h2 className="px-2 py-1 text-[7px] font-bold tracking-[.09em] text-[#8194A4]">{group.title}</h2>{group.items.map(([label, Icon]) => <div key={label}><div className={`flex h-7 w-full items-center gap-2 rounded px-2 text-left text-[9px] ${label === "Pusat Persetujuan" ? "font-semibold text-[#344E67]" : "text-[#526A83]"}`}><Icon className="h-3 w-3 text-[#8A9BA8]" />{label}{label === "Pusat Persetujuan" ? <ChevronDown className="ml-auto h-3 w-3" /> : null}</div>{label === "Pusat Persetujuan" ? <div className="ml-3 border-l border-[#DCEAF1] pl-2"><button aria-current={active === "Kotak Persetujuan" ? "page" : undefined} className={`block h-6 w-full rounded px-2 text-left text-[8px] ${active === "Kotak Persetujuan" ? "bg-[#EAF8FC] font-semibold text-[#1685A0]" : "text-[#71869A] hover:bg-[#F5FAFC]"}`} onClick={() => onNavigate("inbox")} type="button">Kotak Persetujuan</button><button aria-current={active === "Alur Persetujuan" ? "page" : undefined} className={`block h-6 w-full rounded px-2 text-left text-[8px] ${active === "Alur Persetujuan" ? "bg-[#EAF8FC] font-semibold text-[#1685A0]" : "text-[#71869A] hover:bg-[#F5FAFC]"}`} onClick={() => onNavigate("workflow")} type="button">Alur Persetujuan</button></div> : null}</div>)}</section>)}
      </div>
      <div className="border-t border-[#E7EEF2] p-2 text-[8px] text-[#71869A]"><LogOut className="mr-1 inline h-3 w-3" />Keluar</div>
    </aside>
  );
}

export function InteractiveApprovalPreview({
  view, onNavigate, onToggleExpand, isExpanded = false,
}: {
  view: View; onNavigate: (view: View) => void; onToggleExpand: () => void; isExpanded?: boolean;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const observer = new ResizeObserver(([entry]) => { if (entry.contentRect.width) setScale(entry.contentRect.width / 1440); });
    observer.observe(host);
    return () => observer.disconnect();
  }, []);
  if (view === "inbox") {
    return <div className={`relative h-full w-full overflow-hidden ${isExpanded ? "tm-approval-expanded" : ""}`} ref={hostRef}><div className="origin-top-left" style={{ width: 1440, height: 810, transform: `scale(${scale})`, transformOrigin: "top left" }}><ApprovalInboxPreview onNavigate={onNavigate} /></div><button aria-label="Perbesar preview persetujuan" className="absolute right-2 top-2 z-10 grid h-7 w-7 place-items-center rounded border border-[#DCEAF1] bg-white/95 text-[#526A83] shadow-sm" data-testid="button-expand-approval-preview" onClick={onToggleExpand} type="button"><Maximize2 className="h-3.5 w-3.5" /></button></div>;
  }
  return <ApprovalWorkflowPreview hostRef={hostRef} scale={scale} onNavigate={onNavigate} onToggleExpand={onToggleExpand} />;
}

function ApprovalWorkflowPreview({
  hostRef, scale, onNavigate, onToggleExpand,
}: {
  hostRef: RefObject<HTMLDivElement | null>;
  scale: number;
  onNavigate: (view: View) => void;
  onToggleExpand: () => void;
}) {
  const workflowScrollRef = useRef<HTMLElement>(null);
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F3F7FB]" data-testid="taramedic-approval-workflow-preview" ref={hostRef}>
      <div className="origin-top-left" style={{ width: 1440, height: 810, transform: `scale(${scale})`, transformOrigin: "top left" }}>
        <div className="flex h-full min-h-0 flex-col">
          <div className="flex h-[54px] shrink-0 items-center justify-between border-b border-[#E2EBF0] bg-white px-5"><div className="flex items-center gap-3"><img alt="TARAMEDIC" className="h-[27px] w-[116px] object-contain object-left" src={`/img/logo-main-horizontal.png`} /><span className="text-[9px] text-[#9AAAB7]">‹</span><p className="text-[9px] text-[#8194A4]">Manajemen Persetujuan <span className="px-1">›</span><strong className="text-[#526A83]">Alur Persetujuan</strong></p></div><div className="flex items-center gap-3 text-[8px] text-[#71869A]"><span className="flex items-center gap-1"><CalendarDays className="h-3 w-3" />Minggu, 6 Desember 2026</span><span className="flex items-center gap-1"><Clock3 className="h-3 w-3" />12:00:34 WIB</span><Sun className="h-3 w-3" /><Maximize2 className="h-3 w-3" /><Bell className="h-3 w-3" /><span className="grid h-7 w-7 place-items-center rounded-full bg-[#078FB5] text-[8px] font-bold text-white">AK</span><span>Superadmin · Preview</span></div></div>
          <div className="flex min-h-0 flex-1"><ApprovalSidebar active="Alur Persetujuan" onNavigate={onNavigate} /><main className="min-w-0 flex-1 overflow-y-auto p-5" ref={workflowScrollRef}>
            <div className="mb-3 flex items-start justify-between"><div><p className="text-[9px] text-[#8194A4]">Manajemen Persetujuan <span className="px-1">›</span> Alur Persetujuan</p><h1 className="mt-1 text-[18px] font-bold text-[#102D49]">Alur Persetujuan</h1><p className="mt-1 text-[9px] text-[#71869A]">Tentukan rantai approver untuk dokumen lintas operasional.</p></div><button className={button} data-testid="button-go-approval-inbox" onClick={() => onNavigate("inbox")} type="button"><Inbox className="h-3 w-3" /> Kotak Persetujuan</button></div>
            <ApprovalWorkflowBanner />
            <div className="mt-3 grid grid-cols-[minmax(0,1fr)_250px] gap-3"><ApprovalConfigurationList onNew={() => workflowScrollRef.current?.scrollTo({ top: workflowScrollRef.current.scrollHeight, behavior: "smooth" })} /><ApprovalControlPanel /></div>
            <div className="mt-3"><ApprovalWorkflowForm /></div>
            <p className="mt-2 flex items-center gap-1.5 text-[8px] text-[#8194A4]"><ShieldCheck className="h-3 w-3 text-[#1685A0]" />Validasi server dan konflik operasional tidak dijalankan dalam mode demonstrasi.</p>
          </main></div>
        </div>
      </div>
      <button aria-label="Perbesar preview persetujuan" className="absolute right-2 top-2 z-10 grid h-7 w-7 place-items-center rounded border border-[#DCEAF1] bg-white/95 text-[#526A83] shadow-sm" data-testid="button-expand-approval-preview" onClick={onToggleExpand} type="button"><Maximize2 className="h-3.5 w-3.5" /></button>
    </div>
  );
}
