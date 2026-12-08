import { useState } from "react";
import { LocalizedLink as Link, LocalizedTree } from "@/lib/i18n";
import { ArrowRight, ChevronDown } from "lucide-react";
import { FaqMasterIllustration } from "@/components/site/faq-master-illustration";
import "./home-faq-section.css";

const HOME_FAQ_ITEMS = [
  {
    q: "Bagaimana cara menjadwalkan demonstrasi TARAMEDIC?",
    a: "Permintaan demonstrasi dapat diajukan melalui formulir pada website TARAMEDIC. Informasi fasilitas kesehatan dan kebutuhan sistem digunakan untuk koordinasi serta konfirmasi jadwal.",
  },
  {
    q: "Sejauh mana konfigurasi TARAMEDIC dapat disesuaikan?",
    a: "Konfigurasi sistem dikaji berdasarkan kebutuhan operasional, alur pelayanan, dan ruang lingkup yang disepakati melalui analisis kebutuhan.",
  },
  {
    q: "Berapa lama proses penerapan TARAMEDIC?",
    a: "Durasi implementasi bergantung pada ruang lingkup sistem, kesiapan data, kebutuhan konfigurasi, serta kesiapan pengguna. Estimasi waktu akan dibahas berdasarkan hasil analisis kebutuhan.",
  },
  {
    q: "Bagaimana TARAMEDIC mendukung operasional fasilitas multi-lokasi?",
    a: "Pengelolaan beberapa lokasi dapat disesuaikan berdasarkan struktur organisasi, pembagian kewenangan, dan konfigurasi sistem sesuai ruang lingkup layanan.",
  },
  {
    q: "Bagaimana cakupan integrasi TARAMEDIC dengan sistem eksternal?",
    a: "Integrasi eksternal belum tersedia pada versi TARAMEDIC saat ini. Ketersediaan integrasi bergantung pada persyaratan teknis dan persetujuan masing-masing penyedia layanan.",
  },
];

export function HomeFaqSection({ order }: { order: number }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <LocalizedTree>
    <section
      aria-labelledby="home-faq-title"
      className="tm-home-faq-section py-10 sm:py-12 min-[900px]:pb-6 min-[900px]:pt-10"
      data-testid="home-faq-section"
      id="home-faq"
      style={{ order }}
    >
      <div className="tm-container">
        <div className="grid items-start gap-8 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)] min-[900px]:gap-12">
          <div
            className="min-w-0 min-[900px]:pl-10"
            data-testid="home-faq-intro"
          >
            <p className="tm-eyebrow">BANTUAN PRODUK</p>
            <h2
              className="mt-2 max-w-[370px] text-[28px] font-bold leading-[1.12] text-[#102A43]"
              id="home-faq-title"
            >
              Pertanyaan Umum
            </h2>
            <div className="tm-home-faq-support-group relative mt-4 flow-root">
              <FaqMasterIllustration
                className="relative mx-auto w-full max-w-[380px] sm:max-w-[460px] min-[900px]:left-1/2 min-[900px]:w-[calc(100%+64px)] min-[900px]:max-w-[460px] min-[900px]:-translate-x-1/2"
                dataTestId="image-home-faq"
              />
              <p className="mt-4 max-w-[390px] text-[13px] leading-relaxed text-[#4A6178] sm:text-[14px]">
                Temukan informasi mengenai fitur, penerapan, konfigurasi, dan integrasi TARAMEDIC.
              </p>
              <Link
                className="mt-4 inline-flex min-h-9 items-center justify-center gap-2 rounded-full border border-[#01A5D0] bg-transparent px-5 py-2 text-[12px] font-semibold text-[#01A5D0] transition-colors duration-250 hover:bg-[#01A5D0] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 motion-reduce:transition-none sm:text-[13px]"
                data-testid="link-home-faq-all"
                href="/faq"
              >
                Lihat Semua Pertanyaan
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div
            aria-label="Pertanyaan yang sering diajukan"
            className="min-w-0 space-y-3 min-[900px]:pt-5"
            data-testid="home-faq-accordion"
          >
            {HOME_FAQ_ITEMS.map((item, index) => {
              const expanded = openIndex === index;
              const triggerId = `home-faq-trigger-${index + 1}`;
              const panelId = `home-faq-panel-${index + 1}`;

              return (
                <article
                  className={`overflow-hidden rounded-[16px] border bg-white shadow-[0_4px_14px_-8px_rgba(16,45,73,.25)] transition-all duration-250 motion-reduce:transition-none ${
                    expanded
                      ? "border-[#01A5D0] shadow-[0_8px_20px_-10px_rgba(1,165,208,.24)]"
                      : "border-[#D4E4EE] hover:border-[#A7D8E6] hover:bg-[#FBFEFF] hover:shadow-[0_8px_18px_-10px_rgba(16,45,73,.3)]"
                  }`}
                  data-testid={`home-faq-item-${index + 1}`}
                  key={item.q}
                >
                  <button
                    aria-controls={panelId}
                    aria-expanded={expanded}
                    className="group flex min-h-14 w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-[14px] font-semibold leading-snug text-[#102A43] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01A5D0] sm:px-5"
                    data-testid={`button-home-faq-${index + 1}`}
                    id={triggerId}
                    onClick={() =>
                      setOpenIndex((current) => (current === index ? null : index))
                    }
                    type="button"
                  >
                    <span>{item.q}</span>
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors ${expanded ? "bg-[#DDF3F8]" : "bg-[#EAF8FC] group-hover:bg-[#DDF3F8]"}`}>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 text-[#01A5D0] transition-transform duration-250 motion-reduce:transition-none ${
                          expanded ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>
                  <div
                    aria-hidden={!expanded}
                    aria-labelledby={triggerId}
                    className={`grid transition-[grid-template-rows,opacity] duration-250 motion-reduce:transition-none ${
                      expanded
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                    id={panelId}
                    role="region"
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="mx-4 mb-4 border-l-[3px] border-[#01A5D0] bg-[#F0F9FC] px-3 py-2.5 text-[12px] leading-[1.55] text-[#4A6178] sm:text-[13px]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
    </LocalizedTree>
  );
}
