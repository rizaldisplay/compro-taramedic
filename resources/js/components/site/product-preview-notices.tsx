import { Info, ShieldCheck } from "lucide-react";

const previewFont = "Roboto, Arial, sans-serif";

export function ProductPreviewNotices() {
  return (
    <section
      aria-labelledby="interactive-preview-heading"
      id="product-preview-notices"
      className="mt-5 scroll-mt-24 rounded-[12px] border border-[#D3EAF1] bg-white p-3 sm:p-4"
      data-testid="product-preview-notices"
      style={{ fontFamily: previewFont }}
    >
      <div className="grid divide-y divide-[#DCEAF1] md:grid-cols-3 md:divide-x md:divide-y-0">
        <article
          className="grid grid-cols-[28px_minmax(0,1fr)] gap-2.5 py-3 first:pt-0 last:pb-0 md:px-3 md:py-1 md:first:pl-0 md:last:pr-0"
          data-testid="product-preview-intro"
        >
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#EAF8FC] text-[#01A5D0]">
            <Info aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
          </span>
          <div className="min-w-0">
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <h3
                className="text-[13px] font-bold leading-4 text-[#102D4D]"
                id="interactive-preview-heading"
              >
                Preview Interaktif TARAMEDIC
              </h3>
              <span className="w-fit shrink-0 rounded-full border border-[#B9E7F4] bg-[#F7FCFD] px-2 py-0.5 text-[8px] font-bold tracking-[.07em] text-[#087FA1]">
                PRODUCT PREVIEW
              </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-[1.5] text-[#49647A]">
              Tampilan berasal dari sistem TARAMEDIC yang telah dikembangkan dan disajikan dalam preview interaktif untuk eksplorasi fitur dan pengalaman penggunaan.
            </p>
          </div>
        </article>

        <article
          className="grid grid-cols-[28px_minmax(0,1fr)] gap-2.5 py-3 md:px-3 md:py-1"
          data-testid="product-preview-access"
        >
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#EAF8FC] text-[#01A5D0]">
            <ShieldCheck aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
          </span>
          <div className="min-w-0">
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <h3
                className="text-[13px] font-bold leading-4 text-[#102D4D]"
                id="preview-access-heading"
              >
                Informasi Hak Akses
              </h3>
              <span className="w-fit shrink-0 rounded-full border border-[#B9E7F4] bg-[#EAF8FC] px-2 py-0.5 text-[8px] font-bold tracking-[.07em] text-[#087FA1]">
                SUPER ADMIN
              </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-[1.5] text-[#49647A]">
              Preview menggunakan konfigurasi Super Admin untuk menampilkan seluruh modul. Pada penggunaan operasional, akses disesuaikan dengan role dan permission masing-masing pengguna.
            </p>
          </div>
        </article>

        <article
          className="grid grid-cols-[28px_minmax(0,1fr)] gap-2.5 py-3 last:pb-0 md:px-3 md:py-1 md:last:pr-0"
          data-testid="product-preview-haki"
        >
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#EAF8FC] text-[#01A5D0]">
            <ShieldCheck aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
          </span>
          <div className="min-w-0">
            <h3
              className="text-[13px] font-bold leading-4 text-[#102D4D]"
              id="preview-haki-heading"
            >
              Perlindungan Kekayaan Intelektual
            </h3>
            <p className="mt-1.5 text-[11px] leading-[1.5] text-[#49647A]">
              Seluruh desain UI/UX, elemen visual, aset grafis, dan komponen perangkat lunak TARAMEDIC merupakan karya yang dilindungi oleh ketentuan kekayaan intelektual.
            </p>
            <p className="mt-1.5 text-[11px] leading-[1.5] text-[#102D4D]">
              <strong className="font-extrabold text-[#087FA1]">DILARANG KERAS</strong>{" "}
              menyalin, menggandakan, memodifikasi, atau meniru tanpa izin tertulis dari pemegang hak.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

export function ProductPreviewFrameHeader({ title }: { title: string }) {
  return (
    <div
      className="flex h-9 min-w-0 items-center gap-1 border-b border-[#E4EDF2] bg-white px-2 sm:gap-1.5 sm:px-3"
      data-testid="product-preview-frame-header"
    >
      <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[#D8E9EF]" />
      <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[#D8E9EF]" />
      <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[#D8E9EF]" />
      <span className="ml-1 min-w-0 flex-1 truncate text-[8px] font-medium text-[#71879A] sm:ml-1.5 sm:text-[10px]">
        TARAMEDIC · {title}
      </span>
      <span className="shrink-0 whitespace-nowrap rounded border border-[#B9E7F4] bg-[#EAF8FC] px-1.5 py-1 text-[6px] font-bold leading-none tracking-[.03em] text-[#087FA1] sm:px-2 sm:text-[8px]">
        TARAMEDIC PRODUCT PREVIEW
      </span>
      <span className="shrink-0 whitespace-nowrap rounded bg-[#F3FAFC] px-1.5 py-1 text-[6px] font-medium leading-none text-[#527084] sm:px-2 sm:text-[8px]">
        Dilindungi Hak Cipta
      </span>
    </div>
  );
}
