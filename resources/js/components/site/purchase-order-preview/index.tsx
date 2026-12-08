import { useEffect, useState } from "react";
import { FileText, Plus, RefreshCw, SlidersHorizontal, X } from "lucide-react";
import { PurchaseOrderForm } from "./form";
import {
  buttonPrimary,
  buttonQuiet,
  IconButton,
  PurchaseOrderDetailPanel,
  PurchaseOrderHeader,
  PurchaseOrderHistoryPreview,
  PurchaseOrderSearch,
  PurchaseOrderSidebar,
  PurchaseOrderTable,
} from "./shared";

export {
  PurchaseOrderHeader,
  PurchaseOrderSearch,
  PurchaseOrderTable,
  PurchaseOrderDetailPanel,
  PurchaseOrderHistoryPreview,
} from "./shared";
export {
  PurchaseOrderForm,
  PurchaseOrderItemEditor,
  PurchaseOrderSummary,
} from "./form";

export function PurchaseOrderPreview({ isExpanded = false }: { isExpanded?: boolean }) {
  const [search, setSearch] = useState("");
  const [showDetail, setShowDetail] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [overlay, setOverlay] = useState<"details" | "history" | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshed, setRefreshed] = useState(false);

  useEffect(() => {
    if (!refreshing) return;
    const timer = window.setTimeout(() => {
      setRefreshing(false);
      setRefreshed(true);
    }, 700);
    return () => window.clearTimeout(timer);
  }, [refreshing]);

  const refresh = () => {
    if (refreshing) return;
    setRefreshed(false);
    setRefreshing(true);
  };

  return (
    <div
      className={`relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#F4F8FA] font-sans text-[#344E67] ${isExpanded ? "text-[12px]" : ""}`}
      data-testid="purchase-order-preview"
    >
      <PurchaseOrderHeader />
      <div className="flex min-h-0 flex-1">
        <PurchaseOrderSidebar />
        <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto lg:overflow-hidden">
          <div className="shrink-0 px-3 py-2 sm:px-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[8px] font-semibold text-[#078FB5] md:hidden">LOGISTIK &amp; PENGADAAN</p>
                <h1 className="text-[14px] font-bold leading-tight text-[#102D49] sm:text-[16px]">Pesanan Pembelian</h1>
                <p className="mt-1 max-w-[520px] text-[8px] leading-relaxed text-[#71869A] sm:text-[9px]">
                  Kelola pemasok, pesanan pembelian, dan penerimaan barang. Stok bertambah setelah penerimaan diposting.
                </p>
              </div>
              {!showDetail ? (
                <button className={`${buttonQuiet} hidden shrink-0 lg:inline-flex`} data-testid="button-reopen-purchase-order-detail" onClick={() => setShowDetail(true)} type="button">
                  Buka rincian
                </button>
              ) : null}
            </div>
          </div>

          <div className="mx-3 mb-2 flex shrink-0 items-center justify-between gap-2 rounded-md border border-[#DCEAF1] bg-white px-3 py-2 sm:mx-4">
            <div className="min-w-0">
              <p className="text-[7px] font-bold tracking-[.1em] text-[#078FB5] sm:text-[8px]">PERMINTAAN PENGADAAN</p>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <h2 className="text-[11px] font-bold text-[#102D49] sm:text-[12px]">Pesanan Pembelian</h2>
                <span className="text-[8px] text-[#8497A5]">Draft → diajukan → disetujui → diterima sebagian / penuh</span>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button aria-label="Muat ulang daftar PO" className={buttonQuiet} data-testid="button-refresh-purchase-orders" disabled={refreshing} onClick={refresh} title="Muat ulang" type="button">
                <RefreshCw aria-hidden="true" className={`h-3 w-3 ${refreshing ? "animate-spin" : ""}`} />
                <span className="hidden sm:inline">{refreshing ? "Memuat…" : "Muat ulang"}</span>
              </button>
              <button className={buttonPrimary} data-testid="button-create-purchase-order" onClick={() => setFormOpen(true)} type="button">
                <Plus aria-hidden="true" className="h-3 w-3" /> Buat PO
              </button>
            </div>
          </div>
          <div className="mb-1.5 flex min-h-5 shrink-0 items-center justify-between px-3 text-[8px] text-[#8497A5] sm:px-4">
            <span aria-live="polite" data-testid="purchase-order-refresh-feedback">
              {refreshing ? "Memuat ulang daftar..." : refreshed ? "Daftar diperbarui · mode demonstrasi" : ""}
            </span>
            <span className="hidden items-center gap-1 sm:inline-flex">
              <SlidersHorizontal aria-hidden="true" className="h-3 w-3" /> Filter
              <span className="text-[#9AAAB6]">· tidak ada data operasional</span>
            </span>
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-2 px-3 pb-3 sm:px-4 lg:flex-row">
            <div className="flex min-h-[180px] min-w-0 flex-1 flex-col gap-2">
              <PurchaseOrderSearch value={search} onChange={setSearch} />
              <PurchaseOrderTable search={search} />
            </div>
            {showDetail ? (
              <PurchaseOrderDetailPanel
                onClose={() => setShowDetail(false)}
                onOpenDetails={() => setOverlay("details")}
                onOpenHistory={() => setOverlay("history")}
              />
            ) : (
              <button className={`${buttonQuiet} self-start lg:hidden`} data-testid="button-reopen-purchase-order-detail-mobile" onClick={() => setShowDetail(true)} type="button">
                Buka rincian
              </button>
            )}
          </div>
        </main>
      </div>

      {overlay === "history" ? (
        <PurchaseOrderHistoryPreview onClose={() => setOverlay(null)} />
      ) : overlay === "details" ? (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#102D49]/35 p-3 sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) setOverlay(null); }} role="presentation">
          <section aria-label="Detail pesanan pembelian" aria-modal="true" className="w-full max-w-[500px] overflow-hidden rounded-lg border border-[#DCEAF1] bg-white shadow-xl" data-testid="purchase-order-details-overlay" role="dialog">
            <div className="flex items-center justify-between border-b border-[#E5EDF1] px-4 py-3">
              <div><p className="text-[8px] font-bold tracking-[.08em] text-[#078FB5]">RINCIAN PESANAN PEMBELIAN</p><h2 className="mt-0.5 text-[12px] font-bold text-[#102D49]">Detail PO</h2></div>
              <IconButton label="Tutup detail PO" testId="button-close-purchase-order-details" onClick={() => setOverlay(null)}><X aria-hidden="true" className="h-4 w-4" /></IconButton>
            </div>
            <div className="p-4">
              <div className="rounded-md border border-dashed border-[#D9E6EC] bg-[#FAFCFD] px-4 py-6 text-center" data-testid="purchase-order-details-empty-state">
                <FileText aria-hidden="true" className="mx-auto h-5 w-5 text-[#87A9B7]" />
                <h3 className="mt-2 text-[11px] font-semibold text-[#4E667C]">Belum ada dokumen yang dipilih</h3>
                <p className="mx-auto mt-1 max-w-[300px] text-[9px] leading-relaxed text-[#8497A5]">
                  Struktur detail pesanan tersedia, tetapi transaksi dan rincian operasional tidak dimuat dalam preview ini.
                </p>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {["Identitas PO", "Status", "Tanggal PO", "Gudang", "Ringkasan nilai", "Daftar barang"].map((item) => (
                  <div className="rounded border border-[#E5EDF1] px-2.5 py-2 text-[8px] text-[#7890A1]" key={item}>
                    <span className="block font-semibold text-[#526A80]">{item}</span><span className="mt-1 block">Belum tersedia</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-end border-t border-[#E5EDF1] p-3">
              <button className={buttonQuiet} data-testid="button-dismiss-purchase-order-details" onClick={() => setOverlay(null)} type="button">Tutup</button>
            </div>
          </section>
        </div>
      ) : null}
      {formOpen ? <PurchaseOrderForm onClose={() => setFormOpen(false)} /> : null}
    </div>
  );
}

export default PurchaseOrderPreview;
