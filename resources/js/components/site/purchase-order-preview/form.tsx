import { useMemo, useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import {
  buttonPrimary,
  buttonQuiet,
  demoNotice,
  IconButton,
  inputClass,
  labelClass,
  type PurchaseOrderFormState,
  type PurchaseOrderItem,
} from "./shared";

export function PurchaseOrderSummary({
  subtotal,
  discount,
  tax,
  total,
  compact = false,
}: {
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  compact?: boolean;
}) {
  const money = (value: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <section className={`rounded-md border border-[#DCEAF1] bg-[#F8FBFC] ${compact ? "p-2.5" : "p-3"}`} data-testid="purchase-order-summary">
      <h3 className="text-[10px] font-bold text-[#344E67]">Ringkasan Nilai</h3>
      <dl className="mt-2 space-y-1.5 text-[9px]">
        <div className="flex justify-between gap-2 text-[#71869A]"><dt>Subtotal</dt><dd className="font-medium text-[#415A70]">{money(subtotal)}</dd></div>
        <div className="flex justify-between gap-2 text-[#71869A]"><dt>Diskon</dt><dd className="font-medium text-[#415A70]">− {money(discount)}</dd></div>
        <div className="flex justify-between gap-2 text-[#71869A]"><dt>Pajak (PPN)</dt><dd className="font-medium text-[#415A70]">{money(tax)}</dd></div>
        <div className="flex justify-between gap-2 border-t border-[#DCEAF1] pt-2 text-[10px] font-bold text-[#102D49]">
          <dt>Total PO</dt><dd data-testid="purchase-order-total">{money(total)}</dd>
        </div>
      </dl>
    </section>
  );
}

export function PurchaseOrderItemEditor({
  item,
  index,
  onChange,
  onRemove,
  canRemove,
}: {
  item: PurchaseOrderItem;
  index: number;
  onChange: (patch: Partial<PurchaseOrderItem>) => void;
  onRemove: () => void;
  canRemove: boolean;
}) {
  const lineTotal = (Number(item.quantity) || 0) * (Number(item.price) || 0);
  const format = (value: number) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);

  return (
    <div className="grid grid-cols-12 items-end gap-2 rounded-md border border-[#E1EAF0] bg-[#FCFDFE] p-2" data-testid={`purchase-order-item-row-${item.id}`}>
      <label className={`${labelClass} col-span-12 sm:col-span-4`}>
        Produk
        <select className={`${inputClass} w-full`} data-testid={`select-purchase-order-product-${item.id}`} onChange={(event) => onChange({ product: event.target.value })} value={item.product}>
          <option value="">Pilih produk...</option>
          <option disabled value="unavailable">Produk operasional tidak tersedia dalam mode demonstrasi</option>
        </select>
      </label>
      <label className={`${labelClass} col-span-4 sm:col-span-2`}>
        Jumlah
        <input className={`${inputClass} w-full`} data-testid={`input-purchase-order-quantity-${item.id}`} min="0" onChange={(event) => onChange({ quantity: event.target.value })} placeholder="0" step="any" type="number" value={item.quantity} />
      </label>
      <label className={`${labelClass} col-span-4 sm:col-span-2`}>
        Satuan
        <select className={`${inputClass} w-full`} data-testid={`select-purchase-order-unit-${item.id}`} onChange={(event) => onChange({ unit: event.target.value })} value={item.unit}>
          <option value="">Pilih satuan...</option>
          <option disabled value="unavailable">Master satuan tidak tersedia</option>
        </select>
      </label>
      <label className={`${labelClass} col-span-4 sm:col-span-2`}>
        Harga satuan
        <input className={`${inputClass} w-full`} data-testid={`input-purchase-order-price-${item.id}`} min="0" onChange={(event) => onChange({ price: event.target.value })} placeholder="0" step="any" type="number" value={item.price} />
      </label>
      <div className="col-span-10 sm:col-span-1">
        <span className="block text-[8px] font-semibold text-[#8294A2]">Subtotal</span>
        <span className="mt-1 block truncate text-[9px] font-semibold text-[#526A80]" data-testid={`text-purchase-order-line-total-${item.id}`}>{format(lineTotal)}</span>
      </div>
      <div className="col-span-2 flex justify-end sm:col-span-1">
        <IconButton label={`Hapus baris barang ${index + 1}`} testId={`button-remove-purchase-order-item-${item.id}`} disabled={!canRemove} onClick={onRemove}>
          <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
        </IconButton>
      </div>
    </div>
  );
}

export function PurchaseOrderForm({ onClose }: { onClose: () => void }) {
  const [fields, setFields] = useState<PurchaseOrderFormState>({
    supplier: "",
    orderDate: "",
    warehouse: "",
    expectedDate: "",
    notes: "",
    discount: "",
    tax: "",
  });
  const [items, setItems] = useState<PurchaseOrderItem[]>([
    { id: 1, product: "", quantity: "", unit: "", price: "" },
  ]);
  const [notice, setNotice] = useState(false);
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + (Number(item.quantity) || 0) * (Number(item.price) || 0), 0),
    [items],
  );
  const discount = Math.max(0, Number(fields.discount) || 0);
  const tax = Math.max(0, Number(fields.tax) || 0);
  const total = Math.max(0, subtotal - discount) + tax;
  const updateItem = (id: number, patch: Partial<PurchaseOrderItem>) => {
    setItems((current) => current.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };
  const showDemoNotice = () => {
    setNotice(true);
    window.setTimeout(() => setNotice(false), 4500);
  };

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#102D49]/40 p-2 sm:p-5" data-testid="purchase-order-form-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }} role="presentation">
      <section aria-label="Buat pesanan pembelian" aria-modal="true" className="flex max-h-full w-full max-w-[920px] flex-col overflow-hidden rounded-lg border border-[#DCEAF1] bg-white shadow-xl" data-testid="purchase-order-form" role="dialog">
        <div className="flex min-h-11 shrink-0 items-center justify-between border-b border-[#E2EBF0] px-4 py-2.5">
          <div><p className="text-[8px] font-bold tracking-[.1em] text-[#078FB5]">MODE DEMONSTRASI</p><h2 className="text-[13px] font-bold text-[#102D49]">Buat Pesanan Pembelian</h2></div>
          <IconButton label="Tutup form PO" testId="button-close-purchase-order-form" onClick={onClose}><X aria-hidden="true" className="h-4 w-4" /></IconButton>
        </div>
        <form className="min-h-0 flex-1 overflow-y-auto" onSubmit={(event) => { event.preventDefault(); showDemoNotice(); }}>
          <div className="grid gap-3 p-3 sm:p-4">
            <section className="rounded-md border border-[#DCEAF1] bg-white p-3">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <div><h3 className="text-[10px] font-bold text-[#344E67]">Informasi Pesanan</h3><p className="mt-0.5 text-[8px] text-[#8597A4]">Isian bersifat sementara dan tidak tersimpan.</p></div>
                <span className="rounded border border-[#D6EDF4] bg-[#F2FAFC] px-2 py-1 text-[7px] font-semibold text-[#1685A0]">DATA OPERASIONAL TIDAK TERSEDIA</span>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                <label className={`${labelClass} sm:col-span-2`}>Pemasok
                  <select className={`${inputClass} w-full`} data-testid="select-purchase-order-supplier" onChange={(event) => setFields({ ...fields, supplier: event.target.value })} value={fields.supplier}>
                    <option value="">Pilih pemasok...</option><option disabled value="unavailable">Daftar pemasok tidak tersedia dalam mode demonstrasi</option>
                  </select>
                </label>
                <label className={labelClass}>Tanggal PO
                  <input className={`${inputClass} w-full`} data-testid="input-purchase-order-date" onChange={(event) => setFields({ ...fields, orderDate: event.target.value })} type="date" value={fields.orderDate} />
                </label>
                <label className={labelClass}>Gudang
                  <select className={`${inputClass} w-full`} data-testid="select-purchase-order-warehouse" onChange={(event) => setFields({ ...fields, warehouse: event.target.value })} value={fields.warehouse}>
                    <option value="">Pilih gudang...</option><option disabled value="unavailable">Daftar gudang tidak tersedia dalam mode demonstrasi</option>
                  </select>
                </label>
                <label className={labelClass}>Estimasi penerimaan
                  <input className={`${inputClass} w-full`} data-testid="input-purchase-order-expected-date" onChange={(event) => setFields({ ...fields, expectedDate: event.target.value })} type="date" value={fields.expectedDate} />
                </label>
                <label className={`${labelClass} sm:col-span-2 lg:col-span-3`}>Catatan pesanan
                  <input className={`${inputClass} w-full`} data-testid="input-purchase-order-notes" onChange={(event) => setFields({ ...fields, notes: event.target.value })} placeholder="Tambahkan catatan (opsional)" value={fields.notes} />
                </label>
              </div>
              <p className="mt-2 text-[8px] leading-relaxed text-[#8597A4]">Pemilihan pemasok, gudang, dan produk operasional tidak tersedia dalam mode demonstrasi.</p>
            </section>

            <section className="rounded-md border border-[#DCEAF1] bg-white p-3">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <div><h3 className="text-[10px] font-bold text-[#344E67]">Daftar Barang</h3><p className="mt-0.5 text-[8px] text-[#8597A4]">Pilih master barang tidak tersedia; angka dapat disimulasikan secara lokal.</p></div>
                <button className={buttonQuiet} data-testid="button-add-purchase-order-item" onClick={() => setItems((current) => [...current, { id: Date.now(), product: "", quantity: "", unit: "", price: "" }])} type="button">
                  <Plus aria-hidden="true" className="h-3 w-3" /> Tambah barang
                </button>
              </div>
              <div className="space-y-2">
                {items.map((item, index) => (
                  <PurchaseOrderItemEditor
                    canRemove={items.length > 1}
                    index={index}
                    item={item}
                    key={item.id}
                    onChange={(patch) => updateItem(item.id, patch)}
                    onRemove={() => setItems((current) => current.length > 1 ? current.filter((row) => row.id !== item.id) : current)}
                  />
                ))}
              </div>
            </section>

            <section className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_260px]">
              <div className="rounded-md border border-[#DCEAF1] bg-white p-3">
                <h3 className="text-[10px] font-bold text-[#344E67]">Penyesuaian Nilai</h3>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <label className={labelClass}>Diskon (Rp)
                    <input className={`${inputClass} w-full`} data-testid="input-purchase-order-discount" min="0" onChange={(event) => setFields({ ...fields, discount: event.target.value })} placeholder="0" type="number" value={fields.discount} />
                  </label>
                  <label className={labelClass}>Pajak (PPN) (Rp)
                    <input className={`${inputClass} w-full`} data-testid="input-purchase-order-tax" min="0" onChange={(event) => setFields({ ...fields, tax: event.target.value })} placeholder="0" type="number" value={fields.tax} />
                  </label>
                </div>
                <p className="mt-2 text-[8px] text-[#8597A4]">Masukkan nilai pajak secara manual. Nilai pajak default 0 dan tidak dihitung otomatis.</p>
              </div>
              <PurchaseOrderSummary compact subtotal={subtotal} discount={discount} tax={tax} total={total} />
            </section>
          </div>
          <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2EBF0] bg-white px-3 py-2.5 sm:px-4">
            <p className="max-w-[390px] text-[8px] leading-relaxed text-[#6F8799]" data-testid="purchase-order-demo-notice">{demoNotice}</p>
            <div className="flex items-center gap-2">
              <button className={buttonQuiet} data-testid="button-cancel-purchase-order-form" onClick={onClose} type="button">Tutup</button>
              <button className={buttonQuiet} data-testid="button-save-purchase-order-draft" onClick={showDemoNotice} type="button">Simpan Draft</button>
              <button className={buttonPrimary} data-testid="button-submit-purchase-order" type="submit">Ajukan</button>
            </div>
          </div>
        </form>
        {notice ? (
          <div className="absolute bottom-14 left-1/2 z-10 -translate-x-1/2 rounded-md border border-[#B9E7F4] bg-[#EAF8FC] px-3 py-2 text-[9px] font-semibold text-[#087FA1] shadow-md" data-testid="purchase-order-demo-toast" role="status">
            {demoNotice}
          </div>
        ) : null}
      </section>
    </div>
  );
}
