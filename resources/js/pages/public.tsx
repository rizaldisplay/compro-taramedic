import { useState, type MouseEvent } from "react";
import { useParams } from "wouter";
import { LocalizedLink as Link, LocalizedTree, useLocale } from "@/lib/i18n";
import {
  ArrowRight, CheckCircle2, ChevronDown, Info, MessageSquare, Search, FileSearch, Layers, Target, Compass, Gem,
  Type, Palette, Plug, FileBarChart, GitBranch, Image as ImageIcon, Mail, Phone, MapPin, Clock,
  CalendarDays, Users, Stethoscope, Pill, CreditCard, Package, ShoppingCart, ShieldCheck, BarChart3, FlaskConical, Headphones, Building2, Hospital, Box, CircleHelp, Cloud, Server, Handshake, Copyright, Wrench, GraduationCap, Network,
} from "lucide-react";
import { PublicLayout, PageHero, CtaBand, SectionHead } from "@/components/site/layout";
import { LeadForm } from "@/components/site/lead-form";
import { FaqMasterIllustration } from "@/components/site/faq-master-illustration";
import { img } from "@/components/site/brand";
import { SolutionsSelector } from "@/components/site/solutions-selector";
import { ProductEcosystemSections } from "@/components/site/product-ecosystem-sections";
import { CAT_ICONS } from "./home";
import { SOLUTIONS, PRODUCT_CATEGORIES, CUSTOMIZATION, IMPLEMENTATION, ARTICLE_CATEGORIES, DEFAULT_FAQ } from "@/lib/site-data";
import { usePublicContent, meta, metaStr, metaList, paragraphs, formatDate, mediaUrl } from "@/lib/content";
import type { Content } from "@/lib/api-client";

function Body({ text }: { text?: string }) {
  return <div className="tm-prose">{paragraphs(text).map((p, i) => <p key={i} className="whitespace-pre-line">{p}</p>)}</div>;
}

function Skel({ h = "h-40" }: { h?: string }) {
  return <div className={`${h} animate-pulse rounded-xl bg-[#EAF3F8]`} />;
}

function EmptyCta({ title, desc }: { title: string; desc: string }) {
  return (
    <LocalizedTree>
    <div className="rounded-2xl border border-dashed border-[#B9D9E8] bg-[#F7FBFD] px-6 py-14 text-center" data-testid="status-empty">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white shadow-sm"><FileSearch className="h-7 w-7 text-[#01A5D0]" /></div>
      <h3 className="mt-5 text-[19px] font-bold">{title}</h3>
      <p className="mx-auto mt-2 max-w-lg text-[14px] text-[#5B7187]">{desc}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/hubungi-kami" className="inline-flex items-center gap-2 rounded-md bg-[#01A5D0] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0759A6]"><MessageSquare className="h-4 w-4" /> Konsultasikan Kebutuhan Anda</Link>
        <Link href="/request-demo" className="inline-flex items-center gap-2 rounded-md border border-[#01A5D0] px-5 py-2.5 text-sm font-medium text-[#0759A6] hover:bg-white">Request Demo</Link>
      </div>
    </div>
    </LocalizedTree>
  );
}

function ErrorBox({ retry }: { retry: () => void }) {
  return (
    <LocalizedTree>
    <div className="rounded-xl border border-[#F4C7CD] bg-[#FDF3F4] p-6 text-center">
      <p className="text-[14px] text-[#9B2335]">Konten belum dapat dimuat.</p>
      <button onClick={retry} className="mt-3 rounded-md bg-[#0759A6] px-4 py-2 text-sm text-white" data-testid="button-retry">Coba lagi</button>
    </div>
    </LocalizedTree>
  );
}

/* ---------------- SOLUSI ---------------- */
export function SolusiPage() {
  const { find } = usePublicContent();
  const p = find("page", "solusi");
  return (
    <PublicLayout seo={p} title="Solusi" description="Pilih jenis fasilitas dan lingkup pelayanan TARAMEDIC. Status kapabilitas ditampilkan sesuai bukti yang tersedia.">
      <PageHero
        eyebrow="Solusi TARAMEDIC"
        title="Solusi menurut Jenis Fasilitas Kesehatan"
        desc="Pilih Klinik Utama, Klinik Pratama, atau solusi Rumah Sakit SIMRS/HIS. Bidang pelayanan, konfigurasi, dan status kapabilitas ditampilkan terpisah."
      />
      <SolutionsSelector showIntro={false} order={0} />
      <CtaBand />
    </PublicLayout>
  );
}

export function SolusiDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const s = SOLUTIONS.find((x) => x.slug === slug);
  const legacySelections: Record<string, { category: "klinik-utama"; title: string; specialtyIds: string[]; description: string }> = {
    "klinik-spesialis": {
      category: "klinik-utama",
      title: "Klinik Utama",
      specialtyIds: [],
      description: "Klinik spesialis bukan jenis fasilitas terpisah dalam selector ini. Pilih Klinik Utama dan tentukan bidang pelayanan sesuai perizinan.",
    },
    "klinik-gigi": {
      category: "klinik-utama",
      title: "Kedokteran Gigi Spesialistik",
      specialtyIds: ["kedokteran-gigi-spesialistik"],
      description: "Bidang pelayanan kedokteran gigi spesialistik ditampilkan di bawah jenis fasilitas Klinik Utama, bukan sebagai jenis klinik tersendiri.",
    },
    "klinik-mata": {
      category: "klinik-utama",
      title: "Kesehatan Mata",
      specialtyIds: ["kesehatan-mata"],
      description: "Bidang pelayanan kesehatan mata ditampilkan di bawah jenis fasilitas Klinik Utama.",
    },
    "klinik-kulit": {
      category: "klinik-utama",
      title: "Dermatologi, Venereologi, dan Estetika",
      specialtyIds: ["dermatologi-venereologi-estetika"],
      description: "Bidang dermatologi, venereologi, dan estetika ditampilkan sebagai bidang pelayanan, bukan jenis fasilitas.",
    },
    "klinik-jantung": {
      category: "klinik-utama",
      title: "Jantung dan Pembuluh Darah",
      specialtyIds: ["jantung-pembuluh-darah"],
      description: "Bidang pelayanan jantung dan pembuluh darah ditampilkan di bawah jenis fasilitas Klinik Utama.",
    },
    "klinik-anak": {
      category: "klinik-utama",
      title: "Kesehatan Anak",
      specialtyIds: ["kesehatan-anak"],
      description: "Bidang pelayanan kesehatan anak ditampilkan di bawah jenis fasilitas Klinik Utama.",
    },
    "klinik-multi-cabang": {
      category: "klinik-utama",
      title: "Konfigurasi Multi-Cabang",
      specialtyIds: [],
      description: "Multi-cabang adalah kapabilitas sistem, bukan jenis fasilitas atau bidang spesialisasi. Statusnya perlu diverifikasi.",
    },
  };
  const legacy = slug ? legacySelections[slug] : undefined;
  if (!s && !legacy) return <NotFoundPublic />;
  const category = s?.slug === "simrs-his" ? "rumah-sakit" : legacy?.category ?? s?.slug as "klinik-utama" | "klinik-pratama";
  if (!category) return <NotFoundPublic />;
  const title = legacy?.title ?? s?.title ?? "Solusi TARAMEDIC";
  const description = legacy?.description ?? s?.short ?? "";
  const initialSpecialtyIds = legacy?.specialtyIds ?? (s?.slug === "klinik-utama" ? ["kesehatan-mata"] : []);
  const isHospitalSolution = category === "rumah-sakit";
  return (
    <PublicLayout title={title} description={description}>
      <PageHero eyebrow="Solusi TARAMEDIC" title={title} desc={description}>
        <Link href="/solusi" className="mt-6 inline-flex text-sm text-[#0759A6]">Kembali ke semua solusi</Link>
      </PageHero>
      <SolutionsSelector
        key={slug}
        showIntro={false}
        order={0}
        initialCategory={category}
        initialSpecialtyIds={initialSpecialtyIds}
      />
      {!isHospitalSolution && <CtaBand title={`Diskusikan kebutuhan ${title} Anda`} />}
    </PublicLayout>
  );
}

/* ---------------- PRODUK ---------------- */
export function ProdukPage() {
  const { find, byKind } = usePublicContent();
  const p = find("page", "produk");
  return (
    <PublicLayout seo={p} title="Produk" description="Katalog kategori produk TARAMEDIC.">
      <ProductEcosystemSections
        eyebrow="Ekosistem Produk TARAMEDIC"
        title="Ekosistem Teknologi untuk Operasional Klinik"
        desc="Solusi teknologi terintegrasi melalui perangkat lunak dan perangkat pendukung untuk membantu meningkatkan efisiensi pengelolaan fasilitas kesehatan."
        screenshots={byKind("screenshot")}
      />
      <CtaBand />
    </PublicLayout>
  );
}

export function ProdukDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { find, byKind, isLoading, isError, refetch } = usePublicContent();
  const cat = PRODUCT_CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return <NotFoundPublic />;
  const product = find("product", cat.slug) ?? byKind("product").find((x) => metaStr(x, "category") === cat.slug) ?? null;
  const subs = byKind("submodule").filter((x) => metaStr(x, "parent") === cat.slug || metaStr(x, "category") === cat.slug);
  const shots = byKind("screenshot").filter((x) => metaStr(x, "module") === cat.slug || metaStr(x, "module") === cat.title);
  const faqs = byKind("faq").filter((x) => metaStr(x, "category") === cat.slug);
  const I = CAT_ICONS[cat.icon];
  const list = (k: string) => metaList(product, k);
  return (
    <PublicLayout title={product?.title || cat.title} description={product?.excerpt || `Kategori ${cat.title} TARAMEDIC`} seo={product}>
      <PageHero eyebrow="Produk" title={product?.title || cat.title} desc={product?.excerpt}>
        <div className="mt-6 flex items-center gap-3"><I className="h-6 w-6 text-[#01A5D0]" /><Link href="/produk" className="text-sm text-[#0759A6]">Kembali ke katalog</Link></div>
      </PageHero>
      <section className="py-16">
        <div className="tm-container">
          {isLoading ? <div className="space-y-4"><Skel h="h-24" /><Skel /></div>
            : isError ? <ErrorBox retry={() => refetch()} />
            : !product ? <EmptyCta title={`Detail ${cat.title} belum dipublikasikan`} desc="Informasi kategori ini sedang melalui verifikasi dan persetujuan sebelum ditampilkan. Tim kami dapat menjelaskan kapabilitasnya secara langsung." />
            : (
              <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
                <div>
                  <Body text={product.body} />
                  {list("functions").length > 0 && <Block title="Fungsi Utama" items={list("functions")} />}
                  {subs.length > 0 && (
                    <div className="mt-10">
                      <h2 className="text-[22px] font-bold">Submodul</h2>
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {subs.map((s) => <div key={s.id} className="tm-card p-5" data-testid={`card-submodule-${s.id}`}><p className="font-bold">{s.title}</p><p className="mt-1 text-[13px] text-[#5B7187]">{s.excerpt}</p></div>)}
                      </div>
                    </div>
                  )}
                  {list("workflow").length > 0 && (
                    <div className="mt-10"><h2 className="text-[22px] font-bold">Workflow</h2>
                      <ol className="mt-5 space-y-3">{list("workflow").map((w, i) => <li key={w} className="flex gap-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#F1F8FC] text-sm font-bold text-[#0759A6]">{i + 1}</span><span className="pt-1 text-[15px]">{w}</span></li>)}</ol>
                    </div>
                  )}
                  {list("benefits").length > 0 && <Block title="Manfaat" items={list("benefits")} />}
                  {shots.length > 0 && (
                    <div className="mt-10"><h2 className="text-[22px] font-bold">Screenshot Aplikasi</h2>
                      <div className="mt-5 grid gap-4 sm:grid-cols-2">{shots.map((s) => (
                        <figure key={s.id} className="tm-card overflow-hidden"><img src={mediaUrl(s.id)} alt={metaStr(s, "alt") || s.title} loading="lazy" className="aspect-video w-full object-cover" /><figcaption className="p-3 text-[12px] text-[#5B7187]">{metaStr(s, "caption") || s.title}{metaStr(s, "version") ? ` - versi ${metaStr(s, "version")}` : ""}</figcaption></figure>
                      ))}</div>
                    </div>
                  )}
                  {faqs.length > 0 && (
                    <section className="mt-10" aria-labelledby={`product-faq-title-${cat.slug}`}>
                      <h2
                        id={`product-faq-title-${cat.slug}`}
                        className="text-[22px] font-bold"
                      >
                        FREQUENTLY ASKED QUESTIONS (FAQ)
                      </h2>
                      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)] lg:items-start">
                        <div className="flex min-w-0 items-center justify-center rounded-2xl bg-[#F2F9FC] px-3 py-2 sm:px-4">
                          <FaqMasterIllustration
                            className="w-full max-w-[360px]"
                            dataTestId="image-faq-master-product"
                          />
                        </div>
                        <FaqList
                          className="mt-0 space-y-3"
                          items={faqs.map((f) => ({ q: f.title, a: f.body }))}
                        />
                      </div>
                    </section>
                  )}
                </div>
                <aside className="space-y-5">
                  {list("related").length > 0 && (
                    <div className="tm-card p-6"><h3 className="font-bold">Keterkaitan Modul</h3>
                      <ul className="mt-3 space-y-1">{list("related").map((r) => { const c = PRODUCT_CATEGORIES.find((x) => x.title === r || x.slug === r); return <li key={r}>{c ? <Link href={`/produk/${c.slug}`} className="block rounded-md px-3 py-2 text-[14px] hover:bg-[#F1F8FC]">{c.title}</Link> : <span className="block px-3 py-2 text-[14px]">{r}</span>}</li>; })}</ul>
                    </div>
                  )}
                  <div className="rounded-2xl p-6 text-white" style={{ background: "linear-gradient(135deg,#0759A6,#01A5D0)" }}>
                    <h3 className="text-[18px] font-bold">Lihat modul ini secara langsung</h3>
                    <p className="mt-2 text-[14px] text-white/85">Jadwalkan demo bersama tim TARAMEDIC.</p>
                    <Link href="/request-demo" className="mt-5 inline-flex rounded-md bg-white px-4 py-2.5 text-sm font-medium text-[#0759A6]">Request Demo</Link>
                  </div>
                </aside>
              </div>
            )}
        </div>
      </section>
      <CtaBand />
    </PublicLayout>
  );
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <LocalizedTree>
    <div className="mt-10"><h2 className="text-[22px] font-bold">{title}</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">{items.map((x) => <li key={x} className="flex gap-3 text-[15px]"><CheckCircle2 className="h-5 w-5 shrink-0 text-[#01A5D0]" />{x}</li>)}</ul>
    </div>
    </LocalizedTree>
  );
}

function FaqList({
  items,
  className = "mt-5 space-y-3",
}: {
  items: { q: string; a: string }[];
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <LocalizedTree>
    <div className={className}>
      {items.map((f, i) => (
        <div key={f.q + i} className="tm-card overflow-hidden">
          <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium" data-testid={`button-faq-${i}`}>
            {f.q}<ChevronDown className={`h-5 w-5 shrink-0 text-[#01A5D0] transition-transform ${open === i ? "rotate-180" : ""}`} />
          </button>
          {open === i && <p className="px-5 pb-5 text-[14px] leading-relaxed text-[#4A6178] whitespace-pre-line tm-rise">{f.a}</p>}
        </div>
      ))}
    </div>
    </LocalizedTree>
  );
}

const REQUEST_DEMO_FAQ = {
  id: [
    { q: "Apakah demonstrasi TARAMEDIC dikenakan biaya?", a: "Informasi mengenai ketentuan demonstrasi dapat diperoleh melalui koordinasi dengan tim TARAMEDIC." },
    { q: "Apakah demonstrasi dapat dilakukan secara online?", a: "Ya. Demonstrasi dapat dikoordinasikan secara daring melalui platform pertemuan virtual yang disepakati." },
    { q: "Apakah tersedia demonstrasi langsung di lokasi fasilitas?", a: "Demonstrasi on-site dapat diajukan dengan menyampaikan informasi lokasi. Pelaksanaannya menyesuaikan koordinasi dan konfirmasi tim TARAMEDIC." },
    { q: "Apakah demonstrasi dapat difokuskan pada modul tertentu?", a: "Ya. Kebutuhan dan modul prioritas dapat disampaikan melalui formulir agar tim dapat mempersiapkan materi demonstrasi secara lebih relevan." },
    { q: "Apakah pengiriman formulir berarti jadwal langsung terkonfirmasi?", a: "Tidak. Pengiriman formulir merupakan permintaan demonstrasi. Tim TARAMEDIC akan menghubungi melalui nomor WhatsApp yang dicantumkan untuk koordinasi dan konfirmasi jadwal." },
    { q: "Bagaimana jika fasilitas belum memiliki sistem informasi?", a: "Permintaan demonstrasi tetap dapat diajukan. Informasi mengenai tahap operasional dan kebutuhan digitalisasi akan menjadi dasar pembahasan." },
    { q: "Bagaimana jika fasilitas sudah menggunakan sistem lain?", a: "Demonstrasi tetap dapat diajukan untuk mengeksplorasi kemampuan TARAMEDIC dan mengevaluasi kesesuaian sistem dengan kebutuhan operasional." },
  ],
  en: [
    { q: "Is there a fee for a TARAMEDIC demonstration?", a: "Details about demonstration terms can be discussed with the TARAMEDIC team." },
    { q: "Can the demonstration be held online?", a: "Yes. An online demonstration can be coordinated through an agreed virtual meeting platform." },
    { q: "Can the demonstration take place at the facility?", a: "An on-site demonstration can be requested by providing the location. Delivery depends on coordination and confirmation with the TARAMEDIC team." },
    { q: "Can the demonstration focus on specific modules?", a: "Yes. Priority requirements and modules can be listed in the form so the team can prepare relevant demonstration materials." },
    { q: "Does submitting the form confirm the schedule?", a: "No. The form submits a demonstration request. The TARAMEDIC team will contact the listed WhatsApp number to coordinate and confirm the schedule." },
    { q: "Can a facility request a demonstration without an information system?", a: "Yes. Information about the facility's operating stage and digitalization requirements will guide the discussion." },
    { q: "Can a facility request a demonstration while using another system?", a: "Yes. The demonstration can help explore TARAMEDIC capabilities and evaluate how the system fits operational requirements." },
  ],
};

/* ---------------- KUSTOMISASI ---------------- */
const CUST_ICONS = [GitBranch, Type, Layers, FileBarChart, Palette, Plug];
export function KustomisasiPage() {
  const { find } = usePublicContent();
  const p = find("page", "kustomisasi");
  return (
    <PublicLayout seo={p} title="Kustomisasi">
      <PageHero eyebrow="Kustomisasi" title={p?.title || "Disesuaikan dengan Cara Klinik Anda Bekerja"} desc={p?.excerpt || "Ruang lingkup penyesuaian dibahas bersama dan dikonfirmasi setelah kelayakan teknisnya dikaji."} />
      <section className="py-16">
        <div className="tm-container">
          {p?.body && <div className="mb-10 max-w-3xl"><Body text={p.body} /></div>}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CUSTOMIZATION.map((c, i) => { const I = CUST_ICONS[i]; return (
              <div key={c.title} className="tm-card p-6"><I className="h-8 w-8 text-[#01A5D0]" strokeWidth={1.5} /><h3 className="mt-4 text-[18px] font-bold">{c.title}</h3><p className="mt-2 text-[14px] text-[#5B7187] leading-relaxed">{c.desc}</p></div>); })}
          </div>
          <div className="mt-10 rounded-xl border-l-4 border-[#01A5D0] bg-[#F1F8FC] p-5 text-[14px] text-[#3E5468]">Setiap permintaan kustomisasi dikaji kelayakan teknis, dampak, dan estimasinya terlebih dahulu. TARAMEDIC tidak menjanjikan kustomisasi sebelum kajian tersebut dikonfirmasi.</div>
        </div>
      </section>
      <CtaBand />
    </PublicLayout>
  );
}

/* ---------------- IMPLEMENTASI ---------------- */
export function ImplementasiPage() {
  const { find } = usePublicContent();
  const p = find("page", "implementasi");
  return (
    <PublicLayout seo={p} title="Implementasi">
      <PageHero eyebrow="Implementasi" title={p?.title || "Tahapan Implementasi yang Terukur"} desc={p?.excerpt || "Sembilan tahap yang membantu klinik beralih ke sistem baru secara terencana."} />
      <section className="py-16">
        <div className="tm-container max-w-4xl">
          {p?.body && <div className="mb-10"><Body text={p.body} /></div>}
          <ol className="relative border-l-2 border-[#CFE7F2] ml-5">
            {IMPLEMENTATION.map((s, i) => (
              <li key={s.title} className="relative pl-10 pb-10 last:pb-0 tm-rise" style={{ animationDelay: `${i * 0.05}s` }}>
                <span className="absolute -left-[21px] top-0 grid h-10 w-10 place-items-center rounded-full bg-[#01A5D0] text-[14px] font-bold text-white ring-4 ring-white">{i + 1}</span>
                <h3 className="pt-1.5 text-[19px] font-bold">{s.title}</h3>
                <p className="mt-1.5 text-[15px] text-[#5B7187]">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand />
    </PublicLayout>
  );
}

export function HargaPage() {
  const locale = useLocale();
  const { find } = usePublicContent();
  const p = find("page", "harga");
  const copy = (id: string, en: string) => locale === "en" ? en : id;
  const pageSeo = p ? {
    ...p,
    metadata: {
      ...meta(p),
      seoTitle: copy("Skema Pengadaan", "Procurement Scheme"),
      metaTitle: copy("Skema Pengadaan", "Procurement Scheme"),
      seoDescription: copy(
        "Pahami pilihan paket SIMKT, opsi infrastruktur yang memerlukan assessment, model komersial, layanan implementasi, dan perangkat TARAMEDIC.",
        "Compare TARAMEDIC system packages, infrastructure options subject to assessment, commercial models, implementation services, and supporting hardware.",
      ),
      metaDescription: copy(
        "Pahami pilihan paket SIMKT, opsi infrastruktur yang memerlukan assessment, model komersial, layanan implementasi, dan perangkat TARAMEDIC.",
        "Compare TARAMEDIC system packages, infrastructure options subject to assessment, commercial models, implementation services, and supporting hardware.",
      ),
    },
  } : null;
  const packages = [
    {
      name: "Clinic",
      intro: "Paket operasional inti untuk layanan klinik rawat jalan.",
      icon: Hospital,
      features: ["Pendaftaran dan penjadwalan", "Mesin dan layar antrean", "EMR perawat dan dokter", "Diagnosis dan tindakan", "Resep elektronik dan Farmasi", "Kasir dan pembayaran", "Persediaan dasar", "Laporan operasional"],
    },
    {
      name: "Clinic Pro",
      intro: "Pengelolaan layanan, logistik, dan kontrol operasional lebih luas.",
      icon: Layers,
      recommended: true,
      features: ["Pendaftaran dan penjadwalan", "Mesin dan layar antrean", "EMR perawat dan dokter", "Diagnosis dan tindakan", "Resep elektronik dan Farmasi", "Kasir dan pembayaran", "Persediaan dasar", "Laporan operasional", "Pengadaan dan pembelian", "Transaksi data dan pemasok", "Alur persetujuan (approval)", "Persediaan lebih lengkap", "Laporan manajemen lebih luas"],
    },
    {
      name: "Enterprise",
      intro: "Solusi khusus berdasarkan kebutuhan dan asesmen fasilitas.",
      icon: Building2,
      features: ["Cakupan modul sesuai kebutuhan", "Kustomisasi fitur dan alur kerja", "Konfigurasi dan implementasi khusus", "Evaluasi kebutuhan integrasi", "Pendampingan implementasi", "Prioritas dukungan teknis sesuai SLA", "Penawaran komersial khusus"],
    },
  ];
  const moduleRows = [
    { icon: Users, label: "Administrasi Pasien", detail: "(Pendaftaran, Penjadwalan, Rujukan)", clinic: "yes", pro: "yes", enterprise: "assessment" },
    { icon: CalendarDays, label: "Antrean", detail: "(Mesin dan Layar Antrean)", clinic: "yes", pro: "yes", enterprise: "assessment" },
    { icon: Stethoscope, label: "Pelayanan Klinis", detail: "(Perawat, Dokter, Diagnosis, Tindakan)", clinic: "yes", pro: "yes", enterprise: "assessment" },
    { icon: Pill, label: "Farmasi & Resep Elektronik", detail: "", clinic: "yes", pro: "yes", enterprise: "assessment" },
    { icon: CreditCard, label: "Kasir & Pembayaran", detail: "", clinic: "yes", pro: "yes", enterprise: "assessment" },
    { icon: Package, label: "Persediaan (Stok & Inventori)", detail: "", clinic: "basic", pro: "full", enterprise: "assessment" },
    { icon: ShoppingCart, label: "Pengadaan & Pembelian", detail: "", clinic: "no", pro: "yes", enterprise: "assessment" },
    { icon: ShieldCheck, label: "Persetujuan (Approval)", detail: "", clinic: "no", pro: "yes", enterprise: "assessment" },
    { icon: BarChart3, label: "Laporan", detail: "", clinic: "operational", pro: "management", enterprise: "assessment" },
  ];
  const faqs = [
    {
      q: copy("Apa perbedaan paket Clinic, Clinic Pro, dan Enterprise?", "What is the difference between Clinic, Clinic Pro, and Enterprise?"),
      a: copy("Perbedaannya terutama pada cakupan modul dan ruang lingkup sistem. Gunakan tabel perbandingan sebagai panduan awal; cakupan Enterprise dikonfirmasi melalui assessment kebutuhan fasilitas.", "The plans differ mainly in module coverage and system scope. Use the comparison table as a guide; Enterprise scope is confirmed through a facility needs assessment."),
    },
    {
      q: copy("Apa perbedaan Cloud dan On-Premise?", "What is the difference between Cloud and On-Premise?"),
      a: copy("Cloud merujuk pada lingkungan infrastruktur cloud, sedangkan On-Premise merujuk pada server di lingkungan fasilitas atau pusat data pilihan. Implementasi keduanya memerlukan assessment teknis dan kesepakatan layanan.", "Cloud refers to a cloud infrastructure environment, while On-Premise refers to servers at a facility or a selected data center. Both require technical assessment and an agreed service scope."),
    },
    {
      q: copy("Apakah Cloud dan On-Premise tersedia untuk seluruh paket?", "Are Cloud and On-Premise available for every plan?"),
      a: copy("Belum dapat diasumsikan. Status kedua opsi adalah Perlu Assessment; kompatibilitas paket, arsitektur, kebutuhan konektivitas, dan ketentuan layanan perlu dikonfirmasi terlebih dahulu.", "This cannot be assumed. Both options require assessment; plan compatibility, architecture, connectivity needs, and service terms must be confirmed first."),
    },
    {
      q: copy("Apa perbedaan MTP, White Label, dan Lisensi Permanen?", "What is the difference between MTP, White Label, and a Perpetual License?"),
      a: copy("MTP adalah kerja sama layanan teknologi berdasarkan kontrak. White Label merupakan lisensi penggunaan 12 bulan dengan opsi branding sesuai kesepakatan. Lisensi Permanen memberikan hak penggunaan sesuai versi dan ruang lingkup kontrak. Ketentuan rinci mengikuti penawaran resmi.", "MTP is a contract-based technology services partnership. White Label is a 12-month use license with an optional agreed branding arrangement. A Perpetual License grants use rights for the version and scope in the contract. Details follow the formal proposal."),
    },
    {
      q: copy("Apakah MTP menggunakan pembagian omzet klinik?", "Does MTP involve sharing clinic revenue?"),
      a: copy("Tidak. MTP bukan skema pembagian omzet pelayanan medis. Komponen dan mekanisme layanan ditetapkan dalam kontrak.", "No. MTP is not a revenue-sharing arrangement for clinical services. Service components and terms are defined in the contract."),
    },
    {
      q: copy("Apakah White Label dapat menggunakan branding fasilitas kesehatan?", "Can White Label use a healthcare facility's branding?"),
      a: copy("Opsi branding dapat dibahas dan disepakati dalam ketentuan komersial. Hak cipta aplikasi tetap pada PT Padat Karya Teknologi.", "A branding option can be discussed and agreed in the commercial terms. Application copyright remains with PT Padat Karya Teknologi."),
    },
    {
      q: copy("Apakah Lisensi Permanen berarti kepemilikan aplikasi berpindah?", "Does a Perpetual License transfer ownership of the application?"),
      a: copy("Tidak. Lisensi permanen adalah hak penggunaan sesuai versi dan ruang lingkup kontrak, bukan pengalihan kepemilikan atau hak cipta aplikasi.", "No. A perpetual license grants use rights for the version and contract scope; it does not transfer application ownership or copyright."),
    },
    {
      q: copy("Apakah source code termasuk dalam lisensi?", "Is source code included in the license?"),
      a: copy("Source code tidak termasuk secara otomatis. Ketentuan hak penggunaan mengikuti kontrak dan penawaran yang disepakati.", "Source code is not included automatically. Usage rights are governed by the agreed contract and proposal."),
    },
    {
      q: copy("Apakah hosting dan maintenance sudah termasuk?", "Are hosting and maintenance included?"),
      a: copy("Cakupannya bergantung pada model lisensi atau layanan dan kontrak. Kebutuhan hosting, backup, maintenance, pembaruan, serta dukungan teknis perlu dirinci dalam penawaran.", "Coverage depends on the license or service model and contract. Hosting, backup, maintenance, updates, and technical support should be specified in the proposal."),
    },
    {
      q: copy("Apakah TARAMEDIC Kios Q termasuk dalam paket SIMKT?", "Is TARAMEDIC Kios Q included in a SIMKT package?"),
      a: copy("Tidak. Kios Q merupakan perangkat keras pendukung dengan penawaran terpisah berdasarkan spesifikasi dan kebutuhan implementasi.", "No. Kios Q is supporting hardware offered separately according to specifications and implementation needs."),
    },
    {
      q: copy("Bagaimana cara memperoleh penawaran resmi?", "How can I receive a formal proposal?"),
      a: copy("Hubungi tim TARAMEDIC untuk membahas kebutuhan fasilitas, cakupan paket, opsi infrastruktur, dan model komersial. Penawaran disusun setelah ruang lingkup dan kebutuhan dinilai.", "Contact the TARAMEDIC team to discuss facility needs, package scope, infrastructure options, and commercial models. A proposal is prepared after reviewing scope and requirements."),
    },
    {
      q: copy("Bagaimana mekanisme implementasi sistem?", "How does system implementation work?"),
      a: copy("Tahapan implementasi ditetapkan berdasarkan assessment, kesiapan fasilitas, dan ruang lingkup yang disepakati. Migrasi, pelatihan, integrasi, serta layanan tambahan dibahas secara terpisah sesuai kebutuhan.", "Implementation steps are defined based on assessment, facility readiness, and agreed scope. Migration, training, integrations, and additional services are discussed separately as needed."),
    },
  ];
  const cloudEvaluationItems = [
    copy("Lingkungan server berbasis cloud perlu dikonfirmasi.", "Cloud-based server environment requires confirmation."),
    copy("Akses melalui jaringan dan kebutuhan konektivitas perlu dinilai.", "Network access and connectivity requirements need assessment."),
    copy("Kapasitas mengikuti hasil penilaian beban dan kebutuhan penggunaan.", "Capacity follows assessment of workload and usage needs."),
    copy("Cakupan pengelolaan server ditetapkan melalui kontrak.", "Server management scope is defined in the contract."),
    copy("Kebijakan backup dan pemulihan perlu disepakati.", "Backup and recovery policies require agreement."),
    copy("Pemeliharaan dan pembaruan mengikuti ketentuan layanan yang disepakati.", "Maintenance and updates follow agreed service terms."),
  ];
  const onPremEvaluationItems = [
    copy("Lingkungan server dan tanggung jawab pengelolaannya ditentukan bersama.", "Server environment and management responsibilities are agreed together."),
    copy("Arsitektur jaringan dan kebutuhan konektivitas harus dinilai.", "Network architecture and connectivity needs must be assessed."),
    copy("Kapasitas server ditinjau berdasarkan pengguna dan beban sistem.", "Server capacity is reviewed against user count and system workload."),
    copy("Kebijakan backup ditentukan berdasarkan kesepakatan.", "Backup policy is determined by agreement."),
    copy("Pemeliharaan server mengikuti pembagian tanggung jawab.", "Server maintenance follows the agreed allocation of responsibilities."),
    copy("Kebutuhan konektivitas dan pembaruan sistem memerlukan evaluasi.", "Connectivity requirements and system updates require evaluation."),
  ];
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [expandedPackages, setExpandedPackages] = useState<Record<string, boolean>>({});
  const [showAllPricingFaqs, setShowAllPricingFaqs] = useState(false);
  const visiblePricingFaqCount = 7;
  const additionalPricingFaqs = faqs.slice(visiblePricingFaqCount);
  const activePackageColumns: string[] = selectedPackage === "Clinic"
    ? ["clinic"]
    : selectedPackage === "Clinic Pro"
      ? ["clinic", "pro"]
      : selectedPackage === "Enterprise"
        ? ["clinic", "pro", "enterprise"]
        : [];
  const isPackageColumnActive = (column: string) => activePackageColumns.includes(column);
  const scrollToSection = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${id}`);
    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  };
  const moduleValue = (value: string, moduleLabel: string) => {
    if (value === "yes") return <CheckCircle2 aria-label="Termasuk dalam cakupan" className="mx-auto h-4 w-4 text-[#11B6A3]" />;
    if (value === "no") return <span className="text-[#7D8D9C]">—</span>;
    if (value === "basic") return <span className="rounded-full bg-[#E7F5F8] px-2 py-1 text-[10px] font-semibold text-[#277A8B]">Dasar</span>;
    if (value === "full") return <span className="rounded-full bg-[#E5F7EF] px-2 py-1 text-[10px] font-semibold text-[#267A56]">Lengkap</span>;
    if (value === "operational") return <span className="text-[10px]">Operasional dasar</span>;
    if (value === "management") return <span className="text-[10px]">Manajemen lebih luas</span>;
    return <AssessmentTooltip moduleLabel={moduleLabel} />;
  };
  return (
    <PublicLayout title={copy("Skema Pengadaan TARAMEDIC", "TARAMEDIC Procurement Scheme")} description={copy("Pilihan paket sistem, opsi infrastruktur, serta model pengadaan sesuai karakteristik fasilitas pelayanan kesehatan.", "System packages, infrastructure options, and procurement models for healthcare facilities.")} seo={pageSeo}>
      <div className="overflow-hidden">
        <section className="relative isolate overflow-hidden border-b border-[#DCEAF1] bg-[#F1FAFD]">
          <img
            src="/img/pricing-hero-wide.png"
            alt=""
            aria-hidden="true"
            width={1776}
            height={592}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 hidden h-full w-full object-cover object-right lg:block"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#F1FAFD]/95 via-[#F1FAFD]/55 to-transparent lg:block" />
          <div className="tm-container relative z-10 grid grid-cols-1 items-center gap-y-4 py-7 md:py-8 lg:min-h-[380px] lg:py-8 xl:min-h-[420px] 2xl:min-h-[440px]">
            <div className="contents lg:flex lg:max-w-[540px] lg:flex-col lg:justify-center">
              <div className="order-1 relative z-10 max-w-[590px]">
                <p className="tm-eyebrow font-bold">{copy("SKEMA PENGADAAN TARAMEDIC", "TARAMEDIC PROCUREMENT SCHEME")}</p>
                <h1 className="mt-3 text-[30px] font-bold leading-[1.12] tracking-[-.5px] text-[#102D49] sm:text-[38px] md:text-[36px] lg:text-[40px]" data-testid="text-page-title">{copy("Pilihan Skema Pengadaan SIMKT TARAMEDIC", "TARAMEDIC SIMKT Procurement Options")}</h1>
                <p className="mt-4 max-w-[560px] text-[14px] leading-[1.65] text-[#334D63] sm:text-[15px]">{copy("Pilihan paket sistem, opsi infrastruktur, serta model pengadaan sesuai karakteristik fasilitas pelayanan kesehatan.", "System packages, infrastructure options, and procurement models for healthcare facilities.")}</p>
              </div>
              <div className="order-4 mt-2 flex flex-wrap gap-2 lg:mt-5">
                <a href="#pilihan-paket" onClick={scrollToSection("pilihan-paket")} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-[#01A5D0] px-4 py-2 text-[12px] font-bold text-white transition hover:bg-[#078FB4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0759A6] motion-reduce:transition-none" data-testid="link-pricing-see-packages">
                  {copy("Lihat Pilihan Paket", "View Package Options")}<ArrowRight className="h-4 w-4" />
                </a>
                <a href="#opsi-infrastruktur" onClick={scrollToSection("opsi-infrastruktur")} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-[#01A5D0] bg-white/85 px-4 py-2 text-[12px] font-bold text-[#087C9A] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0759A6] motion-reduce:transition-none" data-testid="link-pricing-infrastructure">
                  {copy("Pelajari Opsi Infrastruktur", "Explore Infrastructure Options")}<ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            <div className="order-2 -mx-5 w-[calc(100%+2.5rem)] sm:-mx-8 sm:w-[calc(100%+4rem)] lg:hidden">
              <img src="/img/pricing-hero-wide.png" alt="Ilustrasi laptop dengan dashboard sistem klinik TARAMEDIC dan ikon layanan kesehatan." width={1776} height={592} fetchPriority="high" decoding="async" className="block h-auto w-full object-contain" />
            </div>
          </div>
        </section>

        <section id="pilihan-paket" className="tm-surface scroll-mt-28 py-8 sm:py-10">
          <div className="tm-container">
            <div className="mb-6 text-center">
              <p className="tm-eyebrow font-bold">{copy("PILIHAN PAKET SIMKT", "SIMKT PACKAGE OPTIONS")}</p>
              <h2 className="mt-1 text-[25px] font-bold leading-tight text-[#102D49] sm:text-[30px]">{copy("Paket Sistem TARAMEDIC", "TARAMEDIC System Packages")}</h2>
              <p className="mt-1 text-[13px] text-[#526A83]">{copy("Pilihan cakupan modul dan fitur berdasarkan skala fasilitas serta ruang lingkup implementasi.", "Module and feature coverage options based on facility scale and implementation scope.")}</p>
            </div>
            <div className="grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
              {packages.map((pack) => {
                const Icon = pack.icon;
                const packageSlug = pack.name.toLowerCase().replace(/\s+/g, "-");
                const isEnterprisePackage = pack.name === "Enterprise";
                const isSelected = selectedPackage === pack.name;
                const showAllFeatures = Boolean(expandedPackages[pack.name]);
                const visibleFeatures = showAllFeatures || isEnterprisePackage ? pack.features : pack.features.slice(0, 5);
                const featureListId = `package-features-${packageSlug}`;
                return (
                  <article
                    key={pack.name}
                    onClick={(event) => {
                      if (event.target instanceof Element && event.target.closest("button, a")) return;
                      setSelectedPackage(pack.name);
                    }}
                    className={`relative flex cursor-pointer flex-col rounded-xl border px-4 pb-4 pt-5 shadow-[0_8px_24px_-18px_rgba(7,89,166,.35)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-[#73CFE1] hover:shadow-[0_16px_36px_-16px_rgba(1,165,208,.45)] active:translate-y-0 focus-within:ring-2 focus-within:ring-[#01A5D0]/20 motion-reduce:transform-none motion-reduce:transition-none ${pack.name === "Enterprise" ? "md:col-span-2 lg:col-span-1" : ""} ${isSelected ? "border-[#01A5D0] bg-[#F4FBFE] ring-2 ring-[#01A5D0]/25" : "border-[#DCEAF1] bg-white"}`}
                    data-testid={`card-package-${packageSlug}`}
                  >
                    {pack.recommended && <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#01A5D0] px-3 py-1 text-[10px] font-bold text-white shadow-sm">{copy("Rekomendasi", "Recommended")}</span>}
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      aria-label={`${isSelected ? "Paket dipilih" : "Pilih paket"} ${pack.name}`}
                      onClick={() => setSelectedPackage(pack.name)}
                      className="flex w-full items-center justify-between gap-3 rounded-lg text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01A5D0]"
                      data-testid={`button-select-package-${packageSlug}`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-[#E8F8FC] text-[#01A5D0]"><Icon className="h-7 w-7" strokeWidth={1.8} /></span>
                        <span className="min-w-0"><span className="block text-[10px] font-bold uppercase tracking-wide text-[#516A80]">TARAMEDIC</span><span className="block text-[20px] font-bold leading-tight text-[#102D49]">{pack.name}</span></span>
                      </span>
                      {isSelected && <span className="shrink-0 rounded-full bg-[#01A5D0] px-2.5 py-1 text-[10px] font-bold text-white">Paket Dipilih</span>}
                    </button>
                    <p className="mt-2 min-h-[38px] text-[12px] leading-relaxed text-[#4A6178]">{pack.intro}</p>
                    <ul id={featureListId} className={`mt-3 flex-1 ${isEnterprisePackage ? "space-y-2" : `space-y-[6px] overflow-hidden transition-[max-height] duration-200 ease-out motion-reduce:transition-none ${showAllFeatures ? "max-h-[650px]" : "max-h-[200px]"}`}`}>
                      {visibleFeatures.map((feature) => <li key={feature} className={`flex items-start gap-2 ${isEnterprisePackage ? "text-[12px]" : "text-[11px]"} leading-snug text-[#243E53]`}><CheckCircle2 className="mt-px h-4 w-4 shrink-0 text-[#078FA0]" />{feature}</li>)}
                    </ul>
                    {pack.features.length > 5 && !isEnterprisePackage && (
                      <button
                        type="button"
                        aria-expanded={showAllFeatures}
                        aria-controls={featureListId}
                        onClick={() => setExpandedPackages((current) => ({ ...current, [pack.name]: !current[pack.name] }))}
                        className="mt-2 inline-flex min-h-8 items-center gap-1 self-start rounded px-1 text-[11px] font-semibold text-[#087C9A] underline decoration-[#9ACFDA] underline-offset-2 hover:text-[#0759A6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#01A5D0]"
                        data-testid={`button-toggle-package-features-${packageSlug}`}
                      >
                        {showAllFeatures ? "Tampilkan Lebih Sedikit" : "Lihat Semua Fitur"}
                        <ChevronDown aria-hidden="true" className={`h-3.5 w-3.5 transition-transform duration-200 ${showAllFeatures ? "rotate-180" : ""} motion-reduce:transition-none`} />
                      </button>
                    )}
                    <p className="mt-3 border-t border-[#EAF1F5] pt-2 text-[10px] leading-relaxed text-[#718397]">{isEnterprisePackage ? "Lingkup kustomisasi, prioritas dukungan, dan ketentuan layanan ditetapkan melalui asesmen serta kesepakatan kerja sama." : "Lingkup paket dikonfirmasi melalui konsultasi dan asesmen kebutuhan."}</p>
                    <Link href={`/hubungi-kami?paket=${encodeURIComponent(pack.name)}`} data-testid={`link-package-consult-${packageSlug}`} className={`mt-3 inline-flex min-h-9 items-center justify-center gap-2 rounded-md border px-3 py-2 text-[11px] font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0759A6] motion-reduce:transition-none ${pack.recommended ? "border-[#01A5D0] bg-[#01A5D0] text-white hover:bg-[#078FB4]" : "border-[#01A5D0] bg-white text-[#087C9A] hover:bg-[#EAF8FC]"}`}>
                        {locale === "en" ? `Discuss the ${pack.name} plan` : `Konsultasikan Paket ${pack.name}`}<ArrowRight className="h-4 w-4" />
                    </Link>
                  </article>
                );
              })}
            </div>
            <div
              role="note"
              className="mt-4 flex items-center gap-3 rounded-2xl bg-[#EAF6FB] px-4 py-3.5 sm:px-5 sm:py-4"
            >
              <Info
                aria-hidden="true"
                className="h-6 w-6 shrink-0 text-[#01A5D0]"
                strokeWidth={1.8}
              />
              <p className="text-[13px] leading-[1.65] text-[#526A83] sm:text-[14px]">
                {copy("Pemilihan paket menentukan cakupan sistem. Opsi infrastruktur dan model pengadaan dibahas berdasarkan kesiapan teknis serta kesepakatan komersial.", "Package selection defines system scope. Infrastructure options and procurement models are discussed based on technical readiness and commercial agreement.")}
              </p>
            </div>
          </div>
        </section>

        <section id="perbandingan-fitur" className="scroll-mt-28 bg-white py-8 sm:py-10">
          <div className="tm-container">
            <div className="mb-5">
              <p className="tm-eyebrow font-bold">Perbandingan Fitur</p>
              <h2 className="mt-1 text-[24px] font-bold leading-tight text-[#102D49] sm:text-[29px]">Cakupan Modul Setiap Paket</h2>
              <p className="mt-1 text-[13px] text-[#526A83]">Bandingkan ketersediaan modul pada setiap paket TARAMEDIC.</p>
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_250px]">
              <div className="min-w-0">
                <p className="mb-2 flex items-center gap-2 text-[11px] text-[#526A83] lg:hidden" data-testid="text-pricing-table-scroll-hint">
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-[#078FAF]" />
                  Geser tabel ke samping untuk melihat semua paket.
                </p>
                <div className="min-w-0 overflow-hidden rounded-lg border border-[#D6E4EE]">
                  <div className="overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01A5D0]" tabIndex={0} role="region" aria-label="Tabel perbandingan paket. Gulir horizontal untuk melihat semua paket">
                  <table className="w-full min-w-[650px] border-collapse text-left text-[11px]">
                    <thead className="bg-[#078FAF] text-white">
                      <tr>
                        <th scope="col" className="w-[40%] px-3 py-2.5 font-bold">Kelompok Modul</th>
                        <th scope="col" className={`px-3 py-2.5 text-center font-bold transition-colors duration-200 motion-reduce:transition-none ${isPackageColumnActive("clinic") ? "bg-[#056F8A]" : ""}`}>Clinic</th>
                        <th scope="col" className={`px-3 py-2.5 text-center font-bold transition-colors duration-200 motion-reduce:transition-none ${isPackageColumnActive("pro") ? "bg-[#056F8A]" : ""}`}>Clinic Pro</th>
                        <th scope="col" className={`px-3 py-2.5 text-center font-bold transition-colors duration-200 motion-reduce:transition-none ${isPackageColumnActive("enterprise") ? "bg-[#056F8A]" : ""}`}>Enterprise</th>
                      </tr>
                    </thead>
                    <tbody>
                      {moduleRows.map((row, i) => {
                        return <tr key={row.label} className={i % 2 ? "bg-[#F4FAFC]" : "bg-white"}>
                          <th scope="row" className="border-t border-[#E0EBF0] px-3 py-[7px] font-semibold text-[#203C51]"><span className="flex items-center gap-2"><row.icon className="h-4 w-4 shrink-0 text-[#079CB9]" /><span>{row.label}{row.detail && <small className="block font-normal text-[#698095]">{row.detail}</small>}</span></span></th>
                          {[["clinic", row.clinic], ["pro", row.pro], ["enterprise", row.enterprise]].map(([key, value]) => <td key={key} className={`border-l border-t border-[#E0EBF0] px-2 py-[7px] text-center text-[#314B60] transition-colors duration-200 motion-reduce:transition-none ${isPackageColumnActive(key) ? "bg-[#E8F8FC] font-semibold" : ""}`}>{moduleValue(value, row.label)}</td>)}
                        </tr>;
                      })}
                    </tbody>
                  </table>
                  </div>
                </div>
              </div>
              <aside className="space-y-3">
                <div className="rounded-xl border border-[#DCEAF1] bg-white p-4 shadow-sm">
                  <div className="flex items-center gap-2"><Box className="h-6 w-6 text-[#078FAF]" /><div><h3 className="text-[14px] font-bold text-[#102D49]">Modul Tambahan</h3><p className="text-[10px] text-[#60778A]">Informasi modul tambahan, biaya, dan status ketersediaan dapat diperoleh melalui tim TARAMEDIC.</p></div></div>
                  <div className="mt-3 rounded-lg border border-[#E0EDF2] bg-[#F2F9FB] p-3">
                    <div className="flex items-center justify-between gap-2"><span className="flex items-center gap-2 text-[12px] font-bold text-[#203C51]"><FlaskConical className="h-4 w-4 text-[#01A5D0]" />Laboratorium</span><span className="rounded-full bg-[#FFF2C9] px-2 py-1 text-[9px] font-bold text-[#8B6814]">Bersyarat</span></div>
                    <p className="mt-2 text-[10px] leading-relaxed text-[#526A83]">Calon modul tambahan setelah validasi kesiapan operasional, perangkat, dan akses.</p>
                  </div>
                  <div className="mt-3 rounded-lg bg-[#E5F6FB] p-3">
                    <p className="flex items-center gap-2 text-[11px] font-bold text-[#167B96]"><MessageSquare className="h-4 w-4" />Catatan</p>
                    <p className="mt-1 text-[10px] leading-relaxed text-[#405A6E]">Radiologi belum ditawarkan sebagai fitur aktif. Cakupan dan kesiapan operasional perlu asesmen dan dikonfirmasi.</p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="opsi-infrastruktur" className="scroll-mt-28 bg-[#F3F9FB] py-9 sm:py-12">
          <div className="tm-container">
            <div className="mx-auto mb-6 max-w-2xl text-center">
              <p className="tm-eyebrow font-bold">{copy("OPSI INFRASTRUKTUR", "INFRASTRUCTURE OPTIONS")}</p>
              <h2 className="mt-2 text-[25px] font-bold leading-tight text-[#102D49] sm:text-[30px]">{copy("Pilih Model Infrastruktur TARAMEDIC", "Choose a TARAMEDIC Infrastructure Model")}</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-[#526A83]">{copy("Pertimbangan deployment bergantung pada kapasitas teknologi, arsitektur jaringan, kebijakan pengelolaan data, dan kesiapan fasilitas kesehatan.", "Deployment considerations depend on technology capacity, network architecture, data management policies, and facility readiness.")}</p>
            </div>
            <div className="grid items-stretch gap-4 lg:grid-cols-2">
              <article className="flex flex-col overflow-hidden rounded-xl border border-[#B9E1EC] bg-white shadow-[0_10px_28px_-22px_rgba(7,89,166,.5)]">
                <div className="flex items-start gap-3 border-b border-[#DCEEF3] bg-[#EAF8FC] p-4 sm:p-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-white text-[#078FAF] shadow-sm"><Cloud aria-hidden="true" className="h-7 w-7" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-bold tracking-[.15em] text-[#078FAF]">{copy("CLOUD INFRASTRUCTURE", "CLOUD INFRASTRUCTURE")}</p>
                    <h3 className="mt-1 text-[20px] font-bold leading-tight text-[#102D49]">TARAMEDIC Cloud</h3>
                    <p className="mt-1 text-[11px] font-semibold text-[#367286]">{copy("Managed Cloud Infrastructure", "Managed Cloud Infrastructure")}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#D6B86D] bg-[#FFF8E6] px-2.5 py-1 text-[9px] font-bold text-[#785E20]" data-testid="status-cloud-assessment">{copy("Perlu Assessment", "Assessment Required")}</span>
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <p className="text-[12px] leading-relaxed text-[#435C70]">{copy("Pendekatan sistem pada infrastruktur cloud dapat dievaluasi sesuai konfigurasi teknis, cakupan pengelolaan server dan database, serta ketentuan kontrak.", "A cloud infrastructure approach can be evaluated against technical configuration, server and database management scope, and contract terms.")}</p>
                  <DeploymentEvaluationAccordion
                    id="cloud-evaluation"
                    items={cloudEvaluationItems}
                    tone="cloud"
                    label={copy("Lihat Detail Evaluasi", "View Evaluation Details")}
                    countLabel={copy(`${cloudEvaluationItems.length} aspek evaluasi`, `${cloudEvaluationItems.length} evaluation aspects`)}
                  />
                  <div className="mt-4 rounded-lg border border-[#D9EDF2] bg-[#F5FBFD] p-3">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-[#087C9A]">{copy("Rekomendasi Penerapan", "Recommended Deployment")}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#435C70]">{copy("Fasilitas yang ingin mengevaluasi infrastruktur cloud tanpa menjadikan pengadaan server aplikasi lokal sebagai prasyarat utama. Kelayakan tetap memerlukan assessment.", "Facilities evaluating a cloud infrastructure approach without making local application-server procurement the primary prerequisite. Feasibility still requires assessment.")}</p>
                  </div>
                  <div className="mt-auto pt-4">
                    <Link href="/hubungi-kami" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-[#01A5D0] bg-white px-3 py-2 text-[11px] font-bold text-[#087C9A] transition hover:bg-[#EAF8FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01A5D0]" data-testid="link-consult-cloud">{copy("Konsultasikan Cloud Deployment", "Discuss Cloud Deployment")}<ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </div>
              </article>

              <article className="flex flex-col overflow-hidden rounded-xl border border-[#C9DED5] bg-white shadow-[0_10px_28px_-22px_rgba(16,66,53,.35)]">
                <div className="flex items-start gap-3 border-b border-[#DFECE5] bg-[#F0F7F3] p-4 sm:p-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-white text-[#39745B] shadow-sm"><Server aria-hidden="true" className="h-7 w-7" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-bold tracking-[.15em] text-[#39745B]">{copy("ON-PREMISE INFRASTRUCTURE", "ON-PREMISE INFRASTRUCTURE")}</p>
                    <h3 className="mt-1 text-[20px] font-bold leading-tight text-[#102D49]">TARAMEDIC On-Premise</h3>
                    <p className="mt-1 text-[11px] font-semibold text-[#557867]">{copy("Local Server Infrastructure", "Local Server Infrastructure")}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#D6B86D] bg-[#FFF8E6] px-2.5 py-1 text-[9px] font-bold text-[#785E20]" data-testid="status-onprem-assessment">{copy("Perlu Assessment", "Assessment Required")}</span>
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <p className="text-[12px] leading-relaxed text-[#435C70]">{copy("Penempatan server di lingkungan fasilitas atau pusat data pilihan hanya dapat dipertimbangkan setelah assessment arsitektur dan dependensi sistem.", "Server placement at a facility or selected data center can only be considered after assessing system architecture and dependencies.")}</p>
                  <DeploymentEvaluationAccordion
                    id="onprem-evaluation"
                    items={onPremEvaluationItems}
                    tone="onprem"
                    label={copy("Lihat Detail Evaluasi", "View Evaluation Details")}
                    countLabel={copy(`${onPremEvaluationItems.length} aspek evaluasi`, `${onPremEvaluationItems.length} evaluation aspects`)}
                  />
                  <div className="mt-4 rounded-lg border border-[#DFECE5] bg-[#F7FAF8] p-3">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-[#39745B]">{copy("Rekomendasi Penerapan", "Recommended Deployment")}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#435C70]">{copy("Fasilitas dengan infrastruktur server sendiri atau kebutuhan kontrol lingkungan teknologi khusus, dengan kelayakan yang harus dinilai terlebih dahulu.", "Facilities with their own server infrastructure or specific technology-environment controls, subject to prior feasibility assessment.")}</p>
                  </div>
                  <div className="mt-auto pt-4">
                    <Link href="/hubungi-kami" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-[#6A9D84] bg-white px-3 py-2 text-[11px] font-bold text-[#32664F] transition hover:bg-[#F0F7F3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39745B]" data-testid="link-consult-onprem">{copy("Konsultasikan On-Premise Deployment", "Discuss On-Premise Deployment")}<ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </div>
              </article>
            </div>
            <p className="mt-4 rounded-lg border border-[#DCEAF1] bg-white px-4 py-3 text-[10px] leading-relaxed text-[#526A83]">{copy("Cloud dan On-Premise berstatus Perlu Assessment; keduanya bukan pernyataan kesiapan layanan maupun jaminan kompatibilitas dengan semua paket. Dependensi teknis, termasuk database, penyimpanan objek, autentikasi, sesi, dan konektivitas eksternal, harus dievaluasi sebelum kesepakatan.", "Cloud and On-Premise are marked Assessment Required; neither status represents service readiness or guarantees compatibility with every plan. Technical dependencies—including database, object storage, authentication, sessions, and external connectivity—must be evaluated before agreement.")}</p>
          </div>
        </section>

        <section id="model-komersial" className="scroll-mt-28 bg-white py-9 sm:py-12">
          <div className="tm-container">
            <div className="mb-6 max-w-2xl">
              <p className="tm-eyebrow font-bold">{copy("MODEL KOMERSIAL", "COMMERCIAL MODELS")}</p>
              <h2 className="mt-2 text-[25px] font-bold leading-tight text-[#102D49] sm:text-[30px]">{copy("Pilihan Model Pengadaan TARAMEDIC", "TARAMEDIC Procurement Models")}</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-[#526A83]">{copy("Mekanisme transaksi, hak penggunaan lisensi, dan layanan ditentukan berdasarkan model serta kesepakatan komersial.", "Transaction structure, license usage rights, and services are defined by the selected model and commercial agreement.")}</p>
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
              <article className="flex flex-col rounded-xl border border-[#DCEAF1] bg-[#F7FBFD] p-4 sm:p-5">
                <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-lg bg-[#E4F5F9] text-[#087FA1]"><Handshake className="h-5 w-5" /></span><span className="text-[10px] font-bold tracking-[.14em] text-[#668092]">01</span></div>
                <h3 className="mt-4 text-[17px] font-bold leading-tight text-[#102D49]">Managed Technology Partnership (MTP)</h3>
                <p className="mt-2 text-[11px] font-semibold leading-relaxed text-[#087C9A]">{copy("Kerja Sama Penyediaan dan Pengelolaan Teknologi", "Technology Provision and Management Partnership")}</p>
                <p className="mt-3 text-[11px] leading-relaxed text-[#526A83]">{copy("Kerja sama penyediaan platform TARAMEDIC beserta layanan implementasi, pengelolaan infrastruktur, pemeliharaan, dan dukungan teknologi berdasarkan kontrak.", "A partnership for the TARAMEDIC platform and contract-defined implementation, infrastructure management, maintenance, and technology support.")}</p>
                <ul className="mt-4 space-y-2 text-[11px] text-[#344D61]">
                  {[copy("Biaya implementasi awal.", "Initial implementation fee."), copy("Management Fee bulanan.", "Monthly management fee."), copy("Usage Fee berdasarkan jumlah kunjungan.", "Usage fee based on visit volume."), copy("Minimum Monthly Commitment (MMC).", "Minimum Monthly Commitment (MMC).")].map((item) => <li key={item} className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-[#078FAF]" />{item}</li>)}
                </ul>
                <div className="mt-4 rounded-md border-l-2 border-[#01A5D0] bg-white px-3 py-2 text-[10px] leading-relaxed text-[#526A83]">{copy("PT Padat Karya Teknologi menyediakan dan mengelola platform teknologi TARAMEDIC. Fasilitas kesehatan menggunakan sistem sesuai ruang lingkup kontrak dan tetap bertanggung jawab atas penyelenggaraan pelayanan medis. Model ini bukan skema pembagian omzet pelayanan medis.", "PT Padat Karya Teknologi provides and manages the TARAMEDIC technology platform. The healthcare facility uses the system within the contract scope and remains responsible for delivering medical services. This is not a medical-service revenue-sharing model.")}</div>
                <Link href="/hubungi-kami" className="mt-auto pt-5 inline-flex min-h-10 items-center gap-2 text-[11px] font-bold text-[#087C9A] hover:text-[#0759A6]" data-testid="link-consult-mtp">{copy("Konsultasikan Model MTP", "Discuss the MTP Model")}<ArrowRight className="h-4 w-4" /></Link>
              </article>
              <article className="flex flex-col rounded-xl border border-[#DCEAF1] bg-white p-4 shadow-[0_8px_24px_-22px_rgba(7,89,166,.4)] sm:p-5">
                <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-lg bg-[#EAF8FC] text-[#087FA1]"><Palette className="h-5 w-5" /></span><span className="text-[10px] font-bold tracking-[.14em] text-[#668092]">02</span></div>
                <h3 className="mt-4 text-[17px] font-bold leading-tight text-[#102D49]">White Label</h3>
                <p className="mt-2 text-[11px] font-semibold leading-relaxed text-[#087C9A]">{copy("Lisensi Penggunaan dengan Opsi Branding", "Usage License with Branding Option")}</p>
                <p className="mt-3 text-[11px] leading-relaxed text-[#526A83]">{copy("Lisensi penggunaan TARAMEDIC selama 12 bulan, dengan opsi identitas atau branding fasilitas sesuai kesepakatan komersial.", "A 12-month TARAMEDIC use license, with an optional facility identity or branding arrangement as commercially agreed.")}</p>
                <ul className="mt-4 space-y-2 text-[11px] text-[#344D61]">
                  {[copy("Perpanjangan berdasarkan kesepakatan.", "Renewal by agreement."), copy("Opsi branding sesuai ketentuan kontrak.", "Branding option subject to contract terms."), copy("Hak cipta aplikasi tetap pada PT Padat Karya Teknologi.", "Application copyright remains with PT Padat Karya Teknologi."), copy("Source code tidak termasuk.", "Source code is not included."), copy("Hosting, backup, maintenance, update, dan dukungan mengikuti ketentuan lisensi atau layanan.", "Hosting, backup, maintenance, updates, and support follow license or service terms.")].map((item) => <li key={item} className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-[#078FAF]" />{item}</li>)}
                </ul>
                <Link href="/hubungi-kami" className="mt-auto pt-5 inline-flex min-h-10 items-center gap-2 text-[11px] font-bold text-[#087C9A] hover:text-[#0759A6]" data-testid="link-consult-white-label">{copy("Konsultasikan White Label", "Discuss White Label")}<ArrowRight className="h-4 w-4" /></Link>
              </article>
              <article className="flex flex-col rounded-xl border border-[#DCEAF1] bg-white p-4 shadow-[0_8px_24px_-22px_rgba(7,89,166,.4)] sm:p-5">
                <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-lg bg-[#EAF8FC] text-[#087FA1]"><Copyright className="h-5 w-5" /></span><span className="text-[10px] font-bold tracking-[.14em] text-[#668092]">03</span></div>
                <h3 className="mt-4 text-[17px] font-bold leading-tight text-[#102D49]">{copy("Lisensi Permanen", "Perpetual License")}</h3>
                <p className="mt-2 text-[11px] font-semibold leading-relaxed text-[#087C9A]">{copy("Pembelian Hak Penggunaan Lisensi", "Purchase of License Usage Rights")}</p>
                <p className="mt-3 text-[11px] leading-relaxed text-[#526A83]">{copy("Hak penggunaan TARAMEDIC secara permanen sesuai versi, modul, dan ruang lingkup yang disepakati dalam kontrak.", "Perpetual usage rights for TARAMEDIC according to the version, modules, and scope agreed in the contract.")}</p>
                <ul className="mt-4 space-y-2 text-[11px] text-[#344D61]">
                  {[copy("Hak penggunaan sesuai versi dan ruang lingkup kontrak.", "Usage rights follow the contracted version and scope."), copy("Hak cipta aplikasi tetap pada PT Padat Karya Teknologi.", "Application copyright remains with PT Padat Karya Teknologi."), copy("Source code tidak termasuk secara otomatis.", "Source code is not included automatically."), copy("Update sistem mengikuti kesepakatan layanan.", "System updates follow the service agreement."), copy("Hosting, backup, maintenance, dan dukungan teknis dapat diatur terpisah.", "Hosting, backup, maintenance, and technical support can be arranged separately.")].map((item) => <li key={item} className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-[#078FAF]" />{item}</li>)}
                </ul>
                <Link href="/hubungi-kami" className="mt-auto pt-5 inline-flex min-h-10 items-center gap-2 text-[11px] font-bold text-[#087C9A] hover:text-[#0759A6]" data-testid="link-consult-perpetual">{copy("Konsultasikan Lisensi Permanen", "Discuss a Perpetual License")}<ArrowRight className="h-4 w-4" /></Link>
              </article>
            </div>
            <p className="mt-4 text-[10px] leading-relaxed text-[#60778A]">{copy("Ketentuan hak, layanan, dan pengadaan akhir mengikuti kontrak serta penawaran yang disepakati. Tidak ada nominal harga yang ditampilkan pada halaman ini.", "Final rights, services, and procurement terms follow the agreed contract and proposal. No public pricing is displayed on this page.")}</p>
          </div>
        </section>

        <section id="perbandingan-model" className="scroll-mt-28 bg-[#F3F9FB] py-9 sm:py-12">
          <div className="tm-container">
            <div className="mb-5">
              <p className="tm-eyebrow font-bold">{copy("PERBANDINGAN MODEL", "MODEL COMPARISON")}</p>
              <h2 className="mt-2 text-[25px] font-bold leading-tight text-[#102D49] sm:text-[30px]">{copy("Perbedaan Model Pengadaan", "Procurement Model Differences")}</h2>
              <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-[#526A83]">{copy("Bandingkan mekanisme lisensi, layanan, dan pembayaran. Opsi infrastruktur dijelaskan secara terpisah di atas.", "Compare license, service, and payment structures. Infrastructure options are described separately above.")}</p>
            </div>
            <p className="mb-2 flex items-center gap-2 text-[11px] text-[#526A83] sm:hidden"><ArrowRight className="h-4 w-4 text-[#078FAF]" />{copy("Geser tabel ke samping untuk melihat seluruh kolom.", "Scroll horizontally to view all columns.")}</p>
            <div className="overflow-hidden rounded-lg border border-[#D6E4EE] bg-white">
              <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={copy("Tabel perbandingan model komersial", "Commercial model comparison table")}>
                <table className="w-full min-w-[760px] border-collapse text-left text-[10px] sm:text-[11px]">
                  <thead className="bg-[#078FAF] text-white"><tr>
                    <th scope="col" className="w-[23%] px-3 py-3 font-bold">{copy("Komponen", "Component")}</th>
                    <th scope="col" className="px-3 py-3 font-bold">MTP</th>
                    <th scope="col" className="px-3 py-3 font-bold">White Label</th>
                    <th scope="col" className="px-3 py-3 font-bold">{copy("Lisensi Permanen", "Perpetual License")}</th>
                  </tr></thead>
                  <tbody>
                    {[
                      [copy("Pola komersial", "Commercial model"), copy("Layanan teknologi", "Technology services"), copy("Lisensi 12 bulan", "12-month license"), copy("Lisensi permanen", "Perpetual license")],
                      [copy("Masa penggunaan", "Usage term"), copy("Sesuai kontrak", "As contracted"), copy("12 bulan, dapat diperpanjang", "12 months, renewable"), copy("Sesuai versi dan ruang lingkup kontrak", "Per contracted version and scope")],
                      [copy("Implementasi", "Implementation"), copy("Berdasarkan kontrak", "As contracted"), copy("Sesuai penawaran", "As proposed"), copy("Sesuai penawaran", "As proposed")],
                      [copy("Biaya bulanan", "Monthly fees"), copy("MMC dan Usage Fee", "MMC and usage fee"), copy("Berdasarkan lisensi atau layanan", "Per license or service"), copy("Layanan tambahan jika disepakati", "Additional services if agreed")],
                      [copy("Branding", "Branding"), copy("Sesuai kesepakatan", "As agreed"), copy("Opsi branding", "Branding option"), copy("Sesuai kesepakatan", "As agreed")],
                      [copy("Hak cipta aplikasi", "Application copyright"), ...Array(3).fill(copy("Tetap pada PT Padat Karya Teknologi", "Remains with PT Padat Karya Teknologi"))],
                      [copy("Source code", "Source code"), copy("Tidak termasuk secara otomatis", "Not included automatically"), copy("Tidak termasuk", "Not included"), copy("Tidak termasuk", "Not included")],
                      [copy("Hosting dan backup", "Hosting and backup"), copy("Berdasarkan kontrak", "As contracted"), copy("Berdasarkan kontrak layanan", "Per service contract"), copy("Dapat diatur terpisah", "May be arranged separately")],
                      [copy("Maintenance dan update", "Maintenance and updates"), copy("Berdasarkan kontrak layanan", "Per service contract"), copy("Berdasarkan lisensi atau layanan", "Per license or service"), copy("Berdasarkan kesepakatan", "As agreed")],
                      [copy("Dukungan teknis", "Technical support"), copy("Sesuai SLA", "Per SLA"), copy("Sesuai SLA", "Per SLA"), copy("Sesuai SLA atau kontrak terpisah", "Per SLA or separate contract")],
                    ].map((row, i) => <tr key={row[0]} className={i % 2 ? "bg-[#F4FAFC]" : "bg-white"}>
                      <th scope="row" className="border-t border-[#E0EBF0] px-3 py-2.5 font-semibold text-[#203C51]">{row[0]}</th>
                      {row.slice(1).map((value, col) => <td key={col} className="border-l border-t border-[#E0EBF0] px-3 py-2.5 leading-relaxed text-[#405A6E]">{value}</td>)}
                    </tr>)}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="mt-3 text-[10px] leading-relaxed text-[#60778A]">{copy("Ketentuan akhir mengikuti kontrak, ruang lingkup, dan penawaran yang disepakati.", "Final terms follow the agreed contract, scope, and proposal.")}</p>
          </div>
        </section>

        <section id="layanan-tambahan" className="scroll-mt-28 bg-white py-9 sm:py-12">
          <div className="tm-container grid gap-6 lg:grid-cols-[.78fr_1.22fr] lg:items-center">
            <div>
              <p className="tm-eyebrow font-bold">{copy("LAYANAN IMPLEMENTASI", "IMPLEMENTATION SERVICES")}</p>
              <h2 className="mt-2 text-[25px] font-bold leading-tight text-[#102D49] sm:text-[30px]">{copy("Implementasi dan Layanan Teknologi", "Implementation and Technology Services")}</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-[#526A83]">{copy("Layanan tambahan ditentukan berdasarkan ruang lingkup pekerjaan, kapasitas infrastruktur, serta kebutuhan implementasi.", "Additional services are scoped according to the work, infrastructure capacity, and implementation needs.")}</p>
              <p className="mt-4 rounded-lg border border-[#DCEAF1] bg-[#F5FAFC] p-3 text-[11px] leading-relaxed text-[#526A83]">{copy("Biaya layanan tambahan ditetapkan berdasarkan ruang lingkup pekerjaan dan kebutuhan implementasi. Layanan tidak otomatis termasuk dalam setiap model pengadaan.", "Additional service fees are determined by work scope and implementation needs. Services are not automatically included in every procurement model.")}</p>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {[
                [Wrench, copy("Instalasi dan konfigurasi awal", "Initial installation and configuration")],
                [Network, copy("Migrasi data", "Data migration")],
                [GraduationCap, copy("Pelatihan pengguna", "User training")],
                [Layers, copy("Pengembangan atau penyesuaian modul", "Module development or customization")],
                [Plug, copy("Integrasi pihak ketiga", "Third-party integrations")],
                [Building2, copy("Penambahan cabang", "Additional branches")],
                [Cloud, copy("Cloud hosting dan backup", "Cloud hosting and backup")],
                [GitBranch, copy("Maintenance dan system update", "Maintenance and system updates")],
                [Headphones, copy("Premium technical support", "Premium technical support")],
              ].map(([Icon, label]) => {
                const ServiceIcon = Icon as typeof Wrench;
                return <li key={label as string} className="flex min-h-12 items-center gap-3 rounded-lg border border-[#DCEAF1] bg-[#FAFCFD] px-3 py-2.5 text-[11px] font-medium leading-relaxed text-[#344D61]"><ServiceIcon className="h-4 w-4 shrink-0 text-[#078FAF]" />{label as string}</li>;
              })}
            </ul>
          </div>
        </section>

        <section id="kios-q" className="scroll-mt-28 border-y border-[#DCEAF1] bg-[#F3F9FB] py-9 sm:py-12">
          <div className="tm-container">
            <div className="mb-5">
              <p className="tm-eyebrow font-bold">{copy("PERANGKAT PENDUKUNG", "SUPPORTING HARDWARE")}</p>
              <h2 className="mt-2 text-[25px] font-bold leading-tight text-[#102D49] sm:text-[30px]">{copy("Perangkat Pendukung TARAMEDIC", "TARAMEDIC Supporting Hardware")}</h2>
            </div>
            <article className="grid overflow-hidden rounded-xl border border-[#DCEAF1] bg-white lg:grid-cols-[1fr_.88fr]">
              <div className="flex flex-col justify-center p-5 sm:p-7">
                <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-lg bg-[#EAF8FC] text-[#078FAF]"><Box className="h-6 w-6" /></span><div><p className="text-[9px] font-bold tracking-[.15em] text-[#078FAF]">{copy("HARDWARE PENAWARAN TERPISAH", "SEPARATELY OFFERED HARDWARE")}</p><h3 className="text-[21px] font-bold text-[#102D49]">TARAMEDIC Kios Q</h3></div></div>
                <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-[#526A83]">{copy("Perangkat kios mandiri untuk pendaftaran pasien, pengambilan nomor antrean, dan pencetakan tiket antrean.", "A self-service kiosk device for patient registration, queue number issuance, and queue ticket printing.")}</p>
                <p className="mt-3 max-w-xl border-l-2 border-[#01A5D0] pl-3 text-[11px] leading-relaxed text-[#60778A]">{copy("Perangkat keras ditawarkan secara terpisah dari lisensi SIMKT berdasarkan spesifikasi dan kebutuhan implementasi. Detail spesifikasi perlu dikonfirmasi oleh tim.", "Hardware is offered separately from the SIMKT license according to specifications and implementation needs. Specific details should be confirmed with the team.")}</p>
                <Link href="/produk#kios-q-detail" className="mt-5 inline-flex min-h-10 w-fit items-center justify-center gap-2 rounded-md bg-[#01A5D0] px-4 py-2 text-[11px] font-bold text-white transition hover:bg-[#078FB4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0759A6]" data-testid="link-kios-q-detail">{copy("Lihat TARAMEDIC Kios Q", "View TARAMEDIC Kios Q")}<ArrowRight className="h-4 w-4" /></Link>
              </div>
              <figure className="flex min-h-[220px] items-center justify-center border-t border-[#E7EFF3] bg-white p-4 sm:p-6 lg:border-l lg:border-t-0">
                <img
                  src={`/images/products/mesin-kios-q/master/kios-q-official-front.png`}
                  alt={copy("Tampilan resmi TARAMEDIC Kios Q tampak depan.", "Official TARAMEDIC Kios Q front view.")}
                  loading="lazy"
                  className="max-h-[340px] w-full object-contain"
                  data-testid="img-pricing-kios-q"
                />
              </figure>
            </article>
          </div>
        </section>

        <section id="faq-pengadaan" className="scroll-mt-28 tm-procurement-faq-surface py-9 sm:py-12">
          <div className="tm-container grid gap-6 md:grid-cols-[.8fr_1.2fr] md:items-start">
            <div className="min-w-0">
              <div className="flex gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-[#01A5D0] text-[#078FAF]"><CircleHelp className="h-7 w-7" /></span>
                <div>
                  <p className="tm-eyebrow font-bold">{copy("INFORMASI PENGADAAN", "PROCUREMENT INFORMATION")}</p>
                  <h2 className="mt-1 text-[24px] font-bold leading-tight text-[#102D49]">{copy("Pertanyaan Seputar Skema Pengadaan", "Procurement Scheme Questions")}</h2>
                </div>
              </div>
              <p className="mt-3 max-w-xs text-[12px] leading-relaxed text-[#526A83]">
                {copy("Informasi paket, opsi deployment, hak lisensi, layanan, dan penawaran resmi.", "Information on packages, deployment options, license rights, services, and formal proposals.")}
              </p>
              <FaqMasterIllustration
                className="mx-auto mt-4 w-full max-w-[380px]"
                dataTestId="image-faq-master-procurement"
              />
            </div>
            <div className="space-y-2" data-testid="list-pricing-faq">
              {faqs.slice(0, visiblePricingFaqCount).map((faq, i) => (
                <PriceFaq key={faq.q} item={faq} index={i} />
              ))}
              {additionalPricingFaqs.length > 0 && (
                <>
                  <div className="overflow-hidden rounded-lg border border-[#DCEAF1] bg-white shadow-[0_4px_12px_-10px_rgba(7,89,166,.35)]">
                    <button
                      type="button"
                      aria-expanded={showAllPricingFaqs}
                      aria-controls="pricing-faq-additional-list"
                      id="pricing-faq-list-toggle"
                      onClick={() => setShowAllPricingFaqs((open) => !open)}
                      data-testid="button-toggle-pricing-faq-list"
                      className="flex min-h-10 w-full items-center justify-between gap-3 px-4 py-2 text-left text-[12px] font-medium text-[#213B50] hover:bg-[#F7FBFD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#01A5D0]"
                    >
                      <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
                        <span>
                          {showAllPricingFaqs
                            ? copy("Tutup Daftar Pertanyaan", "Hide Question List")
                            : copy("Lihat Semua Pertanyaan", "View All Questions")}
                        </span>
                        <span className="rounded-full bg-[#EAF8FC] px-2 py-0.5 text-[10px] font-semibold text-[#087F9F]">
                          {copy(
                            `${additionalPricingFaqs.length} pertanyaan tambahan`,
                            `${additionalPricingFaqs.length} additional questions`,
                          )}
                        </span>
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-[#01A5D0] transition-transform duration-200 motion-reduce:transition-none ${
                          showAllPricingFaqs ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                  <div
                    id="pricing-faq-additional-list"
                    role="region"
                    aria-labelledby="pricing-faq-list-toggle"
                    aria-hidden={!showAllPricingFaqs}
                    inert={!showAllPricingFaqs}
                    data-testid="panel-pricing-faq-additional-list"
                    className={`grid overflow-hidden transition-[grid-template-rows,margin-top,opacity] duration-200 ease-out motion-reduce:transition-none ${
                      showAllPricingFaqs
                        ? "mt-2 grid-rows-[1fr] opacity-100"
                        : "mt-0 grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="space-y-2">
                        {additionalPricingFaqs.map((faq, i) => (
                          <PriceFaq
                            key={faq.q}
                            item={faq}
                            index={i + visiblePricingFaqCount}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        <section className="px-4 pb-9 pt-7 sm:px-6 sm:pb-12">
          <div className="relative mx-auto flex max-w-[1200px] flex-col gap-4 overflow-hidden rounded-xl bg-gradient-to-r from-[#078FAF] via-[#078AA6] to-[#01A5D0] px-5 py-6 text-white shadow-[0_12px_30px_-18px_rgba(7,89,166,.55)] sm:flex-row sm:items-center sm:px-7">
            <div className="absolute right-0 top-0 h-full w-1/3 opacity-20" aria-hidden="true"><div className="absolute -right-8 -top-14 h-52 w-52 rounded-full border border-white/80 shadow-[0_0_0_18px_rgba(255,255,255,.15),0_0_0_40px_rgba(255,255,255,.1)]" /></div>
            <div className="relative flex items-center gap-3 sm:w-[30%]"><Headphones className="h-9 w-9 shrink-0" /><div><p className="text-[9px] font-bold tracking-[.15em] text-white/80">{copy("KONSULTASI PENGADAAN", "PROCUREMENT CONSULTATION")}</p><h2 className="mt-1 text-[19px] font-bold leading-tight">{copy("Temukan Skema Pengadaan TARAMEDIC", "Find the Right TARAMEDIC Procurement Model")}</h2></div></div>
            <p className="relative flex-1 border-l border-white/40 pl-4 text-[12px] leading-relaxed text-white/90">{copy("Diskusikan pilihan paket sistem, opsi infrastruktur, serta model pengadaan berdasarkan karakteristik fasilitas kesehatan.", "Discuss system packages, infrastructure options, and procurement models for your healthcare facility.")}</p>
            <div className="relative flex shrink-0 flex-col gap-2 sm:flex-row">
              <Link href="/hubungi-kami" data-testid="link-pricing-final-consult" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-white px-4 py-2 text-[11px] font-bold text-[#087B99] transition hover:bg-[#E8F8FC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{copy("Konsultasikan Skema Pengadaan", "Discuss Procurement Options")}<ArrowRight className="h-4 w-4" /></Link>
              <Link href="/hubungi-kami" data-testid="link-pricing-final-contact" className="inline-flex min-h-10 items-center justify-center rounded-md border border-white/70 px-4 py-2 text-[11px] font-bold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{copy("Hubungi Tim TARAMEDIC", "Contact the TARAMEDIC Team")}</Link>
            </div>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}

function DeploymentEvaluationAccordion({
  id,
  items,
  tone,
  label,
  countLabel,
}: {
  id: string;
  items: string[];
  tone: "cloud" | "onprem";
  label: string;
  countLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const isCloud = tone === "cloud";
  const accent = isCloud ? "text-[#078FAF]" : "text-[#39745B]";
  const toggleStyle = isCloud
    ? "border-[#D9EDF2] bg-[#F5FBFD] text-[#087C9A] hover:bg-[#EAF8FC] focus-visible:ring-[#01A5D0]"
    : "border-[#DFECE5] bg-[#F7FAF8] text-[#32664F] hover:bg-[#F0F7F3] focus-visible:ring-[#39745B]";
  const badgeStyle = isCloud
    ? "bg-[#EAF8FC] text-[#087C9A]"
    : "bg-[#E7F2EB] text-[#32664F]";
  const panelStyle = isCloud
    ? "border-[#D9EDF2] bg-[#FBFEFF]"
    : "border-[#DFECE5] bg-[#FCFDFC]";
  const triggerId = `${id}-trigger`;
  const panelId = `${id}-panel`;

  return (
    <div className="mt-4">
      <button
        id={triggerId}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 ${toggleStyle}`}
        data-testid={`deployment-evaluation-trigger-${id}`}
      >
        <span className="flex min-w-0 flex-wrap items-center gap-2">
          <CheckCircle2 aria-hidden="true" className={`h-4 w-4 shrink-0 ${accent}`} />
          <span>{label}</span>
          <span className={`shrink-0 rounded-full px-2 py-1 text-[9px] font-bold ${badgeStyle}`}>
            {countLabel}
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${accent} ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        aria-hidden={!open}
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        data-testid={`deployment-evaluation-panel-${id}`}
      >
        <div className={`min-h-0 overflow-hidden transition-opacity duration-200 motion-reduce:transition-none ${open ? "opacity-100" : "opacity-0"}`}>
          <ul className={`mt-3 space-y-2.5 rounded-lg border p-3 text-[11px] leading-relaxed text-[#344D61] sm:p-4 ${panelStyle}`}>
            {items.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 aria-hidden="true" className={`mt-0.5 h-4 w-4 shrink-0 ${accent}`} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function PriceFaq({ item, index }: { item: { q: string; a: string }; index: number }) {
  const [open, setOpen] = useState(false);
  const panelId = `pricing-faq-panel-${index}`;
  return (
    <LocalizedTree>
    <div className="overflow-hidden rounded-lg border border-[#DCEAF1] bg-white shadow-[0_4px_12px_-10px_rgba(7,89,166,.35)]">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((v) => !v)} data-testid={`button-pricing-faq-${index}`} className="flex min-h-10 w-full items-center justify-between gap-3 px-4 py-2 text-left text-[12px] font-medium text-[#213B50] hover:bg-[#F7FBFD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#01A5D0]">
          {item.q}<ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 text-[#01A5D0] transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
        </button>
      </h3>
      <div id={panelId} aria-hidden={!open} className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden border-t border-[#E7EFF3] px-4 text-[12px] leading-relaxed text-[#526A83]"><p className="py-3">{item.a}</p></div>
      </div>
    </div>
    </LocalizedTree>
  );
}

function AssessmentTooltip({ moduleLabel }: { moduleLabel: string }) {
  const [open, setOpen] = useState(false);
  const tooltipId = `enterprise-assessment-${moduleLabel.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <LocalizedTree>
    <span className="relative inline-flex justify-center">
      <button
        type="button"
        aria-label={`Sesuai asesmen untuk ${moduleLabel}. Tampilkan penjelasan.`}
        aria-expanded={open}
        aria-describedby={open ? tooltipId : undefined}
        title="Cakupan Enterprise dikonfirmasi melalui asesmen kebutuhan fasilitas."
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
        className="inline-flex items-center justify-center gap-1 rounded-sm text-[10px] text-[#546A7D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01A5D0]"
        data-testid={`button-enterprise-assessment-${moduleLabel.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
      >
        <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
        Sesuai asesmen
        <Info aria-hidden="true" className="h-3 w-3 text-[#078FAF]" />
      </button>
      {open && (
        <span id={tooltipId} role="tooltip" className="absolute bottom-full right-0 z-30 mb-2 w-52 rounded-md border border-[#D6E4EE] bg-white p-2 text-left text-[11px] font-normal leading-relaxed text-[#405A6E] shadow-lg">
          Cakupan Enterprise untuk {moduleLabel.toLowerCase()} dikonfirmasi melalui asesmen kebutuhan fasilitas.
        </span>
      )}
    </span>
    </LocalizedTree>
  );
}

export { TentangPage } from "./tentang";

/* ---------------- ARTIKEL ---------------- */
export function ArtikelPage() {
  const { byKind, find, isLoading, isError, refetch } = usePublicContent();
  const page = find("page", "artikel");
  const [cat, setCat] = useState<string>("Semua");
  const [q, setQ] = useState("");
  const all = byKind("article");
  const list = all.filter((a) => (cat === "Semua" || metaStr(a, "category") === cat) && a.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <PublicLayout title={page?.title || "Artikel"} seo={page}>
      <PageHero eyebrow="Artikel & Insight" title={page?.title || "Wawasan untuk Klinik yang Bertumbuh"} desc={page?.excerpt || "Bacaan seputar digitalisasi klinik, manajemen, rekam medis elektronik, dan teknologi kesehatan."} />
      <section className="py-14">
        <div className="tm-container">
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {["Semua", ...ARTICLE_CATEGORIES].map((c) => (
                <button key={c} onClick={() => setCat(c)} data-testid={`button-cat-${c}`} className={`rounded-full px-3.5 py-1.5 text-[13px] border transition ${cat === c ? "bg-[#01A5D0] border-[#01A5D0] text-white" : "border-[#D6E4EE] text-[#3E5468] hover:border-[#01A5D0]"}`}>{c}</button>
              ))}
            </div>
            <label className="relative"><Search className="absolute left-3 top-2.5 h-4 w-4 text-[#93A5B6]" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari artikel" className="w-full lg:w-64 rounded-md border border-[#D6E4EE] py-2 pl-9 pr-3 text-[14px] outline-none focus:border-[#01A5D0]" data-testid="input-search-article" /></label>
          </div>
          <div className="mt-10">
            {isLoading ? <div className="grid gap-5 md:grid-cols-3"><Skel h="h-72" /><Skel h="h-72" /><Skel h="h-72" /></div>
              : isError ? <ErrorBox retry={() => refetch()} />
              : list.length === 0 ? <EmptyCta title={all.length ? "Tidak ada artikel yang cocok" : "Artikel segera hadir"} desc="Tim kami sedang menyiapkan tulisan seputar pengelolaan klinik. Sementara itu, diskusikan kebutuhan Anda langsung dengan kami." />
              : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {list.map((a) => <ArticleCard key={a.id} a={a} />)}
                </div>
              )}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

function ArticleCard({ a }: { a: Content }) {
  const locale = useLocale();
  const cover = metaStr(a, "coverId");
  return (
    <LocalizedTree>
    <Link href={`/artikel/${a.slug}`} data-testid={`card-article-${a.id}`} className="group tm-card overflow-hidden transition hover:-translate-y-1">
      <div className="aspect-[16/9] bg-[#F1F8FC] overflow-hidden">
        {cover ? <img src={mediaUrl(Number(cover))} alt={metaStr(a, "coverAlt") || a.title} loading="lazy" className="h-full w-full object-cover transition group-hover:scale-105" /> : <div className="grid h-full place-items-center"><ImageIcon className="h-10 w-10 text-[#B9D9E8]" /></div>}
      </div>
      <div className="p-5">
        <p className="text-[12px] font-medium text-[#01A5D0]">{metaStr(a, "category") || "Artikel"}</p>
        <h3 className="mt-1.5 text-[17px] font-bold leading-snug group-hover:text-[#0759A6]">{a.title}</h3>
        <p className="mt-2 text-[14px] text-[#5B7187] line-clamp-2">{a.excerpt}</p>
        <p className="mt-4 text-[12px] text-[#93A5B6]">{formatDate(metaStr(a, "publishedAt") || a.createdAt, locale)}</p>
      </div>
    </Link>
    </LocalizedTree>
  );
}

export function ArtikelDetailPage() {
  const locale = useLocale();
  const { slug } = useParams<{ slug: string }>();
  const { find, byKind, isLoading } = usePublicContent();
  const a = find("article", slug ?? "");
  if (isLoading) return <PublicLayout><div className="tm-container py-20 space-y-4"><Skel h="h-12" /><Skel h="h-80" /></div></PublicLayout>;
  if (!a) return <NotFoundPublic />;
  const cover = metaStr(a, "coverId");
  const related = byKind("article").filter((x) => x.id !== a.id).slice(0, 3);
  return (
    <PublicLayout title={metaStr(a, "seoTitle") || metaStr(a, "metaTitle") || a.title} description={metaStr(a, "seoDescription") || metaStr(a, "metaDescription") || a.excerpt} seo={a}>
      <article>
        <header className="tm-hero-bg border-b border-[#E3EEF5]">
          <div className="tm-container max-w-3xl py-14">
            <Link href="/artikel" className="text-sm text-[#0759A6]">Artikel</Link>
            <p className="mt-4 tm-eyebrow">{metaStr(a, "category") || "Insight"}</p>
            <h1 className="mt-2 text-[30px] md:text-[40px] font-bold leading-tight" data-testid="text-article-title">{a.title}</h1>
            <p className="mt-3 text-[14px] text-[#5B7187]">{formatDate(metaStr(a, "publishedAt") || a.createdAt, locale)}{metaStr(a, "author") ? ` - ${metaStr(a, "author")}` : ""}</p>
          </div>
        </header>
        <div className="tm-container max-w-3xl py-12">
          {cover && <img src={mediaUrl(Number(cover))} alt={metaStr(a, "coverAlt") || a.title} className="mb-10 w-full rounded-2xl object-cover aspect-[16/9]" />}
          {a.excerpt && <p className="mb-6 text-[18px] leading-relaxed text-[#102A43]">{a.excerpt}</p>}
          <Body text={a.body} />
        </div>
      </article>
      {related.length > 0 && <section className="tm-surface py-14"><div className="tm-container"><h2 className="text-[22px] font-bold">Artikel Lainnya</h2><div className="mt-6 grid gap-6 md:grid-cols-3">{related.map((r) => <ArticleCard key={r.id} a={r} />)}</div></div></section>}
      <CtaBand />
    </PublicLayout>
  );
}

/* ---------------- HUBUNGI / DEMO ---------------- */
export function HubungiPage() {
  const locale = useLocale();
  const en = locale === "en";
  const { settings, find } = usePublicContent();
  const page = find("page", "hubungi-kami");
  const requestedPackage = typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("paket");
  const selectedPackage = ["Clinic", "Clinic Pro", "Enterprise"].find((name) => name === requestedPackage);
  const items = [
    { i: Phone, l: en ? "Phone" : "Telepon", v: metaStr(settings, "phone") },
    { i: Mail, l: "Email", v: metaStr(settings, "email") },
    { i: MapPin, l: en ? "Office address" : "Alamat Kantor", v: metaStr(settings, "address") },
    { i: Clock, l: en ? "Service hours" : "Jam Layanan", v: metaStr(settings, "hours") },
  ].filter((x) => x.v);
  const faqs = en ? [
    { q: "What is TARAMEDIC?", a: "TARAMEDIC is a clinic management information system that supports the management of healthcare services and facility operations through integrated workflows." },
    { q: "Can TARAMEDIC be used by different types of clinics?", a: "TARAMEDIC is designed to support clinic operations across different service scopes and configurations, according to the system’s capabilities." },
    { q: "Is a product demonstration available?", a: "Yes. TARAMEDIC offers demonstration sessions to introduce features, workflows, and system capabilities based on your clinic’s needs." },
    { q: "How does TARAMEDIC implementation work?", a: "Implementation begins with identifying needs, discussing scope, preparing the system, configuration, and then deployment stages as agreed." },
    { q: "How can I get information about pricing and plans?", a: "Pricing and plan information is available through a consultation with the TARAMEDIC team, taking your needs and implementation scope into account." },
    { q: "What happens after I submit the consultation form?", a: "After receiving your message, the TARAMEDIC team will review the information. If you provided a WhatsApp number, the team will follow up there; otherwise, follow-up may be sent to your registered email address." },
  ] : [
    { q: "Apa itu TARAMEDIC?", a: "TARAMEDIC merupakan sistem informasi manajemen klinik untuk mendukung pengelolaan pelayanan dan operasional fasilitas kesehatan melalui proses kerja yang terintegrasi." },
    { q: "Apakah TARAMEDIC dapat digunakan oleh berbagai jenis klinik?", a: "TARAMEDIC dirancang untuk mendukung kebutuhan operasional fasilitas klinik dengan cakupan layanan dan konfigurasi sesuai kemampuan sistem." },
    { q: "Apakah tersedia demonstrasi produk?", a: "Ya. TARAMEDIC menyediakan sesi demonstrasi untuk memperkenalkan fitur, alur kerja, dan kemampuan sistem sesuai kebutuhan klinik." },
    { q: "Bagaimana proses implementasi TARAMEDIC?", a: "Implementasi diawali dengan identifikasi kebutuhan, pembahasan ruang lingkup, persiapan sistem, konfigurasi, serta tahapan penerapan sesuai kesepakatan." },
    { q: "Bagaimana cara memperoleh informasi harga dan paket layanan?", a: "Informasi harga dan paket dapat diperoleh melalui konsultasi bersama tim TARAMEDIC dengan mempertimbangkan kebutuhan dan ruang lingkup implementasi." },
    { q: "Bagaimana tindak lanjut setelah mengirimkan formulir konsultasi?", a: "Setelah pesan diterima, tim TARAMEDIC akan meninjau informasi yang disampaikan. Jika nomor WhatsApp dicantumkan, tim akan menghubungi melalui nomor tersebut. Jika tidak, tindak lanjut dapat dilakukan melalui email yang terdaftar." },
  ];
  return (
    <PublicLayout title={page?.title || "Hubungi Kami"} description={page?.excerpt} seo={page}>
      <section className="tm-hero-bg relative overflow-hidden">
        <div className="absolute left-1/3 top-10 h-24 w-32 tm-dots" />
        <div className="tm-container grid gap-10 py-14 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <p className="tm-eyebrow">{en ? "Contact TARAMEDIC" : "Hubungi Kami"}</p>
            <h1 className="mt-3 text-[32px] font-bold leading-tight md:text-[40px]" data-testid="text-page-title">{en ? "Something to discuss?" : "Ada Kebutuhan yang Ingin Didiskusikan?"}</h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#4A6178]">{en ? "Every healthcare facility has its own needs and operational challenges. Share a question or digitalization plan with TARAMEDIC to discuss an approach that fits." : "Setiap fasilitas kesehatan memiliki kebutuhan dan tantangan operasional tersendiri. Sampaikan pertanyaan atau rencana digitalisasi bersama TARAMEDIC untuk menemukan pendekatan solusi yang relevan."}</p>
            <div className="mt-6 flex flex-wrap gap-3"><a href="#form-contact" className="inline-flex items-center gap-2 rounded-lg bg-[#01A5D0] px-4 py-3 text-[13px] font-bold text-white hover:bg-[#087FA1]">{en ? "Send a message" : "Kirim Pesan"}<ArrowRight className="h-4 w-4" /></a><Link href="/request-demo" className="inline-flex items-center rounded-lg border border-[#01A5D0] bg-white/70 px-4 py-3 text-[13px] font-bold text-[#0759A6] hover:bg-white">{en ? "Request a demo" : "Ajukan Request Demo"}</Link></div>
            <div className="mt-8 space-y-5">
              {items.length ? items.map((x) => (
                <div key={x.l} className="flex gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg border border-[#01A5D0] text-[#0759A6]"><x.i className="h-5 w-5" /></span><div><p className="text-[13px] font-medium text-[#01A5D0]">{x.l}</p><p className="font-bold whitespace-pre-line">{x.v}</p></div></div>
              )) : (
              <div className="flex gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg border border-[#01A5D0] text-[#0759A6]"><MessageSquare className="h-5 w-5" /></span><div><p className="text-[13px] font-medium text-[#01A5D0]">{en ? "Consultation form" : "Formulir konsultasi"}</p><p className="text-[14px] text-[#4A6178]">{en ? "Your request is recorded for review in the CMS. No automatic team notification is configured." : "Permintaan dicatat untuk ditinjau di CMS. Notifikasi otomatis kepada tim belum dikonfigurasi."}</p></div></div>
              )}
            </div>
          </div>
          <LeadForm type="consultation" selectedPackage={selectedPackage} />
        </div>
      </section>
      <section className="py-16">
        <div className="tm-container max-w-[1100px]">
          <SectionHead center title={en ? "FREQUENTLY ASKED QUESTIONS (FAQ)" : "Pertanyaan yang Sering Diajukan"} />
          <div className="mt-6 grid gap-5 md:grid-cols-[.85fr_1.15fr] md:items-start">
            <div className="min-w-0">
              <div className="rounded-2xl bg-[#F2F9FC] p-2 sm:p-3">
                <FaqMasterIllustration
                  className="mx-auto w-full max-w-[440px]"
                  dataTestId="image-faq-master-contact"
                />
              </div>
              <p className="mt-4 text-center text-[14px] leading-relaxed text-[#5B7187] md:text-left">
                {en ? "Clear answers about products, services and working with TARAMEDIC." : "Temukan jawaban mengenai produk, layanan, dan proses kerja sama bersama TARAMEDIC."}
              </p>
            </div>
            <div className="min-w-0">
              <FaqList className="mt-0 space-y-3" items={faqs} />
              <div className="mt-6 text-center"><Link href="/faq" className="inline-flex items-center gap-2 rounded-md border border-[#01A5D0] px-4 py-2 text-sm font-medium text-[#0759A6]">{en ? "View all FAQs" : "Lihat Semua FAQ"} <ArrowRight className="h-4 w-4" /></Link></div>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </PublicLayout>
  );
}

export function RequestDemoPage() {
  const locale = useLocale();
  const en = locale === "en";
  const processIcons = [FileSearch, Search, CalendarDays, CheckCircle2];
  const processSteps = en
    ? [
        ["Complete Facility Information", "Provide the responsible contact and healthcare facility profile."],
        ["Identify Operational Requirements", "Describe the current system, existing challenges, and processes to improve."],
        ["Coordinate the Demonstration", "Select a demonstration method and share preferred timing."],
        ["Confirmation and Demonstration", "After review, the team coordinates the requested time and confirms the demonstration details."],
      ]
    : [
        ["Lengkapi Informasi Fasilitas", "Sampaikan informasi penanggung jawab dan profil fasilitas pelayanan kesehatan."],
        ["Identifikasi Kebutuhan Operasional", "Informasikan kondisi sistem saat ini, kendala yang dihadapi, serta proses yang ingin ditingkatkan."],
        ["Koordinasi Demonstrasi", "Tentukan metode demonstrasi dan sampaikan preferensi waktu pelaksanaan."],
        ["Konfirmasi dan Pelaksanaan", "Setelah ditinjau, tim akan berkoordinasi mengenai waktu yang diajukan dan mengonfirmasi detail demonstrasi."],
      ];
  return (
    <PublicLayout
      title={en ? "Request a TARAMEDIC Demonstration" : "Ajukan Demonstrasi TARAMEDIC"}
      description={en
        ? "Explore TARAMEDIC features, care workflows, and capabilities through a demonstration tailored to healthcare facility operations."
        : "Kenali fitur, alur pelayanan, dan kemampuan TARAMEDIC melalui sesi demonstrasi sesuai kebutuhan operasional fasilitas pelayanan kesehatan."}
    >
      <section className="tm-hero-bg overflow-hidden">
        <div className="tm-container grid items-center gap-7 py-9 sm:gap-9 sm:py-12 lg:grid-cols-[.95fr_1.05fr] lg:gap-10 lg:py-14">
          <div className="min-w-0">
            <p className="tm-eyebrow">{en ? "REQUEST DEMO" : "REQUEST DEMO"}</p>
            <h1 className="mt-3 max-w-2xl text-[30px] font-bold leading-[1.16] text-[#102D49] sm:text-[36px] lg:text-[40px]" data-testid="text-page-title">{en ? "Discover TARAMEDIC and Digital Solutions for Healthcare Facilities" : "Kenali TARAMEDIC dan Solusi Digital untuk Fasilitas Pelayanan Kesehatan"}</h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#4A6178]">{en ? "Explore TARAMEDIC features, care workflows, and capabilities through a demonstration tailored to healthcare facility operations." : "Kenali fitur, alur pelayanan, dan kemampuan TARAMEDIC melalui sesi demonstrasi sesuai kebutuhan operasional fasilitas pelayanan kesehatan."}</p>
            <a href="#form-demo" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#01A5D0] px-5 text-sm font-bold text-white transition hover:bg-[#087FA1]" data-testid="link-start-demo">{en ? "Start a Demo Request" : "Mulai Ajukan Demo"}<ArrowRight className="h-4 w-4" /></a>
          </div>
          <div className="flex min-w-0 items-center justify-center">
            <div className="aspect-[2.15/1] w-full max-w-[700px] overflow-hidden">
              <img
                src={img("pricing-hero-wide.png")}
                alt={en ? "TARAMEDIC clinic dashboard shown on a laptop with healthcare icons" : "Tampilan dasbor TARAMEDIC pada laptop dengan ikon layanan kesehatan"}
                width={1776}
                height={592}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-right"
                data-testid="img-request-demo-product"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E6EEF3] bg-white py-8 sm:py-10" aria-labelledby="demo-process-title">
        <div className="tm-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="tm-eyebrow">{en ? "HOW IT WORKS" : "ALUR DEMONSTRASI"}</p>
            <h2 id="demo-process-title" className="mt-2 text-[22px] font-bold leading-tight text-[#102D49] sm:text-[26px]">{en ? "How Does the Demonstration Process Work?" : "Bagaimana Proses Demonstrasi Berlangsung?"}</h2>
            <p className="mt-2 text-[13px] leading-relaxed text-[#60758A] sm:text-[14px]">{en ? "Each request is reviewed so the demonstration can be prepared around the healthcare facility's requirements and operational scope." : "Setiap permintaan akan ditinjau agar demonstrasi dapat dipersiapkan sesuai kebutuhan dan ruang lingkup operasional fasilitas pelayanan kesehatan."}</p>
          </div>
          <ol className="mt-7 grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-4" data-testid="list-demo-process">
            {processSteps.map(([title, detail], index) => {
              const Icon = processIcons[index];
              return (
                <li key={title} className="relative flex min-w-0 items-start gap-3 sm:flex-col sm:items-center sm:text-center">
                  {index < processSteps.length - 1 && <span aria-hidden="true" className="absolute left-1/2 right-[-50%] top-5 hidden h-px bg-[#CFE7F2] lg:block" />}
                  <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#B9E4EF] bg-[#F0FBFE] text-[#0789AE]">
                    <span className="absolute -right-1 -top-1 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-[#01A5D0] px-1 text-[9px] font-bold leading-none text-white">{index + 1}</span>
                    <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0 sm:mt-1">
                    <h3 className="text-[13px] font-bold leading-snug text-[#17354F] sm:text-[14px]">{title}</h3>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-[#60758A]">{detail}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="bg-white py-4 sm:py-5" aria-label={en ? "WhatsApp follow-up information" : "Informasi tindak lanjut WhatsApp"}>
        <div className="tm-container">
          <div className="flex items-start gap-3 rounded-xl border border-[#D5EDF4] bg-[#EAF8FB] px-4 py-4 sm:items-center sm:px-5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[#0789AE]"><MessageSquare aria-hidden="true" className="h-5 w-5" /></span>
            <div className="min-w-0">
              <h2 className="text-[14px] font-bold text-[#17354F]">{en ? "WhatsApp Follow-up Information" : "Informasi Tindak Lanjut melalui WhatsApp"}</h2>
              <p className="mt-1 text-[12px] leading-relaxed text-[#526A83] sm:text-[13px]">{en ? "Requests are reviewed before follow-up. The WhatsApp number you provide can be used to coordinate the demonstration; a preferred date and time are not confirmed until the team agrees with you." : "Permintaan ditinjau sebelum ditindaklanjuti. Nomor WhatsApp yang dicantumkan dapat digunakan untuk koordinasi demonstrasi; tanggal dan waktu pilihan belum terkonfirmasi sampai disepakati bersama tim."}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6FAFC] py-8 sm:py-11" aria-label={en ? "Demonstration request form" : "Formulir permintaan demonstrasi"}>
        <div className="tm-container max-w-[1000px]">
          <LeadForm type="demo" />
        </div>
      </section>

      <section className="bg-white py-12 sm:py-14">
        <div className="tm-container max-w-[1100px]">
          <SectionHead center title={en ? "Questions About the TARAMEDIC Demonstration" : "Pertanyaan Seputar Demonstrasi TARAMEDIC"} />
          <div className="mt-6 grid gap-5 md:grid-cols-[.85fr_1.15fr] md:items-start">
            <div className="min-w-0">
              <div className="rounded-2xl bg-[#F2F9FC] p-2 sm:p-3">
                <FaqMasterIllustration
                  className="mx-auto w-full max-w-[440px]"
                  dataTestId="image-faq-master-demo"
                />
              </div>
              <p className="mt-4 text-center text-[14px] leading-relaxed text-[#5B7187] md:text-left">
                {en ? "Answers to common questions about requesting and coordinating a demonstration." : "Informasi seputar pengajuan dan koordinasi demonstrasi TARAMEDIC."}
              </p>
            </div>
            <FaqList
              className="mt-0 space-y-3"
              items={REQUEST_DEMO_FAQ[locale]}
            />
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

export function FaqPage() {
  const { byKind, isLoading } = usePublicContent();
  const faqs = byKind("faq");
  return (
    <PublicLayout title="FAQ">
      <PageHero eyebrow="FREQUENTLY ASKED QUESTIONS (FAQ)" title="Pertanyaan yang Sering Diajukan" />
      <section className="py-14">
        <div className="tm-container max-w-[1100px]">
          <div className="grid gap-5 md:grid-cols-[.85fr_1.15fr] md:items-start">
            <div className="min-w-0">
              <div className="rounded-2xl bg-[#F2F9FC] p-2 sm:p-3">
                <FaqMasterIllustration
                  className="mx-auto w-full max-w-[440px]"
                  dataTestId="image-faq-master-page"
                />
              </div>
              <p className="mt-4 text-center text-[14px] leading-relaxed text-[#5B7187] md:text-left">
                Jawaban atas pertanyaan umum seputar TARAMEDIC, demo, dan implementasi.
              </p>
            </div>
            {isLoading ? (
              <Skel />
            ) : (
              <FaqList
                className="mt-0 space-y-3"
                items={faqs.length ? faqs.map((f) => ({ q: f.title, a: f.body })) : DEFAULT_FAQ}
              />
            )}
          </div>
        </div>
      </section>
      <CtaBand />
    </PublicLayout>
  );
}

export function NotFoundPublic() {
  return (
    <PublicLayout title="Halaman tidak ditemukan" trackVisit={false}>
      <section className="tm-hero-bg"><div className="tm-container py-28 text-center">
        <p className="text-[64px] font-bold text-[#CFE7F2]">404</p>
        <h1 className="text-[28px] font-bold">Halaman tidak ditemukan</h1>
        <p className="mt-2 text-[#5B7187]">Halaman yang Anda cari tidak tersedia atau belum dipublikasikan.</p>
        <Link href="/" className="mt-6 inline-flex rounded-md bg-[#01A5D0] px-5 py-2.5 text-sm font-medium text-white">Kembali ke Beranda</Link>
      </div></section>
    </PublicLayout>
  );
}
