import {
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  ClipboardList,
  Clock3,
  FileText,
  LayoutDashboard,
  LogOut,
  Package,
  RefreshCw,
  Search as SearchIcon,
  ShoppingCart,
  Truck,
  X,
} from "lucide-react";

export const buttonBase =
  "inline-flex min-h-8 items-center justify-center gap-1.5 rounded-md border px-2.5 text-[10px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-45";
export const buttonQuiet =
  `${buttonBase} border-[#DCEAF1] bg-white text-[#405A72] hover:border-[#9CCEDC] hover:bg-[#F4FAFC]`;
export const buttonPrimary =
  `${buttonBase} border-[#078FB5] bg-[#078FB5] text-white hover:bg-[#087FA1]`;
export const inputClass =
  "h-8 min-w-0 rounded border border-[#D5E3EA] bg-white px-2.5 text-[10px] text-[#344E67] outline-none placeholder:text-[#96A7B4] focus:border-[#01A5D0] focus:ring-2 focus:ring-[#01A5D0]/20";
export const labelClass = "grid gap-1 text-[9px] font-semibold text-[#657C90]";
export const demoNotice = "Mode Demonstrasi — Data tidak dikirim atau disimpan.";

export type PurchaseOrderItem = {
  id: number;
  product: string;
  quantity: string;
  unit: string;
  price: string;
};

export type PurchaseOrderFormState = {
  supplier: string;
  orderDate: string;
  warehouse: string;
  expectedDate: string;
  notes: string;
  discount: string;
  tax: string;
};

export function IconButton({
  label,
  testId,
  onClick,
  children,
  disabled = false,
}: {
  label: string;
  testId: string;
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <button
      aria-label={label}
      className="grid h-7 w-7 shrink-0 place-items-center rounded border border-[#DCEAF1] bg-white text-[#687F92] transition hover:border-[#01A5D0] hover:bg-[#F2FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0]"
      data-testid={testId}
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}

export function PurchaseOrderHeader() {
  return (
    <>
      <header className="flex h-9 shrink-0 items-center justify-between border-b border-[#DCEAF1] bg-white px-3" data-testid="purchase-order-app-header">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded bg-[#E8F7FB] text-[#078FB5]">
            <span className="text-[11px] font-black leading-none">T</span>
          </span>
          <span className="truncate text-[11px] font-bold tracking-[.015em] text-[#102D49]">TARAMEDIC</span>
          <span className="hidden h-4 border-l border-[#E1EAF0] sm:block" />
          <span className="hidden truncate text-[9px] text-[#8194A4] sm:block">Sistem Informasi Klinik</span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden text-[9px] text-[#71869A] sm:inline">Mode demonstrasi</span>
          <span className="grid h-7 w-7 place-items-center rounded-full border border-[#DCEAF1] bg-[#F6FAFC] text-[#60788D]">
            <Bell aria-hidden="true" className="h-3.5 w-3.5" />
          </span>
          <span className="grid h-6 w-6 place-items-center rounded-full bg-[#EAF8FC] text-[9px] font-bold text-[#087FA1]">TM</span>
          <ChevronDown aria-hidden="true" className="h-3 w-3 text-[#8194A4]" />
        </div>
      </header>
      <div className="flex h-7 shrink-0 items-center gap-2 border-b border-[#E6EEF2] bg-[#FAFCFD] px-3 text-[9px] text-[#8194A4]">
        <span>Pembelian</span>
        <ChevronRight aria-hidden="true" className="h-3 w-3" />
        <span className="font-semibold text-[#078FB5]">Pesanan Pembelian</span>
      </div>
    </>
  );
}

export function PurchaseOrderSidebar() {
  const items = [
    ["Pemasok & Mapping", Truck],
    ["Permintaan Pengadaan (PR)", ClipboardList],
    ["Pesanan Pembelian (PO)", ShoppingCart],
    ["Penerimaan", Package],
    ["Retur Pemasok", RefreshCw],
    ["Faktur Pemasok", FileText],
    ["Pembayaran", FileText],
    ["Umur Utang Pemasok", Clock3],
  ] as const;

  return (
    <aside aria-label="Navigasi logistik dan pengadaan" className="hidden w-[148px] shrink-0 flex-col border-r border-[#DCEAF1] bg-[#F8FBFC] md:flex" data-testid="purchase-order-sidebar">
      <div className="flex items-center gap-2 px-3 pb-2 pt-3 text-[9px] font-bold tracking-[.08em] text-[#8295A4]">
        <LayoutDashboard aria-hidden="true" className="h-3.5 w-3.5 text-[#078FB5]" />
        <span>LOGISTIK &amp; PENGADAAN</span>
      </div>
      <p className="px-3 pb-1 pt-2 text-[8px] font-semibold uppercase tracking-[.07em] text-[#9AAAB6]">Pembelian &amp; Pengadaan</p>
      <nav className="space-y-0.5 px-2">
        {items.map(([title, Icon]) => {
          const active = title === "Pesanan Pembelian (PO)";
          return (
            <div
              aria-current={active ? "page" : undefined}
              className={`flex min-h-[27px] items-center gap-2 rounded px-2 text-[9px] leading-tight ${active ? "border-l-2 border-[#01A5D0] bg-[#E8F7FB] pl-[6px] font-bold text-[#087FA1]" : "text-[#5F768A]"}`}
              key={title}
            >
              <Icon aria-hidden="true" className="h-3 w-3 shrink-0" />
              <span>{title}</span>
            </div>
          );
        })}
      </nav>
      <div className="mt-auto border-t border-[#E5EDF1] px-3 py-2 text-[8px] text-[#91A1AD]">
        <div className="flex items-center gap-1.5"><LogOut aria-hidden="true" className="h-3 w-3" /><span>Keluar</span></div>
      </div>
    </aside>
  );
}

export function PurchaseOrderSearch({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="relative w-full sm:max-w-[310px]">
      <label className="sr-only" htmlFor="purchase-order-search">Cari nomor PO atau pemasok</label>
      <SearchIcon aria-hidden="true" className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#90A2AF]" />
      <input
        className={`${inputClass} w-full pl-8 pr-8`}
        data-testid="input-purchase-order-search"
        id="purchase-order-search"
        onChange={(event) => onChange(event.target.value)}
        placeholder="Cari nomor PO atau pemasok"
        type="search"
        value={value}
      />
      {value ? (
        <button aria-label="Hapus pencarian" className="absolute right-1.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded text-[#7890A1] hover:bg-[#EAF5F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0]" data-testid="button-clear-purchase-order-search" onClick={() => onChange("")} type="button">
          <X aria-hidden="true" className="h-3.5 w-3.5" />
        </button>
      ) : null}
    </div>
  );
}

export function PurchaseOrderTable({ search }: { search: string }) {
  const headings = ["NOMOR PO", "PEMASOK", "TANGGAL", "GUDANG", "TOTAL", "STATUS"];
  const noMatch = Boolean(search.trim());
  return (
    <section aria-label="Daftar pesanan pembelian" className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-md border border-[#DCEAF1] bg-white" data-testid="purchase-order-table">
      <div className="min-h-0 flex-1 overflow-auto">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <thead className="sticky top-0 z-[1] bg-[#F5F9FB]">
            <tr>{headings.map((heading) => (
              <th className="h-8 border-b border-[#DCEAF1] px-2.5 text-[8px] font-bold tracking-[.04em] text-[#70869A]" key={heading} scope="col">
                <span className="inline-flex items-center gap-1">{heading}<ChevronsUpDown aria-hidden="true" className="h-2.5 w-2.5 opacity-50" /></span>
              </th>
            ))}</tr>
          </thead>
          <tbody>
            <tr>
              <td className="h-[150px] border-b border-[#EDF2F5] px-3 text-center" colSpan={6}>
                <div className="mx-auto flex max-w-[245px] flex-col items-center justify-center text-center" data-testid="purchase-order-empty-state">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-[#EEF7FA] text-[#6795A6]"><FileText aria-hidden="true" className="h-4 w-4" /></span>
                  <p className="mt-2 text-[10px] font-semibold text-[#4E667C]">{noMatch ? "Tidak ada hasil pencarian" : "Belum ada pesanan untuk ditampilkan"}</p>
                  <p className="mt-1 text-[9px] leading-relaxed text-[#8A9BA8]">
                    {noMatch ? "Tidak ditemukan data yang cocok. Data transaksi operasional tidak dimuat dalam preview." : "Data transaksi tidak tersedia dalam mode demonstrasi."}
                  </p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="flex min-h-8 shrink-0 items-center justify-between border-t border-[#E5EDF1] px-2.5 text-[8px] text-[#8294A2]">
        <span data-testid="purchase-order-pagination-count">0–0 dari 0 data</span>
        <div className="flex items-center gap-1">
          <span className="mr-1">Halaman 1 dari 1</span>
          <button aria-label="Halaman sebelumnya" className="grid h-6 w-6 place-items-center rounded border border-[#E0E9EE] text-[#8497A5] disabled:opacity-40" data-testid="button-purchase-order-page-previous" disabled type="button"><ChevronLeft aria-hidden="true" className="h-3 w-3" /></button>
          <button aria-label="Halaman berikutnya" className="grid h-6 w-6 place-items-center rounded border border-[#E0E9EE] text-[#8497A5] disabled:opacity-40" data-testid="button-purchase-order-page-next" disabled type="button"><ChevronRight aria-hidden="true" className="h-3 w-3" /></button>
        </div>
      </div>
    </section>
  );
}

export function PurchaseOrderDetailPanel({ onClose, onOpenDetails, onOpenHistory }: { onClose: () => void; onOpenDetails: () => void; onOpenHistory: () => void }) {
  return (
    <aside aria-label="Rincian pesanan pembelian" className="flex min-h-0 w-full shrink-0 flex-col overflow-hidden rounded-md border border-[#DCEAF1] bg-white lg:w-[262px]" data-testid="purchase-order-detail-panel">
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-[#E5EDF1] px-3">
        <h2 className="text-[9px] font-bold tracking-[.06em] text-[#61798D]">RINCIAN PESANAN PEMBELIAN</h2>
        <IconButton label="Tutup panel rincian" testId="button-close-purchase-order-detail" onClick={onClose}><X aria-hidden="true" className="h-3.5 w-3.5" /></IconButton>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        <div className="flex min-h-[82px] flex-col items-center justify-center rounded-md border border-dashed border-[#D9E6EC] bg-[#FAFCFD] px-3 py-3 text-center">
          <ClipboardList aria-hidden="true" className="h-4 w-4 text-[#87A9B7]" />
          <p className="mt-1.5 text-[10px] font-semibold text-[#4E667C]">Belum ada PO dipilih</p>
          <p className="mt-1 max-w-[190px] text-[8px] leading-relaxed text-[#8A9BA8]">Rincian transaksi tidak tersedia dalam mode demonstrasi.</p>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-1.5">
          {[
            ["Nomor PO", "—"], ["Status", "—"], ["Tanggal PO", "—"],
            ["Gudang", "—"], ["Total PO", "—"], ["Jumlah item", "0"],
          ].map(([label, value]) => (
            <div className="rounded border border-[#E6EDF1] bg-white px-2 py-1.5" key={label}>
              <p className="text-[8px] text-[#8A9BA8]">{label}</p><p className="mt-0.5 text-[9px] font-semibold text-[#61788C]">{value}</p>
            </div>
          ))}
        </div>
        <section className="mt-2.5">
          <h3 className="text-[9px] font-bold text-[#526A80]">Informasi pesanan</h3>
          <p className="mt-1.5 rounded border border-[#E6EDF1] bg-[#FAFCFD] p-2 text-[8px] leading-relaxed text-[#8A9BA8]">Belum ada informasi pesanan.</p>
        </section>
        <section className="mt-2.5">
          <h3 className="text-[9px] font-bold text-[#526A80]">Ringkasan nilai</h3>
          <div className="mt-1.5 space-y-1 rounded border border-[#E6EDF1] bg-[#FAFCFD] p-2 text-[8px]">
            <p className="flex justify-between text-[#8394A1]"><span>Subtotal</span><span>—</span></p>
            <p className="flex justify-between text-[#8394A1]"><span>Diskon &amp; pajak</span><span>—</span></p>
            <p className="flex justify-between border-t border-[#E3EBEF] pt-1 font-bold text-[#60788D]"><span>Total PO</span><span>—</span></p>
          </div>
        </section>
        <section className="mt-2.5">
          <h3 className="text-[9px] font-bold text-[#526A80]">Daftar barang</h3>
          <p className="mt-1.5 rounded border border-dashed border-[#DCE7EC] px-2 py-2 text-center text-[8px] text-[#8A9BA8]">Belum ada barang.</p>
        </section>
      </div>
      <div className="grid shrink-0 gap-1.5 border-t border-[#E5EDF1] p-2.5">
        <button className={buttonPrimary} data-testid="button-view-purchase-order-details" onClick={onOpenDetails} type="button"><FileText aria-hidden="true" className="h-3 w-3" /> Lihat Detail PO</button>
        <button className={buttonQuiet} data-testid="button-view-purchase-order-history" onClick={onOpenHistory} type="button"><Clock3 aria-hidden="true" className="h-3 w-3" /> Lihat Riwayat Penerimaan</button>
      </div>
    </aside>
  );
}

export function PurchaseOrderHistoryPreview({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#102D49]/35 p-3 sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }} role="presentation">
      <section aria-label="Riwayat penerimaan" aria-modal="true" className="flex max-h-full w-full max-w-[500px] flex-col overflow-hidden rounded-lg border border-[#DCEAF1] bg-white shadow-xl" data-testid="purchase-order-history-overlay" role="dialog">
        <div className="flex h-10 shrink-0 items-center justify-between border-b border-[#E5EDF1] px-4">
          <div><h2 className="text-[12px] font-bold text-[#102D49]">Riwayat Penerimaan</h2><p className="text-[8px] text-[#8497A5]">Riwayat operasional tidak dimuat dalam preview.</p></div>
          <IconButton label="Tutup riwayat penerimaan" testId="button-close-purchase-order-history" onClick={onClose}><X aria-hidden="true" className="h-4 w-4" /></IconButton>
        </div>
        <div className="grid min-h-[160px] place-items-center overflow-y-auto p-5">
          <div className="max-w-[280px] text-center" data-testid="purchase-order-history-empty-state">
            <span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-[#EEF7FA] text-[#6E9CAC]"><Clock3 aria-hidden="true" className="h-4 w-4" /></span>
            <h3 className="mt-2 text-[11px] font-semibold text-[#4E667C]">Belum ada riwayat penerimaan</h3>
            <p className="mt-1 text-[9px] leading-relaxed text-[#8497A5]">Tidak ada dokumen penerimaan yang ditampilkan. Preview ini tidak mengambil atau membuat data transaksi.</p>
          </div>
        </div>
        <div className="flex justify-end border-t border-[#E5EDF1] p-3"><button className={buttonQuiet} data-testid="button-dismiss-purchase-order-history" onClick={onClose} type="button">Tutup</button></div>
      </section>
    </div>
  );
}
